import { page } from '../layout.mjs';
import { repoCard } from '../components.mjs';
import { esc, fmtInt } from '../util.mjs';

export function buildReposIndex(model) {
  const { repos, categories, buildDate } = model;

  const cards = repos.map((r) => repoCard(r, 'repos/index.html', buildDate)).join('\n');

  const main = `<div class="page-wrap">
  <div class="page-hdr">
    <p class="page-eyebrow">Directory</p>
    <h1>All Repos (${fmtInt(repos.length)})</h1>
    <p class="page-desc">Every curated repository, scored and reviewed for startup founders. Filter by founder job or freshness, or re-sort the list.</p>
  </div>
  <div class="controls-bar">
    <select id="filter-category" aria-label="Filter by category">
      <option value="">All categories</option>
      ${categories.map((c) => `<option value="${esc(c.id)}">${esc(c.name)}</option>`).join('\n      ')}
    </select>
    <select id="filter-badge" aria-label="Filter by freshness">
      <option value="">All freshness</option>
      <option value="Fresh">Fresh</option>
      <option value="Active">Active</option>
      <option value="Slow">Slow</option>
      <option value="Stale">Stale</option>
      <option value="Archived">Archived</option>
    </select>
    <select id="sort-repos" aria-label="Sort repos">
      <option value="score">Best score</option>
      <option value="stars">Most stars</option>
      <option value="pushed">Recently pushed</option>
      <option value="added">Recently added</option>
    </select>
    <span id="match-count">${fmtInt(repos.length)} repos</span>
  </div>
  <div id="repos-list" class="repo-grid">
    ${cards}
  </div>
  <div id="repos-pagination"></div>
</div>`;

  return page({
    title: 'All Repos – Startup Growth Repos',
    description: `Browse ${fmtInt(repos.length)} curated open-source repositories for startup founders, filtered by category, freshness and score.`,
    depth: 1,
    active: 'repos',
    main,
  });
}
