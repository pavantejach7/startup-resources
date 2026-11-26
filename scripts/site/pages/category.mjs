import { page } from '../layout.mjs';
import { repoCard, breadcrumb } from '../components.mjs';
import { esc, fmtInt } from '../util.mjs';

export function buildCategoryPage(cat, model) {
  const { repos, buildDate } = model;
  const catRepos = repos.filter((r) => r.category === cat.id);
  // already sorted by score desc, full_name asc from model

  const fromPath = `categories/${cat.id}/index.html`;

  const bc = breadcrumb([
    { href: '../../index.html', label: 'Home' },
    { href: '../index.html', label: 'Categories' },
    { href: '', label: cat.name },
  ]);

  const reposHtml = catRepos.length === 0
    ? `<p class="page-desc">No repos in this category yet. <a href="../../repos/">Browse all repos</a>.</p>`
    : `<div class="repo-grid stagger">${catRepos.map((r) => repoCard(r, fromPath, buildDate)).join('\n')}</div>`;

  const main = `<div class="page-wrap">
  ${bc}
  <div class="page-hdr">
    <p class="page-eyebrow">Category</p>
    <h1>${esc(cat.name)}</h1>
    <p class="page-desc">${esc(cat.description)}</p>
    <p class="page-desc">${fmtInt(catRepos.length)} repo${catRepos.length === 1 ? '' : 's'} in this category.</p>
  </div>
  ${reposHtml}
</div>`;

  return page({
    title: `${cat.name} – Startup Growth Repos`,
    description: `${cat.description} ${catRepos.length} curated repos.`,
    depth: 2,
    active: 'categories',
    main,
  });
}
