// Renders README.md from the database.
import fs from 'node:fs';
import { FILES, loadCategories, loadRepos, daysAgo } from './lib.mjs';

const categories = loadCategories();
const db = loadRepos();
const fmt = (n) => n.toLocaleString('en-US');
const esc = (s) => String(s || '').replace(/\|/g, '\\|').replace(/\n/g, ' ');

// Star growth over the last 7 days from the history file.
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
for (const list of byCat.values()) list.sort((a, b) => b.stars - a.stars);

const out = [];
out.push('# Startup Growth Repos');
out.push('');
out.push('A curated, weekly-refreshed database of the most-starred GitHub repositories that help founders build, market, sell and run a startup from the ground up, plus notable new open source.');
out.push('');
out.push(`**${fmt(db.repos.length)} repos** across **${categories.length} categories**. Last updated: **${db.updated}**. Source of truth: [\`data/repos.yaml\`](data/repos.yaml).`);
out.push('');
out.push('## Categories');
out.push('');
for (const c of categories) out.push(`- [${c.name}](#${c.id}) (${byCat.get(c.id).length})`);
out.push('');
out.push('## How this repository works');
out.push('');
out.push('| Path | What it is |');
out.push('|---|---|');
out.push('| `data/repos.yaml` | The curated list: every accepted repo with its category, tags and a one-line reason a founder would use it |');
out.push('| `data/rejected.yaml` | Repos that were reviewed and turned down, each with the reason |');
out.push('| `data/categories.yaml` | The founder-job categories and the GitHub searches behind them |');
out.push('| `data/stars-history.csv` | Weekly star snapshots, used for the trending figures |');
out.push('| `scripts/` | Fetch, validate and render scripts, plus the static site generator in `scripts/site/` |');
out.push('| `CURATION.md` | The rules a repo must meet to be accepted |');
out.push('| `SITE_SPEC.md` | The specification the website was built against |');
out.push('');
out.push('This README and the website are generated from the data files, so edit the data, not the output.');
out.push('');
out.push('### Run it locally');
out.push('');
out.push('Requires Node.js 22 or newer.');
out.push('');
out.push('```bash');
out.push('npm install');
out.push('npm run build:site   # writes the website to site/');
out.push('npm run test:site    # acceptance tests for the generated site');
out.push('npm run validate     # checks the data files');
out.push('npm run render       # regenerates this README');
out.push('```');
out.push('');
out.push('Serve the built site with any static file server, for example `python3 -m http.server 4173`, then open `http://localhost:4173/site/`.');
out.push('');
out.push('### Weekly update');
out.push('');
out.push('`scripts/weekly.sh` refreshes star counts, runs the curation loop on new candidates, validates the result and commits it. `npm run fetch` reads a GitHub token from the `GH_TOKEN` or `GITHUB_TOKEN` environment variable; no token is stored in this repository.');
out.push('');
out.push('All listed repositories belong to their respective authors. This project links to them and does not host their code.');
out.push('');

const recent = db.repos.filter((r) => r.added >= daysAgo(7)).sort((a, b) => b.stars - a.stars);
if (recent.length) {
  out.push('## Added this week');
  out.push('');
  for (const r of recent.slice(0, 25)) out.push(`- [${r.full_name}](${r.url}) (${fmt(r.stars)} ★, ${categories.find((c) => c.id === r.category)?.name}) - ${esc(r.why_for_founders)}`);
  out.push('');
}

const movers = [...growth.entries()].filter(([, d]) => d > 0).sort((a, b) => b[1] - a[1]).slice(0, 15);
if (movers.length) {
  out.push('## Fastest growing (7 days)');
  out.push('');
  out.push('| Repo | +Stars | Total |');
  out.push('|---|---:|---:|');
  for (const [name, d] of movers) {
    const r = db.repos.find((x) => x.full_name === name);
    out.push(`| [${name}](${r.url}) | +${fmt(d)} | ${fmt(r.stars)} |`);
  }
  out.push('');
}

const fresh = db.repos.filter((r) => r.created_at >= daysAgo(180)).sort((a, b) => b.stars - a.stars);
if (fresh.length) {
  out.push('## New open source radar (created in the last 6 months)');
  out.push('');
  out.push('| Repo | Stars | Created | Category | Why founders care |');
  out.push('|---|---:|---|---|---|');
  for (const r of fresh.slice(0, 40)) {
    out.push(`| [${r.full_name}](${r.url}) | ${fmt(r.stars)} | ${r.created_at} | ${categories.find((c) => c.id === r.category)?.name} | ${esc(r.why_for_founders)} |`);
  }
  out.push('');
}

for (const c of categories) {
  const list = byCat.get(c.id);
  out.push(`## <a id="${c.id}"></a>${c.name}`);
  out.push('');
  out.push(c.description);
  out.push('');
  if (!list.length) {
    out.push('_No entries yet._');
    out.push('');
    continue;
  }
  out.push('| Repo | Stars | Why founders care | Lang | Last push |');
  out.push('|---|---:|---|---|---|');
  for (const r of list) {
    out.push(`| [${r.full_name}](${r.url}) | ${fmt(r.stars)} | ${esc(r.why_for_founders)} | ${r.language || ''} | ${r.pushed_at} |`);
  }
  out.push('');
}

out.push('---');
out.push('');
out.push('Stars refresh weekly via the GitHub search API; new candidates are curated by a [looprail](https://github.com/saimeda32/looprail) loop (`looprail.yaml`) that adds a one-line "why founders care" and is checked by an independent critic. See [`data/categories.yaml`](data/categories.yaml) for the queries behind each category.');
out.push('');
fs.writeFileSync(FILES.readme, out.join('\n'));
console.log(`README.md rendered: ${db.repos.length} repos, ${recent.length} added this week, ${fresh.length} created in last 6 months, ${movers.length} movers`);
