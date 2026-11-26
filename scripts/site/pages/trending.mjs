import { page } from '../layout.mjs';
import { esc, fmtInt } from '../util.mjs';

export function buildTrending(model) {
  const { repos, fastestGrowing, snapshotDateCount, buildDate } = model;

  let main;

  if (snapshotDateCount < 2) {
    main = `<div class="page-wrap">
  <div class="page-hdr">
    <h1>Trending This Week</h1>
    <p class="page-desc">Not enough history yet.</p>
  </div>
  <p>We need at least 2 star-history snapshots to compute weekly growth. Check back after the next data update.</p>
  <p>In the meantime: <a href="../repos/">browse all repos</a> or see what&rsquo;s <a href="../new/">new</a>.</p>
</div>`;
  } else {
    const trendingRepos = repos
      .filter((r) => r.gain7d > 0)
      .sort((a, b) => b.gain7d - a.gain7d || a.full_name.localeCompare(b.full_name));

    const listHtml = trendingRepos.length > 0
      ? `<ol class="trending-list trending-full stagger">
    ${trendingRepos.map((r, i) => `<li class="trending-item">
      <a href="../repos/${r.slug}/" style="--w:${Math.max(2, Math.round((r.gain7d / trendingRepos[0].gain7d) * 100))}%">
        <span class="trending-rank">${String(i + 1).padStart(2, '0')}</span>
        <span class="trending-name">${esc(r.full_name)}</span>
        <span class="trending-stars">${esc(fmtInt(r.stars))} total</span>
        <span class="trending-gain">+${fmtInt(r.gain7d)} &#9733; this week</span>
      </a>
    </li>`).join('\n    ')}
  </ol>`
      : `<p class="page-desc">No repos gained stars in the last 7 days. <a href="../repos/">Browse all repos</a>.</p>`;

    main = `<div class="page-wrap">
  <div class="page-hdr">
    <p class="page-eyebrow">Momentum</p>
    <h1>Trending This Week</h1>
    <p class="page-desc">Repos ranked by star gain in the 7 days before the last build. Based on ${snapshotDateCount} snapshots.</p>
  </div>
  ${listHtml}
</div>`;
  }

  return page({
    title: 'Trending This Week – Startup Growth Repos',
    description: 'Open-source repos gaining the most GitHub stars this week, ranked by weekly growth.',
    depth: 1,
    active: 'trending',
    main,
  });
}
