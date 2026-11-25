# Site spec: Startup Growth Repos

A static, multi-page directory site generated from this repo's curated
database. The page structure and interaction model follow the "scored,
searchable index" pattern (home with search and stat tiles, filterable
index, category pages, detail pages, new, trending, published scoring).
The content, brand, wording, visual identity and code are our own.

**Our moat, which every page must make visible:** each repo was judged by a
curator and an independent critic for whether a founder would actually use
it, and carries a reviewed "why founders care" line. Categories are founder
jobs, not technology taxonomies. Rejections are public, with reasons.

## Hard rules

- R1. Do not copy any other site's name, logo, copy, CSS, markup or source.
  The string "Awesomelist" (any casing) must not appear in any output file.
- R2. Output is fully static: plain HTML, CSS and vanilla JS. No client
  framework, no server, no database, no network access at build time.
- R3. One build command: `npm run build:site` runs
  `node scripts/build-site.mjs` and writes everything under `site/`. It must
  finish in under 60 seconds and exit 0.
- R4. The build is deterministic. When the env var `SITE_BUILD_DATE`
  (YYYY-MM-DD) is set it is used as "today" for every date calculation; two
  builds with the same data and the same `SITE_BUILD_DATE` produce
  byte-identical output.
- R5. The build only READS `data/*.yaml`, `data/stars-history.csv` and
  `.looprail/ledger.jsonl`. It never modifies anything under `data/`.
- R6. Reuse `scripts/lib.mjs` for loading data. Do not modify the existing
  scripts (`fetch`, `validate`, `triage`, `render`, `render-html`, `lib`,
  `weekly.sh`, `install-weekly.sh`). New code lives in
  `scripts/build-site.mjs` and `scripts/site/**`.
- R7. No new runtime dependencies unless unavoidable. The existing `yaml`
  package is enough; search is a JSON index filtered in the browser.
- R8. Every repo link goes to `https://github.com/<full_name>` with
  `target="_blank" rel="noopener"`. Every internal link resolves to a file
  that exists in `site/`. All internal links are relative, so the site
  works from any base path and from `file://`.
- R9. Every page has a unique `<title>`, a meta description, a single
  `<h1>`, the shared header and footer, and `lang="en"`.
- R10. Works at 375px wide with no horizontal page scroll, has visible
  keyboard focus, and respects `prefers-reduced-motion`.

## Score (published, recomputable)

Every curated repo gets an integer score from 0 to 100, the rounded sum of
four parts. `days` is whole days between `pushed_at` and the build date.

| Part | Max | Formula |
|---|---:|---|
| Freshness | 35 | `35 * 0.5 ^ (days / 180)`; `0` when `archived` |
| Popularity | 30 | `30 * min(1, log10(stars + 1) / 4.5)` |
| Momentum | 20 | `20 * min(1, log10(1 + gain7d) / 3)`; `gain7d` = current stars minus the earliest `stars-history.csv` value for that repo dated within the 7 days before the build date, floored at 0; `0` when there is no such row |
| Completeness | 15 | 5 if description length >= 30, plus 5 if it has >= 3 topics, plus 5 if `language` is set |

`score = Math.round(freshness + popularity + momentum + completeness)`.

Freshness badge from `days`: **Fresh** <= 60, **Active** <= 180,
**Slow** <= 540, **Stale** above that, **Archived** when `archived`.

## Shared pieces

- **Header** (sticky): brand "Startup Growth Repos" linking home, a search
  trigger showing the `/` shortcut, and nav links: Repos, Categories, New,
  Trending, Rejected.
- **Search**: pressing `/` or Cmd/Ctrl+K on any page focuses or opens
  search. Search filters `search-index.json` in the browser across name,
  description, why line, tags and topics, and shows up to 20 results that
  link to repo pages. Before the user types it shows the 5 highest-scored
  repos. With JavaScript disabled the search area says search needs
  JavaScript and links to the full repo index.
- **Repo card**: score chip, repo name, `owner/name` in a mono face, the
  why-founders-care line (clamped to 3 lines), freshness badge, star count
  in compact form (`37k`), language, "Pushed <relative time>". The whole
  card links to the repo's page.
- **Footer**: one-line description, counts and build date, link columns
  (Browse, Project, Data), and an attribution line saying repos belong to
  their authors and every page links to the source.
