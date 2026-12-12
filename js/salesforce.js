/* ==========================================================================
   SUMER SINGH — SALESFORCE & AGENTFORCE DOSSIER INTERACTION ENGINE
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

  const desktopMq = window.matchMedia('(min-width: 961px)');
  desktopMq.addEventListener?.('change', (e) => {
    if (e.matches) closeMobileMenu();
  });

  const timeEl = document.getElementById('istTime');
  if (timeEl) {
    const fmt = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
    const syncClock = () => (timeEl.textContent = `· ${fmt.format(new Date())}`);
    syncClock();
    setInterval(syncClock, 30000);
  }

  /* ------------------------------------------------------------------------
     [2] NAV GLIDE DOT, MAGNETIC BUTTONS & TELEMETRY SPOTLIGHT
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

    const teleCard = document.getElementById('telemetryCard');
    teleCard?.addEventListener('pointermove', (e) => {
      if (!isMouseLike(e)) return;
      const r = teleCard.getBoundingClientRect();
      teleCard.style.setProperty('--tx', `${(e.clientX - r.left).toFixed(1)}px`);
      teleCard.style.setProperty('--ty', `${(e.clientY - r.top).toFixed(1)}px`);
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
  document.getElementById('lightboxBg')?.addEventListener('click', closeLb);
  document.getElementById('lightboxClose')?.addEventListener('click', closeLb);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLb();
  });

  /* ------------------------------------------------------------------------
     [4] SECTION 01 — REAL ORG SCREEN SWITCHER & ARCHITECTURE HOTSPOT PINS
     ------------------------------------------------------------------------ */
  const radarTabs = Array.from(document.querySelectorAll('#radarTabs .r-tab'));
  const radarImg = document.getElementById('radarImg');
  const pinLayer = document.getElementById('radarPinLayer');
  const pinBtns = Array.from(document.querySelectorAll('#radarPinLayer .r-pin'));
  const pinToggleBtn = document.getElementById('pinToggleBtn');
  const pinNumBadge = document.getElementById('pinNumBadge');
  const pinTitleEl = document.getElementById('radarPinTitle');
  const pinDescEl = document.getElementById('radarPinDesc');
  const capTitleEl = document.getElementById('radarCaptionTitle');
  const capDescEl = document.getElementById('radarCaptionDesc');

  const ORG_VIEWS = {
    radar: {
      src: 'images/sf/agentforce/af-live-tracking-dash.png',
      alt: 'Live Visitor Radar Dashboard built inside Salesforce LWC',
      cap: 'Live Visitor Radar LWC — Real-time visitor coordinates, session pulse & active Agentforce conversations',
      title: 'Live Visitor Radar LWC',
      desc: 'Zoho SalesIQ-inspired live view built natively on Lightning Web Components.',
      pins: [
        { x: '26%', y: '46%', t: 'Real-Time Visitor Coordinate Feed', d: 'Streams active browser sessions and geolocation onto a live Salesforce LWC radar without third-party SaaS licensing.' },
        { x: '56%', y: '54%', t: 'Active Agentforce Session Pulse',   d: 'Shows live visitor intent and ongoing AI conversations so sales reps can step in at the exact right second.' },
        { x: '80%', y: '38%', t: 'CRM-Synced Conversation History',   d: 'Captures complete chat transcripts directly against Lead and Case records for zero-loss handoffs.' }
      ]
    },
    portal: {
      src: 'images/sf/agentforce/community-site-af.png',
      alt: 'Branded Experience Cloud Support Portal with Agentforce Assistant',
      cap: 'Experience Cloud Support Portal — Branded customer self-service hub with embedded MIAW Agentforce chat',
      title: 'Agentforce Support Portal',
      desc: 'Branded Experience Cloud LWR portal with embedded MIAW Service Agent.',
      pins: [
        { x: '24%', y: '38%', t: 'Branded Experience Cloud LWR UI',  d: 'Custom-styled customer portal built for fast self-service without looking like a default Salesforce template.' },
        { x: '52%', y: '62%', t: 'Guided Knowledge & Case Routing',  d: 'Connects customer requests cleanly to standard Salesforce Cases and Omni-Channel queues.' },
        { x: '84%', y: '74%', t: 'Embedded MIAW Agentforce Widget',  d: 'Messaging for In-App and Web deployment powering instant 24/7 AI answers with seamless human escalation.' }
      ]
    }
  };

  let curView = 'radar';

  function selectPin(idx) {
    const view = ORG_VIEWS[curView];
    const pin = view?.pins[idx];
    if (!pin) return;
    pinBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
    if (pinNumBadge) pinNumBadge.textContent = `PIN 0${idx + 1}`;
    if (pinTitleEl) pinTitleEl.textContent = pin.t;
    if (pinDescEl) pinDescEl.textContent = pin.d;
  }

  function switchOrgView(viewKey) {
    const view = ORG_VIEWS[viewKey];
    if (!view || !radarImg) return;
    curView = viewKey;

    radarTabs.forEach((t) => {
      const on = t.dataset.view === viewKey;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
    });

    radarImg.style.opacity = '0.2';
    setTimeout(() => {
      radarImg.src = view.src;
      radarImg.alt = view.alt;
      radarImg.dataset.caption = view.cap;
      if (capTitleEl) capTitleEl.textContent = view.title;
      if (capDescEl) capDescEl.textContent = view.desc;

      pinBtns.forEach((btn, i) => {
        if (view.pins[i]) {
          btn.style.setProperty('--px', view.pins[i].x);
          btn.style.setProperty('--py', view.pins[i].y);
        }
      });
      selectPin(0);
      radarImg.style.opacity = '1';
    }, 150);
  }

  radarTabs.forEach((t) => t.addEventListener('click', () => switchOrgView(t.dataset.view)));
  pinBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => selectPin(i));
    btn.addEventListener('pointerenter', (e) => {
      if (isMouseLike(e)) selectPin(i);
    });
  });

  pinToggleBtn?.addEventListener('click', () => {
    const active = pinToggleBtn.classList.toggle('active');
    pinToggleBtn.setAttribute('aria-pressed', String(active));
    pinLayer?.classList.toggle('is-hidden', !active);
  });

  document.getElementById('radarZoomBtn')?.addEventListener('click', () => {
    if (radarImg) openLightbox(radarImg.getAttribute('src'), radarImg.dataset.caption || radarImg.alt);
  });

  /* ------------------------------------------------------------------------
     [5] SECTION 02 — AUTONOMOUS EMAIL-TO-QUOTE SIMULATOR
     ------------------------------------------------------------------------ */
  const rfqTabs = Array.from(document.querySelectorAll('#rfqTabs .rfq-tab'));
  const runQuoteBtn = document.getElementById('runQuoteBtn');
  const runQuoteLabel = document.getElementById('runQuoteLabel');
  const enginePanel = document.getElementById('enginePanel');
  const simProgress = document.getElementById('simProgress');
  const simSteps = Array.from(document.querySelectorAll('.sim-step'));
  const pdfReceipt = document.getElementById('pdfReceipt');

  const RFQ_PRESETS = [
    {
      sender: 'procurement@apex-industrial.example',
      subject: 'Urgent RFQ — Q1 CNC Valves & Gasket Batch',
      body: 'Hi team, we need a formal quotation for 40× Heavy Brass Valves (Series-B) and 120× Thermal Seal Kits delivered to Jaipur by month-end. Full dimensional specs are in the attached PDF.',
      attach: 'cnc_valve_specs_2026.pdf · 418 KB',
      lead: 'Apex Industrial — Q1 RFQ',
      items: [
        ['Heavy Brass Valve (Series-B)', '40', '₹1,92,000'],
        ['Thermal Seal Kit (OEM)', '120', '₹54,000']
      ],
      total: '₹2,46,000',
      pdf: 'Quote_ApexIndustrial_2026.pdf',
      latency: '1.8s'
    },
    {
      sender: 'orders@mewar-jewels.example',
      subject: 'Festive Custom Polki & 22K Bangle Order',
      body: 'Looking for wholesale pricing on 12× 22K Hallmarked Bangle Sets and 8× Custom Polki Chokers with our enclosed carat weight breakdown sheet.',
      attach: 'festive_carat_matrix.xlsx · 192 KB',
      lead: 'Mewar Jewels — Festive Wholesale',
      items: [
        ['22K Hallmarked Bangle Set', '12', '₹14,40,000'],
        ['Custom Polki Choker (Certified)', '8', '₹9,60,000']
      ],
      total: '₹24,00,000',
      pdf: 'Quote_MewarJewels_Festive.pdf',
      latency: '2.1s'
    },
    {
      sender: 'desk@royal-trails.example',
      subject: '4-Day Rajasthan Corporate Offsite (35 Guests)',
      body: 'Please share a complete quote for 35 guests covering Jaipur–Udaipur heritage stays, 2 luxury coaches, and guided fort tours as detailed in our itinerary doc.',
      attach: 'offsite_itinerary_35pax.docx · 284 KB',
      lead: 'Royal Trails — 35-Guest Offsite',
      items: [
        ['Heritage Stay & Dining (3N / 35 Pax)', '35', '₹5,25,000'],
        ['Luxury Coach + Guided Fort Circuit', '2', '₹1,15,000']
      ],
      total: '₹6,40,000',
      pdf: 'Quote_RoyalTrails_35Pax.pdf',
      latency: '1.6s'
    }
  ];

  let curRfq = 0;
  let simBusy = false;

  function renderRfqInbox(idx) {
    const d = RFQ_PRESETS[idx];
    if (!d) return;
    curRfq = idx;
    rfqTabs.forEach((t, i) => {
      t.classList.toggle('active', i === idx);
      t.setAttribute('aria-selected', String(i === idx));
    });
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('rfqSender', d.sender);
    set('rfqSubject', d.subject);
    set('rfqBody', d.body);
    set('rfqAttach', d.attach);
  }

  function renderQuoteOutput(d) {
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('simLeadName', d.lead);
    set('simLeadStatus', '● Quote Ready');
    set('simTotal', d.total);
    set('simPdfTitle', d.pdf);
    set('simPdfSub', 'Auto-attached under Lead record · Zero manual entry');
    set('simLatency', d.latency);
    const tbody = document.getElementById('simItemsBody');
    if (tbody) {
      tbody.innerHTML = d.items
        .map((row) => `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td></tr>`)
        .join('');
    }
  }

  function runQuotePipeline() {
    if (simBusy) return;
    simBusy = true;
    const d = RFQ_PRESETS[curRfq];
    if (runQuoteBtn) runQuoteBtn.disabled = true;
    if (runQuoteLabel) runQuoteLabel.textContent = 'Running Agentforce...';
    enginePanel?.classList.add('is-running');
    pdfReceipt?.classList.remove('is-pop');
    simSteps.forEach((s) => s.classList.remove('is-active', 'is-done'));
    if (simProgress) simProgress.style.width = '10%';

    const statusEl = document.getElementById('simLeadStatus');
    const stepLabels = ['Reading Email...', 'Creating Lead...', 'Parsing PDF Specs...', 'Building Quote PDF...'];

    simSteps.forEach((step, i) => {
      setTimeout(() => {
        if (i > 0) {
          simSteps[i - 1].classList.remove('is-active');
          simSteps[i - 1].classList.add('is-done');
        }
        step.classList.add('is-active');
        if (statusEl) statusEl.textContent = `◌ ${stepLabels[i]}`;
        if (simProgress) simProgress.style.width = `${(i + 1) * 25}%`;

        if (i === simSteps.length - 1) {
          setTimeout(() => {
            step.classList.remove('is-active');
            step.classList.add('is-done');
            enginePanel?.classList.remove('is-running');
            renderQuoteOutput(d);
            pdfReceipt?.classList.add('is-pop');
            if (runQuoteBtn) runQuoteBtn.disabled = false;
            if (runQuoteLabel) runQuoteLabel.textContent = '↻ Replay Pipeline';
            simBusy = false;
          }, 420);
        }
      }, i * 440);
    });
  }

  rfqTabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      if (simBusy) return;
      renderRfqInbox(i);
      runQuotePipeline();
    });
  });

  runQuoteBtn?.addEventListener('click', runQuotePipeline);

  /* ------------------------------------------------------------------------
     [6] SECTION 03 — SLACK × SALESFORCE & MCP INTERACTIVE WORKBENCH
     ------------------------------------------------------------------------ */
  const bridgeStage = document.getElementById('bridgeStage');
  const bridgeTabs = Array.from(document.querySelectorAll('#bridgeTabs .br-tab'));
  const f1Select = document.getElementById('brField1Select');
  const f2Select = document.getElementById('brField2Select');
  const brExecBtn = document.getElementById('brExecBtn');
  const brBeam = document.getElementById('brBeam');
  const brDestNode = document.getElementById('brDestNode');

  const BRIDGE_MODES = {
    upload: {
      badge: 'SLACK GLOBAL SHORTCUT',
      leftTitle: 'Any-Channel File → Salesforce',
      f1Label: 'Select File from Slack',
      f1Opts: ['client_proposal_v3.pdf', 'signed_nda_scan.pdf', 'site_survey_photos.zip'],
      f2Label: 'Target Salesforce Record',
      f2Opts: ['Account · #AC-408', 'Opportunity · Q1 Deal', 'Case · #0004192'],
      proto: 'Python · SF REST',
      logo: 'images/sf/sf-logo.png',
      rightTitle: 'Salesforce Record Files',
      summary: '<strong>Workflow:</strong> Trigger a global shortcut from <em>any</em> Slack channel, choose any file and target Salesforce record, and attach it directly under that record—no tab switching.',
      makeReceipt: (a, b) => `Uploaded <strong>${a}</strong> and linked cleanly under <strong>${b}</strong> via Salesforce ContentVersion API.`
    },
    pdf: {
      badge: 'SLACK MODAL FORM',
      leftTitle: 'Channel Form → Targeted PDF',
      f1Label: 'Report Template',
      f1Opts: ['Weekly Deal Summary', 'Client Quotation Sheet', 'Project Handover Pack'],
      f2Label: 'Deliver Directly To',
      f2Opts: ['@sales-director (DM)', '@account-manager (DM)', '#enterprise-deals'],
      proto: 'Python · PDF Gen',
      logo: 'images/sf/slack-logo.png',
      rightTitle: 'Slack Targeted Delivery',
      summary: '<strong>Workflow:</strong> Fill a lightweight form inside any Slack channel; Python compiles a formatted PDF on the fly and delivers it straight to the chosen teammate.',
      makeReceipt: (a, b) => `Compiled <strong>${a}.pdf</strong> from modal inputs and delivered directly to <strong>${b}</strong> in Slack.`
    },
    mcp: {
      badge: 'CLAUDE & GEMINI MCP',
      leftTitle: 'Direct CRM + Word Doc Export',
      f1Label: 'MCP Tool Action',
      f1Opts: ['Audit Org Schema & Flows', 'Fetch Q1 Pipeline Summary', 'Generate Solution Proposal'],
      f2Label: 'Output Target',
      f2Opts: ['Formatted Word (.docx)', 'Live Salesforce Query', 'Release Runbook (.md)'],
      proto: 'MCP Server · Local',
      logo: 'images/sf/af-logo.png',
      rightTitle: 'MCP Execution Output',
      summary: '<strong>Workflow:</strong> Custom MCP bridge connecting Claude &amp; Gemini directly to Salesforce metadata and local document generators for structured Word exports in seconds.',
      makeReceipt: (a, b) => `Executed <strong>${a}</strong> over MCP and exported structured output to <strong>${b}</strong>.`
    }
  };

  let curBridge = 'upload';

  function loadBridgeMode(modeKey) {
    const m = BRIDGE_MODES[modeKey];
    if (!m) return;
    curBridge = modeKey;
    bridgeStage?.setAttribute('data-mode', modeKey);

    bridgeTabs.forEach((t) => {
      const on = t.dataset.brmode === modeKey;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
    });

    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('brLeftBadge', m.badge);
    set('brLeftTitle', m.leftTitle);
    set('brField1Label', m.f1Label);
    set('brField2Label', m.f2Label);
    set('brProto', m.proto);
    set('brRightTitle', m.rightTitle);
    set('brRightStatus', 'Ready');

    const logo = document.getElementById('brRightLogo');
    if (logo) logo.src = m.logo;
    const sum = document.getElementById('brSummary');
    if (sum) sum.innerHTML = m.summary;

    if (f1Select) f1Select.innerHTML = m.f1Opts.map((o) => `<option value="${o}">${o}</option>`).join('');
    if (f2Select) f2Select.innerHTML = m.f2Opts.map((o) => `<option value="${o}">${o}</option>`).join('');

    brDestNode?.classList.remove('is-hit');
    const rec = document.getElementById('brReceipt');
    if (rec) rec.textContent = 'Select parameters on the left and click Execute to run this bridge.';
  }

  bridgeTabs.forEach((t) => t.addEventListener('click', () => loadBridgeMode(t.dataset.brmode)));

  brExecBtn?.addEventListener('click', () => {
    const m = BRIDGE_MODES[curBridge];
    if (!m) return;
    const v1 = f1Select?.value || m.f1Opts[0];
    const v2 = f2Select?.value || m.f2Opts[0];

    brBeam?.classList.remove('go');
    void brBeam?.offsetWidth;
    brBeam?.classList.add('go');
    brDestNode?.classList.remove('is-hit');

    const status = document.getElementById('brRightStatus');
    if (status) status.textContent = 'Running...';

    setTimeout(() => {
      brDestNode?.classList.add('is-hit');
      if (status) status.textContent = '● Completed ✓';
      const rec = document.getElementById('brReceipt');
      if (rec) rec.innerHTML = m.makeReceipt(v1, v2);
    }, 460);
  });

  loadBridgeMode('upload');

  /* ------------------------------------------------------------------------
     [7] SECTION 04 — INDUSTRY MATRIX FILTER & BACK TO TOP
     ------------------------------------------------------------------------ */
  const indFilters = Array.from(document.querySelectorAll('#indFilters .ind-filter'));
  const indCards = Array.from(document.querySelectorAll('#indGrid .ind-card'));

  indFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.cat;
      indFilters.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      indCards.forEach((card) => {
        const cats = (card.dataset.cats || '').split(' ');
        card.classList.toggle('is-hidden', cat !== 'all' && !cats.includes(cat));
      });
    });
  });

  document.getElementById('backToTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------------
     [8] UNIFIED SCROLL SCHEDULER (TOP INK BAR + CINEMA SCALE REVEAL)
     ------------------------------------------------------------------------ */
  const scrollInk = document.getElementById('scrollInk');
  const radarStage = document.getElementById('radarStage');
  let rafId = null;

  function onScrollFrame() {
    rafId = null;
    const vh = window.innerHeight;
    const docH = document.documentElement.scrollHeight - vh;

    if (scrollInk && docH > 0) {
      scrollInk.style.width = `${Math.min(100, (window.scrollY / docH) * 100).toFixed(2)}%`;
    }

    if (radarStage && !reducedMotion && window.innerWidth > 960) {
      const r = radarStage.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh - r.top) / (vh * 0.72)));
      radarStage.style.transform = `scale(${(0.955 + p * 0.045).toFixed(4)})`;
    }
  }

  const scheduleScroll = () => {
    if (!rafId) rafId = requestAnimationFrame(onScrollFrame);
  };

  window.addEventListener('scroll', scheduleScroll, { passive: true });
  window.addEventListener('resize', scheduleScroll, { passive: true });
  onScrollFrame();
})();