import path from 'node:path';

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function slug(full_name) {
  return full_name.toLowerCase().replace('/', '--');
}

export function fmtInt(n) {
  return n.toLocaleString('en-US');
}

export function shortStars(n) {
  if (n >= 1000) {
    const v = (n / 1000).toFixed(1);
    return (v.endsWith('.0') ? v.slice(0, -2) : v) + 'k';
  }
  return String(n);
}

export function daysBetween(a, b) {
  const ms = Math.abs(Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`));
  return Math.floor(ms / 86_400_000);
}

export function relTime(dateStr, today) {
  const d = daysBetween(String(dateStr).slice(0, 10), today);
  if (d === 0) return 'today';
  if (d === 1) return 'yesterday';
  if (d < 7) return `${d} days ago`;
  const weeks = Math.round(d / 7);
  if (d < 30) return weeks === 1 ? '1 week ago' : `${weeks} weeks ago`;
  const months = Math.round(d / 30);
  if (d < 365) return months === 1 ? '1 month ago' : `${months} months ago`;
  const years = Math.round(d / 365);
  return years === 1 ? '1 year ago' : `${years} years ago`;
}

export function rel(fromPath, toPath) {
  let target = toPath;
  if (toPath !== 'index.html' && toPath.endsWith('/index.html')) {
    target = toPath.slice(0, -'index.html'.length); // 'repos/foo/index.html' → 'repos/foo/'
  }
  const r = path.posix.relative(path.posix.dirname(fromPath), target);
  if (!r) return './';
  // path.posix.relative strips trailing slashes; restore for directory targets
  if (target.endsWith('/') && !r.endsWith('/')) return r + '/';
  return r;
}

const KEY_ORDER = [
  'built', 'count', 'repos', 'categories', 'rejected',
  'full_name', 'url', 'slug', 'description', 'why_for_founders', 'why',
  'category', 'stars', 'language', 'created_at', 'pushed_at', 'added',
  'topics', 'tags', 'archived', 'badge', 'gain7d', 'score', 'score_parts',
  'freshness', 'popularity', 'momentum', 'completeness',
  'id', 'name', 'hay',
];

export function stableJSON(obj) {
  const str = JSON.stringify(obj, (_key, val) => {
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      const ordered = {};
      for (const k of KEY_ORDER) {
        if (k in val) ordered[k] = val[k];
      }
      for (const k of Object.keys(val)) {
        if (!(k in ordered)) ordered[k] = val[k];
      }
      return ordered;
    }
    return val;
  }, 2);
  return str + '\n';
}
