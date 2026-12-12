/* ==========================================================================
   SUMER SINGH — UNIFIED PORTFOLIO ENGINE (CLEAN & STABLE)
   ========================================================================== */

(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isMouseLike = (e) => !e || e.pointerType !== 'touch';

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
  }

  /* ------------------------------------------------------------------------
     [1] HEADER, LIVE IST CLOCKS (HEADER + FOOTER) & MOBILE MENU
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const menuBtn = document.getElementById('menuBtn');
  const mobileSheet = document.getElementById('mobileSheet');

  const onHeaderScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
  window.addEventListener('scroll', onHeaderScroll, { passive: true });
  onHeaderScroll();

  menuBtn?.addEventListener('click', () => {
    const open = mobileSheet?.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(Boolean(open)));
  });

  mobileSheet?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileSheet.classList.remove('open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  const desktopMq = window.matchMedia('(min-width: 961px)');
  const closeMobileMenu = () => {
    mobileSheet?.classList.remove('open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  };
  desktopMq.addEventListener?.('change', (e) => {
    if (e.matches) closeMobileMenu();
  });

  const timeEl = document.getElementById('istTime');
  const footerTimeEl = document.getElementById('footerTime');
  if (timeEl || footerTimeEl) {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
    const syncClocks = () => {
      const nowStr = fmt.format(new Date());
      if (timeEl) timeEl.textContent = `· ${nowStr}`;
      if (footerTimeEl) footerTimeEl.textContent = `· ${nowStr} IST`;
    };
    syncClocks();
    setInterval(syncClocks, 30000);
  }

  /* ------------------------------------------------------------------------
     [2] NAV GLIDE DOT & MAGNETIC BUTTONS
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
        const x = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.16;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => (btn.style.transform = ''));
    });
  }

  /* ------------------------------------------------------------------------
     [3] SECTION 01 — HERO 4-PRINT DESK STACK & MODE SWITCHER
     ------------------------------------------------------------------------ */
  const prints = Array.from(document.querySelectorAll('#printStack .studio-print'));
  const deskDots = Array.from(document.querySelectorAll('#deskDots .desk-dot'));
  const deskOpenLink = document.getElementById('deskOpenLink');
  const modeChips = Array.from(document.querySelectorAll('.mode-chip'));
  const heroBio = document.getElementById('heroBio');

  const BIO_COPY = {
    all: 'Software Developer at <strong>iBirds Software Services</strong> building Salesforce &amp; Agentforce systems. After hours, I ship ad-free, 100% on-device Android apps under <strong>Remus Studio</strong>.',
    day: '<strong>Day Work (1.5+ Years):</strong> Multi-cloud Salesforce architecture, live visitor radar LWCs, zero-touch email-to-PDF Agentforce pipelines, and Python Slack bridges.',
    night: '<strong>Remus Studio:</strong> Offline-first, zero-telemetry Android software — including <strong>WashiVidia</strong> (media browser &amp; cinema) and <strong>VoiceCraft</strong> (Hinglish audio storyteller).'
  };

  if (prints.length) {
    let frontIdx = 0;
    let tossing = false;

    function applyStackOrder(targetIdx) {
      const total = prints.length;
      frontIdx = ((targetIdx % total) + total) % total;

      prints.forEach((card, idx) => {
        card.dataset.order = String((idx - frontIdx + total) % total);
      });
      deskDots.forEach((dot, i) => dot.classList.toggle('active', i === frontIdx));

      const activeCard = prints[frontIdx];
      if (deskOpenLink && activeCard) {
        deskOpenLink.href = activeCard.dataset.link || '#';
        deskOpenLink.textContent = `${activeCard.dataset.cta || 'Open'} ↗`;
      }
    }

    prints.forEach((card, idx) => {
      card.addEventListener('click', () => {
        if (idx !== frontIdx) return applyStackOrder(idx);
        if (tossing) return;
        tossing = true;
        card.classList.add('is-tossing');
        setTimeout(() => {
          card.classList.remove('is-tossing');
          applyStackOrder(frontIdx + 1);
          tossing = false;
        }, 210);
      });
    });

    deskDots.forEach((dot) => {
      dot.addEventListener('click', () => applyStackOrder(parseInt(dot.dataset.pick, 10) || 0));
    });

    modeChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        modeChips.forEach((c) => {
          c.classList.toggle('active', c === chip);
          c.setAttribute('aria-selected', String(c === chip));
        });
        const key = chip.dataset.focus;
        if (heroBio && BIO_COPY[key]) {
          heroBio.style.opacity = '0.25';
          setTimeout(() => {
            heroBio.innerHTML = BIO_COPY[key];
            heroBio.style.opacity = '1';
          }, 130);
        }
        const cardIdx = parseInt(chip.dataset.card, 10);
        if (!Number.isNaN(cardIdx)) applyStackOrder(cardIdx);
      });
    });

    applyStackOrder(0);
  }

  /* ------------------------------------------------------------------------
     [4] SHARED SCROLL REVEALS & FULLSCREEN LIGHTBOX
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
    { threshold: 0.1 }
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
  document.getElementById('lightboxBg')?.addEventListener('click', closeLb);
  document.getElementById('lightboxClose')?.addEventListener('click', closeLb);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLb();
  });

  /* ------------------------------------------------------------------------
     [5] SECTION 01.5 — SCROLL-DRIVEN BUILDER EVOLUTION (#skills)
     ------------------------------------------------------------------------ */
  const evoTrack = document.getElementById('skills');
  const evoCanvas = document.getElementById('evoCanvas');
  const evoPills = Array.from(document.querySelectorAll('#evoPills .evo-pill'));
  const evoBarFill = document.getElementById('evoBarFill');
  const evoRange = document.getElementById('evoRange');
  const evoStepNum = document.getElementById('evoStepNum');
  const evoCaption = document.getElementById('evoCaption');
  const evoCoreKicker = document.getElementById('evoCoreKicker');
  const evoCoreTitle = document.getElementById('evoCoreTitle');
  const evoCoreSub = document.getElementById('evoCoreSub');
  const evoOutPaths = document.getElementById('evoOutPaths');

  const EVO_PHASES = [
    {
      kicker: '2019 — 2024',
      title: 'Hand Code',
      sub: '10 Core Foundations',
      cap: '<strong>Hand-coded roots:</strong> C, Python, Flask, PHP, MySQL &amp; raw debugging taught me how frontend and backend actually run.'
    },
    {
      kicker: 'THE BRIDGE',
      title: 'System Instinct',
      sub: 'Debug & Workarounds',
      cap: '<strong>Why syntax memory isn\'t the edge:</strong> Syntax fades when shipping fast — real instinct spots where code breaks and finds the workaround.'
    },
    {
      kicker: '2026+ ERA',
      title: 'Commanding AI',
      sub: 'Architecture → Ship',
      cap: '<strong>Command, don\'t depend:</strong> Directing AI across Salesforce, deployments, business data models &amp; offline Android apps.'
    }
  ];

  let onEvoScroll = null;

  if (evoTrack && evoCanvas) {
    let lastPhase = -1;
    let mobileAnim = null;
    let curP = 0;

    function applyEvolution(p) {
      curP = Math.max(0, Math.min(1, p));
      const rawC = Math.min(1, curP / 0.48);
      const c = rawC * rawC * (3 - 2 * rawC);

      const bNorm = Math.max(0, Math.min(1, (curP - 0.22) / 0.56));
      const b = Math.sin(bNorm * Math.PI);

      const rawE = Math.max(0, Math.min(1, (curP - 0.50) / 0.50));
      const e = 1 - Math.pow(1 - rawE, 3);

      evoCanvas.style.setProperty('--p', curP.toFixed(3));
      evoCanvas.style.setProperty('--c', c.toFixed(3));
      evoCanvas.style.setProperty('--b', b.toFixed(3));
      evoCanvas.style.setProperty('--e', e.toFixed(3));

      if (evoBarFill) evoBarFill.style.width = `${(6 + curP * 94).toFixed(1)}%`;
      if (evoRange && document.activeElement !== evoRange) evoRange.value = String(Math.round(curP * 100));

      const phase = curP < 0.34 ? 0 : curP < 0.68 ? 1 : 2;
      if (phase !== lastPhase) {
        lastPhase = phase;
        const d = EVO_PHASES[phase];
        evoCanvas.setAttribute('data-phase', String(phase));
        if (evoCoreKicker) evoCoreKicker.textContent = d.kicker;
        if (evoCoreTitle) evoCoreTitle.textContent = d.title;
        if (evoCoreSub) evoCoreSub.textContent = d.sub;
        if (evoStepNum) evoStepNum.textContent = `0${phase + 1} / 03`;
        if (evoCaption) evoCaption.innerHTML = d.cap;
        evoPills.forEach((pill, i) => {
          pill.classList.toggle('active', i === phase);
          pill.setAttribute('aria-selected', String(i === phase));
        });
      }
    }

    document.querySelectorAll('#evoOutGroup .evo-out').forEach((card) => {
      const wire = evoOutPaths?.querySelector(`[data-wire="${card.dataset.out}"]`);
      card.addEventListener('mouseenter', () => {
        evoOutPaths?.classList.add('has-hover');
        wire?.classList.add('is-hi');
      });
      card.addEventListener('mouseleave', () => {
        evoOutPaths?.classList.remove('has-hover');
        wire?.classList.remove('is-hi');
      });
    });

    onEvoScroll = () => {
      if (window.innerWidth <= 960 || reducedMotion) return;
      const headerH = 64;
      const rect = evoTrack.getBoundingClientRect();
      const travel = Math.max(1, evoTrack.offsetHeight - (window.innerHeight - headerH));
      applyEvolution((headerH - rect.top) / travel);
    };

    function animateToP(target) {
      cancelAnimationFrame(mobileAnim);
      const start = curP;
      const t0 = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - t0) / 520);
        applyEvolution(start + (target - start) * (1 - Math.pow(1 - t, 3)));
        if (t < 1) mobileAnim = requestAnimationFrame(step);
      };
      mobileAnim = requestAnimationFrame(step);
    }

    evoPills.forEach((pill, i) => {
      pill.addEventListener('click', () => {
        const target = i === 0 ? 0 : i === 1 ? 0.5 : 1;
        if (window.innerWidth <= 960 || reducedMotion) {
          animateToP(target);
          return;
        }
        const headerH = 64;
        const top = evoTrack.getBoundingClientRect().top + window.scrollY - headerH;
        const travel = evoTrack.offsetHeight - (window.innerHeight - headerH);
        window.scrollTo({ top: top + target * travel, behavior: 'smooth' });
      });
    });

    evoRange?.addEventListener('input', () => applyEvolution(parseInt(evoRange.value, 10) / 100));
    applyEvolution(reducedMotion ? 1 : 0);
  }

  /* ------------------------------------------------------------------------
     [6] SECTION 02 — HORIZONTAL CAREER EXHIBITION & MICRO-INTERACTIONS
     ------------------------------------------------------------------------ */
  const scrollInk = document.getElementById('scrollInk');
  const careerTrack = document.getElementById('work');
  const exhibitViewport = document.getElementById('exhibitViewport');
  const exhibitRail = document.getElementById('exhibitRail');
  const exPills = Array.from(document.querySelectorAll('#exhibitNav .ex-pill'));
  const meterFill = document.getElementById('meterFill');
  const meterCount = document.getElementById('meterCount');

  function setExhibitPill(activeIdx) {
    exPills.forEach((p, i) => {
      p.classList.toggle('active', i === activeIdx);
      p.setAttribute('aria-selected', String(i === activeIdx));
    });
    if (meterCount) meterCount.textContent = `0${activeIdx + 1} / 04`;
  }

  // Sync pills when swiping horizontally on mobile/tablet
  if (exhibitViewport && exhibitRail) {
    exhibitViewport.addEventListener('scroll', () => {
      if (window.innerWidth > 960) return;
      const maxScroll = Math.max(1, exhibitViewport.scrollWidth - exhibitViewport.clientWidth);
      const idx = Math.min(3, Math.round((exhibitViewport.scrollLeft / maxScroll) * 3));
      setExhibitPill(idx);
    }, { passive: true });
  }

  exPills.forEach((pill, i) => {
    pill.addEventListener('click', () => {
      if (!careerTrack) return;
      if (window.innerWidth <= 960) {
        exhibitRail?.children[i]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        setExhibitPill(i);
        return;
      }
      const headerH = 64;
      const trackTop = careerTrack.getBoundingClientRect().top + window.scrollY - headerH;
      const travel = careerTrack.offsetHeight - (window.innerHeight - headerH);
      window.scrollTo({ top: trackTop + (i / 3) * travel, behavior: 'smooth' });
    });
  });

  // Exhibit 01: Fire live email through Agentforce -> Quote PDF
  const fireBtn = document.getElementById('fireQuoteBtn');
  const qNodes = Array.from(document.querySelectorAll('#quoteBoard .q-node'));
  const qBeams = Array.from(document.querySelectorAll('#quoteBoard .q-beam'));
  const quoteChip = document.getElementById('quoteResultChip');

  if (fireBtn && qNodes.length === 3) {
    let firing = false;
    fireBtn.addEventListener('click', () => {
      if (firing) return;
      firing = true;
      fireBtn.textContent = 'Running...';
      if (quoteChip) quoteChip.textContent = 'Processing...';
      qNodes.forEach((n) => n.classList.remove('is-lit'));
      qBeams.forEach((b) => b.classList.remove('is-burst'));

      qNodes[0].classList.add('is-lit');
      setTimeout(() => qBeams[0]?.classList.add('is-burst'), 180);
      setTimeout(() => { qNodes[0].classList.remove('is-lit'); qNodes[1].classList.add('is-lit'); }, 580);
      setTimeout(() => qBeams[1]?.classList.add('is-burst'), 780);
      setTimeout(() => {
        qNodes[1].classList.remove('is-lit');
        qNodes[2].classList.add('is-lit');
        if (quoteChip) quoteChip.textContent = 'PDF Ready ✓';
        fireBtn.textContent = '↻ Replay Email';
        firing = false;
      }, 1220);
    });
  }

  // Exhibit 02: Radar blip lock
  const rosterItems = Array.from(document.querySelectorAll('.roster-item'));
  const blips = Array.from(document.querySelectorAll('#radarDisc .r-blip'));

  if (rosterItems.length && blips.length) {
    const lockBlip = (idx) => {
      rosterItems.forEach((r, i) => r.classList.toggle('active', i === idx));
      blips.forEach((b, i) => b.classList.toggle('is-locked', i === idx));
    };
    rosterItems.forEach((item, i) => {
      item.addEventListener('mouseenter', () => lockBlip(i));
      item.addEventListener('focus', () => lockBlip(i));
      item.addEventListener('click', () => lockBlip(i));
    });
    lockBlip(0);
  }

  // Exhibit 03: Slack mode switch & live sync
  const slBtns = document.querySelectorAll('.sl-btn');
  const slSendBtn = document.getElementById('slSendBtn');
  const slFly = document.getElementById('slFly');
  const slCrmCard = document.getElementById('slCrmCard');
  const slStatus = document.getElementById('slStatus');

  const SL_MODES = {
    upload: {
      tag: '/shortcut · #any-channel',
      head: 'Upload File to Salesforce',
      payload: 'proposal_v2.pdf',
      target: 'Account · #AC-408',
      done: 'Attached to record ✓'
    },
    pdf: {
      tag: 'Modal · Channel Form',
      head: 'Generate Targeted PDF',
      payload: 'client_quote.pdf',
      target: 'DM → @ops-lead',
      done: 'PDF delivered in Slack ✓'
    }
  };
  let curSlMode = 'upload';

  slBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      curSlMode = btn.dataset.sl;
      const d = SL_MODES[curSlMode];
      if (!d) return;
      slBtns.forEach((b) => b.classList.toggle('active', b === btn));
      const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      setTxt('slTag', d.tag);
      setTxt('slHeading', d.head);
      setTxt('slPayload', d.payload);
      setTxt('slTargetTitle', d.target);
      if (slStatus) slStatus.textContent = 'Ready to sync';
      slCrmCard?.classList.remove('is-synced');
    });
  });

  slSendBtn?.addEventListener('click', () => {
    slFly?.classList.remove('go');
    void slFly?.offsetWidth;
    slFly?.classList.add('go');
    slCrmCard?.classList.remove('is-synced');
    if (slStatus) slStatus.textContent = 'Syncing...';
    setTimeout(() => {
      slCrmCard?.classList.add('is-synced');
      if (slStatus) slStatus.textContent = SL_MODES[curSlMode].done;
    }, 480);
  });

  /* ------------------------------------------------------------------------
     [7] SECTION 03 — WASHIVIDIA 3D ARENA (FAN, DRAG, 3D TILT & SHIELD)
     ------------------------------------------------------------------------ */
  const wvArena = document.getElementById('wvArena');
  const wvDeck = document.getElementById('wvDeck');
  const wvPhones = Array.from(document.querySelectorAll('#wvDeck .wv-phone'));
  const wvTabs = Array.from(document.querySelectorAll('#wvTabs .wv-tab'));
  const wvCount = document.getElementById('wvCount');
  const wvTitleEl = document.getElementById('wvScreenTitle');
  const wvDescEl = document.getElementById('wvScreenDesc');
  const calloutL = document.getElementById('wvCalloutL');
  const calloutR = document.getElementById('wvCalloutR');

  let onWvFanScroll = null;

  if (wvDeck && wvPhones.length) {
    let curWv = 0;
    let didDrag = false;
    const total = wvPhones.length;

    function setWvPhone(idx) {
      curWv = ((idx % total) + total) % total;
      wvPhones.forEach((phone, i) => {
        let diff = i - curWv;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        phone.dataset.pos = String(diff);
      });

      wvTabs.forEach((t, i) => {
        t.classList.toggle('active', i === curWv);
        t.setAttribute('aria-selected', String(i === curWv));
      });

      const active = wvPhones[curWv];
      if (wvCount) wvCount.textContent = `0${curWv + 1} / 0${total}`;
      if (wvTitleEl) wvTitleEl.textContent = active.dataset.title || '';
      if (wvDescEl) wvDescEl.textContent = active.dataset.desc || '';

      calloutL?.classList.add('is-swap');
      calloutR?.classList.add('is-swap');
      setTimeout(() => {
        const setTxt = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v || ''; };
        setTxt('wvTitleL', active.dataset.lt);
        setTxt('wvSubL', active.dataset.ls);
        setTxt('wvTitleR', active.dataset.rt);
        setTxt('wvSubR', active.dataset.rs);
        calloutL?.classList.remove('is-swap');
        calloutR?.classList.remove('is-swap');
      }, 160);
    }

    function zoomWvActive() {
      const active = wvPhones[curWv];
      const img = active?.querySelector('img');
      if (img) openLightbox(img.getAttribute('src'), `WashiVidia — ${active.dataset.title}`);
    }

    let dragging = false;
    let startX = 0;

    wvDeck.addEventListener('pointerdown', (e) => {
      dragging = true;
      didDrag = false;
      startX = e.clientX;
      wvDeck.classList.add('is-dragging');
    });

    window.addEventListener('pointermove', (e) => {
      if (dragging) {
        if (Math.abs(e.clientX - startX) > 12) didDrag = true;
        return;
      }
      if (isMouseLike(e) && !reducedMotion && e.target.closest?.('#wvDeck')) {
        const r = wvDeck.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        wvDeck.style.setProperty('--ry', `${(nx * 10).toFixed(2)}deg`);
        wvDeck.style.setProperty('--rx', `${(-ny * 8).toFixed(2)}deg`);
      }
    }, { passive: true });

    const finishDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      wvDeck.classList.remove('is-dragging');
      const dx = e.clientX - startX;
      if (dx < -45) setWvPhone(curWv + 1);
      else if (dx > 45) setWvPhone(curWv - 1);
      setTimeout(() => (didDrag = false), 40);
    };

    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);
    wvDeck.addEventListener('pointerleave', () => {
      wvDeck.style.setProperty('--rx', '0deg');
      wvDeck.style.setProperty('--ry', '0deg');
    });

    wvPhones.forEach((phone, i) => {
      phone.addEventListener('click', () => {
        if (didDrag) return;
        i === curWv ? zoomWvActive() : setWvPhone(i);
      });
    });

    wvTabs.forEach((t) => t.addEventListener('click', () => setWvPhone(parseInt(t.dataset.wv, 10) || 0)));
    document.getElementById('wvPrev')?.addEventListener('click', () => setWvPhone(curWv - 1));
    document.getElementById('wvNext')?.addEventListener('click', () => setWvPhone(curWv + 1));
    document.getElementById('wvZoomBtn')?.addEventListener('click', zoomWvActive);

    if (reducedMotion) {
      wvDeck.style.setProperty('--fan', '1');
    } else {
      onWvFanScroll = () => {
        const r = wvDeck.getBoundingClientRect();
        const fan = Math.max(0, Math.min(1, (window.innerHeight - r.top) / (window.innerHeight * 0.68)));
        wvDeck.style.setProperty('--fan', fan.toFixed(3));
      };
    }

    setWvPhone(0);
  }

  const shieldBtns = document.querySelectorAll('#wvShieldDock .wv-s-btn');
  const shieldHint = document.getElementById('wvShieldHint');
  const SHIELD_MODES = {
    smart: 'Smart Mode · Everyday ad-free browsing',
    compat: 'Compat Mode · Countdown & gateway friendly',
    strict: 'Strict Mode · Maximum tracker isolation'
  };

  shieldBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.shieldMode;
      shieldBtns.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      wvArena?.setAttribute('data-shield', mode);
      if (shieldHint && SHIELD_MODES[mode]) shieldHint.textContent = SHIELD_MODES[mode];
    });
  });

  /* ------------------------------------------------------------------------
     [8] SECTION 04 — VOICECRAFT CURTAIN COMPARATOR & REAL MP3 STUDIO
     ------------------------------------------------------------------------ */
  const vcBox = document.getElementById('vcCompareBox');
  const vcLightImg = document.getElementById('vcLightImg');
  const vcDarkImg = document.getElementById('vcDarkImg');
  const vcCapEl = document.getElementById('vcScreenCaption');
  const vcStabs = Array.from(document.querySelectorAll('#vcScreenTabs .vc-stab'));

  const VC_SCREENS = [
    { light: 'images/vc/vc-light/vc-front-light.jpg',   dark: 'images/vc/vc-dark/vc-front-dark.jpg',   cap: 'Story Studio — Paste text, URLs, or docs' },
    { light: 'images/vc/vc-light/vc-library-light.jpg', dark: 'images/vc/vc-dark/vc-library-dark.jpg', cap: 'Audio Library — 42-bar player & offline MP3s' },
    { light: 'images/vc/vc-light/vc-setting-light.jpg', dark: 'images/vc/vc-dark/vc-setting-dark.jpg', cap: 'Controls — Voice tuning, speed & theme sync' },
    { light: 'images/vc/vc-light/vc-splash-light.jpg',  dark: 'images/vc/vc-dark/vc-splash-dark.jpg',  cap: 'Launch — Adaptive Dark & Light identity' }
  ];

  let curVcIdx = 0;
  let splitPct = 50;

  function setVcSplit(pct) {
    splitPct = Math.max(8, Math.min(92, pct));
    if (!vcBox) return;
    vcBox.style.setProperty('--split', `${splitPct.toFixed(1)}%`);
    vcBox.setAttribute('aria-valuenow', String(Math.round(splitPct)));
  }

  if (vcBox) {
    let sliding = false;
    const updateFromClientX = (x) => {
      const r = vcBox.getBoundingClientRect();
      setVcSplit(((x - r.left) / r.width) * 100);
    };

    vcBox.addEventListener('pointerdown', (e) => {
      sliding = true;
      vcBox.setPointerCapture?.(e.pointerId);
      updateFromClientX(e.clientX);
    });
    vcBox.addEventListener('pointermove', (e) => {
      if (sliding) updateFromClientX(e.clientX);
    });
    const stopSlide = () => (sliding = false);
    vcBox.addEventListener('pointerup', stopSlide);
    vcBox.addEventListener('pointercancel', stopSlide);
    vcBox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') setVcSplit(splitPct - 8);
      if (e.key === 'ArrowRight') setVcSplit(splitPct + 8);
    });

    if (!reducedMotion) {
      const sweepObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            sweepObs.unobserve(vcBox);
            let start = null;
            const runSweep = (ts) => {
              if (!start) start = ts;
              const p = Math.min(1, (ts - start) / 950);
              setVcSplit(24 + (1 - Math.pow(1 - p, 3)) * 26);
              if (p < 1 && !sliding) requestAnimationFrame(runSweep);
            };
            requestAnimationFrame(runSweep);
          });
        },
        { threshold: 0.25 }
      );
      sweepObs.observe(vcBox);
    }

    document.getElementById('vcSnapDark')?.addEventListener('click', () => setVcSplit(92));
    document.getElementById('vcSnapSplit')?.addEventListener('click', () => setVcSplit(50));
    document.getElementById('vcSnapLight')?.addEventListener('click', () => setVcSplit(8));
    document.getElementById('vcZoomBtn')?.addEventListener('click', () => {
      const item = VC_SCREENS[curVcIdx];
      const useDark = splitPct >= 50;
      openLightbox(useDark ? item.dark : item.light, `Remus VoiceCraft (${useDark ? 'Dark' : 'Light'}) — ${item.cap}`);
    });
  }

  vcStabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.vcScreen, 10) || 0;
      if (idx === curVcIdx || !VC_SCREENS[idx]) return;
      curVcIdx = idx;
      vcStabs.forEach((b, i) => {
        b.classList.toggle('active', i === idx);
        b.setAttribute('aria-selected', String(i === idx));
      });
      if (vcLightImg && vcDarkImg) {
        vcLightImg.style.opacity = '0.25';
        vcDarkImg.style.opacity = '0.25';
        setTimeout(() => {
          vcLightImg.src = VC_SCREENS[idx].light;
          vcDarkImg.src = VC_SCREENS[idx].dark;
          if (vcCapEl) vcCapEl.textContent = VC_SCREENS[idx].cap;
          vcLightImg.style.opacity = '1';
          vcDarkImg.style.opacity = '1';
        }, 150);
      }
    });
  });

  // Real VoiceCraft MP3 Engine + 42-Bar Waveform
  const vcDeck = document.getElementById('vcAudioDeck');
  const vcSpectrum = document.getElementById('vcSpectrum');
  const vcScriptLine = document.getElementById('vcScriptLine');
  const vcPlayBtn = document.getElementById('vcPlayBtn');
  const vcPlayIcon = document.getElementById('vcPlayIcon');
  const vcPlayLabel = document.getElementById('vcPlayLabel');
  const vcPlayStatus = document.getElementById('vcPlayStatus');
  const vcVoiceName = document.getElementById('vcVoiceName');
  const vcSourceChip = document.getElementById('vcSourceChip');
  const vcFlowPreview = document.getElementById('vcFlowPreview');
  const vcMuteBtn = document.getElementById('vcMuteBtn');
  const vcTimeCur = document.getElementById('vcTimeCur');
  const vcTimeDur = document.getElementById('vcTimeDur');

  const VC_TRACKS = {
    hinglish: {
      src: 'images/vc/audio/hinglish.mp3',
      voice: 'Hinglish Storyteller · hinglish.mp3',
      text: 'Raat ke barah baje the, jab usne apna purana notebook khola aur har chapter ek zinda kahani ban gaya.'
    },
    hindi: {
      src: 'images/vc/audio/hindi.mp3',
      voice: 'Hindi Narrator · hindi.mp3',
      text: 'रात के बारह बजे थे, जब उसने अपनी पुरानी डायरी खोली और हर पन्ना एक जीवंत कहानी बन गया।'
    },
    english: {
      src: 'images/vc/audio/english.mp3',
      voice: 'English Narrator · english.mp3',
      text: 'Turn any late-night draft, web article, or PDF chapter into a calm, expressive audiobook right on your phone.'
    }
  };

  if (vcSpectrum && vcScriptLine) {
    const BAR_COUNT = 42;
    const bars = [];
    const restHeights = [];
    for (let i = 0; i < BAR_COUNT; i++) {
      const bar = document.createElement('span');
      bar.className = 'vc-bar';
      const h = 20 + Math.round(Math.abs(Math.sin(i * 0.42) * Math.cos(i * 0.17)) * 54);
      restHeights.push(h);
      bar.style.setProperty('--h', `${h}%`);
      vcSpectrum.appendChild(bar);
      bars.push(bar);
    }

    const audio = new Audio();
    audio.preload = 'metadata';
    audio.preservesPitch = true;

    let audioCtx = null;
    let analyser = null;
    let freqData = null;

    function initAnalyserIfSafe() {
      if (analyser || location.protocol === 'file:') return;
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        audioCtx = new Ctx();
        const srcNode = audioCtx.createMediaElementSource(audio);
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 128;
        analyser.smoothingTimeConstant = 0.78;
        srcNode.connect(analyser);
        analyser.connect(audioCtx.destination);
        freqData = new Uint8Array(analyser.frequencyBinCount);
      } catch {
        analyser = null;
      }
    }

    let curSpeed = 1;
    let wordEls = [];
    let animFrame = null;

    const fmtSec = (s) => {
      if (!Number.isFinite(s) || s < 0) return '0:00';
      return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    };

    function syncVisuals(nowTs) {
      const dur = audio.duration || 0;
      const cur = audio.currentTime || 0;
      const ratio = dur > 0 ? Math.min(1, cur / dur) : 0;

      if (vcTimeCur) vcTimeCur.textContent = fmtSec(cur);
      vcSpectrum.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));

      const playedBars = Math.round(ratio * BAR_COUNT);
      if (analyser && freqData && !audio.paused) {
        analyser.getByteFrequencyData(freqData);
        for (let i = 0; i < BAR_COUNT; i++) {
          const bin = Math.min(freqData.length - 1, Math.floor((i / BAR_COUNT) * (freqData.length * 0.72)));
          bars[i].style.setProperty('--h', `${16 + Math.round((freqData[bin] / 255) * 84)}%`);
          bars[i].classList.toggle('is-played', i < playedBars);
        }
      } else {
        for (let i = 0; i < BAR_COUNT; i++) {
          const h = audio.paused
            ? restHeights[i]
            : Math.max(16, Math.min(96, Math.round(restHeights[i] * (0.65 + 0.65 * Math.abs(Math.sin((nowTs || 0) * 0.008 * curSpeed + i * 0.48))))));
          bars[i].style.setProperty('--h', `${h}%`);
          bars[i].classList.toggle('is-played', i < playedBars);
        }
      }

      if (wordEls.length && dur > 0) {
        const activeW = audio.ended
          ? wordEls.length
          : audio.paused && cur === 0
            ? -1
            : Math.min(wordEls.length - 1, Math.floor(ratio * wordEls.length));

        wordEls.forEach((el, i) => {
          el.classList.toggle('is-spoken', i < activeW);
          el.classList.toggle('is-current', i === activeW);
        });
      }

      if (!audio.paused && !audio.ended) animFrame = requestAnimationFrame(syncVisuals);
      else animFrame = null;
    }

    function setPlayingUI(playing, statusText) {
      vcDeck?.classList.toggle('is-playing', playing);
      if (vcPlayIcon) vcPlayIcon.textContent = playing ? 'II' : '▶';
      if (vcPlayLabel) vcPlayLabel.textContent = playing ? 'Pause Audio' : 'Listen Live';
      if (vcPlayStatus && statusText) vcPlayStatus.textContent = statusText;
    }

    async function playAudio() {
      initAnalyserIfSafe();
      if (audioCtx?.state === 'suspended') await audioCtx.resume();
      try {
        await audio.play();
        setPlayingUI(true, `Playing · ${curSpeed}×`);
        if (!animFrame) animFrame = requestAnimationFrame(syncVisuals);
      } catch {
        setPlayingUI(false, 'Click to play MP3');
      }
    }

    function loadTrack(lang, autoPlay = false) {
      const track = VC_TRACKS[lang] || VC_TRACKS.hinglish;
      vcDeck?.setAttribute('data-lang', lang);

      audio.pause();
      cancelAnimationFrame(animFrame);
      animFrame = null;
      audio.src = track.src;
      audio.playbackRate = curSpeed;
      audio.load();

      const words = track.text.split(' ');
      vcScriptLine.innerHTML = words.map((w, i) => `<span class="vc-word" data-widx="${i}">${w}</span>`).join(' ');
      wordEls = Array.from(vcScriptLine.querySelectorAll('.vc-word'));

      wordEls.forEach((el, i) => {
        el.addEventListener('click', () => {
          if (audio.duration > 0) audio.currentTime = (i / wordEls.length) * audio.duration;
          playAudio();
        });
      });

      if (vcVoiceName) vcVoiceName.textContent = track.voice;
      if (vcTimeCur) vcTimeCur.textContent = '0:00';
      if (vcTimeDur) vcTimeDur.textContent = '0:00';
      bars.forEach((b, i) => {
        b.classList.remove('is-played');
        b.style.setProperty('--h', `${restHeights[i]}%`);
      });

      setPlayingUI(false, 'Real MP3 Ready');
      if (autoPlay) playAudio();
    }

    audio.addEventListener('loadedmetadata', () => {
      if (vcTimeDur) vcTimeDur.textContent = fmtSec(audio.duration);
    });
    audio.addEventListener('ended', () => {
      syncVisuals();
      setPlayingUI(false, 'Finished · Replay');
      if (vcPlayLabel) vcPlayLabel.textContent = '↻ Replay Audio';
    });
    audio.addEventListener('error', () => setPlayingUI(false, 'Check MP3 path'));

    vcPlayBtn?.addEventListener('click', () => {
      if (audio.paused) {
        if (audio.ended) audio.currentTime = 0;
        playAudio();
      } else {
        audio.pause();
        setPlayingUI(false, 'Paused');
        syncVisuals();
      }
    });

    vcMuteBtn?.addEventListener('click', () => {
      audio.muted = !audio.muted;
      vcMuteBtn.classList.toggle('is-muted', audio.muted);
    });

    let scrubbing = false;
    const seekByClientX = (clientX) => {
      if (!audio.duration) return;
      const r = vcSpectrum.getBoundingClientRect();
      audio.currentTime = Math.max(0, Math.min(1, (clientX - r.left) / r.width)) * audio.duration;
      syncVisuals();
    };

    vcSpectrum.addEventListener('pointerdown', (e) => {
      scrubbing = true;
      vcSpectrum.setPointerCapture?.(e.pointerId);
      seekByClientX(e.clientX);
    });
    vcSpectrum.addEventListener('pointermove', (e) => {
      if (scrubbing) seekByClientX(e.clientX);
    });
    const endScrub = () => (scrubbing = false);
    vcSpectrum.addEventListener('pointerup', endScrub);
    vcSpectrum.addEventListener('pointercancel', endScrub);

    document.querySelectorAll('#vcLangTabs .vc-ltab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const wasPlaying = !audio.paused;
        document.querySelectorAll('#vcLangTabs .vc-ltab').forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        loadTrack(btn.dataset.lang, wasPlaying);
      });
    });

    document.querySelectorAll('#vcSpeedGroup .vc-spd').forEach((btn) => {
      btn.addEventListener('click', () => {
        curSpeed = parseFloat(btn.dataset.spd) || 1;
        audio.playbackRate = curSpeed;
        document.querySelectorAll('#vcSpeedGroup .vc-spd').forEach((b) => b.classList.toggle('active', b === btn));
        if (!audio.paused && vcPlayStatus) vcPlayStatus.textContent = `Playing · ${curSpeed}×`;
      });
    });

    document.querySelectorAll('#vcInputGrid .vc-in-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#vcInputGrid .vc-in-chip').forEach((b) => b.classList.toggle('active', b === btn));
        if (vcSourceChip) vcSourceChip.textContent = `REAL VOICECRAFT AUDIO · ${btn.dataset.src}`;
        if (vcFlowPreview && btn.dataset.flow) vcFlowPreview.textContent = btn.dataset.flow;
      });
    });

    loadTrack('hinglish', false);
  }

  /* ------------------------------------------------------------------------
     [9] SECTION 05 — IIT MADRAS NPTEL CERTIFICATE (BARS, 3D TILT & COPY)
     ------------------------------------------------------------------------ */
  const certMetrics = document.getElementById('certMetrics');
  const certFills = Array.from(document.querySelectorAll('#certMetrics .cm-fill'));
  const certScoreNum = document.getElementById('certScoreNum');
  const certPlaque = document.getElementById('certPlaque');
  const certRollBtn = document.getElementById('certRollBtn');
  const certRollCopy = document.getElementById('certRollCopy');
  const certZoomBtn = document.getElementById('certZoomBtn');

  if (certMetrics && certFills.length) {
    let certAnimated = false;
    const animateCertScores = () => {
      if (certAnimated) return;
      certAnimated = true;
      certFills.forEach((bar) => {
        bar.style.width = `${bar.dataset.fill || 0}%`;
      });
      if (certScoreNum && !reducedMotion) {
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - start) / 950);
          certScoreNum.textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * 80));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    };

    if (reducedMotion) {
      animateCertScores();
    } else {
      const certObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            animateCertScores();
            certObs.unobserve(certMetrics);
          });
        },
        { threshold: 0.12 }
      );
      certObs.observe(certMetrics);

      // Immediate fallback if already scrolled into view on reload
      const r = certMetrics.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95 && r.bottom > 0) animateCertScores();
    }
  }

  if (certPlaque && !reducedMotion) {
    certPlaque.addEventListener('pointermove', (e) => {
      if (!isMouseLike(e)) return;
      const r = certPlaque.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      certPlaque.style.setProperty('--gx', `${x.toFixed(1)}px`);
      certPlaque.style.setProperty('--gy', `${y.toFixed(1)}px`);
      const nx = x / r.width - 0.5;
      const ny = y / r.height - 0.5;
      certPlaque.style.transform = `perspective(900px) rotateY(${(nx * 8).toFixed(2)}deg) rotateX(${(-ny * 8).toFixed(2)}deg) scale(1.015)`;
    });

    certPlaque.addEventListener('pointerleave', () => {
      certPlaque.style.transform = '';
    });
  }

  certZoomBtn?.addEventListener('click', () => {
    openLightbox(
      'images/nptel-cert.jpg',
      'NPTEL Elite + Silver (80%) — Python for Data Science · IIT Madras · Roll: NPTEL24CS54S552801553'
    );
  });

  certRollBtn?.addEventListener('click', async () => {
    await copyToClipboard(certRollBtn.dataset.roll || 'NPTEL24CS54S552801553');
    certRollBtn.classList.add('is-copied');
    if (certRollCopy) certRollCopy.textContent = 'Copied ✓';
    setTimeout(() => {
      certRollBtn.classList.remove('is-copied');
      if (certRollCopy) certRollCopy.textContent = 'Copy';
    }, 1800);
  });

  /* ------------------------------------------------------------------------
     [10] SECTION 06 — COLLEGE PROJECTS ARCHIVE SWITCHER
     ------------------------------------------------------------------------ */
  const archRows = Array.from(document.querySelectorAll('#archiveList .arch-row'));
  const archImg = document.getElementById('archPreviewImg');
  const archTitle = document.getElementById('archTitle');
  const archDesc = document.getElementById('archDesc');
  const archMeta = document.getElementById('archMeta');
  const archLink = document.getElementById('archDeepLink');
  const archZoomBtn = document.getElementById('archZoomBtn');

  if (archRows.length && archImg) {
    let activeArch = archRows[0];

    function selectArchiveRow(row) {
      if (!row || row === activeArch) return;
      activeArch = row;

      archRows.forEach((r) => {
        const isOn = r === row;
        r.classList.toggle('active', isOn);
        r.setAttribute('aria-selected', String(isOn));
      });

      const nextSrc = row.dataset.src;
      const nextName = row.dataset.name || '';
      if (archTitle) archTitle.textContent = nextName;
      if (archDesc) archDesc.textContent = row.dataset.desc || '';
      if (archMeta) archMeta.textContent = row.dataset.meta || '';
      if (archLink) archLink.href = row.dataset.hash || 'college.html';

      if (nextSrc) {
        archImg.style.opacity = '0.2';
        setTimeout(() => {
          archImg.src = nextSrc;
          archImg.alt = nextName;
          archImg.dataset.caption = `${nextName} — ${row.dataset.meta || ''}`;
          archImg.style.opacity = '1';
        }, 130);
      }
    }

    archRows.forEach((row) => {
      row.addEventListener('click', () => selectArchiveRow(row));
      row.addEventListener('pointerenter', (e) => {
        if (isMouseLike(e)) selectArchiveRow(row);
      });
    });

    archZoomBtn?.addEventListener('click', () => {
      openLightbox(archImg.getAttribute('src'), archImg.dataset.caption || archImg.alt);
    });
  }

  /* ------------------------------------------------------------------------
     [11] SECTION 07 — CONTACT SPOTLIGHT, EMAIL COPY & BACK-TO-TOP
     ------------------------------------------------------------------------ */
  const contactCard = document.getElementById('contactCard');
  if (contactCard && !reducedMotion) {
    contactCard.addEventListener('pointermove', (e) => {
      if (!isMouseLike(e)) return;
      const r = contactCard.getBoundingClientRect();
      contactCard.style.setProperty('--cx', `${(e.clientX - r.left).toFixed(1)}px`);
      contactCard.style.setProperty('--cy', `${(e.clientY - r.top).toFixed(1)}px`);
    });
    contactCard.addEventListener('pointerleave', () => {
      contactCard.style.removeProperty('--cx');
      contactCard.style.removeProperty('--cy');
    });
  }

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyEmailTag = document.getElementById('copyEmailTag');
  copyEmailBtn?.addEventListener('click', async () => {
    await copyToClipboard(copyEmailBtn.dataset.email || 'sumersingh71531@gmail.com');
    copyEmailBtn.classList.add('is-copied');
    if (copyEmailTag) copyEmailTag.textContent = 'Copied ✓';
    setTimeout(() => {
      copyEmailBtn.classList.remove('is-copied');
      if (copyEmailTag) copyEmailTag.textContent = 'Copy';
    }, 1800);
  });

  document.getElementById('backToTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------------
     [12] UNIFIED SCROLL SCHEDULER (SINGLE RAF FOR ALL SCROLL ANIMATIONS)
     ------------------------------------------------------------------------ */
  let masterScrollRaf = null;

  function runScrollFrame() {
    masterScrollRaf = null;
    const vh = window.innerHeight;
    const docH = document.documentElement.scrollHeight - vh;

    // 1. Top reading ink bar
    if (scrollInk && docH > 0) {
      scrollInk.style.width = `${Math.min(100, (window.scrollY / docH) * 100).toFixed(2)}%`;
    }

    // 2. Evolution scroll reactor
    onEvoScroll?.();

    // 3. Horizontal career rail (desktop)
    if (careerTrack && exhibitRail && exhibitViewport && window.innerWidth > 960) {
      const headerH = 64;
      const rect = careerTrack.getBoundingClientRect();
      const travel = Math.max(1, careerTrack.offsetHeight - (vh - headerH));
      const progress = Math.max(0, Math.min(1, (headerH - rect.top) / travel));
      const maxX = Math.max(0, exhibitRail.scrollWidth - exhibitViewport.clientWidth);

      exhibitRail.style.transform = `translate3d(${(-progress * maxX).toFixed(1)}px, 0, 0)`;
      setExhibitPill(Math.min(3, Math.round(progress * 3)));
      if (meterFill) meterFill.style.width = `${(12 + progress * 88).toFixed(1)}%`;
    }

    // 4. WashiVidia 3D scroll-fan
    onWvFanScroll?.();
  }

  const scheduleScroll = () => {
    if (!masterScrollRaf) masterScrollRaf = requestAnimationFrame(runScrollFrame);
  };

  window.addEventListener('scroll', scheduleScroll, { passive: true });
  window.addEventListener('resize', scheduleScroll, { passive: true });
  runScrollFrame();
})();