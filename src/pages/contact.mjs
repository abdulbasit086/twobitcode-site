import { esc, each, jsonLd } from '../lib/html.mjs';
import { pageHead } from '../lib/components.mjs';

const serviceOptions = ['Web Application', 'Mobile Application', 'Custom Software', 'AI & Automation', 'UI/UX Design', 'Cloud & Infrastructure', 'Something Else'];
const budgets = ['Under $5,000', '$5,000 – $15,000', '$15,000 – $50,000', '$50,000+'];

export default {
  path: '/contact/',
  title: 'Contact',
  description: 'Tell us about your idea. Send a project inquiry to Two Bit Code and an engineer will get back to you personally.',
  crumbs: [['Contact']],
  head: ({ faqs }) => jsonLd({
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }),

  render: ({ site, faqs }) => `
${pageHead({
  crumbs: [['Contact']],
  title: "Have an Idea? Let's Build Something That&nbsp;Matters.",
  lead: "Whether you're starting from scratch, improving an existing product, or looking for a technology partner, we'd love to hear what you're working on.",
})}

<section class="section">
  <div class="container contact">
    <div class="contact-intro reveal">
      <p class="eyebrow">What happens next</p>
      <ol class="next">
        <li><span>1</span><div><b>Tell us about your idea</b><p>A few lines is enough. No technical spec required.</p></div></li>
        <li><span>2</span><div><b>We get back to you personally</b><p>A real engineer reads every inquiry and replies.</p></div></li>
        <li><span>3</span><div><b>Discovery call</b><p>We talk through goals, scope and the best way forward.</p></div></li>
      </ol>
      <p class="direct">Prefer email? <a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p>
    </div>

    <div class="form-card reveal">
      <form id="contact-form" novalidate data-email="${esc(site.email)}">
        <div class="row">
          <div class="field"><label for="f-name">Full name <em>*</em></label><input id="f-name" name="name" type="text" autocomplete="name" required maxlength="100" aria-describedby="e-name"><p class="err" id="e-name"></p></div>
          <div class="field"><label for="f-email">Business email <em>*</em></label><input id="f-email" name="email" type="email" autocomplete="email" required maxlength="160" aria-describedby="e-email"><p class="err" id="e-email"></p></div>
        </div>
        <div class="row">
          <div class="field"><label for="f-phone">Phone / WhatsApp <span>optional</span></label><input id="f-phone" name="phone" type="tel" autocomplete="tel" maxlength="30" aria-describedby="e-phone"><p class="err" id="e-phone"></p></div>
          <div class="field"><label for="f-company">Company / Organization <span>optional</span></label><input id="f-company" name="company" type="text" autocomplete="organization" maxlength="120"></div>
        </div>
        <div class="row">
          <div class="field"><label for="f-service">What do you need? <em>*</em></label>
            <select id="f-service" name="service" required aria-describedby="e-service">
              <option value="">Select a service</option>
              ${each(serviceOptions, o => `<option>${esc(o)}</option>`)}
            </select><p class="err" id="e-service"></p></div>
          <div class="field"><label for="f-budget">Estimated budget <span>optional</span></label>
            <select id="f-budget" name="budget">
              <option value="">Not sure yet</option>
              ${each(budgets, o => `<option>${esc(o)}</option>`)}
            </select></div>
        </div>
        <div class="field"><label for="f-message">Tell us about your idea <em>*</em></label><textarea id="f-message" name="message" rows="5" required minlength="20" maxlength="4000" aria-describedby="e-message c-message" placeholder="What are you building, who is it for, and where are you today?"></textarea>
          <div class="field-foot"><p class="err" id="e-message"></p><span class="count" id="c-message">0 / 4000</span></div></div>

        <div class="hp" aria-hidden="true"><label for="f-website">Website</label><input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>

        <div class="form-alert" role="alert" hidden></div>
        <button type="submit" class="btn btn-primary btn-block"><span class="btn-label">Send Project Inquiry</span><span class="spinner" aria-hidden="true"></span></button>
        <p class="form-note">We only use your details to reply to your inquiry. See our <a href="/privacy/">privacy policy</a>.</p>
      </form>

      <div class="form-success" hidden tabindex="-1">
        <div class="tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
        <h2 class="h3">Inquiry received.</h2>
        <p>Thanks for reaching out. We'll read through your idea and get back to you personally.</p>
        <button type="button" class="btn btn-ghost js-reset">Send another inquiry</button>
      </div>
    </div>
  </div>
</section>

<section class="section flush-top">
  <div class="container">
    <header class="section-head reveal">
      <p class="eyebrow">Questions</p>
      <h2>Before You&nbsp;Ask.</h2>
    </header>
    <div class="faq reveal">${each(faqs, f => `
      <details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)}
    </div>
  </div>
</section>`,
};
