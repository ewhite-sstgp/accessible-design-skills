# Review checklist

Use this in review mode. For each item, check it, note where it fails, and use the "Default impact" as a starting point. Raise or lower the impact depending on how central the problem is to the product's main job. The principle numbers refer to SKILL.md.

## How to test quickly
- **Five-second test:** look at each main screen for five seconds, look away, then say its purpose and its next action. If you can't, the screen fails P1/P2.
- **Interruption test:** start the main task, leave halfway (close the tab, wait, reload or come back later), then return. Is your place and your typed data still there?
- **Mistake test:** enter something wrong, delete something by accident. Is the error specific and kind? Can you undo?
- **Motion test:** load each screen and watch without touching anything for 10 seconds. What moves or makes sound? Then turn on reduced motion and repeat.
- **Choice test:** count the equally weighted options you face before you can do the main job.

## Layout and navigation
| # | Check | Principle | Grade | Default impact |
|---|---|---|---|---|
| L1 | Each screen has one clear purpose; secondary material is behind progressive disclosure | P1 | B | High |
| L2 | Long lists are grouped into a few named sets with counts | P1 | B | Medium |
| L3 | Exactly one visually dominant primary action per view | P2 | B | High |
| L4 | Defaults are sensible; a "suggested" or "pick for me" path exists where choice is large | P3 | B/C | Medium |
| L5 | Search forgives (synonyms, case, partial words); results show a count | P3 | B | Medium |
| L6 | Few filters up front; applied filters visible as removable chips; not silently carried between views | P3 | B | Medium |
| L7 | Empty results explain why and offer the fix | P3/P11 | C | Medium |
| L8 | Navigation and help sit in the same place and use the same names everywhere | P4 | B | Medium |
| L9 | Back returns to the same place and scroll position; no unexpected context changes | P4/P6 | B | Medium |
| L10 | No autoplay, carousels, pulsing badges or pop-ups near the task; moving content can be paused | P5 | A/B | High |
| L11 | `prefers-reduced-motion` respected; motion only in response to an action or for one purposeful moment | P5 | B | Medium |
| L12 | No layout shift or reordering while someone is reading or acting | P4 | B | Medium |
| L13 | People can hide sections they don't use, or choose a calmer mode | P12 | C | Low |
| L14 | Any focus or quiet mode is opt-in, reversible, and keeps navigation, progress and the exit | P12/P4 | C | Medium |
| L15 | Text is left-aligned with comfortable spacing and line length; no claimed benefits for special fonts or bolding | P10 | B/C | Low |

## Words and forms
| # | Check | Principle | Grade | Default impact |
|---|---|---|---|---|
| W1 | Important information first; short sentences; scannable headings and lists | P10 | B | Medium |
| W2 | Buttons name the action; names stay consistent through the flow | P2/P10 | B | Medium |
| W3 | Every field has a persistent visible label (not placeholder-only) and an inline format example | P6 | B | Medium |
| W4 | The form asks only for what's needed now; nothing is asked twice | P6 | B | High |
| W5 | Sign-in needs no memorising or transcribing (paste allowed, password managers work, email link or passkey offered) | P6 | B | High |
| W6 | Drafts autosave; timeouts warn and extend; no data loss | P6/P9 | B | High |
| W7 | Error messages say what, why and how to fix, next to the field, without blame | P11 | B/A | High |
| W8 | Undo is offered for destructive actions; confirmations are reserved for irreversible ones and name the action | P11 | B | Medium |
| W9 | Multi-step flows show the step count, the current step and the time needed up front | P7/P8 | B | Medium |
| W10 | Onboarding reaches a useful result fast; tips arrive in context and can be skipped | P8 | B/C | Medium |
| W11 | No guilt, shame or false urgency in copy | P11 | A/C | Medium |
| W12 | Cancelling is as easy as signing up; decline options are neutral | P11/P2 | C | High |

## Time, tasks and reminders
| # | Check | Principle | Grade | Default impact |
|---|---|---|---|---|
| T1 | Durations and deadlines are concrete and glanceable (words plus clock time, bars for timers) | P7 | A/C | Medium |
| T2 | Countdowns exist only for real events; no fake timers | P7/P11 | C | Medium |
| T3 | Big tasks break into small steps, each with visible progress; "what's next" is shown after each step | P8 | A/C | Medium |
| T4 | The first step is easy to start; if-then triggers or scheduled start times are available where relevant | P8 | A/C | Low |
| T5 | Notifications are opt-in, specific, batchable, respect quiet hours, and can be acted on directly | P9 | B | High |
| T6 | Snooze offers concrete times | P9 | C | Low |
| T7 | Returning shows "pick up where you left off" with the last item and next step | P6/P9 | B | Medium |
| T8 | No streak penalties or punishing "you missed" messages; progress is cumulative or has grace days | P11 | A/C | Medium |
| T9 | Any long-session or break nudges are opt-in and gentle | P12 | C | Low |
| T10 | Reminders open the exact pending item | P9/P6 | C | Medium |

## Accessibility baseline
Details and exceptions: `accessibility-baseline.md`.

| # | Check | Principle | Grade | Default impact |
|---|---|---|---|---|
| A1 | Everything works by keyboard, with a visible focus indicator that sticky elements don't hide | P4/P6 | B | High |
| A2 | Targets are at least 24 × 24 CSS px or spaced enough apart | P11 | B | Medium |
| A3 | Anything draggable also works with clicks or taps | P2 | B | High |
| A4 | Zoom isn't blocked; content reflows and survives wider text spacing | P12 | B | High |
| A5 | Real landmarks, headings and buttons; article pages open in reader mode | P4 | B | Medium |
| A6 | No accessibility overlay standing in for fixes, and no unsupported compliance claim | — | B | High |

## Quick code searches
Run these first when you have the code. **A match is a lead to check, not a finding:** read the surrounding code before you report it.

| Search for | Might mean | Fine when |
|---|---|---|
| `outline:\s*(none\|0)`, `outline-none` | No visible focus (A1) | Another focus style replaces it |
| `user-scalable=no`, `maximum-scale=1` | Zoom blocked (A4) | Never |
| `onpaste` (any case) | Paste blocked (W5) | The handler improves pasting instead of cancelling it |
| `autoplay` (any case) | Unrequested motion or sound (L10) | The person started it |
| `infinite` in CSS animations | Looping motion (L10) | It's a short-lived loading indicator |
| `draggable`, drag-and-drop libraries | Drag-only action (A3) | Move buttons or a menu exist too |
| `position:\s*(sticky\|fixed)` | Focus hidden behind it (A1) | `scroll-padding` or layout prevents it |
| `placeholder=` | Placeholder as the only label (W3) | A visible label exists |

## Overall
| # | Check | Principle | Grade | Default impact |
|---|---|---|---|---|
| O1 | The product doesn't label users as deficient; accommodations are presented as good defaults | P12 | A | Low |
| O2 | Real users with ADHD have tested it, or the report recommends that they do | P12 | A | — |
