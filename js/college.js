/* ==========================================================================
   SUMER SINGH — ORIGIN ARCHIVE & 37-SCREEN INTERACTIVE GALLERY ENGINE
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
     [2] NAV GLIDE DOT, MAGNETIC BUTTONS & CARD SPOTLIGHTS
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

    const wireGlow = (el, vx, vy) => {
      el?.addEventListener('pointermove', (e) => {
        if (!isMouseLike(e)) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty(vx, `${(e.clientX - r.left).toFixed(1)}px`);
        el.style.setProperty(vy, `${(e.clientY - r.top).toFixed(1)}px`);
      });
    };
    wireGlow(document.getElementById('growthCard'), '--gx', '--gy');
    wireGlow(document.getElementById('turningCard'), '--tx', '--ty');
  }

  /* ------------------------------------------------------------------------
     [3] SCROLL REVEALS & MULTI-SCREEN CAROUSEL LIGHTBOX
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
  const lbCount = document.getElementById('lbCount');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  let lbList = [];
  let lbIdx = 0;

  function renderLightboxSlide() {
    const item = lbList[lbIdx];
    if (!item || !lbImg) return;
    lbImg.src = item.src;
    lbImg.alt = item.cap || '';
    if (lbCap) lbCap.textContent = item.cap || '';
    const multi = lbList.length > 1;
    lbPrev?.classList.toggle('is-hidden', !multi);
    lbNext?.classList.toggle('is-hidden', !multi);
    if (lbCount) lbCount.textContent = multi ? `${String(lbIdx + 1).padStart(2, '0')} / ${String(lbList.length).padStart(2, '0')}` : '';
  }

  function openGalleryLightbox(items, startIdx = 0) {
    if (!lb || !items?.length) return;
    lbList = items;
    lbIdx = ((startIdx % items.length) + items.length) % items.length;
    renderLightboxSlide();
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
  }

  const closeLb = () => {
    lb?.classList.remove('open');
    lb?.setAttribute('aria-hidden', 'true');
  };

  lbPrev?.addEventListener('click', () => {
    if (lbList.length < 2) return;
    lbIdx = (lbIdx - 1 + lbList.length) % lbList.length;
    renderLightboxSlide();
  });
  lbNext?.addEventListener('click', () => {
    if (lbList.length < 2) return;
    lbIdx = (lbIdx + 1) % lbList.length;
    renderLightboxSlide();
  });
  document.getElementById('lightboxBg')?.addEventListener('click', closeLb);
  document.getElementById('lightboxClose')?.addEventListener('click', closeLb);

  document.addEventListener('keydown', (e) => {
    if (!lb?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') lbPrev?.click();
    if (e.key === 'ArrowRight') lbNext?.click();
  });

  /* ------------------------------------------------------------------------
     [4] HERO — 4-ACT GROWTH CONSOLE
     ------------------------------------------------------------------------ */
  const actBtns = Array.from(document.querySelectorAll('#actTabs .act-btn'));
  const ACTS = [
    {
      era: 'ACT I · PURE LOGIC & CONSOLE UI',
      title: 'From Black Terminal to Structured Systems',
      desc: 'Started with pure C & C++—building custom colored menus, file persistence, and soft-delete restore without a single framework.',
      bars: [78, 56, 44, 52],
      builds: 'Key Builds: C Colored SMS · C++ OOP SMS',
      href: '#c-sms'
    },
    {
      era: 'ACT II · DESKTOP UTILITIES & AUTOMATION',
      title: 'Solving Everyday Friction With Focused Tools',
      desc: 'Shifted from assignments to practical tools—building offline text encryption and guided spreadsheet data-entry software.',
      bars: [82, 68, 62, 68],
      builds: 'Key Builds: Encryption Utility · Excel Manager',
      href: '#encryption'
    },
    {
      era: 'ACT III · FULL-STACK WEB, AUTH & MYSQL',
      title: 'Real Multi-User Apps & Origin Portfolio',
      desc: 'Moved into browsers, relational databases, and sessions—shipping Remus SMS, ChatsApp real-time messaging, and my first static portfolio.',
      bars: [88, 86, 78, 84],
      builds: 'Key Builds: Remus SMS · ChatsApp · First Portfolio',
      href: '#remus-sms'
    },
    {
      era: 'ACT IV · THE BUILDER MIND (PRE-IBIRDS)',
      title: 'Full-Fledged Flask REST App → Pro Career',
      desc: 'Put everything together into a Flask + SQLAlchemy portfolio with OTP login, CMS dashboard, and automated mail—landing my role at iBirds.',
      bars: [96, 95, 92, 98],
      builds: 'Milestone: Flask REST Portfolio · NPTEL Elite 80%',
      href: '#turning-point'
    }
  ];

  actBtns.forEach((btn, i) => {
    btn.addEventListener('click', () => {
      const a = ACTS[i];
      if (!a) return;
      actBtns.forEach((b, idx) => {
        b.classList.toggle('active', idx === i);
        b.setAttribute('aria-selected', String(idx === i));
      });
      const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
      set('actEra', a.era);
      set('actTitle', a.title);
      set('actDesc', a.desc);
      set('actBuilds', a.builds);
      const jump = document.getElementById('actJump');
      if (jump) jump.href = a.href;

      const ids = ['gbLogic', 'gbData', 'gbUi', 'gbShip'];
      ids.forEach((id, k) => {
        const bar = document.getElementById(id);
        if (bar) bar.style.width = `${a.bars[k]}%`;
      });
    });
  });

  /* ------------------------------------------------------------------------
     [5] SECTION 01 — SAME PROBLEM, REBUILT 3 TIMES (#sms-evolution)
     ------------------------------------------------------------------------ */
  const genBtns = Array.from(document.querySelectorAll('#genSwitch .gen-btn'));
  const genDots = Array.from(document.querySelectorAll('.gsd'));
  const genImg = document.getElementById('genImg');

  const SMS_GENS = [
    {
      badge: 'GENERATION 01 · ANSI COLORED CONSOLE',
      kicker: 'V1 · LEARNING HOW MEMORY & FLOW WORK',
      title: 'C Colored Console Student System',
      desc: 'Instead of accepting plain white text prompts, I styled custom ANSI color menus in pure C with structured add, view, search, modify, and delete flows.',
      img: 'images/College Projects/C Colored Student Management System/0-home.png',
      list: [
        'Built custom terminal layout & color hierarchy from scratch',
        'Mastered low-level file persistence & pointer safety',
        'First lesson: even a console tool feels better with clear UI'
      ],
      href: '#c-sms',
      cta: 'Inspect all 6 screens below ↓'
    },
    {
      badge: 'GENERATION 02 · OOP + SOFT-DELETE RESTORE',
      kicker: 'V2 · DESIGNING FOR REAL-WORLD MISTAKES',
      title: 'C++ OOP Student System (With Restore)',
      desc: 'Re-architected the codebase cleanly using Object-Oriented C++—adding multi-step editing and a full soft-delete recycle bin so deleted records can be restored safely.',
      img: 'images/College Projects/CPP Student Management System/7-restore.PNG',
      list: [
        'Structured classes & encapsulation replacing procedural spaghetti',
        'Added soft-delete & instant record restore safety net',
        'Expanded to 8 dedicated screens covering every CRUD edge case'
      ],
      href: '#cpp-sms',
      cta: 'Inspect all 8 screens below ↓'
    },
    {
      badge: 'GENERATION 03 · BROWSER PORTAL + MYSQL',
      kicker: 'V3 · MOVING TO RELATIONAL WEB APPS',
      title: 'Remus SMS — PHP & MySQL Web Portal',
      desc: 'Brought the system out of the terminal and into the browser—backed by MySQL tables, XAMPP server routing, and clean responsive Bootstrap web screens.',
      img: 'images/College Projects/PHP Student Management System - Remus SMS/1RSMS-HOME.PNG',
      list: [
        'Migrated flat files into normalized MySQL database tables',
        'Born under the Remus brand name for the very first time',
        'Direct bridge into multi-user web apps like ChatsApp & Flask'
      ],
      href: '#remus-sms',
      cta: 'Inspect all 5 screens below ↓'
    }
  ];

  let curGen = 0;

  function setGeneration(idx) {
    const g = SMS_GENS[idx];
    if (!g) return;
    curGen = idx;
    genBtns.forEach((b, i) => {
      b.classList.toggle('active', i === idx);
      b.setAttribute('aria-selected', String(i === idx));
    });
    genDots.forEach((d, i) => d.classList.toggle('active', i === idx));

    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('genBadge', g.badge);
    set('genKicker', g.kicker);
    set('genTitle', g.title);
    set('genDesc', g.desc);

    const listEl = document.getElementById('genList');
    if (listEl) listEl.innerHTML = g.list.map((li) => `<li>${li}</li>`).join('');

    const link = document.getElementById('genDeepLink');
    if (link) {
      link.href = g.href;
      link.textContent = g.cta;
    }

    if (genImg) {
      genImg.style.opacity = '0.2';
      setTimeout(() => {
        genImg.src = g.img;
        genImg.alt = g.title;
        genImg.style.opacity = '1';
      }, 140);
    }
  }

  genBtns.forEach((b, i) => b.addEventListener('click', () => setGeneration(i)));
  const openGenLightbox = () => {
    const items = SMS_GENS.map((g) => ({ src: g.img, cap: `${g.title} — ${g.badge}` }));
    openGalleryLightbox(items, curGen);
  };
  genImg?.addEventListener('click', openGenLightbox);
  document.getElementById('genZoomBtn')?.addEventListener('click', openGenLightbox);

  /* ------------------------------------------------------------------------
     [6] SECTION 02 — ALL 7 PROJECTS & 37 EXACT-CASE SCREENSHOTS (#archive)
     ------------------------------------------------------------------------ */
  const ARCHIVE_DATA = {
    'c-sms': {
      title: 'C Colored Student Management System',
      screens: [
        { label: 'Home Menu',     src: 'images/College Projects/C Colored Student Management System/0-home.png' },
        { label: 'Add Record',    src: 'images/College Projects/C Colored Student Management System/1-add.png' },
        { label: 'View All',      src: 'images/College Projects/C Colored Student Management System/2-view.png' },
        { label: 'Modify Record', src: 'images/College Projects/C Colored Student Management System/3-modify.png' },
        { label: 'Delete Record', src: 'images/College Projects/C Colored Student Management System/4-delete.png' },
        { label: 'Search',        src: 'images/College Projects/C Colored Student Management System/5-search.png' }
      ]
    },
    'cpp-sms': {
      title: 'C++ Student Management System',
      screens: [
        { label: 'Home Dashboard', src: 'images/College Projects/CPP Student Management System/2-home.PNG' },
        { label: 'Add Student',    src: 'images/College Projects/CPP Student Management System/1-add.PNG' },
        { label: 'View Records',   src: 'images/College Projects/CPP Student Management System/3-view.PNG' },
        { label: 'Modify Step 1',  src: 'images/College Projects/CPP Student Management System/4-modify-1.PNG' },
        { label: 'Modify Step 2',  src: 'images/College Projects/CPP Student Management System/4-modify-2.PNG' },
        { label: 'Search Record',  src: 'images/College Projects/CPP Student Management System/5-search.PNG' },
        { label: 'Soft Delete',    src: 'images/College Projects/CPP Student Management System/6-delete.PNG' },
        { label: 'Restore Bin',    src: 'images/College Projects/CPP Student Management System/7-restore.PNG' }
      ]
    },
    encryption: {
      title: 'Text Encryption & Decryption Tool',
      screens: [
        { label: 'Home Screen',  src: 'images/College Projects/Encryption And Decryption/1-home.PNG' },
        { label: 'Encrypt Mode', src: 'images/College Projects/Encryption And Decryption/2-encryption-screen.PNG' },
        { label: 'Decrypt Mode', src: 'images/College Projects/Encryption And Decryption/3-decryption-screen.PNG' }
      ]
    },
    'excel-tool': {
      title: 'Excel Data Entry & Viewer',
      screens: [
        { label: 'Home View',     src: 'images/College Projects/Excel/1-home.png' },
        { label: 'Add Flow 1',    src: 'images/College Projects/Excel/2-add-1.png' },
        { label: 'Add Flow 2',    src: 'images/College Projects/Excel/2-add-2.png' },
        { label: 'Add Flow 3',    src: 'images/College Projects/Excel/2-add-3.png' },
        { label: 'Records Table', src: 'images/College Projects/Excel/3-show.png' }
      ]
    },
    'remus-sms': {
      title: 'Remus SMS — PHP Student Portal',
      screens: [
        { label: 'Portal Home',   src: 'images/College Projects/PHP Student Management System - Remus SMS/1RSMS-HOME.PNG' },
        { label: 'Add Student',   src: 'images/College Projects/PHP Student Management System - Remus SMS/2RSMS-ADD.PNG' },
        { label: 'Show Records',  src: 'images/College Projects/PHP Student Management System - Remus SMS/3RSMS-SHOW.PNG' },
        { label: 'Update View 1', src: 'images/College Projects/PHP Student Management System - Remus SMS/4RSMS-UPDATE1.PNG' },
        { label: 'Update View 2', src: 'images/College Projects/PHP Student Management System - Remus SMS/4RSMS-UPDATE2.PNG' }
      ]
    },
    chatsapp: {
      title: 'ChatsApp — Real-Time Messaging',
      screens: [
        { label: 'Chat Workspace', src: 'images/College Projects/ChatsApp/3-home.PNG' },
        { label: 'Login Screen',   src: 'images/College Projects/ChatsApp/1-login.PNG' },
        { label: 'Register',       src: 'images/College Projects/ChatsApp/2-register.PNG' },
        { label: 'Friends List',   src: 'images/College Projects/ChatsApp/4-friends-list.PNG' },
        { label: 'Add Friend',     src: 'images/College Projects/ChatsApp/5-add-friend.PNG' },
        { label: 'User Search',    src: 'images/College Projects/ChatsApp/6-search.PNG' }
      ]
    },
    'first-portfolio': {
      title: 'First Static Portfolio (Origin)',
      screens: [
        { label: 'Landing Hero',     src: 'images/College Projects/First Static Portfolio/home.png' },
        { label: 'Skills Section',   src: 'images/College Projects/First Static Portfolio/skills.png' },
        { label: 'Projects Section', src: 'images/College Projects/First Static Portfolio/projects.png' },
        { label: 'Footer Section',   src: 'images/College Projects/First Static Portfolio/footer.png' }
      ]
    }
  };

  document.querySelectorAll('.exhibit-card').forEach((card) => {
    const key = card.dataset.proj;
    const proj = ARCHIVE_DATA[key];
    if (!proj) return;

    const mainImg = card.querySelector('.ex-main-img');
    const strip = card.querySelector('.ex-strip');
    const counter = card.querySelector('.ex-counter');
    const labelEl = card.querySelector('.ex-screen-label');
    const prevBtn = card.querySelector('.ex-prev');
    const nextBtn = card.querySelector('.ex-next');
    const zoomBtn = card.querySelector('.ex-zoom');

    let cur = 0;
    const total = proj.screens.length;

    // Build filmstrip thumbnails dynamically for all 37 screens
    const thumbs = proj.screens.map((sc, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ex-thumb${idx === 0 ? ' active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === 0));
      btn.innerHTML = `<img src="${sc.src}" alt="${proj.title} — ${sc.label}" loading="lazy" /><span>${sc.label}</span>`;
      btn.addEventListener('click', () => setSlide(idx));
      strip?.appendChild(btn);
      return btn;
    });

    function setSlide(idx) {
      cur = ((idx % total) + total) % total;
      const sc = proj.screens[cur];
      thumbs.forEach((t, i) => {
        t.classList.toggle('active', i === cur);
        t.setAttribute('aria-selected', String(i === cur));
      });
      if (counter) counter.textContent = `${String(cur + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      if (labelEl) labelEl.textContent = sc.label;

      if (mainImg && mainImg.getAttribute('src') !== sc.src) {
        mainImg.style.opacity = '0.2';
        setTimeout(() => {
          mainImg.src = sc.src;
          mainImg.alt = `${proj.title} — ${sc.label}`;
          mainImg.style.opacity = '1';
        }, 120);
      }
    }

    const openProjectLightbox = () => {
      const items = proj.screens.map((s) => ({ src: s.src, cap: `${proj.title} — ${s.label}` }));
      openGalleryLightbox(items, cur);
    };

    prevBtn?.addEventListener('click', () => setSlide(cur - 1));
    nextBtn?.addEventListener('click', () => setSlide(cur + 1));
    mainImg?.addEventListener('click', openProjectLightbox);
    zoomBtn?.addEventListener('click', openProjectLightbox);
  });

  // Track Filter Tabs
  const filterBtns = Array.from(document.querySelectorAll('#archiveFilters .f-btn'));
  const exhibitCards = Array.from(document.querySelectorAll('.exhibit-card'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      exhibitCards.forEach((card) => {
        card.classList.toggle('is-hidden', cat !== 'all' && card.dataset.cat !== cat);
      });
    });
  });

  /* ------------------------------------------------------------------------
     [7] SCROLL SCHEDULER (TOP INK BAR + VERTICAL JOURNEY SPINE) & BACK TO TOP
     ------------------------------------------------------------------------ */
  const scrollInk = document.getElementById('scrollInk');
  const journeyWrap = document.getElementById('journeyWrap');
  const journeyFill = document.getElementById('journeySpineFill');
  let rafId = null;

  function onScrollFrame() {
    rafId = null;
    const vh = window.innerHeight;
    const docH = document.documentElement.scrollHeight - vh;

    if (scrollInk && docH > 0) {
      scrollInk.style.width = `${Math.min(100, (window.scrollY / docH) * 100).toFixed(2)}%`;
    }

    if (journeyWrap && journeyFill && window.innerWidth > 960) {
      const r = journeyWrap.getBoundingClientRect();
      const p = Math.max(0.06, Math.min(1, (vh * 0.65 - r.top) / Math.max(1, r.height)));
      journeyFill.style.height = `${(p * 100).toFixed(1)}%`;
    }
  }

  const scheduleScroll = () => {
    if (!rafId) rafId = requestAnimationFrame(onScrollFrame);
  };

  window.addEventListener('scroll', scheduleScroll, { passive: true });
  window.addEventListener('resize', scheduleScroll, { passive: true });
  onScrollFrame();

  document.getElementById('backToTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();