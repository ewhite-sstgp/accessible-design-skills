import test, { before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { REFS, read, parseCriteriaMap, extractExamples, pageFor, withPages, scan } from './lib.mjs';

const EXPECTED = {
  'structure-media.md': ['image-alt', 'icon-link', 'headings-landmarks', 'skip-link', 'data-table', 'video-captions'],
  'forms.md': ['label-hint', 'error-message', 'error-message:jsx', 'error-summary', 'autocomplete', 'login-paste', 'radio-group'],
  'widgets.md': ['real-button', 'dialog', 'dialog:jsx', 'disclosure-menu', 'tabs', 'combobox', 'toast', 'reorder', 'tooltip'],
  'visual.md': ['contrast-token', 'focus-visible', 'sticky-header', 'target-size', 'reflow', 'text-spacing', 'reduced-motion', 'color-not-alone'],
};
const key = (e) => (e.lang === 'jsx' ? `${e.id}:jsx` : e.id);
const written = (file) => fs.existsSync(path.join(REFS, file));
const examples = Object.keys(EXPECTED).filter(written).flatMap((file) => extractExamples(file).map((e) => ({ ...e, file })));
const find = (id, kind) => {
  const found = examples.find((e) => key(e) === id && e.kind === kind);
  assert.ok(found, `${id} ${kind} exists`);
  return found;
};
const open = async (page, example, width = 1000, height = 700) => {
  await page.setViewport({ width, height });
  await page.setContent(await pageFor(example), { waitUntil: 'load' });
};

const results = new Map();
before(async () => {
  await withPages(examples, async (page, example) => {
    await open(page, example);
    results.set(example, (await scan(page)).map((v) => v.id));
  });
});

test('every listed example exists, broken and fixed', () => {
  for (const [file, ids] of Object.entries(EXPECTED)) {
    assert.ok(written(file), `${file} exists`);
    for (const id of ids) for (const kind of ['broken', 'fixed']) find(id, kind);
  }
});

test('fixed examples have no axe violations', () => {
  for (const [e, ids] of results) if (e.kind === 'fixed') assert.deepEqual(ids, [], `${e.file} ${key(e)}`);
});

test('broken examples report exactly what their marker says', () => {
  for (const [e, ids] of results) {
    if (e.kind !== 'broken') continue;
    assert.ok(e.axe, `${key(e)} has an axe= marker`);
    assert.deepEqual(ids, e.axe === 'none' ? [] : [e.axe], `${e.file} ${key(e)}`);
  }
});

test('every criterion is covered in its topic file', () => {
  for (const row of parseCriteriaMap()) {
    const file = `${row.topic}.md`;
    if (written(file)) assert.ok(new RegExp(`(?<![\\d.])${row.sc.replaceAll('.', '\\.')}(?!\\d)`).test(read(path.join(REFS, file))), `${row.sc} in ${file}`);
  }
});

const pair = (id, fn, ...size) => withPages(['broken', 'fixed'], async (page, kind) => {
  await open(page, find(id, kind), ...size);
  return fn(page);
});

test('focus-visible: fixed shows at least a 2px outline on Tab, broken shows none', async () => {
  const [broken, fixed] = await pair('focus-visible', async (page) => {
    await page.keyboard.press('Tab');
    return page.evaluate(() => {
      const s = getComputedStyle(document.activeElement);
      return s.outlineStyle === 'none' ? 0 : parseFloat(s.outlineWidth);
    });
  });
  assert.equal(broken, 0);
  assert.ok(fixed >= 2);
});

test('sticky-header: going backwards, focused fields are covered when broken and clear when fixed', async () => {
  const [broken, fixed] = await pair('sticky-header', (page) => page.evaluate(() => {
    const header = document.querySelector('header');
    return [...document.querySelectorAll('main input')].reverse().filter((field) => {
      field.focus();
      return field.getBoundingClientRect().top < header.getBoundingClientRect().bottom - 0.5;
    }).length;
  }), 600, 400);
  assert.ok(broken > 0);
  assert.equal(fixed, 0);
});

test('reflow: only the broken example scrolls sideways at 320px', async () => {
  const [broken, fixed] = await pair('reflow', (page) => page.evaluate(() => document.documentElement.scrollWidth), 320, 700);
  assert.ok(broken > 320);
  assert.ok(fixed <= 320);
});

test('text-spacing: only the broken example clips with WCAG spacing applied', async () => {
  const [broken, fixed] = await pair('text-spacing', async (page) => {
    await page.addStyleTag({ content: '*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important} p{margin-bottom:2em!important}' });
    return page.evaluate(() => [...document.querySelectorAll('main *')]
      .filter((el) => getComputedStyle(el).overflowY === 'hidden' && el.scrollHeight > el.clientHeight + 1).length);
  }, 320, 700);
  assert.ok(broken > 0);
  assert.equal(fixed, 0);
});

test('reduced-motion: the fixed example can be paused, and is still when reduced motion is on', async () => {
  const running = () => document.getAnimations().filter((a) => a.playState === 'running').length;
  const [state] = await withPages(['fixed'], async (page, kind) => {
    await open(page, find('reduced-motion', kind));
    const moving = await page.evaluate(running);
    await page.click('button');
    const paused = await page.evaluate(running);
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await open(page, find('reduced-motion', kind));
    return { moving, paused, reduced: await page.evaluate(running) };
  });
  assert.ok(state.moving > 0);
  assert.equal(state.paused, 0);
  assert.equal(state.reduced, 0);
});

test('contrast-token: the fixed example also passes in dark mode', async () => {
  const [ids] = await withPages(['fixed'], async (page, kind) => {
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
    await open(page, find('contrast-token', kind));
    // Ordinary text must survive the theme too, not only the text that was fixed.
    await page.evaluate(() => document.querySelector('main').insertAdjacentHTML('beforeend', '<h2>Heading</h2><p>Body text</p>'));
    return (await scan(page)).map((v) => v.id);
  });
  assert.deepEqual(ids, []);
});

test('error-summary: submitting mistakes moves focus to a summary that links to each field', async () => {
  const [state] = await withPages(['fixed'], async (page, kind) => {
    await open(page, find('error-summary', kind));
    await page.click('button');
    return page.evaluate(() => ({
      inSummary: !!document.activeElement.closest('#error-summary'),
      links: [...document.querySelectorAll('#error-summary a')].map((a) => !!document.querySelector(a.getAttribute('href'))),
    }));
  });
  assert.ok(state.inSummary);
  assert.ok(state.links.length >= 1 && state.links.every(Boolean));
});
