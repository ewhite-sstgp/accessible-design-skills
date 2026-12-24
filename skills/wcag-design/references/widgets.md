# Interactive components

Open this for anything people click, open, drag or operate: buttons, dialogs, menus, tabs, comboboxes, messages, reordering and tooltips. Every fixed example here has been driven with real key presses. "Scan: silent" means axe reports no A or AA failure. Its best-practice rules may still say something.

## Contents
1. Native element first · 2. Buttons · 3. Dialogs · 4. Menus · 5. Tabs · 6. Comboboxes · 7. Messages · 8. Dragging · 9. Tooltips · 10. Short fixes

## 1. Use the native element first
| Need | Use |
|---|---|
| Do something | `<button type="button">` |
| Go somewhere | `<a href>` |
| Dialog | `<dialog>` with `showModal()` |
| Show and hide a section | `<details>` and `<summary>`, or a button with `aria-expanded` |
| Pick one from a list | `<select>` or radio buttons |
| Suggest values while typing | `<input list>` with `<datalist>` |

Native elements bring keyboard support, names, roles and states with them. Adding `role` changes only what's announced: you still have to write all the behaviour. If the project already has a tested component or library for this, use it instead of these examples.

When you do write a custom widget, all of these must be right (4.1.2, 2.1.1):
- a name, a role and a state that updates
- every action possible by keyboard
- focus that goes somewhere sensible and is never lost
- a way out with Tab or Escape (2.1.2)

## 2. Buttons (2.1.1, 4.1.2)
**Spot it:** click handlers on `<div>`, `<span>` or `<li>`, and `<a>` with no `href`. **Scan: silent.**
<!-- example: real-button broken axe=none -->
```html
<div class="btn" onclick="document.querySelector('output').textContent++">Add a box</div>
<p>Boxes: <output>0</output></p>
```
<!-- example: real-button fixed -->
```html
<button type="button" class="btn" onclick="document.querySelector('output').textContent++">Add a box</button>
<p>Boxes: <output>0</output></p>
```
Reset the look with CSS (`font: inherit; border: 0; background: none`) if the design needs it, but keep the focus ring. Don't stop at `role="button"` and `tabindex="0"`: that still needs key handling for Enter and Space.

**Confirm it:** Tab to it. Enter and Space each work once.

## 3. Dialogs (2.4.3, 2.1.2, 4.1.2)
**Spot it:** an overlay `<div>` shown by a class. Tab carries on into the page behind, and Escape does nothing. **Scan: silent.**
<!-- example: dialog broken axe=none -->
```html
<button type="button" onclick="document.getElementById('box').hidden = false">Cancel order</button>
<div id="box" class="modal" hidden>
  <p>Cancel this order?</p>
  <button type="button" onclick="document.getElementById('box').hidden = true">Yes, cancel it</button>
</div>
```
<!-- example: dialog fixed -->
```html
<button type="button" id="open">Cancel order</button>
<dialog id="box" aria-labelledby="box-title">
  <h2 id="box-title">Cancel this order?</h2>
  <form method="dialog">
    <button value="keep">Keep my order</button>
    <button value="cancel">Cancel the order</button>
  </form>
</dialog>
<script>
  const box = document.getElementById('box');
  document.getElementById('open').addEventListener('click', () => box.showModal());
  box.addEventListener('close', () => {
    if (box.returnValue === 'cancel') { /* cancel the order */ }
    box.returnValue = '';
  });
</script>
```
`showModal()` moves focus in, makes the page behind unreachable, closes on Escape and returns focus to the opener. The `open` attribute does none of that. `show()` moves focus, but leaves the page behind reachable and ignores Escape.

In React, keep the component's props and drive the native element:
<!-- example: dialog broken axe=none -->
```jsx
import { useState } from 'react';

function Dialog({ open, onClose, title, children }) {
  if (!open) return null;
  return <div className="overlay"><div className="modal"><b>{title}</b>{children}<span onClick={onClose}>×</span></div></div>;
}

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}>Cancel order</button>
      <Dialog open={open} onClose={() => setOpen(false)} title="Cancel this order?"><p>You won't be charged.</p></Dialog>
    </>
  );
}
```
<!-- example: dialog fixed -->
```jsx
import { useEffect, useId, useRef, useState } from 'react';

function Dialog({ open, onClose, title, children }) {
  const ref = useRef(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog ref={ref} aria-labelledby={titleId} onClose={() => { if (open) onClose(); }}>
      <h2 id={titleId}>{title}</h2>
      {children}
      <button type="button" onClick={() => ref.current.close()}>Close</button>
    </dialog>
  );
}

export default function Example() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>Cancel order</button>
      <Dialog open={open} onClose={() => setOpen(false)} title="Cancel this order?"><p>You won't be charged.</p></Dialog>
    </>
  );
}
```
Every way out goes through the native `close` event, so `onClose` runs once: on Escape, on Close, and not at all when the parent closed it. Keep the dialog mounted and let `open` drive it. Removing it from the page while open loses focus. If the opener disappears (a deleted row, say), move focus to the nearest heading or the next item.

