import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { SKILL, REFS, axe, read, parseCriteriaMap } from './lib.mjs';

const w3c = JSON.parse(read(new URL('./wcag22-aa.json', import.meta.url)));
const TOPICS = ['structure-media', 'forms', 'widgets', 'visual'];
const packaged = () => fs.readdirSync(SKILL, { recursive: true }).map(String)
  .filter((f) => f.endsWith('.md') && f !== 'README.md' && !f.startsWith('evals'))
  .map((f) => path.join(SKILL, f));

// Criteria that at least one regular axe rule checks.
const axeCriteria = new Set(axe.getRules()
  .filter((rule) => !rule.tags.some((tag) => tag === 'experimental' || tag === 'deprecated'))
  .flatMap((rule) => rule.tags.map((tag) => tag.match(/^wcag(\d)(\d)(\d+)$/)?.slice(1).join('.')).filter(Boolean)));

test('map matches W3C: same numbers, levels and names', () => {
  assert.deepEqual(parseCriteriaMap().map((r) => [r.sc, r.level, r.name]), w3c.map((c) => [c.num, c.level, c.handle]));
});

test('Scan column matches the rules axe-core really has', () => {
  for (const row of parseCriteriaMap()) {
    assert.equal(row.scan, axeCriteria.has(row.sc) ? 'partial' : 'none', row.sc);
  }
});

test('every row has a topic, a code rating and something a person checks', () => {
  for (const row of parseCriteriaMap()) {
    assert.ok(TOPICS.includes(row.topic), `${row.sc} topic`);
    assert.ok(['yes', 'partial', 'no'].includes(row.code), `${row.sc} code`);
    assert.ok(row.person.length > 15, `${row.sc} person`);
  }
});

test('sources.md links every criterion', () => {
  const sources = read(path.join(REFS, 'sources.md'));
  for (const c of w3c) assert.ok(sources.includes(`https://www.w3.org/WAI/WCAG22/Understanding/${c.id})`), c.num);
});

test('relative links resolve and stay inside the skill folder', () => {
  assert.ok(packaged().length > 0);
  for (const file of packaged()) {
    const prose = read(file).replace(/```[\s\S]*?```/g, '');
    const links = [...prose.matchAll(/\]\((?!https?:|#)([^)\s#]+)[^)]*\)/g)].map((m) => m[1]);
    const mentions = [...prose.matchAll(/`((?:references\/)?[\w-]+\.md)`/g)].map((m) => m[1]);
    for (const link of links) {
      const target = path.resolve(path.dirname(file), link);
      assert.ok(target.startsWith(SKILL), `${file}: ${link} leaves the skill`);
      assert.ok(fs.existsSync(target), `${file}: ${link}`);
    }
    for (const name of mentions) {
      assert.ok([path.dirname(file), SKILL, REFS].some((dir) => fs.existsSync(path.join(dir, name))), `${file}: ${name}`);
    }
  }
});

test('no compliance claims', () => {
  assert.ok(packaged().length > 0);
  const site = path.join(SKILL, '..', '..', 'docs', 'wcag-design.html');
  for (const file of [...packaged(), path.join(SKILL, 'README.md'), site]) {
    for (const line of read(file).split('\n')) {
      if (/\b(never|don't|can't)\b/i.test(line)) continue;
      assert.doesNotMatch(line, /\b(is|are|now|fully) (WCAG|ADA)[- ]compliant/i, file);
    }
  }
});

const COMMANDS = [
  'npx -y lighthouse <url> --only-categories=accessibility --output=json --output-path=<file> --chrome-flags=--headless=new --quiet',
  'npx -y pa11y --reporter json --runner axe --runner htmlcs --include-warnings --include-notices --level-cap-when-needs-review warning <url>',
];

test('scanners.md covers all four scanners and gives the tested commands', () => {
  const text = read(path.join(REFS, 'scanners.md'));
  for (const name of ['axe', 'Lighthouse', 'Pa11y', 'WAVE']) assert.match(text, new RegExp(`^\\| \\*\\*${name}`, 'm'), name);
  for (const command of COMMANDS) assert.ok(text.includes(command), command);
});

test('manual-tests.md has four scripts, and every step says what to expect', () => {
  const scripts = read(path.join(REFS, 'manual-tests.md')).split(/^## /m).slice(1);
  for (const name of ['Keyboard', 'Zoom and text spacing', 'NVDA on Windows', 'VoiceOver on Mac']) {
    const script = scripts.find((s) => s.startsWith(name));
    assert.ok(script, name);
    const steps = script.split('\n').filter((line) => /^\d+\. /.test(line));
    assert.ok(steps.length >= 5, `${name} has steps`);
    for (const step of steps) assert.match(step, /You should (see|hear|be able)/, step);
  }
});

const REFERENCES = ['criteria-map', 'forms', 'manual-tests', 'scanners', 'sources', 'structure-media', 'visual', 'widgets'];

test('SKILL.md: frontmatter, length, references and report headings', () => {
  const text = read(path.join(SKILL, 'SKILL.md'));
  const [, frontmatter] = text.match(/^---\n([\s\S]*?)\n---\n/);
  const fields = Object.fromEntries(frontmatter.split('\n').map((line) => [line.slice(0, line.indexOf(':')), line.slice(line.indexOf(':') + 1).trim()]));
  assert.deepEqual(Object.keys(fields), ['name', 'description']);
  assert.equal(fields.name, 'wcag-design');
  assert.ok(fields.description.length <= 1024, `${fields.description.length} characters`);
  assert.doesNotMatch(fields.description, /: /, 'a colon and space would break the YAML');
  assert.ok(text.split('\n').length <= 150);
  for (const name of REFERENCES) assert.ok(text.includes(`references/${name}.md`), name);
  for (const heading of ['### Fixed and re-checked', '### Changed, not verified', '### Needs a person']) assert.ok(text.includes(heading), heading);
  assert.ok(text.includes('| Sev | Where | Problem | Fix | Criterion · Found by |'));
  assert.deepEqual(fs.readdirSync(REFS).sort(), REFERENCES.map((name) => `${name}.md`));
});

test('eval fixtures are committed, including the built file in the contrast case', () => {
  const evals = path.join(SKILL, 'evals');
  const tracked = execFileSync('git', ['ls-files', '.'], { cwd: evals, encoding: 'utf8' }).split('\n');
  const present = fs.readdirSync(evals, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(evals, path.join(entry.parentPath, entry.name)).replaceAll('\\', '/'))
    .filter((file) => !file.startsWith('results/'));
  assert.ok(tracked.includes('fix-contrast-token/files/dist/styles.css'));
  assert.deepEqual(present.filter((file) => !tracked.includes(file)), []);
});
