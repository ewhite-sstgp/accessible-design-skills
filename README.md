# adhd-design — a Claude skill for ADHD-considerate design

A [Claude skill](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview) that makes Claude design, and review, user interfaces with ADHD in mind. It covers:

- **layout and navigation:** chunking, one job per screen, one clear next step, fewer choices, forgiving search and filters, predictable navigation, purposeful motion;
- **words and forms:** plain writing, persistent labels, no redundant entry, autosave, specific blame-free errors, undo over "are you sure?";
- **time, tasks and reminders:** visible time, small steps with progress, if-then starts, calm and actionable notifications, picking up where you left off.

ADHD affects about 1 in 40 adults persistently, and around 1 in 15 has clear symptoms. Designing for it also helps anyone who is tired, interrupted or stressed.

## Two modes
- **Design:** when Claude builds or restyles a UI, it applies twelve principles and ends with a short "Considerate design" note listing what it did.
- **Review:** ask Claude to "review this page for ADHD" (or "is this overwhelming?"). It returns ranked findings. Each one names the principle and its evidence grade, and gives a specific fix with a before and after.

It adds to your visual direction (a brand, a design system, the frontend-design skill); it doesn't override it.

## Evidence, graded honestly
Every rule carries a grade:
- **A**: research with people with ADHD (mostly meta-analyses): working memory, executive function, distractibility, time perception, delay aversion, emotional reactivity, if-then plans.
- **B**: accessibility standards (W3C WCAG 2.2, COGA) and transferable cognitive or usability research: interruptions, choice overload, notifications, error messages.
- **C**: practitioner and lived-experience guidance that hasn't been tested formally yet.

The skill says where evidence is thin and recommends testing with real ADHD users. It avoids deficit framing. Sources: [`adhd-design/references/sources.md`](adhd-design/references/sources.md).

## Install
**Claude Code:** copy the `adhd-design` folder into `~/.claude/skills/` (just for you) or `.claude/skills/` in a project.

**Claude.ai / Claude desktop:** zip the `adhd-design` folder and upload it under Settings → Capabilities → Skills.

## Layout
```
adhd-design/
  SKILL.md                  principles, design mode, review mode, evidence grades
  references/
    science.md              what the research shows, with limits
    layout-navigation.md
    words-forms.md
    time-tasks.md
    review-checklist.md     audit checklist with default impact levels
    sources.md              bibliography, graded
  evals/                    test cases (runnable with `claude plugin eval`)
```

## Contributing
Corrections and new evidence are welcome. Please cite a source and propose a grade. Contributions from people with ADHD are especially valued.
