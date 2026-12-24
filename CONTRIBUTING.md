# Contributing

Thank you. Every contribution here is about making interfaces kinder, so we try to make contributing low-friction too.

## The quickest way to help
**Tell us what works for you.** Open a ["Share what works for you"](../../issues/new?template=lived-experience.md) issue. No citations, no formatting, and short is fine. Lived experience becomes Grade C guidance and tells us what to research next.

## Suggest a change to adhd-design
Open a pull request that edits the right file in `skills/adhd-design/references/`:

| You want to… | Edit |
|---|---|
| Add or change a rule about layout, navigation, choice or motion | `layout-navigation.md` |
| …about copy, forms, errors or onboarding | `words-forms.md` |
| …about time, tasks, reminders or interruptions | `time-tasks.md` |
| Add a research finding | `science.md` |
| Add a check reviewers should run | `review-checklist.md` |
| Add a copy-paste pattern | `patterns-html-css.md` or `patterns-react.md` |

Keep `SKILL.md` short: it is loaded every time the skill runs. Detail belongs in `references/`.

## Cite a source and propose a grade
Add the source to `skills/adhd-design/references/sources.md` under its grade, with a link, then tag the rule with that grade:

- **A**: research with people with ADHD. Meta-analyses are best; say if the study is small or only with children.
- **B**: an accessibility standard (WCAG, W3C COGA) or well-established research that applies to ADHD but wasn't done with ADHD participants.
- **C**: practitioner or lived-experience guidance that is plausible but untested.

When in doubt, propose the lower grade. Saying the evidence is thin is always welcome.

## Ground rules
- **No deficit framing.** These are good defaults for everyone, not an "ADHD mode" or a fix for broken people.
- **No manipulative patterns.** Nothing that exploits impulsivity or reward sensitivity: streak pressure, fake urgency, infinite feeds.
- **People with ADHD know best.** Contributions from people with ADHD get extra weight in review.

## Testing a change
The `skills/adhd-design/evals/` folder holds test cases. With Claude Code you can run them from that folder with `claude plugin eval . --allow-tools Write,Edit,Bash --scaffold`. These are real, billed model runs, so they're optional for small text changes.

## Suggest a change to wcag-design
Edit the right file in `skills/wcag-design/references/`:

| You want to change… | Edit |
|---|---|
| Structure, links, images, tables or media | `structure-media.md` |
| Labels, errors, autofill or sign-in | `forms.md` |
| Dialogs, menus, tabs and other interactive parts | `widgets.md` |
| Contrast, focus, size, zoom or motion | `visual.md` |
| How a scanner is run or read | `scanners.md` |
| Steps for a person | `manual-tests.md` |

Cite the WCAG criterion number, and link to W3C if you're changing what it means.

**Code examples are tested.** Put a marker on the line above each code block:
- `<!-- example: my-id broken axe=link-name -->`: axe must report exactly that rule.
- `<!-- example: my-id broken axe=none -->`: axe must report nothing, which shows that scans miss it.
- `<!-- example: my-id fixed -->`: axe must find no A or AA problems.

Add the id to the list in `tests/examples.test.mjs`. If people operate it, add a keyboard test in `tests/keyboard.test.mjs`. Then run this (it needs Node and Chrome, and takes about half a minute):
```bash
cd tests && npm ci && npm test
```

The skill's test cases are in `skills/wcag-design/evals/`. Run them from `skills/wcag-design` with `claude plugin eval . --allow-tools Write,Edit --scaffold --runs 1`. These are real, billed model runs. On macOS or Linux with a sandbox you can add `Bash` to the allowed tools, so Claude can scan its own fixes. Point graders at the finished file or the last message, not at `trace`: a judge sees only the start and end of a long trace.
