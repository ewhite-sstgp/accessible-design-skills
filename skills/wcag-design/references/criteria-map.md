# WCAG 2.2 A and AA: who can check what

Use this to look up a criterion, and to work out what's left after a scan. It lists all 55 Level A and AA criteria. 4.1.1 Parsing isn't here because WCAG 2.2 removed it.

**How to read it**
- **Topic:** the reference file with the fixes, such as `forms.md`.
- **Scan:** `partial` means axe-core has at least one regular rule for part of it. `none` means it has none. Nothing is marked "full": no scan can prove a criterion is met. Only 21 of the 55 are `partial`. Lighthouse runs some of axe's rules, not all. Target size (2.5.8) is off by default in axe, but Lighthouse turns it on.
- **In code:** whether reading the source can find failures. `yes` means usually, `partial` means some of them, `no` means you need the live product or its content.
- **A person checks:** what's true when it passes. Use these lines for "Needs a person". Steps are in `manual-tests.md`.

| SC | Level | Name | Topic | Scan | In code | A person checks |
|---|---|---|---|---|---|---|
| 1.1.1 | A | Non-text Content | structure-media | partial | partial | Alt text says what the image is there to tell people, and decorative images are silent. |
| 1.2.1 | A | Audio-only and Video-only (Prerecorded) | structure-media | none | partial | A transcript or description gives the same information as the audio-only or video-only clip. |
| 1.2.2 | A | Captions (Prerecorded) | structure-media | partial | partial | Captions match the speech, name the speakers and include important sounds. |
| 1.2.3 | A | Audio Description or Media Alternative (Prerecorded) | structure-media | none | partial | Someone who can't see the video gets its visual information from a description or full transcript. |
| 1.2.4 | AA | Captions (Live) | structure-media | none | no | Live captions appear, keep up and are accurate enough to follow. |
| 1.2.5 | AA | Audio Description (Prerecorded) | structure-media | none | partial | Audio description covers visual information the soundtrack leaves out. |
| 1.3.1 | A | Info and Relationships | structure-media | partial | partial | Headings, lists, tables and groups that look like structure are announced as structure. |
| 1.3.2 | A | Meaningful Sequence | structure-media | none | partial | Read by a screen reader, the content comes in an order that makes sense. |
| 1.3.3 | A | Sensory Characteristics | structure-media | none | yes | Instructions still work without seeing shape, colour, size or position ("the round button on the right"). |
| 1.3.4 | AA | Orientation | visual | none | yes | The page works in portrait and landscape on a real phone. |
| 1.3.5 | AA | Identify Input Purpose | forms | partial | yes | Browser autofill puts the right details in each field about the person. |
| 1.4.1 | A | Use of Color | visual | partial | partial | Nothing depends on colour alone: check errors, links, charts and required fields in greyscale. |
| 1.4.2 | A | Audio Control | structure-media | partial | yes | Sound that plays for over 3 seconds can be stopped near the start of the page. |
| 1.4.3 | AA | Contrast (Minimum) | visual | partial | partial | Text over images, gradients and in hover, focus and dark-mode states is readable. |
| 1.4.4 | AA | Resize Text | visual | partial | partial | At 200% zoom, no text is cut off and every control still works. |
| 1.4.5 | AA | Images of Text | structure-media | none | partial | Images don't contain text that could be real text, logos aside. |
| 1.4.10 | AA | Reflow | visual | none | partial | At 320 CSS px wide, nothing needs sideways scrolling except tables, maps and similar. |
| 1.4.11 | AA | Non-text Contrast | visual | none | partial | Control borders, icons, chart parts and state changes stand out at 3:1 from what's next to them. |
| 1.4.12 | AA | Text Spacing | visual | partial | partial | With wider text spacing applied, no text is cut off or overlaps. |
| 1.4.13 | AA | Content on Hover or Focus | widgets | none | partial | Hover and focus pop-ups can be dismissed with Escape, pointed at, and stay until dismissed. |
| 2.1.1 | A | Keyboard | widgets | partial | partial | Every task can be finished with the keyboard alone. |
| 2.1.2 | A | No Keyboard Trap | widgets | none | partial | Tab always gets out of every widget, embed and editor. |
| 2.1.4 | A | Character Key Shortcuts | widgets | none | yes | Single-letter shortcuts can be turned off, changed, or only work while their control has focus. |
| 2.2.1 | A | Timing Adjustable | forms | partial | partial | Time limits can be turned off, adjusted or extended, with a warning before time runs out. |
| 2.2.2 | A | Pause, Stop, Hide | visual | partial | partial | Anything that moves or updates by itself can be paused, stopped or hidden. |
| 2.3.1 | A | Three Flashes or Below Threshold | visual | none | partial | Nothing flashes more than three times in a second. |
| 2.4.1 | A | Bypass Blocks | structure-media | partial | yes | The first Tab reveals a skip link that moves you past the repeated header. |
| 2.4.2 | A | Page Titled | structure-media | partial | partial | The page title says which page this is, including after in-app navigation. |
| 2.4.3 | A | Focus Order | widgets | none | partial | Tab order follows the meaning of the page, including after dialogs open and close. |
| 2.4.4 | A | Link Purpose (In Context) | structure-media | partial | partial | Each link's purpose is clear from its text and the sentence, list item or cell around it. |
| 2.4.5 | AA | Multiple Ways | structure-media | none | no | There are two ways to reach a page, such as a menu and search, unless it's a step in a process. |
| 2.4.6 | AA | Headings and Labels | structure-media | none | partial | Headings and labels describe what they introduce. |
| 2.4.7 | AA | Focus Visible | visual | none | partial | You can always see where keyboard focus is. |
| 2.4.11 | AA | Focus Not Obscured (Minimum) | visual | none | partial | Sticky headers, banners and chat bubbles never fully cover the focused control. |
| 2.5.1 | A | Pointer Gestures | widgets | none | partial | Swipes, pinches and drawn paths have a single-tap alternative. |
| 2.5.2 | A | Pointer Cancellation | widgets | none | yes | Pressing down and sliding off a control doesn't trigger it. |
| 2.5.3 | A | Label in Name | widgets | partial | yes | Saying a control's visible words to voice control activates it. |
| 2.5.4 | A | Motion Actuation | widgets | none | yes | Shake or tilt actions have a button too, and can be turned off. |
| 2.5.7 | AA | Dragging Movements | widgets | none | partial | Everything done by dragging can be done with single clicks or taps. |
| 2.5.8 | AA | Target Size (Minimum) | visual | partial | partial | Small targets are easy to hit on a phone without hitting the one beside them. |
| 3.1.1 | A | Language of Page | structure-media | partial | yes | A screen reader reads the page in the right accent for its language. |
| 3.1.2 | AA | Language of Parts | structure-media | partial | partial | Passages in another language are marked, so they're pronounced correctly. |
| 3.2.1 | A | On Focus | widgets | none | yes | Moving focus never submits, navigates or opens a new window by itself. |
| 3.2.2 | A | On Input | forms | none | yes | Changing a field or option doesn't navigate or submit without warning. |
| 3.2.3 | AA | Consistent Navigation | structure-media | none | partial | Repeated navigation keeps the same order across pages. |
| 3.2.4 | AA | Consistent Identification | structure-media | none | partial | The same function has the same name and icon across pages. |
| 3.2.6 | A | Consistent Help | structure-media | none | partial | Help links and contact details sit in the same place across pages. |
| 3.3.1 | A | Error Identification | forms | none | partial | Submitting mistakes shows, in text, which field is wrong and why. |
| 3.3.2 | A | Labels or Instructions | forms | partial | partial | Labels and instructions tell people what to enter before they enter it. |
| 3.3.3 | AA | Error Suggestion | forms | none | partial | Error messages say how to fix the problem. |
| 3.3.4 | AA | Error Prevention (Legal, Financial, Data) | forms | none | partial | Legal, financial and data changes can be reversed, checked or confirmed. |
| 3.3.7 | A | Redundant Entry | forms | none | partial | People aren't asked again for something they already entered in the same process. |
| 3.3.8 | AA | Accessible Authentication (Minimum) | forms | none | partial | Signing in works with paste and a password manager, with no memory test or puzzle. |
| 4.1.2 | A | Name, Role, Value | widgets | partial | partial | A screen reader announces each control's name, role and state, and state changes. |
| 4.1.3 | AA | Status Messages | widgets | none | yes | Results, errors and progress are announced without focus moving. |

Checked against W3C's published list and axe-core 4.14 in December 2026.
