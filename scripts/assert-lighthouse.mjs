// Lighthouse gate for the portfolio quality workflow (T8).
// Zero dependencies: reads lighthouse JSON reports (produced by the
// lighthouse CLI in quality.yml), takes the per-category median across
// runs, and fails when any of the 4 mobile categories drops below --min.
// Usage: node scripts/assert-lighthouse.mjs [--min 90] <report...> --out audit-reports/lighthouse.json
// (positional .json args before --out are treated as reports)

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const args = process.argv.slice(2);
const getArg = (name, fallback) => {
  const i = args.indexOf(name);
  return i === -1 ? fallback : (args[i + 1] ?? fallback);
};
const MIN = Number(getArg('--min', '90'));
const OUT = getArg('--out', 'audit-reports/lighthouse.json');
const reports = args.filter((a, i) => a.endsWith('.json') && args[i - 1] !== '--out');

if (reports.length === 0) {
  console.error('usage: node scripts/assert-lighthouse.mjs [--min 90] <report.json...>');
  process.exit(2);
}

const CATS = ['performance', 'accessibility', 'best-practices', 'seo'];
const scores = {};
for (const file of reports) {
  const json = JSON.parse(readFileSync(file, 'utf8'));
  for (const c of CATS) {
    const v = json.categories?.[c]?.score;
    if (typeof v !== 'number') throw new Error(`${file}: missing category ${c}`);
    (scores[c] ??= []).push(Math.round(v * 100));
  }
}
const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
const medians = Object.fromEntries(CATS.map((c) => [c, median(scores[c])]));

console.log('runs:', JSON.stringify(scores));
console.log('median:', JSON.stringify(medians), `min=${MIN}`);

mkdirSync(dirname(resolve(OUT)), { recursive: true });
writeFileSync(OUT, JSON.stringify({ checkedAt: new Date().toISOString(), min: MIN, runs: scores, medians }, null, 2));
console.log(`report: ${OUT}`);

const failed = CATS.filter((c) => medians[c] < MIN);
if (failed.length > 0) {
  console.error(`FAIL: below ${MIN}: ${failed.map((c) => `${c}=${medians[c]}`).join(', ')}`);
  process.exit(1);
}
console.log('PASS: all categories meet threshold');
