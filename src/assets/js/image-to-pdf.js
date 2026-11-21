/* Images to PDF: converts images to a single PDF entirely in the browser. */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);

  /* =========================================================
     Images to PDF
     ========================================================= */
  // Libraries load on demand: jsPDF on first convert, HEIC/TIFF decoders only when such a file shows up.
  const LIB = {
    jspdf: 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js',
    heic: 'https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js',
    pako: 'https://cdn.jsdelivr.net/npm/pako@1.0.11/dist/pako.min.js',
    utif: 'https://cdn.jsdelivr.net/npm/utif@3.1.0/UTIF.js',
  };
  const PAGE = { a4: [595.28, 841.89], letter: [612, 792], legal: [612, 1008] };
  const QUALITY = {
    best: { maxSide: 6000, q: 0.95 },
    balanced: { maxSide: 2480, q: 0.85 },
    small: { maxSide: 1600, q: 0.7 },
  };
  const MAX_AREA = 16e6; // stay under mobile Safari's canvas limit

  const scripts = {};
  const loadScript = src => scripts[src] || (scripts[src] = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = resolve;
    s.onerror = () => { delete scripts[src]; s.remove(); reject(new Error('Could not load a required component. Check your connection and try again.')); };
    document.head.appendChild(s);
  }));

  const els = {
    drop: $('#drop'), input: $('#file-input'), grid: $('#grid'), bar: $('#bar'), count: $('#count'),
    addMore: $('#add-more'), sort: $('#sort-name'), clear: $('#clear-all'),
    size: $('#o-size'), orient: $('#o-orient'), margin: $('#o-margin'), quality: $('#o-quality'), name: $('#o-name'),
    convert: $('#convert'), convertLabel: $('#convert-label'), fill: $('#bar-fill'), status: $('#status'), again: $('#again'),
    tpl: $('#tile-tpl'),
  };

  /** @type {{id:number,file:Blob,name:string,size:number,ext:string,vector:boolean,status:'loading'|'ready'|'error',error?:string,blob?:Blob,w?:number,h?:number,thumb?:string,rotation:number}[]} */
  const items = [];
  let uid = 0;
  let busy = false;
  let pdfUrl = null;
  let queue = Promise.resolve();

  const tick = () => new Promise(r => setTimeout(r, 0));
  const fmtSize = b => b < 1024 ? b + ' B' : b < 1048576 ? (b / 1024).toFixed(0) + ' KB' : (b / 1048576).toFixed(1) + ' MB';
  const extOf = f => { const m = /\.([a-z0-9]{1,5})$/i.exec(f.name || ''); return m ? m[1].toUpperCase() : (f.type.split('/')[1] || 'IMG').toUpperCase(); };
  // Synchronous toDataURL on purpose: canvas.toBlob / convertToBlob wait for browser idle time
  // (up to ~1 s per call when the tab is busy or in the background), which adds up fast with many images.
  function dataUrlToBlob(url) {
    const [head, b64] = url.split(',');
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: head.slice(5, head.indexOf(';')) });
  }

  function decode(blob) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => resolve({ img, url });
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('decode')); };
      img.src = url;
    });
  }
  const dims = img => {
    const w = img.naturalWidth, h = img.naturalHeight;
    if (w && h) return [w, h];
    return [1200, 1200]; // SVG without intrinsic size
  };

  // Formats browsers can't always decode natively: detect by file signature, not just the extension.
  async function sniff(file) {
    const b = new Uint8Array(await file.slice(0, 16).arrayBuffer());
    const str = (o, l) => String.fromCharCode(...b.slice(o, o + l));
    if ((b[0] === 0x49 && b[1] === 0x49 && b[2] === 0x2a && b[3] === 0) || (b[0] === 0x4d && b[1] === 0x4d && b[2] === 0 && b[3] === 0x2a)) return 'tiff';
    if (str(4, 4) === 'ftyp' && /^(heic|heix|hevc|hevx|heim|heis|mif1|msf1)$/.test(str(8, 4))) return 'heic';
    if (/\.(heic|heif)$/i.test(file.name || '')) return 'heic';
    if (/\.(tiff?)$/i.test(file.name || '')) return 'tiff';
    return 'other';
  }

  async function heicToBlobs(file) {
    await loadScript(LIB.heic);
    const out = await window.heic2any({ blob: file, toType: 'image/jpeg', quality: 0.92 });
    return Array.isArray(out) ? out : [out];
  }

  async function tiffToBlobs(file) {
    await loadScript(LIB.pako);
    await loadScript(LIB.utif);
    const buf = await file.arrayBuffer();
    const pages = window.UTIF.decode(buf).filter(ifd => ifd.t256 && ifd.t257);
    if (!pages.length) throw new Error('No readable pages in this TIFF.');
    const blobs = [];
    const c = document.createElement('canvas');
    for (const ifd of pages) {
      window.UTIF.decodeImage(buf, ifd);
      const rgba = window.UTIF.toRGBA8(ifd);
      c.width = ifd.width; c.height = ifd.height;
      c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(rgba.buffer, rgba.byteOffset, rgba.byteLength), ifd.width, ifd.height), 0, 0);
      blobs.push(dataUrlToBlob(c.toDataURL('image/png')));
      await tick();
    }
    c.width = c.height = 0;
    return blobs;
  }

  async function makeThumb(img) {
    const [w, h] = dims(img);
    const k = Math.min(1, 360 / Math.max(w, h));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.8);
  }

  function newItem(file, name, ext) {
    return {
      id: ++uid, file, name: name || file.name || 'pasted-image', size: file.size, ext: ext || extOf(file),
      vector: file.type === 'image/svg+xml' || /\.svg$/i.test(file.name || ''),
      status: 'loading', rotation: 0,
    };
  }

  async function finish(item, blob, decoded) {
    const d = decoded || await decode(blob);
    try {
      item.blob = blob;
      [item.w, item.h] = dims(d.img);
      item.thumb = await makeThumb(d.img);
      item.status = 'ready';
    } finally {
      URL.revokeObjectURL(d.url);
    }
  }

  async function prepare(item) {
    if (!items.includes(item)) return; // removed while queued
    try {
      const native = await decode(item.file).catch(() => null);
      if (native) {
        await finish(item, item.file, native);
      } else {
        const kind = await sniff(item.file);
        let blobs;
        if (kind === 'tiff') blobs = await tiffToBlobs(item.file);
        else if (kind === 'heic') blobs = await heicToBlobs(item.file);
        else throw new Error("This file isn't an image your browser can read.");
        await finish(item, blobs[0]);
        if (blobs.length > 1 && items.includes(item)) {
          const extra = blobs.slice(1).map((b, i) => newItem(b, `${item.name} (page ${i + 2})`, item.ext));
          items.splice(items.indexOf(item) + 1, 0, ...extra);
          render();
          for (let i = 0; i < extra.length; i++) await finish(extra[i], blobs[i + 1]);
        }
      }
    } catch (err) {
      item.status = 'error';
      item.error = err && err.message && err.message !== 'decode' ? err.message : "Couldn't read this image.";
    }
    render();
  }

  function addFiles(list) {
    const files = [...list].filter(f => f && f.size > 0);
    if (!files.length) return;
    clearResult();
    for (const f of files) {
      const item = newItem(f);
      items.push(item);
      queue = queue.then(() => prepare(item));
    }
    render();
    setStatus(`Reading ${files.length} image${files.length > 1 ? 's' : ''}…`);
  }

  /* ---------- rendering ---------- */
  function tileFor(item, index) {
    const li = els.tpl.content.firstElementChild.cloneNode(true);
    li.dataset.id = item.id;
    li.className = 'tile ' + item.status;
    li.querySelector('.tile-num').textContent = index + 1;
    li.querySelector('.name').textContent = item.name;
    li.querySelector('.name').title = item.name;
    li.querySelector('.sub').textContent = item.status === 'ready'
      ? `${item.ext} · ${item.w}×${item.h} · ${fmtSize(item.size)}`
      : `${item.ext} · ${fmtSize(item.size)}`;
    const img = li.querySelector('img');
    if (item.thumb) {
      img.src = item.thumb;
      const r = item.rotation;
      let t = 1;
      if (r % 180 !== 0) {
        // the thumb box is 3:4; shrink a quarter-turned image so its rotated bounds still fit
        const s = Math.min(3 / item.w, 4 / item.h);
        t = Math.min(1, 3 / (item.h * s), 4 / (item.w * s));
      }
      img.style.transform = `rotate(${r}deg) scale(${t})`;
    }
    li.querySelector('.tile-err').textContent = item.error || '';
    li.querySelector('[data-act="left"]').disabled = busy || index === 0;
    li.querySelector('[data-act="right"]').disabled = busy || index === items.length - 1;
    li.querySelector('[data-act="rotate"]').disabled = busy || item.status !== 'ready';
    li.querySelector('[data-act="remove"]').disabled = busy;
    li.querySelectorAll('.acts button').forEach(b => b.setAttribute('aria-label', `${b.title}: ${item.name}`));
    return li;
  }

  function render() {
    const frag = document.createDocumentFragment();
    items.forEach((it, i) => frag.appendChild(tileFor(it, i)));
    els.grid.replaceChildren(frag);

    const ready = items.filter(i => i.status === 'ready');
    const loading = items.filter(i => i.status === 'loading').length;
    const bad = items.filter(i => i.status === 'error').length;
    els.bar.hidden = items.length === 0;
    const total = ready.reduce((s, i) => s + i.size, 0);
    els.count.innerHTML = '';
    if (items.length) {
      const b = document.createElement('b');
      b.textContent = `${ready.length} image${ready.length === 1 ? '' : 's'}`;
      els.count.append(b, ` · ${fmtSize(total)}`);
      if (loading) els.count.append(` · reading ${loading}…`);
      if (bad) { const s = document.createElement('span'); s.className = 'bad'; s.textContent = ` · ${bad} skipped`; els.count.append(s); }
    }
    els.sort.disabled = els.clear.disabled = busy;
    els.convert.disabled = busy || (ready.length === 0 && loading === 0);
    els.convertLabel.textContent = ready.length > 0 ? `Convert ${ready.length} image${ready.length === 1 ? '' : 's'} to PDF` : 'Convert to PDF';

    if (!busy && !pdfUrl) {
      if (!items.length) setStatus('Add some images to get started.');
      else if (loading) setStatus(`Reading images… ${items.length - loading} of ${items.length}`);
      else if (ready.length) setStatus(`Ready. Drag tiles to reorder, then convert.${bad ? ` ${bad} file${bad > 1 ? 's' : ''} couldn't be read and will be skipped.` : ''}`);
      else setStatus("None of these files could be read as images.", 'bad');
    }
  }

  function setStatus(text, kind) {
    els.status.textContent = text;
    els.status.className = 'itp-status' + (kind ? ' ' + kind : '');
  }
  const setProgress = p => { els.fill.style.width = Math.round(p * 100) + '%'; };
  function clearResult() {
    if (pdfUrl) { URL.revokeObjectURL(pdfUrl); pdfUrl = null; }
    els.again.hidden = true;
    setProgress(0);
  }

  function removeItem(item) {
    items.splice(items.indexOf(item), 1);
  }
  function move(from, to) {
    if (to < 0 || to >= items.length || from === to) return;
    const [it] = items.splice(from, 1);
    items.splice(to, 0, it);
  }
  const byId = id => items.find(i => i.id === Number(id));

  /* ---------- input: picker, drop, paste ---------- */
  els.input.addEventListener('change', () => { addFiles(els.input.files); els.input.value = ''; });
  els.addMore.addEventListener('click', () => els.input.click());

  const hasFiles = e => e.dataTransfer && [...e.dataTransfer.types].includes('Files');
  let dragDepth = 0;
  addEventListener('dragenter', e => { if (hasFiles(e)) { dragDepth++; els.drop.classList.add('over'); } });
  addEventListener('dragleave', e => { if (hasFiles(e) && --dragDepth <= 0) { dragDepth = 0; els.drop.classList.remove('over'); } });
  addEventListener('dragover', e => { if (hasFiles(e)) { e.preventDefault(); e.dataTransfer.dropEffect = busy ? 'none' : 'copy'; } });
  addEventListener('drop', e => {
    if (!hasFiles(e)) return;
    e.preventDefault(); // never let the browser navigate to a dropped file
    dragDepth = 0;
    els.drop.classList.remove('over');
    if (!busy) addFiles(e.dataTransfer.files);
  });
  addEventListener('paste', e => {
    if (busy || e.target === els.name) return;
    const files = [...(e.clipboardData?.items || [])].filter(i => i.kind === 'file').map(i => i.getAsFile()).filter(Boolean);
    if (files.length) { e.preventDefault(); addFiles(files); }
  });

  /* ---------- tile actions + drag to reorder ---------- */
  els.grid.addEventListener('click', e => {
    const btn = e.target.closest('button[data-act]');
    if (!btn || busy) return;
    const item = byId(btn.closest('.tile').dataset.id);
    if (!item) return;
    const i = items.indexOf(item);
    const act = btn.dataset.act;
    if (act === 'left') move(i, i - 1);
    else if (act === 'right') move(i, i + 1);
    else if (act === 'rotate') item.rotation = (item.rotation + 90) % 360;
    else if (act === 'remove') removeItem(item);
    clearResult();
    render();
    // keep keyboard focus on the same control after re-render
    const tile = els.grid.querySelector(`.tile[data-id="${item.id}"]`);
    const next = tile && tile.querySelector(`[data-act="${act}"]`);
    if (next && !next.disabled) next.focus();
  });

  let dragId = null;
  const clearMarks = () => els.grid.querySelectorAll('.before, .after').forEach(t => t.classList.remove('before', 'after'));
  els.grid.addEventListener('dragstart', e => {
    const tile = e.target.closest('.tile');
    if (!tile || busy) { e.preventDefault(); return; }
    dragId = tile.dataset.id;
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/x-itp', dragId);
    requestAnimationFrame(() => tile.classList.add('dragging'));
  });
  els.grid.addEventListener('dragover', e => {
    if (!dragId) return;
    const tile = e.target.closest('.tile');
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    clearMarks();
    if (!tile || tile.dataset.id === dragId) return;
    const r = tile.getBoundingClientRect();
    tile.classList.add(e.clientX < r.left + r.width / 2 ? 'before' : 'after');
  });
  els.grid.addEventListener('drop', e => {
    if (!dragId) return;
    e.preventDefault();
    e.stopPropagation();
    const tile = e.target.closest('.tile');
    if (tile && tile.dataset.id !== dragId) {
      const from = items.indexOf(byId(dragId));
      const target = byId(tile.dataset.id);
      const r = tile.getBoundingClientRect();
      const after = e.clientX >= r.left + r.width / 2;
      const [it] = items.splice(from, 1);
      items.splice(items.indexOf(target) + (after ? 1 : 0), 0, it);
      clearResult();
    }
    dragId = null;
    render();
  });
  els.grid.addEventListener('dragend', () => { dragId = null; clearMarks(); els.grid.querySelectorAll('.dragging').forEach(t => t.classList.remove('dragging')); });

  els.sort.addEventListener('click', () => {
    items.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));
    clearResult();
    render();
  });
  els.clear.addEventListener('click', () => {
    [...items].forEach(removeItem);
    clearResult();
    render();
  });
  [els.size, els.orient, els.margin, els.quality].forEach(s => s.addEventListener('change', () => { if (pdfUrl) { clearResult(); render(); } }));

  /* ---------- PDF building ---------- */
  function readOpts() {
    return {
      size: els.size.value,
      orient: els.orient.value,
      margin: Number(els.margin.value),
      ...QUALITY[els.quality.value],
    };
  }

  // Page and image placement in PDF points. w/h are the image's (rotated) pixel dimensions.
  function layout(w, h, o) {
    const m = o.margin;
    if (o.size === 'fit') {
      // Page takes the image's shape; the long side matches A4's long side so pages stay a sensible size.
      const k = 841.89 / Math.max(w, h);
      const iw = w * k, ih = h * k;
      return { pw: iw + 2 * m, ph: ih + 2 * m, x: m, y: m, dw: iw, dh: ih };
    }
    let [pw, ph] = PAGE[o.size];
    if (o.orient === 'landscape' || (o.orient === 'auto' && w > h)) [pw, ph] = [ph, pw];
    const k = Math.min((pw - 2 * m) / w, (ph - 2 * m) / h);
    const dw = w * k, dh = h * k;
    return { pw, ph, x: (pw - dw) / 2, y: (ph - dh) / 2, dw, dh };
  }

  const canvas = document.createElement('canvas');
  async function rasterize(item, o) {
    const { img, url } = await decode(item.blob);
    try {
      const [w, h] = [item.w, item.h];
      let k = item.vector ? Math.min(o.maxSide, 2400) / Math.max(w, h) : Math.min(1, o.maxSide / Math.max(w, h));
      k = Math.min(k, Math.sqrt(MAX_AREA / (w * h)));
      const cw = Math.max(1, Math.round(w * k)), ch = Math.max(1, Math.round(h * k));
      const swap = item.rotation % 180 !== 0;
      canvas.width = swap ? ch : cw;
      canvas.height = swap ? cw : ch;
      const ctx = canvas.getContext('2d');
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.fillStyle = '#fff'; // flatten transparency onto white paper
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingQuality = 'high';
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(item.rotation * Math.PI / 180);
      ctx.drawImage(img, -cw / 2, -ch / 2, cw, ch);
      return { srcW: swap ? h : w, srcH: swap ? w : h, data: canvas.toDataURL('image/jpeg', o.q) };
    } finally {
      URL.revokeObjectURL(url);
      canvas.width = canvas.height = 1;
    }
  }

  function fileName() {
    const base = els.name.value.trim().replace(/\.pdf$/i, '').replace(/[\\/:*?"<>|\u0000-\u001f]+/g, '-').slice(0, 120);
    return (base || 'images') + '.pdf';
  }

  function setBusy(on) {
    busy = on;
    els.drop.style.pointerEvents = on ? 'none' : '';
    els.input.disabled = on;
    els.addMore.disabled = on;
    render();
  }

  async function convert() {
    if (busy) return;
    clearResult();
    setBusy(true);
    try {
      if (items.some(i => i.status === 'loading')) { setStatus('Finishing reading images…'); await queue; }
      const ready = items.filter(i => i.status === 'ready');
      if (!ready.length) throw new Error('There are no readable images to convert.');
      setStatus('Loading PDF engine…');
      await loadScript(LIB.jspdf);
      const { jsPDF } = window.jspdf;
      const o = readOpts();
      let doc = null;
      for (let i = 0; i < ready.length; i++) {
        setStatus(`Adding page ${i + 1} of ${ready.length}…`);
        setProgress(i / ready.length * 0.95);
        const r = await rasterize(ready[i], o);
        const L = layout(r.srcW, r.srcH, o);
        const orientation = L.pw > L.ph ? 'l' : 'p';
        if (!doc) doc = new jsPDF({ unit: 'pt', format: [L.pw, L.ph], orientation, compress: true });
        else doc.addPage([L.pw, L.ph], orientation);
        doc.addImage(r.data, 'JPEG', L.x, L.y, L.dw, L.dh, 'img' + i, 'NONE');
        await tick();
      }
      const name = fileName();
      setStatus('Saving PDF…');
      await tick();
      doc.setProperties({ title: name.replace(/\.pdf$/i, ''), creator: 'Two Bit Code · Images to PDF' });
      const blob = doc.output('blob');
      pdfUrl = URL.createObjectURL(blob);
      els.again.href = pdfUrl;
      els.again.download = name;
      els.again.hidden = false;
      els.again.click();
      setProgress(1);
      setStatus(`Done: ${name} · ${ready.length} page${ready.length === 1 ? '' : 's'} · ${fmtSize(blob.size)}`, 'ok');
    } catch (err) {
      console.error(err);
      setProgress(0);
      const msg = err && err.name === 'RangeError'
        ? 'Ran out of memory. Try "Smallest file" quality or fewer images at a time.'
        : (err && err.message) || 'Something went wrong while building the PDF.';
      setStatus(msg, 'bad');
    } finally {
      setBusy(false);
    }
  }
  els.convert.addEventListener('click', convert);

  // Warm the PDF engine once the page is idle so the first conversion starts instantly.
  (window.requestIdleCallback || (f => setTimeout(f, 1500)))(() => loadScript(LIB.jspdf).catch(() => {}));
})();
