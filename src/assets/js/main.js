/* Site-wide behaviour. Each block only runs when its markup is on the page. */
(() => {
  'use strict';
  const cfg = window.SITE_CONFIG || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');

  // The site used to be one page; send old section links (e.g. /#contact) to their new pages.
  const legacy = { '#services': '/services/', '#approach': '/process/', '#projects': '/work/', '#about': '/about/', '#stack': '/services/#stack', '#contact': '/contact/' };
  if (location.pathname === '/' && legacy[location.hash]) { location.replace(legacy[location.hash]); return; }

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- theme ---------- */
  const themeBtn = $('.theme-toggle');
  const themeMeta = $('meta[name="theme-color"]');
  const applyTheme = (t, save) => {
    root.dataset.theme = t;
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    themeMeta.content = t === 'dark' ? '#07080b' : '#fbfbfc';
    if (save) try { localStorage.setItem('theme', t); } catch { /* storage blocked */ }
  };
  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
  // A circle expands from the toggle (View Transitions API); plain swap as fallback.
  themeBtn.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || reduceMotion) { applyTheme(next, true); return; }
    const b = themeBtn.getBoundingClientRect();
    const x = b.left + b.width / 2, y = b.top + b.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add('theme-anim');
    let applied = false;
    const vt = document.startViewTransition(() => { applied = true; applyTheme(next, true); });
    // If the browser can't start the transition promptly, switch without it.
    setTimeout(() => { if (!applied) { vt.skipTransition(); applyTheme(next, true); root.classList.remove('theme-anim'); } }, 400);
    vt.ready.then(() => root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 750, easing: 'cubic-bezier(.7, 0, .3, 1)', pseudoElement: '::view-transition-new(root)' },
    )).catch(() => {});
    vt.finished.finally(() => root.classList.remove('theme-anim'));
  });
  matchMedia('(prefers-color-scheme: light)').addEventListener('change', e => {
    let saved; try { saved = localStorage.getItem('theme'); } catch { /* ignore */ }
    if (!saved) applyTheme(e.matches ? 'light' : 'dark');
  });

  /* ---------- nav ---------- */
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toggle = $('.nav-toggle');
  const menu = $('#mobile-menu');
  const setMenu = open => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); } });
  matchMedia('(min-width: 901px)').addEventListener('change', e => e.matches && setMenu(false));

  // dot under the current page's link
  const current = $('.nav-links a[aria-current="page"]');
  if (current) {
    const dot = document.createElement('span');
    dot.className = 'nav-dot';
    dot.setAttribute('aria-hidden', 'true');
    dot.style.transition = 'none';
    current.closest('ul').appendChild(dot);
    const place = () => {
      dot.style.transform = `translateX(${current.offsetLeft + current.offsetWidth / 2 - 2}px)`;
      dot.style.opacity = '1';
    };
    place();
    addEventListener('resize', place);
    document.fonts?.ready.then(place);
  }

  /* ---------- reveal on scroll ---------- */
  const groupDelay = new Map();
  const revealer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      revealer.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  $$('.reveal').forEach(el => {
    if (!el.style.getPropertyValue('--d')) { // stagger siblings inside the same parent
      const n = groupDelay.get(el.parentElement) || 0;
      groupDelay.set(el.parentElement, n + 1);
      el.style.setProperty('--d', Math.min(n * 0.07, 0.42) + 's');
    }
    revealer.observe(el);
  });

  /* ---------- cursor spotlight on service cards ---------- */
  $$('.spot').forEach(card => card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', e.clientX - r.left + 'px');
    card.style.setProperty('--my', e.clientY - r.top + 'px');
  }));

  /* ---------- home hero: code typing + pipeline card ---------- */
  const lines = $$('.code .ln');
  if (lines.length && !reduceMotion) {
    let delay = root.classList.contains('intro-on') ? 2400 : 500;
    lines.forEach(ln => {
      const len = Math.max(ln.textContent.length, 1);
      const dur = Math.min(0.12 + len * 0.018, 0.9);
      ln.style.setProperty('--s', len);
      ln.style.setProperty('--t', dur + 's');
      setTimeout(() => ln.classList.add('typed'), delay);
      delay += dur * 1000 + 70;
    });
  }

  const pipe = $$('.pipe li');
  const pipeBar = $('.card-pipeline .bar span');
  if (pipe.length && pipeBar) {
    let stage = 0;
    const setStage = s => {
      pipe.forEach((li, i) => { li.classList.toggle('done', i < s); li.classList.toggle('now', i === s); });
      pipeBar.style.width = ((s + 1) / pipe.length) * 100 + '%';
    };
    setStage(reduceMotion ? 2 : 0);
    if (!reduceMotion) setInterval(() => { stage = (stage + 1) % pipe.length; setStage(stage); }, 2200);
  }

  /* ---------- process tabs (auto-advance until the user interacts) ---------- */
  const proc = $('.process');
  if (proc) {
    const tabs = $$('[role="tab"]', proc);
    const DUR = 6000;
    let currentTab = 0, timer = null, auto = !reduceMotion, inView = false;
    proc.style.setProperty('--dur', DUR / 1000 + 's');

    const schedule = () => {
      clearTimeout(timer);
      proc.classList.toggle('auto', auto && inView);
      const bar = $('.step-bar i', tabs[currentTab]); // restart the progress animation
      bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
      if (auto && inView) timer = setTimeout(() => select(currentTab + 1), DUR);
    };
    const select = (i, focus) => {
      currentTab = (i + tabs.length) % tabs.length;
      tabs.forEach((t, j) => {
        const on = j === currentTab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        $('#' + t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tabs[currentTab].focus();
      schedule();
    };
    const stopAuto = () => { auto = false; schedule(); };
    tabs.forEach((t, i) => t.addEventListener('click', () => { stopAuto(); select(i); }));
    proc.addEventListener('keydown', e => {
      const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (k && e.target.matches('[role="tab"]')) { e.preventDefault(); stopAuto(); select(currentTab + k, true); }
    });
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; schedule(); }, { threshold: 0.4 }).observe(proc);
  }

  /* ---------- contact form ---------- */
  const form = $('#contact-form');
  if (form) {
    const card = form.closest('.form-card');
    const success = $('.form-success', card);
    const alertBox = $('.form-alert', form);
    const submitBtn = $('button[type="submit"]', form);
    const msg = form.elements.message;
    const counter = $('#c-message');
    const fCfg = cfg.form || {};
    const email = form.dataset.email;
    let startedAt = Date.now();

    const rules = {
      name: v => v.trim().length < 2 ? 'Please enter your full name.' : '',
      email: v => !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? 'Please enter a valid email address.' : '',
      phone: v => v.trim() && !/^[+()\d\s.-]{6,30}$/.test(v.trim()) ? 'Please enter a valid phone number.' : '',
      service: v => !v ? 'Please choose what you need.' : '',
      message: v => v.trim().length < 20 ? 'Please share a little more (at least 20 characters).' : '',
    };
    const setError = (name, text) => {
      const input = form.elements[name];
      input.closest('.field').classList.toggle('invalid', !!text);
      input.setAttribute('aria-invalid', text ? 'true' : 'false');
      $('#e-' + name).textContent = text;
    };
    const validate = () => {
      let first = null;
      Object.entries(rules).forEach(([name, fn]) => {
        const err = fn(form.elements[name].value);
        setError(name, err);
        if (err && !first) first = form.elements[name];
      });
      return first;
    };
    // validate a field once the user leaves it, then live while they fix it
    Object.keys(rules).forEach(name => {
      const input = form.elements[name];
      input.addEventListener('blur', () => input.value && setError(name, rules[name](input.value)));
      input.addEventListener('input', () => input.closest('.field').classList.contains('invalid') && setError(name, rules[name](input.value)));
    });
    msg.addEventListener('input', () => { counter.textContent = `${msg.value.length} / ${msg.maxLength}`; });

    const emailLink = () => {
      const a = document.createElement('a');
      a.href = `mailto:${email}?subject=${encodeURIComponent('Project inquiry')}`;
      a.textContent = email;
      return a;
    };
    const showAlert = text => {
      alertBox.replaceChildren(text + ' ', emailLink(), '.');
      alertBox.hidden = false;
    };
    const setLoading = on => {
      submitBtn.classList.toggle('is-loading', on);
      submitBtn.disabled = on;
      $('.btn-label', submitBtn).textContent = on ? 'Sending…' : 'Send Project Inquiry';
    };
    const showSuccess = () => { form.hidden = true; success.hidden = false; success.focus(); };

    form.addEventListener('submit', async e => {
      e.preventDefault();
      alertBox.hidden = true;
      const firstInvalid = validate();
      if (firstInvalid) { firstInvalid.focus(); return; }

      // spam checks: honeypot filled, or form completed impossibly fast → quietly drop
      if (form.elements.website.value || Date.now() - startedAt < (fCfg.minFillMs ?? 2500)) { showSuccess(); return; }
      if (!fCfg.endpoint) { showAlert('Our online form is not connected yet. Please email us at'); return; }

      const data = Object.fromEntries(new FormData(form));
      delete data.website;
      Object.assign(data, fCfg.extraFields || {}, { source: location.href });

      setLoading(true);
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), fCfg.timeoutMs || 15000);
      try {
        const res = await fetch(fCfg.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
          signal: ctrl.signal,
        });
        let body = {};
        try { body = await res.json(); } catch { /* non-JSON response */ }
        if (!res.ok || body.success === false || body.ok === false) throw new Error(body.error || body.message || `HTTP ${res.status}`);
        form.reset();
        counter.textContent = `0 / ${msg.maxLength}`;
        showSuccess();
      } catch (err) {
        const reason = err.name === 'AbortError' ? 'The request timed out.' : 'Something went wrong sending your message.';
        showAlert(`${reason} Please try again, or email us directly at`);
        console.error('[contact form]', err);
      } finally {
        clearTimeout(t);
        setLoading(false);
      }
    });

    $('.js-reset', success).addEventListener('click', () => {
      success.hidden = true; form.hidden = false; startedAt = Date.now();
      form.elements.name.focus();
    });
  }
})();
