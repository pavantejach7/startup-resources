import { page } from '../layout.mjs';
import { esc, fmtInt } from '../util.mjs';

export function buildRejected(model) {
  const { rejected } = model;

  const items = rejected.map((r) => {
    const stars = r.stars_at_rejection != null
      ? `<span>${fmtInt(r.stars_at_rejection)} stars at rejection</span> &middot; `
      : '';
    return `<div class="rejection-item" data-reason="${esc((r.reason || '').toLowerCase())} ${esc((r.full_name || '').toLowerCase())}">
  <a href="https://github.com/${esc(r.full_name)}" target="_blank" rel="noopener" class="rejection-name">${esc(r.full_name)}</a>
  <p class="rejection-reason">${esc(r.reason || '')}</p>
  <p class="rejection-meta">${stars}<span>${esc(String(r.rejected || '').slice(0, 10))}</span></p>
</div>`;
  }).join('\n');

  const main = `<div class="page-wrap">
  <div class="page-hdr">
    <p class="page-eyebrow">Transparency log</p>
    <h1>Rejection Log (${fmtInt(rejected.length)})</h1>
    <p class="page-desc">Every repo our curator or critic reviewed and declined to curate, with the reason. We publish this so the bar is transparent.</p>
  </div>
  <p class="page-lead">Rejections happen when a repo is not focused enough on founder-specific use cases, is archived/stale beyond our threshold, is a learning resource rather than a tool, or is geographically or linguistically too narrow. <a href="../scoring/">See our scoring system</a>.</p>
  <input type="search" id="rejection-filter" class="filter-input" placeholder="Filter by name or reason&hellip;" aria-label="Filter rejections">
  <div id="rejection-list" class="rejection-list">
    ${items}
  </div>
</div>
<script>
(function () {
  var input = document.getElementById('rejection-filter');
  var list = document.getElementById('rejection-list');
  if (!input || !list) return;
  input.addEventListener('input', function () {
    var q = this.value.toLowerCase();
    var items = list.querySelectorAll('.rejection-item');
    for (var i = 0; i < items.length; i++) {
      var text = items[i].dataset.reason || '';
      items[i].style.display = !q || text.includes(q) ? '' : 'none';
    }
  });
})();
</script>`;

  return page({
    title: 'Rejection Log – Startup Growth Repos',
    description: `${fmtInt(rejected.length)} repos reviewed and declined, with reasons. We publish the rejection log so the curation bar is transparent.`,
    depth: 1,
    active: 'rejected',
    main,
  });
}
