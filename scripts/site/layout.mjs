import { esc } from './util.mjs';

export function page({ title, description, depth, active = '', bodyClass = '', main, extraHead = '' }) {
  const root = '../'.repeat(depth);
  const na = (name) => active === name ? ' aria-current="page"' : '';

  const raw = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Exo+2:wght@400;500;600;700&family=Orbitron:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="${root}assets/styles.css">
<script>document.documentElement.classList.add('js');</script>
${extraHead}</head>
<body${bodyClass ? ` class="${esc(bodyClass)}"` : ''}>
<header class="site-header">
  <div class="header-inner">
    <a href="${root}index.html" class="brand"><svg class="brand-mark" aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2.5 20.2 7.2v9.6L12 21.5 3.8 16.800V7.2z"/><path d="M12 8v8M8.5 10l3.500-2 3.500 2" stroke-linecap="round"/></svg><span>Startup Growth Repos</span></a>
    <nav class="nav-links" aria-label="Main navigation">
      <a href="${root}repos/"${na('repos')}>Repos</a>
      <a href="${root}categories/"${na('categories')}>Categories</a>
      <a href="${root}new/"${na('new')}>New</a>
      <a href="${root}trending/"${na('trending')}>Trending</a>
      <a href="${root}rejected/"${na('rejected')}>Rejected</a>
    </nav>
    <div class="header-tools">
    <button class="search-trigger" aria-label="Open search" type="button">
      <svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.500 4.500"/></svg><span>Search</span> <kbd aria-label="slash key">/</kbd>
    </button>
    <button id="theme-toggle" class="theme-toggle" type="button" aria-label="Toggle color theme"><svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg></button>
    </div>
  </div>
</header>
<div class="search-overlay" id="search-overlay" role="dialog" aria-modal="true" aria-label="Search repos" hidden>
  <div class="search-panel">
    <div class="search-input-row">
      <input type="search" id="main-search" class="search-input" placeholder="Search by name, category, description, tags…" autocomplete="off" aria-label="Search repos" data-url="${root}search-index.json">
      <button class="search-close" aria-label="Close search" type="button">Close</button>
    </div>
    <div id="search-results" class="search-results" aria-live="polite"></div>
    <noscript><p class="noscript-msg">Search requires JavaScript. <a href="${root}repos/">Browse all repos</a>.</p></noscript>
  </div>
</div>
<main id="main-content">
${main}
</main>
<footer class="site-footer">
  <div class="footer-inner">
    <p class="footer-tagline">Curator-reviewed open-source tools picked for startup founders.</p>
    <div class="footer-cols">
      <div class="footer-col">
        <strong>Browse</strong>
        <ul>
          <li><a href="${root}repos/">All repos</a></li>
          <li><a href="${root}categories/">Categories</a></li>
          <li><a href="${root}new/">New</a></li>
          <li><a href="${root}trending/">Trending</a></li>
          <li><a href="${root}rejected/">Rejected</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <strong>Project</strong>
        <ul>
          <li><a href="${root}scoring/">Scoring</a></li>
          <li><a href="${root}about/">About</a></li>
          <li><a href="${root}search/">Search</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <strong>Data</strong>
        <ul>
          <li><a href="${root}api/repos.json">repos.json</a></li>
          <li><a href="${root}api/categories.json">categories.json</a></li>
          <li><a href="${root}api/rejected.json">rejected.json</a></li>
          <li><a href="${root}feed.xml">RSS feed</a></li>
          <li><a href="${root}sitemap.xml">Sitemap</a></li>
        </ul>
      </div>
    </div>
    <p class="footer-attr">All repositories belong to their respective authors. This site links to sources and does not host any code. <a href="${root}about/">Learn more</a>.</p>
  </div>
</footer>
<script src="${root}assets/app.js"></script>
</body>
</html>`;
  return raw;
}
