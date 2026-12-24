# Colour, focus, size, zoom and motion

Open this for contrast, focus styles, target size, zoom, text spacing, orientation and animation. "Scan: silent" means axe reports no A or AA failure. Its best-practice rules may still say something.

## Contents
1. Contrast · 2. Colour alone · 3. Visible focus · 4. Focus hidden behind sticky bars · 5. Target size · 6. Reflow and zoom · 7. Text spacing · 8. Motion · 9. Short fixes

## 1. Contrast (1.4.3, 1.4.11)
| What | Minimum |
|---|---|
| Text | 4.5:1 |
| Large text: 24px and up, or 18.66px and up in bold | 3:1 |
| Control borders, icons, chart parts, focus rings and states people need to see | 3:1 against what's next to them |
| Disabled controls, logos, pure decoration | None |

**Spot it:** many contrast failures usually share one colour variable. Fix the variable, not each element.
<!-- example: contrast-token broken axe=color-contrast -->
```html
<style>
  :root { --text-muted: #999; }
  .hint, .meta { color: var(--text-muted); }
</style>
<p class="hint">We'll only use this for delivery updates.</p>
<p class="meta">Updated today</p>
```
<!-- example: contrast-token fixed -->
```html
<style>
  :root { --surface: #fff; --text: #1a1a1a; --text-muted: #595959; }
  @media (prefers-color-scheme: dark) { :root { --surface: #1a1a1a; --text: #f2f2f2; --text-muted: #b8b8b8; } }
  body { background: var(--surface); color: var(--text); }
  .hint, .meta { color: var(--text-muted); }
</style>
<p class="hint">We'll only use this for delivery updates.</p>
<p class="meta">Updated today</p>
```
1. Find every place the variable is set: light, dark, high contrast, brand themes.
2. Work out the ratio against **each** background it sits on, including hover and selected states.
3. Change only the values that fail. A darker grey that fixes light mode can break dark mode. If you set a background, set the text colour with it.
4. Edit the source file, not the built copy in `dist/` or `build/`.
5. Keep the hue. Move lightness just far enough to pass with a little to spare.

Ratio: `(L1 + 0.05) / (L2 + 0.05)`, using relative luminance with the lighter colour on top. Compute it with code, don't estimate. Never round 4.47 up to 4.5.

Scans can't judge text over images and gradients, and usually see only one theme and no hover states. 1.4.11 has no axe rule at all.

## 2. Colour alone (1.4.1)
**Spot it:** status dots, red-only errors, chart lines told apart by colour, links in text with no underline. **Scan: silent**, apart from links in text.
<!-- example: color-not-alone broken axe=none -->
```html
<ul>
  <li><span style="display:inline-block;width:10px;height:10px;background:#0a7d2c"></span> Payments</li>
  <li><span style="display:inline-block;width:10px;height:10px;background:#c00000"></span> Search</li>
</ul>
```
<!-- example: color-not-alone fixed -->
```html
<ul>
  <li><span style="display:inline-block;width:10px;height:10px;background:#0a7d2c"></span> Payments: working</li>
  <li><span style="display:inline-block;width:10px;height:10px;background:#c00000"></span> Search: down</li>
</ul>
```
**Confirm it:** view the page in greyscale.

## 3. Visible focus (2.4.7)
**Spot it:** `outline: none` or `outline: 0` with nothing in its place, often in a CSS reset. **Scan: silent.**
<!-- example: focus-visible broken axe=none -->
```html
<style>*:focus { outline: none; }</style>
<button>Save</button>
```
<!-- example: focus-visible fixed -->
```html
<style>
  :focus-visible { outline: 3px solid #0b57d0; outline-offset: 2px; }
</style>
<button>Save</button>
```
Delete the reset first, or it may win. Give the ring 3:1 against the background in every theme. Prefer `outline` to `box-shadow`, which disappears in Windows high contrast mode.

**Confirm it:** press Tab through the whole page. You can always point to where you are.

## 4. Focus hidden behind sticky bars (2.4.11)
**Spot it:** `position: sticky` or `fixed` headers, cookie bars, chat buttons. It shows up when tabbing **backwards**. **Scan: silent.**
<!-- example: sticky-header broken axe=none -->
```html
<style>
  body { margin: 0; }
  header { position: sticky; top: 0; height: 100px; background: #fff; border-bottom: 1px solid #767676; }
  main label { display: block; margin: 40px 16px; }
</style>
<header>Pawline</header>
<main>
  <label>First name <input></label> <label>Last name <input></label> <label>Street <input></label>
  <label>City <input></label> <label>State <input></label> <label>Phone <input></label>
  <label>Pet name <input></label> <label>Notes <input></label>
</main>
```
<!-- example: sticky-header fixed -->
```html
<style>
  html { scroll-padding-top: 116px; }
  body { margin: 0; }
  header { position: sticky; top: 0; height: 100px; background: #fff; border-bottom: 1px solid #767676; }
  main label { display: block; margin: 40px 16px; }
</style>
<header>Pawline</header>
<main>
  <label>First name <input></label> <label>Last name <input></label> <label>Street <input></label>
  <label>City <input></label> <label>State <input></label> <label>Phone <input></label>
  <label>Pet name <input></label> <label>Notes <input></label>
</main>
```
Use `scroll-padding-bottom` for bars at the bottom. The criterion fails only when the control is entirely hidden, but aim to show all of it.

