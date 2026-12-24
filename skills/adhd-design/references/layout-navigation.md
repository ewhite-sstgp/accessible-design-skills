# Layout, navigation, choice and sensory load

Read this when you're laying out screens, building navigation, lists, search, filters or anything that moves. Grades: A = ADHD research, B = standard or transferable research, C = practitioner consensus. Sources are in `sources.md`.

## Contents
1. One job per screen
2. Chunking long content
3. Visual hierarchy and the next step
4. Choices, defaults and "pick for me"
5. Search and filters
6. Predictable navigation
7. Motion, sound and visual noise
8. Density, whitespace and reading comfort
9. Personal controls
10. Anti-patterns

## 1. One job per screen — B
Each screen should have one primary purpose that a newcomer can name in five seconds. Move secondary tasks behind a clear link, a tab or a "More" disclosure (progressive disclosure; NN/g). W3C COGA asks for "a clear and understandable page structure" and for avoiding too much content. Working-memory and planning findings (A) are why this matters more for ADHD.

**Do:** a task app opens on *Today*, not on every project, tag and stat at once.

## 2. Chunking long content — B
- Group long lists into **a few named sets** (roughly 3–7 groups; the exact number matters less than meaningful names) and let people open one set at a time.
- Show counts on group cards ("7 to use") so people know the size before opening.
- Fold finished, archived or rarely used items into a collapsed "Done" or "Older" section instead of mixing them in.
- Put long text in sections with descriptive headings. Never use one wall of text.

## 3. Visual hierarchy and the next step — B
- **One primary action** per view, styled clearly above the rest. Secondary actions look secondary (outline, text link).
- Put the primary action where the eye ends up after the content, consistently on every screen.
- Use size, weight and position for hierarchy before colour. Never rely on colour alone (WCAG 1.4.1).
- Group related controls visually (proximity, shared container), and separate unrelated ones.

## 4. Choices, defaults and "pick for me" — B (A for impulsivity/planning link; pattern C)
- Choice overload is real but conditional. It bites hardest when choices are complex, preferences are unclear and the decision feels hard (Chernev et al., 2015). Those are exactly the conditions ADHD planning load creates.
- Offer **sensible defaults** that work if accepted without thought.
- Offer a **"Suggested" or "Pick one for me" path** that narrows to one option, with an easy "another" and a way back to the full list. Exclude items that aren't currently usable.
- Use **"Save for later"/shortlists** so a decision can be deferred without losing the candidate.
- Avoid forced rankings and long comparison tables as the first step.

## 5. Search and filters — B (NN/g, Baymard)
- Search should forgive. Match titles, descriptions, categories and **synonyms/keywords** ("relax" finds "bath" and "massage"), ignore case and accents, and tolerate partial words.
- Keep **few filters**, the ones that decide most choices (often time and place, or price and size). Offer more behind "More filters".
- Show applied filters as visible chips with one-tap removal and a "Clear all".
- **Don't silently carry filters** into a new view or a new search; they hide results by surprise. If you persist them, show them prominently.
- Empty results should say **why** ("Nothing matches with these filters on") and offer the fix (a Clear filters button), not just "No results".
- Show the result count, and update it live.

## 6. Predictable navigation — B (WCAG 3.2.3, 3.2.4, 3.2.6)
- Navigation sits in the same place, in the same order, with the same names on every screen (WCAG 3.2.3 Consistent Navigation, 3.2.4 Consistent Identification).
- Help and contact sit in the same place everywhere (WCAG 3.2.6 Consistent Help).
- Back always works and returns people to where they were, scroll position included.
- Show where the person is (current tab, breadcrumb, page title).
- Nothing changes context on its own when a field gets focus or a value changes (WCAG 3.2.1, 3.2.2).

## 7. Motion, sound and visual noise — A (distraction) + B (standards)
- **No autoplay** for video, audio or carousels. Anything that moves for more than 5 seconds must be pausable (WCAG 2.2.2 Pause, Stop, Hide).
- Animate **in response to the person's action** (open, confirm, complete) and only to show what changed. Keep ambient motion to one purposeful moment at most, such as a welcome or a celebration, and keep it off the screens where people work.
- Honour `prefers-reduced-motion`: replace movement with instant or fade changes (WCAG 2.3.3 Animation from Interactions).
- No flashing (WCAG 2.3.1). Avoid looping attention-grabbers like pulsing badges, bouncing icons and animated ads near the task; salient irrelevant elements cost ADHD users disproportionately (Forster et al., 2014).
- Badges and red dots imply urgency. Use them only for things that really need action.

## 8. Density, whitespace and reading comfort — C (B via COGA, and for the reading studies)
- Comfortable spacing between groups; dense tables only where scanning many values is the job.
- Line length around 50–80 characters, line height about 1.5, body text at 16 px or more, left-aligned.
- **Get spacing right before changing the font.** If you widen letter spacing, widen word spacing too: in a study of children with and without dyslexia, wider letter spacing without wider word spacing slowed reading, and special letterforms made no difference (Galliussi et al., 2020).
- **Bionic Reading and dyslexia fonts are optional toggles at most.** Controlled tests found no reading-speed gain from Bionic Reading (Snell, 2024; Beelders, 2025) and no speed or accuracy gain from OpenDyslexic (Wery & Diliberto, 2017). None of these studies tested ADHD readers. Some people simply like them, so offering a choice is fine; claiming a benefit isn't.
- Limit simultaneous accent colours. Reserve the strongest colour for the primary action and real alerts.

## 9. Personal controls — C (A for variability)
People with ADHD differ widely: some need stimulation, some need quiet. Where it's cheap, offer:
- a calm or reduced-motion toggle (also honour the OS setting);
- hide/collapse for sections people don't use;
- the choice to show or hide private or sensitive sections;
- remembered preferences (sort order, view) per person, with an easy reset.

**Calm doesn't mean blank.** In interviews about watching video, 20 people with ADHD described both overstimulation and *under*stimulation, and managed it with playback speed, captions and timestamps (Jiang et al., 2025). Keep clear boundaries, headings and some visual variety, so sections don't all look alike. For video and audio, offer speed control, captions and chapter markers.

**If you build a focus or quiet mode**, make it opt-in and reversible in one tap. Hide decoration and promotions; keep navigation, labels, help, progress and the way out. Name it for what it does ("Hide extras"), not for a diagnosis, and never ask for one to turn it on.

## 10. Anti-patterns to flag in reviews
- Home screens that show everything at once (all projects, all stats, all promos).
- Carousels, autoplay video, animated ads or chat bubbles that pop up near the main task.
- Mega-menus with dozens of equal-weight links.
- Several equally loud buttons ("Save", "Save & continue", "Publish", "Preview" all filled).
- Filters that persist invisibly; "No results" with no reason.
- Layouts that move content as it loads (layout shift) or reorder lists while someone is reading.
- Infinite scroll with no end or position marker for task-oriented content.
- Focus modes that remove navigation, labels or the exit along with the clutter.
- Claims that a font or bolding style makes people with ADHD read faster.
