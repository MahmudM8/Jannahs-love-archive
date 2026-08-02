/* ============================================================
   A LOVE STORY — render from config.js, then wire up interactions.
   To personalize: edit config.js. Don't edit this file unless
   you're changing behavior, not content.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------------------------
     FIX: iOS Safari (and some Android browsers) resize the address
     bar in/out of view as you scroll, which makes `100vh` jump or
     clip content. We compute the real viewport height in JS and
     store it as --vh, then style.css uses calc(var(--vh) * 100)
     instead of 100vh for the full-screen sections.
     ------------------------------------------------------------ */
  function setViewportHeight() {
    document.documentElement.style.setProperty('--vh', `${window.innerHeight * 0.01}px`);
  }
  setViewportHeight();
  window.addEventListener('resize', setViewportHeight);
  window.addEventListener('orientationchange', setViewportHeight);

  const cfg = window.LOVE_STORY_CONFIG || {};

  /* ------------------------------------------------------------
     0. THEME OVERRIDE (optional, from cfg.theme)
     ------------------------------------------------------------ */
  if (cfg.theme) {
    const root = document.documentElement.style;
    if (cfg.theme.cream)     root.setProperty('--cream', cfg.theme.cream);
    if (cfg.theme.warmWhite) root.setProperty('--warm-white', cfg.theme.warmWhite);
    if (cfg.theme.dustyRose) root.setProperty('--dusty-rose', cfg.theme.dustyRose);
    if (cfg.theme.softBrown) root.setProperty('--soft-brown', cfg.theme.softBrown);
    if (cfg.theme.charcoal)  root.setProperty('--charcoal', cfg.theme.charcoal);
    if (cfg.theme.gold)      root.setProperty('--gold', cfg.theme.gold);
  }

  /* ------------------------------------------------------------
     RENDER — fill every screen from config
     ------------------------------------------------------------ */
  document.title = `for ${cfg.name || 'you'}`;

  // hero
  setSrc('heroPhoto', cfg.heroPhoto);
  setText('heroName', (cfg.name || '') + '.');
  setText('heroMadeWith', cfg.madeWithText);

  // morph
  const m = cfg.morph || {};
  setSrc('morphBaby', m.babyPhoto);
  setSrc('morphGrown', m.grownPhoto);
  setHTML('morphIntro', m.introLine);
  setText('morphCaption', m.caption);

  // envelope + letter
  const letter = cfg.letter || {};
  setText('envelopeSeal', letter.sealInitial || (cfg.name || '?').charAt(0));
  const letterPanel = document.getElementById('letterPanel');
  const letterLines = letter.lines || [];
  letterLines.forEach((line, i) => {
    const p = document.createElement('p');
    p.innerHTML = line;
    p.dataset.index = i;
    if (i === 0) p.classList.add('show');
    letterPanel.appendChild(p);
  });
  updateLetterProgress(0, letterLines.length);

  // featured video
  const fv = cfg.featuredVideo || {};
  const featuredVideoEl = document.getElementById('featuredVideo');
  if (featuredVideoEl && fv.src) {
    featuredVideoEl.src = fv.src;
    featuredVideoEl.muted = true;
    featuredVideoEl.setAttribute('playsinline', '');
    featuredVideoEl.setAttribute('webkit-playsinline', '');
  }
  setText('featuredVideoCaption', fv.caption);

  // quote
  const quote = cfg.quote || {};
  setSrc('quotePhoto', quote.photo);
  setHTML('quoteText', quote.text);

  // story swipe
  const storySwipe = document.getElementById('storySwipe');
  const storyDots = document.getElementById('storyDots');
  (cfg.storySwipe || []).forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'story-card';
    const media = item.type === 'video'
      ? `<video src="${item.src}" muted loop playsinline autoplay></video>`
      : `<img src="${item.src}" alt="">`;
    card.innerHTML = `${media}<p class="story-cap">${item.caption || ''}</p>`;
    storySwipe.appendChild(card);
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    storyDots.appendChild(dot);
  });

  // game
  const game = cfg.game || {};
  setHTML('gameQuestion', game.question);

  // now playing
  const np = cfg.nowPlaying || {};
  setSrc('playerArtImg', np.albumArt);
  setText('playerTrack', np.trackName);
  setText('playerArtist', np.artistName);
  const bgMusic = document.getElementById('bgMusic');
  if (np.musicSrc) bgMusic.src = np.musicSrc;

  // scrapbooks
  renderScrapbook('scrapbookOne', cfg.scrapbook1 || []);
  renderScrapbook('scrapbookTwo', cfg.scrapbook2 || []);

  // reels
  const reelFeed = document.getElementById('reelFeed');
  (cfg.reels || []).forEach(reel => {
    const slide = document.createElement('div');
    slide.className = 'reel-slide';
    slide.innerHTML = `<video src="${reel.src}" muted loop playsinline></video><p class="reel-cap">${reel.caption || ''}</p>`;
    reelFeed.appendChild(slide);
  });

  // reasons
  const reasonDeck = document.getElementById('reasonDeck');
  (cfg.reasons || []).forEach((text, i) => {
    const card = document.createElement('div');
    card.className = 'reason-card';
    card.dataset.i = i;
    card.innerHTML = `<p class="eyebrow">reason #${i + 1}</p><h3>${text}</h3>`;
    reasonDeck.appendChild(card);
  });

  // voice note
  const voiceNote = cfg.voiceNote || {};
  const voiceAudio = document.getElementById('voiceAudio');
  if (voiceNote.src) voiceAudio.src = voiceNote.src;
  setText('voiceTime', voiceNote.displayDuration || '0:27');

  // final
  const final = cfg.final || {};
  setSrc('finalPhoto', final.photo);
  setHTML('finalLine1', final.line1);
  setHTML('finalLine2', final.line2);

  /* ------------------------------------------------------------
     helpers
     ------------------------------------------------------------ */
  function setSrc(id, val) { const el = document.getElementById(id); if (el && val) el.src = val; }
  function setText(id, val) { const el = document.getElementById(id); if (el && val != null) el.textContent = val; }
  function setHTML(id, val) { const el = document.getElementById(id); if (el && val != null) el.innerHTML = val; }
  function updateLetterProgress(i, total) {
    const el = document.getElementById('letterProgress');
    if (el) el.textContent = `tap to continue · ${i + 1} / ${total}`;
  }
  function renderScrapbook(containerId, items) {
    const container = document.getElementById(containerId);
    if (!container) return;
    items.forEach(item => {
      const p = document.createElement('div');
      p.className = 'polaroid';
      p.innerHTML = `<img src="${item.src}" alt=""><p class="cap">${item.caption || ''}</p>`;
      container.appendChild(p);
    });
  }

  /* ============================================================
     INTERACTIONS (run after render, so all elements exist)
     ============================================================ */

  /* 1. LOADING SCREEN */
  const loading = document.getElementById('loading');
  setTimeout(() => loading.classList.add('hide'), 2600);

  /* 2. SCROLL REVEAL */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('show'); });
  }, { threshold: 0.25 });
  document.querySelectorAll('.fade-up').forEach(el => revealObserver.observe(el));

  /* 3. BABY -> GROWN MORPH */
  const morphFrame = document.getElementById('morphFrame');
  if (morphFrame) {
    const morphObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setTimeout(() => morphFrame.classList.add('reveal'), 900);
      });
    }, { threshold: 0.5 });
    morphObserver.observe(morphFrame);
  }

  /* 4. ENVELOPE + LETTER */
  const envelope = document.getElementById('envelope');
  const letterPanelEl = document.getElementById('letterPanel');
  const letterLineEls = letterPanelEl ? Array.from(letterPanelEl.querySelectorAll('p')) : [];
  let letterIndex = 0;

  if (envelope) {
    envelope.addEventListener('click', () => {
      envelope.classList.add('open');
      setTimeout(() => {
        envelope.style.display = 'none';
        letterPanelEl.classList.add('active');
      }, 700);
    });
  }
  if (letterPanelEl && letterLineEls.length) {
    letterPanelEl.addEventListener('click', () => {
      letterLineEls[letterIndex].classList.remove('show');
      letterIndex = (letterIndex + 1) % letterLineEls.length;
      letterLineEls[letterIndex].classList.add('show');
      updateLetterProgress(letterIndex, letterLineEls.length);
    });
  }

  /* 5. STORY SWIPE DOTS */
  const storySwipeEl = document.getElementById('storySwipe');
  const storyDotsEl = document.getElementById('storyDots');
  if (storySwipeEl && storyDotsEl && storySwipeEl.children.length) {
    const cards = storySwipeEl.querySelectorAll('.story-card');
    const dots = storyDotsEl.querySelectorAll('span');
    storySwipeEl.addEventListener('scroll', () => {
      const cardWidth = cards[0].offsetWidth + 14;
      const active = Math.round(storySwipeEl.scrollLeft / cardWidth);
      dots.forEach((d, i) => d.classList.toggle('active', i === active));
    });
  }

  /* 6. YES / NO GAME */
  const noBtn = document.getElementById('noBtn');
  const yesBtn = document.getElementById('yesBtn');
  const gameBox = document.querySelector('.game-box');
  const gameCaption = document.getElementById('gameCaption');
  const dodgeLines = (cfg.game && cfg.game.dodgeLines) || ["nice try 😌", "nope!", "keep trying"];
  let noRuns = 0;

  if (noBtn && gameBox) {
    noBtn.addEventListener('pointerenter', dodgeNoBtn);
    noBtn.addEventListener('click', (e) => { e.preventDefault(); dodgeNoBtn(); });
    function dodgeNoBtn() {
      const boxRect = gameBox.getBoundingClientRect();
      const btnRect = noBtn.getBoundingClientRect();
      const maxX = boxRect.width - btnRect.width;
      const maxY = boxRect.height - btnRect.height;
      const x = Math.random() * maxX - maxX / 2;
      const y = Math.random() * maxY - maxY / 2;
      noBtn.style.transform = `translate(${x}px, ${y}px)`;
      if (gameCaption) gameCaption.textContent = dodgeLines[noRuns % dodgeLines.length];
      noRuns++;
    }
  }
  if (yesBtn) {
    yesBtn.addEventListener('click', () => {
      if (gameCaption) gameCaption.textContent = (cfg.game && cfg.game.yesLine) || "good. don't forget it. 💛";
      if (noBtn) noBtn.style.opacity = '0';
    });
  }

  /* 7. NOW PLAYING PLAYER — actually plays cfg.nowPlaying.musicSrc via #bgMusic,
        kept in sync with the floating ♪ music toggle (both control the same audio) */
  const playerToggle = document.getElementById('playerToggle');
  const playerArt = document.getElementById('playerArt');
  const playerFill = document.getElementById('playerFill');
  const musicToggleBtn = document.getElementById('musicToggle');

  function setMusicPlayingUI(playing) {
    if (playerToggle) playerToggle.textContent = playing ? '❚❚' : '▶';
    if (playerArt) playerArt.classList.toggle('playing', playing);
    if (musicToggleBtn) musicToggleBtn.classList.toggle('muted', !playing);
  }

  function toggleMusic() {
    if (!bgMusic.src) {
      // No song file set yet in config.js (nowPlaying.musicSrc) — nothing to play.
      return;
    }
    if (bgMusic.paused) {
      bgMusic.play().catch(() => {
        // Autoplay/format issue — see the note printed to the console for details.
        console.warn('Could not play the song at nowPlaying.musicSrc. Check the file path/format in config.js.');
      });
    } else {
      bgMusic.pause();
    }
  }

  if (playerToggle) playerToggle.addEventListener('click', toggleMusic);
  if (musicToggleBtn) musicToggleBtn.addEventListener('click', toggleMusic);

  bgMusic.addEventListener('play', () => setMusicPlayingUI(true));
  bgMusic.addEventListener('pause', () => setMusicPlayingUI(false));
  bgMusic.addEventListener('ended', () => setMusicPlayingUI(false));
  bgMusic.addEventListener('timeupdate', () => {
    if (playerFill && bgMusic.duration) {
      playerFill.style.width = ((bgMusic.currentTime / bgMusic.duration) * 100) + '%';
    }
  });

  /* 8. LITTLE THINGS FLIP CARDS */
  const flipCard = document.getElementById('flipCard');
  const flipFront = document.getElementById('flipFront');
  const flipBack = document.getElementById('flipBack');
  const flipCounter = document.getElementById('flipCounter');
  const flipPrev = document.getElementById('flipPrev');
  const flipNext = document.getElementById('flipNext');
  const littleThings = cfg.littleThings || [];
  let flipIdx = 0;

  function renderFlip() {
    if (!littleThings.length) return;
    flipCard.classList.remove('flipped');
    setTimeout(() => {
      flipFront.textContent = littleThings[flipIdx].front;
      flipBack.textContent = littleThings[flipIdx].back;
      flipCounter.textContent = `${flipIdx + 1} / ${littleThings.length} · tap card to flip`;
    }, 200);
  }
  if (flipCard && littleThings.length) {
    renderFlip();
    flipCard.addEventListener('click', () => flipCard.classList.toggle('flipped'));
    flipNext.addEventListener('click', () => { flipIdx = (flipIdx + 1) % littleThings.length; renderFlip(); });
    flipPrev.addEventListener('click', () => { flipIdx = (flipIdx - 1 + littleThings.length) % littleThings.length; renderFlip(); });
  }

  /* 9. VERTICAL REEL FEED AUTOPLAY + FEATURED VIDEO AUTOPLAY */
  const reelObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const vid = entry.target;
      if (entry.isIntersecting) vid.play().catch(() => {});
      else vid.pause();
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.reel-slide video').forEach(v => reelObserver.observe(v));
  if (featuredVideoEl) reelObserver.observe(featuredVideoEl);

  /* 10. REASONS CARD DECK */
  const reasonDeckEl = document.getElementById('reasonDeck');
  const reasonNav = document.getElementById('reasonNav');
  if (reasonDeckEl && reasonDeckEl.children.length) {
    const reasonCards = Array.from(reasonDeckEl.querySelectorAll('.reason-card'));
    let reasonIdx = 0;
    function layoutReasons() {
      reasonCards.forEach((card, i) => {
        const offset = i - reasonIdx;
        if (offset < 0) {
          card.style.opacity = '0';
          card.style.transform = 'translateX(-40px) rotate(-6deg)';
          card.style.pointerEvents = 'none';
        } else {
          card.style.opacity = offset === 0 ? '1' : '0';
          card.style.transform = offset === 0 ? 'none' : `scale(${1 - offset * 0.04}) translateY(${offset * 8}px)`;
          card.style.zIndex = reasonCards.length - offset;
          card.style.pointerEvents = offset === 0 ? 'auto' : 'none';
        }
      });
      reasonNav.textContent = `tap to continue · ${reasonIdx + 1} / ${reasonCards.length}`;
    }
    layoutReasons();
    reasonDeckEl.addEventListener('click', () => {
      reasonIdx = (reasonIdx + 1) % reasonCards.length;
      layoutReasons();
    });
  }

  /* 11. STAR MAP */
  const starField = document.getElementById('starField');
  const starMsg = document.getElementById('starMsg');
  const starMsgText = document.getElementById('starMsgText');
  const starMessages = cfg.starMessages || [];
  if (starField) {
    starMessages.forEach(msg => {
      const star = document.createElement('div');
      star.className = 'star';
      star.style.top = (8 + Math.random() * 80) + '%';
      star.style.left = (5 + Math.random() * 88) + '%';
      star.style.animationDelay = (Math.random() * 3) + 's';
      star.addEventListener('click', () => {
        starMsgText.textContent = msg;
        starMsg.classList.add('active');
      });
      starField.appendChild(star);
    });
  }
  if (starMsg) starMsg.addEventListener('click', () => starMsg.classList.remove('active'));

  /* 12. VOICE NOTE PLAYER */
  const voicePlay = document.getElementById('voicePlay');
  const voiceWave = document.getElementById('voiceWave');
  const voiceTime = document.getElementById('voiceTime');
  const voiceAudioEl = document.getElementById('voiceAudio');

  if (voiceWave) {
    for (let i = 0; i < 28; i++) {
      const bar = document.createElement('span');
      bar.style.height = (6 + Math.random() * 20) + 'px';
      voiceWave.appendChild(bar);
    }
  }
  let voicePlaying = false;
  if (voicePlay) {
    voicePlay.addEventListener('click', () => {
      voicePlaying = !voicePlaying;
      voicePlay.textContent = voicePlaying ? '❚❚' : '▶';
      voiceWave.classList.toggle('playing', voicePlaying);
      if (voicePlaying) {
        voiceAudioEl.play().catch(() => { /* no audio file added yet */ });
      } else {
        voiceAudioEl.pause();
      }
    });
    voiceAudioEl.addEventListener('timeupdate', () => {
      const remaining = Math.max(0, (voiceAudioEl.duration || 27) - voiceAudioEl.currentTime);
      const mm = Math.floor(remaining / 60);
      const ss = Math.floor(remaining % 60).toString().padStart(2, '0');
      voiceTime.textContent = `${mm}:${ss}`;
    });
    voiceAudioEl.addEventListener('ended', () => {
      voicePlaying = false;
      voicePlay.textContent = '▶';
      voiceWave.classList.remove('playing');
      voiceTime.textContent = (cfg.voiceNote && cfg.voiceNote.displayDuration) || '0:27';
    });
  }

  /* 13. FINAL SCREEN REVEAL */
  const finalScreen = document.getElementById('final');
  if (finalScreen) {
    const finalObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('reveal'); });
    }, { threshold: 0.5 });
    finalObserver.observe(finalScreen);
  }

  /* 14. (background music is wired up in section 7, shared with the Now Playing card) */

  /* 15. FLOATING DUST PARTICLES ON HERO */
  const hero = document.getElementById('hero');
  if (hero) {
    for (let i = 0; i < 18; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = 2 + Math.random() * 3;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = Math.random() * 100 + '%';
      p.style.bottom = '-10px';
      p.style.animationDuration = (8 + Math.random() * 10) + 's';
      p.style.animationDelay = (Math.random() * 10) + 's';
      hero.appendChild(p);
    }
  }

});
