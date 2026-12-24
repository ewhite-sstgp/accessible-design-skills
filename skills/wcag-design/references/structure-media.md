# Structure, links, images and media

Open this for page structure, headings, links, images, tables, audio, video and page language. Each fix shows how to spot the problem, broken and fixed code, and how to confirm it. "Scan: silent" means axe reports no A or AA failure. Its best-practice rules may still say something. Either way, only reading the code or trying the page finds the real problem.

## Contents
1. Images · 2. Links with no name · 3. Headings and landmarks · 4. Skip link · 5. Data tables · 6. Video and audio · 7. Short fixes

## 1. Images (1.1.1, 1.4.5)
**Spot it:** `<img>` with no `alt`, `alt` that repeats the file name, or icons and `<svg>` that carry meaning but have no name.
<!-- example: image-alt broken axe=image-alt -->
```html
<img src="q3.png" width="320" height="180">
```
<!-- example: image-alt fixed -->
```html
<img src="q3.png" width="320" height="180" alt="Orders rose from 1,200 in July to 1,900 in September.">
<img src="divider.png" width="320" height="8" alt="">
```
- Write what the image tells people here, not what it looks like. In a link or button, write the destination or action.
- Decorative images get `alt=""`. Leaving `alt` off makes some screen readers read the file name.
- Never invent details you can't see. If you can't open the image, put it under "Needs a person" and say what the text should cover.
- Images of text (1.4.5): replace them with real text and CSS. Logos are exempt.

**Confirm it:** read the page with images off. Nothing is missing.

## 2. Links with no name, or a vague one (2.4.4, 4.1.2)
**Spot it:** links holding only an icon, and "Read more" or "Click here" with nothing around them to explain.
<!-- example: icon-link broken axe=link-name -->
```html
<a href="/cart"><svg width="32" height="32" viewBox="0 0 32 32"><path d="M4 6h4l3 14h13"/></svg></a>
```
<!-- example: icon-link fixed -->
```html
<style>
  .visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
</style>
<a href="/cart">
  <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true"><path d="M4 6h4l3 14h13"/></svg>
  <span class="visually-hidden">Cart</span>
</a>
```
Hidden text gets translated with the page. `aria-label` works too, but translation tools often skip it. Look for an existing hidden-text class before adding one.

**Confirm it:** read each link's text alone, then with its sentence, list item or table cell. The purpose is clear.

## 3. Headings and landmarks (1.3.1, 2.4.6)
**Spot it:** styled `<div>`s acting as headings, headings picked for their size, no `<main>`. **Scan: silent** on the fake headings. Best-practice rules may report a missing `<main>` or `<h1>`.
<!-- example: headings-landmarks broken axe=none -->
```html
<div class="nav"><a href="/orders">Orders</a></div>
<div class="page-title" style="font-size:2rem">Delivery settings</div>
<div class="section-title" style="font-size:1.4rem">Address</div>
<p>12 High Street</p>
```
<!-- example: headings-landmarks fixed -->
```html
<header><nav aria-label="Main"><a href="/orders">Orders</a></nav></header>
<main>
  <h1>Delivery settings</h1>
  <h2>Address</h2>
  <p>12 High Street</p>
</main>
```
Keep the class names so the look doesn't change. Lists that look like lists should be `<ul>`, `<ol>` or `<dl>`. Headings and labels must describe what follows (2.4.6): "Address", not "Section 2".

**Confirm it:** list the headings in order. They read like a table of contents.

## 4. Skip link (2.4.1)
**Spot it:** a header with many links before the content. **Scan: silent** when the page has a `<main>` or headings, which can satisfy the criterion for screen readers but don't help people using only a keyboard.
<!-- example: skip-link broken axe=none -->
```html
<header><nav aria-label="Main"><a href="/a">Shop</a> <a href="/b">Orders</a> <a href="/c">Help</a></nav></header>
<main><h1>Orders</h1></main>
```
<!-- example: skip-link fixed -->
```html
<style>
  .skip-link { position: absolute; left: 8px; top: 8px; padding: 12px; background: #fff; color: #1a1a1a; }
  .skip-link:not(:focus) { clip-path: inset(50%); width: 1px; height: 1px; overflow: hidden; padding: 0; }
</style>
<a class="skip-link" href="#content">Skip to content</a>
<header><nav aria-label="Main"><a href="/a">Shop</a> <a href="/b">Orders</a> <a href="/c">Help</a></nav></header>
<main id="content" tabindex="-1"><h1>Orders</h1></main>
```
**Confirm it:** load the page, press Tab, then Enter, then Tab. Focus lands inside the content.

