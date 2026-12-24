// Drives every fixed widget example with real key presses.
import test, { before } from 'node:test';
import assert from 'node:assert/strict';
import { extractExamples, pageFor, withPages } from './lib.mjs';

let examples = [];
before(() => { examples = extractExamples('widgets.md').filter((e) => e.kind === 'fixed'); });

const widget = (id, lang, fn) => test(`${id} (${lang})`, async () => {
  const example = examples.find((e) => e.id === id && e.lang === lang);
  assert.ok(example, `${id} exists`);
  await withPages([example], async (page) => {
    await page.setViewport({ width: 800, height: 600 });
    await page.setContent(await pageFor(example), { waitUntil: 'load' });
    await page.waitForSelector('button, input');
    const press = async (...keys) => { for (const key of keys) await page.keyboard.press(key); };
    await fn(page, press);
  });
});
const active = (page) => page.evaluate(() => document.activeElement.textContent.trim() || document.activeElement.id);

widget('real-button', 'html', async (page, press) => {
  const count = () => page.$eval('output', (el) => el.textContent.trim());
  await press('Tab', 'Enter');
  assert.equal(await count(), '1');
  await press('Space');
  assert.equal(await count(), '2');
});

for (const lang of ['html', 'jsx']) {
  widget('dialog', lang, async (page, press) => {
    const state = () => page.evaluate(() => {
      const dialog = document.querySelector('dialog');
      const at = document.activeElement;
      return { open: !!dialog?.open, inside: !!dialog?.contains(at), outside: at !== document.body && !dialog?.contains(at) };
    });
    await press('Tab');
    const opener = await active(page);
    await press('Enter');
    assert.deepEqual(await state(), { open: true, inside: true, outside: false });
    for (let i = 0; i < 6; i++) {
      await press('Tab');
      assert.equal((await state()).outside, false, 'Tab reached the page behind');
    }
    // The browser queues the close event, so wait for it rather than for a fixed time.
    await page.evaluate(() => {
      window.sawClose = false;
      document.querySelector('dialog').addEventListener('close', () => setTimeout(() => { window.sawClose = true; }));
    });
    await press('Escape');
    assert.equal((await state()).open, false);
    assert.equal(await active(page), opener, 'focus returns to the opener');
    await page.waitForFunction(() => window.sawClose);
    await press('Enter');
    await page.waitForFunction(() => document.querySelector('dialog').open); // opens a second time
  });
}

test('dialog (jsx) calls onClose exactly once, however it is closed', async () => {
  const example = examples.find((e) => e.id === 'dialog' && e.lang === 'jsx');
  const code = example.code
    .replace('onClose={() => setOpen(false)}', 'onClose={() => { window.closes = (window.closes ?? 0) + 1; setOpen(false); }}')
    .replace("<p>You won't be charged.</p>", '<button id="parent" onClick={() => setOpen(false)}>Done</button>');
  const routes = {
    escape: (page) => page.keyboard.press('Escape'),
    button: (page) => page.evaluate(() => [...document.querySelectorAll('dialog button')].find((b) => b.textContent === 'Close').click()),
    parent: (page) => page.click('#parent'),
  };
  const counts = await withPages(Object.values(routes), async (page, close) => {
    await page.setContent(await pageFor({ ...example, code }), { waitUntil: 'load' });
    await page.click('main > button');
    await page.waitForFunction(() => document.querySelector('dialog').open);
    await close(page);
    await page.waitForFunction(() => !document.querySelector('dialog').open);
    await new Promise((resolve) => setTimeout(resolve, 200)); // time for a second, unwanted call
    return page.evaluate(() => window.closes ?? 0);
  });
  // When the parent closes it, the parent already knows, so there is nothing to report.
  assert.deepEqual(counts, [1, 1, 0]);
});

widget('disclosure-menu', 'html', async (page, press) => {
  const state = () => page.$eval('button[aria-expanded]', (b) => {
    const list = document.getElementById(b.getAttribute('aria-controls'));
    return [b.getAttribute('aria-expanded'), list.checkVisibility()];
  });
  await press('Tab');
  const opener = await active(page);
  assert.deepEqual(await state(), ['false', false]);
  await press('Enter');
  assert.deepEqual(await state(), ['true', true]);
  await press('Tab');
  assert.notEqual(await active(page), opener);
  await press('Escape');
  assert.deepEqual(await state(), ['false', false]);
  assert.equal(await active(page), opener);
});

