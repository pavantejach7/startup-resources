// Validates the database. Exit 0 means the data is consistent.
// --strict additionally fails while data/candidates.yaml still has untriaged entries.
import { loadCategories, loadRepos, loadCandidates, loadRejected } from './lib.mjs';

const strict = process.argv.includes('--strict');
const errors = [];
const warnings = [];
const categories = loadCategories();
const catIds = new Set(categories.map((c) => c.id));
const db = loadRepos();
const names = new Set();

for (const c of categories) {
  if (!c.id || !c.name || !c.description) errors.push(`category missing id/name/description: ${JSON.stringify(c)}`);
  if (!Array.isArray(c.queries) || c.queries.length === 0) errors.push(`category ${c.id} has no queries`);
}

if (!Array.isArray(db.repos)) errors.push('repos.yaml: `repos` must be a list');
for (const r of db.repos || []) {
  const tag = r.full_name || JSON.stringify(r);
  if (!r.full_name || !/^[\w.-]+\/[\w.-]+$/.test(r.full_name)) errors.push(`bad full_name: ${tag}`);
  if (names.has(r.full_name)) errors.push(`duplicate repo: ${tag}`);
  names.add(r.full_name);
  if (!r.url || !r.url.startsWith('https://github.com/')) errors.push(`${tag}: bad url`);
  if (!catIds.has(r.category)) errors.push(`${tag}: unknown category "${r.category}"`);
  if (typeof r.stars !== 'number') errors.push(`${tag}: stars must be a number`);
  if (typeof r.why_for_founders !== 'string' || r.why_for_founders.trim().length < 40) {
    errors.push(`${tag}: why_for_founders must be a real sentence (>= 40 chars)`);
  }
  if (/^(a |an |the )?(repo|repository|project|tool) (for|that)/i.test(r.why_for_founders || '')) {
    errors.push(`${tag}: why_for_founders restates the description; say what a founder gets from it`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.added || '')) errors.push(`${tag}: missing added date`);
  // Repos already curated stay listed when they are archived upstream (the list never drops
  // entries); the site badges them Archived and scores freshness 0. New candidates that are
  // archived are still rejected by the curation rules.
  if (r.archived) warnings.push(`${tag}: archived upstream (kept, shown with the Archived badge)`);
}

const rejected = loadRejected();
for (const r of rejected.rejected || []) {
  if (!r.full_name) errors.push(`rejected entry without full_name: ${JSON.stringify(r)}`);
  if (names.has(r.full_name)) errors.push(`${r.full_name} is both curated and rejected`);
  if (!r.reason || r.reason.length < 10) errors.push(`${r.full_name}: rejection needs a reason`);
}

const cand = loadCandidates();
const pending = (cand.candidates || []).length;
if (strict && pending > 0) errors.push(`${pending} candidate(s) still untriaged in data/candidates.yaml`);

for (const w of warnings) console.error(`WARN: ${w}`);
for (const e of errors) console.error(`ERROR: ${e}`);
console.log(`${db.repos.length} curated, ${(rejected.rejected || []).length} rejected, ${pending} pending candidates, ${errors.length} error(s)`);
process.exit(errors.length ? 1 : 0);
