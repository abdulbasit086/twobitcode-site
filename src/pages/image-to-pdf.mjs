import { jsonLd } from '../lib/html.mjs';
import { pageHead } from '../lib/components.mjs';

export default {
  path: '/image-to-pdf/',
  fullTitle: 'Images to PDF Converter: Free & Private | Two Bit Code',
  ogTitle: 'Images to PDF Converter | Two Bit Code',
  description: 'Combine any number of pictures into a single PDF: JPG, PNG, WebP, HEIC, TIFF, GIF, BMP, SVG and more. Free, no sign-up, and your files never leave your device.',
  ogDescription: 'Turn any number of pictures into one PDF, right in your browser. Free and private.',
  crumbs: [['Images to PDF']],
  styles: ['/assets/css/image-to-pdf.css'],
  scripts: ['/assets/js/image-to-pdf.js'],
  head: ({ site }) => jsonLd({
    '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Images to PDF Converter',
    url: site.url + '/image-to-pdf/', applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@type': 'Organization', name: site.name, url: site.url + '/' },
  }),

  render: () => `
${pageHead({
  crumbs: [['Images to PDF']],
  title: 'Images to <span class="grad">PDF</span>',
  lead: 'Combine as many pictures as you like into one PDF. Drop them in, put them in order, and download. It all happens in your browser, so your files never leave your device.',
})}

<section class="section itp-page">
  <div class="container">
    <div class="form-card itp">
      <label class="drop" id="drop">
        <input id="file-input" type="file" multiple accept="image/*,.heic,.heif,.tif,.tiff,.avif,.jfif,.bmp,.ico,.svg">
        <span class="drop-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="1.6"/><path d="M21 15.5l-4.5-4.5L8 19.5"/></svg></span>
        <strong>Drop images here or <u>browse</u></strong>
        <p>Add as many as you want.<span class="paste-hint"> You can also paste with Ctrl+V.</span></p>
        <small>JPG · PNG · WebP · HEIC · TIFF · GIF · BMP · SVG · AVIF</small>
      </label>

      <div class="itp-bar" id="bar" hidden>
        <p class="itp-count" id="count" aria-live="polite"></p>
        <div class="itp-tools">
          <button type="button" class="itp-chip" id="add-more"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>Add more</button>
          <button type="button" class="itp-chip" id="sort-name"><svg viewBox="0 0 24 24"><path d="M4 7h10M4 12h7M4 17h4M17 5v14M14 16l3 3 3-3"/></svg>Sort by name</button>
          <button type="button" class="itp-chip" id="clear-all"><svg viewBox="0 0 24 24"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>Clear all</button>
        </div>
      </div>

      <ol class="itp-grid" id="grid" aria-label="Images, in PDF page order"></ol>

      <div class="itp-opts">
        <div class="field">
          <label for="o-size">Page size</label>
          <select id="o-size">
            <option value="a4" selected>A4</option>
            <option value="letter">US Letter</option>
            <option value="legal">US Legal</option>
            <option value="fit">Same as image</option>
          </select>
        </div>
        <div class="field">
          <label for="o-orient">Orientation</label>
          <select id="o-orient">
            <option value="auto" selected>Auto (per image)</option>
            <option value="portrait">Portrait</option>
            <option value="landscape">Landscape</option>
          </select>
        </div>
        <div class="field">
          <label for="o-margin">Margin</label>
          <select id="o-margin">
            <option value="0">None</option>
            <option value="18" selected>Small</option>
            <option value="36">Medium</option>
            <option value="72">Large</option>
          </select>
        </div>
        <div class="field">
          <label for="o-quality">Quality</label>
          <select id="o-quality">
            <option value="best">Best (larger file)</option>
            <option value="balanced" selected>Balanced</option>
            <option value="small">Smallest file</option>
          </select>
        </div>
        <div class="field field-name">
          <label for="o-name">File name</label>
          <div class="name-wrap"><input id="o-name" type="text" value="images" maxlength="120" spellcheck="false" autocomplete="off"><span>.pdf</span></div>
        </div>
      </div>

      <div class="itp-go">
        <button type="button" class="btn btn-primary btn-lg" id="convert" disabled>
          <svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 11v6M9 14l3 3 3-3"/></svg>
          <span id="convert-label">Convert to PDF</span>
        </button>
        <div class="itp-progress">
          <div class="itp-track" aria-hidden="true"><i id="bar-fill"></i></div>
          <p class="itp-status" id="status" role="status">Add some images to get started.</p>
        </div>
        <a class="btn btn-ghost itp-again" id="again" hidden>Download again</a>
      </div>
    </div>

    <ul class="itp-points">
      <li><svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg><div><h3>Private by design</h3><p>Nothing is uploaded. Your images are processed on your own device and are gone when you close the tab.</p></div></li>
      <li><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h10"/></svg><div><h3>Any format, any amount</h3><p>Mix JPG, PNG, iPhone HEIC, multi-page TIFF, WebP and more in one go. Drag tiles to set the page order.</p></div></li>
      <li><svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg><div><h3>Free, no sign-up</h3><p>No watermarks, no accounts, no limits on pages. Works on phones, tablets and desktops.</p></div></li>
    </ul>

    <div class="itp-cta">
      <p><strong>Need a custom tool for your business?</strong>We build web apps, automations and internal tools like this one, made to fit how your team works.</p>
      <a href="/contact/" class="btn btn-primary">Start a Project <span class="arrow" aria-hidden="true">→</span></a>
    </div>
  </div>
</section>

<template id="tile-tpl">
  <li class="tile loading" draggable="true">
    <span class="tile-num"></span>
    <div class="thumb"><img alt="" draggable="false"><span class="spin" aria-hidden="true"></span><p class="tile-err"></p></div>
    <div class="meta"><p class="name"></p><p class="sub"></p></div>
    <div class="acts">
      <button type="button" data-act="left" aria-label="Move earlier" title="Move earlier"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>
      <button type="button" data-act="rotate" aria-label="Rotate 90°" title="Rotate 90°"><svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/></svg></button>
      <button type="button" data-act="right" aria-label="Move later" title="Move later"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
      <button type="button" data-act="remove" aria-label="Remove" title="Remove"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>
  </li>
</template>`,
};
