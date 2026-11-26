import { page } from '../layout.mjs';

export function buildSearch(model) {
  const main = `<div class="page-wrap">
  <div class="page-hdr">
    <p class="page-eyebrow">Search</p>
    <h1>Search</h1>
    <p class="page-desc">Find open-source tools by name, category, description or tags.</p>
  </div>
  <div class="search-page-box">
    <input type="search" id="page-search" class="search-page-input" placeholder="Type to search repos&hellip;" autocomplete="off" aria-label="Search repos" data-url="../search-index.json">
    <noscript><p>Search requires JavaScript. <a href="../repos/">Browse all repos</a> instead.</p></noscript>
    <div id="page-search-results"></div>
  </div>
</div>`;

  return page({
    title: 'Search – Startup Growth Repos',
    description: 'Full-text search across all curated repos by name, description, why-for-founders line, topics and tags.',
    depth: 1,
    active: '',
    main,
  });
}
