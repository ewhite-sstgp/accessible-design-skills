// Shared helpers for the skill checks. Development only; never packaged.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { build } from 'esbuild';

const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));
export const SKILL = path.join(here, '..', 'skills', 'wcag-design');
export const REFS = path.join(SKILL, 'references');
export const axe = require('axe-core');
export const read = (file) => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');

/** Rows of references/criteria-map.md. */
export function parseCriteriaMap() {
  return read(path.join(REFS, 'criteria-map.md')).split('\n')
    .filter((line) => /^\| \d+\.\d+\.\d+ \|/.test(line))
    .map((line) => {
      const [sc, level, name, topic, scan, code, person] = line.split('|').slice(1, -1).map((cell) => cell.trim());
      return { sc, level, name, topic, scan, code, person };
    });
}

/** Marked code examples in a reference file. See CONTRIBUTING.md for the marker format. */
export function extractExamples(file) {
  const pattern = /<!-- example: ([\w-]+) (broken|fixed)(?: axe=([\w-]+))? -->\n```(html|jsx)\n([\s\S]*?)\n```/g;
  return [...read(path.join(REFS, file)).matchAll(pattern)]
    .map(([, id, kind, axeRule, lang, code]) => ({ id, kind, axe: axeRule ?? null, lang, code }));
}

/** A complete, otherwise-accessible page around one example. */
export async function pageFor(example) {
  const shell = (body) => `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Example</title></head><body>${body}</body></html>`;
  if (example.lang === 'html') {
    return /<html/i.test(example.code) ? example.code : shell(/<main/i.test(example.code) ? example.code : `<main>${example.code}</main>`);
  }
  const result = await build({
    stdin: {
      contents: `import { createRoot } from 'react-dom/client'; import Example from 'example';
createRoot(document.getElementById('root')).render(<Example />);`,
      loader: 'jsx', resolveDir: here,
    },
    plugins: [{
      name: 'example',
      setup(b) {
        b.onResolve({ filter: /^example$/ }, () => ({ path: 'example', namespace: 'example' }));
        b.onLoad({ filter: /.*/, namespace: 'example' }, () => ({ contents: example.code, loader: 'jsx', resolveDir: here }));
      },
    }],
    bundle: true, write: false, jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' },
  });
  return shell(`<main id="root"></main><script>${result.outputFiles[0].text.replaceAll('</script', '<\\/script')}</script>`);
}

function chromePath() {
  const found = [
    process.env.CHROME_PATH,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome', '/usr/bin/chromium',
  ].find((candidate) => candidate && fs.existsSync(candidate));
  if (!found) throw new Error('Chrome not found. Set CHROME_PATH.');
  return found;
}

/** Opens one headless Chrome and runs fn(page, item) for every item, a few at a time. */
export async function withPages(items, fn, limit = 4) {
  const browser = await puppeteer.launch({ executablePath: chromePath(), headless: true });
  const queue = [...items.entries()];
  const results = [];
  try {
    await Promise.all(Array.from({ length: Math.min(limit, queue.length) }, async () => {
      for (let next = queue.shift(); next; next = queue.shift()) {
        const [index, item] = next;
        const context = await browser.createBrowserContext();
        const page = await context.newPage();
        page.setDefaultTimeout(8000);
        await page.emulateFocusedPage(true);
        try { results[index] = await fn(page, item); } finally { await context.close(); }
      }
    }));
  } finally {
    await browser.close();
  }
  return results;
}

/** Axe violations for WCAG 2.2 A/AA, as [{ id, targets }]. */
export async function scan(page) {
  await page.evaluate(axe.source);
  return page.evaluate(async () => {
    const result = await window.axe.run(document, {
      runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
      rules: { 'target-size': { enabled: true } },
    });
    return result.violations.map((v) => ({ id: v.id, targets: v.nodes.map((n) => n.target.join(' ')) }));
  });
}
