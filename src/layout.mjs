/* Page shell: <head>, navigation and footer shared by every page. */
import { esc, each, icon, jsonLd } from './lib/html.mjs';
import { arrow } from './lib/components.mjs';

const LOGO = `<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="2" y="6" width="11" height="16" rx="3" fill="url(#lg)"/><rect x="15.75" y="6.75" width="10.5" height="14.5" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><defs><linearGradient id="lg" x1="0" y1="0" x2="28" y2="28"><stop stop-color="#7aa2ff"/><stop offset=".5" stop-color="#9d7bff"/><stop offset="1" stop-color="#45e1f7"/></linearGradient></defs></svg>`;
const LOGO_FOOT = `<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="2" y="6" width="11" height="16" rx="3" fill="url(#lg)"/><rect x="15.75" y="6.75" width="10.5" height="14.5" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>`;

const SOCIAL = {
  linkedin: ['LinkedIn', '<path d="M6.5 9.5v8M6.5 6.5v.01M10.5 17.5v-8M10.5 13a3 3 0 0 1 6 0v4.5"/><rect x="2.5" y="2.5" width="19" height="19" rx="4"/>'],
  github: ['GitHub', '<path d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.9-2.4c3-.3 6-1.4 6-6.5a5 5 0 0 0-1.4-3.5 4.7 4.7 0 0 0-.1-3.5s-1.1-.3-3.6 1.4a12.4 12.4 0 0 0-6.5 0C6 1.3 4.9 1.6 4.9 1.6a4.7 4.7 0 0 0-.1 3.5A5 5 0 0 0 3.4 8.6c0 5 3 6.2 6 6.5a3 3 0 0 0-.9 2.4V21"/>'],
  x: ['X (Twitter)', '<path d="M4 4l16 16M20 4L4 20"/>'],
};

// Inline so the right theme is applied before first paint (no flash).
const THEME_INIT = `<script>(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t})()</script>`;
const INTRO_INIT = `<script>(function(){try{if(sessionStorage.getItem("intro")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;sessionStorage.setItem("intro","1")}catch(e){return}document.documentElement.classList.add("intro-on")})()</script>`;
const INTRO = `
<div class="intro" aria-hidden="true">
  <div class="hero-grain"></div>
  <div class="intro-inner">
    <svg class="intro-mark" viewBox="0 0 28 28"><defs><linearGradient id="ig" x1="0" y1="0" x2="28" y2="28"><stop stop-color="#7aa2ff"/><stop offset=".5" stop-color="#9d7bff"/><stop offset="1" stop-color="#45e1f7"/></linearGradient></defs><rect class="bit-1" x="2" y="6" width="11" height="16" rx="3" fill="url(#ig)"/><rect class="bit-0" x="15.75" y="6.75" width="10.5" height="14.5" rx="2.5" pathLength="100"/></svg>
    <p class="intro-word"><span>two</span> <span>bit</span> <span class="b">code</span></p>
    <div class="intro-line"><i></i></div>
  </div>
</div>
<script>
(function () {
  var d = document.documentElement;
  if (!d.classList.contains('intro-on')) return;
  setTimeout(function () { d.classList.add('intro-out'); }, 1750);
  setTimeout(function () {
    d.classList.remove('intro-on', 'intro-out');
    var el = document.querySelector('.intro'); if (el) el.remove();
  }, 2700);
})();
</script>`;

const isCurrent = (page, href) => page.path === href || (href !== '/' && page.path.startsWith(href));

function header(page, { site }) {
  const links = each(site.nav, l => `<li><a href="${l.href}"${isCurrent(page, l.href) ? ' aria-current="page"' : ''}>${esc(l.label)}</a></li>`);
  return `
<header class="nav">
  <div class="container nav-inner">
    <a href="/" class="logo" aria-label="${esc(site.name)} home">${LOGO}<span>two bit <b>code</b></span></a>
    <nav aria-label="Primary"><ul class="nav-links">${links}</ul></nav>
    <button class="theme-toggle" type="button" aria-label="Switch theme">${icon('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6L6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/>', 'i-sun')}${icon('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>', 'i-moon')}</button>
    <a href="/contact/" class="btn btn-primary btn-sm nav-cta">Start a Project ${arrow}</a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu"><span></span><span></span></button>
  </div>
  <div id="mobile-menu" class="mobile-menu" hidden>
    <ul>${links}</ul>
    <a href="/contact/" class="btn btn-primary">Start a Project ${arrow}</a>
  </div>
</header>`;
}

