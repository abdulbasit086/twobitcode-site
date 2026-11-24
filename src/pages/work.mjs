import { esc, each } from '../lib/html.mjs';
import { finalCta, pageHead, projectVisual } from '../lib/components.mjs';

export default {
  path: '/work/',
  title: 'Work',
  description: 'Products designed and engineered by Two Bit Code: a time tracking platform, a mobile app builder, Attachment Guard and Burmi. SaaS, desktop and mobile apps taken from idea to production.',
  crumbs: [['Work']],

  render: ({ projects }) => `
${pageHead({
  crumbs: [['Work']],
  title: "Ideas We've Turned Into&nbsp;Technology.",
  lead: 'Products we have designed, engineered and launched in-house. Each one started as a rough idea and is now working software.',
})}

<section class="section">
  <div class="container">
    ${each(projects, p => `
    <article class="case" id="${esc(p.slug)}" style="--accent:${esc(p.accent)}">
      <div class="case-visual reveal">${projectVisual(p)}</div>
      <div class="case-body reveal">
        <p class="proj-cat">${esc(p.category)}</p>
        <h2>${esc(p.title)}</h2>
        ${each(p.body, para => `<p>${esc(para)}</p>`)}
        <dl class="facts">${each(p.facts, ([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)}</dl>
        ${p.url ? `<p><a class="more" href="${esc(p.url)}" target="_blank" rel="noopener">Visit ${esc(p.title)} <span class="arrow" aria-hidden="true">↗</span></a></p>` : ''}
      </div>
    </article>`)}
  </div>
</section>

${finalCta({ eyebrow: 'Your product next', title: 'Have an Idea Like&nbsp;These?', label: 'Start a Project' })}`,
};
