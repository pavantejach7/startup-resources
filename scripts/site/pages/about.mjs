import { page } from '../layout.mjs';
import { fmtInt } from '../util.mjs';

export function buildAbout(model) {
  const { repos, categories, rejected, buildDate } = model;

  const main = `<div class="page-wrap info-section">
  <div class="page-hdr">
    <p class="page-eyebrow">About</p>
    <h1>About Startup Growth Repos</h1>
    <p class="page-desc">What this is, who it&rsquo;s for, and how it works.</p>
  </div>

  <h2>What this is</h2>
  <p>Startup Growth Repos is a curated, scored directory of open-source repositories useful to startup founders. It is not a list of the most popular repos on GitHub &mdash; it is a list of repos a founder can actually use to build their company.</p>
  <p>As of the last build (${buildDate}): ${fmtInt(repos.length)} curated repos across ${categories.length} categories, with ${fmtInt(rejected.length)} rejections on the public log.</p>

  <h2>Who it&rsquo;s for</h2>
  <p>Solo founders, early-stage teams and indie hackers who want the right tool for the job without spending an afternoon on GitHub search. Categories map to founder jobs (marketing, fundraising, product, engineering) rather than technology stacks.</p>

  <h2>How the weekly pipeline works</h2>
  <ol class="pipeline stagger">
    <li><strong>Fetch</strong> &mdash; a cron job queries GitHub&rsquo;s search API for each category&rsquo;s queries and writes new repos into <code>candidates.yaml</code>.</li>
    <li><strong>Curator</strong> &mdash; a human (or an LLM acting as curator) reviews each candidate against the criteria: is it a tool a founder would use, is it actively maintained, does it fit the category?</li>
    <li><strong>Validator</strong> &mdash; a strict schema check runs on <code>repos.yaml</code> to catch missing fields, stale data and duplicate entries.</li>
    <li><strong>Independent critic</strong> &mdash; a second LLM pass, on a different model from the curator, reviews every accepted repo&rsquo;s <em>why_for_founders</em> line for accuracy and usefulness. It is adversarially prompted to find reasons to reject.</li>
    <li><strong>Ledger</strong> &mdash; decisions are appended to <code>.looprail/ledger.jsonl</code> for auditability. Rejections go to the public <a href="../rejected/">rejection log</a>.</li>
  </ol>

  <h2>Attribution</h2>
  <p>All repositories belong to their original authors. This site links to each repo&rsquo;s GitHub page and does not host any source code. Stars, descriptions and topics are fetched from the GitHub API.</p>

  <h2>Request a change or removal</h2>
  <p>If your project is listed here and you would prefer it removed, or if you believe a description is inaccurate, please <a href="https://github.com/search?q=startup+growth+repos&type=repositories" target="_blank" rel="noopener">open an issue on GitHub</a> with the repo name and what you&rsquo;d like changed. We aim to respond within a week.</p>

  <h2>Data access</h2>
  <p>The full curated dataset is available as JSON: <a href="../api/repos.json">api/repos.json</a>, <a href="../api/categories.json">api/categories.json</a> and <a href="../api/rejected.json">api/rejected.json</a>. See <a href="../llms.txt">llms.txt</a> for a machine-readable summary.</p>
</div>`;

  return page({
    title: 'About – Startup Growth Repos',
    description: 'What Startup Growth Repos is, who it is for, how the weekly curation pipeline works and how to request a change or removal.',
    depth: 1,
    active: '',
    main,
  });
}
