import { esc } from '../lib/html.mjs';
import { pageHead } from '../lib/components.mjs';

const UPDATED = '21 November 2026';

export default {
  path: '/privacy/',
  title: 'Privacy Policy',
  description: 'What information the Two Bit Code website collects, why, who it is shared with, and how to ask us to change or delete it.',
  crumbs: [['Privacy Policy']],

  render: ({ site }) => {
    const mail = `<a href="mailto:${esc(site.email)}">${esc(site.email)}</a>`;
    return `
${pageHead({ crumbs: [['Privacy Policy']], title: 'Privacy Policy', lead: 'The short version: we collect what you send us through the contact form, use it to reply, and do not track you around the web.' })}

<section class="section">
  <div class="container legal">
    <p class="updated">Last updated: ${UPDATED}</p>

    <h2>Who we are</h2>
    <p>This website is run by ${esc(site.name)} ("we", "us"). If you have any question about this policy or your information, email ${mail}.</p>

    <h2>Information you send us</h2>
    <p>When you use the contact form we receive the details you enter: your name, email address, and optionally your phone number, company, the service you are interested in, your budget range and your message. We also receive the address of the page you sent the form from.</p>
    <p>If you email us directly, we receive your email address and whatever you include in the message.</p>
    <p>We use this information only to reply to you, to discuss and plan any work you ask us about, and to keep a record of that conversation. We do not add you to a mailing list and we do not sell or rent your information.</p>

    <h2>Services that process it for us</h2>
    <ul>
      <li><strong>Web3Forms</strong> receives contact form submissions and delivers them to our inbox by email.</li>
      <li><strong>Our email provider</strong> stores the messages we send and receive.</li>
      <li><strong>Our web server</strong>, run by our hosting provider, serves this website and keeps standard server logs, such as IP addresses and the pages requested, for security and reliability.</li>
      <li><strong>Google Fonts</strong> serves the typefaces used on this site, so your browser connects to Google when a page loads.</li>
      <li><strong>cdnjs (Cloudflare) and jsDelivr</strong> serve the open-source code libraries our Images to PDF tool loads when you use it.</li>
    </ul>
    <p>Each of these providers handles data under its own privacy policy.</p>

    <h2>Images to PDF tool</h2>
    <p>Images you add to the converter are processed entirely in your browser. They are not uploaded to us or to anyone else, and they are gone when you close the tab.</p>

    <h2>Cookies and tracking</h2>
    <p>We do not use advertising or analytics cookies, and we do not run tracking scripts. The site stores two small settings in your browser: your light or dark theme choice, and a note that you have already seen the opening animation during this visit. Neither is sent to us.</p>

    <h2>How long we keep it</h2>
    <p>We keep inquiry emails for as long as we need them to handle your inquiry and any work that follows from it. You can ask us to delete them at any time.</p>

    <h2>Your choices</h2>
    <p>You can ask us what information we hold about you, ask us to correct it, or ask us to delete it. Email ${mail} and we will reply as soon as we can.</p>

    <h2>Changes to this policy</h2>
    <p>If we change how we handle information, we will update this page and the date at the top.</p>
  </div>
</section>`;
  },
};
