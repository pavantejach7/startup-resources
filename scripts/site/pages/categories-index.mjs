import { page } from '../layout.mjs';
import { esc, fmtInt } from '../util.mjs';

export function buildCategoriesIndex(model) {
  const { repos, categories } = model;

  // Count repos per category
  const catCounts = {};
  for (const r of repos) catCounts[r.category] = (catCounts[r.category] || 0) + 1;

  // 40 most common tags
  const tagCounts = {};
  for (const r of repos) {
    for (const t of (r.tags || [])) tagCounts[t] = (tagCounts[t] || 0) + 1;
    for (const t of (r.topics || [])) tagCounts[t] = (tagCounts[t] || 0) + 1;
  }
  const topTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 40);

  const catGrid = categories.map((c, i) => {
    const count = catCounts[c.id] || 0;
    return `<a href="${esc(c.id)}/" class="cat-card cat-card-full">
  <span class="cat-idx" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
  <strong>${esc(c.name)}</strong>
  <p class="cat-desc">${esc(c.description)}</p>
  <span class="cat-count">${count} repos</span>
</a>`;
  }).join('\n');

  const tagCloud = topTags.map(([t, n]) =>
    `<li><span class="tag">${esc(t)} <small>(${n})</small></span></li>`
  ).join('\n');

  const main = `<div class="page-wrap">
  <div class="page-hdr">
    <p class="page-eyebrow">Founder jobs</p>
    <h1>Categories</h1>
    <p class="page-desc">Repos organized by founder job – not technology. ${categories.length} categories covering every stage from idea to scale.</p>
  </div>
  <div class="category-grid cat-index-grid stagger">
    ${catGrid}
  </div>
  <section class="home-section tags-section reveal">
    <h2>Common tags (top 40)</h2>
    <ul class="tag-list">
      ${tagCloud}
    </ul>
  </section>
</div>`;

  return page({
    title: 'Categories – Startup Growth Repos',
    description: `${categories.length} founder-job categories covering marketing, product, engineering, legal, fundraising, AI and more.`,
    depth: 1,
    active: 'categories',
    main,
  });
}
