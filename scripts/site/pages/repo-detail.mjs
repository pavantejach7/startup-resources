import { page } from '../layout.mjs';
import { repoCard, breadcrumb, tagList } from '../components.mjs';
import { esc, fmtInt, relTime, shortStars } from '../util.mjs';

export function buildRepoDetail(repo, model) {
  const { repos, categories, buildDate, siteUrl } = model;
  const fromPath = `repos/${repo.slug}/index.html`;

  const cat = categories.find((c) => c.id === repo.category);
  const catName = cat ? cat.name : repo.category;

  // "More for this job": up to 6 same-category repos ranked by shared topics then score
  const sameCat = repos.filter((r) => r.category === repo.category && r.slug !== repo.slug);
  const repoTopics = new Set(repo.topics || []);
  const withShared = sameCat.map((r) => {
    const shared = (r.topics || []).filter((t) => repoTopics.has(t)).length;
    return { r, shared };
  });
  withShared.sort((a, b) => b.shared - a.shared || b.r.score - a.r.score || a.r.full_name.localeCompare(b.r.full_name));
  const moreRepos = withShared.slice(0, 6).map((x) => x.r);

  const bc = breadcrumb([
    { href: '../../index.html', label: 'Home' },
    { href: '../../repos/', label: 'Repos' },
    { href: '', label: repo.full_name },
  ]);

  const badgeClass = {
    Fresh: 'badge-fresh', Active: 'badge-active',
    Slow: 'badge-slow', Stale: 'badge-stale', Archived: 'badge-archived',
  }[repo.badge] || 'badge-stale';

  const scoreBlock = `<div class="score-block">
  <span class="score-main" title="Overall score">${repo.score}</span>
  <div class="score-parts">
    <div class="score-part">
      <span class="score-part-val">${repo.score_parts.freshness}</span>
      <span class="score-part-name">Freshness</span>
    </div>
    <div class="score-part">
      <span class="score-part-val">${repo.score_parts.popularity}</span>
      <span class="score-part-name">Popularity</span>
    </div>
    <div class="score-part">
      <span class="score-part-val">${repo.score_parts.momentum}</span>
      <span class="score-part-name">Momentum</span>
    </div>
    <div class="score-part">
      <span class="score-part-val">${repo.score_parts.completeness}</span>
      <span class="score-part-name">Completeness</span>
    </div>
  </div>
  <span class="badge ${badgeClass}">${repo.badge}</span>
</div>`;

  const metaGrid = `<div class="repo-meta-grid">
  <div class="meta-item">
    <span class="meta-label">Stars</span>
    <span class="meta-value">${fmtInt(repo.stars)}</span>
  </div>
  ${repo.language ? `<div class="meta-item">
    <span class="meta-label">Language</span>
    <span class="meta-value">${esc(repo.language)}</span>
  </div>` : ''}
  <div class="meta-item">
    <span class="meta-label">Created</span>
    <span class="meta-value">${esc(String(repo.created_at).slice(0, 10))}</span>
  </div>
  <div class="meta-item">
    <span class="meta-label">Last push</span>
    <span class="meta-value">${relTime(repo.pushed_at, buildDate)}</span>
  </div>
  <div class="meta-item">
    <span class="meta-label">Added</span>
    <span class="meta-value">${esc(String(repo.added).slice(0, 10))}</span>
  </div>
  <div class="meta-item">
    <span class="meta-label">Category</span>
    <span class="meta-value"><a href="../../categories/${esc(repo.category)}/">${esc(catName)}</a></span>
  </div>
</div>`;

  const topicsHtml = tagList(repo.topics, 'Topics');
  const tagsHtml = tagList(repo.tags, 'Tags');

  const moreSection = moreRepos.length > 0 ? `<section class="more-repos">
  <h2>More for this job</h2>
  <div class="repo-grid">
    ${moreRepos.map((r) => repoCard(r, fromPath, buildDate)).join('\n    ')}
  </div>
</section>` : '';

  const breadcrumbJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl + '/' },
      { '@type': 'ListItem', position: 2, name: 'Repos', item: siteUrl + '/repos/' },
    ],
  });

  const extraHead = `<script type="application/ld+json">${breadcrumbJsonLd}</script>
`;

  const main = `<div class="page-wrap">
  ${bc}
  <div class="page-hdr">
    <h1>${esc(repo.full_name.split('/')[1])}</h1>
    <p class="mono-text">${esc(repo.full_name)}</p>
  </div>
  <p class="repo-why-lead">${esc(repo.why_for_founders)}</p>
  ${repo.description ? `<p class="repo-gh-desc">${esc(repo.description)}</p>` : ''}
  ${scoreBlock}
  ${metaGrid}
  ${topicsHtml ? `<div style="margin:1rem 0"><strong style="display:block;margin-bottom:0.5rem;font-size:0.8rem;color:var(--muted);text-transform:uppercase;letter-spacing:0.08em">Topics</strong>${topicsHtml}</div>` : ''}
  ${tagsHtml ? `<div style="margin:1rem 0"><strong style="display:block;margin-bottom:0.5rem;font-size:0.8rem;color:var(--muted);text-transform:uppercase;letter-spacing:0.08em">Tags</strong>${tagsHtml}</div>` : ''}
  <div style="margin:2rem 0 1rem">
    <a href="https://github.com/${esc(repo.full_name)}" target="_blank" rel="noopener" class="btn btn-primary">View on GitHub</a>
  </div>
  <p style="font-size:0.8rem;color:var(--muted)">Reviewed: passed curator and independent critic review.</p>
  ${moreSection}
</div>
<script type="application/json">{"hay":${JSON.stringify(repo.why_for_founders)}}</script>`;

  return page({
    title: `${repo.full_name} – Startup Growth Repos`,
    description: repo.why_for_founders.slice(0, 160),
    depth: 2,
    active: 'repos',
    main,
    extraHead,
  });
}
