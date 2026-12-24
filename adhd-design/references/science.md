# What ADHD research tells designers

Read this when you need to justify a choice, explain it to someone, or judge how strong the evidence is. Each finding ends with what it means for design. Full citations are in `sources.md`.

## Contents
1. Ground rules for using this research
2. Executive function
3. Working memory
4. Distractibility
5. Time perception
6. Delay aversion and reward timing
7. Emotional reactivity
8. Interruptions and resuming (general cognition)
9. Hyperfocus
10. If-then plans and task starting
11. Reading aids: fonts, bolding and spacing
12. Where the evidence is thin

## 1. Ground rules

- **ADHD is common.** A global meta-analysis estimated persistent adult ADHD at about 2.6% and symptomatic adult ADHD at about 6.8% (Song et al., 2021). The World Federation of ADHD consensus statement collects 208 conclusions backed by meta-analyses or very large studies (Faraone et al., 2021).
- **Group differences aren't individual rules.** The findings below are average differences with moderate effect sizes. Many people with ADHD don't show a given deficit, and executive-function weakness is "neither necessary nor sufficient" to explain ADHD (Willcutt et al., 2005). Design defaults from the averages, then **let people adjust and test with real users**.
- **Don't frame people as broken.** A critical review of ADHD technology research, written by neurodivergent researchers, found most of it treats ADHD as a problem to fix and pushes neuro-normative goals (Spiel et al., 2022). Build tools that people with ADHD would choose, around their goals; don't build tools that police them.

## 2. Executive function — Grade A

A meta-analysis of 83 studies found people with ADHD scored lower on every executive-function task examined, most consistently on **response inhibition, vigilance (sustained attention), working memory and planning**. The effects were moderate and held in clinic and community samples (Willcutt et al., 2005).

**For design:** reduce planning load (show the steps), reduce the need to hold back an impulse (make destructive actions hard to trigger by accident, make undo easy), and don't depend on long unbroken attention.

## 3. Working memory — Grade A

Children with ADHD show large working-memory deficits in both verbal and visuospatial tasks (Kasper, Alderson & Hudec, 2012). Adult deficits are also present, though smaller (Alderson et al., 2013).

**For design:** anything a person must remember from one screen to the next is a cost. Show the state, keep their place, prefill known data, put instructions next to the field they apply to, and avoid codes they have to copy between screens.

## 4. Distractibility — Grade A

Adults with ADHD were far more disrupted by salient, task-irrelevant images (cartoon characters) than controls. Raising the **perceptual load** of the task itself (giving the eyes more relevant work) reduced that extra distraction (Forster et al., 2014).

**For design:** irrelevant, salient elements (autoplay, animated ads, badges, carousels, pulsing promos) are much more costly for ADHD users. Keep peripheral areas quiet and make the task itself the most visually engaging thing on screen. This doesn't mean making the page bland. In a small interview study, people with ADHD reported understimulation as well as overstimulation when watching videos (Jiang et al., 2025, 20 participants).

## 5. Time perception — Grade A

Meta-analyses find that people with ADHD estimate, produce and discriminate durations less accurately and less consistently, with a tendency to overestimate elapsed time. The finding covers children and adolescents (Zheng et al., 2022, 27 studies) and appears across ages (Marx et al., 2022, 55 studies). It is often called "time blindness" outside the research literature.

**For design:** don't rely on people sensing how long something takes or how close a deadline is. Make time visible and concrete: durations on tasks, progress bars, clock-time deadlines, countdowns for things that really are timed.

## 6. Delay aversion and reward timing — Grade A

People with ADHD discount delayed rewards more steeply than controls (d ≈ 0.43 across 21 studies; no age moderation) (Jackson & MacKillop, 2016). Waiting and slow payoffs are relatively more aversive.

**For design:** break long flows into small steps that each give visible progress, show results immediately, and avoid long dead time with no feedback. **Don't exploit it.** The same sensitivity makes variable rewards, streak pressure and infinite feeds more compulsive for ADHD users. This skill excludes manipulative engagement patterns by design.

## 7. Emotional reactivity — Grade A (finding); B/C (design patterns)

Adults with ADHD show much higher emotion dysregulation than controls (Hedges' g ≈ 1.17), with emotional lability the strongest facet (Beheshti et al., 2020). "Rejection sensitive dysphoria" is popular shorthand for this, but it isn't a validated research construct, so don't cite it as one.

**For design:** blame, shame, scolding and guilt-trip copy ("You missed 5 days!", "Are you sure you want to give up?") hit harder. Prefer neutral, specific, forward-looking wording, easy undo, and recoverable states.

## 8. Interruptions and resuming — Grade B (general cognition)

Under the memory-for-goals model, a suspended goal decays quickly in memory. Resuming costs time ("resumption lag"), and the cost grows with the length and demands of the interruption (Altmann & Trafton, 2002; Monk et al., 2008). Interrupted office work is done faster but with more stress and frustration (Mark, Gudith & Klocke, 2008). In a two-week experiment with 221 students, turning phone notifications on raised self-reported inattention and hyperactivity symptoms. The authors note this doesn't mean phones cause ADHD (Kushlev, Proulx & Dunn, 2016).

**For design:** every notification has a cost, which is likely larger for ADHD users given the working-memory findings above. Batch and defer notifications. When someone returns, show them where they were and what was next.

## 9. Hyperfocus — Grade C

People with ADHD often report hyperfocus, intense absorption that makes them lose track of time. A review found it poorly defined and under-researched (Ashinoff & Abu-Akel, 2021).

**For design:** optional, gentle time cues ("You've been here 90 minutes") can help some people, so make them opt-in. Never make them guilt-inducing.

## 10. If-then plans and task starting — Grade A (small studies)

Children with ADHD who made "if X, then I will Y" plans (implementation intentions) improved response inhibition to the level of peers without ADHD. Combined with medication, they performed best (Gawrilow & Gollwitzer, 2008). Related studies found benefits for task shifting and delay of gratification (Gawrilow, Gollwitzer & Oettingen, 2011).

**For design:** let people attach a concrete trigger to a task ("when I sit down after lunch…", "at 9 am"). Make starting one tiny first step easy. The studies are small and mostly with children, so treat this as promising, not proven, for adult UI.

## 11. Reading aids — Grade B (not tested with ADHD readers)

- **Bionic Reading** (bold word beginnings) didn't change reading times across 100 paragraphs (Snell, 2024). It also didn't change reading speed or eye movements in 53 adults, though the author notes that long-term use is untested (Beelders, 2025).
- **OpenDyslexic** didn't improve reading rate or accuracy in a small study of elementary students with dyslexia, and none of them preferred it (Wery & Diliberto, 2017).
- **Spacing** made a difference where letterforms didn't. Among 64 children with dyslexia and 64 without, wider letter spacing slowed reading unless word spacing grew too (Galliussi et al., 2020).

**For design:** put effort into spacing, line length and structure. Offer special fonts or bolding only as a preference, and don't promise results.

## 12. Where the evidence is thin

- Almost no controlled studies test specific UI patterns (e.g. "pick for me", timers, body-doubling features) with ADHD users. Those patterns are Grade C and need user testing.
- Much ADHD technology research is with children. Adult evidence is growing but sparse (Spiel et al., 2022).
- Comorbidities (dyslexia, anxiety, autism) are common. Plain-language and sensory guidance from W3C COGA helps across them.
