import { page } from '../layout.mjs';
import { repoCard } from '../components.mjs';
import { esc, fmtInt } from '../util.mjs';

export function buildHome(model) {
  const { repos, categories, rejected, topScored, justAdded, fastestGrowing, buildDate } = model;

  const statTiles = `<div class="stat-tiles">
  <div class="stat-tile">
    <span class="stat-num">${fmtInt(repos.length)}</span>
    <span class="stat-label">Curated repos</span>
  </div>
  <div class="stat-tile">
    <span class="stat-num">${categories.length}</span>
    <span class="stat-label">Categories</span>
  </div>
  <div class="stat-tile">
    <span class="stat-num">${fmtInt(rejected.length)}</span>
    <span class="stat-label">Reviewed &amp; rejected</span>
  </div>
</div>`;

  const topScoredSection = `<section class="home-section">
  <h2>Top scored</h2>
  <div class="repo-grid">
    ${topScored.map((r) => repoCard(r, 'index.html', buildDate)).join('\n    ')}
  </div>
  <a href="repos/" class="see-all">See all ${fmtInt(repos.length)} repos &rarr;</a>
</section>`;

  const categoriesSection = `<section class="home-section">
  <h2>Browse by founder job</h2>
  <div class="category-grid">
    ${categories.map((c) => {
    const count = repos.filter((r) => r.category === c.id).length;
    return `<a href="categories/${c.id}/" class="cat-card">
      <strong>${esc(c.name)}</strong>
      <span>${count} repos</span>
    </a>`;
  }).join('\n    ')}
  </div>
</section>`;

  const justAddedSection = `<section class="home-section">
  <h2>Just added</h2>
  <div class="repo-grid">
    ${justAdded.map((r) => repoCard(r, 'index.html', buildDate)).join('\n    ')}
  </div>
</section>`;

  const trendingSection = fastestGrowing.length > 0
    ? `<section class="home-section">
  <h2>Fastest growing this week</h2>
  <ul class="trending-list">
    ${fastestGrowing.map((r) => `<li class="trending-item">
      <a href="repos/${r.slug}/">
        <span class="trending-name">${esc(r.full_name)}</span>
        <span class="trending-gain">+${fmtInt(r.gain7d)} &#9733;</span>
      </a>
    </li>`).join('\n    ')}
  </ul>
</section>`
    : '';

  const main = `<div class="hero">
  <h1>Find the open-source tool for the job at hand</h1>
  <p class="hero-sub">Every repo hand-picked and reviewed by a curator and an independent critic for whether a founder would actually use it.</p>
  <button class="search-trigger hero-search-btn" type="button" aria-label="Open search">
    Search repos&hellip; <kbd aria-label="slash key">/</kbd>
  </button>
</div>
${statTiles}
${topScoredSection}
${categoriesSection}
${justAddedSection}
${trendingSection}`;

  return page({
    title: 'Startup Growth Repos – Find Open-Source Tools for Founders',
    description: `Curator-reviewed open-source repositories for startup founders. ${repos.length} curated repos across ${categories.length} founder-job categories.`,
    depth: 0,
    main,
  });
}
