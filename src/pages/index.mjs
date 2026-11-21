import { esc, each, jsonLd } from '../lib/html.mjs';
import { arrow, finalCta, projectCard, serviceCard } from '../lib/components.mjs';

export default {
  path: '/',
  fullTitle: 'Two Bit Code | Product Engineering Studio for Web, Mobile, AI & Custom Software',
  ogTitle: 'Two Bit Code | From Ideas to Intelligent Digital Products',
  description: 'Two Bit Code is a product engineering studio. We design, engineer and deliver web applications, mobile apps, custom software and AI-powered solutions that help businesses move forward.',
  ogDescription: 'We design, engineer and deliver web apps, mobile apps, custom software and AI solutions.',
  bodyClass: 'has-hero',
  intro: true,
  scripts: ['/assets/js/hero.js'],
  head: ({ site, services }) => jsonLd({
    '@context': 'https://schema.org', '@type': 'ProfessionalService',
    name: site.name, url: site.url + '/', email: site.email, logo: site.url + '/assets/favicon.svg',
    description: 'Product engineering studio: web applications, mobile apps, custom software, AI and automation.',
    serviceType: services.map(s => s.title),
  }),

  render: ({ services, projects, process }) => `
<section class="hero" id="home">
  <div class="hero-bg" aria-hidden="true"><canvas class="hero-canvas"></canvas><div class="hero-video"></div><div class="hero-shade"></div><div class="hero-grain"></div></div>
  <div class="container hero-grid">
    <div class="hero-copy">
      <h1 class="reveal">From Ideas to <span class="grad">Intelligent</span> Digital&nbsp;Products.</h1>
      <p class="hero-lead reveal">We design, engineer, and deliver digital solutions that help businesses move forward. From powerful web applications to mobile experiences and custom software, we turn complex challenges into practical technology.</p>
      <div class="hero-ctas reveal">
        <a href="/contact/" class="btn btn-primary">Start a Project ${arrow}</a>
        <a href="/services/" class="btn btn-ghost">Explore Our Services</a>
      </div>
      <ul class="hero-meta reveal" aria-label="Core capabilities">
        <li>Web</li><li>Mobile</li><li>Custom Software</li><li>AI &amp; Automation</li>
      </ul>
    </div>

    <div class="hero-visual reveal" aria-hidden="true">
      <div class="window editor">
        <div class="window-bar">
          <span class="dots"><i></i><i></i><i></i></span>
          <span class="tab">brief.md</span><span class="tab active">product.ts</span>
        </div>
<pre class="code"><code><span class="ln"><span class="c">// brief → product</span></span><span class="ln"><span class="k">import</span> { discover, design, build } <span class="k">from</span> <span class="s">"@twobitcode/process"</span>;</span><span class="ln"> </span><span class="ln"><span class="k">const</span> product = <span class="k">await</span> <span class="f">build</span>({</span><span class="ln">  <span class="p">idea</span>: <span class="s">"Booking platform for clinics"</span>,</span><span class="ln">  <span class="p">platforms</span>: [<span class="s">"web"</span>, <span class="s">"ios"</span>, <span class="s">"android"</span>],</span><span class="ln">  <span class="p">ai</span>: { <span class="p">assistant</span>: <span class="n">true</span>, <span class="p">automations</span>: <span class="n">4</span> },</span><span class="ln">  <span class="p">architecture</span>: <span class="s">"scalable"</span>,</span><span class="ln">});</span><span class="ln"> </span><span class="ln"><span class="k">await</span> product.<span class="f">ship</span>(); <span class="c">// ✓ live in production</span><span class="caret"></span></span></code></pre>
      </div>

      <div class="float card-pipeline">
        <div class="float-head"><span>Project pipeline</span><span class="tag">live</span></div>
        <ol class="pipe">
          <li><i></i>Discover</li>
          <li><i></i>Design</li>
          <li><i></i>Build</li>
          <li><i></i>Launch</li>
        </ol>
        <div class="bar"><span></span></div>
      </div>

      <div class="float card-deploy">
        <div class="float-head"><span>Build checks</span><span class="ok">● passing</span></div>
        <ul class="checks">
          <li><b>✓</b> Unit &amp; integration tests</li>
          <li><b>✓</b> Accessibility audit</li>
          <li><b>✓</b> Preview deployed</li>
        </ul>
        <svg class="spark" viewBox="0 0 160 36" preserveAspectRatio="none"><path d="M0 28 L16 24 L32 26 L48 18 L64 20 L80 12 L96 15 L112 8 L128 10 L144 5 L160 6" fill="none" stroke="url(#sg)" stroke-width="1.5"/><defs><linearGradient id="sg" x1="0" x2="1"><stop stop-color="#5b8cff"/><stop offset="1" stop-color="#45e1f7"/></linearGradient></defs></svg>
      </div>
    </div>
  </div>

  <div class="marquee" aria-hidden="true">
    <div class="marquee-track">
      ${(() => { const m = ['Web Applications', 'SaaS Platforms', 'iOS &amp; Android', 'Flutter', 'LLM Integrations', 'Workflow Automation', 'APIs &amp; Integrations', 'Cloud Infrastructure', 'MVPs', 'Legacy Modernization'].map(x => `<span>${x}</span>`).join(''); return m + m; })()}
    </div>
  </div>
</section>

<section class="statement" aria-label="Our philosophy">
  <div class="container">
    <p class="eyebrow">Our philosophy</p>
    <p class="statement-text" data-words>We don't just write code. We understand problems, engineer solutions, and build products that create <em>real value.</em></p>
  </div>
</section>

<section class="section">
  <div class="container">
    <header class="section-head split reveal">
      <div>
        <p class="eyebrow">What we do</p>
        <h2>Technology Built Around Your&nbsp;Business.</h2>
        <p class="lead">Six disciplines, one team. Product thinking and engineering depth in the same room, from the first sketch to the production server.</p>
      </div>
      <a class="more" href="/services/">All services ${arrow}</a>
    </header>
    <div class="services">${each(services, serviceCard)}</div>
  </div>
</section>

<section class="section">
  <div class="container">
    <header class="section-head split reveal">
      <div>
        <p class="eyebrow">Selected work</p>
        <h2>Ideas We've Turned Into&nbsp;Technology.</h2>
        <p class="lead">Products we have designed and engineered in-house, each one taken from a rough idea to working software.</p>
      </div>
      <a class="more" href="/work/">See the work ${arrow}</a>
    </header>
    <div class="projects">${each(projects, projectCard)}</div>
  </div>
</section>

<section class="section">
  <div class="container">
    <header class="section-head split reveal">
      <div>
        <p class="eyebrow">Our approach</p>
        <h2>A Clear Path From Concept to&nbsp;Launch.</h2>
        <p class="lead">A structured process that keeps risk low and momentum high, with you involved at every stage.</p>
      </div>
      <a class="more" href="/process/">How we work ${arrow}</a>
    </header>
    <ol class="steps-strip reveal">${each(process, s => `
      <li><span class="step-n num">${s.n}</span><h3>${esc(s.name)}</h3><p>${esc(s.headline)}</p></li>`)}
    </ol>
  </div>
</section>

${finalCta()}`,
};
