import fs from 'node:fs';
import path from 'node:path';

export function writeAssets(siteDir) {
  const assetsDir = path.join(siteDir, 'assets');
  fs.mkdirSync(assetsDir, { recursive: true });
  fs.writeFileSync(path.join(assetsDir, 'styles.css'), CSS, 'utf8');
  fs.writeFileSync(path.join(assetsDir, 'app.js'), APP_JS, 'utf8');
}

const CSS = `/* Startup Growth Repos – design system */

:root {
  --bg: #0E1116;
  --surface: #161B22;
  --surface2: #1C2230;
  --text: #E6EAF2;
  --muted: #9BA6B8;
  --accent: #6E56CF;
  --accent-hover: #5A44B0;
  --accent-2: #2DD4BF;
  --good: #34D399;
  --warn: #FBBF24;
  --bad: #F87171;
  --rule: #232A33;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-display: 'Space Grotesk', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  --radius: 8px;
  --radius-sm: 4px;
  --max-w: 1200px;
}

@media (prefers-color-scheme: light) {
  :root:not([data-theme=dark]) {
    --bg: #FBFCFE;
    --surface: #FFFFFF;
    --surface2: #F0F3F8;
    --text: #141A24;
    --muted: #5A6678;
    --accent: #5241AD;
    --accent-hover: #3D2FA0;
    --accent-2: #0D9488;
    --good: #059669;
    --warn: #D97706;
    --bad: #DC2626;
    --rule: #E4E8EF;
  }
}

:root[data-theme=light] {
  --bg: #FBFCFE;
  --surface: #FFFFFF;
  --surface2: #F0F3F8;
  --text: #141A24;
  --muted: #5A6678;
  --accent: #5241AD;
  --accent-hover: #3D2FA0;
  --accent-2: #0D9488;
  --good: #059669;
  --warn: #D97706;
  --bad: #DC2626;
  --rule: #E4E8EF;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}

*, *::before, *::after { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
  border-radius: var(--radius-sm);
}

a { color: var(--accent); text-decoration: none; }
a:hover { color: var(--accent-hover); text-decoration: underline; }

h1, h2, h3, h4 {
  font-family: var(--font-display);
  line-height: 1.3;
  margin: 0 0 0.5em;
}

h1 { font-size: clamp(1.8rem, 4vw, 2.8rem); }
h2 { font-size: clamp(1.3rem, 3vw, 1.8rem); }
h3 { font-size: 1.1rem; }

p { margin: 0 0 1em; }

ul { list-style: none; padding: 0; margin: 0; }

kbd {
  display: inline-block;
  padding: 0.1em 0.4em;
  font-family: var(--font-mono);
  font-size: 0.75em;
  border: 1px solid var(--rule);
  border-radius: var(--radius-sm);
  background: var(--surface2);
  color: var(--muted);
}

/* Layout */
.header-inner,
.footer-inner,
.page-container {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 0 1.5rem;
}

/* Header */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--bg);
  border-bottom: 1px solid var(--rule);
  backdrop-filter: blur(8px);
}

.header-inner {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  height: 56px;
}

.brand {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1rem;
  color: var(--text);
  white-space: nowrap;
  flex-shrink: 0;
}
.brand:hover { color: var(--accent); text-decoration: none; }

.nav-links {
  display: flex;
  gap: 0.25rem;
  flex: 1;
  overflow-x: auto;
  scrollbar-width: none;
}
.nav-links::-webkit-scrollbar { display: none; }

.nav-links a {
  color: var(--muted);
  font-size: 0.875rem;
  font-weight: 500;
  padding: 0.3rem 0.6rem;
  border-radius: var(--radius-sm);
  white-space: nowrap;
  transition: color 0.15s, background 0.15s;
}
.nav-links a:hover,
.nav-links a[aria-current=page] {
  color: var(--text);
  background: var(--surface2);
  text-decoration: none;
}

.search-trigger {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.75rem;
  background: var(--surface2);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  color: var(--muted);
  font-family: var(--font-body);
  font-size: 0.8rem;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.15s, color 0.15s;
  flex-shrink: 0;
}
.search-trigger:hover { border-color: var(--accent); color: var(--text); }

/* Search overlay */
[hidden] { display: none !important; }
h1, h2, h3, p, a, code, li, dd { overflow-wrap: anywhere; }
.search-overlay {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 10vh;
}

.search-panel {
  width: min(640px, 92vw);
  background: var(--surface);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0,0,0,0.5);
}

.search-input-row {
  display: flex;
  align-items: center;
  border-bottom: 1px solid var(--rule);
  padding: 0.5rem 0.75rem;
  gap: 0.5rem;
}

.search-input {
  flex: 1;
  background: none;
  border: none;
  color: var(--text);
  font-family: var(--font-body);
  font-size: 1rem;
  padding: 0.4rem;
  outline: none;
}
.search-input::placeholder { color: var(--muted); }

.search-close {
  background: none;
  border: 1px solid var(--rule);
  border-radius: var(--radius-sm);
  color: var(--muted);
  font-size: 0.8rem;
  padding: 0.2rem 0.5rem;
  cursor: pointer;
}
.search-close:hover { color: var(--text); }

.search-results {
  max-height: 60vh;
  overflow-y: auto;
}

.search-result {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--rule);
  color: var(--text);
  transition: background 0.1s;
}
.search-result:last-child { border-bottom: none; }
.search-result:hover { background: var(--surface2); text-decoration: none; }

.sr-name {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--accent);
}

.sr-why {
  font-size: 0.8rem;
  color: var(--muted);
  grid-column: 1 / -1;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.sr-score {
  font-family: var(--font-display);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--accent-2);
  white-space: nowrap;
}

.search-empty {
  padding: 1.5rem;
  text-align: center;
  color: var(--muted);
  font-size: 0.9rem;
}

.noscript-msg {
  padding: 1rem;
  color: var(--muted);
  font-size: 0.9rem;
}

/* Main content */
main { min-height: 60vh; }

/* Page hero */
.hero {
  padding: 5rem 1.5rem 4rem;
  text-align: center;
  max-width: var(--max-w);
  margin: 0 auto;
}

.hero h1 {
  font-size: clamp(2rem, 5vw, 3.5rem);
  margin-bottom: 1rem;
  line-height: 1.15;
}

.hero-sub {
  font-size: 1.1rem;
  color: var(--muted);
  max-width: 600px;
  margin: 0 auto 2rem;
}

.hero-search-btn {
  font-size: 1rem;
  padding: 0.65rem 1.5rem;
  background: var(--surface2);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  color: var(--muted);
  cursor: pointer;
  font-family: var(--font-body);
  transition: border-color 0.15s, color 0.15s;
}
.hero-search-btn:hover { border-color: var(--accent); color: var(--text); }

/* Stat tiles */
.stat-tiles {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  padding: 0 1.5rem 3rem;
  max-width: var(--max-w);
  margin: 0 auto;
}

.stat-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.5rem 2rem;
  background: var(--surface);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  min-width: 140px;
}

.stat-num {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 700;
  color: var(--accent);
  line-height: 1;
}

.stat-label {
  font-size: 0.8rem;
  color: var(--muted);
  margin-top: 0.4rem;
  text-align: center;
}

/* Home sections */
.home-section {
  padding: 2rem 1.5rem;
  max-width: var(--max-w);
  margin: 0 auto;
  border-top: 1px solid var(--rule);
}

.home-section h2 { margin-bottom: 1.5rem; }

.see-all {
  display: inline-block;
  margin-top: 1.5rem;
  color: var(--accent);
  font-size: 0.9rem;
}

/* Category grid */
.category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1rem;
}

.cat-card {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  padding: 1rem 1.25rem;
  background: var(--surface);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  color: var(--text);
  transition: border-color 0.15s, background 0.15s;
}
.cat-card:hover { border-color: var(--accent); background: var(--surface2); text-decoration: none; }
.cat-card strong { font-family: var(--font-display); font-size: 0.9rem; }
.cat-card span { font-size: 0.8rem; color: var(--muted); }

/* Repo grid */
.repo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
}

/* Repo card */
.repo-card {
  background: var(--surface);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  overflow: hidden;
  transition: border-color 0.15s, transform 0.15s;
}
.repo-card:hover { border-color: var(--accent); transform: translateY(-2px); }

.card-link {
  display: block;
  padding: 1rem 1.25rem;
  color: var(--text);
  text-decoration: none;
  height: 100%;
}

.card-top {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.6rem;
}

.score-chip {
  font-family: var(--font-display);
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.15em 0.5em;
  background: var(--accent);
  color: #fff;
  border-radius: var(--radius-sm);
  line-height: 1.4;
}

.badge {
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.15em 0.45em;
  border-radius: var(--radius-sm);
  line-height: 1.4;
}
.badge-fresh { background: rgba(52,211,153,0.15); color: var(--good); }
.badge-active { background: rgba(45,212,191,0.15); color: var(--accent-2); }
.badge-slow { background: rgba(251,191,36,0.15); color: var(--warn); }
.badge-stale, .badge-archived { background: rgba(155,166,184,0.15); color: var(--muted); }

.card-stars {
  margin-left: auto;
  font-size: 0.8rem;
  color: var(--muted);
}

.card-name {
  display: block;
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.2rem;
}

.card-mono {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--muted);
  margin: 0 0 0.5rem;
}

.card-why {
  font-size: 0.85rem;
  color: var(--muted);
  margin: 0 0 0.75rem;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-meta {
  display: flex;
  gap: 0.75rem;
  font-size: 0.75rem;
  color: var(--muted);
  flex-wrap: wrap;
}

.card-lang { color: var(--accent-2); }

/* Page layout wrapper */
.page-wrap {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

/* Page header */
.page-hdr {
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--rule);
}

.page-hdr h1 { margin-bottom: 0.4rem; }

.page-desc {
  color: var(--muted);
  font-size: 1rem;
  margin: 0;
}

/* Breadcrumb */
.breadcrumb {
  margin-bottom: 1.5rem;
  font-size: 0.85rem;
}

.breadcrumb ol {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.breadcrumb li { color: var(--muted); }
.breadcrumb a { color: var(--accent); }

/* Score breakdown */
.score-block {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  flex-wrap: wrap;
  padding: 1.5rem;
  background: var(--surface);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  margin-bottom: 1.5rem;
}

.score-main {
  font-family: var(--font-display);
  font-size: 3rem;
  font-weight: 700;
  color: var(--accent);
  line-height: 1;
}

.score-parts {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.score-part {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 70px;
}

.score-part-val {
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 600;
}

.score-part-name {
  font-size: 0.7rem;
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Tags */
.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.tag {
  font-size: 0.75rem;
  padding: 0.2em 0.6em;
  background: var(--surface2);
  border: 1px solid var(--rule);
  border-radius: 999px;
  color: var(--muted);
}

/* Controls bar */
.controls-bar {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  align-items: center;
  margin-bottom: 1.5rem;
  padding: 1rem 1.25rem;
  background: var(--surface);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
}

.controls-bar select {
  background: var(--surface2);
  border: 1px solid var(--rule);
  border-radius: var(--radius-sm);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 0.85rem;
  padding: 0.4rem 0.7rem;
  cursor: pointer;
}

.controls-bar select:focus-visible {
  outline: 2px solid var(--accent);
}

#match-count {
  margin-left: auto;
  font-size: 0.85rem;
  color: var(--muted);
}

/* Trending list */
.trending-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
  margin: 0;
}

.trending-item a {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1rem;
  background: var(--surface);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  color: var(--text);
  transition: border-color 0.15s;
}
.trending-item a:hover { border-color: var(--accent); text-decoration: none; }

.trending-name {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  flex: 1;
}

.trending-gain {
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--good);
  white-space: nowrap;
}

/* Rejection list */
.rejection-list {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.rejection-item {
  padding: 1rem 0;
  border-bottom: 1px solid var(--rule);
}

.rejection-name {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 500;
  margin-bottom: 0.3rem;
  display: block;
}

.rejection-reason {
  font-size: 0.85rem;
  color: var(--muted);
  margin: 0 0 0.3rem;
}

.rejection-meta {
  font-size: 0.75rem;
  color: var(--muted);
}

/* Filter input */
.filter-input {
  width: 100%;
  padding: 0.65rem 1rem;
  background: var(--surface2);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 0.95rem;
  margin-bottom: 1.5rem;
  display: block;
  box-sizing: border-box;
}
.filter-input::placeholder { color: var(--muted); }
.filter-input:focus-visible { outline: 2px solid var(--accent); }

/* Info section / scoring */
.info-section {
  max-width: 760px;
}

.info-section h2 { margin-top: 2rem; }

.formula-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
  margin: 1rem 0;
}

.formula-table th,
.formula-table td {
  padding: 0.6rem 0.75rem;
  text-align: left;
  border: 1px solid var(--rule);
}

.formula-table th {
  background: var(--surface2);
  font-family: var(--font-display);
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--muted);
}

.formula-table td:first-child { font-weight: 600; }
.formula-table td:nth-child(2) { text-align: right; white-space: nowrap; }
.formula-table td:nth-child(3) { font-family: var(--font-mono); font-size: 0.8rem; }

/* More repos */
.more-repos h2 { margin-bottom: 1rem; }

/* Repo detail meta */
.repo-meta-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 0.75rem;
  margin: 1.5rem 0;
}

.meta-item {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.meta-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--muted);
}

.meta-value {
  font-size: 0.9rem;
  font-weight: 500;
}

.mono-text {
  font-family: var(--font-mono);
  font-size: 0.85rem;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 1.25rem;
  border-radius: var(--radius);
  font-family: var(--font-body);
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
  text-decoration: none;
}

.btn-primary {
  background: var(--accent);
  color: #fff;
  border: 1px solid var(--accent);
}
.btn-primary:hover { background: var(--accent-hover); border-color: var(--accent-hover); color: #fff; text-decoration: none; }

.btn-outline {
  background: transparent;
  color: var(--accent);
  border: 1px solid var(--accent);
}
.btn-outline:hover { background: var(--surface2); color: var(--accent-hover); text-decoration: none; }

/* Footer */
.site-footer {
  margin-top: 4rem;
  border-top: 1px solid var(--rule);
  padding: 3rem 0 2rem;
}

.footer-inner {
  max-width: var(--max-w);
  margin: 0 auto;
  padding: 0 1.5rem;
}

.footer-tagline {
  color: var(--muted);
  font-size: 0.9rem;
  margin-bottom: 2rem;
}

.footer-cols {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.footer-col strong {
  display: block;
  font-family: var(--font-display);
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--muted);
  margin-bottom: 0.75rem;
}

.footer-col ul {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.footer-col a {
  font-size: 0.85rem;
  color: var(--muted);
}
.footer-col a:hover { color: var(--text); }

.footer-attr {
  font-size: 0.8rem;
  color: var(--muted);
  margin: 0;
}

/* Search page */
.search-page-box {
  max-width: 640px;
  margin: 2rem auto 0;
}

.search-page-input {
  width: 100%;
  display: block;
  box-sizing: border-box;
  padding: 0.75rem 1rem;
  font-family: var(--font-body);
  font-size: 1rem;
  background: var(--surface);
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  color: var(--text);
  margin-bottom: 1rem;
}
.search-page-input::placeholder { color: var(--muted); }
.search-page-input:focus-visible { outline: 2px solid var(--accent); }

#page-search-results .search-result {
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  margin-bottom: 0.5rem;
}

/* Theme toggle */
.theme-toggle {
  background: none;
  border: 1px solid var(--rule);
  border-radius: var(--radius-sm);
  color: var(--muted);
  font-size: 1rem;
  width: 32px;
  height: 32px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: border-color 0.15s, color 0.15s;
}
.theme-toggle:hover { border-color: var(--accent); color: var(--text); }

/* Pagination */
.pagination-bar { margin-top: 2rem; }

.pagination {
  display: flex;
  align-items: center;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.pg-btn {
  background: var(--surface);
  border: 1px solid var(--rule);
  border-radius: var(--radius-sm);
  color: var(--accent);
  font-family: var(--font-body);
  font-size: 0.875rem;
  padding: 0.4rem 0.9rem;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}
.pg-btn:hover { border-color: var(--accent); background: var(--surface2); }

.pg-info {
  font-size: 0.875rem;
  color: var(--muted);
}

/* Not found */
.notfound-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  text-align: center;
  padding: 2rem;
}

.notfound-wrap h1 { font-size: 4rem; margin-bottom: 0.5rem; }

/* Responsive */
@media (max-width: 640px) {
  .header-inner { gap: 0.75rem; }
  .nav-links { gap: 0; }
  .nav-links a { padding: 0.3rem 0.4rem; font-size: 0.8rem; }
  .brand { font-size: 0.9rem; }
  .search-trigger kbd { display: none; }
  .hero { padding: 3rem 1rem 2rem; }
  .stat-tiles { gap: 0.75rem; }
  .stat-tile { min-width: 100px; padding: 1rem; }
  .stat-num { font-size: 1.5rem; }
  .repo-grid { grid-template-columns: 1fr; }
  .category-grid { grid-template-columns: 1fr; }
  .score-block { flex-direction: column; align-items: flex-start; }
  .footer-cols { grid-template-columns: repeat(2, 1fr); }
  .controls-bar { flex-direction: column; align-items: stretch; }
  .controls-bar select { width: 100%; }
  #match-count { margin-left: 0; }
  .formula-table { font-size: 0.8rem; }
  .repo-meta-grid { grid-template-columns: 1fr 1fr; }
}
`;

