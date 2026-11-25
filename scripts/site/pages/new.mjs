import { page } from '../layout.mjs';
import { repoCard } from '../components.mjs';
import { fmtInt } from '../util.mjs';

export function buildNew(model) {
  const { newlyAdded, recentlyCreated, buildDate } = model;

  const newlyAddedHtml = newlyAdded.length > 0
    ? `<div class="repo-grid">${newlyAdded.map((r) => repoCard(r, 'new/index.html', buildDate)).join('\n')}</div>`
    : `<p class="page-desc">No repos were added in the last 14 days.</p>`;

  const recentlyCreatedHtml = recentlyCreated.length > 0
    ? `<div class="repo-grid">${recentlyCreated.map((r) => repoCard(r, 'new/index.html', buildDate)).join('\n')}</div>`
    : `<p class="page-desc">No repos created in the last 180 days.</p>`;

  const main = `<div class="page-wrap">
  <div class="page-hdr">
    <h1>New &amp; Recent</h1>
    <p class="page-desc">Recently added to the database and recently created on GitHub.</p>
  </div>
  <section>
    <h2>Added in the last 14 days (${fmtInt(newlyAdded.length)})</h2>
    ${newlyAddedHtml}
  </section>
  <section style="margin-top:3rem">
    <h2>Created in the last 180 days (${fmtInt(recentlyCreated.length)})</h2>
    ${recentlyCreatedHtml}
  </section>
</div>`;

  return page({
    title: 'New & Recent – Startup Growth Repos',
    description: 'Repos recently added to the database and recently created on GitHub, ranked by score.',
    depth: 1,
    active: 'new',
    main,
  });
}