**Confirm it:** open it by keyboard, Tab round, press Escape. Focus is back on the button that opened it.

## 4. Menus and dropdowns (2.1.1, 4.1.2, 1.4.13)
**Spot it:** submenus shown only with `:hover`. **Scan: silent.**
<!-- example: disclosure-menu broken axe=none -->
```html
<style>
  .sub { display: none; }
  .has-sub:hover .sub { display: block; }
</style>
<nav aria-label="Main"><ul>
  <li class="has-sub"><span>Shop</span>
    <ul class="sub"><li><a href="/food">Food</a></li><li><a href="/toys">Toys</a></li></ul>
  </li>
</ul></nav>
```
<!-- example: disclosure-menu fixed -->
```html
<nav aria-label="Main"><ul>
  <li>
    <button type="button" aria-expanded="false" aria-controls="shop-links">Shop</button>
    <ul id="shop-links" hidden><li><a href="/food">Food</a></li><li><a href="/toys">Toys</a></li></ul>
  </li>
</ul></nav>
<script>
  const toggle = document.querySelector('[aria-controls="shop-links"]');
  const links = document.getElementById('shop-links');
  const setOpen = (open) => { toggle.setAttribute('aria-expanded', String(open)); links.hidden = !open; };
  toggle.addEventListener('click', () => setOpen(links.hidden));
  toggle.parentElement.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !links.hidden) { setOpen(false); toggle.focus(); }
  });
</script>
```
Site navigation is a list of links behind a button. Don't add `role="menu"`: it promises arrow keys and app-style behaviour, and hides the links' normal role.

**Confirm it:** open it with Enter, Tab through the links, press Escape. Focus returns to the button.

## 5. Tabs (2.1.1, 4.1.2)
**Spot it:** clickable `<div>`s with an `active` class. **Scan: silent.** If each tab has its own address, use links in a `<nav>` with `aria-current="page"` instead.
<!-- example: tabs broken axe=none -->
```html
<div class="tab active" onclick="b.hidden = true; a.hidden = false">Plan</div>
<div class="tab" onclick="a.hidden = true; b.hidden = false">Billing</div>
<div id="a">Basic plan</div>
<div id="b" hidden>Paid by card</div>
```
<!-- example: tabs fixed -->
```html
<div role="tablist" aria-label="Account">
  <button type="button" role="tab" id="t1" aria-controls="p1" aria-selected="true">Plan</button>
  <button type="button" role="tab" id="t2" aria-controls="p2" aria-selected="false" tabindex="-1">Billing</button>
  <button type="button" role="tab" id="t3" aria-controls="p3" aria-selected="false" tabindex="-1">History</button>
</div>
<div role="tabpanel" id="p1" aria-labelledby="t1" tabindex="0">Basic plan</div>
<div role="tabpanel" id="p2" aria-labelledby="t2" tabindex="0" hidden>Paid by card</div>
<div role="tabpanel" id="p3" aria-labelledby="t3" tabindex="0" hidden>Three orders</div>
<script>
  const tabs = [...document.querySelectorAll('[role=tab]')];
  const select = (chosen) => tabs.forEach((tab) => {
    const on = tab === chosen;
    tab.setAttribute('aria-selected', String(on));
    tab.tabIndex = on ? 0 : -1;
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !on;
    if (on) tab.focus();
  });
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (event) => {
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      select(tabs.at(next % tabs.length));
    });
  });
</script>
```
**Confirm it:** Tab reaches the tabs once. Arrow keys switch, and the next Tab goes to the panel.

## 6. Comboboxes (4.1.2, 2.1.1)
**First ask whether a native control would do.** Under about 15 fixed options, use `<select>`. For simple suggestions, use `<datalist>`. Write a custom one only for filtering, rich options or results from a server, and prefer a tested library.

