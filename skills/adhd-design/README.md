# adhd-design: ADHD-considerate UI design

A [Claude skill](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview) that makes Claude design, and review, user interfaces with ADHD in mind. It's part of [accessible-design-skills](../../README.md).

- **Layout and navigation:** chunking, one job per screen, one clear next step, fewer choices, forgiving search and filters, predictable navigation, purposeful motion.
- **Words and forms:** plain writing, persistent labels, no redundant entry, autosave, specific blame-free errors, undo over "are you sure?".
- **Time, tasks and reminders:** visible time, small steps with progress, if-then starts, calm and actionable notifications, picking up where you left off.

About 1 in 40 adults has persistent ADHD, and around 1 in 15 has clear symptoms. Designing for ADHD also helps anyone who is tired, interrupted or stressed.

**Landing page and printable checklist:** https://ewhite-sstgp.github.io/accessible-design-skills/adhd-design.html

## Install
**Claude.ai / Claude Desktop:** download [`adhd-design.zip`](https://github.com/ewhite-sstgp/accessible-design-skills/releases/latest/download/adhd-design.zip) and upload it under **Settings → Capabilities → Skills**.

**Claude Code:** copy the `adhd-design` folder into `~/.claude/skills/` (all projects) or `.claude/skills/` (one project):
```bash
git clone https://github.com/ewhite-sstgp/accessible-design-skills.git /tmp/accessible-design-skills
mkdir -p ~/.claude/skills
cp -r /tmp/accessible-design-skills/skills/adhd-design ~/.claude/skills/
```

## Try it
```text
Design a weekly meal-planning view using the adhd-design skill.
```
```text
Review this settings page for ADHD. Is it overwhelming?
```

## Two modes
- **Design:** when Claude builds or restyles a UI, it applies twelve principles and ends with a short "Considerate design" note listing what it did.
- **Review:** Claude returns ranked findings. Each one names the principle and its evidence grade, and gives a specific fix with a before and after. For pull requests and tickets, ask for the compact P0/P1/P2 table.

It adds to your visual direction (a brand, a design system, Anthropic's `frontend-design` skill); it doesn't override it. It also ships copy-paste [HTML/CSS](references/patterns-html-css.md) and [React](references/patterns-react.md) patterns: undo toasts, autosave, persistent labels, reduced motion and more.

## Evidence, graded honestly
Every rule carries a grade:
- **A:** research with people with ADHD, mostly meta-analyses. It covers working memory, executive function, distractibility, time perception, delay aversion, emotional reactivity and if-then plans.
- **B:** accessibility standards (W3C WCAG 2.2, COGA) and transferable cognitive or usability research. It covers interruptions, choice overload, notifications and error messages.
- **C:** practitioner and lived-experience guidance that hasn't been tested formally yet.

The skill says where evidence is thin and recommends testing with real ADHD users. It avoids deficit framing. Sources: [`sources.md`](references/sources.md).

## No skill? Paste the rules
For Cursor, Copilot or any project's `CLAUDE.md`:
```markdown
## ADHD-considerate UI (adhd-design)
- One job per screen; chunk long lists into a few named groups.
- One visually dominant primary action per view.
- Fewer choices: good defaults, a "pick for me" path, few filters.
- Same layout, names and navigation everywhere.
- No autoplay or looping animation; respect prefers-reduced-motion.
- Visible labels; never ask twice; autosave; restore the user's place.
- Show time concretely: "about 10 min", "Fri 5 pm".
- Small steps, each with visible progress.
- Notifications: opt-in, batched, quiet hours, actionable, no fake urgency.
- Plain, short copy; buttons say what they do.
- Errors say how to fix it, without blame; offer undo, not "are you sure?".
- No guilt, shame or streak punishment in copy.
- Let people turn off motion and hide what they don't use.
```
To add a five-point check to your team's pull requests, copy [`.github/PULL_REQUEST_TEMPLATE/adhd_design_check.md`](../../.github/PULL_REQUEST_TEMPLATE/adhd_design_check.md) into your repo.

## What the tests cover
`evals/` holds five test cases, runnable with `claude plugin eval`:

| Case | Checks |
|---|---|
| `design-task-app-home` | today first, concrete times, one primary action, no ambient motion, done items folded, a considerate-design note |
| `design-signup-form` | step progress, persistent labels, fix-it errors, nothing lost, a default plan, paste and autofill allowed |
| `review-cluttered-dashboard` | ranked findings that flag motion, pop-ups, fake urgency, shaming, button overload and a vague error, each with an evidence grade, without editing the file |
| `review-habit-notifications` | guilt-free rewrites, fewer and batched reminders, no comparison or fake urgency, actionable notifications |
| `review-account-page` | a prompt that never mentions ADHD: hidden focus, blocked zoom and paste, drag-only actions, hard cancellation, an accessibility widget, and no promise of ADA compliance |

In the first round (the first four cases), the skill passed 25/25 checks. Claude without the skill passed 23/25. The baseline did well because these prompts already mention ADHD. The skill's main additions were graded, cited findings, autosave and resume, and the design notes.

## Why this exists
Built for someone I love, and open-sourced for everyone.

## Contributing
Lived experience is welcome without citations: [share what works for you](https://github.com/ewhite-sstgp/accessible-design-skills/issues/new?template=lived-experience.md). To change the guidance, cite a source or propose a grade, see [CONTRIBUTING.md](../../CONTRIBUTING.md).

## License
The code and skill files are under [MIT](../../LICENSE). The written guidance and research synthesis are also available under [CC BY 4.0](../../LICENSE-DOCS).
