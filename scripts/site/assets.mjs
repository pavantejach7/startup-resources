import fs from 'node:fs';
import path from 'node:path';

export function writeAssets(siteDir) {
  const assetsDir = path.join(siteDir, 'assets');
  fs.mkdirSync(assetsDir, { recursive: true });
  fs.writeFileSync(path.join(assetsDir, 'styles.css'), CSS, 'utf8');
  fs.writeFileSync(path.join(assetsDir, 'app.js'), APP_JS, 'utf8');
}

const CSS = `/* Startup Growth Repos – design system (theme: Signal) */

:root {
  --bg: #05070D;
  --surface: #0A101B;
  --surface2: #111A2B;
  --text: #E8F1FF;
  --muted: #93A4C0;
  --accent: #22D3EE;
  --accent-hover: #67E8F9;
  --accent-2: #A78BFA;
  --on-accent: #03131A;
  --good: #34D399;
  --warn: #FBBF24;
  --bad: #F87171;
  --rule: #1B2740;
  --glow: rgba(34, 211, 238, 0.35);
  --grid-line: rgba(34, 211, 238, 0.20);
  --font-body: 'Exo 2', system-ui, sans-serif;
  --font-display: 'Orbitron', 'Exo 2', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  --radius: 8px;
  --radius-sm: 4px;
  --max-w: 1200px;
}

@media (prefers-color-scheme: light) {
  :root:not([data-theme=dark]) {
    --bg: #F3F6FC;
    --surface: #FFFFFF;
    --surface2: #E8EEF8;
    --text: #0A1020;
    --muted: #4B5A73;
    --accent: #0B7285;
    --accent-hover: #095565;
    --accent-2: #6D28D9;
    --on-accent: #FFFFFF;
    --good: #047857;
    --warn: #B45309;
    --bad: #DC2626;
    --rule: #D5DEEC;
    --glow: rgba(11, 114, 133, 0.22);
    --grid-line: rgba(11, 114, 133, 0.16);
  }
}

:root[data-theme=light] {
  --bg: #F3F6FC;
  --surface: #FFFFFF;
  --surface2: #E8EEF8;
  --text: #0A1020;
  --muted: #4B5A73;
  --accent: #0B7285;
  --accent-hover: #095565;
  --accent-2: #6D28D9;
  --on-accent: #FFFFFF;
  --good: #047857;
  --warn: #B45309;
  --bad: #DC2626;
  --rule: #D5DEEC;
  --glow: rgba(11, 114, 133, 0.22);
  --grid-line: rgba(11, 114, 133, 0.16);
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
  color: var(--on-accent);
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
  color: var(--on-accent);
  border: 1px solid var(--accent);
}
.btn-primary:hover { background: var(--accent-hover); border-color: var(--accent-hover); color: var(--on-accent); text-decoration: none; }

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
/* ===== Signal theme: futuristic layer ===== */
:root { --orb-opacity: 0.34; --ease-out: cubic-bezier(0.2, 0.7, 0.2, 1); }
@media (prefers-color-scheme: light) { :root:not([data-theme=dark]) { --orb-opacity: 0.16; } }
:root[data-theme=light] { --orb-opacity: 0.16; }

h1, h2, h3 { letter-spacing: 0.015em; text-wrap: balance; }
h2 { font-size: clamp(1.1rem, 2.4vw, 1.45rem); font-weight: 600; }
h3 { font-size: 1rem; }

/* Header */
.site-header {
  background: color-mix(in srgb, var(--bg) 78%, transparent);
  -webkit-backdrop-filter: blur(14px) saturate(140%);
  backdrop-filter: blur(14px) saturate(140%);
}
.site-header::after {
  content: '';
  position: absolute;
  left: 0; right: 0; bottom: -1px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--accent), var(--accent-2), transparent);
  opacity: 0.55;
  pointer-events: none;
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.8rem;
  letter-spacing: 0.09em;
  text-transform: uppercase;
}
.brand-mark { color: var(--accent); filter: drop-shadow(0 0 6px var(--glow)); flex-shrink: 0; }
.nav-links a { letter-spacing: 0.02em; }
.nav-links a[aria-current=page] { color: var(--accent); box-shadow: inset 0 -2px 0 var(--accent); }
.theme-toggle { display: inline-flex; align-items: center; justify-content: center; }
.search-trigger:hover, .theme-toggle:hover { box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 18%, transparent); }

/* Hero */
.hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  max-width: none;
  padding: 6.5rem 1.5rem 4.5rem;
}
.hero-inner { position: relative; max-width: 940px; margin: 0 auto; }
.hero-bg { position: absolute; inset: 0; z-index: -1; pointer-events: none; }
.hero-grid {
  position: absolute;
  left: -40%; right: -40%; bottom: -8%;
  height: 78%;
  overflow: hidden;
  transform: perspective(700px) rotateX(62deg);
  transform-origin: 50% 100%;
  -webkit-mask-image: linear-gradient(to top, #000 8%, transparent 88%);
  mask-image: linear-gradient(to top, #000 8%, transparent 88%);
}
.hero-grid::before {
  content: '';
  position: absolute;
  inset: -56px 0 0 0;
  background-image:
    linear-gradient(var(--grid-line) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid-line) 1px, transparent 1px);
  background-size: 56px 56px;
  animation: grid-drift 6s linear infinite;
}
@keyframes grid-drift { to { transform: translate3d(0, 56px, 0); } }

.hero-orb {
  position: absolute;
  width: 520px; height: 520px;
  border-radius: 50%;
  filter: blur(90px);
  opacity: var(--orb-opacity);
  will-change: transform;
}
.hero-orb-a { background: var(--accent); top: -280px; left: 6%; animation: orb-float 16s ease-in-out infinite alternate; }
.hero-orb-b { background: var(--accent-2); top: -220px; right: 4%; animation: orb-float 21s ease-in-out infinite alternate-reverse; }
@keyframes orb-float { to { transform: translate3d(48px, 56px, 0) scale(1.12); } }

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin: 0 0 1.5rem;
  padding: 0.35rem 0.85rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  border: 1px solid var(--rule);
  border-radius: 999px;
  background: color-mix(in srgb, var(--surface) 70%, transparent);
}
.live-dot {
  position: relative;
  width: 8px; height: 8px;
  border-radius: 50%;
  background: var(--good);
}
.live-dot::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--good);
  animation: ping 2s var(--ease-out) infinite;
}
@keyframes ping { to { transform: scale(3.2); opacity: 0; } }

.hero h1 {
  font-size: clamp(1.8rem, 4.6vw, 3.3rem);
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1.25rem;
}
.grad {
  background: linear-gradient(90deg, var(--accent), var(--accent-2), var(--accent));
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: grad-shift 8s linear infinite;
}
@keyframes grad-shift { to { background-position: -200% 0; } }

.hero-sub { font-size: 1.12rem; max-width: 620px; margin-bottom: 2.25rem; }

.hero-search-btn {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: min(560px, 100%);
  margin: 0 auto;
  padding: 0.95rem 1.1rem;
  font-size: 1rem;
  text-align: left;
  color: var(--muted);
  background: color-mix(in srgb, var(--surface) 82%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 45%, var(--rule));
  border-radius: 12px;
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--accent) 8%, transparent), 0 18px 50px -20px var(--glow);
  transition: border-color 0.2s, box-shadow 0.25s, color 0.2s, transform 0.2s var(--ease-out);
}
.hero-search-btn span { flex: 1; }
.hero-search-icon { color: var(--accent); flex-shrink: 0; }
.hero-search-btn:hover {
  border-color: var(--accent);
  color: var(--text);
  transform: translateY(-1px);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 16%, transparent), 0 22px 60px -18px var(--glow);
}
.hero-search-btn:active { transform: scale(0.99); }

.js .hero-inner > * { animation: rise 0.7s var(--ease-out) both; }
.js .hero-inner > :nth-child(2) { animation-delay: 0.08s; }
.js .hero-inner > :nth-child(3) { animation-delay: 0.16s; }
.js .hero-inner > :nth-child(4) { animation-delay: 0.24s; }
@keyframes rise { from { opacity: 0; transform: translate3d(0, 18px, 0); } }

/* Stat tiles */
.stat-tiles { gap: 1.25rem; padding-bottom: 4rem; }
.stat-tile {
  position: relative;
  min-width: 190px;
  padding: 1.6rem 2rem 1.4rem;
  background: linear-gradient(180deg, color-mix(in srgb, var(--surface2) 70%, transparent), var(--surface));
  border-radius: 4px;
}
.stat-tile::before, .stat-tile::after {
  content: '';
  position: absolute;
  width: 14px; height: 14px;
  border: 2px solid var(--accent);
  pointer-events: none;
}
.stat-tile::before { top: -1px; left: -1px; border-right: 0; border-bottom: 0; }
.stat-tile::after { bottom: -1px; right: -1px; border-left: 0; border-top: 0; }
.stat-num {
  font-size: 2.3rem;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.02em;
  text-shadow: 0 0 22px var(--glow);
}
.stat-label {
  margin-top: 0.7rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

/* Sections */
.home-section { padding: 3rem 1.5rem; border-top: 0; position: relative; }
.home-section::before {
  content: '';
  position: absolute;
  top: 0; left: 1.5rem; right: 1.5rem;
  height: 1px;
  background: linear-gradient(90deg, var(--accent), var(--rule) 18%, var(--rule) 70%, transparent);
  opacity: 0.8;
}
.home-section h2 { display: flex; align-items: center; gap: 0.85rem; margin-bottom: 1.75rem; }
.sec-idx {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: var(--accent);
  padding: 0.2rem 0.5rem;
  border: 1px solid color-mix(in srgb, var(--accent) 45%, transparent);
  border-radius: var(--radius-sm);
}
.see-all { font-family: var(--font-mono); font-size: 0.82rem; letter-spacing: 0.04em; }

/* Cards */
.repo-card, .cat-card, .trending-item a {
  background: linear-gradient(180deg, color-mix(in srgb, var(--surface2) 55%, var(--surface)), var(--surface));
}
.repo-card { position: relative; transition: border-color 0.2s, transform 0.2s var(--ease-out), box-shadow 0.25s; }
.repo-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
  transform: scaleX(0);
  transform-origin: 0 50%;
  transition: transform 0.35s var(--ease-out);
}
.repo-card:hover::before, .repo-card:focus-within::before { transform: scaleX(1); }
.repo-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--accent) 30%, transparent), 0 18px 44px -18px var(--glow);
}
.card-name { font-size: 0.92rem; letter-spacing: 0.02em; }
.card-why { font-size: 0.9rem; }
.score-chip { font-variant-numeric: tabular-nums; box-shadow: 0 0 14px -2px var(--glow); }
.badge { font-family: var(--font-mono); font-size: 0.66rem; letter-spacing: 0.06em; text-transform: uppercase; }

.cat-card { position: relative; overflow: hidden; transition: border-color 0.2s, transform 0.2s var(--ease-out), box-shadow 0.25s; }
.cat-card::before {
  content: '';
  position: absolute;
  left: 0; top: 0; bottom: 0;
  width: 2px;
  background: linear-gradient(180deg, var(--accent), var(--accent-2));
  transform: scaleY(0);
  transform-origin: 50% 0;
  transition: transform 0.3s var(--ease-out);
}
.cat-card:hover::before, .cat-card:focus-visible::before { transform: scaleY(1); }
.cat-card:hover { transform: translateY(-2px); box-shadow: 0 14px 36px -18px var(--glow); }
.cat-card strong { font-family: var(--font-body); font-size: 0.98rem; font-weight: 600; }
.cat-card span { font-family: var(--font-mono); font-size: 0.72rem; letter-spacing: 0.06em; text-transform: uppercase; }

.trending-item a { transition: border-color 0.2s, transform 0.2s var(--ease-out); }
.trending-item a:hover { transform: translateX(4px); }
.trending-rank { font-family: var(--font-mono); font-size: 0.75rem; color: var(--muted); }
.trending-gain { font-family: var(--font-mono); font-variant-numeric: tabular-nums; }

/* Footer */
.site-footer { position: relative; }
.site-footer::before {
  content: '';
  position: absolute;
  top: -1px; left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--accent-2), var(--accent), transparent);
  opacity: 0.45;
}
.footer-col strong { font-family: var(--font-mono); letter-spacing: 0.12em; }

/* Scroll reveal: content is only hidden when the script is running */
.js .reveal { opacity: 0; transform: translate3d(0, 22px, 0); transition: opacity 0.6s ease-out, transform 0.7s var(--ease-out); }
.js .reveal.in { opacity: 1; transform: none; }
.js .stagger > * { opacity: 0; transform: translate3d(0, 14px, 0) scale(0.985); transition: opacity 0.45s ease-out, transform 0.5s var(--ease-out); transition-delay: calc(var(--i, 0) * 45ms); }
.js .stagger.in > * { opacity: 1; transform: none; }
.js .stagger.done > * { transition: border-color 0.2s, transform 0.2s var(--ease-out), box-shadow 0.25s; transition-delay: 0s; }

@media (prefers-reduced-motion: reduce) {
  .js .reveal, .js .stagger > *, .js .hero-inner > * { opacity: 1; transform: none; animation: none; }
  .hero-grid::before, .hero-orb, .live-dot::after, .grad { animation: none; }
}

@media (max-width: 640px) {
  .brand { font-size: 0.68rem; letter-spacing: 0.05em; }
  .hero { padding: 4rem 1rem 3rem; }
  .hero-orb { width: 320px; height: 320px; filter: blur(70px); }
  .hero-sub { font-size: 1rem; }
  .stat-tiles { gap: 0.75rem; padding-bottom: 2.5rem; }
  .stat-tile { min-width: 0; flex: 1 1 100%; padding: 1.2rem 1rem 1.1rem; }
  .stat-num { font-size: 1.9rem; }
  .home-section { padding: 2.25rem 1rem; }
  .home-section::before { left: 1rem; right: 1rem; }
}

/* ===== Signal theme: inner pages ===== */
.page-wrap { padding-top: 3rem; }
.page-hdr { position: relative; margin-bottom: 2.25rem; padding-bottom: 1.75rem; border-bottom: 0; }
.page-hdr::after {
  content: '';
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 1px;
  background: linear-gradient(90deg, var(--accent), var(--rule) 22%, var(--rule) 70%, transparent);
}
.page-hdr h1 { font-size: clamp(1.6rem, 3.6vw, 2.5rem); font-weight: 700; line-height: 1.2; margin-bottom: 0.6rem; }
.page-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0 0.9rem;
  font-family: var(--font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--accent);
}
.page-eyebrow::before { content: ''; width: 18px; height: 1px; background: var(--accent); }
.page-desc { font-size: 1.05rem; max-width: 70ch; }
.page-desc + .page-desc { margin-top: 0.4rem; font-family: var(--font-mono); font-size: 0.78rem; letter-spacing: 0.06em; text-transform: uppercase; }
.page-lead { color: var(--muted); max-width: 72ch; margin-bottom: 1.5rem; }
.js .page-hdr > * { animation: rise 0.6s var(--ease-out) both; }
.js .page-hdr > :nth-child(2) { animation-delay: 0.06s; }
.js .page-hdr > :nth-child(3) { animation-delay: 0.12s; }
.js .page-hdr > :nth-child(4) { animation-delay: 0.18s; }

.breadcrumb { font-family: var(--font-mono); font-size: 0.74rem; letter-spacing: 0.04em; }
.mono-text { color: var(--muted); margin: 0; }

.list-section { margin-top: 3rem; }
.list-section:first-of-type { margin-top: 0; }
.list-section h2, .more-repos h2 { display: flex; align-items: center; gap: 0.85rem; margin-bottom: 1.5rem; }

/* Controls */
.controls-bar {
  position: sticky;
  top: 64px;
  z-index: 20;
  background: color-mix(in srgb, var(--surface) 86%, transparent);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  border-radius: 10px;
}
.controls-bar select, .filter-input, .search-page-input {
  background-color: var(--surface2);
  border: 1px solid var(--rule);
  border-radius: 8px;
  color: var(--text);
  font-family: var(--font-body);
  transition: border-color 0.2s, box-shadow 0.25s;
}
.controls-bar select { padding: 0.55rem 0.8rem; font-size: 0.9rem; min-height: 40px; }
.controls-bar select:hover, .filter-input:hover, .search-page-input:hover { border-color: color-mix(in srgb, var(--accent) 55%, var(--rule)); }
.controls-bar select:focus-visible, .filter-input:focus-visible, .search-page-input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
  box-shadow: 0 0 0 5px color-mix(in srgb, var(--accent) 16%, transparent);
}
#match-count { font-family: var(--font-mono); font-size: 0.74rem; letter-spacing: 0.08em; text-transform: uppercase; }
.pg-btn { font-family: var(--font-mono); font-size: 0.78rem; letter-spacing: 0.05em; padding: 0.55rem 1rem; min-height: 40px; }
.pg-btn:hover { box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 16%, transparent); }
.pg-info { font-family: var(--font-mono); font-size: 0.76rem; letter-spacing: 0.06em; }

/* Repo detail */
.repo-why-lead { font-size: 1.25rem; line-height: 1.55; max-width: 70ch; margin-bottom: 0.75rem; }
.repo-gh-desc { color: var(--muted); max-width: 70ch; margin-bottom: 2rem; }
.score-block {
  position: relative;
  gap: 2rem;
  padding: 1.75rem;
  border-radius: 6px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--surface2) 60%, var(--surface)), var(--surface));
}
.score-block::before, .score-block::after {
  content: '';
  position: absolute;
  width: 16px; height: 16px;
  border: 2px solid var(--accent);
  pointer-events: none;
}
.score-block::before { top: -1px; left: -1px; border-right: 0; border-bottom: 0; }
.score-block::after { bottom: -1px; right: -1px; border-left: 0; border-top: 0; }
.score-total { display: flex; align-items: baseline; gap: 0.5rem; }
.score-main { font-size: 3.6rem; font-variant-numeric: tabular-nums; text-shadow: 0 0 28px var(--glow); }
.score-of { font-family: var(--font-mono); font-size: 0.8rem; color: var(--muted); }
.score-parts { flex: 1; display: grid; grid-template-columns: repeat(4, minmax(110px, 1fr)); gap: 1.25rem; }
.score-part { align-items: stretch; gap: 0.3rem; min-width: 0; }
.score-part-name { font-family: var(--font-mono); font-size: 0.66rem; letter-spacing: 0.12em; }
.score-part-val { font-size: 1.15rem; font-variant-numeric: tabular-nums; }
.score-part-val small { font-family: var(--font-mono); font-size: 0.7rem; font-weight: 400; color: var(--muted); }
.score-bar { display: block; height: 4px; border-radius: 2px; background: var(--surface2); overflow: hidden; }
.score-bar span {
  display: block;
  height: 100%;
  border-radius: 2px;
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
  transform: scaleX(var(--v, 0));
  transform-origin: 0 50%;
  transition: transform 0.9s var(--ease-out) 0.25s;
}
.js .reveal:not(.in) .score-bar span { transform: scaleX(0); }

.repo-meta-grid {
  gap: 1px;
  background: var(--rule);
  border: 1px solid var(--rule);
  border-radius: 6px;
  overflow: hidden;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
}
.meta-item { background: var(--surface); padding: 0.9rem 1.1rem; gap: 0.35rem; }
.meta-label, .meta-heading { font-family: var(--font-mono); font-size: 0.66rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); }
.meta-value { font-size: 0.98rem; font-variant-numeric: tabular-nums; }
.meta-block { margin: 1.5rem 0; }
.meta-heading { display: block; margin-bottom: 0.6rem; font-weight: 500; }
.tag { font-family: var(--font-mono); font-size: 0.72rem; border-radius: 4px; background: color-mix(in srgb, var(--surface2) 70%, transparent); }
.tag small { color: var(--accent); }
.repo-cta { margin: 2.25rem 0 1rem; }
.btn { border-radius: 8px; font-weight: 600; letter-spacing: 0.02em; min-height: 44px; transition: background 0.2s, border-color 0.2s, box-shadow 0.25s, transform 0.2s var(--ease-out); }
.btn-primary { box-shadow: 0 10px 30px -12px var(--glow); }
.btn-primary:hover { transform: translateY(-1px); box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 18%, transparent), 0 14px 36px -12px var(--glow); }
.btn:active { transform: scale(0.98); }
.review-note { display: flex; align-items: center; gap: 0.45rem; font-size: 0.82rem; color: var(--muted); }
.review-note svg { color: var(--good); flex-shrink: 0; }
.more-repos { margin-top: 3.5rem; padding-top: 2.5rem; border-top: 1px solid var(--rule); }

/* Categories */
.cat-index-grid { grid-template-columns: repeat(auto-fill, minmax(270px, 1fr)); }
.cat-card-full { padding: 1.35rem 1.4rem 1.2rem; gap: 0.5rem; }
.cat-card-full strong { font-size: 1.05rem; }
.cat-idx { font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.1em; color: var(--accent); }
.cat-card .cat-idx { color: var(--accent); }
.cat-desc { font-size: 0.9rem; line-height: 1.55; color: var(--muted); margin: 0 0 0.4rem; flex: 1; }
.tags-section { padding-left: 0; padding-right: 0; margin-top: 3.5rem; }
.tags-section::before { left: 0; right: 0; }

/* Trending */
.trending-full .trending-item a { position: relative; overflow: hidden; padding: 0.9rem 1.1rem 1rem; }
.trending-full .trending-item a::after {
  content: '';
  position: absolute;
  left: 0; bottom: 0;
  height: 2px;
  width: var(--w, 0%);
  background: linear-gradient(90deg, var(--good), var(--accent));
  opacity: 0.85;
}
.trending-stars { font-family: var(--font-mono); font-size: 0.74rem; color: var(--muted); white-space: nowrap; }
.trending-rank { min-width: 2.2em; }

/* Rejections */
.rejection-list { gap: 0.6rem; }
.rejection-item {
  padding: 1rem 1.2rem;
  border: 1px solid var(--rule);
  border-left: 2px solid color-mix(in srgb, var(--bad) 70%, transparent);
  border-radius: 6px;
  background: var(--surface);
  transition: border-color 0.2s, transform 0.2s var(--ease-out);
}
.rejection-item:hover { border-color: color-mix(in srgb, var(--bad) 55%, var(--rule)); transform: translateX(3px); }
.rejection-reason { font-size: 0.92rem; }
.rejection-meta { font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.05em; margin: 0; }
.filter-input { padding: 0.85rem 1.1rem; min-height: 48px; }

/* Scoring and about */
.info-section { max-width: 820px; }
.info-section h2 { margin-top: 2.75rem; padding-top: 1.5rem; border-top: 1px solid var(--rule); }
.info-section p, .info-section li { max-width: 70ch; }
.info-section code, .formula-line code {
  font-family: var(--font-mono);
  font-size: 0.84em;
  padding: 0.12em 0.4em;
  border: 1px solid var(--rule);
  border-radius: 4px;
  background: var(--surface2);
  color: var(--accent);
}
.score-scale { display: flex; gap: 3px; margin: 1.25rem 0 1.5rem; }
.score-scale .seg {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
  padding: 0.7rem 0.8rem;
  font-family: var(--font-mono);
  font-size: 0.64rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--muted);
  border-top: 3px solid var(--accent);
  background: var(--surface);
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.score-scale .seg b { font-family: var(--font-display); font-size: 1.3rem; letter-spacing: 0.02em; color: var(--text); }
.score-scale .seg-b { border-top-color: color-mix(in srgb, var(--accent) 60%, var(--accent-2)); }
.score-scale .seg-c { border-top-color: color-mix(in srgb, var(--accent) 25%, var(--accent-2)); }
.score-scale .seg-d { border-top-color: var(--accent-2); }
.table-wrap { overflow-x: auto; border: 1px solid var(--rule); border-radius: 6px; }
.formula-table { margin: 0; }
.formula-table th, .formula-table td { border: 0; border-bottom: 1px solid var(--rule); padding: 0.8rem 1rem; }
.formula-table tr:last-child td { border-bottom: 0; }
.formula-table th { font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.12em; }
.formula-table td:nth-child(2) { font-family: var(--font-display); color: var(--accent); }
.formula-table td code { border: 0; padding: 0; background: none; }
.formula-line { margin: 1.25rem 0; }
.formula-line code { display: inline-block; padding: 0.7rem 1rem; font-size: 0.86rem; }
.badge-legend, .plain-list { display: flex; flex-direction: column; gap: 0.7rem; margin: 1rem 0; }
.badge-legend li { display: flex; align-items: baseline; gap: 0.75rem; }
.badge-legend .badge { min-width: 5.5rem; text-align: center; flex-shrink: 0; }
.plain-list li { position: relative; padding-left: 1.4rem; }
.plain-list li::before { content: ''; position: absolute; left: 0; top: 0.7em; width: 8px; height: 1px; background: var(--accent); }
.pipeline { list-style: none; counter-reset: step; margin: 1.5rem 0; padding: 0; display: flex; flex-direction: column; gap: 0.75rem; }
.pipeline li {
  counter-increment: step;
  position: relative;
  padding: 1rem 1.2rem 1rem 3.6rem;
  border: 1px solid var(--rule);
  border-radius: 6px;
  background: var(--surface);
}
.pipeline li::before {
  content: counter(step, decimal-leading-zero);
  position: absolute;
  left: 1.1rem; top: 1.05rem;
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--accent);
}
.pipeline li::after {
  content: '';
  position: absolute;
  left: 2.9rem; top: 0.9rem; bottom: 0.9rem;
  width: 1px;
  background: var(--rule);
}

/* Search page */
.search-page-box { max-width: 720px; margin-top: 0.5rem; margin-left: 0; }
.search-page-input { padding: 1rem 1.2rem; font-size: 1.05rem; min-height: 54px; border-color: color-mix(in srgb, var(--accent) 40%, var(--rule)); box-shadow: 0 18px 50px -24px var(--glow); }
.search-panel { border-color: color-mix(in srgb, var(--accent) 35%, var(--rule)); border-radius: 12px; box-shadow: 0 30px 80px -20px rgba(0, 0, 0, 0.6), 0 0 0 1px color-mix(in srgb, var(--accent) 10%, transparent); animation: panel-in 0.22s var(--ease-out); }
.search-overlay { background: color-mix(in srgb, var(--bg) 72%, transparent); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); }
@keyframes panel-in { from { opacity: 0; transform: translate3d(0, -10px, 0) scale(0.98); } }
.search-result { transition: background 0.15s, padding-left 0.2s; }
.sr-score { font-variant-numeric: tabular-nums; }

/* Not found */
.notfound-wrap.hero { min-height: 70vh; display: flex; align-items: center; justify-content: center; padding: 4rem 1.5rem; }
.notfound-wrap h1 { font-size: clamp(5rem, 18vw, 10rem); line-height: 1; margin-bottom: 1rem; letter-spacing: 0.04em; }
.nf-actions { display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap; margin: 0; }
.live-dot-bad, .live-dot-bad::after { background: var(--bad); }

@media (prefers-reduced-motion: reduce) {
  .js .page-hdr > *, .search-panel { animation: none; }
  .js .reveal:not(.in) .score-bar span { transform: scaleX(var(--v, 0)); }
}

@media (max-width: 640px) {
  .page-wrap { padding: 2rem 1rem; }
  .controls-bar { position: static; }
  .score-block { padding: 1.25rem; gap: 1.25rem; }
  .score-parts { grid-template-columns: 1fr 1fr; width: 100%; }
  .repo-why-lead { font-size: 1.1rem; }
  .trending-full .trending-item a { flex-wrap: wrap; gap: 0.4rem 0.75rem; }
  .trending-full .trending-name { flex: 1 1 70%; }
  .score-scale .seg { padding: 0.55rem 0.5rem; font-size: 0.56rem; }
  .score-scale .seg b { font-size: 1.05rem; }
  .badge-legend li { flex-direction: column; gap: 0.3rem; }
  .pipeline li { padding-left: 3.2rem; }
}

/* Numerals use the body face: the display face draws 7 too much like a bracket */
.score-chip, .stat-num, .score-main, .score-part-val, .sr-score, .formula-table td:nth-child(2), .score-scale .seg b { font-family: var(--font-body); font-weight: 700; font-variant-numeric: tabular-nums; }
.stat-num { font-size: 2.6rem; }
.score-main { font-size: 4rem; }

/* Phone header: navigation gets its own scrollable row so every link stays reachable */
@media (max-width: 640px) {
  .header-inner { flex-wrap: wrap; height: auto; padding-top: 0.6rem; row-gap: 0.25rem; }
  .nav-links { order: 3; flex: 1 0 100%; margin: 0 -0.4rem; padding-bottom: 0.45rem; }
  .nav-links a { padding: 0.45rem 0.6rem; font-size: 0.85rem; }
}

@media (max-width: 640px) {
  .brand { flex: 1 1 0; min-width: 0; font-size: 0.62rem; letter-spacing: 0.03em; }
  .brand span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .site-header .search-trigger { margin-left: 0; }
}

/* Identifier headings (for example gain7d) read as code, not display type */
.h-mono{font-family:var(--font-mono);letter-spacing:0;text-transform:none}

/* Header controls: quiet mono navigation with a lit marker on the current page,
   and search + theme joined as one control */
.header-inner { height: 64px; gap: 2rem; }
.nav-links { align-self: stretch; align-items: stretch; gap: 0.25rem; }
.nav-links a {
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 0 0.8rem;
  border-radius: 0;
  background: none;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
  transition: color 0.18s ease;
}
.nav-links a::after {
  content: '';
  position: absolute;
  left: 0.8rem; right: 0.8rem; bottom: 0;
  height: 2px;
  border-radius: 2px 2px 0 0;
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
  box-shadow: 0 0 10px var(--glow);
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 0.22s ease;
}
.nav-links a:hover,
.nav-links a[aria-current=page] { background: none; box-shadow: none; color: var(--text); }
.nav-links a[aria-current=page] { color: var(--accent); }
.nav-links a:hover::after { transform: scaleX(0.4); }
.nav-links a[aria-current=page]::after { transform: scaleX(1); }
.nav-links a:focus-visible { outline: 2px solid var(--accent); outline-offset: -4px; }

.header-tools {
  margin-left: auto;
  display: inline-flex;
  align-items: stretch;
  height: 36px;
  flex-shrink: 0;
  border: 1px solid var(--rule);
  border-radius: var(--radius);
  background: color-mix(in srgb, var(--surface) 70%, transparent);
  transition: border-color 0.18s ease, box-shadow 0.18s ease;
}
.header-tools:hover, .header-tools:focus-within {
  border-color: color-mix(in srgb, var(--accent) 55%, var(--rule));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 12%, transparent);
}
.header-tools .search-trigger,
.header-tools .theme-toggle {
  margin: 0;
  height: auto;
  border: 0;
  border-radius: 0;
  background: none;
  box-shadow: none;
  color: var(--muted);
  transition: color 0.18s ease, background 0.18s ease;
}
.header-tools .search-trigger {
  gap: 0.5rem;
  padding: 0 0.7rem 0 0.8rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  border-radius: var(--radius) 0 0 var(--radius);
}
.header-tools .search-trigger svg { color: var(--accent); flex-shrink: 0; }
.header-tools .search-trigger kbd {
  margin-left: 0.5rem;
  padding: 0.05em 0.45em;
  font-size: 0.7rem;
  letter-spacing: 0;
  background: none;
  color: var(--accent);
  border-color: color-mix(in srgb, var(--accent) 40%, var(--rule));
}
.header-tools .theme-toggle {
  width: 38px;
  border-left: 1px solid var(--rule);
  border-radius: 0 var(--radius) var(--radius) 0;
}
.header-tools .search-trigger:hover,
.header-tools .theme-toggle:hover {
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 9%, transparent);
  box-shadow: none;
}
.header-tools button:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
@media (max-width: 900px) {
  .header-inner { gap: 1rem; }
  .nav-links a { padding: 0 0.55rem; letter-spacing: 0.08em; }
  .nav-links a::after { left: 0.55rem; right: 0.55rem; }
}
@media (max-width: 640px) {
  .header-inner { height: auto; gap: 0.75rem; }
  .nav-links { align-self: auto; margin: 0 -0.55rem; padding-bottom: 0; }
  .nav-links a { padding: 0.7rem 0.55rem; font-size: 0.68rem; }
  .header-tools { height: 34px; }
  .header-tools .search-trigger { padding: 0 0.65rem; }
  .header-tools .search-trigger kbd { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .nav-links a::after { transition: none; }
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

// Motion: scroll reveal, staggered grids and stat count-up.
(function () {
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = document.querySelectorAll('.reveal, .stagger');
  var nums = document.querySelectorAll('.stat-num[data-count]');

  var grids = document.querySelectorAll('.stagger');
  for (var g = 0; g < grids.length; g++) {
    var kids = grids[g].children;
    for (var k = 0; k < kids.length; k++) kids[k].style.setProperty('--i', Math.min(k, 11));
  }

  function show(el) {
    el.classList.add('in');
    if (el.classList.contains('stagger')) setTimeout(function () { el.classList.add('done'); }, 1200);
  }

  function countUp(el) {
    var end = parseInt(el.getAttribute('data-count'), 10);
    if (!end || reduce) return;
    var start = null;
    var dur = 1300;
    function frame(t) {
      if (start === null) start = t;
      var p = Math.min(1, (t - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * eased).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = end.toLocaleString('en-US');
    }
    requestAnimationFrame(frame);
  }

  if (!('IntersectionObserver' in window) || reduce) {
    for (var i = 0; i < targets.length; i++) show(targets[i]);
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    for (var j = 0; j < entries.length; j++) {
      if (!entries[j].isIntersecting) continue;
      var el = entries[j].target;
      io.unobserve(el);
      if (el.hasAttribute('data-count')) countUp(el); else show(el);
    }
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0 });

  for (var a = 0; a < targets.length; a++) io.observe(targets[a]);
  for (var b = 0; b < nums.length; b++) io.observe(nums[b]);
})();
`;
