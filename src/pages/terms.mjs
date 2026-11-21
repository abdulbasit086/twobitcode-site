import { esc } from '../lib/html.mjs';
import { pageHead } from '../lib/components.mjs';

const UPDATED = '21 November 2026';

export default {
  path: '/terms/',
  title: 'Terms of Service',
  description: 'Terms for using the Two Bit Code website and its free tools.',
  crumbs: [['Terms of Service']],

  render: ({ site }) => {
    const mail = `<a href="mailto:${esc(site.email)}">${esc(site.email)}</a>`;
    return `
${pageHead({ crumbs: [['Terms of Service']], title: 'Terms of Service', lead: 'The rules for using this website and the free tools on it.' })}

<section class="section">
  <div class="container legal">
    <p class="updated">Last updated: ${UPDATED}</p>

    <h2>About these terms</h2>
    <p>These terms apply to your use of ${esc(site.url.replace('https://', ''))} and the free tools on it. By using the site you agree to them. If you do not agree, please do not use the site.</p>

    <h2>Client work</h2>
    <p>Information on this site describes our services in general. Any project we take on is covered by a separate written agreement, and that agreement takes priority over anything on this website.</p>

    <h2>Free tools</h2>
    <p>Tools such as Images to PDF are offered free of charge and as they are. We work to keep them reliable, but we do not guarantee they will always be available or error-free. Keep your own copies of anything important, and check the output before you rely on it.</p>
    <p>You are responsible for the files you process and for having the right to use them.</p>

    <h2>Our content</h2>
    <p>The text, design, graphics, code and product screenshots on this site belong to ${esc(site.name)} or are used with permission. You may share links to the site, but please do not copy or reuse its content without asking us first.</p>

    <h2>Acceptable use</h2>
    <p>Do not use the site to break the law, to send spam through the contact form, or to try to disrupt or gain unauthorised access to the site or the services it relies on.</p>

    <h2>Links to other sites</h2>
    <p>Where we link to other websites, we do so for convenience. We are not responsible for their content or how they handle your information.</p>

    <h2>Liability</h2>
    <p>To the extent the law allows, we are not liable for any loss arising from your use of this website or its free tools. Nothing in these terms limits any liability that cannot be limited by law.</p>

    <h2>Changes</h2>
    <p>We may update these terms from time to time. The date at the top shows when they last changed.</p>

    <h2>Contact</h2>
    <p>Questions about these terms can go to ${mail}.</p>
  </div>
</section>`;
  },
};