const APP_JS = `(function () {
  'use strict';

  // Apply saved theme before first paint
  var saved = localStorage.getItem('theme');
  if (saved) document.documentElement.setAttribute('data-theme', saved);

  var overlay = null;
  var searchInput = null;
  var resultsContainer = null;
  var searchIndex = null;
  var searchUrl = 'search-index.json';

  function init() {
    overlay = document.getElementById('search-overlay');
    searchInput = document.getElementById('main-search');
    resultsContainer = document.getElementById('search-results');

    if (searchInput && searchInput.dataset.url) {
      searchUrl = searchInput.dataset.url;
    }

    // Open search on trigger buttons
    var triggers = document.querySelectorAll('.search-trigger, .hero-search-btn');
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', openSearch);
    }

    // Close button
    var closeBtn = document.querySelector('.search-close');
    if (closeBtn) closeBtn.addEventListener('click', closeSearch);

    // Click backdrop to close
    if (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeSearch();
      });
    }

    // Search input handling
    if (searchInput) {
      searchInput.addEventListener('input', onSearchInput);
      searchInput.addEventListener('focus', onSearchFocus);
    }

    // Page-level search (search/index.html)
    var pageSearch = document.getElementById('page-search');
    var pageResults = document.getElementById('page-search-results');
    if (pageSearch && pageResults) {
      var pageUrl = pageSearch.dataset.url || searchUrl;
      pageSearch.addEventListener('input', function () {
        var q = this.value.trim().toLowerCase();
        loadIndex(pageUrl, function (data) {
          renderResults(q ? data.filter(function (item) { return item.hay.includes(q); }) : data.slice(0, 10), pageResults, pageUrl);
        });
      });
      pageSearch.addEventListener('focus', function () {
        if (!this.value) {
          loadIndex(pageUrl, function (data) { renderResults(data.slice(0, 10), pageResults, pageUrl); });
        }
      });
    }

    // Theme toggle
    var themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-theme');
        var isDark = current === 'dark' || (!current && matchMedia('(prefers-color-scheme: dark)').matches);
        var next = isDark ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
      });
    }
  }

  function openSearch() {
    if (!overlay) return;
    overlay.hidden = false;
    if (searchInput) {
      searchInput.focus();
      searchInput.value = '';
    }
    if (resultsContainer) resultsContainer.innerHTML = '';
    loadIndex(searchUrl, function (data) {
      if (resultsContainer && !searchInput.value) {
        renderResults(data.slice(0, 5), resultsContainer, searchUrl);
      }
    });
  }

  function closeSearch() {
    if (overlay) overlay.hidden = true;
  }

  function onSearchInput() {
    var q = this.value.trim().toLowerCase();
    loadIndex(searchUrl, function (data) {
      var results = q ? data.filter(function (item) { return item.hay.includes(q); }) : data.slice(0, 5);
      renderResults(results, resultsContainer, searchUrl);
    });
  }

  function onSearchFocus() {
    if (!this.value) {
      loadIndex(searchUrl, function (data) {
        renderResults(data.slice(0, 5), resultsContainer, searchUrl);
      });
    }
  }

  var loadingUrl = null;
  var loadCallbacks = [];

  function loadIndex(url, cb) {
    if (searchIndex) { cb(searchIndex); return; }
    loadCallbacks.push(cb);
    if (loadingUrl) return;
    loadingUrl = url;
    fetch(url)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        searchIndex = data;
        var cbs = loadCallbacks.splice(0);
        for (var i = 0; i < cbs.length; i++) cbs[i](data);
      })
      .catch(function () {
        loadingUrl = null;
        loadCallbacks = [];
      });
  }

  function h(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function repoBase(url) {
    // url is e.g. '../search-index.json', derive '../repos/' base
    return url.replace('search-index.json', '');
  }

  function renderResults(items, container, idxUrl) {
    if (!container) return;
    var base = repoBase(idxUrl);
    if (!items || !items.length) {
      container.innerHTML = '<p class="search-empty">No results.</p>';
      return;
    }
    var html = '';
    var shown = items.slice(0, 20);
    for (var i = 0; i < shown.length; i++) {
      var item = shown[i];
      var url = base + 'repos/' + item.slug + '/';
      html += '<a href="' + h(url) + '" class="search-result">' +
        '<span class="sr-name">' + h(item.full_name) + '</span>' +
        '<span class="sr-score">' + h(item.score) + '</span>' +
        '<span class="sr-why">' + h(item.why) + '</span>' +
        '</a>';
    }
    container.innerHTML = html;
  }

  // Keyboard shortcuts
  document.addEventListener('keydown', function (e) {
    // Escape and Cmd/Ctrl+K must work while the search box itself has focus.
    if (e.key === 'Escape') {
      closeSearch();
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      openSearch();
      return;
    }
    var tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === '/' && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      openSearch();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { init(); initReposIndex(); });
  } else {
    init();
    initReposIndex();
  }

  function initReposIndex() {
    var list = document.getElementById('repos-list');
    if (!list) return;

    var catSel = document.getElementById('filter-category');
    var badgeSel = document.getElementById('filter-badge');
    var sortSel = document.getElementById('sort-repos');
    var countEl = document.getElementById('match-count');
    var pgEl = document.getElementById('repos-pagination');

    var PAGE_SIZE = 30;
    var currentPage = 1;
    var allCards = Array.from(list.querySelectorAll('.repo-card'));

    function cardVal(card, attr) { return card.getAttribute('data-' + attr) || ''; }

    function sortCards(a, b, key) {
      switch (key) {
        case 'stars':  return Number(cardVal(b, 'stars')) - Number(cardVal(a, 'stars'));
        case 'pushed': return cardVal(b, 'pushed').localeCompare(cardVal(a, 'pushed'));
        case 'added':  return cardVal(b, 'added').localeCompare(cardVal(a, 'added'));
        default:       return Number(cardVal(b, 'score')) - Number(cardVal(a, 'score'));
      }
    }

    function update() {
      var cat   = catSel   ? catSel.value   : '';
      var badge = badgeSel ? badgeSel.value : '';
      var key   = sortSel  ? sortSel.value  : 'score';

      var filtered = allCards.filter(function (c) {
        if (cat   && cardVal(c, 'category') !== cat)   return false;
        if (badge && cardVal(c, 'badge')    !== badge) return false;
        return true;
      });

      filtered.sort(function (a, b) { return sortCards(a, b, key); });

      var total      = filtered.length;
      var totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
      if (currentPage > totalPages) currentPage = 1;

      var start = (currentPage - 1) * PAGE_SIZE;
      var pageSet    = new Set(filtered.slice(start, start + PAGE_SIZE));
      var filteredSet = new Set(filtered);

      // Re-order in DOM, then show/hide
      var frag = document.createDocumentFragment();
      for (var i = 0; i < filtered.length; i++) frag.appendChild(filtered[i]);
      list.appendChild(frag);

      for (var j = 0; j < allCards.length; j++) {
        allCards[j].style.display =
          filteredSet.has(allCards[j]) && pageSet.has(allCards[j]) ? '' : 'none';
      }

      if (countEl) countEl.textContent = total.toLocaleString('en-US') + ' repos';

      if (pgEl) {
        if (totalPages <= 1) {
          pgEl.innerHTML = '';
        } else {
          var html = '<div class="pagination">';
          if (currentPage > 1) html += '<button class="pg-btn" data-page="' + (currentPage - 1) + '">&#8592; Prev</button>';
          html += '<span class="pg-info">Page ' + currentPage + ' of ' + totalPages + '</span>';
          if (currentPage < totalPages) html += '<button class="pg-btn" data-page="' + (currentPage + 1) + '">Next &#8594;</button>';
          html += '</div>';
          pgEl.innerHTML = html;
          var btns = pgEl.querySelectorAll('.pg-btn');
          for (var k = 0; k < btns.length; k++) {
            btns[k].addEventListener('click', function () {
              currentPage = Number(this.getAttribute('data-page'));
              update();
              list.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
          }
        }
      }
    }

    if (catSel)   catSel.addEventListener('change',   function () { currentPage = 1; update(); });
    if (badgeSel) badgeSel.addEventListener('change', function () { currentPage = 1; update(); });
    if (sortSel)  sortSel.addEventListener('change',  function () { currentPage = 1; update(); });

    update();
  }
})();
`;
