import { page } from '../layout.mjs';

export function buildNotFound(model) {
  const main = `<div class="notfound-wrap hero">
  <div class="hero-bg" aria-hidden="true"><div class="hero-grid"></div><div class="hero-orb hero-orb-a"></div><div class="hero-orb hero-orb-b"></div></div>
  <div class="hero-inner">
    <p class="hero-eyebrow"><span class="live-dot live-dot-bad" aria-hidden="true"></span>Signal lost</p>
    <h1><span class="grad">404</span></h1>
    <p class="hero-sub">Page not found. It may have moved, or the link was mistyped.</p>
    <p class="nf-actions">
      <a href="index.html" class="btn btn-primary">Go home</a>
      <a href="repos/" class="btn btn-outline">Browse all repos</a>
    </p>
  </div>
</div>`;

  return page({
    title: 'Page Not Found – Startup Growth Repos',
    description: 'The page you were looking for does not exist. Browse all curated repos or go home.',
    depth: 0,
    main,
  });
}