function footer({ site, services, year }) {
  const social = Object.entries(site.social || {}).filter(([, url]) => url);
  return `
<footer class="footer">
  <div class="container footer-grid">
    <div class="footer-brand">
      <a href="/" class="logo">${LOGO_FOOT}<span>two bit <b>code</b></span></a>
      <p>${esc(site.tagline)}</p>
      ${social.length ? `<ul class="social">${each(social, ([k, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener" aria-label="${SOCIAL[k][0]}">${icon(SOCIAL[k][1])}</a></li>`)}</ul>` : ''}
    </div>
    <nav aria-label="Studio"><h2 class="foot-h">Studio</h2><ul>${each(site.nav, l => `<li><a href="${l.href}">${esc(l.label)}</a></li>`)}</ul></nav>
    <nav aria-label="Services"><h2 class="foot-h">Services</h2><ul>${each(services, s => `<li><a href="/services/#${s.slug}">${esc(s.short)}</a></li>`)}</ul></nav>
    <div><h2 class="foot-h">Free tools</h2><ul><li><a href="/image-to-pdf/">Images to PDF</a></li></ul></div>
    <div><h2 class="foot-h">Get in touch</h2><ul><li><a href="mailto:${esc(site.email)}" class="foot-email">${esc(site.email)}</a></li><li><a href="/contact/">Start a project</a></li></ul></div>
  </div>
  <div class="container footer-bottom">
    <p>© <span id="year">${year}</span> ${esc(site.name)}. All rights reserved.</p>
    <ul><li><a href="/privacy/">Privacy Policy</a></li><li><a href="/terms/">Terms of Service</a></li></ul>
  </div>
</footer>`;
}

/**
 * @param {object} page   page module (path, title, description, ...)
 * @param {string} body   rendered <main> content
 * @param {object} ctx    { site, services, asset, year }
 */
export function layout(page, body, ctx) {
  const { site, asset } = ctx;
  const url = site.url + page.path;
  const title = page.fullTitle || `${page.title} | ${site.name}`;
  const ogTitle = page.ogTitle || title;
  const image = `${site.url}/assets/og-image.jpg`;

  const crumbs = page.crumbs && page.crumbs.length ? jsonLd({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], ...page.crumbs].map(([name, href], i) => ({
      '@type': 'ListItem', position: i + 1, name, item: site.url + (href || page.path),
    })),
  }) : '';

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(page.description)}">
  <meta name="theme-color" content="${site.themeColor.dark}">
  ${page.noindex ? '<meta name="robots" content="noindex">' : ''}
  ${THEME_INIT}
  ${page.intro ? INTRO_INIT : ''}
  ${page.noindex ? '' : `<link rel="canonical" href="${url}">`}
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta property="og:title" content="${esc(ogTitle)}">
  <meta property="og:description" content="${esc(page.ogDescription || page.description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${asset('/assets/css/styles.css')}">
  ${each(page.styles, s => `<link rel="stylesheet" href="${asset(s)}">`)}
  ${page.head ? page.head(ctx) : ''}
  ${crumbs}
</head>
<body${page.bodyClass ? ` class="${page.bodyClass}"` : ''}>
<a class="skip" href="#main">Skip to content</a>
${page.intro ? INTRO : ''}
${header(page, ctx)}

<main id="main">
${body}
</main>
${footer(ctx)}

<script src="${asset('/assets/js/config.js')}"></script>
<script src="${asset('/assets/js/main.js')}" defer></script>
${each(page.scripts, s => `<script src="${asset(s)}" defer></script>`)}
</body>
</html>
`;
}
