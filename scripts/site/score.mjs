const dayMs = 86_400_000;
const D = (s) => Date.parse(`${s}T00:00:00Z`);

export function computeRepo(repo, buildDate, historyMap) {
  const days = Math.floor((D(buildDate) - D(String(repo.pushed_at).slice(0, 10))) / dayMs);
  const freshness = repo.archived ? 0 : 35 * Math.pow(0.5, days / 180);
  const popularity = 30 * Math.min(1, Math.log10(repo.stars + 1) / 4.5);
  const gain7d = historyMap.has(repo.full_name)
    ? Math.max(0, repo.stars - historyMap.get(repo.full_name))
    : 0;
  const momentum = 20 * Math.min(1, Math.log10(1 + gain7d) / 3);
  const completeness = ((repo.description || '').length >= 30 ? 5 : 0)
    + ((repo.topics || []).length >= 3 ? 5 : 0)
    + (repo.language ? 5 : 0);
  const score = Math.round(freshness + popularity + momentum + completeness);
  const badge = repo.archived ? 'Archived'
    : days <= 60 ? 'Fresh'
    : days <= 180 ? 'Active'
    : days <= 540 ? 'Slow'
    : 'Stale';
  return {
    score,
    badge,
    gain7d,
    days,
    score_parts: {
      freshness: Math.round(freshness * 100) / 100,
      popularity: Math.round(popularity * 100) / 100,
      momentum: Math.round(momentum * 100) / 100,
      completeness: Math.round(completeness * 100) / 100,
    },
  };
}

export function buildHistoryMap(csvText, buildDate) {
  const cutoff = D(buildDate) - 7 * dayMs;
  const buildTs = D(buildDate);
  const history = new Map();
  const rows = csvText.split('\n').slice(1).filter(Boolean).map((l) => l.split(','));
  rows.sort((a, b) => a[0].localeCompare(b[0]));
  for (const [date, name, stars] of rows) {
    const t = D(date);
    if (t < cutoff || t > buildTs) continue;
    if (!history.has(name)) history.set(name, Number(stars));
  }
  return history;
}

export function countSnapshotDates(csvText) {
  const dates = new Set();
  for (const line of csvText.split('\n').slice(1).filter(Boolean)) {
    dates.add(line.split(',')[0]);
  }
  return dates.size;
}
