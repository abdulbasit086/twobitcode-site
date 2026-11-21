import { esc, each, icon } from '../lib/html.mjs';
import { finalCta, pageHead, stackGrid } from '../lib/components.mjs';

export default {
  path: '/services/',
  title: 'Services',
  description: 'Web applications, mobile apps, custom software, AI and automation, UI/UX and cloud engineering. What each service covers and when it is the right fit.',
  crumbs: [['Services']],

  render: ({ services, stack }) => `
${pageHead({
  crumbs: [['Services']],
  title: 'Six Disciplines, One&nbsp;Team.',
  lead: 'We design, build and run digital products end to end. Bring us in for the whole thing or for the one piece you are missing.',
})}

<section class="section">
  <div class="container">
    <nav aria-label="Services on this page"><ul class="jump">${each(services, s =>
      `<li><a href="#${s.slug}">${esc(s.short)}</a></li>`)}</ul></nav>

    ${each(services, (s, i) => `
    <article class="svc-detail" id="${s.slug}" style="--accent:${s.accent}">
      <div class="reveal">
        <div class="svc-top"><span class="icon">${icon(s.icon)}</span><span class="num">${String(i + 1).padStart(2, '0')}</span></div>
        <h2>${esc(s.title)}</h2>
        <p class="lead">${esc(s.summary)}</p>
        <p class="lead">${esc(s.detail)}</p>
      </div>
      <div class="svc-detail-cols reveal">
        <div><h3 class="list-h">What we build</h3><ul class="ticks">${each(s.includes, x => `<li>${esc(x)}</li>`)}</ul></div>
        <div><h3 class="list-h">A good fit when</h3><ul class="ticks">${each(s.fit, x => `<li>${esc(x)}</li>`)}</ul></div>
      </div>
    </article>`)}
  </div>
</section>

<section class="section flush-top" id="stack">
  <div class="container">
    <header class="section-head reveal">
      <p class="eyebrow">Technology</p>
      <h2>The Right Tools for the Right&nbsp;Solution.</h2>
      <p class="lead">We choose technology for your product's needs: performance, budget, your team and long-term maintenance. Never out of habit.</p>
    </header>
    ${stackGrid(stack)}
  </div>
</section>

${finalCta({ eyebrow: 'Not sure which you need?', title: 'Tell Us the Problem. We Will Suggest the&nbsp;Approach.', label: 'Start a Project' })}`,
};
