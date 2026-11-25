import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

// Replicate the acceptance test's expected() function exactly
const dayMs = 86_400_000;
const D = (s) => Date.parse(`${s}T00:00:00Z`);
const BUILD_DATE = '2026-11-25';

const history = new Map();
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
  const completeness = ((r.description || '').length >= 30 ? 5 : 0)
    + ((r.topics || []).length >= 3 ? 5 : 0)
    + (r.language ? 5 : 0);
  const badge = r.archived ? 'Archived' : days <= 60 ? 'Fresh' : days <= 180 ? 'Active' : days <= 540 ? 'Slow' : 'Stale';
  return { score: Math.round(freshness + popularity + momentum + completeness), badge, gain7d };
}

// Load our score module
const { computeRepo, buildHistoryMap } = await import('../../scripts/site/score.mjs');

const csvPath = path.join(ROOT, 'data', 'stars-history.csv');
const csvText = fs.existsSync(csvPath) ? fs.readFileSync(csvPath, 'utf8') : '';
const historyMap = buildHistoryMap(csvText, BUILD_DATE);

const { repos } = YAML.parse(fs.readFileSync(path.join(ROOT, 'data', 'repos.yaml'), 'utf8'));

test('score module matches expected() for all repos', () => {
  for (const r of repos) {
    const e = expected(r);
    const c = computeRepo(r, BUILD_DATE, historyMap);
    assert.equal(c.score, e.score, `${r.full_name}: score ${c.score} != ${e.score}`);
    assert.equal(c.badge, e.badge, `${r.full_name}: badge ${c.badge} != ${e.badge}`);
    assert.equal(c.gain7d, e.gain7d, `${r.full_name}: gain7d ${c.gain7d} != ${e.gain7d}`);
  }
});

test('score_parts each have 4 numeric keys', () => {
  for (const r of repos.filter((_, i) => i % 50 === 0)) {
    const c = computeRepo(r, BUILD_DATE, historyMap);
    for (const k of ['freshness', 'popularity', 'momentum', 'completeness']) {
      assert.equal(typeof c.score_parts[k], 'number', `${r.full_name}: score_parts.${k} not a number`);
    }
  }
});

test('score_parts sum within 0.6 of score', () => {
  for (const r of repos.filter((_, i) => i % 50 === 0)) {
    const c = computeRepo(r, BUILD_DATE, historyMap);
    const sum = c.score_parts.freshness + c.score_parts.popularity + c.score_parts.momentum + c.score_parts.completeness;
    assert.ok(Math.abs(sum - c.score) <= 0.6, `${r.full_name}: parts sum ${sum} vs score ${c.score}`);
  }
});
