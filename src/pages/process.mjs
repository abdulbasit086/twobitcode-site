import { esc, each, icon } from '../lib/html.mjs';
import { finalCta, pageHead } from '../lib/components.mjs';

const working = [
  {
    title: 'You see working software early',
    text: 'Every iteration ends with something you can click through, deployed to a staging environment you can open any time. No waiting months for a big reveal.',
    icon: '<rect x="3" y="4" width="18" height="13" rx="2.5"/><path d="M8 21h8M12 17v4M8 10.5l2.5 2.5L16 8"/>',
  },
  {
    title: 'Regular demos and plain language',
    text: 'We walk you through progress on a regular schedule and explain trade-offs without jargon, so decisions stay with you and are made with the full picture.',
    icon: '<path d="M4 5h16v10H9l-5 4V5z"/><path d="M8 9h8M8 12h5"/>',
  },
  {
    title: 'Quality checks on every change',
    text: 'Code reviews and automated tests run before anything is merged. Accessibility and performance get checked as we go rather than patched at the end.',
    icon: '<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  },
  {
    title: 'A clean handover, whenever you want it',
    text: 'Documentation, deployment notes and a walkthrough of the codebase. Whether we keep supporting the product or your own team takes over, nothing is locked away.',
    icon: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  },
];

export default {
  path: '/process/',
  title: 'Process',
  description: 'How Two Bit Code takes a product from idea to launch: discovery, strategy and design, iterative build, launch and ongoing support.',
  crumbs: [['Process']],

  render: ({ process }) => `
${pageHead({
  crumbs: [['Process']],
  title: 'A Clear Path From Concept to&nbsp;Launch.',
  lead: 'A structured process that keeps risk low and momentum high, with you involved at every stage. Here is what happens, and what you get, at each one.',
})}

<section class="section">
  <div class="container">
    <div class="process reveal">
      <div class="steps" role="tablist" aria-label="Process stages">${each(process, (s, i) => `
        <button type="button" role="tab" id="tab-${i + 1}" aria-controls="panel-${i + 1}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''} class="step"><span class="step-n">${s.n}</span><span class="step-t">${esc(s.name)}</span><span class="step-bar"><i></i></span></button>`)}
      </div>
      <div class="panels">${each(process, (s, i) => `
        <div role="tabpanel" id="panel-${i + 1}" aria-labelledby="tab-${i + 1}" class="panel"${i ? ' hidden' : ''}>
          <p class="panel-log">&gt; stage ${s.n}/0${process.length} · ${esc(s.name.toLowerCase())}</p>
          <h2 class="h3">${esc(s.headline)}</h2>
          <p>${esc(s.text)}</p>
          <ul class="deliv">${each(s.deliverables, d => `<li>${esc(d)}</li>`)}</ul>
        </div>`)}
      </div>
    </div>
  </div>
</section>

<section class="section flush-top">
  <div class="container">
    <header class="section-head reveal">
      <p class="eyebrow">Working together</p>
      <h2>What It Is Like to Work With&nbsp;Us.</h2>
      <p class="lead">The process only works if you can see what is happening. These are the habits that make that true on every project.</p>
    </header>
    <div class="cards">${each(working, c => `
      <div class="card reveal"><span class="icon">${icon(c.icon)}</span><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`)}
    </div>
  </div>
</section>

${finalCta({ eyebrow: 'Step one is a conversation', title: 'Start With a Discovery&nbsp;Call.', label: 'Tell Us About Your Idea' })}`,
};
