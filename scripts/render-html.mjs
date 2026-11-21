// Renders index.html from the database: per-category sortable tables,
// job-oriented search, sticky category index. No build step, no dependencies.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, FILES, loadCategories, loadRepos, daysAgo } from './lib.mjs';

const OUT = path.join(ROOT, 'index.html');
const categories = loadCategories();
const db = loadRepos();
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmt = (n) => n.toLocaleString('en-US');
const short = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n));

// 7-day growth from history
const growth = new Map();
if (fs.existsSync(FILES.history)) {
  const cutoff = daysAgo(7);
  const first = new Map();
  for (const line of fs.readFileSync(FILES.history, 'utf8').split('\n').slice(1)) {
    const [date, name, stars] = line.split(',');
    if (!name || date < cutoff) continue;
    if (!first.has(name)) first.set(name, Number(stars));
  }
  for (const r of db.repos) if (first.has(r.full_name)) growth.set(r.full_name, r.stars - first.get(r.full_name));
}

const byCat = new Map(categories.map((c) => [c.id, []]));
for (const r of db.repos) byCat.get(r.category)?.push(r);
for (const l of byCat.values()) l.sort((a, b) => b.stars - a.stars);
const weekAgo = daysAgo(7);
const sixMonths = daysAgo(180);
const total = db.repos.length;
const totalStars = db.repos.reduce((s, r) => s + r.stars, 0);
const newThisWeek = db.repos.filter((r) => r.added >= weekAgo).length;
const freshCount = db.repos.filter((r) => r.created_at >= sixMonths).length;

