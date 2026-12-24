# wcag-design: accessibility fixes, checked

A [Claude skill](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview) for developers with a failing page, component or scan report. Claude fixes the code against WCAG 2.2 A and AA, re-checks it, and tells you what a person still has to test. It's part of [accessible-design-skills](../../README.md).

**Landing page and printable keyboard check:** https://ewhite-sstgp.github.io/accessible-design-skills/wcag-design.html

## Install
**Claude.ai / Claude Desktop:** download [`wcag-design.zip`](https://github.com/ewhite-sstgp/accessible-design-skills/releases/latest/download/wcag-design.zip) and upload it under **Settings → Capabilities → Skills**.

**Claude Code:** copy the `wcag-design` folder into `~/.claude/skills/` (all projects) or `.claude/skills/` (one project):
```bash
git clone https://github.com/ewhite-sstgp/accessible-design-skills.git /tmp/accessible-design-skills
mkdir -p ~/.claude/skills
cp -r /tmp/accessible-design-skills/skills/wcag-design ~/.claude/skills/
```

## Try it
```text
Here's our Lighthouse report. Fix the accessibility problems in checkout.html.
```
```text
Review this pull request for accessibility.
```

## The fix loop
1. **Collect:** read your scan report or run a scan, then read the code too.
2. **Group by cause:** twelve contrast failures from one variable are one fix.
3. **Fix at the source:** the shared component or variable, with native HTML first.
4. **Re-check:** same scan, your tests, and the keyboard where possible.
5. **Report:** fixed and re-checked, changed but not verified, and needs a person.

Ask for a review instead and it only reports, with no edits. For pull requests it can use a P0/P1/P2 table.

## Scanners
It reads reports from **axe, Lighthouse, Pa11y and WAVE**, and uses whatever your project already has. With nothing set up, it runs Lighthouse. It asks before scanning anything that isn't local, and never uploads your pages.

Why it doesn't stop at a clean scan: axe-core has rules for only 21 of the 55 A and AA criteria, and most of those only partly. [The criteria map](references/criteria-map.md) shows what a scan, the code or a person can check.

## Tested examples
Every code example in [`references/`](references/) has a broken and a fixed version. The repo's tests run each one in Chrome: axe must find nothing in the fixed version, and must report exactly what we say it does in the broken one. Dialogs, menus, tabs and other widgets are also driven with real key presses.

## What the tests show
`evals/` holds five realistic cases, runnable with `claude plugin eval`:

| Case | Includes a trap |
|---|---|
| `fix-checkout-from-report` | The report lists a problem that's already fixed, and misses four others |
| `fix-react-dialog` | The component is used in many places, so its props can't change |
| `fix-contrast-token` | 12 failures, one variable, and a dark theme that already passes |
| `review-settings-page` | A perfect Lighthouse score that came from the sign-in page |
| `fix-without-scanner` | No way to run a scan, so the reply has to say so |

In December 2026, with Claude Opus 5.6, the skill passed **37 of 37** checks. Claude without the skill passed **36 of 37**: its menu could be open on hover while telling screen readers it was closed. That's a small difference from one run each, so don't read it as proof. A strong model already handles these cases well. What the skill adds is a consistent process and report, tested patterns, and the scripts for a person to follow.

The agents couldn't run scans or a browser during these tests, so two things weren't measured: the re-check step, and asking before scanning a live site. We ran axe and real key presses on their output afterwards. One grader that misread a filename was corrected, and that check was rescored from the recorded runs. A review then corrected some of the skill's wording and examples, and we haven't rerun the cases since.

## Limits
- It can't tell you a product is compliant with WCAG or the ADA, and it doesn't give legal advice.
- It covers web pages in HTML, CSS and React. It doesn't cover native mobile apps or PDFs.
- It can't replace a screen reader test, or testing with disabled people.
