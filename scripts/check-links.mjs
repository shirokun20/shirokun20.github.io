// Link audit for the portfolio quality workflow (T8).
// Zero dependencies: uses global fetch (Node 20+).
//
// What it checks:
// - every href/src in dist/index.html (+ dist/404.html), every <loc> in
//   dist/sitemap.xml, and the sitemap ref in dist/robots.txt
// - internal paths resolve to a file under dist/
// - external https URLs return < 400 (HEAD, GET fallback, retries)
//
// Exit code: 1 when actual broken links exist, 0 otherwise. Transient
// external failures (429 / 5xx / timeouts / resets) and unverified
// access denials (403 bot-walls: neither success nor proof of broken)
// are reported separately as warnings and never fail the build.

import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';

const SELF_ORIGIN = 'https://shirokun20.github.io';
const TIMEOUT_MS = 20_000;
const MAX_ATTEMPTS = 3;
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36 (portfolio-link-audit)';

const args = process.argv.slice(2);
const getArg = (name, fallback) => {
  const i = args.indexOf(name);
  return i === -1 ? fallback : (args[i + 1] ?? fallback);
};
const DIST = resolve(getArg('--dist', 'dist'));
const BASE = getArg('--base', 'http://127.0.0.1:4173').replace(/\/$/, '');
const OUT = getArg('--out', 'audit-reports/links.json');

const attrUrls = (html, file) => {
  const found = [];
  // capture href/src values plus rel for <link> so preconnect hints can be skipped
  const tagRe = /<(a|link|img|script|source|video|audio|track)\b[^>]*>/gi;
  let m;
  while ((m = tagRe.exec(html)) !== null) {
    const tag = m[0];
    const url = /^(?:.*?\s)(?:href|src)\s*=\s*["']([^"']+)["']/i.exec(` ${tag}`);
    if (!url) continue;
    const rel = /rel\s*=\s*["']([^"']+)["']/i.exec(tag);
    found.push({ url: url[1].trim(), file, rel: rel?.[1]?.toLowerCase() ?? '' });
  }
  return found;
};

const sitemapUrls = (xml, file) =>
  [...xml.matchAll(/<loc>\s*([^<>\s]+)\s*<\/loc>/gi)].map((m) => ({
    url: m[1].trim(),
    file,
    rel: '',
  }));

const collect = () => {
  const out = [];
  const html = readFileSync(join(DIST, 'index.html'), 'utf8');
  out.push(...attrUrls(html, 'index.html'));
  const notFound = join(DIST, '404.html');
  if (existsSync(notFound)) out.push(...attrUrls(readFileSync(notFound, 'utf8'), '404.html'));
  const sitemap = join(DIST, 'sitemap.xml');
  if (existsSync(sitemap)) out.push(...sitemapUrls(readFileSync(sitemap, 'utf8'), 'sitemap.xml'));
  const robots = join(DIST, 'robots.txt');
  if (existsSync(robots)) {
    const txt = readFileSync(robots, 'utf8');
    for (const m of txt.matchAll(/Sitemap:\s*(\S+)/gi)) out.push({ url: m[1].trim(), file: 'robots.txt', rel: '' });
  }
  // dedupe keeping first source
  const seen = new Map();
  for (const e of out) if (e.url && !seen.has(e.url)) seen.set(e.url, e);
  return [...seen.values()];
};

const isSkipped = ({ url, rel }) => {
  if (!url || url.startsWith('#')) return 'fragment';
  if (/^(data|blob|javascript):/i.test(url)) return 'inline';
  if (rel.includes('preconnect') || rel.includes('dns-prefetch')) return 'preconnect-hint';
  return null;
};

const checkInternal = (pathname) => {
  const clean = pathname.split('?')[0].split('#')[0] || '/';
  const rel = clean === '/' ? 'index.html' : clean.replace(/^\//, '');
  // No extensionless fallback: a custom 404.html does not make a missing
  // path a success (GitHub Pages still serves it with a 404 status).
  const hit = existsSync(join(DIST, rel));
  return hit ? { ok: true, detail: 'file exists' } : { ok: false, detail: `missing dist/${rel}` };
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchOnce(url, method) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(new Error('timeout')), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      method,
      redirect: 'follow',
      signal: ctrl.signal,
      headers: { 'user-agent': UA, accept: '*/*' },
    });
    // drain so keep-alive sockets don't hang the process
    try {
      await res.arrayBuffer();
    } catch {
      /* body unreadable: status still counts */
    }
    return { status: res.status };
  } finally {
    clearTimeout(t);
  }
}

