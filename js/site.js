/* VoxCtrl site: navigation drawer, screenshot viewers, overlay clips, copy buttons,
   and redirects for old single-page links (voxctrl.com/#keys and so on). */
(() => {
  'use strict';

  /* Old one-page anchors now live on their own pages. Only the home page redirects. */
  const legacy = {
    features: 'features.html', commands: 'features.html#commands', routing: 'features.html#commands',
    overlays: 'features.html#overlays', onboarding: 'features.html#setup', settings: 'features.html#setup',
    server: 'server.html', keys: 'keys.html', 'vox-ai': 'vox-ai.html', windows: 'download.html#windows',
    releases: 'releases.html', 'whats-new': 'releases.html', privacy: 'privacy.html', install: 'download.html'
  };
  if (document.body.dataset.page === 'home' && location.hash) {
    const target = legacy[location.hash.slice(1)];
    if (target) { location.replace(target); return; }
  }

  /* Navigation drawer (phones and tablets) */
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    const setOpen = (open) => {
      document.body.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', () => setOpen(!document.body.classList.contains('nav-open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) { setOpen(false); toggle.focus(); }
    });
    matchMedia('(min-width: 1024px)').addEventListener('change', (m) => { if (m.matches) setOpen(false); });
  }

  /* Screenshot viewers: a row of labelled tabs and one large picture */
  document.querySelectorAll('[data-viewer]').forEach((viewer) => {
    const tabs = [...viewer.querySelectorAll('[role="tab"]')];
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab, false));
      tab.addEventListener('keydown', (e) => {
        let j = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') j = 0;
        if (e.key === 'End') j = tabs.length - 1;
        if (j !== null) { e.preventDefault(); select(tabs[j], true); }
      });
    });
  });

  /* Overlay clips: load and play only while on screen; with reduced motion the poster stays */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clips = document.querySelectorAll('video[data-src]');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting) {
          if (!v.src) { v.src = v.dataset.src; }
          const p = v.play(); if (p) p.catch(() => {});
        } else if (v.src) { v.pause(); }
      });
    }, { rootMargin: '120px 0px', threshold: 0.15 });
    clips.forEach((v) => io.observe(v));
  }

  /* Copy buttons on code blocks */
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const pre = btn.parentElement.querySelector('pre');
      const text = [...pre.childNodes].map((n) => n.textContent).join('');
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = 'Copied';
      } catch {
        btn.textContent = 'Select and copy';
      }
      setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
    });
  });
})();
