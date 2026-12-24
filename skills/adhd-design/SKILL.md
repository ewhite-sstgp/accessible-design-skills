---
name: adhd-design
description: Evidence-graded, ADHD-considerate design for any user interface — layout and navigation, choice and search, motion and sensory load, wording, forms and errors, time, tasks, reminders and interruptions. Use it whenever you design, build, restyle or review a screen, page, app, dashboard, form, onboarding flow, checklist, planner, reminder or notification system, and whenever the user mentions ADHD, neurodivergent users, executive function, focus, overwhelm, "too much on the screen", choice paralysis, procrastination, time blindness, forgetting, or making something calmer or easier to use — even if they don't name ADHD. Also use it to audit an existing UI ("review this page", "is this overwhelming?") and report ranked findings with fixes. Not for backend, API or database work with no user-facing screen.
---

# ADHD-considerate design

About 1 in 40 adults has persistent ADHD, and around 1 in 15 has clear symptoms (Song et al., 2021). Many more people are tired, interrupted or anxious when they use your product. Designing for ADHD is designing for everyone on a bad day: the same changes that rescue an ADHD user rarely cost anyone else anything.

This skill adds a layer of consideration on top of whatever visual direction you're already following (a brand, a design system, the frontend-design skill). It doesn't choose colours or typefaces. It shapes **how much** is on a screen, **in what order**, **what moves**, **what the words ask of people**, and **how the product treats time and memory**.

## What the science says, in one paragraph

ADHD is reliably linked to weaker **working memory** (holding things in mind), **response inhibition** (not acting on the first impulse) and **sustained attention** (Willcutt et al., 2005; Kasper et al., 2012); to being **pulled harder by irrelevant, salient distractions** (Forster et al., 2014); to **perceiving time less accurately** (Zheng et al., 2022; Marx et al., 2022); to **preferring sooner rewards and finding waiting costly** (Jackson & MacKillop, 2016); and to **stronger, faster emotional reactions** (Beheshti et al., 2020). It is also highly variable: two people with ADHD can need opposite things. Read `references/science.md` when you need the findings, effect sizes or limits.

The design consequence: **put the thinking in the interface, not in the person's head.** Every rule below follows from that.

## The twelve principles

Each has an evidence grade (see "Evidence grades" below). Detail, examples and sources live in the reference files.

1. **Show less at once; chunk the rest.** One primary job per screen; group long lists into a few named sets of ~3–7 and let people open one at a time. *(B)*
2. **Make the next step obvious.** One visually dominant action; secondary actions quieter. A person should never have to work out what to do next. *(B)*
3. **Shrink decisions.** Fewer options, good defaults, a "pick for me" or "suggested" path, and filters that narrow rather than multiply choices. *(B)*
4. **Keep it predictable.** Same layout, same names, same place for navigation and help on every screen. Never move things around while someone is mid-task. *(B)*
5. **Motion and sound only on purpose.** Nothing animates, autoplays, blinks or slides in unless the person caused it or it carries an important change. Respect `prefers-reduced-motion`. *(A for distraction, B for the standards)*
6. **Don't make people remember.** Show state, keep their place, autosave, prefill what you already know, and never ask for the same thing twice. *(A for working memory, B for the standards)*
7. **Make time visible.** Show durations and deadlines as concrete, glanceable things ("about 10 minutes", a bar, "due Friday 5 pm"), not only as numbers to compute. *(A for time perception; the specific UI patterns are C)*
8. **Shorten the wait for a payoff.** Break long tasks into small steps that each show progress or a result; show feedback instantly. *(A for delay aversion; patterns B/C)*
9. **Interrupt rarely, and kindly.** Batch notifications, let people choose quiet times, never use urgency that isn't real, and make it trivial to resume after an interruption. *(B)*
10. **Write plainly and briefly.** Short sentences, concrete verbs, the important thing first, scannable structure. Say what a button does. *(B)*
11. **Make mistakes cheap and blame-free.** Undo over confirm dialogs, specific fixes in error messages, no scolding, no lost work. *(B; emotional sensitivity is A)*
12. **Let people tune it.** Quiet mode, reduced motion, hide-what-I-don't-need, adjustable reminders — and test with real ADHD users, because averages hide individuals. *(A for variability; C for specific controls)*

## Design mode

Use this when you are building or changing a UI.

1. **Before building**, ask of each screen: *What is the one job here? What must the person remember or decide? What moves or interrupts?* Cut, defer or default whatever isn't needed for the one job.
2. **While building**, open the reference file for the area you're in:
   - layout, navigation, lists, search, filters, motion → `references/layout-navigation.md`
   - copy, labels, instructions, forms, errors, onboarding, empty states → `references/words-forms.md`
   - deadlines, countdowns, reminders, notifications, multi-step tasks, saving and resuming → `references/time-tasks.md`
   - ready-made code for labels, kind errors, autosave, undo toasts, reduced motion, progress, filters, resume and time labels → `references/patterns-html-css.md` (or `references/patterns-react.md` for React)
   - keyboard, focus, target size, dragging, zoom, or any question about WCAG, ADA or accessibility widgets → `references/accessibility-baseline.md`
3. **Don't overclaim or over-accommodate.** Don't strip a product of all delight: one purposeful moment of motion or colour is fine, and often helps. Don't label anything "ADHD mode" or treat users as broken (Spiel et al., 2022); these are good defaults for everyone.
4. **In your final summary**, include a short "Considerate design" note listing the accommodations you made and any you chose not to make, with a word on why. Keep it to a few bullets.

## Review mode

Use this when asked to review, audit or critique an existing UI (code, screenshots or a live page).

1. Walk through it as a person with ADHD would on a distracted day: land on it, try to do its main job, get interrupted, come back, make a mistake.
2. Check it against `references/review-checklist.md`.
3. Report findings in this format, **most impactful first**, and cap it at the ten that matter most unless asked for everything:

```markdown
## ADHD-considerate design review: <what was reviewed>

**Overall:** <two sentences: what works, the biggest barrier>

### 1. <short title of the problem>
- **Where:** <screen / component / file:line>
- **Impact:** High | Medium | Low — <who it blocks and how>
- **Principle:** <number and name> · **Evidence:** A | B | C
- **Change:** <the specific fix>
- **Before → after:** <concrete example, e.g. copy or layout change>

### What already works
- <brief bullets: keep these>
```

Impact means how badly it blocks the main job: **High** stops or derails it, **Medium** adds noticeable effort or stress, **Low** is polish. Don't change code in review mode unless asked; offer to.

**Don't certify compliance.** This review covers cognitive load and common code problems. If compliance comes up, say that it can't establish ADA or WCAG compliance, and that keyboard, screen-reader and user testing are still needed.

**Compact format.** When the review is for a pull request, a ticket or a quick check, or the person asks for something short, use a table instead, with P0 = High, P1 = Medium and P2 = Low:

```markdown
| Sev | Where | Problem | Fix | Principle · Grade |
|---|---|---|---|---|
| P0 | `Form.tsx:42` | Errors only say "Invalid" | "Enter a 5-digit ZIP, e.g. 65201" | 11 · B |
```

## Evidence grades

- **A** — Research with people with ADHD (meta-analyses where possible).
- **B** — An accessibility standard (W3C WCAG 2.2, W3C COGA) or well-established cognitive or usability research that applies to ADHD but wasn't done with ADHD participants.
- **C** — Practitioner consensus and lived-experience guidance; plausible and widely recommended, not yet tested.

State grades honestly. When the evidence is thin, say so and recommend testing with real users rather than presenting a rule as proven. All sources: `references/sources.md`.
