import fs from 'node:fs';
import path from 'node:path';
import { stableJSON } from './util.mjs';

export function writeOutputs(siteDir, model, htmlPaths, siteUrl, buildDate) {
  const { repos, categories, rejected } = model;

  // api/repos.json
  const apiDir = path.join(siteDir, 'api');
  fs.mkdirSync(apiDir, { recursive: true });

  const reposForApi = repos.map((r) => ({
    full_name: r.full_name,
    url: `https://github.com/${r.full_name}`,
    slug: r.slug,
    description: r.description || '',
    why_for_founders: r.why_for_founders,
    category: r.category,
    stars: r.stars,
    language: r.language || null,
    created_at: String(r.created_at).slice(0, 10),
    pushed_at: String(r.pushed_at).slice(0, 10),
    added: String(r.added).slice(0, 10),
    topics: r.topics || [],
    tags: r.tags || [],
    archived: Boolean(r.archived),
    badge: r.badge,
    gain7d: r.gain7d,
    score: r.score,
    score_parts: r.score_parts,
  }));

  fs.writeFileSync(
    path.join(apiDir, 'repos.json'),
    stableJSON({ built: buildDate, count: repos.length, repos: reposForApi }),
    'utf8',
  );

  // api/categories.json
  const catsForApi = categories.map((c) => ({
    id: c.id,
    name: c.name,
    description: c.description,
    count: repos.filter((r) => r.category === c.id).length,
  }));

  fs.writeFileSync(
    path.join(apiDir, 'categories.json'),
    stableJSON({ built: buildDate, categories: catsForApi }),
    'utf8',
  );

  // api/rejected.json
  fs.writeFileSync(
    path.join(apiDir, 'rejected.json'),
    stableJSON({ built: buildDate, count: rejected.length, rejected }),
    'utf8',
  );

  // search-index.json
  const searchIndex = repos.map((r) => {
    const hay = [
      r.full_name,
      r.description || '',
      r.why_for_founders,
      (r.tags || []).join(' '),
      (r.topics || []).join(' '),
    ].join(' ').toLowerCase();

    return {
      slug: r.slug,
      full_name: r.full_name,
      why: r.why_for_founders,
      category: r.category,
      score: r.score,
      stars: r.stars,
      hay,
    };
  });

  fs.writeFileSync(
    path.join(siteDir, 'search-index.json'),
    stableJSON(searchIndex),
    'utf8',
  );

  // feed.xml
  const feedRepos = [...repos]
    .sort((a, b) => String(b.added).localeCompare(String(a.added)) || a.full_name.localeCompare(b.full_name))
    .slice(0, 30);

  const feedItems = feedRepos.map((r) => {
    const link = `${siteUrl}/repos/${r.slug}/`;
    const desc = r.why_for_founders.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return `  <item>
    <title>${r.full_name.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</title>
    <link>${link}</link>
    <guid isPermaLink="true">${link}</guid>
    <description>${desc}</description>
    <pubDate>${String(r.added).slice(0, 10)}</pubDate>
  </item>`;
  }).join('\n');

  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Startup Growth Repos</title>
    <link>${siteUrl}/</link>
    <description>Curator-reviewed open-source repositories for startup founders.</description>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml"/>
    <language>en</language>
${feedItems}
  </channel>
</rss>
`;

  fs.writeFileSync(path.join(siteDir, 'feed.xml'), feed, 'utf8');

  // sitemap.xml — written last, uses all collected htmlPaths
  const locs = htmlPaths.map((p) => {
    const url = `${siteUrl}/${p.replace(/index\.html$/, '').replace(/\\/g, '/')}`;
    return `  <url><loc>${url}</loc></url>`;
  }).join('\n');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${locs}
</urlset>
`;

  fs.writeFileSync(path.join(siteDir, 'sitemap.xml'), sitemap, 'utf8');

  // llms.txt
  const llms = `# Startup Growth Repos

Curator-reviewed open-source repositories for startup founders.
Organized by founder job (not technology stack). Scores computed from freshness, popularity, momentum and completeness.

## Data files

- api/repos.json — all ${repos.length} curated repos with scores, metadata and why-for-founders lines
- api/categories.json — ${categories.length} founder-job categories with counts
- api/rejected.json — ${rejected.length} rejected repos with reasons (public log)
- search-index.json — compact JSON array for browser-side search

## Site

- ${siteUrl}/repos/ — all repos
- ${siteUrl}/categories/ — all categories
- ${siteUrl}/new/ — recently added
- ${siteUrl}/trending/ — fastest growing
- ${siteUrl}/rejected/ — rejection log
- ${siteUrl}/scoring/ — scoring formula
- ${siteUrl}/about/ — about this project
`;

  fs.writeFileSync(path.join(siteDir, 'llms.txt'), llms, 'utf8');

  // robots.txt
  const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

  fs.writeFileSync(path.join(siteDir, 'robots.txt'), robots, 'utf8');
}
