// Acceptance test for the generated site. This file defines "done" for
// looprail.site.yaml and is protected: the build agent must not edit it.
// It builds the site twice with a fixed date and inspects the output.
import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SITE = path.join(ROOT, 'site');
const BUILD_DATE = '2026-11-25';
const env = { ...process.env, SITE_BUILD_DATE: BUILD_DATE, SITE_URL: 'https://example.com' };

const readYaml = (f) => YAML.parse(fs.readFileSync(path.join(ROOT, 'data', f), 'utf8'));
const db = readYaml('repos.yaml');
const categories = readYaml('categories.yaml').categories;
const rejected = readYaml('rejected.yaml').rejected;
const slugOf = (n) => n.toLowerCase().replace('/', '--');
const read = (rel) => fs.readFileSync(path.join(SITE, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(SITE, rel));

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}
function hashTree(dir) {
  const h = crypto.createHash('sha256');
  for (const f of walk(dir).sort()) { h.update(path.relative(dir, f)); h.update(fs.readFileSync(f)); }
  return h.digest('hex');
}
function hashData() {
  const h = crypto.createHash('sha256');
  for (const f of ['repos.yaml', 'rejected.yaml', 'candidates.yaml', 'categories.yaml', 'stars-history.csv']) {
    const p = path.join(ROOT, 'data', f);
    if (fs.existsSync(p)) h.update(fs.readFileSync(p));
  }
  return h.digest('hex');
}
function build() {
  const t = Date.now();
  execFileSync('node', ['scripts/build-site.mjs'], { cwd: ROOT, env, stdio: 'pipe', timeout: 60_000 });
  return Date.now() - t;
}

// ---- expected scores, computed independently from the spec ----
const dayMs = 86_400_000;
const D = (s) => Date.parse(`${s}T00:00:00Z`);
const history = new Map(); // name -> earliest stars within the 7 days before the build date
{
  const p = path.join(ROOT, 'data', 'stars-history.csv');
  if (fs.existsSync(p)) {
    const rows = fs.readFileSync(p, 'utf8').split('\n').slice(1).filter(Boolean).map((l) => l.split(','));
    const cutoff = D(BUILD_DATE) - 7 * dayMs;
    rows.sort((a, b) => a[0].localeCompare(b[0]));
    for (const [date, name, stars] of rows) {
      const t = D(date);
      if (t < cutoff || t > D(BUILD_DATE)) continue;
      if (!history.has(name)) history.set(name, Number(stars));
    }
  }
}
function expected(r) {
  const days = Math.floor((D(BUILD_DATE) - D(String(r.pushed_at).slice(0, 10))) / dayMs);
  const freshness = r.archived ? 0 : 35 * Math.pow(0.5, days / 180);
  const popularity = 30 * Math.min(1, Math.log10(r.stars + 1) / 4.5);
  const gain7d = history.has(r.full_name) ? Math.max(0, r.stars - history.get(r.full_name)) : 0;
  const momentum = 20 * Math.min(1, Math.log10(1 + gain7d) / 3);
  const completeness = ((r.description || '').length >= 30 ? 5 : 0) + ((r.topics || []).length >= 3 ? 5 : 0) + (r.language ? 5 : 0);
  const badge = r.archived ? 'Archived' : days <= 60 ? 'Fresh' : days <= 180 ? 'Active' : days <= 540 ? 'Slow' : 'Stale';
  return { score: Math.round(freshness + popularity + momentum + completeness), badge, gain7d };
}

let buildMs = 0;
let firstHash = '';
let dataBefore = '';
before(() => {
  dataBefore = hashData();
  fs.rmSync(SITE, { recursive: true, force: true });
  buildMs = build();
  firstHash = hashTree(SITE);
});

test('R3: build finishes under 60s and writes site/', () => {
  assert.ok(buildMs < 60_000, `build took ${buildMs}ms`);
  assert.ok(exists('index.html'));
});

