import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT } from './lib.mjs';
import { loadModel } from './site/data.mjs';
import { writeAssets } from './site/assets.mjs';
import { buildHome } from './site/pages/home.mjs';
import { buildReposIndex } from './site/pages/repos-index.mjs';
import { buildCategoriesIndex } from './site/pages/categories-index.mjs';
import { buildCategoryPage } from './site/pages/category.mjs';
import { buildRepoDetail } from './site/pages/repo-detail.mjs';
import { buildNew } from './site/pages/new.mjs';
import { buildTrending } from './site/pages/trending.mjs';
import { buildRejected } from './site/pages/rejected.mjs';
import { buildScoring } from './site/pages/scoring.mjs';
import { buildAbout } from './site/pages/about.mjs';
import { buildSearch } from './site/pages/search.mjs';
import { buildNotFound } from './site/pages/not-found.mjs';
import { writeOutputs } from './site/outputs.mjs';

const SITE = path.join(ROOT, 'site');
const buildDate = process.env.SITE_BUILD_DATE || new Date().toISOString().slice(0, 10);
const siteUrl = (process.env.SITE_URL || 'https://example.com').replace(/\/$/, '');

const model = loadModel(buildDate);
model.siteUrl = siteUrl;

// Clean build directory
fs.rmSync(SITE, { recursive: true, force: true });
fs.mkdirSync(SITE, { recursive: true });

// Write static assets
writeAssets(SITE);

// Collect non-404 paths for sitemap
const paths = [];

function write(rel, html) {
  const full = path.join(SITE, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, html, 'utf8');
  if (!rel.endsWith('404.html')) paths.push(rel);
}

// Top-level pages
write('index.html', buildHome(model));
write('repos/index.html', buildReposIndex(model));
write('categories/index.html', buildCategoriesIndex(model));
write('new/index.html', buildNew(model));
write('trending/index.html', buildTrending(model));
write('rejected/index.html', buildRejected(model));
write('scoring/index.html', buildScoring(model));
write('about/index.html', buildAbout(model));
write('search/index.html', buildSearch(model));
write('404.html', buildNotFound(model));

// Category pages
for (const cat of model.categories) {
  write(`categories/${cat.id}/index.html`, buildCategoryPage(cat, model));
}

// Repo detail pages
for (const repo of model.repos) {
  write(`repos/${repo.slug}/index.html`, buildRepoDetail(repo, model));
}

// Machine-readable outputs (sitemap written last from collected paths)
writeOutputs(SITE, model, paths, siteUrl, buildDate);

const total = paths.length + 1; // +1 for 404
console.log(`Built ${total} files in ${SITE} (build date: ${buildDate})`);
