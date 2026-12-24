# Accessible design skills

[Claude skills](https://docs.claude.com/en/docs/agents-and-tools/agent-skills/overview) that help Claude design, and review, interfaces more people can use. Each skill stands alone, so install only what you need.

| Skill | What it does | Get it |
|---|---|---|
| [**adhd-design**](skills/adhd-design/README.md) | Designs and reviews interfaces with ADHD in mind: less on screen, one clear next step, plain words, visible time and calm reminders. Every rule has an evidence grade. | [Download zip](https://github.com/ewhite-sstgp/accessible-design-skills/releases/latest/download/adhd-design.zip) · [Guide and printable checklist](https://ewhite-sstgp.github.io/accessible-design-skills/adhd-design.html) |
| [**wcag-design**](skills/wcag-design/README.md) | Fixes accessibility problems in your code against WCAG 2.2 A and AA. Reads axe, Lighthouse, Pa11y and WAVE reports, re-checks its fixes, and lists what a person still has to test. | [Download zip](https://github.com/ewhite-sstgp/accessible-design-skills/releases/latest/download/wcag-design.zip) · [Guide and printable keyboard check](https://ewhite-sstgp.github.io/accessible-design-skills/wcag-design.html) |

**Which one?** Failing a scan or an audit? Start with `wcag-design`. Feels overwhelming? Start with `adhd-design`. They work well together.

## Install
**Claude.ai / Claude Desktop:** download the skill's zip from the table and upload it under **Settings → Capabilities → Skills**.

**Claude Code:** copy the skill's folder into `~/.claude/skills/` (all projects) or `.claude/skills/` (one project):
```bash
git clone https://github.com/ewhite-sstgp/accessible-design-skills.git /tmp/accessible-design-skills
mkdir -p ~/.claude/skills
cp -r /tmp/accessible-design-skills/skills/adhd-design ~/.claude/skills/
cp -r /tmp/accessible-design-skills/skills/wcag-design ~/.claude/skills/
```
Copy only the one you want, or both.

## Try it
```text
Review this settings page for ADHD. Is it overwhelming?
```
```text
Here's our Lighthouse report. Fix the accessibility problems in checkout.html.
```

## Why this exists
Built for someone I love, and open-sourced for everyone.

## Contributing
Lived experience is welcome without citations: [share what works for you](https://github.com/ewhite-sstgp/accessible-design-skills/issues/new?template=lived-experience.md). To change the guidance, cite a source or propose a grade, see [CONTRIBUTING.md](CONTRIBUTING.md).

## License
The code and skill files are under [MIT](LICENSE). The written guidance and research synthesis are also available under [CC BY 4.0](LICENSE-DOCS).
