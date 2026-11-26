import { page } from '../layout.mjs';

export function buildScoring(model) {
  const main = `<div class="page-wrap info-section">
  <div class="page-hdr">
    <p class="page-eyebrow">Method</p>
    <h1>Scoring Explained</h1>
    <p class="page-desc">Every curated repo gets an integer score from 0 to 100, computed from four parts.</p>
  </div>

  <p class="page-lead">The score is published and recomputable from public data. It reflects how fresh, popular, actively growing and complete a repo is — not whether we personally like it.</p>

  <h2>The four parts</h2>
  <div class="score-scale reveal" aria-hidden="true">
    <span class="seg seg-a" style="flex:35"><b>35</b>Freshness</span>
    <span class="seg seg-b" style="flex:30"><b>30</b>Popularity</span>
    <span class="seg seg-c" style="flex:20"><b>20</b>Momentum</span>
    <span class="seg seg-d" style="flex:15"><b>15</b>Complete</span>
  </div>
  <div class="table-wrap"><table class="formula-table">
    <thead>
      <tr><th>Part</th><th>Max</th><th>Formula</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>Freshness</td>
        <td>35</td>
        <td><code>35 &times; 0.5 ^ (days / 180)</code>; 0 when Archived</td>
      </tr>
      <tr>
        <td>Popularity</td>
        <td>30</td>
        <td><code>30 &times; min(1, log10(stars + 1) / 4.5)</code></td>
      </tr>
      <tr>
        <td>Momentum</td>
        <td>20</td>
        <td><code>20 &times; min(1, log10(1 + gain7d) / 3)</code></td>
      </tr>
      <tr>
        <td>Completeness</td>
        <td>15</td>
        <td>5 if description &ge; 30 chars; 5 if &ge; 3 topics; 5 if language is set</td>
      </tr>
    </tbody>
  </table></div>

  <p class="formula-line"><code>score = Math.round(Freshness + Popularity + Momentum + Completeness)</code></p>

  <h2>Freshness badge thresholds</h2>
  <p>Badges are derived from <code>days</code> (whole days since last push to default branch):</p>
  <ul class="badge-legend">
    <li><span class="badge badge-fresh">Fresh</span> pushed within the last 60 days</li>
    <li><span class="badge badge-active">Active</span> pushed within the last 180 days</li>
    <li><span class="badge badge-slow">Slow</span> pushed within the last 540 days</li>
    <li><span class="badge badge-stale">Stale</span> not pushed for over 540 days</li>
    <li><span class="badge badge-archived">Archived</span> repo is marked archived on GitHub (Freshness score = 0)</li>
  </ul>

  <h2>What does not affect the score</h2>
  <ul class="plain-list">
    <li>Whether the curator personally endorses the repo</li>
    <li>Number of open issues or pull requests</li>
    <li>License type</li>
    <li>Contributor count or commit frequency</li>
    <li>Category or tags</li>
  </ul>

  <h2 class="h-mono">gain7d</h2>
  <p>Momentum depends on <code>gain7d</code>: the number of stars gained in the 7 days before the build date,
  computed from the <code>stars-history.csv</code> snapshot archive. If a repo has no snapshot in that window
  its Momentum score is 0.</p>

  <h2>Determinism</h2>
  <p>Setting the env var <code>SITE_BUILD_DATE</code> to a fixed date makes the build byte-identical across runs.
  You can reproduce any published score by running <code>npm run build:site</code> with the same date.</p>
</div>`;

  return page({
    title: 'Scoring Explained – Startup Growth Repos',
    description: 'How we score every curated repo: Freshness (35), Popularity (30), Momentum (20), Completeness (15). Published formula, recomputable from public data.',
    depth: 1,
    active: '',
    main,
  });
}