- **Theme**: dark by default with a light theme via
  `prefers-color-scheme` and a manual toggle. Design tokens as CSS custom
  properties on `:root`. Choose our own palette and typography; do not
  imitate another site's gradient or tile colors.

## Pages

| Path under `site/` | Content |
|---|---|
| `index.html` | Hero headline about finding the open-source tool for the founder job at hand; the search box; three stat tiles (curated repos, categories, repos rejected in review); "Top scored" grid of 6 cards with a link to all repos; category grid with counts; "Just added" grid of the 6 most recently added; "Fastest growing this week" list of up to 10 by `gain7d` (omit the section when no repo has a gain). |
| `repos/index.html` | Every curated repo as a card. Three controls: category, freshness badge, sort (best score, most stars, recently pushed, recently added, name). Client-side pagination, 30 per page. Without JavaScript all cards render in score order. A live count shows how many match. |
| `categories/index.html` | Grid of all 15 categories with name, description and repo count, then the 40 most common tags with counts. |
| `categories/<category-id>/index.html` | Breadcrumb, category name and description, count, then that category's repos as cards in score order. One page per category in `data/categories.yaml`, including empty ones, which show a plain empty state. |
| `repos/<slug>/index.html` | One page per curated repo. `slug` is `full_name` lowercased with `/` replaced by `--`. Breadcrumb; score with the four-part breakdown; freshness badge; category link; name and `owner/name`; the why-founders-care line presented as the lead; the GitHub description; stars, language, created, last push, date added to the database; topics and tags; "View on GitHub" button; a "Reviewed" note stating it passed curator and critic review; "More for this job": up to 6 other repos from the same category ranked by shared topics then score. JSON-LD `BreadcrumbList`. |
| `new/index.html` | Two sections: repos added to the database in the 14 days before the build date, newest first; and repos whose GitHub `created_at` is within 180 days, by score. |
| `trending/index.html` | Repos ranked by `gain7d`, showing the gain and total. When fewer than two snapshot dates exist in `stars-history.csv`, show a short "not enough history yet" state with links to the repo index and the new page. |
| `rejected/index.html` | The public rejection log: count, an explanation of the review bar, and every entry of `data/rejected.yaml` with repo name linked to GitHub, reason, stars at rejection where present, and date. Client-side text filter. |
| `scoring/index.html` | Plain-language explanation of the score with the exact formulas and maxima above, the badge thresholds, and what does not affect a score. |
| `about/index.html` | What this is, who it is for, how the weekly pipeline works (fetch, curator, validator, independent critic, ledger), attribution, and how to request a change or removal via a GitHub issue. |
| `search/index.html` | Full-page search with the same behavior as the header search. |
| `404.html` | Not-found page with links home and to the repo index. |

## Data and machine-readable outputs

| Path under `site/` | Content |
|---|---|
| `api/repos.json` | `{ built, count, repos: [...] }`. Each repo: `full_name`, `url`, `slug`, `description`, `why_for_founders`, `category`, `stars`, `language`, `created_at`, `pushed_at`, `added`, `topics`, `tags`, `archived`, `badge`, `gain7d`, `score`, and `score_parts: { freshness, popularity, momentum, completeness }` (each rounded to 2 decimals). |
| `api/categories.json` | `{ built, categories: [{ id, name, description, count }] }`. |
| `api/rejected.json` | `{ built, count, rejected: [...] }`. |
| `search-index.json` | Compact array for the browser search: at least `slug`, `full_name`, `why`, `category`, `score`, `stars`, and a lowercase `hay` string. |
| `feed.xml` | RSS 2.0 of the 30 most recently added repos, each item linking to its repo page. |
| `sitemap.xml` | Every HTML page. |
| `llms.txt` | Short description of the site and links to the JSON files. |
| `robots.txt` | Allow all, with a sitemap line. |

Feed, sitemap and JSON-LD need absolute URLs. Read the site origin from the
env var `SITE_URL`, defaulting to `https://example.com`.

## Tests

`npm run test:site` runs `node --test "tests/site/*.test.mjs"`. The file
`tests/site/acceptance.test.mjs` is the definition of done and must not be
edited. Add your own tests next to it for scoring, slugs, relative-time
formatting and escaping.
