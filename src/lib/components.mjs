/* Markup blocks reused across pages. */
import { esc, each, icon, mono } from './html.mjs';

export const arrow = '<span class="arrow" aria-hidden="true">→</span>';

/** Header used at the top of every inner page. */
export function pageHead({ crumbs = [], title, lead }) {
  return `
<section class="page-head">
  <div class="container">
    <nav aria-label="Breadcrumb"><ol class="crumbs">
      <li><a href="/">Home</a></li>
      ${each(crumbs, ([label, href], i) => i === crumbs.length - 1
        ? `<li aria-current="page">${esc(label)}</li>`
        : `<li><a href="${esc(href)}">${esc(label)}</a></li>`)}
    </ol></nav>
    <h1>${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
  </div>
</section>`;
}

/** Preview of a project: browser-framed screenshot or up to three phone screens. */
export function projectVisual(p) {
  const label = p.url ? p.url.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';
  if (Array.isArray(p.phones) && p.phones.length) {
    const shots = p.phones.slice(0, 3);
    return `<div class="proj-visual is-phones"><div class="mock phone-shots n${shots.length}">${each(shots, (src, k) =>
      `<figure class="pf"><img src="${esc(src)}" alt="${esc(p.title)} app screen ${k + 1}" loading="lazy" decoding="async" width="600" height="1300"></figure>`)}</div></div>`;
  }
  return `<div class="proj-visual is-shot"><div class="mock shot"><div class="u-bar"><i></i><i></i><i></i>${label ? `<span class="u-url">${esc(label)}</span>` : ''}</div>
    <img src="${esc(p.image)}" alt="${esc(p.title)} screenshot" loading="lazy" decoding="async" width="1600" height="1000"></div></div>`;
}

/** Card used in the home page's work grid. Links to the project on /work/. */
export function projectCard(p, i) {
  return `
<article class="proj reveal" style="--accent:${esc(p.accent)};--d:${(i % 2) * 0.08}s">
  ${projectVisual(p)}
  <div class="proj-body">
    <p class="proj-cat">${esc(p.category)}</p>
    <h3><a class="stretch" href="/work/#${esc(p.slug)}">${esc(p.title)}</a></h3>
    <p>${esc(p.summary)}</p>
    <ul class="tags">${each(p.tags, t => `<li>${esc(t)}</li>`)}</ul>
  </div>
</article>`;
}

/** Service card used on the home page. */
export function serviceCard(s, i) {
  return `
<article class="svc spot reveal" style="--accent:${esc(s.accent)}">
  <div class="svc-top"><span class="icon">${icon(s.icon)}</span><span class="num">${String(i + 1).padStart(2, '0')}</span></div>
  <h3><a class="stretch" href="/services/#${esc(s.slug)}">${esc(s.title)}</a></h3>
  <p>${esc(s.summary)}</p>
  <ul>${each(s.includes, x => `<li>${esc(x)}</li>`)}</ul>
</article>`;
}

/** Technology columns. */
export function stackGrid(stack) {
  return `<div class="stack">${each(stack, col => `
  <div class="stack-col reveal"><h3>${esc(col.group)}</h3><ul>${each(col.items, x => `<li data-mono="${esc(mono(x))}">${esc(x)}</li>`)}</ul></div>`)}
</div>`;
}

/** Closing call to action shown at the bottom of most pages. */
export function finalCta({ eyebrow = 'Ready when you are', title = 'Your Next Big Idea Deserves Great&nbsp;Engineering.', label = "Let's Build It Together", href = '/contact/' } = {}) {
  return `
<section class="final">
  <div class="container">
    <div class="final-panel reveal">
      <div class="final-bg" aria-hidden="true"></div>
      <p class="eyebrow">${eyebrow}</p>
      <h2>${title}</h2>
      <a href="${href}" class="btn btn-primary btn-lg">${label} ${arrow}</a>
    </div>
  </div>
</section>`;
}
