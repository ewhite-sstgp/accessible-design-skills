# Scanners: running them and reading their reports

Open this when someone shares a scan report, or before you run a scan. A scan finds some problems quickly. It never proves a page is accessible.

## Contents
1. Which one to use · 2. Before you scan · 3. Commands · 4. Reading a report · 5. Before you trust a report · 6. Merging results · 7. What scans can't see

## 1. Which one to use
1. **What the project already has.** Look in `package.json`, test folders and CI files for `axe-core`, `@axe-core/*`, `jest-axe`, `cypress-axe`, `pa11y`, `lighthouse` or `eslint-plugin-jsx-a11y`. Results then match their CI.
2. **Lighthouse**, if there's nothing. It needs only Node and Chrome.
3. **Pa11y**, for a second opinion or several pages.

Use the axe command line only if the project already does.

## 2. Before you scan
- Scan local or development pages freely. **Ask before scanning any other address**, including the project's live site.
- Ask before adding a dependency. The `npx` commands below don't change the project.
- Never use a cloud scanner or upload a page unless asked. Read WAVE reports, but don't call WAVE's paid API.
- Save reports outside the project, or delete them afterwards.
- If nothing can run, carry on from the code. Put the fixes under "Changed, not verified" and say no scan ran.

## 3. Commands
Lighthouse needs an `http://` address. For a plain HTML file, serve its folder first, for example with `python -m http.server 8000`, and stop the server afterwards.
```bash
npx -y lighthouse <url> --only-categories=accessibility --output=json --output-path=<file> --chrome-flags=--headless=new --quiet
```
Pa11y also accepts a file path.
```bash
npx -y pa11y --reporter json --runner axe --runner htmlcs --include-warnings --include-notices --level-cap-when-needs-review warning <url>
```
The extra flags matter. Pa11y hides warnings and notices by default, and some real failures are among them, such as blocked zoom. It also reports axe's "needs review" results as errors unless you cap them.

| You see | It means |
|---|---|
| Pa11y exits with code 2 | It found problems. It didn't crash. Code 1 is a crash |
| Pa11y fails with a JSON error at once | There's a broken or empty `pa11y.json` in the folder. Pa11y reads that name as its settings, so never save results under it |
| Pa11y can't find Chrome | Point `PUPPETEER_EXECUTABLE_PATH` at the installed Chrome |
| axe says it "only supports Chrome version …" | Its driver doesn't match the installed Chrome. Use Lighthouse, or follow the update command axe prints |

Scan the state that has the problem. An open dialog, an error message or dark mode isn't covered by scanning the page as it first loads.

## 4. Reading a report
| Tool | Failures | Element | Criterion |
|---|---|---|---|
| **axe** | `violations[]`. `incomplete[]` needs review. The command line saves a list, one entry per page | `nodes[].target`, `nodes[].html`, with the reason in `failureSummary` | Tags such as `wcag143` mean 1.4.3. `best-practice` isn't a WCAG failure |
| **Lighthouse** | `audits` with `score: 0`. `scoreDisplayMode: "manual"` needs a person, `"notApplicable"` didn't apply | `details.items[].node.selector` and `.snippet` | Not listed. Audit ids are axe rule names: match them to the topic files |
| **Pa11y** | Every entry is a candidate. `type` shows the tool's severity, not whether WCAG fails. Many `htmlcs` warnings and notices are only prompts to check something, and `axe` entries can be best practice | `selector`, `context` | In `code` for `htmlcs` results. For `axe` results, `code` is the axe rule name |
| **WAVE** | Red icons: Errors and Contrast Errors. Alerts need review | Shown on the page and in its Details list | In each icon's reference panel |

The Lighthouse score is a weighted average of the checks that ran. A page can score over 80 with no visible keyboard focus. Don't report the score as progress towards WCAG. Heading order, one main landmark and similar are often best practice, not A or AA failures: fix them, but label them correctly.

## 5. Before you trust a report
1. **Right page?** Compare `requestedUrl` with `finalDisplayedUrl` in Lighthouse. If a scan was redirected to a sign-in, cookie or error page, it says nothing about the page you wanted, even with a perfect score. Say so.
2. **Still true?** Check that each element exists in today's code and still has the problem. If it's already fixed, list it as already fixed and don't change it.
3. **Source or built file?** Reports show the final HTML. Trace each element back to the component, template or variable that makes it. Never edit `dist/`, `build/` or vendor files.
4. **Real problem?** Common false alarms: contrast on text over images, elements hidden until they're used, and third-party embeds. Check, then say why you left something out.

## 6. Merging results
- The same element and the same cause is one problem, whichever tools report it.
- Many elements with one cause is one problem. Give the count: "12 places, one colour variable".
- "Needs review" isn't a failure until you've checked it. If you can't check it, put it under "Needs a person".

## 7. What scans can't see
Only 21 of the 55 A and AA criteria have any axe rule, and most of those only partly. After every scan, read the code for these, which scans usually miss:
- removed focus outlines
- click handlers on elements that aren't buttons or links
- hover-only menus
- drag-only actions
- errors shown only by colour, or not connected to their field
- blocked paste
- dialogs that let focus escape
- messages that appear without being announced

`criteria-map.md` lists what a scan, the code or a person can check for each criterion.
