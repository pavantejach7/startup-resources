import fs from 'node:fs';
import { FILES, loadCategories, loadRepos, loadRejected } from '../lib.mjs';
import { computeRepo, buildHistoryMap, countSnapshotDates } from './score.mjs';
import { slug as makeSlug } from './util.mjs';

export function loadModel(buildDate) {
  const categories = loadCategories();
  const { repos: rawRepos } = loadRepos();
  const { rejected } = loadRejected();

  const csvPath = FILES.history;
  const csvText = fs.existsSync(csvPath) ? fs.readFileSync(csvPath, 'utf8') : '';
  const historyMap = buildHistoryMap(csvText, buildDate);
  const snapshotDateCount = countSnapshotDates(csvText);

  const D = (s) => Date.parse(`${s}T00:00:00Z`);
  const buildTs = D(buildDate);
  const dayMs = 86_400_000;

  const repos = rawRepos.map((r) => {
    const computed = computeRepo(r, buildDate, historyMap);
    return {
      ...r,
      slug: makeSlug(r.full_name),
      url: `https://github.com/${r.full_name}`,
      ...computed,
    };
  });

  repos.sort((a, b) => b.score - a.score || a.full_name.localeCompare(b.full_name));

  const topScored = repos.slice(0, 6);

  const justAdded = [...repos]
    .sort((a, b) => String(b.added).localeCompare(String(a.added)) || a.full_name.localeCompare(b.full_name))
    .slice(0, 6);

  const fastestGrowing = repos
    .filter((r) => r.gain7d > 0)
    .sort((a, b) => b.gain7d - a.gain7d || a.full_name.localeCompare(b.full_name))
    .slice(0, 10);

  const recentlyCreated = repos
    .filter((r) => (buildTs - D(String(r.created_at).slice(0, 10))) / dayMs <= 180)
    .sort((a, b) => b.score - a.score || a.full_name.localeCompare(b.full_name));

  const newlyAdded = repos
    .filter((r) => (buildTs - D(String(r.added).slice(0, 10))) / dayMs <= 14)
    .sort((a, b) => String(b.added).localeCompare(String(a.added)) || a.full_name.localeCompare(b.full_name));

  return {
    buildDate,
    repos,
    rawRepos,
    categories,
    rejected,
    snapshotDateCount,
    topScored,
    justAdded,
    fastestGrowing,
    recentlyCreated,
    newlyAdded,
    siteUrl: 'https://example.com',
  };
}