widget('tabs', 'html', async (page, press) => {
  const state = () => page.evaluate(() => {
    const tabs = [...document.querySelectorAll('[role=tab]')];
    const selected = tabs.filter((t) => t.getAttribute('aria-selected') === 'true');
    const visible = [...document.querySelectorAll('[role=tabpanel]')].filter((p) => p.checkVisibility());
    return {
      stops: tabs.filter((t) => t.tabIndex === 0).length,
      agree: selected.length === 1 && visible.length === 1 && selected[0].getAttribute('aria-controls') === visible[0].id,
      index: tabs.indexOf(document.activeElement), count: tabs.length,
    };
  });
  await press('Tab');
  let s = await state();
  assert.deepEqual([s.stops, s.agree, s.index], [1, true, 0]);
  await press('ArrowRight');
  s = await state();
  assert.deepEqual([s.stops, s.agree, s.index], [1, true, 1]);
  await press('ArrowLeft', 'ArrowLeft');
  s = await state();
  assert.deepEqual([s.stops, s.agree, s.index], [1, true, s.count - 1], 'wraps round');
  await press('Tab');
  assert.equal((await state()).index, -1, 'Tab leaves the tab list');
});

widget('combobox', 'html', async (page, press) => {
  const state = () => page.$eval('[role=combobox]', (input) => {
    const option = document.getElementById(input.getAttribute('aria-activedescendant'));
    return {
      value: input.value, expanded: input.getAttribute('aria-expanded'), option: option?.textContent.trim() ?? null,
      selected: option?.getAttribute('aria-selected') ?? null, focused: document.activeElement === input,
    };
  });
  await press('Tab');
  await page.keyboard.type('s');
  assert.equal((await state()).expanded, 'true');
  await press('ArrowDown');
  const first = await state();
  assert.ok(first.option && first.selected === 'true' && first.focused);
  const looks = await page.$$eval('[role=option]', (options) => options.map((o) => {
    const s = getComputedStyle(o);
    return [o.getAttribute('aria-selected'), s.backgroundColor + s.color];
  }));
  const on = looks.find(([selected]) => selected === 'true');
  assert.ok(looks.length > 1 && looks.every((l) => l === on || l[1] !== on[1]), 'the highlighted option looks different');
  await press('ArrowDown');
  const second = await state();
  assert.notEqual(second.option, first.option);
  await press('Enter');
  assert.deepEqual(await state(), { value: second.option, expanded: 'false', option: null, selected: null, focused: true });
  await press('Backspace');
  const typed = (await state()).value;
  assert.equal((await state()).expanded, 'true');
  await press('Escape');
  const closed = await state();
  assert.deepEqual([closed.expanded, closed.value], ['false', typed]);
});

widget('toast', 'html', async (page, press) => {
  assert.equal(await page.$eval('[role=status]', (el) => el.textContent.trim()), '');
  await press('Tab');
  const at = await active(page);
  await press('Enter');
  await page.waitForFunction(() => document.querySelector('[role=status]').textContent.trim() !== '');
  assert.equal(await active(page), at, 'focus stays put');
});

widget('reorder', 'html', async (page, press) => {
  const order = () => page.$$eval('li', (items) => items.map((li) => li.dataset.name));
  const itemInFocus = () => page.evaluate(() => document.activeElement.closest('li')?.dataset.name);
  const start = await order();
  await page.focus(`li[data-name="${start[0]}"] [data-move="1"]`);
  await press('Enter');
  assert.deepEqual((await order()).slice(0, 2), [start[1], start[0]]);
  assert.equal(await itemInFocus(), start[0]);
  assert.match(await page.$eval('[role=status]', (el) => el.textContent), new RegExp(`${start[0]}.*2 of ${start.length}`));
  for (let i = 0; i < start.length; i++) await press('Enter');
  assert.equal((await order()).at(-1), start[0]);
  assert.equal(await itemInFocus(), start[0], 'focus survives reaching the end');
  await page.focus(`li[data-name="${start[0]}"] [data-move="-1"]`);
  await press('Enter');
  assert.equal((await order()).at(-2), start[0]);
});

widget('tooltip', 'html', async (page, press) => {
  const visible = () => page.$eval('[role=tooltip]', (el) => el.checkVisibility({ visibilityProperty: true }));
  assert.equal(await visible(), false);
  await press('Tab');
  assert.equal(await visible(), true, 'shows on focus');
  await press('Escape');
  assert.equal(await visible(), false, 'Escape hides it');
  await page.evaluate(() => document.activeElement.blur());
  await page.hover('button');
  assert.equal(await visible(), true, 'shows on hover');
  const box = await (await page.$('[role=tooltip]')).boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 12 });
  assert.equal(await visible(), true, 'pointer can move onto it');
  await press('Escape');
  assert.equal(await visible(), false, 'Escape hides it on hover');
});
