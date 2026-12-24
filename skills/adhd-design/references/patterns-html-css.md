# Copy-paste patterns: HTML, CSS and vanilla JS

Read this when you're implementing one of these in plain HTML/CSS/JS. Each pattern names the principle it serves (see SKILL.md). The snippets are framework-free and accessible. Adapt the class names to the project.

## Contents
1. Persistent visible labels with an inline example
2. Specific, blame-free inline errors
3. Autosave with a quiet status
4. Undo toast instead of "Are you sure?"
5. Reduced motion
6. Step progress ("Step 2 of 3")
7. Filter chips with a visible Clear and an empty state that explains
8. "Pick up where you left off"
9. Concrete time labels

## 1. Persistent visible labels — P6, P10
```html
<label for="dob">Date of birth</label>
<p id="dob-hint" class="hint">For example, 30/07/1990</p>
<input id="dob" name="bday" autocomplete="bday" inputmode="numeric"
       aria-describedby="dob-hint dob-error">
<p id="dob-error" class="error" hidden></p>
```
Never use the placeholder as the only label: it vanishes as soon as someone types.

## 2. Specific, blame-free inline errors — P11
Validate when the person leaves the field, not on every keystroke.
```js
const input = document.getElementById('dob');
const error = document.getElementById('dob-error');
input.addEventListener('blur', () => {
  const ok = /^\d{2}\/\d{2}\/\d{4}$/.test(input.value.trim());
  error.hidden = ok;
  input.setAttribute('aria-invalid', String(!ok));
  if (!ok) error.textContent = 'Enter the date as DD/MM/YYYY, for example 30/07/1990.';
});
```
Say what to type. Don't say what they did wrong.

## 3. Autosave with a quiet status — P6, P9
```html
<p id="save-status" class="save-status" role="status" aria-live="polite"></p>
```
```js
const KEY = 'draft:profile';
const form = document.querySelector('form');
// Never store passwords, one-time codes, card details or files.
// Card fields need autocomplete="cc-…"; mark anything else private with data-no-save.
function canStore(name) {
  const field = form.elements.namedItem(name);
  const hint = field?.getAttribute?.('autocomplete') ?? '';
  return !['password', 'file'].includes(field?.type)
    && !/\bcc-|one-time-code|password/.test(hint)
    && !field?.hasAttribute?.('data-no-save');
}
// Restore
const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
for (const [name, value] of Object.entries(saved)) {
  const field = form.elements.namedItem(name);
  if (field && canStore(name)) field.value = value;
}
// Save (debounced)
let timer;
form.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    const data = Object.fromEntries([...new FormData(form)].filter(([n]) => canStore(n)));
    localStorage.setItem(KEY, JSON.stringify(data));
    document.getElementById('save-status').textContent = 'Saved';
  }, 600);
});
```
`aria-live="polite"` announces "Saved" to screen readers without interrupting them. Keep the visual status small and still.

## 4. Undo toast instead of "Are you sure?" — P11
```html
<div id="toast" class="toast" role="status" aria-live="polite" hidden>
  <span id="toast-text"></span>
  <button type="button" id="toast-undo">Undo</button>
</div>
```
```js
let undoFn = null, toastTimer;
function showUndo(message, undo) {
  undoFn = undo;
  document.getElementById('toast-text').textContent = message;
  const toast = document.getElementById('toast');
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToastWhenIdle, 8000);
}
// Stay open while someone is pointing at the toast or has focus in it
function hideToastWhenIdle() {
  const toast = document.getElementById('toast');
  if (toast.matches(':hover, :focus-within')) { toastTimer = setTimeout(hideToastWhenIdle, 2000); return; }
  toast.hidden = true; undoFn = null;
}
document.getElementById('toast-undo').addEventListener('click', () => {
  undoFn?.(); undoFn = null;
  document.getElementById('toast').hidden = true;
});

// Usage: do the action now, offer to reverse it
function deleteTask(task) {
  removeTask(task.id);
  showUndo(`Deleted “${task.title}”`, () => restoreTask(task));
}
```
Give people at least 8 seconds, and don't let the toast cover the primary action. A toast is easy to miss, so for anything that matters also keep a slower way back, such as a "Recently deleted" list. Keep real confirmation dialogs for truly irreversible actions, and name the action on the button ("Delete 3 files").

## 5. Reduced motion — P5
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
```js
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) startAmbientAnimation(); // anything decorative, opt-in only
```
The default should already be calm. This setting is for removing the rest.

## 6. Step progress — P7, P8
```html
<nav aria-label="Sign-up progress">
  <p class="step-count">Step 2 of 3: Delivery <span class="muted">· about 2 minutes left</span></p>
  <ol class="steps">
    <li class="done">Account</li>
    <li aria-current="step">Delivery</li>
    <li>Plan</li>
  </ol>
</nav>
```

## 7. Filter chips, Clear, and an empty state that explains — P3
```html
<div class="chips" role="group" aria-label="How long it takes">
  <button type="button" aria-pressed="false" data-filter="quick">Quick</button>
  <button type="button" aria-pressed="false" data-filter="evening">An evening</button>
</div>
<button type="button" id="clear-filters" hidden>Clear filters</button>
<p class="count" role="status" aria-live="polite"></p>
```
```js
function renderEmpty(list, hasFilters, query) {
  list.innerHTML = hasFilters
    ? '<p>Nothing matches with these filters on.</p><button type="button" data-clear>Clear filters</button>'
    : `<p>Nothing matches “${escapeHtml(query)}”. Try another word.</p>`;
}
```
Start each new view unfiltered, so filters from another screen never hide results without warning.

## 8. "Pick up where you left off" — P6, P9
```js
// When leaving or every few seconds
localStorage.setItem('resume', JSON.stringify({
  view: location.hash, itemId: current?.id, title: current?.title,
  scrollY: window.scrollY, at: Date.now() }));

// On load
const r = JSON.parse(localStorage.getItem('resume') || 'null');
if (r && Date.now() - r.at < 7 * 864e5) {
  showCard(`Pick up where you left off: ${r.title}`, () => {
    location.hash = r.view;
    requestAnimationFrame(() => window.scrollTo({ top: r.scrollY }));
  });
}
```

## 9. Concrete time labels — P7
```js
function dueLabel(date, now = new Date()) {
  const day = 864e5, start = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diff = Math.round((start(date) - start(now)) / day);
  const time = date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  const weekday = date.toLocaleDateString([], { weekday: 'long' });
  if (diff === 0) return `Today, ${time}`;
  if (diff === 1) return `Tomorrow, ${time}`;
  if (diff > 1 && diff < 7) return `${weekday} ${time} (in ${diff} days)`;
  if (diff === -1) return 'Was due yesterday'; // neutral, no red alarm
  if (diff < 0 && diff > -7) return `Was due ${weekday}`;
  if (diff < 0) return `Was due ${date.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}`;
  return date.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
}
const durationLabel = m => m <= 10 ? 'Quick' : m < 60 ? `About ${m} min` : `About ${Math.round(m / 30) / 2} hours`;
```
