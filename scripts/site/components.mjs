import { esc, shortStars, relTime, rel } from './util.mjs';

const BADGE_CLASS = {
  Fresh: 'badge-fresh',
  Active: 'badge-active',
  Slow: 'badge-slow',
  Stale: 'badge-stale',
  Archived: 'badge-archived',
};

export function repoCard(repo, fromPath, buildDate) {
  const href = rel(fromPath, `repos/${repo.slug}/index.html`);
  const bc = BADGE_CLASS[repo.badge] || 'badge-stale';
  const lang = repo.language ? `<span class="card-lang">${esc(repo.language)}</span>` : '';
  return `<article class="repo-card" data-category="${esc(repo.category)}" data-badge="${esc(repo.badge)}" data-score="${repo.score}" data-stars="${repo.stars}" data-pushed="${esc(String(repo.pushed_at).slice(0, 10))}" data-added="${esc(String(repo.added).slice(0, 10))}" data-name="${esc(repo.full_name)}">
  <a href="${href}" class="card-link">
    <div class="card-top">
      <span class="score-chip" title="Score: ${repo.score}">${repo.score}</span>
      <span class="badge ${bc}">${repo.badge}</span>
      <span class="card-stars">${esc(shortStars(repo.stars))} ★</span>
    </div>
    <strong class="card-name">${esc(repo.full_name.split('/')[1])}</strong>
    <p class="card-mono">${esc(repo.full_name)}</p>
    <p class="card-why">${esc(repo.why_for_founders)}</p>
    <div class="card-meta">
      ${lang}
      <span class="card-pushed">Pushed ${relTime(repo.pushed_at, buildDate)}</span>
    </div>
  </a>
</article>`;
}

export function scoreChip(score) {
  return `<span class="score-chip">${score}</span>`;
}

export function breadcrumb(items) {
  const crumbs = items
    .map((item, i) =>
      i < items.length - 1
        ? `<li><a href="${item.href}">${esc(item.label)}</a></li>`
        : `<li aria-current="page">${esc(item.label)}</li>`
    )
    .join('<li aria-hidden="true"> / </li>');
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><ol>${crumbs}</ol></nav>`;
}

export function tagList(tags, label) {
  if (!tags || !tags.length) return '';
  const items = tags.map((t) => `<li><span class="tag">${esc(t)}</span></li>`).join('');
  return `<ul class="tag-list" aria-label="${esc(label || 'Tags')}">${items}</ul>`;
}
