import { page } from '../layout.mjs';

export function buildNotFound(model) {
  const main = `<div class="notfound-wrap">
  <h1>404</h1>
  <p>Page not found.</p>
  <p>
    <a href="index.html">Go home</a> &middot;
    <a href="repos/">Browse all repos</a>
  </p>
</div>`;

  return page({
    title: 'Page Not Found – Startup Growth Repos',
    description: 'The page you were looking for does not exist. Browse all curated repos or go home.',
    depth: 0,
    main,
  });
}
