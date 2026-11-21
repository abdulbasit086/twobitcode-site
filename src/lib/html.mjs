/* Small helpers shared by the layout and pages. */

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escape text for use in HTML content or attribute values. */
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ESC[c]);

/** Join an array of HTML strings produced by a mapper. */
export const each = (list, fn) => (list || []).map(fn).join('');

/** Stroke icon in a 24×24 box (the site's icon style). */
export const icon = (paths, cls = '') =>
  `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;

/** Two-letter monogram used on the tech stack chips. */
export const mono = s => s.replace(/[^A-Za-z0-9]/g, '').slice(0, 2);

/** Serialize JSON-LD safely inside a <script> element. */
export const jsonLd = data =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
