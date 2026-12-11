/*
 * Shared storefront behaviour (brand-agnostic).
 * Each site ships its own copy, so either brand can be deployed alone.
 * Visual design lives entirely in the brand's CSS; this file only wires
 * data-hooks. No dependencies, ~5 KB gzipped.
 *
 * DEMO NOTICE: cart, checkout, newsletter and enquiry forms are front-end
 * prototypes. Nothing is charged, sent or stored on a server.
 */
(() => {
  'use strict';
  const cfgEl = document.getElementById('site-config');
  if (!cfgEl) return;
  const CFG = JSON.parse(cfgEl.textContent);
  const KEY = `${CFG.brand}.cart.v1`;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const money = (n) => `${CFG.currency} ${Math.round(n).toLocaleString('en-PK')}`;
  const live = $('[data-live]');
  const announce = (msg) => { if (live) { live.textContent = ''; setTimeout(() => { live.textContent = msg; }, 30); } };
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- cart state ---------------- */
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = (items) => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch { /* private mode */ } render(); };
  const lineKey = (l) => `${l.id}|${l.variant}|${l.note || ''}`;
  const product = (id) => CFG.catalog[id];
  const variant = (id, v) => (product(id)?.variants || []).find((x) => x.id === v);

  function add(id, v, qty = 1, note = '') {
    const p = product(id); const va = variant(id, v);
    if (!p || !va) { announce(CFG.t.addError); return false; }
    const items = read();
    const k = lineKey({ id, variant: v, note });
    const hit = items.find((l) => lineKey(l) === k);
    if (hit) hit.qty = Math.min(hit.qty + qty, 20); else items.push({ id, variant: v, qty, note });
    save(items);
    announce(`${p.name}, ${va.label} — ${CFG.t.added}`);
    return true;
  }
  const subtotal = (items) => items.reduce((s, l) => s + (variant(l.id, l.variant)?.price || 0) * l.qty, 0);

  /* ---------------- render drawer + counts ---------------- */
  function lineHTML(l, i) {
    const p = product(l.id); const va = variant(l.id, l.variant);
    if (!p || !va) return '';
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    return `<li class="cart-line">
      <img src="${p.thumb}" alt="" width="72" height="72" loading="lazy">
      <div class="cart-line__body">
        <p class="cart-line__name"><a href="${CFG.root}${p.url}">${esc(p.name)}</a></p>
        <p class="cart-line__meta">${esc(va.label)}${l.note ? ` · ${CFG.t.withCard}` : ''}</p>
        <div class="cart-line__row">
          <div class="qty" role="group" aria-label="${CFG.t.qtyFor} ${esc(p.name)}">
            <button type="button" data-line-dec="${i}" aria-label="${CFG.t.decrease}">−</button>
            <output aria-live="polite">${l.qty}</output>
            <button type="button" data-line-inc="${i}" aria-label="${CFG.t.increase}">+</button>
          </div>
          <span class="cart-line__price">${money(va.price * l.qty)}</span>
        </div>
        <button type="button" class="cart-line__remove" data-line-remove="${i}">${CFG.t.remove}<span class="vh"> ${esc(p.name)}</span></button>
      </div>
    </li>`;
  }

  function render() {
    const items = read();
    const count = items.reduce((s, l) => s + l.qty, 0);
    $$('[data-cart-count]').forEach((el) => { el.textContent = count; el.hidden = count === 0; });
    $$('[data-cart-label]').forEach((el) => { el.setAttribute('aria-label', `${CFG.t.bag}, ${count} ${count === 1 ? CFG.t.item : CFG.t.items}`); });
    const list = $('[data-cart-items]');
    if (list) {
      list.innerHTML = items.map(lineHTML).join('');
      const empty = items.length === 0;
      $$('[data-cart-empty]').forEach((el) => { el.hidden = !empty; });
      $$('[data-cart-filled]').forEach((el) => { el.hidden = empty; });
      const st = subtotal(items);
      $$('[data-cart-subtotal]').forEach((el) => { el.textContent = money(st); });
      const thr = CFG.freeDeliveryFrom;
      $$('[data-cart-threshold]').forEach((el) => {
        el.textContent = st >= thr ? CFG.t.deliveryIncluded : CFG.t.deliveryFrom.replace('{n}', money(thr - st));
      });
    }
    renderCheckout(items);
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-line-inc],[data-line-dec],[data-line-remove]');
    if (!t) return;
    const items = read();
    const i = +(t.dataset.lineInc ?? t.dataset.lineDec ?? t.dataset.lineRemove);
    if (!items[i]) return;
    if ('lineInc' in t.dataset) items[i].qty = Math.min(items[i].qty + 1, 20);
    if ('lineDec' in t.dataset) items[i].qty -= 1;
    if ('lineRemove' in t.dataset || items[i].qty < 1) { announce(`${product(items[i].id)?.name} ${CFG.t.removed}`); items.splice(i, 1); }
    save(items);
  });

  /* ---------------- drawer (native <dialog>: focus trap + Esc for free) ---------------- */
  const drawer = $('[data-cart-drawer]');
  let opener = null;
  const openDrawer = () => { if (!drawer) return; opener = document.activeElement; render(); drawer.showModal(); drawer.classList.add('is-open'); };
  const closeDrawer = () => { if (!drawer?.open) return; drawer.classList.remove('is-open'); setTimeout(() => { drawer.close(); opener?.focus?.(); }, reduceMotion ? 0 : 220); };
  $$('[data-cart-open]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); openDrawer(); }));
  $$('[data-cart-close]').forEach((b) => b.addEventListener('click', closeDrawer));
  drawer?.addEventListener('click', (e) => { if (e.target === drawer) closeDrawer(); });
  drawer?.addEventListener('cancel', (e) => { e.preventDefault(); closeDrawer(); });

  /* ---------------- add to cart buttons ---------------- */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    const form = b.closest('form[data-buy]');
    let v = b.dataset.variant, qty = 1, note = '';
    if (form) {
      e.preventDefault();
      v = (form.querySelector('input[name="variant"]:checked') || {}).value || v;
      qty = Math.max(1, Math.min(20, +(form.querySelector('[name="qty"]')?.value || 1)));
      if (form.querySelector('[name="gift"]')?.checked) note = (form.querySelector('[name="note"]')?.value || '').trim().slice(0, 240) || ' ';
    }
    if (b.getAttribute('aria-busy') === 'true') return;
    b.setAttribute('aria-busy', 'true');
    const label = b.innerHTML;
    b.innerHTML = CFG.t.adding;
    setTimeout(() => {
      const ok = add(b.dataset.add, v, qty, note);
      b.innerHTML = ok ? CFG.t.addedShort : label;
      b.removeAttribute('aria-busy');
      if (ok) { openDrawer(); setTimeout(() => { b.innerHTML = label; }, 1600); }
    }, reduceMotion ? 0 : 350);
  });

  /* ---------------- product page: variants, qty, gift note ---------------- */
  $$('form[data-buy]').forEach((form) => {
    const priceEl = $('[data-price]', form.closest('[data-product]') || document);
    const sync = () => {
      const r = form.querySelector('input[name="variant"]:checked');
      if (r && priceEl) priceEl.textContent = money(+r.dataset.price);
      const gift = form.querySelector('[name="gift"]');
      const noteWrap = form.querySelector('[data-note]');
      if (gift && noteWrap) noteWrap.hidden = !gift.checked;
    };
    form.addEventListener('change', sync);
    $$('[data-step]', form).forEach((b) => b.addEventListener('click', () => {
      const q = form.querySelector('[name="qty"]');
      q.value = Math.max(1, Math.min(20, (+q.value || 1) + +b.dataset.step));
    }));
    const note = form.querySelector('[name="note"]');
    const counter = form.querySelector('[data-note-count]');
    note?.addEventListener('input', () => { if (counter) counter.textContent = `${note.value.length}/240`; });
    sync();
  });

  /* ---------------- gallery ---------------- */
  $$('[data-gallery]').forEach((g) => {
    const main = $('[data-gallery-main]', g);
    $$('[data-gallery-thumb]', g).forEach((t) => t.addEventListener('click', () => {
      $$('[data-gallery-thumb]', g).forEach((x) => x.setAttribute('aria-current', 'false'));
      t.setAttribute('aria-current', 'true');
      const tpl = t.querySelector('template');
      if (tpl && main) main.innerHTML = tpl.innerHTML;
    }));
  });

  /* ---------------- shop filtering & sorting ---------------- */
  const grid = $('[data-shop-grid]');
  if (grid) {
    const cards = $$('[data-cat]', grid);
    const btns = $$('[data-filter]');
    const sortSel = $('[data-sort]');
    const status = $('[data-shop-status]');
    const empty = $('[data-shop-empty]');
    const apply = (cat, push) => {
      let n = 0;
      cards.forEach((c) => { const show = cat === 'all' || c.dataset.cat.split(' ').includes(cat); c.hidden = !show; if (show) n++; });
      btns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === cat)));
      if (status) status.textContent = CFG.t.showing.replace('{n}', n);
      if (empty) empty.hidden = n !== 0;
      if (push) { const u = new URL(location); if (cat === 'all') u.searchParams.delete('c'); else u.searchParams.set('c', cat); history.replaceState(null, '', u); }
    };
    btns.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filter, true)));
    sortSel?.addEventListener('change', () => {
      const k = sortSel.value;
      const sorted = cards.slice().sort((a, b) => k === 'price-asc' ? a.dataset.price - b.dataset.price : k === 'price-desc' ? b.dataset.price - a.dataset.price : a.dataset.order - b.dataset.order);
      sorted.forEach((c) => grid.appendChild(c));
    });
    const initial = new URLSearchParams(location.search).get('c');
    apply(btns.some((b) => b.dataset.filter === initial) ? initial : 'all', false);
  }

  /* ---------------- demo forms: newsletter, interest, enquiry ---------------- */
  const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  $$('form[data-demo-form]').forEach((form) => {
    const msg = $('[data-form-msg]', form);
    const btn = $('button[type="submit"]', form);
    form.setAttribute('novalidate', '');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstBad = null;
      $$('[required]', form).forEach((f) => {
        const bad = f.type === 'email' ? !emailOk(f.value.trim()) : f.type === 'checkbox' ? !f.checked : !f.value.trim();
        f.setAttribute('aria-invalid', String(bad));
        const err = document.getElementById(f.getAttribute('aria-describedby')?.split(' ').find((id) => id.endsWith('-err')) || '');
        if (err) err.hidden = !bad;
        if (bad && !firstBad) firstBad = f;
      });
      if (firstBad) { firstBad.focus(); if (msg) { msg.className = 'form-msg is-error'; msg.textContent = CFG.t.formFix; } return; }
      btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
      const old = btn.textContent; btn.textContent = CFG.t.sending;
      if (msg) { msg.className = 'form-msg'; msg.textContent = ''; }
      setTimeout(() => {
        btn.removeAttribute('aria-busy'); btn.disabled = false; btn.textContent = old;
        // Simulated failure path so the error state can be reviewed: use an address at "example.invalid".
        if (/@example\.invalid$/i.test($('[type="email"]', form)?.value || '')) {
          if (msg) { msg.className = 'form-msg is-error'; msg.textContent = CFG.t.formServerError; }
          return;
        }
        form.reset();
        if (msg) { msg.className = 'form-msg is-ok'; msg.textContent = form.dataset.success || CFG.t.formOk; msg.focus?.(); }
      }, reduceMotion ? 300 : 900);
    });
  });

  /* ---------------- demo checkout ---------------- */
  function renderCheckout(items) {
    const box = $('[data-checkout]');
    if (!box) return;
    const sum = $('[data-checkout-lines]');
    if (sum) sum.innerHTML = items.map((l) => { const p = product(l.id), va = variant(l.id, l.variant); return p && va ? `<li><span>${p.name} <small>${va.label} × ${l.qty}</small></span><span>${money(va.price * l.qty)}</span></li>` : ''; }).join('');
    const st = subtotal(items);
    const delivery = st >= CFG.freeDeliveryFrom || st === 0 ? 0 : CFG.deliveryFee;
    $$('[data-checkout-subtotal]').forEach((el) => { el.textContent = money(st); });
    $$('[data-checkout-delivery]').forEach((el) => { el.textContent = delivery ? money(delivery) : CFG.t.complimentary; });
    $$('[data-checkout-total]').forEach((el) => { el.textContent = money(st + delivery); });
    $$('[data-checkout-empty]').forEach((el) => { el.hidden = items.length > 0; });
    $$('[data-checkout-form]').forEach((el) => { el.hidden = items.length === 0; });
  }
  const co = $('form[data-checkout-submit]');
  co?.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstBad = null;
    $$('[required]', co).forEach((f) => {
      const v = f.value.trim();
      const bad = f.type === 'email' ? !emailOk(v) : f.type === 'tel' ? !/^[+\d][\d\s-]{8,}$/.test(v) : f.type === 'checkbox' ? !f.checked : !v;
      f.setAttribute('aria-invalid', String(bad));
      const err = document.getElementById(`${f.id}-err`); if (err) err.hidden = !bad;
      if (bad && !firstBad) firstBad = f;
    });
    const msg = $('[data-checkout-msg]');
    if (firstBad) { firstBad.focus(); if (msg) msg.textContent = CFG.t.formFix; return; }
    const btn = $('button[type="submit"]', co); btn.disabled = true; btn.setAttribute('aria-busy', 'true'); btn.textContent = CFG.t.placing;
    setTimeout(() => {
      localStorage.removeItem(KEY);
      const done = $('[data-checkout-done]');
      $$('[data-checkout-hide-on-done]').forEach((el) => { el.hidden = true; });
      if (done) { done.hidden = false; done.focus(); }
      render();
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    }, reduceMotion ? 300 : 1100);
  });

  /* ---------------- dates: no past or same-day delivery ---------------- */
  {
    const t = new Date(); t.setDate(t.getDate() + 1);
    const iso = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
    document.querySelectorAll('input[type="date"]').forEach((el) => { if (!el.min) el.min = iso; });
  }

  /* ---------------- mobile navigation ---------------- */
  const navBtn = $('[data-nav-toggle]');
  const nav = $('[data-nav-panel]');
  if (navBtn && nav) {
    const set = (open) => {
      navBtn.setAttribute('aria-expanded', String(open));
      const hb = navBtn.closest('header');
      if (open && hb) nav.style.setProperty('--nav-top', Math.max(0, Math.round(hb.getBoundingClientRect().bottom)) + 'px');
      nav.classList.toggle('is-open', open);
      document.documentElement.classList.toggle('nav-open', open);
      if (open) nav.querySelector('a,button')?.focus();
    };
    navBtn.addEventListener('click', () => set(navBtn.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && navBtn.getAttribute('aria-expanded') === 'true') { set(false); navBtn.focus(); } });
    matchMedia('(min-width: 960px)').addEventListener('change', (m) => { if (m.matches) set(false); });
  }

  /* ---------------- concept notice (dismissible, remembered) ---------------- */
  const notice = $('[data-concept-notice]');
  if (notice) {
    if (sessionStorage.getItem(`${CFG.brand}.notice`) === 'closed') notice.hidden = true;
    $('[data-concept-close]', notice)?.addEventListener('click', () => { notice.hidden = true; sessionStorage.setItem(`${CFG.brand}.notice`, 'closed'); });
  }

  render();
})();