**Spot it:** a text field with a list of clickable `<div>`s under it. **Scan: silent.**
<!-- example: combobox broken axe=none -->
```html
<label for="flavour">Flavour</label>
<input id="flavour">
<div class="results"><div onclick="flavour.value = 'Salmon'">Salmon</div><div onclick="flavour.value = 'Seafood'">Seafood</div></div>
```
<!-- example: combobox fixed -->
```html
<style>
  [role=option][aria-selected=true] { background: #0b57d0; color: #fff; outline: 2px solid transparent; }
</style>
<label for="flavour">Flavour</label>
<input id="flavour" role="combobox" autocomplete="off" aria-autocomplete="list" aria-expanded="false" aria-controls="flavour-list">
<ul id="flavour-list" role="listbox" aria-label="Flavours" hidden></ul>
<p id="flavour-count" role="status"></p>
<script>
  const flavours = ['Beef', 'Chicken', 'Salmon', 'Seafood', 'Turkey'];
  const input = document.getElementById('flavour');
  const list = document.getElementById('flavour-list');
  const count = document.getElementById('flavour-count');
  let current = -1;

  function highlight(index) {
    current = index;
    [...list.children].forEach((option, i) => option.setAttribute('aria-selected', String(i === index)));
    if (index < 0) return input.removeAttribute('aria-activedescendant');
    input.setAttribute('aria-activedescendant', list.children[index].id);
    list.children[index].scrollIntoView({ block: 'nearest' });
  }
  function close() {
    highlight(-1);
    list.hidden = true;
    input.setAttribute('aria-expanded', 'false');
  }
  function choose(text) { input.value = text; count.textContent = ''; close(); }
  function show() {
    const matches = flavours.filter((name) => name.toLowerCase().includes(input.value.toLowerCase()));
    list.replaceChildren(...matches.map((name, i) => {
      const option = Object.assign(document.createElement('li'), { id: `flavour-${i}`, textContent: name });
      option.setAttribute('role', 'option');
      option.addEventListener('mousedown', (event) => event.preventDefault()); // keep focus in the field
      option.addEventListener('click', () => choose(name));
      return option;
    }));
    highlight(-1);
    list.hidden = matches.length === 0;
    input.setAttribute('aria-expanded', String(!list.hidden));
    count.textContent = matches.length === 1 ? '1 result' : `${matches.length} results`;
  }
  input.addEventListener('input', show);
  input.addEventListener('blur', close);
  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (list.hidden) show();
      const total = list.children.length;
      if (!total) return;
      const step = event.key === 'ArrowDown' ? 1 : -1;
      highlight(current < 0 ? (step > 0 ? 0 : total - 1) : (current + step + total) % total);
    } else if (event.key === 'Enter' && current >= 0) {
      event.preventDefault();
      choose(list.children[current].textContent);
    } else if (event.key === 'Escape') {
      close();
    }
  });
</script>
```
Focus stays in the field, and `aria-activedescendant` points at the highlighted option. The highlight must be visible (2.4.7): people using a keyboard need to see what Enter will choose. The transparent outline appears in Windows high contrast mode, where background colours are dropped.

**Confirm it:** type, press Down twice, then Enter. A screen reader reads the number of results and each option.

## 7. Messages that appear (4.1.3)
**Spot it:** toasts, "Saved", search counts or cart updates added to the page with no live region. **Scan: silent.**
<!-- example: toast broken axe=none -->
```html
<button type="button" onclick="this.insertAdjacentHTML('afterend', '<div class=toast>Saved</div>')">Save</button>
```
<!-- example: toast fixed -->
```html
<button type="button" id="save">Save</button>
<div id="message" role="status"></div>
<script>
  document.getElementById('save').addEventListener('click', () => {
    const message = document.getElementById('message');
    message.textContent = '';
    setTimeout(() => { message.textContent = 'Saved'; }, 100);
  });
</script>
```
- The `role="status"` element must be in the page, empty, before the message arrives. Clearing it first makes a repeated message get announced again.
- Use `role="alert"` only for urgent problems: it interrupts.
- Don't move focus to a toast. If it holds an action such as Undo, keep it up long enough to reach, or offer the action elsewhere too.

