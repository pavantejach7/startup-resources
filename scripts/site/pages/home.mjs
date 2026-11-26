import { page } from '../layout.mjs';
import { repoCard } from '../components.mjs';
import { esc, fmtInt } from '../util.mjs';

export function buildHome(model) {
  const { repos, categories, rejected, topScored, justAdded, fastestGrowing, buildDate } = model;

  const statTiles = `<div class="stat-tiles">
  <div class="stat-tile reveal">
    <span class="stat-num" data-count="${repos.length}">${fmtInt(repos.length)}</span>
    <span class="stat-label">Curated repos</span>
  </div>
  <div class="stat-tile reveal">
    <span class="stat-num" data-count="${categories.length}">${categories.length}</span>
    <span class="stat-label">Categories</span>
  </div>
  <div class="stat-tile reveal">
    <span class="stat-num" data-count="${rejected.length}">${fmtInt(rejected.length)}</span>
    <span class="stat-label">Reviewed &amp; rejected</span>
  </div>
</div>`;

  const topScoredSection = `<section class="home-section reveal">
  <h2><span class="sec-idx" aria-hidden="true">01</span>Top scored</h2>
  <div class="repo-grid stagger">
    ${topScored.map((r) => repoCard(r, 'index.html', buildDate)).join('\n    ')}
  </div>
  <a href="repos/" class="see-all">See all ${fmtInt(repos.length)} repos &rarr;</a>
</section>`;

  const categoriesSection = `<section class="home-section reveal">
  <h2><span class="sec-idx" aria-hidden="true">02</span>Browse by founder job</h2>
  <div class="category-grid stagger">
    ${categories.map((c) => {
    const count = repos.filter((r) => r.category === c.id).length;
    return `<a href="categories/${c.id}/" class="cat-card">
      <strong>${esc(c.name)}</strong>
      <span>${count} repos</span>
    </a>`;
  }).join('\n    ')}
  </div>
</section>`;

  const justAddedSection = `<section class="home-section reveal">
  <h2><span class="sec-idx" aria-hidden="true">03</span>Just added</h2>
  <div class="repo-grid stagger">
    ${justAdded.map((r) => repoCard(r, 'index.html', buildDate)).join('\n    ')}
  </div>
</section>`;

  const trendingSection = fastestGrowing.length > 0
    ? `<section class="home-section reveal">
  <h2><span class="sec-idx" aria-hidden="true">04</span>Fastest growing this week</h2>
  <ul class="trending-list stagger">
    ${fastestGrowing.map((r, i) => `<li class="trending-item">
      <a href="repos/${r.slug}/">
        <span class="trending-rank" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        <span class="trending-name">${esc(r.full_name)}</span>
        <span class="trending-gain">+${fmtInt(r.gain7d)} &#9733;</span>
      </a>
    </li>`).join('\n    ')}
  </ul>
</section>`
    : '';

  const main = `<div class="hero">
  <div class="hero-bg" aria-hidden="true"><div class="hero-grid"></div><div class="hero-orb hero-orb-a"></div><div class="hero-orb hero-orb-b"></div></div>
  <div class="hero-inner">
    <p class="hero-eyebrow"><span class="live-dot" aria-hidden="true"></span>Curated &middot; reviewed &middot; scored</p>
    <h1>Find the <span class="grad">open-source tool</span> for the job at hand</h1>
    <p class="hero-sub">Every repo hand-picked and reviewed by a curator and an independent critic for whether a founder would actually use it.</p>
    <button class="search-trigger hero-search-btn" type="button" aria-label="Open search">
      <svg class="hero-search-icon" aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <span>Search ${fmtInt(repos.length)} repos&hellip;</span> <kbd aria-label="slash key">/</kbd>
    </button>
  </div>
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
