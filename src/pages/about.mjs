import { esc, each } from '../lib/html.mjs';
import { arrow, finalCta, pageHead } from '../lib/components.mjs';

export default {
  path: '/about/',
  title: 'About',
  description: 'Two Bit Code is a product engineering studio that designs and builds web apps, mobile apps, custom software and AI tools. How we think and what we care about.',
  crumbs: [['About']],

  render: ({ site, principles, projects }) => `
${pageHead({
  crumbs: [['About']],
  title: 'More Than Development. A Technology&nbsp;Partner.',
  lead: 'We partner with founders and teams who want more than a vendor: people who care about the outcome as much as they do, and say so when something should be built differently.',
})}

<section class="section">
  <div class="container about-intro">
    <div class="reveal">
      <p class="eyebrow">Who we are</p>
      <h2>A Small Studio That Builds Its Own Products&nbsp;Too.</h2>
    </div>
    <div class="prose reveal">
      <p>Two Bit Code is a product engineering studio. We design and build web applications, mobile apps, custom business software and AI-powered tools, and we look after them once they are live.</p>
      <p>We also run products of our own. ${esc(projects.map(p => p.title).slice(0, -1).join(', '))} and ${esc(projects.at(-1).title)} were all designed and engineered in-house, so we know what it takes to ship something and keep it running, not just to write the code for it.</p>
      <p>Clients work directly with the people building their product. There are no account managers in between, and every inquiry is read and answered by an engineer.</p>
    </div>
  </div>
</section>

<section class="section flush-top">
  <div class="container why">
    <div class="why-intro reveal">
      <p class="eyebrow">What we care about</p>
      <h2>How We Make Decisions.</h2>
      <p class="lead">Six principles we hold ourselves to, on every project, whatever its size.</p>
    </div>
    <ol class="why-list">${each(principles, (p, i) => `
      <li class="reveal"><span class="idx">${String(i + 1).padStart(2, '0')}</span><div><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div></li>`)}
    </ol>
  </div>
</section>

${site.team.length ? `
<section class="section flush-top">
  <div class="container">
    <header class="section-head reveal"><p class="eyebrow">Team</p><h2>The People You Will Work&nbsp;With.</h2></header>
    <ul class="team">${each(site.team, m => `
      <li class="reveal">${m.photo ? `<img src="${esc(m.photo)}" alt="" loading="lazy" width="400" height="400">` : ''}<h3>${esc(m.name)}</h3><p>${esc(m.role)}</p></li>`)}
    </ul>
  </div>
</section>` : ''}

<section class="section flush-top">
  <div class="container">
    <div class="tool-band reveal">
      <div>
        <h3>We give some things away, too</h3>
        <p>Our Images to PDF converter is free, needs no sign-up, and runs entirely in your browser so your files never leave your device.</p>
      </div>
      <a href="/image-to-pdf/" class="btn btn-ghost">Try Images to PDF ${arrow}</a>
    </div>
  </div>
</section>

${finalCta()}`,
};
