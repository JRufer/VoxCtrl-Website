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


  /* Pause control: stops looping clips and ambient motion, and remembers the choice */
  const root = document.documentElement;
  const motionBtn = document.querySelector('.motion-toggle');
  let motionOff = false;
  try { motionOff = localStorage.getItem('voxctrl-motion') === 'off'; } catch { /* storage unavailable */ }
  const motionListeners = [];
  const applyMotion = () => {
    root.classList.toggle('motion-off', motionOff);
    if (motionBtn) {
      motionBtn.textContent = motionOff ? 'Play motion' : 'Pause motion';
      motionBtn.setAttribute('aria-pressed', String(motionOff));
    }
    motionListeners.forEach((fn) => fn(motionOff));
  };
  if (motionBtn) {
    motionBtn.addEventListener('click', () => {
      motionOff = !motionOff;
      try { localStorage.setItem('voxctrl-motion', motionOff ? 'off' : 'on'); } catch { /* storage unavailable */ }
      applyMotion();
    });
  }

  /* Overlay clips: load and play only while on screen; with reduced motion the poster stays */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clips = document.querySelectorAll('video[data-src]');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(({ target: v, isIntersecting }) => {
        v.dataset.visible = isIntersecting ? '1' : '';
        if (isIntersecting && !motionOff) {
          if (!v.src) { v.src = v.dataset.src; }
          const p = v.play(); if (p) p.catch(() => {});
        } else if (v.src) { v.pause(); }
      });
    }, { rootMargin: '120px 0px', threshold: 0.15 });
    clips.forEach((v) => io.observe(v));
    motionListeners.push((off) => clips.forEach((v) => {
      if (off) { if (v.src) v.pause(); return; }
      if (v.dataset.visible) { if (!v.src) v.src = v.dataset.src; const p = v.play(); if (p) p.catch(() => {}); }
    }));
  }

  /* Home hero: the example sentence is "dictated" word by word, then shows where it went */
  const stage = document.getElementById('heroStage');
  if (stage && !reduce) {
    const typed = document.getElementById('heroTyped');
    const route = document.getElementById('heroRoute');
    const examples = JSON.parse(stage.dataset.examples);
    let ex = 0, word = 0, timer = null;
    const showRoute = (e) => {
      route.textContent = e.how + ' ';
      const b = document.createElement('b'); b.textContent = e.to; route.append(b);
      route.classList.remove('is-on'); void route.offsetWidth; route.classList.add('is-on');
    };
    const step = () => {
      const e = examples[ex];
      const parts = e.say.split(' ');
      if (word === 0) { typed.textContent = ''; route.textContent = ''; stage.classList.add('is-speaking'); }
      if (word < parts.length) {
        typed.textContent = parts.slice(0, ++word).join(' ');
        timer = setTimeout(step, 170 + Math.random() * 130);
      } else {
        stage.classList.remove('is-speaking');
        showRoute(e);
        ex = (ex + 1) % examples.length; word = 0;
        timer = setTimeout(step, 2600);
      }
    };
    const start = () => { if (!timer && !motionOff) timer = setTimeout(step, 1800); };
    const stop = () => { clearTimeout(timer); timer = null; stage.classList.remove('is-speaking'); };
    motionListeners.push((off) => (off ? stop() : start()));
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    start();
  }

  applyMotion();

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
