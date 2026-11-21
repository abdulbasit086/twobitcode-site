/* =========================================================
   Runtime settings read by the browser.
   Page content (services, projects, contact email) lives in src/site.mjs.
   ========================================================= */
window.SITE_CONFIG = {
  // Optional home hero background video (MP4/WebM, ~5–10 MB, 1080p), shown in grayscale and
  // tinted by the hero's colour field. Use footage you own or that is licensed for commercial use.
  // Leave empty to use the animated light field only.
  heroVideo: '', // e.g. '/assets/hero.mp4'

  form: {
    // Where the contact form POSTs (JSON). Web3Forms emails each submission to the address
    // registered with the access key. Leave endpoint empty to show an "email us" message instead.
    endpoint: 'https://api.web3forms.com/submit',
    extraFields: { access_key: '790c89eb-9fc1-4296-b2fe-d02d270f3865', subject: 'New project inquiry: twobitcode.com', from_name: 'Two Bit Code website' },
    minFillMs: 2500, // submissions faster than this are treated as bots
    timeoutMs: 15000,
  },
};
