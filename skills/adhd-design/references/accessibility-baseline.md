# Accessibility baseline and compliance claims

Read this when you're building or reviewing anything people click, tab through or zoom, or when someone asks about WCAG, ADA, "compliance" or accessibility widgets. ADHD-considerate design sits on top of this baseline; it doesn't replace it. Everything here is Grade B unless marked. Sources are in `sources.md`.

## Contents
1. What you can and can't claim
2. Keyboard and focus
3. Targets and dragging
4. Zoom, reflow and text spacing
5. Structure and reader modes
6. Accessibility overlays
7. US law in brief

## 1. What you can and can't claim
- **Never say a product is "ADA compliant" or "WCAG compliant" on the strength of an AI review or an automated scan.** Say what was checked, what was found and what still needs a person.
- Still needed after any review with this skill: a keyboard-only pass, a screen-reader pass, a check at 200% zoom, and testing with disabled users, including people with ADHD.
- The reverse also holds. A page can meet every criterion below and still be overwhelming.

## 2. Keyboard and focus
- Every control works from the keyboard, and the focus indicator is visible (WCAG 2.4.7, AA). Don't remove outlines without a replacement that's at least as clear. For people who lose their place, visible focus is the "you are here" marker.
- Sticky headers, cookie bars and chat bubbles must not entirely hide the focused element (WCAG 2.4.11, AA). Aim for not hiding any of it (2.4.12, AAA). `scroll-padding-top` set to the sticky header's height usually fixes it.
- When a dialog closes, return focus to the control that opened it, so people don't have to find their place again.

## 3. Targets and dragging
- Pointer targets are at least 24 × 24 CSS px (WCAG 2.5.8, AA). Smaller ones pass if they're spaced so that a 24 px circle centred on each doesn't touch another target. Links inside a sentence, unmodified browser controls, and targets with a full-size equivalent on the page are also exempt. Around 44 px is more comfortable for primary and touch controls.
- Anything done by dragging also works with single clicks or taps, such as "Move up", "Move down" or "Move to…" (WCAG 2.5.7, AA).
- Keep destructive controls away from frequent ones. A slip costs more when attention is split.

## 4. Zoom, reflow and text spacing
- Text can be resized to 200% without losing anything (WCAG 1.4.4, AA). Never set `user-scalable=no` or a low `maximum-scale`.
- Content reflows at a width of 320 CSS px without scrolling in two directions, except for things like maps and data tables (WCAG 1.4.10, AA).
- Nothing is cut off or overlaps when people set line height to 1.5, paragraph spacing to 2, letter spacing to 0.12 and word spacing to 0.16 times the font size (WCAG 1.4.12, AA). Avoid fixed heights on text containers. These are values the layout must survive, not values you must use.

## 5. Structure and reader modes
- Use real `<main>`, `<nav>`, `<article>`, `<aside>`, `<button>` and headings in order. Screen readers depend on them, and browser reader modes use them to find the content.
- A working reader mode is a free quiet mode that people already know. For article-like pages, check that it opens and keeps the content before building a custom one.
- Honour `prefers-reduced-motion`, `prefers-color-scheme`, `prefers-contrast` and `forced-colors`.

## 6. Accessibility overlays
- Don't recommend widgets that promise compliance by adding a script. Fix the HTML, CSS and interaction instead.
- In April 2025 the US Federal Trade Commission finalised an order requiring accessiBe to pay $1 million over claims that its widget could make any website WCAG-compliant.
- A product's own settings, such as a calm toggle or text size, are fine. They're part of the product, not a patch over it.

## 7. US law in brief
This is background, not legal advice. Dates were checked in December 2026 and have already moved once, so check the source before quoting them.
- **State and local government (ADA Title II):** WCAG 2.1 AA, by April 26, 2027 for populations of 50,000 or more, and by April 26, 2028 for smaller ones and special districts. There are exceptions: https://www.ada.gov/resources/2024-03-08-web-rule/
- **Private businesses (ADA Title III):** the regulations set no specific web standard. WCAG 2.2 AA is a sensible build target, and it includes everything in 2.1 AA except the retired 4.1.1 Parsing. Send legal questions to a lawyer.
