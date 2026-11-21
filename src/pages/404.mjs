import { arrow } from '../lib/components.mjs';

export default {
  path: '/404.html',
  title: 'Page not found',
  description: 'The page you were looking for does not exist.',
  noindex: true,

  render: () => `
<section class="not-found">
  <div class="container">
    <p class="code-404">&gt; 404 · page not found</p>
    <h1>This Page Doesn't&nbsp;Exist.</h1>
    <p class="lead">The link may be old, or the address may have a typo. These are good places to pick up from:</p>
    <div class="hero-ctas">
      <a href="/" class="btn btn-primary">Back to home ${arrow}</a>
      <a href="/services/" class="btn btn-ghost">Services</a>
      <a href="/work/" class="btn btn-ghost">Work</a>
      <a href="/contact/" class="btn btn-ghost">Contact</a>
    </div>
  </div>
</section>`,
};
