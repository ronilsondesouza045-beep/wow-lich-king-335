/* ============================================================
   World of Warcraft 3.3.5a — interações do site
   ============================================================ */
(function () {
  'use strict';

  const CFG = window.WOW_CONFIG || {};
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Config links / textos ---------- */
  $$('[data-cfg-link]').forEach((a) => {
    const key = a.getAttribute('data-cfg-link');
    if (key && CFG[key]) a.setAttribute('href', CFG[key]);
  });
  $$('[data-cfg-text]').forEach((el) => {
    const key = el.getAttribute('data-cfg-text');
    if (key && CFG[key]) el.textContent = CFG[key];
  });
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  // Realmlist dinâmico
  const realmlistText = (CFG.realmlist || '').trim();
  $$('[data-realmlist]').forEach((el) => {
    if (realmlistText) {
      el.textContent = realmlistText;
    } else {
      el.textContent = 'set realmlist  ·  endereço informado no Discord';
    }
  });
  const copyBtn = $('[data-copy-realmlist]');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const txt = $('[data-realmlist]') ? $('[data-realmlist]').textContent : '';
      try {
        await navigator.clipboard.writeText(txt);
        const old = copyBtn.textContent;
        copyBtn.textContent = 'Copiado!';
        setTimeout(() => { copyBtn.textContent = old; }, 1600);
      } catch (e) {
        copyBtn.textContent = 'Selecione e copie';
      }
    });
  }

  /* ---------- Header ---------- */
  const header = $('.site-header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  const navToggle = $('.nav-toggle');
  const mainNav = $('.main-nav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const open = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('a', mainNav).forEach((a) => a.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Reveal ao rolar ---------- */
  const revealEls = $$('[data-reveal]');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Neve no hero (canvas leve, sem imagens externas) ---------- */
  const snowCanvas = $('#snow');
  if (snowCanvas && !reducedMotion) {
    const ctx = snowCanvas.getContext('2d');
    let W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let flakes = [];
    let rafId = null;
    let running = true;

    function resize() {
      const rect = snowCanvas.getBoundingClientRect();
      W = Math.max(1, rect.width);
      H = Math.max(1, rect.height);
      snowCanvas.width = Math.floor(W * dpr);
      snowCanvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.max(28, Math.floor(W / 16)));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.8 + Math.random() * 2.1,
        vy: 0.25 + Math.random() * 0.75,
        vx: -0.22 + Math.random() * 0.44,
        a: 0.25 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2
      }));
    }

    let tick = 0;
    function draw() {
      if (!running) return;
      tick += 0.012;
      ctx.clearRect(0, 0, W, H);
      for (const f of flakes) {
        f.y += f.vy;
        f.x += f.vx + Math.sin(tick + f.phase) * 0.22;
        if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
        if (f.x < -6) f.x = W + 6;
        if (f.x > W + 6) f.x = -6;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(210, 235, 255, ' + f.a + ')';
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    draw();

    // pausa quando o hero sai da tela
    if ('IntersectionObserver' in window) {
      const heroIo = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!running) { running = true; draw(); }
          } else {
            running = false;
            if (rafId) cancelAnimationFrame(rafId);
          }
        });
      }, { threshold: 0.02 });
      heroIo.observe($('.hero'));
    }
  }

  /* ---------- Vídeo 3D ---------- */
  const shell = $('.movie-shell');
  const video = $('#guideVideo');
  const playBtn = $('#moviePlay');
  if (video && playBtn && shell) {
    const startVideo = () => {
      shell.classList.add('is-playing');
      video.play().catch(() => {});
    };
    playBtn.addEventListener('click', startVideo);
    video.addEventListener('ended', () => shell.classList.remove('is-playing'));
    video.addEventListener('play', () => shell.classList.add('is-playing'));
    video.addEventListener('pause', () => {
      if (video.currentTime < 0.2 || video.ended) shell.classList.remove('is-playing');
    });

    $$('[data-seek]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const t = parseFloat(btn.getAttribute('data-seek')) || 0;
        try { video.currentTime = t; } catch (e) {}
        shell.classList.add('is-playing');
        video.play().catch(() => {});
        const rect = shell.getBoundingClientRect();
        if (rect.top < 0 || rect.top > window.innerHeight * 0.6) {
          shell.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' });
        }
      });
    });

    // tilt 3D suave no desktop
    const frame = $('.movie-frame');
    if (frame && !reducedMotion && window.matchMedia('(pointer: fine)').matches) {
      frame.addEventListener('mousemove', (e) => {
        const r = frame.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        shell.style.transform = 'rotateY(' + (px * 5).toFixed(2) + 'deg) rotateX(' + (-py * 4).toFixed(2) + 'deg) translateZ(0)';
      });
      frame.addEventListener('mouseleave', () => { shell.style.transform = ''; });
    }
  }

  /* ---------- Lightbox das screenshots ---------- */
  const shots = $$('.shot');
  if (shots.length) {
    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Galeria de screenshots');
    lb.innerHTML =
      '<div class="lightbox-inner">' +
        '<button class="lb-btn lb-close" type="button" aria-label="Fechar">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        '</button>' +
        '<img alt="">' +
        '<div class="lightbox-caption"><span class="lb-caption"></span><div class="lightbox-actions">' +
          '<button class="lb-btn lb-prev" type="button" aria-label="Anterior"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 5l-7 7 7 7"/></svg></button>' +
          '<button class="lb-btn lb-next" type="button" aria-label="Próxima"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 5l7 7-7 7"/></svg></button>' +
        '</div></div>' +
      '</div>';
    document.body.appendChild(lb);

    const lbImg = $('img', lb);
    const lbCap = $('.lb-caption', lb);
    let idx = 0;

    const render = () => {
      const s = shots[idx];
      const full = s.getAttribute('data-full') || $('img', s).src;
      lbImg.src = full;
      lbImg.alt = s.getAttribute('data-caption') || 'Screenshot do servidor';
      lbCap.textContent = (s.getAttribute('data-caption') || '') + '  ·  ' + (idx + 1) + ' / ' + shots.length;
    };
    const open = (i) => {
      idx = (i + shots.length) % shots.length;
      render();
      lb.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      $('.lb-close', lb).focus();
    };
    const close = () => {
      lb.classList.remove('is-open');
      document.body.style.overflow = '';
    };
    shots.forEach((s, i) => s.addEventListener('click', () => open(i)));
    $('.lb-close', lb).addEventListener('click', close);
    $('.lb-prev', lb).addEventListener('click', () => { idx = (idx - 1 + shots.length) % shots.length; render(); });
    $('.lb-next', lb).addEventListener('click', () => { idx = (idx + 1) % shots.length; render(); });
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') { idx = (idx - 1 + shots.length) % shots.length; render(); }
      if (e.key === 'ArrowRight') { idx = (idx + 1) % shots.length; render(); }
    });
  }

  /* ---------- Política: link ativo conforme scroll ---------- */
  const policyLinks = $$('.policy-nav a');
  const policyCards = $$('.policy-card');
  if (policyLinks.length && policyCards.length && 'IntersectionObserver' in window) {
    const map = new Map();
    policyLinks.forEach((a) => {
      const id = (a.getAttribute('href') || '').replace('#', '');
      const card = document.getElementById(id);
      if (card) map.set(card, a);
    });
    const pio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          policyLinks.forEach((a) => a.classList.remove('active'));
          const active = map.get(entry.target);
          if (active) active.classList.add('active');
        }
      });
    }, { rootMargin: '-25% 0px -60% 0px', threshold: 0.01 });
    policyCards.forEach((c) => pio.observe(c));
  }
})();