test('R4: build is deterministic for a fixed SITE_BUILD_DATE', () => {
  build();
  assert.equal(hashTree(SITE), firstHash, 'second build differs from the first');
});

test('R5: build does not modify data/', () => {
  assert.equal(hashData(), dataBefore);
});

test('all top-level pages and machine-readable outputs exist', () => {
  for (const p of ['index.html', 'repos/index.html', 'categories/index.html', 'new/index.html', 'trending/index.html',
    'rejected/index.html', 'scoring/index.html', 'about/index.html', 'search/index.html', '404.html',
    'api/repos.json', 'api/categories.json', 'api/rejected.json', 'search-index.json', 'feed.xml', 'sitemap.xml', 'llms.txt', 'robots.txt']) {
    assert.ok(exists(p), `missing site/${p}`);
  }
});

test('one page per category, each listing the right repos', () => {
  for (const c of categories) {
    const rel = `categories/${c.id}/index.html`;
    assert.ok(exists(rel), `missing ${rel}`);
    const html = read(rel);
    assert.ok(html.includes(c.name.replace(/&/g, '&amp;')) || html.includes(c.name), `${rel} lacks the category name`);
    const mine = db.repos.filter((r) => r.category === c.id);
    for (const r of mine.slice(0, 5)) {
      assert.ok(html.includes(`repos/${slugOf(r.full_name)}/`), `${rel} does not link ${r.full_name}`);
    }
  }
});

test('one detail page per curated repo with why line, GitHub link and score', () => {
  const api = JSON.parse(read('api/repos.json'));
  const bySlug = new Map(api.repos.map((r) => [r.slug, r]));
  for (const r of db.repos) {
    const slug = slugOf(r.full_name);
    const rel = `repos/${slug}/index.html`;
    assert.ok(exists(rel), `missing ${rel}`);
  }
  // deep-check a spread of pages
  const sample = db.repos.filter((_, i) => i % Math.max(1, Math.floor(db.repos.length / 40)) === 0);
  for (const r of sample) {
    const html = read(`repos/${slugOf(r.full_name)}/index.html`);
    assert.match(html, new RegExp(`href="https://github\\.com/${r.full_name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*rel="[^"]*noopener`), `${r.full_name}: GitHub link with rel=noopener`);
    const why = r.why_for_founders.slice(0, 30).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
    assert.ok(html.includes(why) || html.includes(r.why_for_founders.slice(0, 30)), `${r.full_name}: why line missing`);
    assert.ok(html.includes(`categories/${r.category}/`), `${r.full_name}: category link missing`);
    assert.ok(html.includes('application/ld+json') && html.includes('BreadcrumbList'), `${r.full_name}: breadcrumb JSON-LD missing`);
    assert.ok(new RegExp(`\\b${bySlug.get(slugOf(r.full_name)).score}\\b`).test(html), `${r.full_name}: score not shown`);
  }
});

test('api/repos.json matches the database and the published score formula', () => {
  const api = JSON.parse(read('api/repos.json'));
  assert.equal(api.built, BUILD_DATE);
  assert.equal(api.count, db.repos.length);
  assert.equal(api.repos.length, db.repos.length);
  const byName = new Map(api.repos.map((r) => [r.full_name, r]));
  for (const r of db.repos) {
    const a = byName.get(r.full_name);
    assert.ok(a, `api lacks ${r.full_name}`);
    const e = expected(r);
    assert.equal(a.score, e.score, `${r.full_name}: score ${a.score}, expected ${e.score}`);
    assert.equal(a.badge, e.badge, `${r.full_name}: badge`);
    assert.equal(a.gain7d, e.gain7d, `${r.full_name}: gain7d`);
    assert.equal(a.slug, slugOf(r.full_name));
    assert.equal(a.url, `https://github.com/${r.full_name}`);
    assert.equal(a.why_for_founders, r.why_for_founders);
    for (const k of ['freshness', 'popularity', 'momentum', 'completeness']) assert.equal(typeof a.score_parts[k], 'number', `${r.full_name}: score_parts.${k}`);
    const sum = a.score_parts.freshness + a.score_parts.popularity + a.score_parts.momentum + a.score_parts.completeness;
    assert.ok(Math.abs(sum - a.score) <= 0.6, `${r.full_name}: parts sum ${sum} vs score ${a.score}`);
  }
});

