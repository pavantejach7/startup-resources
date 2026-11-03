// Pulls the most-starred repos for every category query, refreshes the stars
// of repos already in the database, and writes anything new to
// data/candidates.yaml for curation.
//
// Usage: node scripts/fetch.mjs [--per-query 30] [--max-per-category 8] [--from-cache]
// Raw search results are cached in data/.cache/last-fetch.json; --from-cache re-slices
// candidates from that cache without hitting the API.
// Honors GITHUB_TOKEN (30 search req/min instead of 10).
import fs from 'node:fs';
import path from 'node:path';
import {
  FILES, DATA, daysAgo, today, loadCategories, loadRepos, loadCandidates, loadRejected,
  writeYaml, normalizeRepo, FETCHED_FIELDS,
} from './lib.mjs';

const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : dflt;
};
const PER_QUERY = Number(opt('--per-query', 30));
const MAX_PER_CAT = Number(opt('--max-per-category', 8));
const FROM_CACHE = args.includes('--from-cache');
const CACHE = path.join(DATA, '.cache', 'last-fetch.json');
const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'repos-startup-fetcher',
  ...(TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {}),
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function gh(url) {
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(url, { headers });
    if (res.status === 403 || res.status === 429) {
      const reset = Number(res.headers.get('x-ratelimit-reset') || 0) * 1000;
      const retryAfter = Number(res.headers.get('retry-after') || 0) * 1000;
      const wait = Math.max(retryAfter, reset - Date.now(), 5000) + 1000;
      console.error(`  rate limited; sleeping ${Math.round(wait / 1000)}s`);
      await sleep(Math.min(wait, 120_000));
      continue;
    }
    if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
    const remaining = Number(res.headers.get('x-ratelimit-remaining') || 1);
    const data = await res.json();
    if (remaining <= 1) {
      const reset = Number(res.headers.get('x-ratelimit-reset') || 0) * 1000;
      const wait = Math.max(reset - Date.now(), 0) + 1000;
      console.error(`  search quota exhausted; sleeping ${Math.round(wait / 1000)}s`);
      await sleep(Math.min(wait, 120_000));
    }
    return data;
  }
  throw new Error(`gave up on ${url}`);
}

function expand(q) {
  return q.replace(/\{\{(\d+)d\}\}/g, (_, n) => daysAgo(Number(n)));
}

async function search(q, perPage) {
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc&per_page=${perPage}`;
  const data = await gh(url);
  return data.items || [];
}

async function main() {
  const categories = loadCategories();
  const db = loadRepos();
  const rejected = new Set(loadRejected().rejected.map((r) => r.full_name));
  const existing = new Map(db.repos.map((r) => [r.full_name, r]));
  const previousCandidates = new Map(loadCandidates().candidates.map((c) => [c.full_name, c]));

  const seen = new Map(); // full_name -> { item, categories: [] }
  let queries = 0;
  if (FROM_CACHE) {
    for (const [name, entry] of JSON.parse(fs.readFileSync(CACHE, 'utf8'))) seen.set(name, entry);
    process.stderr.write(`loaded ${seen.size} repos from cache\n`);
  }
  for (const cat of FROM_CACHE ? [] : categories) {
    for (const raw of cat.queries) {
      const q = expand(raw);
      queries++;
      process.stderr.write(`[${cat.id}] ${q}\n`);
      let items = [];
      try {
        items = await search(q, PER_QUERY);
      } catch (err) {
        console.error(`  failed: ${err.message}`);
        continue;
      }
      for (const item of items) {
        const entry = seen.get(item.full_name) || { item, categories: [] };
        if (!entry.categories.includes(cat.id)) entry.categories.push(cat.id);
        seen.set(item.full_name, entry);
      }
      // unauthenticated: 10 searches/min; authenticated: 30/min
      await sleep(TOKEN ? 2100 : 6100);
    }
  }

  // Refresh curated entries not encountered in any search, batched by repo: qualifiers.
  const missing = FROM_CACHE ? [] : db.repos.filter((r) => !seen.has(r.full_name)).map((r) => r.full_name);
  for (let i = 0; i < missing.length; i += 12) {
    const batch = missing.slice(i, i + 12);
    const q = batch.map((n) => `repo:${n}`).join(' ');
    queries++;
    process.stderr.write(`[refresh] ${batch.length} repos\n`);
    try {
      for (const item of await search(q, 100)) {
        if (!seen.has(item.full_name)) seen.set(item.full_name, { item, categories: [] });
      }
    } catch (err) {
      console.error(`  failed: ${err.message}`);
    }
    await sleep(TOKEN ? 2100 : 6100);
  }

  if (!FROM_CACHE) {
    fs.mkdirSync(path.dirname(CACHE), { recursive: true });
    fs.writeFileSync(CACHE, JSON.stringify([...seen.entries()]));
  }

  // 1. Refresh fetched fields on curated repos.
  const date = today();
  let refreshed = 0;
  const historyLines = [];
  for (const repo of db.repos) {
    const hit = seen.get(repo.full_name);
    if (!hit) continue;
    const fresh = normalizeRepo(hit.item);
    for (const f of FETCHED_FIELDS) repo[f] = fresh[f];
    repo.url = fresh.url;
    repo.last_checked = date;
    refreshed++;
    historyLines.push(`${date},${repo.full_name},${repo.stars}`);
  }

  // 2. Collect new candidates (not curated, not rejected).
  const candidates = [];
  for (const [name, { item, categories: cats }] of seen) {
    if (existing.has(name) || rejected.has(name) || cats.length === 0) continue;
    if (item.archived) continue;
    const prev = previousCandidates.get(name);
    candidates.push({
      ...normalizeRepo(item),
      suggested_category: cats[0],
      also_matched: cats.slice(1),
      first_seen: prev?.first_seen || date,
    });
  }
  candidates.sort((a, b) => b.stars - a.stars);
  // Cap per suggested category so founder-specific categories are not starved
  // by the giant general-purpose repos.
  const perCat = new Map();
  const kept = [];
  let overflow = 0;
  for (const c of candidates) {
    const n = perCat.get(c.suggested_category) || 0;
    if (n < MAX_PER_CAT) { kept.push(c); perCat.set(c.suggested_category, n + 1); } else overflow++;
  }

  db.updated = date;
  db.repos.sort((a, b) => b.stars - a.stars);
  writeYaml(FILES.repos, db);
  writeYaml(FILES.candidates, {
    generated: date,
    note: 'Curate each entry: move it to repos.yaml with a why_for_founders line and a category, or to rejected.yaml with a reason. validate.mjs --strict fails while this list is non-empty.',
    overflow,
    candidates: kept,
  });
  if (historyLines.length) {
    if (!fs.existsSync(FILES.history)) fs.writeFileSync(FILES.history, 'date,full_name,stars\n');
    fs.appendFileSync(FILES.history, historyLines.join('\n') + '\n');
  }

  console.log(`queries: ${queries}  unique repos seen: ${seen.size}  curated refreshed: ${refreshed}/${db.repos.length}  new candidates: ${kept.length}${overflow ? ` (+${overflow} overflow)` : ''}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
