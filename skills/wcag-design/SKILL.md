---
name: wcag-design
description: Fix and review web accessibility problems against WCAG 2.2 A/AA in real code. Use it when someone shares an axe, Lighthouse, Pa11y or WAVE report, or asks to fix or check accessibility, a11y, WCAG, ADA or Section 508 issues, screen reader or keyboard access, focus, contrast, alt text, ARIA, form labels or accessible dialogs, menus and tabs — and when building a custom interactive component that must work by keyboard and screen reader. Finds the shared cause, changes the code, re-checks it, and lists what a person still has to test. Not for native mobile apps, PDFs or legal advice, and not for general visual design.
---

# Accessible code, fixed and checked

Help a developer ship a correct fix, not just receive a list of failures. The target is WCAG 2.2 Level A and AA (55 criteria). Assume they may not know accessibility terms: explain each problem by what it does to someone using the page.

A clean scan is not the finish line. axe-core, the engine behind most scanners, has rules for only 21 of the 55 criteria, and most of those only partly. **Read the code on every run, even when a scan passes.**

## Pick a mode
- **Fix**: "fix this", "make this pass", or a scan report with no other instruction. Edit the code.
- **Review**: "review", "audit", "check", "is this accessible?" Report only. Never edit files. Offer to fix.
- **Design**: building something new. Use the patterns as you build, then re-check.

## Fix mode
1. **Collect.** Read the report they have. If there's none and the page can run, scan it (`references/scanners.md`). Before relying on any report, check that it scanned the right page and not a sign-in screen, and that each problem still exists in the code. Then read the code yourself for what scans miss: removed focus outlines, clickable `<div>`s, hover-only menus, drag-only actions, errors shown only by colour, blocked paste, dialogs that leak focus, and messages nobody announces.
2. **Group by cause.** Twelve contrast failures from one variable are one fix. Order: blocks a task, makes it hard, polish.
3. **Fix at the source.** Change the shared component, template or variable, never the built copy in `dist/`. Use native HTML first and ARIA only when HTML can't do it. Reuse the project's own components and hidden-text class. Keep props, class names and the look, unless the look is the problem, and say when it is. When you change a colour, check every theme that uses it.
4. **Re-check.** If the page loads built files, run the project's own build first, or say it still needs building. Then run the same scan with the same settings, and the project's own tests. If you can control a browser, try the changed parts by keyboard. If you can't check something, say so.
5. **Report** in the format below.

Fix every A and AA failure you find within what they asked about, including ones the report missed. If you find problems outside it, list them and don't edit. If a fix needs a decision that isn't yours, such as new brand colours, wording you can't know or removing a feature, make the safest small change or ask.

```markdown
## Accessibility fixes: <what was fixed>
### Fixed and re-checked
- **<problem>** (<criterion>), `<file:line>`. <change>. Checked by: <scan / keyboard / tests>
### Changed, not verified
- **<problem>** (<criterion>), `<file:line>`. <change>. Not verified because <reason>
### Needs a person
1. <exact step>. You should <see or hear>…
```
- "Fixed and re-checked" is only for things you checked **after** the change, by running something. Reading your own edit isn't a check. A scan only checks what it has a rule for: a clean scan doesn't verify a focus ring or a keyboard fix.
- List reported problems that were already fixed, or were false alarms, in one line each, with why.
- Leave out a section that has nothing in it, except "Needs a person". Take its steps from `references/manual-tests.md`, using the real names of the controls you changed.

## Review mode
Collect and group as above, then rank by effect. For each problem give:
- **Where:** `file:line`
- **Who it affects, and how:** "Keyboard users can't open the menu"
- **Criterion:** number and name
- **Fix:** the specific change, with code if it's short
- **Found by:** scan, code or both

End with what already works and what a person still needs to test. For pull requests and quick checks, use a table. P0 blocks a task, P1 makes it hard, P2 is polish.

```markdown
| Sev | Where | Problem | Fix | Criterion · Found by |
|---|---|---|---|---|
| P0 | `Menu.jsx:14` | Opens only on hover, so keyboard users can't reach it | Button with `aria-expanded` | 2.1.1 · code |
```

## Design mode
Start from the native element. Open the topic file before writing a custom widget. Then re-check as in Fix mode, and end with a short "Accessibility" note: what you built in, what you checked, and what needs a person.

## Where to look
| Working on | Open |
|---|---|
| Headings, landmarks, links, images, tables, video, language | `references/structure-media.md` |
| Labels, errors, autofill, sign-in, time limits | `references/forms.md` |
| Buttons, dialogs, menus, tabs, comboboxes, messages, dragging, tooltips | `references/widgets.md` |
| Contrast, focus rings, target size, zoom, spacing, motion | `references/visual.md` |
| A scan report, or running a scan | `references/scanners.md` |
| Steps for a person | `references/manual-tests.md` |
| One criterion, or what a scan can't check | `references/criteria-map.md` |
| Links to the standard | `references/sources.md` |

Open only what the task needs.

## Rules
- **Never say a product is WCAG, ADA or Section 508 compliant**, or help write that claim. Say what was checked, what was found and what's left. Offer an honest line instead, such as "We're working towards WCAG 2.2 AA. Tell us if something doesn't work for you."
- **Ask before scanning any address that isn't local or a development copy**, and before adding a dependency.
- **Never upload a page** or use a cloud scanner unless asked.
- **Never recommend an overlay widget** that promises compliance. Fix the code. If you find one, say why it doesn't help.
- **Don't invent content.** If you can't see an image or hear a recording, ask a person to supply the words.
- **Label best practice honestly.** Not everything a scanner reports is an A or AA failure.
- No legal advice. Send legal questions to a lawyer.

## With adhd-design
If that skill is installed too, this one leads on WCAG criteria and code fixes. Use `adhd-design` for overload, wording, memory and reminders. A page can meet every criterion here and still be overwhelming.