// Transient = worth retrying / not our bug: rate limits, server errors,
// LinkedIn-style bot-wall statuses, timeouts, reset connections.
// HTTP 403 is separate (unverified): access denied proves nothing either way.
const TRANSIENT_STATUS = new Set([408, 425, 429, 500, 502, 503, 504, 999]);
const TRANSIENT_CODES = new Set(['ECONNRESET', 'ECONNREFUSED', 'EAI_AGAIN', 'ENETUNREACH', 'EHOSTUNREACH', 'ETIMEDOUT']);

async function checkExternal(url) {
  let last = null;
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt += 1) {
    try {
      let r = await fetchOnce(url, 'HEAD');
      if (r.status === 405 || r.status === 501 || r.status === 403) r = await fetchOnce(url, 'GET');
      if (r.status === 403) {
        return { verdict: 'unverified', detail: 'HTTP 403 access denied (bot-wall?) - URL not verified, not proven broken' };
      }
      if (r.status < 400) return { verdict: 'ok', detail: `HTTP ${r.status}` };
      if (TRANSIENT_STATUS.has(r.status) && attempt < MAX_ATTEMPTS) {
        last = `HTTP ${r.status}`;
        await sleep(1000 * attempt);
        continue;
      }
      if (TRANSIENT_STATUS.has(r.status)) return { verdict: 'transient', detail: `HTTP ${r.status}` };
      return { verdict: 'broken', detail: `HTTP ${r.status}` };
    } catch (err) {
      const code = err?.cause?.code ?? err?.code ?? '';
      const timedOut = /timeout|abort/i.test(err?.message ?? '');
      last = timedOut ? 'timeout' : code || err?.message || 'fetch failed';
      if ((timedOut || TRANSIENT_CODES.has(code)) && attempt < MAX_ATTEMPTS) {
        await sleep(1000 * attempt);
        continue;
      }
      if (timedOut || TRANSIENT_CODES.has(code)) return { verdict: 'transient', detail: String(last) };
      return { verdict: 'broken', detail: String(last) };
    }
  }
  return { verdict: 'transient', detail: String(last) };
}

const results = [];
for (const entry of collect()) {
  const skip = isSkipped(entry);
  if (skip) {
    results.push({ ...entry, kind: 'skipped', verdict: 'skipped', detail: skip });
    continue;
  }
  if (/^mailto:/i.test(entry.url)) {
    const ok = /^mailto:[^@\s]+@[^@\s]+\.[^@\s]+/i.test(entry.url);
    results.push({ ...entry, kind: 'mailto', verdict: ok ? 'ok' : 'broken', detail: ok ? 'valid' : 'malformed' });
    continue;
  }
  if (/^https?:\/\//i.test(entry.url)) {
    // Self-origin absolute URLs are audited against the local preview build.
    const local = entry.url.startsWith(SELF_ORIGIN)
      ? BASE + entry.url.slice(SELF_ORIGIN.length)
      : entry.url;
    const kind = local === entry.url ? 'external' : 'internal(self-origin)';
    let r;
    if (kind.startsWith('internal')) {
      r = checkInternal(new URL(local).pathname);
      results.push({ ...entry, kind, verdict: r.ok ? 'ok' : 'broken', detail: `${local} -> ${r.detail}` });
    } else {
      r = await checkExternal(entry.url);
      results.push({ ...entry, kind, verdict: r.verdict, detail: r.detail });
    }
    continue;
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(entry.url)) {
    results.push({ ...entry, kind: 'other-scheme', verdict: 'skipped', detail: 'scheme not audited' });
    continue;
  }
  const r = checkInternal(new URL(entry.url, `${BASE}/`).pathname);
  results.push({ ...entry, kind: 'internal', verdict: r.ok ? 'ok' : 'broken', detail: r.detail });
}

const bucket = (v) => results.filter((r) => r.verdict === v);
const print = (title, rows) => {
  console.log(`\n## ${title} (${rows.length})`);
  for (const r of rows) console.log(`- [${r.verdict}] ${r.url} (${r.kind}; ${r.detail}) [from ${r.file}]`);
};
print('broken', bucket('broken'));
print('transient external (warning only)', bucket('transient'));
print('unverified external (warning only)', bucket('unverified'));
print('ok', bucket('ok'));
console.log(`\nskipped: ${bucket('skipped').length}`);

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify({ checkedAt: new Date().toISOString(), base: BASE, results }, null, 2));
console.log(`\nreport: ${OUT}`);

const broken = bucket('broken');
if (broken.length > 0) {
  console.error(`\nFAIL: ${broken.length} broken link(s)`);
  process.exit(1);
}
console.log('\nPASS: no broken links');
