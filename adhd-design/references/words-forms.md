# Words, forms, errors and onboarding

Read this when you're writing copy, labels, instructions, forms, error messages, empty states or onboarding. Grades: A = ADHD research, B = standard or transferable research, C = practitioner consensus.

## Contents
1. Plain, scannable writing
2. Buttons and labels
3. Instructions
4. Forms
5. Errors and confirmations
6. Empty states
7. Onboarding
8. Tone
9. Leaving, cancelling and declining

## 1. Plain, scannable writing — B (W3C COGA)
- **Important thing first.** Lead with what the person needs to do or know, then the detail.
- Short sentences, one idea each. Common words; explain jargon or remove it.
- Break text into short paragraphs, bullets and steps with descriptive headings.
- Use numbered lists only for real sequences.
- Bold sparingly, for the one phrase that must not be missed.
- Keep body text at a readable size and contrast (WCAG 1.4.3), and don't justify text (it creates uneven gaps).

## 2. Buttons and labels — B
- Say what happens: "Save changes", "Send invoice", "Redeem this coupon", not "Submit" or "OK".
- Keep an action's name the same throughout the flow: the "Publish" button leads to "Published".
- Every input has a visible, persistent label. Placeholder text is not a label, because it disappears while the person types and they must remember it (WCAG 3.3.2; working memory, A).
- Icons that act on their own need a text label or at least an accessible name and a tooltip.

## 3. Instructions — B (A via working memory)
- Put instructions **right next to** the field or step they apply to, not in a block at the top.
- Give the format with an example: "Date of birth (e.g. 30/07/1990)".
- Show the total and the progress for multi-step flows: "Step 2 of 4: Delivery".
- Say up front how long it will take and what to have ready ("About 5 minutes. You'll need your policy number.").

## 4. Forms — B (WCAG 2.2) + A (working memory)
- **Ask only for what you need now.** Defer optional questions until later or drop them.
- **One topic per step** for long forms; keep short forms on one page.
- **Never ask for the same information twice** in a process. Prefill it or offer to reuse it (WCAG 3.3.7 Redundant Entry).
- **No memory tests to sign in.** Allow paste in password and code fields, support password managers, and offer email links or passkeys (WCAG 3.3.8 Accessible Authentication).
- **Autosave** drafts and keep data if the session times out. If there is a time limit, warn before it ends and let people extend it (WCAG 2.2.1 Timing Adjustable).
- Use the right input types and `autocomplete` attributes so browsers fill known data (WCAG 1.3.5).
- Prefer choices over typing where the options are few (radio, segmented control), and typing over endless dropdowns where they're many.
- Validate inline, after the person leaves a field. Don't flash errors while they're still typing.

## 5. Errors and confirmations — B (A for emotional reactivity)
- An error message says **what happened, why, and exactly how to fix it**, next to the field, in plain words (WCAG 3.3.1, 3.3.3; NN/g error-message guidelines).
  - Before: "Invalid input."
  - After: "Enter the date as DD/MM/YYYY, for example 30/07/1990."
- **No blame or scolding.** Don't write "You failed to…", "Oops, you messed up", guilt trips or shaming streak-loss messages. Emotional reactions are stronger in ADHD (Beheshti et al., 2020).
- **Prefer undo to "Are you sure?"** Confirm dialogs get clicked through on autopilot; a timed "Undone? Undo" toast after the action protects better. Keep confirmations for truly irreversible actions, and make the confirm button name the action ("Delete 3 files").
- For legal, financial or data-deleting submissions, let people **review, correct or reverse** them (WCAG 3.3.4).
- Never lose what someone typed because of an error.

## 6. Empty states — C
- Say what this space is for and the one thing to do next: "No saved coupons yet. Tap ♡ on any coupon to keep it here."
- If emptiness comes from filters or search, say so and offer the reset (see layout-navigation §5).

## 7. Onboarding — B/C
- Get people to the first useful result fast; delay account creation and settings until they're needed (delay aversion, A).
- Teach in context (a one-time hint next to the feature) rather than a long tour up front. Let people skip and replay.
- Ask setup questions one at a time, with defaults pre-selected.

## 8. Tone — C
- Warm, plain and neutral. Encourage without pressure: "Nice — 3 done today" is fine. "Don't break your streak!" and "You've been away for 12 days…" are not.
- Avoid false urgency ("Only 2 left!", fake timers). It exploits impulsivity, and is a dark pattern for everyone.

## 9. Leaving, cancelling and declining — C
Long cancellation routes lean on planning and follow-through, which ADHD makes harder (executive function, A).
- **Cancelling is as easy as signing up:** same channel, about as many steps, and findable from account settings. No phone call for something that was started online.
- **Decline options are neutral and easy to see:** "No thanks", not "No, I don't like saving money" (confirmshaming).
- Say what happens next: when access ends, what is kept, and how to come back.
- Remind people before a free trial becomes paid, with a cancel link in the reminder.