**Confirm it:** Tab to the end, then Shift+Tab all the way back.

## 5. Target size (2.5.8)
**Spot it:** small icon buttons side by side. axe has a rule, off by default. Lighthouse turns it on.
<!-- example: target-size broken axe=target-size -->
```html
<style>.icon { width: 16px; height: 16px; padding: 0; border: 0; }</style>
<button class="icon" aria-label="Edit">✎</button><button class="icon" aria-label="Delete">×</button>
```
<!-- example: target-size fixed -->
```html
<style>.icon { min-width: 44px; min-height: 44px; padding: 0; border: 0; }</style>
<button class="icon" aria-label="Edit">✎</button> <button class="icon" aria-label="Delete">×</button>
```
The minimum is 24 by 24 CSS px. A smaller target passes if a 24px circle centred on it doesn't touch another target or its circle. Links within sentences and unstyled browser controls are exempt. Around 44px is more comfortable on touch screens. To keep the icon small, grow the padding, not the picture.

## 6. Reflow and zoom (1.4.10, 1.4.4)
**Spot it:** fixed widths, `100vw`, `white-space: nowrap`, and `user-scalable=no` or `maximum-scale` in the viewport tag. axe catches the viewport tag only.
<!-- example: reflow broken axe=none -->
```html
<div style="width:960px">
  <h1>Orders</h1>
  <p>Your next box arrives on Friday. You can change it until Wednesday evening.</p>
</div>
```
<!-- example: reflow fixed -->
```html
<div style="max-width:960px">
  <h1>Orders</h1>
  <p>Your next box arrives on Friday. You can change it until Wednesday evening.</p>
</div>
```
Use `max-width`, `flex-wrap`, and grids such as `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))`. Data tables, maps and diagrams may scroll sideways, but only inside their own box. Size text in `rem`.

**Confirm it:** set the window to 1280px wide and zoom to 400%, which equals 320px. Then check 200% zoom for cut-off text.

## 7. Text spacing (1.4.12)
**Spot it:** fixed heights with `overflow: hidden` on anything holding text, and inline spacing marked `!important`. **Scan: silent**, apart from the inline case.
<!-- example: text-spacing broken axe=none -->
```html
<div style="width:240px;height:58px;overflow:hidden">Your next box arrives on Friday. You can change it until Wednesday evening.</div>
```
<!-- example: text-spacing fixed -->
```html
<div style="max-width:240px;min-height:58px">Your next box arrives on Friday. You can change it until Wednesday evening.</div>
```
**Confirm it:** apply line height 1.5, paragraph spacing 2, letter spacing 0.12 and word spacing 0.16 (times the font size). Nothing is cut off. These are values the page must survive, not values to use.

## 8. Motion (2.2.2, 2.3.1)
**Spot it:** carousels, looping animation, autoplaying video, live tickers. **Scan: silent**, apart from `<blink>` and `<marquee>`.
<!-- example: reduced-motion broken axe=none -->
```html
<style>
  @keyframes slide { to { transform: translateX(40px); } }
  .promo { animation: slide 2s infinite alternate; }
</style>
<p class="promo">Free delivery this week</p>
```
<!-- example: reduced-motion fixed -->
```html
<style>
  @keyframes slide { to { transform: translateX(40px); } }
  .promo { animation: slide 2s infinite alternate; }
  .promo.paused { animation-play-state: paused; }
  @media (prefers-reduced-motion: reduce) { .promo { animation: none; } }
</style>
<p class="promo">Free delivery this week</p>
<button type="button">Pause animation</button>
<script>
  const button = document.querySelector('button');
  button.addEventListener('click', () => {
    const paused = document.querySelector('.promo').classList.toggle('paused');
    button.textContent = paused ? 'Play animation' : 'Pause animation';
  });
</script>
```
Moving, blinking or scrolling content that starts by itself, lasts over 5 seconds and sits beside other content needs a pause, stop or hide control. Content that updates itself, such as a live ticker, needs one however short it is, or a way to set how often it updates. Honouring `prefers-reduced-motion` is good practice but doesn't replace the control. Removing the motion solves both.

Nothing may flash more than three times in a second (2.3.1). Treat this as urgent: it can cause seizures.

## 9. Short fixes
- **Orientation (1.3.4):** remove "please rotate your device" screens and orientation locks, unless the layout is essential, such as a piano app. Check `orientation` in the web app manifest too.
