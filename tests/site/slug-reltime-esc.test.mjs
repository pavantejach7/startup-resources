import { test } from 'node:test';
import assert from 'node:assert/strict';

const { slug, relTime, esc, rel, shortStars, fmtInt } = await import('../../scripts/site/util.mjs');

test('slug: lowercase + first slash to double dash', () => {
  assert.equal(slug('awesome-selfhosted/awesome-selfhosted'), 'awesome-selfhosted--awesome-selfhosted');
  assert.equal(slug('Org/Repo-Name'), 'org--repo-name');
  assert.equal(slug('a/b'), 'a--b');
});

test('esc: escapes &, <, >, "', () => {
  assert.equal(esc('a & b'), 'a &amp; b');
  assert.equal(esc('<script>'), '&lt;script&gt;');
  assert.equal(esc('"hello"'), '&quot;hello&quot;');
  assert.equal(esc('a < b > c & d "e"'), 'a &lt; b &gt; c &amp; d &quot;e&quot;');
});

test('relTime: basic cases', () => {
  assert.equal(relTime('2026-11-25', '2026-11-25'), 'today');
  assert.equal(relTime('2026-11-24', '2026-11-25'), 'yesterday');
  assert.equal(relTime('2026-11-20', '2026-11-25'), '5 days ago');
  assert.equal(relTime('2026-11-11', '2026-11-25'), '2 weeks ago');
  assert.equal(relTime('2026-09-25', '2026-11-25'), '2 months ago');
  assert.equal(relTime('2025-11-25', '2026-11-25'), '1 year ago');
});

test('rel: depth-0 to depth-2', () => {
  // From index.html to repos/owner--name/index.html
  assert.equal(rel('index.html', 'repos/foo--bar/index.html'), 'repos/foo--bar/');
  // From repos/index.html to repos/foo--bar/index.html
  assert.equal(rel('repos/index.html', 'repos/foo--bar/index.html'), 'foo--bar/');
  // From repos/foo/index.html to categories/cat/index.html
  assert.equal(rel('repos/foo/index.html', 'categories/cat/index.html'), '../../categories/cat/');
  // From depth-2 to root
  assert.equal(rel('repos/foo/index.html', 'index.html'), '../../index.html');
  // From depth-2 to assets
  assert.equal(rel('repos/foo/index.html', 'assets/styles.css'), '../../assets/styles.css');
});

test('shortStars: formats correctly', () => {
  assert.equal(shortStars(500), '500');
  assert.equal(shortStars(1500), '1.5k');
  assert.equal(shortStars(37000), '37k');
  assert.equal(shortStars(1000), '1k');
  assert.equal(shortStars(10000), '10k');
});

test('fmtInt: uses en-US locale', () => {
  assert.equal(fmtInt(637), '637');
  assert.equal(fmtInt(1000), '1,000');
  assert.equal(fmtInt(339197), '339,197');
});
