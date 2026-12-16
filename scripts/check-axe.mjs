// axe accessibility audit for the portfolio quality workflow (T8).
// Requires: playwright-core, axe-core (installed --no-save in CI; see quality.yml).
// Covers both themes (overworld light default, cartridge via ?palette=cartridge)
// on a 390px viewport, each with the home view and the CV dialog open.
// Exit code: 1 when any wcag2a/wcag2aa violation is found.

import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright-core');
const axeSource = readFileSync(require.resolve('axe-core'), 'utf8');

const args = process.argv.slice(2);
const getArg = (name, fallback) => {
  const i = args.indexOf(name);
  return i === -1 ? fallback : (args[i + 1] ?? fallback);
};
const BASE = getArg('--base', 'http://127.0.0.1:4173').replace(/\/$/, '');
const OUT = getArg('--out', 'audit-reports/axe.json');

const SCENARIOS = [
  { name: 'light-home', url: `${BASE}/`, dialog: false },
  { name: 'dark-home', url: `${BASE}/?palette=cartridge`, dialog: false },
  { name: 'light-cv-dialog', url: `${BASE}/`, dialog: true },
  { name: 'dark-cv-dialog', url: `${BASE}/?palette=cartridge`, dialog: true },
];

const browser = await chromium.launch();
const report = { checkedAt: new Date().toISOString(), base: BASE, scenarios: [] };
try {
  for (const s of SCENARIOS) {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      reducedMotion: 'reduce',
    });
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(s.url, { waitUntil: 'load' });
    await page.waitForSelector('#main-content, main', { timeout: 10_000 });
    // Let the client hydrate before asserting on the live DOM.
    await page.waitForFunction(() => document.documentElement.hasAttribute('data-palette'), null, {
      timeout: 10_000,
    });
    if (s.dialog) {
      await page.click('#hero-cv-btn');
      await page.waitForSelector('#cv-dialog[open]', { timeout: 10_000 });
    }
    const palette = await page.evaluate(() => document.documentElement.dataset.palette);
    await page.addScriptTag({ content: axeSource });
    const result = await page.evaluate(async () => {
      const axe = window.axe;
      return axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] },
      });
    });
    const violations = result.violations.map((v) => ({
      id: v.id,
      impact: v.impact,
      help: v.help,
      nodes: v.nodes.length,
      targets: v.nodes.slice(0, 5).map((n) => n.target.join(' ')),
    }));
    report.scenarios.push({ ...s, palette, violations, pageErrors: errors });
    console.log(
      `${s.name} (palette=${palette}): ${violations.length} violation(s), ${errors.length} page error(s)`,
    );
    for (const v of violations) {
      console.log(`  - [${v.impact}] ${v.id}: ${v.help} (${v.nodes} node(s): ${v.targets.join(' | ')})`);
    }
    await page.close();
  }
} finally {
  await browser.close();
}

mkdirSync(dirname(resolve(OUT)), { recursive: true });
writeFileSync(OUT, JSON.stringify(report, null, 2));
console.log(`\nreport: ${OUT}`);

const total = report.scenarios.reduce((n, s) => n + s.violations.length, 0);
const errored = report.scenarios.filter((s) => s.pageErrors.length > 0);
if (errored.length > 0) {
  console.error(`\nFAIL: console errors in ${errored.map((s) => s.name).join(', ')}`);
  process.exit(1);
}
if (total > 0) {
  console.error(`\nFAIL: ${total} axe violation(s)`);
  process.exit(1);
}
console.log('\nPASS: no axe violations, no page errors');