## 5. Data tables (1.3.1)
**Spot it:** header cells made with `<td>` and bold text. **Scan: silent** in axe by default. Lighthouse checks larger tables (`td-has-header`).
<!-- example: data-table broken axe=none -->
```html
<table>
  <tr><td><b>Plan</b></td><td><b>Price</b></td></tr>
  <tr><td>Basic</td><td>$5</td></tr>
</table>
```
<!-- example: data-table fixed -->
```html
<table>
  <caption>Plans and monthly prices</caption>
  <thead><tr><th scope="col">Plan</th><th scope="col">Price</th></tr></thead>
  <tbody><tr><th scope="row">Basic</th><td>$5</td></tr></tbody>
</table>
```
Don't use tables for layout. CSS such as `display: block` on table parts can remove their meaning in some browsers. To let a wide table scroll, wrap it in a scrolling `<div tabindex="0" role="region" aria-label="…">`.

**Confirm it:** in a screen reader, move across a row. The column names are read out.

## 6. Video and audio (1.2.1, 1.2.2, 1.2.3, 1.2.4, 1.2.5, 1.4.2)
**Spot it:** `<video>` with no captions track. axe marks this "needs review", not as a failure, because captions may be part of the picture.
<!-- example: video-captions broken axe=none -->
```html
<video controls src="setup.mp4"></video>
```
<!-- example: video-captions fixed -->
```html
<video controls src="setup.mp4">
  <track kind="captions" src="setup.en.vtt" srclang="en" label="English" default>
</video>
<p><a href="setup-transcript.html">Transcript: setting up your account, with descriptions of what's on screen</a></p>
```
This example still needs audio description if the picture shows something the soundtrack doesn't say (1.2.5).

| Content | Needed for A and AA |
|---|---|
| Recorded audio only | Transcript (1.2.1) |
| Recorded video, no sound | Transcript or audio description (1.2.1) |
| Recorded video with sound | Captions (1.2.2) **and** audio description (1.2.5). Description also meets 1.2.3 |
| Live video with sound | Live captions (1.2.4) |
| Sound that plays by itself for over 3 seconds | A way to pause, stop or mute it (1.4.2). Better: don't autoplay |

A transcript helps, but doesn't replace captions or, at AA, audio description. Automatic captions need a person to correct them. Never write captions for speech you haven't heard: add the `<track>`, then list the file under "Needs a person".

## 7. Short fixes
- **Reading order (1.3.2):** the HTML order should match the meaning. Look for CSS `order`, `row-reverse`, grid placement and absolute positioning that change it. Move the HTML instead.
- **Sensory instructions (1.3.3):** "Press the green button on the right" becomes "Press **Save**".
- **Page title (2.4.2):** unique, with the page before the site: "Delivery settings – Pawline". In single-page apps, update `document.title` on every route change, and move focus to the new `<h1>` (with `tabindex="-1"`) or announce the page.
- **More than one way to a page (2.4.5):** offer two of menu, search, site map or related links. Steps in a process are exempt.
- **Page language (3.1.1):** `<html lang="en">`, matching the content. Set it per page on translated sites.
- **Language of parts (3.1.2):** `<span lang="fr">`. Names, technical terms and everyday loan words don't need it.
- **Consistent navigation (3.2.3):** repeated menus keep the same order. Build them from one shared component.
- **Consistent names (3.2.4):** the same action has the same label and icon everywhere, not "Search" here and "Find" there.
- **Consistent help (3.2.6):** if help, contact or chat links repeat across pages, keep them in the same relative place.
