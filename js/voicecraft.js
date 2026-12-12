/* ==========================================================================
   REMUS VOICECRAFT — REAL-AUDIO STUDIO & DUAL-THEME INTERACTION ENGINE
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
     [2] NAV GLIDE DOT, MAGNETIC BUTTONS & HERO DUAL-POLARITY STAGE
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
    openLightbox('images/vc/vc-dash.jpg', 'Remus VoiceCraft — Acoustic Narrative Engine by Remus Studio');
  });
  document.getElementById('lightboxBg')?.addEventListener('click', closeLb);
  document.getElementById('lightboxClose')?.addEventListener('click', closeLb);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLb();
  });

  // Hero Dual-Polarity Interactive Phone Crossover & 3D Tilt
  const heroStage = document.getElementById('heroStage');
  const heroDarkPhone = document.getElementById('heroDarkPhone');
  const heroLightPhone = document.getElementById('heroLightPhone');
  const heroLeadLabel = document.getElementById('heroLeadLabel');
  const heroRings = document.getElementById('heroRings');

  function setHeroPolarity(lead) {
    if (!heroStage) return;
    heroStage.setAttribute('data-lead', lead);
    if (heroLeadLabel) {
      heroLeadLabel.innerHTML = lead === 'light' ? 'Leading: <b>Daylight Light</b>' : 'Leading: <b>Midnight Dark</b>';
    }
  }

  document.getElementById('heroFlipBtn')?.addEventListener('click', () => {
    const next = heroStage?.getAttribute('data-lead') === 'dark' ? 'light' : 'dark';
    setHeroPolarity(next);
  });

  heroDarkPhone?.addEventListener('click', () => {
    if (heroStage?.getAttribute('data-lead') !== 'dark') setHeroPolarity('dark');
    else openLightbox('images/vc/vc-dark/vc-front-dark.jpg', 'Remus VoiceCraft — Story Studio (Midnight Dark)');
  });

  heroLightPhone?.addEventListener('click', () => {
    if (heroStage?.getAttribute('data-lead') !== 'light') setHeroPolarity('light');
    else openLightbox('images/vc/vc-light/vc-front-light.jpg', 'Remus VoiceCraft — Story Studio (Daylight Light)');
  });

  if (heroStage && !reducedMotion) {
    heroStage.addEventListener('pointermove', (e) => {
      if (!isMouseLike(e)) return;
      const r = heroStage.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      heroStage.style.setProperty('--ry', `${(nx * 12).toFixed(2)}deg`);
      heroStage.style.setProperty('--rx', `${(-ny * 9).toFixed(2)}deg`);
    });
    heroStage.addEventListener('pointerleave', () => {
      heroStage.style.setProperty('--rx', '0deg');
      heroStage.style.setProperty('--ry', '0deg');
    });
  }

  /* ------------------------------------------------------------------------
     [4] SECTION 01 — FLAGSHIP REAL-AUDIO STUDIO (MP3 + 42-BAR + WORD SEEK)
     ------------------------------------------------------------------------ */
  const vcDeck = document.getElementById('vcAudioDeck');
  const vcSpectrum = document.getElementById('vcSpectrum');
  const vcScriptLine = document.getElementById('vcScriptLine');
  const vcPlayBtn = document.getElementById('vcPlayBtn');
  const vcPlayIcon = document.getElementById('vcPlayIcon');
  const vcPlayLabel = document.getElementById('vcPlayLabel');
  const vcPlayStatus = document.getElementById('vcPlayStatus');
  const vcVoiceName = document.getElementById('vcVoiceName');
  const vcMuteBtn = document.getElementById('vcMuteBtn');
  const vcLoopBtn = document.getElementById('vcLoopBtn');
  const vcTimeCur = document.getElementById('vcTimeCur');
  const vcTimeDur = document.getElementById('vcTimeDur');
  const vcRadCore = document.getElementById('vcRadCore');
  const vcDownloadSample = document.getElementById('vcDownloadSample');

  const VC_TRACKS = {
    hinglish: {
      src: 'images/vc/audio/hinglish.mp3',
      voice: 'Hinglish Storyteller · Smooth Phonetics',
      text: 'Raat ke barah baje the, jab usne apna purana notebook khola aur har chapter ek zinda kahani ban gaya.'
    },
    hindi: {
      src: 'images/vc/audio/hindi.mp3',
      voice: 'Hindi Narrator · Expressive Devanagari Cadence',
      text: 'रात के बारह बजे थे, जब उसने अपनी पुरानी डायरी खोली और हर पन्ना एक जीवंत कहानी बन गया।'
    },
    english: {
      src: 'images/vc/audio/english.mp3',
      voice: 'English Narrator · Calm Offline Audiobook',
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
      const h = 20 + Math.round(Math.abs(Math.sin(i * 0.42) * Math.cos(i * 0.17)) * 56);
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
      let energy = 0;

      if (analyser && freqData && !audio.paused) {
        analyser.getByteFrequencyData(freqData);
        for (let i = 0; i < BAR_COUNT; i++) {
          const bin = Math.min(freqData.length - 1, Math.floor((i / BAR_COUNT) * (freqData.length * 0.72)));
          const val = freqData[bin] / 255;
          energy += val;
          bars[i].style.setProperty('--h', `${16 + Math.round(val * 84)}%`);
          bars[i].classList.toggle('is-played', i < playedBars);
        }
        energy /= BAR_COUNT;
      } else {
        for (let i = 0; i < BAR_COUNT; i++) {
          const wave = Math.abs(Math.sin((nowTs || 0) * 0.008 * curSpeed + i * 0.48));
          const h = audio.paused
            ? restHeights[i]
            : Math.max(16, Math.min(96, Math.round(restHeights[i] * (0.65 + 0.65 * wave))));
          if (!audio.paused) energy += wave / BAR_COUNT;
          bars[i].style.setProperty('--h', `${h}%`);
          bars[i].classList.toggle('is-played', i < playedBars);
        }
      }

      if (vcRadCore) {
        vcRadCore.style.transform = audio.paused ? 'scale(1)' : `scale(${(1 + energy * 0.22).toFixed(3)})`;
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
      heroRings?.classList.toggle('is-live', playing);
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

      if (vcDownloadSample) vcDownloadSample.href = track.src;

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
      if (vcRadCore) vcRadCore.style.transform = 'scale(1)';
      bars.forEach((b, i) => {
        b.classList.remove('is-played');
        b.style.setProperty('--h', `${restHeights[i]}%`);
      });

      setPlayingUI(false, 'Real MP3 Ready · Click any word to seek');
      if (autoPlay) playAudio();
    }

    audio.addEventListener('loadedmetadata', () => {
      if (vcTimeDur) vcTimeDur.textContent = fmtSec(audio.duration);
    });
    audio.addEventListener('ended', () => {
      if (audio.loop) return;
      syncVisuals();
      setPlayingUI(false, 'Finished · Replay anytime');
      if (vcPlayLabel) vcPlayLabel.textContent = '↻ Replay Audio';
    });
    audio.addEventListener('error', () => setPlayingUI(false, 'Check MP3 file path'));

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

    document.getElementById('vcBack5')?.addEventListener('click', () => {
      audio.currentTime = Math.max(0, (audio.currentTime || 0) - 3);
      syncVisuals();
    });
    document.getElementById('vcFwd5')?.addEventListener('click', () => {
      if (audio.duration) audio.currentTime = Math.min(audio.duration, (audio.currentTime || 0) + 3);
      syncVisuals();
    });

    vcMuteBtn?.addEventListener('click', () => {
      audio.muted = !audio.muted;
      vcMuteBtn.classList.toggle('is-muted', audio.muted);
    });

    vcLoopBtn?.addEventListener('click', () => {
      audio.loop = !audio.loop;
      vcLoopBtn.classList.toggle('active', audio.loop);
      vcLoopBtn.setAttribute('aria-pressed', String(audio.loop));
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

    document.querySelectorAll('#vcLangTabs .ltab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const wasPlaying = !audio.paused;
        document.querySelectorAll('#vcLangTabs .ltab').forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        loadTrack(btn.dataset.lang, wasPlaying);
      });
    });

    document.querySelectorAll('#vcSpeedGroup .spd-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        curSpeed = parseFloat(btn.dataset.spd) || 1;
        audio.playbackRate = curSpeed;
        document.querySelectorAll('#vcSpeedGroup .spd-btn').forEach((b) => b.classList.toggle('active', b === btn));
        if (!audio.paused && vcPlayStatus) vcPlayStatus.textContent = `Playing · ${curSpeed}×`;
      });
    });

    loadTrack('hinglish', false);
  }

  /* ------------------------------------------------------------------------
     [5] SECTION 02 — 8-SCREEN DUAL-THEME CURTAIN COMPARATOR (#themes)
     ------------------------------------------------------------------------ */
  const vcBox = document.getElementById('vcCompareBox');
  const vcLightImg = document.getElementById('vcLightImg');
  const vcDarkImg = document.getElementById('vcDarkImg');
  const curtainIdx = document.getElementById('curtainIdx');
  const scCards = Array.from(document.querySelectorAll('#vcChapterList .sc-card'));
  const snapDark = document.getElementById('vcSnapDark');
  const snapSplit = document.getElementById('vcSnapSplit');
  const snapLight = document.getElementById('vcSnapLight');

  const PAIRS = [
    { light: 'images/vc/vc-light/vc-front-light.jpg',   dark: 'images/vc/vc-dark/vc-front-dark.jpg',   name: 'Story Studio' },
    { light: 'images/vc/vc-light/vc-library-light.jpg', dark: 'images/vc/vc-dark/vc-library-dark.jpg', name: 'Audio Library' },
    { light: 'images/vc/vc-light/vc-setting-light.jpg', dark: 'images/vc/vc-dark/vc-setting-dark.jpg', name: 'Settings & Matrix' },
    { light: 'images/vc/vc-light/vc-splash-light.jpg',  dark: 'images/vc/vc-dark/vc-splash-dark.jpg',  name: 'Launch Identity' }
  ];

  let curPair = 0;
  let splitPct = 50;

  function setVcSplit(pct) {
    splitPct = Math.max(6, Math.min(94, pct));
    if (!vcBox) return;
    vcBox.style.setProperty('--split', `${splitPct.toFixed(1)}%`);
    vcBox.setAttribute('aria-valuenow', String(Math.round(splitPct)));
    snapDark?.classList.toggle('active', splitPct >= 86);
    snapLight?.classList.toggle('active', splitPct <= 14);
    snapSplit?.classList.toggle('active', splitPct > 14 && splitPct < 86);
  }

  if (vcBox) {
    let sliding = false;
    const updateX = (x) => {
      const r = vcBox.getBoundingClientRect();
      setVcSplit(((x - r.left) / r.width) * 100);
    };

    vcBox.addEventListener('pointerdown', (e) => {
      sliding = true;
      vcBox.setPointerCapture?.(e.pointerId);
      updateX(e.clientX);
    });
    vcBox.addEventListener('pointermove', (e) => {
      if (sliding) updateX(e.clientX);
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
            const step = (ts) => {
              if (!start) start = ts;
              const p = Math.min(1, (ts - start) / 960);
              setVcSplit(20 + (1 - Math.pow(1 - p, 3)) * 30);
              if (p < 1 && !sliding) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          });
        },
        { threshold: 0.25 }
      );
      sweepObs.observe(vcBox);
    }

    snapDark?.addEventListener('click', () => setVcSplit(94));
    snapSplit?.addEventListener('click', () => setVcSplit(50));
    snapLight?.addEventListener('click', () => setVcSplit(6));
    document.getElementById('vcZoomBtn')?.addEventListener('click', () => {
      const p = PAIRS[curPair];
      const dark = splitPct >= 50;
      openLightbox(dark ? p.dark : p.light, `Remus VoiceCraft — ${p.name} (${dark ? 'Midnight Dark' : 'Daylight Light'})`);
    });
  }

  scCards.forEach((card, i) => {
    card.addEventListener('click', () => {
      if (i === curPair || !PAIRS[i]) return;
      curPair = i;
      scCards.forEach((c, idx) => {
        c.classList.toggle('active', idx === i);
        c.setAttribute('aria-selected', String(idx === i));
      });
      if (curtainIdx) curtainIdx.textContent = `PAIR 0${i + 1} / 04`;
      if (vcLightImg && vcDarkImg) {
        vcLightImg.style.opacity = '0.22';
        vcDarkImg.style.opacity = '0.22';
        setTimeout(() => {
          vcLightImg.src = PAIRS[i].light;
          vcDarkImg.src = PAIRS[i].dark;
          vcLightImg.style.opacity = '1';
          vcDarkImg.style.opacity = '1';
        }, 150);
      }
    });
  });

  // 8-Screen Filmstrip Lightbox Triggers
  document.querySelectorAll('.film-thumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(btn.dataset.zoom, `Remus VoiceCraft — ${btn.dataset.cap || ''}`);
    });
  });

  /* ------------------------------------------------------------------------
     [6] SECTION 03 — HINGLISH PHONETIC MORPH & DROP-ANYTHING-IN PIPELINE
     ------------------------------------------------------------------------ */
  const phonPresets = Array.from(document.querySelectorAll('#phonPresets .ph-btn'));
  const phonRaw = document.getElementById('phonRaw');
  const phonDeva = document.getElementById('phonDeva');
  const phonTokens = document.getElementById('phonTokens');

  const PHON_DATA = [
    {
      raw: '"Raat ke barah baje the, jab usne apna purana notebook khola..."',
      deva: 'रात के बारह बजे थे, जब उसने अपना पुराना नोटबुक खोला...',
      map: [
        ['Raat', 'रात', false], ['barah', 'बारह', false], ['purana', 'पुराना', false],
        ['notebook', 'English ✓', true], ['khola', 'खोला', false]
      ]
    },
    {
      raw: '"Shaam ki chai thandi ho rahi hai, chalo agla chapter sunte hain."',
      deva: 'शाम की चाय ठंडी हो रही है, चलो अगला चैप्टर सुनते हैं।',
      map: [
        ['Shaam', 'शाम', false], ['chai', 'चाय', false], ['thandi', 'ठंडी', false],
        ['chapter', 'English ✓', true], ['sunte', 'सुनते', false]
      ]
    },
    {
      raw: '"Kal subah exam hai, PDF notes ko audiobook bana lete hain."',
      deva: 'कल सुबह एग्ज़ाम है, पीडीएफ नोट्स को ऑडियोबुक बना लेते हैं।',
      map: [
        ['subah', 'सुबह', false], ['exam', 'English ✓', true], ['PDF notes', 'English ✓', true],
        ['audiobook', 'English ✓', true], ['bana lete', 'बना लेते', false]
      ]
    }
  ];

  function renderPhonetic(idx) {
    const d = PHON_DATA[idx];
    if (!d) return;
    phonPresets.forEach((b, i) => {
      b.classList.toggle('active', i === idx);
      b.setAttribute('aria-selected', String(i === idx));
    });
    if (phonRaw) phonRaw.textContent = d.raw;
    if (phonDeva) phonDeva.textContent = d.deva;
    if (phonTokens) {
      phonTokens.innerHTML = d.map
        .map(([src, dst, isEn]) => `<span class="ptok ${isEn ? 'is-en' : ''}"><b>${src}</b><i>→</i><span>${dst}</span></span>`)
        .join('');
    }
  }

  phonPresets.forEach((b, i) => b.addEventListener('click', () => renderPhonetic(i)));
  renderPhonetic(0);

  // Drop-Anything-In Pipeline Simulator
  const fmtCards = Array.from(document.querySelectorAll('#formatTabs .fmt-card'));
  const ingestRunBtn = document.getElementById('ingestRunBtn');
  const ipSteps = Array.from(document.querySelectorAll('#ingestPipe .ip-step'));

  const FMT_FLOWS = {
    text: {
      s1t: 'Clean Story Input',       s1s: 'Splits paragraphs cleanly into chapters',
      s2t: 'Language & Lexicon Pass', s2s: 'Auto-detects Hindi, English & Hinglish mix',
      s3t: 'MP3 Saved to Library',    s3s: 'Ready for offline 42-bar waveform playback',
      out: 'Chapter_01_Midnight_Draft.mp3', meta: 'Offline Vault ✓'
    },
    url: {
      s1t: 'Strip Web Ads & Nav',     s1s: 'Extracts pure article body from pasted URL',
      s2t: 'Natural Pacing Pass',     s2s: 'Adds clean breathing pauses at headings',
      s3t: 'Article Audiobook Ready', s3s: 'Listen hands-free while commuting',
      out: 'Tech_Essay_Clean_Read.mp3', meta: '4m 12s · Saved ✓'
    },
    doc: {
      s1t: 'Parse PDF / DOCX Pages',  s1s: 'Reads long notes & books without manual copy',
      s2t: 'Smart Chapter Chunking',  s2s: 'Balances long chapters into smooth audio files',
      s3t: 'Study Audiobook Ready',   s3s: 'Stored locally for offline exam revision',
      out: 'MCA_Revision_Unit03.mp3', meta: '18m 40s · Saved ✓'
    },
    srt: {
      s1t: 'Read .SRT Timestamps',    s1s: 'Parses cue start/end timings accurately',
      s2t: 'Timed Cadence Alignment', s2s: 'Matches voice speed to subtitle windows',
      s3t: 'Synced Voiceover Track',  s3s: 'Exported cleanly to your local library',
      out: 'Scene_04_Voiceover_Sync.mp3', meta: 'Time-Synced ✓'
    }
  };

  let curFmt = 'text';
  let ingestBusy = false;

  function applyFormat(key) {
    const f = FMT_FLOWS[key];
    if (!f) return;
    curFmt = key;
    fmtCards.forEach((c) => {
      const on = c.dataset.fmt === key;
      c.classList.toggle('active', on);
      c.setAttribute('aria-selected', String(on));
    });
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('ip1Title', f.s1t); set('ip1Sub', f.s1s);
    set('ip2Title', f.s2t); set('ip2Sub', f.s2s);
    set('ip3Title', f.s3t); set('ip3Sub', f.s3s);
    set('ingestOutFile', f.out);
    set('ingestOutMeta', f.meta);
  }

  function runIngestSim() {
    if (ingestBusy) return;
    ingestBusy = true;
    if (ingestRunBtn) {
      ingestRunBtn.disabled = true;
      ingestRunBtn.textContent = 'Synthesizing...';
    }
    ipSteps.forEach((s) => s.classList.remove('is-active', 'is-done'));
    const metaEl = document.getElementById('ingestOutMeta');
    if (metaEl) metaEl.textContent = 'Processing...';

    ipSteps.forEach((step, i) => {
      setTimeout(() => {
        if (i > 0) {
          ipSteps[i - 1].classList.remove('is-active');
          ipSteps[i - 1].classList.add('is-done');
        }
        step.classList.add('is-active');
        if (i === ipSteps.length - 1) {
          setTimeout(() => {
            step.classList.remove('is-active');
            step.classList.add('is-done');
            if (metaEl) metaEl.textContent = FMT_FLOWS[curFmt].meta;
            if (ingestRunBtn) {
              ingestRunBtn.disabled = false;
              ingestRunBtn.textContent = '↻ Replay Sample';
            }
            ingestBusy = false;
          }, 420);
        }
      }, i * 420);
    });
  }

  fmtCards.forEach((c) => {
    c.addEventListener('click', () => {
      if (ingestBusy) return;
      applyFormat(c.dataset.fmt);
      runIngestSim();
    });
  });
  ingestRunBtn?.addEventListener('click', runIngestSim);
  applyFormat('text');

  /* ------------------------------------------------------------------------
     [7] SCROLL INK PROGRESS & BACK TO TOP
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