const LANG_COLORS = { TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#3572A5', Go: '#00ADD8', Rust: '#dea584', PHP: '#4F5D95', Java: '#b07219', 'C#': '#178600', Ruby: '#701516', 'C++': '#f34b7d', C: '#555555', Shell: '#89e051', Vue: '#41b883', Svelte: '#ff3e00', Kotlin: '#A97BFF', Swift: '#F05138', Dart: '#00B4AB', Elixir: '#6e4a7e', HTML: '#e34c26', CSS: '#563d7c', Jupyter: '#DA5B0B', 'Jupyter Notebook': '#DA5B0B', MDX: '#fcb32c', Scala: '#c22d40', Zig: '#ec915c' };

function row(r) {
  const [owner, name] = r.full_name.split('/');
  const g = growth.get(r.full_name) || 0;
  const isNew = r.added >= weekAgo;
  const fresh = r.created_at >= sixMonths;
  const hay = [r.full_name, r.description, r.why_for_founders, ...(r.tags || []), ...(r.topics || []).slice(0, 12)].join(' ').toLowerCase();
  return `<tr data-stars="${r.stars}" data-push="${r.pushed_at}" data-created="${r.created_at}" data-name="${esc(r.full_name.toLowerCase())}" data-hay="${esc(hay)}">
<td class="c-repo"><a href="${esc(r.url)}" target="_blank" rel="noopener"><span class="owner">${esc(owner)}/</span><span class="name">${esc(name)}</span></a>${isNew ? '<span class="flag flag-new" title="Added this week">new</span>' : ''}${fresh && !isNew ? '<span class="flag" title="Created in the last 6 months">fresh</span>' : ''}<div class="desc">${esc(r.description)}</div><div class="meta">${r.language ? `<span><span class="dot" style="background:${LANG_COLORS[r.language] || '#8a8f98'}"></span>${esc(r.language)}</span>` : ''}<span>pushed ${r.pushed_at}</span></div></td>
<td class="c-why">${esc(r.why_for_founders)}${r.tags?.length ? `<div class="tags">${r.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : ''}</td>
<td class="c-stars"><span class="stars" title="${fmt(r.stars)} stars">${short(r.stars)}</span>${g > 0 ? `<span class="growth" title="+${fmt(g)} in the last 7 days">+${short(g)}</span>` : ''}</td>
<td class="c-lang">${r.language ? `<span class="dot" style="background:${LANG_COLORS[r.language] || '#8a8f98'}"></span>${esc(r.language)}` : '<span class="muted">—</span>'}</td>
<td class="c-push"><time datetime="${r.pushed_at}">${r.pushed_at}</time></td>
</tr>`;
}

function section(c) {
  const list = byCat.get(c.id);
  return `<section class="cat" id="${c.id}" data-cat="${c.id}">
<header class="cat-head">
  <h2>${esc(c.name)}</h2>
  <p>${esc(c.description)}</p>
  <span class="count"><b data-count>${list.length}</b> repos</span>
</header>
${list.length ? `<table>
<thead><tr>
  <th class="c-repo"><button data-sort="name">Repository</button></th>
  <th class="c-why">Why founders care</th>
  <th class="c-stars"><button data-sort="stars" data-dir="desc" aria-sort="descending">Stars</button></th>
  <th class="c-lang">Language</th>
  <th class="c-push"><button data-sort="push">Last push</button></th>
</tr></thead>
<tbody>${list.map(row).join('\n')}</tbody>
</table>` : '<p class="empty">Nothing curated here yet. The weekly loop fills it as candidates pass review.</p>'}
<p class="no-match" hidden>No repos in this category match your search.</p>
</section>`;
}

const chips = ['replace Intercom', 'send a newsletter', 'CRM', 'deploy on a VPS', 'billing', 'feature flags', 'pitch deck', 'hiring', 'SEO', 'AI agents', 'internal tools', 'analytics'];

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Startup Growth Repos</title>
<meta name="description" content="${total} curated, weekly-refreshed GitHub repositories for founders: build, market, sell, fund and run a startup, plus new open source worth watching.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet">
<style>
:root{
  --paper:#f4f6f3; --paper-2:#ffffff; --ink:#1b2230; --ink-2:#4b5563; --ink-3:#7c8494;
  --rule:#dde2dc; --rule-2:#eceeea;
  --navy:#17284a; --navy-2:#223a69; --navy-text:#dfe6f5; --navy-muted:#8fa0c4;
  --amber:#c98b0e; --amber-bg:#fbf1d6; --green:#2f7d4f; --green-bg:#e3f2e8;
  --hl:#fff8e4;
  --display:"Bricolage Grotesque",system-ui,sans-serif; --body:"IBM Plex Sans",system-ui,sans-serif;
  --rail:270px;
}
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]){
  --paper:#13171e; --paper-2:#1a2029; --ink:#e7eaf0; --ink-2:#aeb6c4; --ink-3:#7c8595;
  --rule:#2a313c; --rule-2:#222932; --navy:#0e1424; --navy-2:#182340; --navy-text:#e2e8f5; --navy-muted:#7f90b3;
  --amber:#e6b23b; --amber-bg:#3a2f12; --green:#6fcf97; --green-bg:#17301f; --hl:#2a2612;
}}
:root[data-theme="dark"]{
  --paper:#13171e; --paper-2:#1a2029; --ink:#e7eaf0; --ink-2:#aeb6c4; --ink-3:#7c8595;
  --rule:#2a313c; --rule-2:#222932; --navy:#0e1424; --navy-2:#182340; --navy-text:#e2e8f5; --navy-muted:#7f90b3;
  --amber:#e6b23b; --amber-bg:#3a2f12; --green:#6fcf97; --green-bg:#17301f; --hl:#2a2612;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
@media (prefers-reduced-motion: reduce){ html{scroll-behavior:auto} *{transition:none!important} }
body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--body);font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased}
a{color:inherit}
:focus-visible{outline:2px solid var(--amber);outline-offset:2px}

.layout{display:grid;grid-template-columns:var(--rail) minmax(0,1fr);min-height:100vh}

/* rail */
.rail{background:var(--navy);color:var(--navy-text);position:sticky;top:0;height:100vh;overflow-y:auto;padding:28px 22px 24px;display:flex;flex-direction:column;gap:22px}
.brand{font-family:var(--display);font-weight:700;font-size:22px;line-height:1.1;letter-spacing:-.01em;text-decoration:none}
.brand small{display:block;font-family:var(--body);font-weight:400;font-size:12px;color:var(--navy-muted);margin-top:6px;letter-spacing:0}
.rail nav{display:flex;flex-direction:column;gap:2px}
.rail nav a{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:7px 10px;border-radius:6px;text-decoration:none;color:var(--navy-text);font-size:13.5px}
.rail nav a:hover{background:var(--navy-2)}
.rail nav a.active{background:var(--navy-2);box-shadow:inset 3px 0 0 var(--amber)}
.rail nav a .n{color:var(--navy-muted);font-variant-numeric:tabular-nums;font-size:12px}
.rail nav a[data-empty="true"]{opacity:.45}
.rail-foot{margin-top:auto;font-size:12px;color:var(--navy-muted);line-height:1.6}
.rail-foot a{color:var(--navy-text)}
.theme{background:none;border:1px solid var(--navy-2);color:var(--navy-text);border-radius:6px;padding:5px 9px;font:inherit;font-size:12px;cursor:pointer;margin-top:10px}

/* main */
main{padding:0 0 80px;min-width:0}
.hero{padding:44px 48px 28px;border-bottom:1px solid var(--rule);background:var(--paper-2)}
.hero h1{font-family:var(--display);font-weight:700;font-size:clamp(28px,3.6vw,44px);line-height:1.02;letter-spacing:-.025em;margin:0 0 18px;max-width:18ch}
.search{position:relative;max-width:720px}
.search input{width:100%;font:inherit;font-size:17px;padding:14px 46px 14px 18px;border:1.5px solid var(--rule);border-radius:10px;background:var(--paper);color:var(--ink)}
.search input::placeholder{color:var(--ink-3)}
.search input::-webkit-search-cancel-button,.search input::-webkit-search-decoration{-webkit-appearance:none;appearance:none}
.search input:focus{border-color:var(--navy-2);outline:none;box-shadow:0 0 0 3px color-mix(in srgb,var(--navy-2) 18%,transparent)}
.search .clear{position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:0;font:inherit;color:var(--ink-3);cursor:pointer;padding:6px;border-radius:6px}
.search .clear:hover{color:var(--ink);background:var(--rule-2)}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;max-width:760px}
.chips span{color:var(--ink-3);font-size:13px;align-self:center;margin-right:2px}
.chips button{font:inherit;font-size:13px;padding:5px 11px;border-radius:999px;border:1px solid var(--rule);background:var(--paper);color:var(--ink-2);cursor:pointer}
.chips button:hover,.chips button[aria-pressed="true"]{border-color:var(--navy-2);color:var(--ink);background:var(--hl)}
.facts{display:flex;flex-wrap:wrap;gap:6px 28px;margin-top:22px;color:var(--ink-2);font-size:13.5px}
.facts b{color:var(--ink);font-weight:600;font-variant-numeric:tabular-nums}
.result{display:none;margin-top:16px;font-size:13.5px;color:var(--ink-2)}
.result.show{display:block}
.result b{color:var(--ink);font-weight:600}

.cat{padding:40px 48px 8px;scroll-margin-top:12px}
.cat + .cat{border-top:1px solid var(--rule)}
.cat-head{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 24px;align-items:baseline;margin-bottom:16px}
.cat-head h2{font-family:var(--display);font-weight:700;font-size:26px;letter-spacing:-.02em;line-height:1.1;margin:0}
.cat-head p{grid-column:1;margin:0;color:var(--ink-2);max-width:70ch}
.cat-head .count{grid-column:2;grid-row:1;color:var(--ink-3);font-size:13px;white-space:nowrap}
.cat-head .count b{color:var(--ink);font-weight:600;font-variant-numeric:tabular-nums}

table{width:100%;border-collapse:collapse;table-layout:fixed}
th{text-align:left;font-weight:500;color:var(--ink-3);font-size:12.5px;padding:0 10px 8px;border-bottom:1px solid var(--rule);white-space:nowrap}
th:first-child,td:first-child{padding-left:0}
th button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;display:inline-flex;align-items:center;gap:4px}
th button::after{content:"";width:0;height:0;border:4px solid transparent;opacity:0}
th button[aria-sort="descending"]{color:var(--ink)} th button[aria-sort="descending"]::after{border-top-color:currentColor;border-bottom:0;opacity:1;margin-top:3px}
th button[aria-sort="ascending"]{color:var(--ink)} th button[aria-sort="ascending"]::after{border-bottom-color:currentColor;border-top:0;opacity:1;margin-bottom:3px}
th button:hover{color:var(--ink)}
td{padding:11px 10px;border-bottom:1px solid var(--rule-2);vertical-align:top}
tbody tr:hover td{background:var(--hl)}
tr[hidden]{display:none}
.c-repo{width:30%} .c-why{width:auto} .c-stars{width:88px;text-align:right} .c-lang{width:120px} .c-push{width:104px}
.c-repo a{text-decoration:none;font-weight:600;font-size:14.5px;line-height:1.3}
.c-repo a:hover .name{text-decoration:underline;text-underline-offset:3px}
.c-repo .owner{color:var(--ink-3);font-weight:400}
.c-repo .desc{color:var(--ink-3);font-size:12.5px;margin-top:3px;line-height:1.45;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.flag{display:inline-block;margin-left:7px;vertical-align:2px;font-size:10.5px;font-weight:500;padding:1px 6px;border-radius:999px;background:var(--rule-2);color:var(--ink-2)}
.flag-new{background:var(--green-bg);color:var(--green)}
.c-why{color:var(--ink);line-height:1.5}
.tags{margin-top:5px;display:flex;flex-wrap:wrap;gap:4px}
.tags span{font-size:11px;color:var(--ink-3);background:var(--rule-2);padding:1px 7px;border-radius:4px}
.stars{display:inline-block;font-weight:600;font-variant-numeric:tabular-nums;color:var(--amber);background:var(--amber-bg);padding:1px 7px;border-radius:5px}
.growth{display:block;font-size:11.5px;color:var(--green);font-variant-numeric:tabular-nums;margin-top:3px}
.c-lang{white-space:nowrap;color:var(--ink-2);font-size:13px}
.dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;vertical-align:-0.5px}
.c-push{color:var(--ink-3);font-variant-numeric:tabular-nums;font-size:13px}
.muted{color:var(--ink-3)}
.empty,.no-match{color:var(--ink-3);padding:18px 0;margin:0}

.meta{display:none;color:var(--ink-3);font-size:12px;margin-top:5px;gap:12px}
@media (max-width:1280px){
  .c-lang,.c-push{display:none}
  .meta{display:flex;flex-wrap:wrap}
  .c-repo{width:34%}
}

@media (max-width:980px){
  .layout{grid-template-columns:1fr}
  .rail{position:static;height:auto;padding:18px 16px}
  .rail nav{flex-direction:row;overflow-x:auto;gap:4px;padding-bottom:4px;-webkit-overflow-scrolling:touch}
  .rail nav a{white-space:nowrap;flex:0 0 auto;padding:6px 10px}
  .rail nav a.active{box-shadow:inset 0 -2px 0 var(--amber)}
  .rail-foot{display:none}
  .hero{padding:28px 16px 20px} .cat{padding:28px 16px 4px}
  .cat-head{grid-template-columns:1fr} .cat-head .count{grid-column:1;grid-row:auto}
  table,thead,tbody,tr,td{display:block}
  thead{display:none}
  tr{padding:12px 0;border-bottom:1px solid var(--rule-2)}
  td{border:0;padding:3px 0}
  .c-repo,.c-why,.c-stars,.c-lang,.c-push{width:auto;text-align:left}
  .c-stars{display:inline-block;margin-right:14px;padding-top:6px}
  .c-lang,.c-push{display:none}
  .growth{display:inline;margin-left:6px}
  tbody tr:hover td{background:none}
}
</style>
</head>
<body>
<div class="layout">
<aside class="rail">
  <a class="brand" href="#">Startup Growth Repos<small>${fmt(total)} open-source tools and playbooks for founders, refreshed weekly</small></a>
  <nav aria-label="Categories">
    ${categories.map((c) => `<a href="#${c.id}" data-nav="${c.id}" data-empty="${byCat.get(c.id).length === 0}"><span>${esc(c.name)}</span><span class="n" data-nav-count>${byCat.get(c.id).length}</span></a>`).join('\n    ')}
  </nav>
  <div class="rail-foot">
    Updated ${esc(db.updated)}. Stars come from the GitHub search API; new entries pass a <a href="https://github.com/saimeda32/looprail" target="_blank" rel="noopener">looprail</a> curation loop with an independent critic.<br>
    <a href="data/repos.yaml">Raw data (YAML)</a> · <a href="README.md">Markdown</a>
    <br><button class="theme" id="theme" type="button">Switch to dark</button>
  </div>
</aside>

<main id="top">
  <div class="hero">
    <h1>What do you need to do next?</h1>
    <form class="search" role="search" onsubmit="return false">
      <label for="q" class="sr-only" style="position:absolute;left:-9999px">Search repos</label>
      <input id="q" type="search" placeholder="Search ${fmt(total)} repos by job, tool, name or tag…" autocomplete="off" spellcheck="false">
      <button class="clear" id="clear" type="button" aria-label="Clear search" hidden>✕</button>
    </form>
    <div class="chips" id="chips"><span>Try</span>${chips.map((c) => `<button type="button" data-q="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    <div class="facts">
      <span><b>${fmt(total)}</b> repos</span>
      <span><b>${fmt(Math.round(totalStars / 1e6 * 10) / 10)}M</b> combined stars</span>
      <span><b>${newThisWeek}</b> added this week</span>
      <span><b>${freshCount}</b> created in the last 6 months</span>
      <span>Updated <b>${esc(db.updated)}</b></span>
    </div>
    <p class="result" id="result" aria-live="polite"></p>
  </div>

  ${categories.map(section).join('\n')}
</main>
</div>

<script>
(function(){
  var q = document.getElementById('q'), clear = document.getElementById('clear'), result = document.getElementById('result');
  var sections = Array.prototype.slice.call(document.querySelectorAll('section.cat'));
  var navLinks = {}; Array.prototype.forEach.call(document.querySelectorAll('[data-nav]'), function(a){ navLinks[a.getAttribute('data-nav')] = a; });

  function tokens(s){ return s.toLowerCase().split(/\\s+/).filter(Boolean); }
  function filter(){
    var t = tokens(q.value), shown = 0;
    clear.hidden = !q.value;
    sections.forEach(function(sec){
      var rows = sec.querySelectorAll('tbody tr'), n = 0;
      Array.prototype.forEach.call(rows, function(tr){
        var hay = tr.getAttribute('data-hay');
        var ok = t.every(function(w){ return hay.indexOf(w) !== -1; });
        tr.hidden = !ok; if (ok) n++;
      });
      shown += n;
      var cnt = sec.querySelector('[data-count]'); if (cnt) cnt.textContent = n;
      var nav = navLinks[sec.getAttribute('data-cat')]; if (nav) { nav.querySelector('[data-nav-count]').textContent = n; nav.setAttribute('data-empty', n === 0 && t.length > 0); }
      var nm = sec.querySelector('.no-match'); if (nm) nm.hidden = !(rows.length && n === 0);
      sec.hidden = t.length > 0 && n === 0;
    });
    if (t.length) { result.innerHTML = '<b>' + shown + '</b> repo' + (shown === 1 ? '' : 's') + ' match “' + q.value.replace(/[<>&]/g,'') + '”'; result.classList.add('show'); }
    else { result.classList.remove('show'); }
    Array.prototype.forEach.call(document.querySelectorAll('#chips button'), function(b){ b.setAttribute('aria-pressed', b.getAttribute('data-q').toLowerCase() === q.value.trim().toLowerCase()); });
  }
  q.addEventListener('input', filter);
  clear.addEventListener('click', function(){ q.value = ''; filter(); q.focus(); });
  document.getElementById('chips').addEventListener('click', function(e){
    var b = e.target.closest('button'); if (!b) return;
    q.value = b.getAttribute('aria-pressed') === 'true' ? '' : b.getAttribute('data-q'); filter();
  });
  document.addEventListener('keydown', function(e){ if (e.key === '/' && document.activeElement !== q) { e.preventDefault(); q.focus(); } });
  if (location.hash.indexOf('#q=') === 0) { q.value = decodeURIComponent(location.hash.slice(3)); }
  filter();

  // sorting
  document.addEventListener('click', function(e){
    var btn = e.target.closest('th button[data-sort]'); if (!btn) return;
    var key = btn.getAttribute('data-sort'), table = btn.closest('table'), tbody = table.querySelector('tbody');
    var dir = btn.getAttribute('aria-sort') === 'descending' ? 'asc' : (btn.getAttribute('aria-sort') === 'ascending' ? 'desc' : (key === 'name' ? 'asc' : 'desc'));
    Array.prototype.forEach.call(table.querySelectorAll('th button'), function(b){ b.removeAttribute('aria-sort'); });
    btn.setAttribute('aria-sort', dir === 'asc' ? 'ascending' : 'descending');
    var rows = Array.prototype.slice.call(tbody.querySelectorAll('tr'));
    rows.sort(function(a, b){
      var va = a.getAttribute('data-' + key), vb = b.getAttribute('data-' + key);
      if (key === 'stars') { va = +va; vb = +vb; }
      var c = va < vb ? -1 : va > vb ? 1 : 0; return dir === 'asc' ? c : -c;
    });
    rows.forEach(function(r){ tbody.appendChild(r); });
  });

  // active category in the rail
  if ('IntersectionObserver' in window) {
    var current = null;
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if (en.isIntersecting) { current = en.target.getAttribute('data-cat'); } });
      Object.keys(navLinks).forEach(function(k){ navLinks[k].classList.toggle('active', k === current); });
    }, { rootMargin: '-10% 0px -70% 0px' });
    sections.forEach(function(s){ io.observe(s); });
  }

  // theme toggle (per-viewer convenience)
  var root = document.documentElement, tbtn = document.getElementById('theme');
  function applyTheme(t){ if (t) root.setAttribute('data-theme', t); else root.removeAttribute('data-theme');
    var dark = t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches; tbtn.textContent = dark ? 'Switch to light' : 'Switch to dark'; }
  var saved = null; try { saved = localStorage.getItem('theme'); } catch (e) {}
  applyTheme(saved);
  tbtn.addEventListener('click', function(){
    var dark = root.getAttribute('data-theme') ? root.getAttribute('data-theme') === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    var next = dark ? 'light' : 'dark'; try { localStorage.setItem('theme', next); } catch (e) {} applyTheme(next);
  });
})();
</script>
</body>
</html>
`;
fs.writeFileSync(OUT, html);
console.log(`index.html rendered: ${total} repos, ${categories.length} categories, ${(html.length / 1024).toFixed(0)} KB`);