## 8. Dragging (2.5.7, 2.1.1)
**Spot it:** `draggable`, sortable-list libraries, sliders and map panning with no other way to do it. **Scan: silent.** Keyboard support alone doesn't meet 2.5.7, which needs a single-tap way for people who use a pointer but can't drag.
<!-- example: reorder broken axe=none -->
```html
<ul><li draggable="true">Chicken box</li><li draggable="true">Salmon box</li></ul>
```
<!-- example: reorder fixed -->
```html
<ul id="boxes">
  <li data-name="Chicken" draggable="true">Chicken box</li>
  <li data-name="Salmon" draggable="true">Salmon box</li>
  <li data-name="Turkey" draggable="true">Turkey box</li>
</ul>
<p id="order-status" role="status"></p>
<script>
  const boxes = document.getElementById('boxes');
  for (const item of boxes.children) {
    for (const [step, label] of [[-1, 'up'], [1, 'down']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.move = step;
      button.textContent = `Move ${label}`;
      button.setAttribute('aria-label', `Move ${label}: ${item.dataset.name} box`);
      button.style.cssText = 'min-height:32px;margin:4px';
      item.append(' ', button);
    }
  }
  boxes.addEventListener('click', (event) => {
    const button = event.target.closest('[data-move]');
    if (!button) return;
    const item = button.closest('li');
    if (button.dataset.move === '1') item.nextElementSibling?.after(item);
    else item.previousElementSibling?.before(item);
    button.focus(); // moving the item in the page can drop focus
    const place = [...boxes.children].indexOf(item) + 1;
    document.getElementById('order-status').textContent = `${item.dataset.name} box, ${place} of ${boxes.children.length}`;
  });
</script>
```
Don't set `disabled` on "Move up" when an item reaches the top. That throws away keyboard focus.

## 9. Tooltips (1.4.13, 4.1.2)
**Spot it:** text shown only with `:hover`, so keyboard users never see it (2.1.1), or a tip that Escape can't dismiss. **Scan: silent.** The `title` attribute is exempt from 1.4.13 because the browser controls it. It's still a poor choice, since keyboard and touch users can't see it: suggest a change, but don't report it as a 1.4.13 failure. First ask whether the text could simply stay visible.
<!-- example: tooltip broken axe=none -->
```html
<style>
  .tip { display: none; }
  .tip-wrap:hover .tip { display: block; }
</style>
<div class="tip-wrap">
  <button type="button">Renew</button>
  <div class="tip">We'll charge your card on the 1st</div>
</div>
```
<!-- example: tooltip fixed -->
```html
<style>
  .tip-wrap { position: relative; display: inline-block; }
  .tip { position: absolute; left: 0; top: 100%; width: 220px; padding: 8px; background: #1a1a1a; color: #fff; visibility: hidden; transition: visibility 0s 0.3s; }
  .tip-wrap:is(:hover, :focus-within):not(.dismissed) .tip { visibility: visible; transition-delay: 0s; }
  .tip-wrap.dismissed .tip { transition: none; }
</style>
<span class="tip-wrap">
  <button type="button" aria-describedby="renew-tip">Renew</button>
  <span class="tip" role="tooltip" id="renew-tip">We'll charge your card on the 1st</span>
</span>
<script>
  const wrap = document.querySelector('.tip-wrap');
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') wrap.classList.add('dismissed'); });
  for (const type of ['mouseenter', 'focusin']) wrap.addEventListener(type, () => wrap.classList.remove('dismissed'));
</script>
```
It must show on focus as well as hover, close with Escape without moving the pointer, and stay open while the pointer is on it. That's why there's no gap between the button and the tip, and why it waits 0.3 seconds before hiding. Never put links or buttons in a tooltip.

## 10. Short fixes
- **Focus order (2.4.3):** remove `tabindex` values above 0. Put new content right after the control that reveals it.
- **Focus causes surprises (3.2.1):** no submitting, navigating or opening windows on `focus`.
- **Keyboard traps (2.1.2):** check embeds, code editors and rich text fields. If Tab is used for typing, offer and explain another way out.
- **Single-key shortcuts (2.1.4):** let people turn off or change them, require Ctrl or Alt, or listen only while the widget has focus.
- **Label in name (2.5.3):** the accessible name contains the visible words, ideally first. "Search" with `aria-label="Find products"` fails.
- **Press and release (2.5.2):** act on `click`, not `mousedown`, `pointerdown` or `touchstart`.
- **Gestures (2.5.1):** give swipes, pinches and drawn paths buttons, such as Next, Previous, + and −.
- **Shake and tilt (2.5.4):** add a button that does the same, and a setting to turn the motion off.
- **Hidden but focusable (4.1.2):** never put `aria-hidden="true"` on something that holds focusable controls. Use `hidden` or `inert`.
