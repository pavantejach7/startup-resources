// Moves candidates out of data/candidates.yaml safely.
//
//   node scripts/triage.mjs accept <owner/name> --category <id> --why "<sentence>" [--tags a,b]
//   node scripts/triage.mjs reject <owner/name> --reason "<why>"
//   node scripts/triage.mjs batch <file.yaml>     # { accept: [{full_name, category, why, tags?}], reject: [{full_name, reason}] }
//   node scripts/triage.mjs list [--category <id>]  # show pending candidates
import fs from 'node:fs';
import YAML from 'yaml';
import { FILES, today, loadCategories, loadRepos, loadCandidates, loadRejected, writeYaml } from './lib.mjs';

const [cmd, ...rest] = process.argv.slice(2);
const opt = (name) => { const i = rest.indexOf(name); return i >= 0 ? rest[i + 1] : undefined; };
const catIds = new Set(loadCategories().map((c) => c.id));

const db = loadRepos();
const cand = loadCandidates();
const rej = loadRejected();
const date = today();
const problems = [];

function take(name) {
  const i = cand.candidates.findIndex((c) => c.full_name === name);
  if (i < 0) { problems.push(`${name}: not in candidates.yaml`); return null; }
  return cand.candidates.splice(i, 1)[0];
}

function accept({ full_name, category, why, tags }) {
  if (!catIds.has(category)) { problems.push(`${full_name}: unknown category "${category}"`); return; }
  if (!why || why.trim().length < 40) { problems.push(`${full_name}: why_for_founders too short`); return; }
  const c = take(full_name);
  if (!c) return;
  const { suggested_category, also_matched, first_seen, ...fields } = c;
  const entry = { ...fields, category, why_for_founders: why.trim(), added: date, last_checked: date };
  if (tags?.length) entry.tags = tags;
  db.repos.push(entry);
}

function reject({ full_name, reason }) {
  if (!reason || reason.trim().length < 10) { problems.push(`${full_name}: rejection reason too short`); return; }
  const c = take(full_name);
  if (!c) return;
  rej.rejected.push({ full_name, reason: reason.trim(), stars_at_rejection: c.stars, rejected: date });
}

if (cmd === 'list') {
  const cat = opt('--category');
  for (const c of cand.candidates) {
    if (cat && c.suggested_category !== cat) continue;
    console.log(`${c.full_name}\t${c.stars}\t${c.suggested_category}\t${c.description.slice(0, 100)}`);
  }
  process.exit(0);
} else if (cmd === 'accept') {
  accept({ full_name: rest[0], category: opt('--category'), why: opt('--why'), tags: opt('--tags')?.split(',') });
} else if (cmd === 'reject') {
  reject({ full_name: rest[0], reason: opt('--reason') });
} else if (cmd === 'batch') {
  const b = YAML.parse(fs.readFileSync(rest[0], 'utf8')) || {};
  for (const a of b.accept || []) accept(a);
  for (const r of b.reject || []) reject(r);
} else {
  console.error('usage: triage.mjs accept|reject|batch|list ...');
  process.exit(2);
}

for (const p of problems) console.error(`ERROR: ${p}`);
if (problems.length && cmd !== 'batch') process.exit(1);
db.repos.sort((a, b) => b.stars - a.stars);
writeYaml(FILES.repos, db);
writeYaml(FILES.candidates, cand);
writeYaml(FILES.rejected, rej);
console.log(`${db.repos.length} curated, ${rej.rejected.length} rejected, ${cand.candidates.length} pending${problems.length ? `, ${problems.length} problem(s)` : ''}`);
process.exit(problems.length ? 1 : 0);
