/* Zero → Deployed — small, dependency-free interactions */
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* Reading progress */
  const bar = $('#progressBar');
  const updateProgress = () => {
    if (!bar) return;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    bar.style.width = pct.toFixed(2) + '%';
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();

  /* Mobile nav */
  const navToggle = $('#navToggle');
  const nav = $('#siteNav');
  if (navToggle && nav) {
    const closeNav = () => {
      nav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeNav();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeNav();
    });
  }

  /* Copy buttons */
  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const block = btn.closest('.codeblock');
      const code = block ? $('pre code', block) : null;
      if (!code) return;
      const text = code.innerText;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch {}
        ta.remove();
      }
      const prev = btn.textContent;
      btn.textContent = 'Copied';
      btn.classList.add('is-done');
      window.setTimeout(() => {
        btn.textContent = prev;
        btn.classList.remove('is-done');
      }, 1600);
    });
  });

  /* Lightbox */
  const dialog = $('#lightbox');
  const lbImg = $('#lightboxImg');
  const lbCap = $('#lightboxCaption');
  const lbClose = $('#lightboxClose');
  if (dialog && lbImg && lbCap && typeof dialog.showModal === 'function') {
    const openLightbox = (src, caption) => {
      lbImg.src = src;
      lbImg.alt = caption || 'Screenshot';
      lbCap.textContent = caption || '';
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
    };
    const closeLightbox = () => {
      if (dialog.open) dialog.close();
      document.documentElement.style.overflow = '';
    };
    $$('[data-lightbox]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        openLightbox(trigger.dataset.lightbox, trigger.dataset.caption);
      });
    });
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) closeLightbox();
    });
    dialog.addEventListener('close', () => {
      document.documentElement.style.overflow = '';
      lbImg.removeAttribute('src');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && dialog.open) closeLightbox();
    });
  } else {
    /* Fallback: open image in a new tab */
    $$('[data-lightbox]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        window.open(trigger.dataset.lightbox, '_blank', 'noopener');
      });
    });
  }

  /* Findings filter */
  const filters = $$('.filter');
  const groups = $$('.finding-group');
  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const want = btn.dataset.filter;
      filters.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      groups.forEach((g) => {
        const show = want === 'all' || g.dataset.group === want;
        g.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* Active timeline stage nav */
  const stageLinks = $$('.stage-link');
  const stages = $$('.stage');
  const navLabel = $('#navProgressLabel');
  const navBar = $('#navProgressBar');
  if (stageLinks.length && stages.length) {
    const linkById = new Map(stageLinks.map((a) => [a.getAttribute('href').slice(1), a]));
    const setActive = (id) => {
      stageLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + id));
      const idx = stages.findIndex((s) => s.id === id);
      if (navLabel && idx >= 0) {
        navLabel.textContent = 'Stage ' + String(idx).padStart(2, '0') + ' of ' + String(stages.length - 1).padStart(2, '0');
        if (navBar) navBar.style.width = ((idx / Math.max(1, stages.length - 1)) * 100).toFixed(0) + '%';
      }
    };
    if ('IntersectionObserver' in window) {
      const visible = new Map();
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
            else visible.delete(entry.target.id);
          });
          if (visible.size) {
            const top = Array.from(visible.entries()).sort((a, b) => a[1] - b[1])[0];
            setActive(top[0]);
          }
        },
        { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
      );
      stages.forEach((s) => io.observe(s));
    }
    stageLinks.forEach((a) => {
      a.addEventListener('click', () => {
        const id = a.getAttribute('href').slice(1);
        if (linkById.has(id)) setActive(id);
      });
    });
    if (stages[0]) setActive(stages[0].id);
  }
})();
