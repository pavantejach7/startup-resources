import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const DATA = path.join(ROOT, 'data');
export const FILES = {
  categories: path.join(DATA, 'categories.yaml'),
  repos: path.join(DATA, 'repos.yaml'),
  candidates: path.join(DATA, 'candidates.yaml'),
  rejected: path.join(DATA, 'rejected.yaml'),
  history: path.join(DATA, 'stars-history.csv'),
  readme: path.join(ROOT, 'README.md'),
};

export function today() {
  return new Date().toISOString().slice(0, 10);
}

export function daysAgo(n) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - n);
  return d.toISOString().slice(0, 10);
}

export function readYaml(file, fallback) {
  if (!fs.existsSync(file)) return fallback;
  const parsed = YAML.parse(fs.readFileSync(file, 'utf8'));
  return parsed ?? fallback;
}

export function writeYaml(file, data) {
  fs.writeFileSync(file, YAML.stringify(data, { lineWidth: 100 }));
}

export function loadCategories() {
  const { categories } = readYaml(FILES.categories, { categories: [] });
  return categories;
}

export function loadRepos() {
  return readYaml(FILES.repos, { updated: null, repos: [] });
}

export function loadCandidates() {
  return readYaml(FILES.candidates, { generated: null, candidates: [] });
}

export function loadRejected() {
  return readYaml(FILES.rejected, { rejected: [] });
}

/** The fields the fetcher owns. The curator must never hand-edit these. */
export const FETCHED_FIELDS = ['description', 'stars', 'language', 'created_at', 'pushed_at', 'topics', 'archived'];

export function normalizeRepo(item) {
  return {
    full_name: item.full_name,
    url: item.html_url,
    description: (item.description || '').trim(),
    stars: item.stargazers_count,
    language: item.language || null,
    created_at: item.created_at.slice(0, 10),
    pushed_at: item.pushed_at.slice(0, 10),
    topics: item.topics || [],
    archived: Boolean(item.archived),
  };
}
