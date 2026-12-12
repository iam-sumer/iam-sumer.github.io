/* ==========================================================================
   WASHIVIDIA — INTERACTIVE PRODUCT SHOWCASE & PLAYGROUND ENGINE
   ========================================================================== */

(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMouseLike = (e) => !e || e.pointerType !== 'touch';

  /* ------------------------------------------------------------------------
     [1] HEADER, LIVE IST CLOCK, MOBILE DRAWER & AUTO-RESET ON RESIZE
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const menuBtn = document.getElementById('menuBtn');
  const mobileSheet = document.getElementById('mobileSheet');

  const onHeaderScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onHeaderScroll, { passive: true });
  onHeaderScroll();

  const closeMobileMenu = () => {
    mobileSheet?.classList.remove('open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  };

  menuBtn?.addEventListener('click', () => {
    const open = mobileSheet?.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(Boolean(open)));
  });

  mobileSheet?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMobileMenu));
  window.matchMedia('(min-width: 961px)').addEventListener?.('change', (e) => {
    if (e.matches) closeMobileMenu();
  });

  const timeEl = document.getElementById('istTime');
  const lockClock = document.getElementById('lockClock');
  if (timeEl || lockClock) {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
    const fmt24 = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
    const syncClock = () => {
      const now = new Date();
      if (timeEl) timeEl.textContent = `· ${fmt.format(now)}`;
      if (lockClock) lockClock.textContent = fmt24.format(now);
    };
    syncClock();
    setInterval(syncClock, 30000);
  }

  /* ------------------------------------------------------------------------
     [2] NAV GLIDE DOT, MAGNETIC BUTTONS & HERO 3D STAGE TILT
     ------------------------------------------------------------------------ */
  const navLinks = document.getElementById('navLinks');
  const navDot = document.getElementById('navDot');
  if (navLinks && navDot) {
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('mouseenter', () => {
        navDot.style.transform = `translateX(${link.offsetLeft + link.offsetWidth / 2 - 2.5}px)`;
        navDot.style.opacity = '1';
      });
    });
    navLinks.addEventListener('mouseleave', () => (navDot.style.opacity = '0'));
  }

  if (!reducedMotion) {
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        if (!isMouseLike(e)) return;
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate3d(${((e.clientX - (r.left + r.width / 2)) * 0.14).toFixed(1)}px, ${((e.clientY - (r.top + r.height / 2)) * 0.16).toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => (btn.style.transform = ''));
    });

    const heroStage = document.getElementById('heroStage');
    heroStage?.addEventListener('pointermove', (e) => {
      if (!isMouseLike(e)) return;
      const r = heroStage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      heroStage.style.setProperty('--ry', `${(nx * 14).toFixed(2)}deg`);
      heroStage.style.setProperty('--rx', `${(-ny * 10).toFixed(2)}deg`);
    });
    heroStage?.addEventListener('pointerleave', () => {
      heroStage.style.setProperty('--rx', '0deg');
      heroStage.style.setProperty('--ry', '0deg');
    });
  }

  /* ------------------------------------------------------------------------
     [3] SCROLL REVEALS & FULLSCREEN LIGHTBOX
     ------------------------------------------------------------------------ */
  const revObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          revObs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revObs.observe(el));

  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCap = document.getElementById('lightboxCap');

  function openLightbox(src, cap) {
    if (!lb || !lbImg || !src) return;
    lbImg.src = src;
    if (lbCap) lbCap.textContent = cap || '';
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
  }
  const closeLb = () => {
    lb?.classList.remove('open');
    lb?.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.zoomable').forEach((img) => {
    img.addEventListener('click', () => openLightbox(img.getAttribute('src'), img.dataset.caption || img.alt));
  });
  document.getElementById('dashZoomBtn')?.addEventListener('click', () => {
    openLightbox('images/wv/wv-dash.jpg', 'WashiVidia — Eagle Core Dashboard · Remus Studio');
  });
  document.getElementById('lightboxBg')?.addEventListener('click', closeLb);
  document.getElementById('lightboxClose')?.addEventListener('click', closeLb);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLb();
  });

  /* ------------------------------------------------------------------------
     [4] SECTION 01 — 7-SCREEN SCROLL-SYNCED STICKY HARDWARE TOUR (#tour)
     ------------------------------------------------------------------------ */
  const tourSteps = Array.from(document.querySelectorAll('#tourSteps .tour-step'));
  const tourDots = Array.from(document.querySelectorAll('#tourDots .tour-dot'));
  const tourImg = document.getElementById('tourPhoneImg');
  const tourFrame = document.getElementById('tourPhoneFrame');
  const tourIndex = document.getElementById('tourIndex');
  const tourCap = document.getElementById('tourCap');
  const tourFill = document.getElementById('tourProgressFill');

  if (tourSteps.length && tourImg) {
    let curTour = 0;
    const total = tourSteps.length;

    function setTourScreen(idx, scrollCard = false) {
      const next = ((idx % total) + total) % total;
      if (next === curTour && !scrollCard) return;
      curTour = next;
      const step = tourSteps[curTour];

      tourSteps.forEach((s, i) => s.classList.toggle('active', i === curTour));
      tourDots.forEach((d, i) => d.classList.toggle('active', i === curTour));
      if (tourIndex) tourIndex.textContent = `SCREEN 0${curTour + 1} / 0${total}`;
      if (tourCap) tourCap.textContent = step.dataset.cap || '';
      if (tourFill) tourFill.style.width = `${(((curTour + 1) / total) * 100).toFixed(1)}%`;

      const nextSrc = step.dataset.src;
      if (nextSrc && tourImg.getAttribute('src') !== nextSrc) {
        tourFrame?.classList.add('is-switching');
        tourImg.style.opacity = '0.25';
        setTimeout(() => {
          tourImg.src = nextSrc;
          tourImg.dataset.caption = `0${curTour + 1} · ${step.dataset.cap || ''}`;
          tourImg.style.opacity = '1';
          tourFrame?.classList.remove('is-switching');
        }, 150);
      }

      if (scrollCard) {
        step.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    // Auto-sync device screen as user scrolls through chapters on desktop
    const tourObs = new IntersectionObserver(
      (entries) => {
        if (window.innerWidth <= 960) return;
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = parseInt(e.target.dataset.tidx, 10);
            if (!Number.isNaN(idx)) setTourScreen(idx, false);
          }
        });
      },
      { rootMargin: '-34% 0px -42% 0px', threshold: 0.1 }
    );
    tourSteps.forEach((s, i) => {
      tourObs.observe(s);
      s.addEventListener('click', () => setTourScreen(i, false));
    });

    tourDots.forEach((d, i) => d.addEventListener('click', () => setTourScreen(i, window.innerWidth > 960)));
    document.getElementById('tourPrev')?.addEventListener('click', () => setTourScreen(curTour - 1, false));
    document.getElementById('tourNext')?.addEventListener('click', () => setTourScreen(curTour + 1, false));
    document.getElementById('tourZoomBtn')?.addEventListener('click', () => {
      openLightbox(tourImg.getAttribute('src'), tourImg.dataset.caption || tourImg.alt);
    });
  }

  /* ------------------------------------------------------------------------
     [5] SECTION 02 — PLAYABLE GESTURE CINEMA & LOCK-SCREEN AUDIO (#cinema)
     ------------------------------------------------------------------------ */
  const cinemaBox = document.getElementById('cinemaBox');
  const cinemaWave = document.getElementById('cinemaWave');
  const cinemaBarFill = document.getElementById('cinemaBarFill');
  const cinemaTime = document.getElementById('cinemaTime');
  const cinemaPlayBtn = document.getElementById('cinemaPlayBtn');
  const cinemaSubEl = document.getElementById('cinemaSub');
  const rippleL = document.getElementById('cinemaRippleL');
  const rippleR = document.getElementById('cinemaRippleR');
  const lockBtn = document.getElementById('cinemaLockBtn');
  const scrubTrack = document.getElementById('cinemaScrubTrack');

  const SUB_LINES = [
    '"100% offline playback — smooth gestures, zero buffering."',
    '"Press and hold anywhere to cruise through long scenes at 2.0×."',
    '"Double-tap either side for instant ±10 second precision skips."',
    '"Turn off your screen anytime — 320 kbps audio never stops."'
  ];

  if (cinemaBox && cinemaWave) {
    const waveBars = [];
    for (let i = 0; i < 24; i++) {
      const b = document.createElement('i');
      b.style.setProperty('--ch', `${22 + Math.round(Math.abs(Math.sin(i * 0.5)) * 56)}%`);
      cinemaWave.appendChild(b);
      waveBars.push(b);
    }

    let cPlaying = true;
    let cFast = false;
    let cSec = 74;
    const cDur = 260;
    let holdTimer = null;
    let lastTapTime = 0;
    let cinemaVisible = false;

    const fmtT = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

    function renderCinema() {
      if (cinemaBarFill) cinemaBarFill.style.width = `${((cSec / cDur) * 100).toFixed(2)}%`;
      if (cinemaTime) cinemaTime.textContent = `${fmtT(cSec)} / ${fmtT(cDur)}`;
      if (cinemaSubEl) {
        const lineIdx = Math.floor((cSec / cDur) * SUB_LINES.length) % SUB_LINES.length;
        cinemaSubEl.textContent = SUB_LINES[lineIdx];
      }
    }

    const cinObs = new IntersectionObserver(
      (entries) => {
        cinemaVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.1 }
    );
    cinObs.observe(cinemaBox);

    setInterval(() => {
      if (!cinemaVisible || !cPlaying) return;
      cSec += cFast ? 0.5 : 0.25;
      if (cSec >= cDur) cSec = 0;
      renderCinema();

      const t = performance.now() * (cFast ? 0.016 : 0.008);
      waveBars.forEach((bar, i) => {
        const h = 18 + Math.round(Math.abs(Math.sin(t + i * 0.45)) * (cFast ? 80 : 62));
        bar.style.setProperty('--ch', `${h}%`);
      });
    }, 150);

    function triggerSkip(dir) {
      cSec = Math.max(0, Math.min(cDur - 1, cSec + dir * 10));
      renderCinema();
      const target = dir < 0 ? rippleL : rippleR;
      target?.classList.add('is-pop');
      setTimeout(() => target?.classList.remove('is-pop'), 520);
    }

    // Hold for 2.0x Speed + Double-Tap Left/Right for ±10s
    cinemaBox.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || e.target.closest('#cinemaScrubTrack') || cinemaBox.dataset.locked === 'true') return;
      clearTimeout(holdTimer);
      holdTimer = setTimeout(() => {
        cFast = true;
        cinemaBox.classList.add('is-2x');
      }, 240);
    });

    const releaseHold = () => {
      clearTimeout(holdTimer);
      if (cFast) {
        cFast = false;
        cinemaBox.classList.remove('is-2x');
      }
    };
    window.addEventListener('pointerup', releaseHold);
    window.addEventListener('pointercancel', releaseHold);

    cinemaBox.addEventListener('click', (e) => {
      if (e.target.closest('button') || e.target.closest('#cinemaScrubTrack') || cinemaBox.dataset.locked === 'true') return;
      const now = Date.now();
      if (now - lastTapTime < 320) {
        const r = cinemaBox.getBoundingClientRect();
        triggerSkip(e.clientX - r.left < r.width / 2 ? -1 : 1);
        lastTapTime = 0;
      } else {
        lastTapTime = now;
      }
    });

    cinemaPlayBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      cPlaying = !cPlaying;
      cinemaPlayBtn.textContent = cPlaying ? 'II' : '▶';
    });

    scrubTrack?.addEventListener('click', (e) => {
      e.stopPropagation();
      const r = scrubTrack.getBoundingClientRect();
      cSec = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * cDur;
      renderCinema();
    });

    document.querySelectorAll('#cinemaSubBtns .c-sub-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#cinemaSubBtns .c-sub-btn').forEach((b) => b.classList.toggle('active', b === btn));
        cinemaBox.setAttribute('data-sub-size', btn.dataset.sub);
      });
    });

    lockBtn?.addEventListener('click', () => {
      const locked = cinemaBox.dataset.locked === 'true';
      cinemaBox.dataset.locked = String(!locked);
      lockBtn.classList.toggle('active', !locked);
      lockBtn.innerHTML = !locked ? '<span aria-hidden="true">☀</span> Wake Cinema Screen' : '<span aria-hidden="true">☾</span> Test Screen-Off Audio';
    });

    renderCinema();
  }

  /* ------------------------------------------------------------------------
     [6] SECTION 03 — AD-SHIELD SANDBOX + BOOST MODE & CRASH-SAFE QUEUE
     ------------------------------------------------------------------------ */
  const shieldLab = document.getElementById('shieldLab');
  const shieldBtns = Array.from(document.querySelectorAll('#shieldModeBtns .sl-mode-btn'));
  const shieldCountEl = document.getElementById('shieldCount');
  const shieldToast = document.getElementById('shieldToast');

  const SHIELD_CONFIG = {
    smart: {
      count: 142,
      text: '<strong>Smart (Green):</strong> Everyday ad-free browsing—strips pop-ups and redirect traps while watching quietly for stalled pages.',
      pop: 'Blocked ✓', trk: 'Filtered ✓', gate: 'Smart Pass'
    },
    compat: {
      count: 68,
      text: '<strong>Compat (Amber):</strong> Built for countdown &amp; link gateways—keeps verify buttons working while blocking hijacks.',
      pop: 'Blocked ✓', trk: 'Light Filter', gate: 'Allowed ✓'
    },
    strict: {
      count: 289,
      text: '<strong>Strict (Forest):</strong> Maximum isolation—hard-blocks trackers, third-party scripts, redirects, and aggressive ad networks.',
      pop: 'Hard Block', trk: 'Zero Leak ✓', gate: 'Strict Guard'
    }
  };

  shieldBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.smode;
      const d = SHIELD_CONFIG[mode];
      if (!d) return;
      shieldBtns.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      shieldLab?.setAttribute('data-smode', mode);
      const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      const desc = document.getElementById('shieldStatusText');
      if (desc) desc.innerHTML = d.text;
      set('smPop', d.pop);
      set('smTrk', d.trk);
      set('smGate', d.gate);
      if (shieldCountEl) shieldCountEl.textContent = `${d.count} blocked`;
      shieldToast?.classList.remove('open');
    });
  });

  document.getElementById('shieldStallBtn')?.addEventListener('click', () => {
    shieldToast?.classList.add('open');
  });
  document.getElementById('shieldToastPause')?.addEventListener('click', () => {
    shieldToast?.classList.remove('open');
    shieldBtns.find((b) => b.dataset.smode === 'compat')?.click();
  });

  // Boost Mode Live Queue & Crash-Safe Network Drop Simulator
  const boostLab = document.getElementById('boostLab');
  const boostBtns = Array.from(document.querySelectorAll('#boostToggle .bt-btn'));
  const boostBadge = document.getElementById('boostStateBadge');
  const boostDropBtn = document.getElementById('boostDropBtn');
  const qItems = Array.from(document.querySelectorAll('#boostQueue .q-item'));

  if (boostLab && qItems.length) {
    let boostSlots = 2;
    let netDropped = false;
    let labVisible = false;
    const progress = [48, 72, 18, 9];
    const baseMeta = [
      'Tier 1 · Direct Stream',
      'Tier 2 · TLS Impersonation',
      'Tier 1 · Playlist Queue',
      'Tier 3 · On-Device Remux'
    ];

    const labObs = new IntersectionObserver(
      (entries) => {
        labVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.1 }
    );
    labObs.observe(boostLab);

    function renderQueue() {
      qItems.forEach((item, i) => {
        const active = i < boostSlots && !netDropped;
        item.classList.toggle('is-queued', i >= boostSlots && !netDropped);
        item.classList.toggle('is-paused', netDropped && i < boostSlots);

        const pctEl = item.querySelector('.q-pct');
        const barEl = item.querySelector('.q-bar i');
        const metaEl = item.querySelector('.q-meta');
        if (pctEl) pctEl.textContent = `${Math.round(progress[i])}%`;
        if (barEl) barEl.style.width = `${progress[i].toFixed(1)}%`;
        if (metaEl) {
          metaEl.textContent = netDropped
            ? i < boostSlots
              ? `Paused safely at ${Math.round(progress[i])}% — exact byte saved`
              : 'Waiting for connection...'
            : active
              ? `${baseMeta[i]} · Active Slot ${i + 1}`
              : 'Queued · Waiting for free slot';
        }
      });
    }

    setInterval(() => {
      if (!labVisible || netDropped) return;
      for (let i = 0; i < boostSlots; i++) {
        progress[i] += boostSlots === 2 ? 3.2 : 1.9;
        if (progress[i] >= 100) progress[i] = 12;
      }
      renderQueue();
    }, 520);

    boostBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        boostSlots = btn.dataset.bmode === 'balanced' ? 4 : 2;
        boostBtns.forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        if (boostBadge && !netDropped) {
          boostBadge.textContent = boostSlots === 4 ? '● 4-Slot Balanced' : '● 2-Slot Turbo';
        }
        renderQueue();
      });
    });

    boostDropBtn?.addEventListener('click', () => {
      if (netDropped) return;
      netDropped = true;
      boostDropBtn.disabled = true;
      boostDropBtn.textContent = 'Connection Lost...';
      if (boostBadge) {
        boostBadge.classList.add('is-dropped');
        boostBadge.textContent = '✕ Offline · Saved State';
      }
      renderQueue();

      setTimeout(() => {
        netDropped = false;
        boostDropBtn.disabled = false;
        boostDropBtn.textContent = '⚡ Drop Network';
        if (boostBadge) {
          boostBadge.classList.remove('is-dropped');
          boostBadge.textContent = `● Resumed (${boostSlots}-Slot) ✓`;
        }
        renderQueue();
      }, 2100);
    });

    renderQueue();
  }

  /* ------------------------------------------------------------------------
     [7] SECTION 04 — INTERACTIVE 0/63 VIRUSTOTAL SCAN SWEEP (#security)
     ------------------------------------------------------------------------ */
  const vtGrid = document.getElementById('vtGrid');
  const vtRunBtn = document.getElementById('vtRunBtn');
  const vtBar = document.getElementById('vtBar');
  const vtStatus = document.getElementById('vtStatus');

  if (vtGrid) {
    const cells = [];
    for (let i = 0; i < 63; i++) {
      const c = document.createElement('span');
      c.className = 'vt-cell';
      vtGrid.appendChild(c);
      cells.push(c);
    }

    let scanning = false;
    function runVtSweep() {
      if (scanning) return;
      scanning = true;
      if (vtRunBtn) vtRunBtn.disabled = true;
      if (vtBar) vtBar.style.width = '0%';
      if (vtStatus) vtStatus.textContent = '◌ Sweeping 63 independent antivirus engines...';
      cells.forEach((c) => c.classList.add('is-pending'));

      let idx = 0;
      const timer = setInterval(() => {
        for (let k = 0; k < 3 && idx < cells.length; k++, idx++) {
          const cell = cells[idx];
          cell.classList.remove('is-pending');
          cell.classList.add('is-ping');
          setTimeout(() => cell.classList.remove('is-ping'), 220);
        }
        if (vtBar) vtBar.style.width = `${((idx / 63) * 100).toFixed(1)}%`;
        if (idx >= cells.length) {
          clearInterval(timer);
          if (vtStatus) vtStatus.textContent = '● 63/63 security vendors verified WashiVidia APK clean';
          if (vtRunBtn) vtRunBtn.disabled = false;
          scanning = false;
        }
      }, 45);
    }

    vtRunBtn?.addEventListener('click', runVtSweep);
  }

  /* ------------------------------------------------------------------------
     [8] UNIFIED SCROLL SCHEDULER & BACK TO TOP
     ------------------------------------------------------------------------ */
  const scrollInk = document.getElementById('scrollInk');
  let rafId = null;

  function onScrollFrame() {
    rafId = null;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollInk && docH > 0) {
      scrollInk.style.width = `${Math.min(100, (window.scrollY / docH) * 100).toFixed(2)}%`;
    }
  }

  window.addEventListener('scroll', () => {
    if (!rafId) rafId = requestAnimationFrame(onScrollFrame);
  }, { passive: true });
  onScrollFrame();

  document.getElementById('backToTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();