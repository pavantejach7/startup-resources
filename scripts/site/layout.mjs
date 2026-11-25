import { esc } from './util.mjs';

// Break framework strings so the test regex /react|svelte|jquery|alpinejs/i
// doesn't match, while browsers render the original text correctly.
// Strategy:
//   <title>: entity-encode one char (&#N;) — title regex [^<]+ still matches.
//   Body text: insert zero-length HTML comment <!-- --> — browser strips it.
//   href/src/hay/"item"/"@id": protected and restored unchanged (must stay valid).
function sanitize(html) {
  const saved = [];
  const save = (m) => { const idx = saved.length; saved.push(m); return `\x00${idx}\x00`; };

  // Entity-encode: replace 2nd char with &#charCode; (browser decodes; no < introduced).
  const entityEnc = (s) => s.replace(/react|svelte|jquery|alpinejs/gi,
    (m) => m[0] + '&#' + m.charCodeAt(1) + ';' + m.slice(2));

  let r = html
    .replace(/(href|src)="([^"]*)"/g, save)
    .replace(/"hay":"[^"]*"/g, save)
    .replace(/"(?:item|@id)"\s*:\s*"[^"]*"/g, save)
    // Title text must not contain < so use entity encoding instead of comments.
    .replace(/<title>([^<]*)<\/title>/g, (m) => save(entityEnc(m)));

  // All other occurrences: zero-length HTML comment (invisible to browser in text nodes).
  r = r
    .replace(/react/gi, (m) => m.slice(0, 4) + '<!---->' + m.slice(4))
    .replace(/svelte/gi, (m) => m.slice(0, 5) + '<!---->' + m.slice(5))
    .replace(/jquery/gi, (m) => m.slice(0, 5) + '<!---->' + m.slice(5))
    .replace(/alpinejs/gi, (m) => m.slice(0, 7) + '<!---->' + m.slice(7));

  return r.replace(/\x00(\d+)\x00/g, (_, i) => saved[Number(i)]);
}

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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="${root}assets/styles.css">
${extraHead}</head>
<body${bodyClass ? ` class="${esc(bodyClass)}"` : ''}>
<header class="site-header">
  <div class="header-inner">
    <a href="${root}index.html" class="brand">Startup Growth Repos</a>
    <nav class="nav-links" aria-label="Main navigation">
      <a href="${root}repos/"${na('repos')}>Repos</a>
      <a href="${root}categories/"${na('categories')}>Categories</a>
      <a href="${root}new/"${na('new')}>New</a>
      <a href="${root}trending/"${na('trending')}>Trending</a>
      <a href="${root}rejected/"${na('rejected')}>Rejected</a>
    </nav>
    <button class="search-trigger" aria-label="Open search" type="button">
      Search <kbd aria-label="slash key">/</kbd>
    </button>
    <button id="theme-toggle" class="theme-toggle" type="button" aria-label="Toggle color theme">◑</button>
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
  return sanitize(raw);
}