test('categories and rejected JSON match the data', () => {
  const cats = JSON.parse(read('api/categories.json')).categories;
  assert.equal(cats.length, categories.length);
  for (const c of categories) {
    const a = cats.find((x) => x.id === c.id);
    assert.ok(a, `api lacks category ${c.id}`);
    assert.equal(a.count, db.repos.filter((r) => r.category === c.id).length, `count for ${c.id}`);
  }
  const rej = JSON.parse(read('api/rejected.json'));
  assert.equal(rej.count, rejected.length);
});

test('home shows the three stat tiles and the key sections', () => {
  const html = read('index.html');
  const n = (x) => x.toLocaleString('en-US');
  assert.ok(html.includes(n(db.repos.length)), 'curated count');
  assert.ok(html.includes(n(rejected.length)), 'rejected count');
  assert.ok(html.includes(String(categories.length)), 'category count');
  for (const c of categories) assert.ok(html.includes(`categories/${c.id}/`), `home lacks category link ${c.id}`);
  assert.ok((html.match(/repos\/[a-z0-9._-]+--[a-z0-9._-]+\//g) || []).length >= 12, 'home should link at least 12 repo pages');
});

test('repo index renders every repo and has the three controls', () => {
  const html = read('repos/index.html');
  for (const r of db.repos.filter((_, i) => i % 25 === 0)) assert.ok(html.includes(`${slugOf(r.full_name)}/`), `index lacks ${r.full_name}`);
  assert.ok((html.match(/<select/g) || []).length >= 3, 'needs category, freshness and sort selects');
});

test('rejected page lists every rejection with its reason', () => {
  const html = read('rejected/index.html');
  for (const r of rejected.filter((_, i) => i % 20 === 0)) {
    assert.ok(html.includes(`https://github.com/${r.full_name}`), `rejected page lacks ${r.full_name}`);
  }
  assert.ok(html.includes(rejected[0].reason.slice(0, 25).replace(/&/g, '&amp;')) || html.includes(rejected[0].reason.slice(0, 25)));
});

test('scoring page states the formula maxima and thresholds', () => {
  const text = read('scoring/index.html').replace(/<[^>]+>/g, ' ');
  for (const s of ['35', '30', '20', '15', '180', '4.5', '60', '540']) assert.ok(text.includes(s), `scoring page lacks ${s}`);
  for (const w of ['Freshness', 'Popularity', 'Momentum', 'Completeness', 'Fresh', 'Active', 'Slow', 'Stale', 'Archived']) assert.ok(text.includes(w), `scoring page lacks ${w}`);
});

test('R9: every HTML page has lang, one h1, unique title and a meta description', () => {
  const pages = walk(SITE).filter((f) => f.endsWith('.html'));
  const titles = new Map();
  for (const f of pages) {
    const html = fs.readFileSync(f, 'utf8');
    const rel = path.relative(SITE, f);
    assert.match(html, /<html[^>]*lang="en"/, `${rel}: lang`);
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${rel}: exactly one h1`);
    assert.match(html, /<meta name="description" content="[^"]{20,}"/, `${rel}: meta description`);
    const t = (html.match(/<title>([^<]+)<\/title>/) || [])[1];
    assert.ok(t, `${rel}: title`);
    assert.ok(!titles.has(t), `${rel}: duplicate title "${t}" (also ${titles.get(t)})`);
    titles.set(t, rel);
  }
});

test('R8: every internal link and asset resolves, and links are relative', () => {
  const pages = walk(SITE).filter((f) => f.endsWith('.html'));
  const broken = [];
  for (const f of pages) {
    const html = fs.readFileSync(f, 'utf8');
    for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      let u = m[1];
      if (/^(https?:|mailto:|data:|#|javascript:)/.test(u)) continue;
      assert.ok(!u.startsWith('/'), `${path.relative(SITE, f)}: root-absolute link ${u}`);
      u = u.split('#')[0].split('?')[0];
      if (!u) continue;
      let target = path.resolve(path.dirname(f), u);
      if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
      if (!fs.existsSync(target)) broken.push(`${path.relative(SITE, f)} -> ${m[1]}`);
    }
  }
  assert.deepEqual(broken.slice(0, 15), [], `${broken.length} broken internal link(s)`);
});

test('search index, feed, sitemap, llms.txt and robots.txt are well formed', () => {
  const idx = JSON.parse(read('search-index.json'));
  assert.equal(idx.length, db.repos.length);
  for (const k of ['slug', 'full_name', 'why', 'category', 'score', 'stars', 'hay']) assert.ok(k in idx[0], `search index lacks ${k}`);
  assert.equal(idx[0].hay, idx[0].hay.toLowerCase());
  const feed = read('feed.xml');
  assert.match(feed, /<rss[^>]*version="2\.0"/);
  const items = (feed.match(/<item>/g) || []).length;
  assert.ok(items >= 1 && items <= 30, `feed has ${items} items`);
  assert.ok(feed.includes('https://example.com/'), 'feed uses SITE_URL');
  const sm = read('sitemap.xml');
  const htmlCount = walk(SITE).filter((f) => f.endsWith('.html') && !f.endsWith('404.html')).length;
  assert.ok((sm.match(/<loc>/g) || []).length >= htmlCount, 'sitemap lists every page');
  assert.ok(read('llms.txt').includes('api/repos.json'));
  assert.match(read('robots.txt'), /Sitemap:/i);
});

test('search works without a framework and degrades without JavaScript', () => {
  const html = read('search/index.html');
  assert.match(html, /<input[^>]*type="search"/);
  assert.match(html, /<noscript>[\s\S]*repos\//, 'noscript fallback linking the repo index');
  const all = walk(SITE).filter((f) => /\.(html|js)$/.test(f)).map((f) => fs.readFileSync(f, 'utf8')).join('\n');
  assert.ok(/search-index\.json/.test(all), 'search loads search-index.json');
  assert.ok(/metaKey|ctrlKey/.test(all) && /['"]\/['"]/.test(all), 'keyboard shortcuts / and Cmd+K');
  // Only executable code counts: repo names and descriptions legitimately mention React, Svelte, etc.
  const js = walk(SITE).filter((f) => f.endsWith('.js')).map((f) => fs.readFileSync(f, 'utf8'));
  const scriptSrcs = [...all.matchAll(/<script[^>]*\ssrc="([^"]+)"/g)].map((m) => m[1]);
  const inline = [...all.matchAll(/<script(?![^>]*type="application\/(?:ld\+)?json")[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const code = [...js, ...scriptSrcs, ...inline].join('\n');
  assert.ok(!/react|vue(\.js)?@|svelte|jquery|alpinejs/i.test(code), 'no client framework');
  assert.ok(scriptSrcs.every((s) => !/^(https?:)?\/\//.test(s)), 'no third-party scripts');
});

test('R1 and R10: no borrowed branding, and basic responsive and motion rules', () => {
  const files = walk(SITE).filter((f) => /\.(html|css|js|json|xml|txt)$/.test(f));
  for (const f of files) {
    const t = fs.readFileSync(f, 'utf8');
    assert.ok(!/awesomelist/i.test(t), `${path.relative(SITE, f)} contains a forbidden brand string`);
  }
  const css = walk(SITE).filter((f) => f.endsWith('.css')).map((f) => fs.readFileSync(f, 'utf8')).join('\n') + read('index.html');
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /prefers-color-scheme/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media[^{]*max-width/);
  assert.match(read('index.html'), /<meta name="viewport" content="width=device-width/);
});
