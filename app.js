(() => {
  'use strict';

  const STORAGE_KEY = 'sunny_sprouts_v3';

  const state = {
    stars: 0,
    soundEnabled: true,
    showTurkishHelpers: true,
    speechRate: 0.82,
    currentScreen: 'home',
    selectedColor: APP_DATA.palette[0],
    currentTemplate: APP_DATA.coloringTemplates[0],
    currentNumber: null,
    currentStory: APP_DATA.stories[0],
    storyTimers: [],
    gameMode: 'objects',
    gameTarget: null,
    gameLocked: false,
    mathChallengeAnswer: 0
  };

  // --- Audio & Speech Engine (100% Local, Zero Network) ---
  let audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => { });
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.12, type = 'sine', delay = 0) {
    if (!state.soundEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  function playPop() {
    if (!state.soundEnabled) return;
    // Sparkling 2-note xylophone chime
    playTone(587.33, 0.1, 'triangle', 0);
    playTone(880.0, 0.14, 'sine', 0.05);
  }

  function playStoryJingle() {
    if (!state.soundEnabled) return;
    // Playful bouncy 5-note melody (C5-E5-G5-A5-C6)
    const notes = [523.25, 659.25, 783.99, 880.0, 1046.5];
    notes.forEach((freq, i) => {
      playTone(freq, 0.14, 'triangle', i * 0.09);
    });
  }

  function playSuccessChime() {
    // Bright, joyful major arpeggio (C5 - E5 - G5 - C6)
    playTone(523.25, 0.14, 'triangle', 0);
    playTone(659.25, 0.14, 'triangle', 0.08);
    playTone(783.99, 0.16, 'triangle', 0.16);
    playTone(1046.5, 0.3, 'sine', 0.24);
  }

  let cachedVoices = [];

  function refreshVoices() {
    if ('speechSynthesis' in window) {
      cachedVoices = window.speechSynthesis.getVoices();
    }
  }

  function pickCheerfulVoice(voices) {
    const enVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    if (!enVoices.length) return null;

    const preferredNames = ['ana', 'aria', 'jenny', 'emma', 'ava', 'google us english', 'samantha', 'hazel', 'zira', 'natural'];
    for (const name of preferredNames) {
      const match = enVoices.find((v) => v.name.toLowerCase().includes(name));
      if (match) return match;
    }
    return enVoices.find((v) => v.lang.startsWith('en-US')) || enVoices[0];
  }

  let speakTimer = null;

  function speakEnglish(text) {
    if (!state.soundEnabled || !('speechSynthesis' in window)) return;
    try {
      clearTimeout(speakTimer);
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
      speakTimer = setTimeout(() => {
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'en-US';
        utter.rate = Math.max(0.72, state.speechRate);
        utter.pitch = 1.15;

        if (!cachedVoices.length) refreshVoices();
        const enVoice = pickCheerfulVoice(cachedVoices);
        if (enVoice) utter.voice = enVoice;

        window.speechSynthesis.speak(utter);
      }, 45);
    } catch (_) {
      // Speech synthesis gracefully ignored if blocked
    }
  }

  // --- Persistence ---
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (typeof saved.stars === 'number') state.stars = saved.stars;
      if (typeof saved.soundEnabled === 'boolean') state.soundEnabled = saved.soundEnabled;
      if (typeof saved.showTurkishHelpers === 'boolean') state.showTurkishHelpers = saved.showTurkishHelpers;
      if (typeof saved.speechRate === 'number') state.speechRate = saved.speechRate;
    } catch (_) {
      // Ignore storage errors
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        stars: state.stars,
        soundEnabled: state.soundEnabled,
        showTurkishHelpers: state.showTurkishHelpers,
        speechRate: state.speechRate
      }));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function addStars(amount = 1) {
    state.stars += amount;
    document.getElementById('star-count').textContent = state.stars;
    saveState();
    launchConfetti();
  }

  function launchConfetti() {
    const layer = document.getElementById('celebration-layer');
    const icons = ['⭐', '🌟', '✨', '🎈', '🎉', '💛'];
    for (let i = 0; i < 14; i++) {
      const el = document.createElement('span');
      el.className = 'confetti-piece';
      el.textContent = icons[i % icons.length];
      el.style.left = `${Math.random() * 92 + 4}%`;
      el.style.top = `${Math.random() * 15}%`;
      el.style.animationDelay = `${Math.random() * 0.25}s`;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 1500);
    }
  }

  // --- Navigation ---
  function showScreen(name) {
    state.currentScreen = name;
    document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
    const target = document.getElementById(`screen-${name}`);
    if (target) target.classList.add('active');

    const homeBtn = document.getElementById('btn-home');
    homeBtn.classList.toggle('hidden', name === 'home');

    clearStoryTimers();
    if (name === 'game') startGameRound();
    if (name === 'stickers') renderStickers();
  }

  // --- Objects Module ---
  function renderObjects(category = 'all') {
    const grid = document.getElementById('objects-grid');
    grid.innerHTML = '';

    const items = category === 'all'
      ? APP_DATA.objects
      : APP_DATA.objects.filter((o) => o.cat === category);

    items.forEach((item) => {
      const btn = document.createElement('button');
      btn.className = 'learn-card';
      btn.innerHTML = `
        <span class="learn-emoji">${item.emoji}</span>
        <span class="learn-en">${item.en}</span>
        <span class="learn-tr tr-helper">${item.tr}</span>
      `;
      btn.addEventListener('click', () => {
        btn.classList.remove('pop');
        void btn.offsetWidth;
        btn.classList.add('pop');
        playPop();
        speakEnglish(item.en);
      });
      grid.appendChild(btn);
    });
  }

  // --- Numbers Module ---
  function renderNumbers() {
    const grid = document.getElementById('numbers-grid');
    grid.innerHTML = '';

    APP_DATA.numbers.forEach((item) => {
      const tile = document.createElement('button');
      tile.className = 'number-tile';
      tile.style.background = item.color;
      tile.innerHTML = `
        <span class="number-digit">${item.num}</span>
        <span class="number-word">${item.en}</span>
      `;
      tile.addEventListener('click', () => openNumberStage(item));
      grid.appendChild(tile);
    });
  }

  function openNumberStage(item) {
    state.currentNumber = item;
    const stage = document.getElementById('number-stage');
    stage.classList.remove('hidden');

    document.getElementById('stage-num-display').textContent = item.num;
    document.getElementById('stage-word-display').textContent = item.en;

    const itemsEl = document.getElementById('stage-items-display');
    itemsEl.innerHTML = '';
    for (let i = 0; i < item.num; i++) {
      const span = document.createElement('span');
      span.className = 'stage-item-bounce';
      span.textContent = item.emoji;
      itemsEl.appendChild(span);
    }

    playSuccessChime();
    speakEnglish(`${item.en}!`);
    stage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  // --- Greetings Module ---
  function renderGreetings() {
    const grid = document.getElementById('greetings-grid');
    grid.innerHTML = '';

    APP_DATA.greetings.forEach((g) => {
      const card = document.createElement('button');
      card.className = 'greeting-card';
      card.innerHTML = `
        <span class="greeting-emoji">${g.emoji}</span>
        <span class="greeting-en">${g.en}</span>
        <span class="greeting-tr tr-helper">${g.tr}</span>
      `;
      card.addEventListener('click', () => {
        playPop();
        speakEnglish(g.speech);
      });
      grid.appendChild(card);
    });
  }

  // --- Colors & Shapes Module ---
  function renderColorsAndShapes() {
    const colorsGrid = document.getElementById('colors-grid');
    colorsGrid.innerHTML = '';
    APP_DATA.colors.forEach((col) => {
      const card = document.createElement('button');
      card.className = 'color-card';
      card.style.background = col.hex;
      card.innerHTML = `
        <span style="font-size:2.4rem;">${col.emoji}</span>
        <span>${col.en}</span>
        <span class="tr-helper" style="font-size:0.85rem;opacity:0.9;">${col.tr}</span>
      `;
      card.addEventListener('click', () => {
        card.classList.remove('dance');
        void card.offsetWidth;
        card.classList.add('dance');
        playPop();
        speakEnglish(col.en);
      });
      colorsGrid.appendChild(card);
    });

    const shapesGrid = document.getElementById('shapes-grid');
    shapesGrid.innerHTML = '';
    APP_DATA.shapes.forEach((sh) => {
      const card = document.createElement('button');
      card.className = 'shape-card';
      card.innerHTML = `
        ${sh.svg}
        <span class="learn-en">${sh.en}</span>
        <span class="learn-tr tr-helper">${sh.tr}</span>
      `;
      card.addEventListener('click', () => {
        card.classList.remove('dance');
        void card.offsetWidth;
        card.classList.add('dance');
        playPop();
        speakEnglish(sh.en);
      });
      shapesGrid.appendChild(card);
    });
  }

  // --- Mini Stories / Animations Module ---
  function clearStoryTimers() {
    state.storyTimers.forEach((id) => clearTimeout(id));
    state.storyTimers = [];
  }

  function initStories() {
    const tabs = document.getElementById('story-tabs');
    tabs.innerHTML = '';
    APP_DATA.stories.forEach((story, idx) => {
      const btn = document.createElement('button');
      btn.className = `tab-btn ${idx === 0 ? 'active' : ''}`;
      btn.textContent = story.title;
      btn.addEventListener('click', () => {
        document.querySelectorAll('#story-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectStory(story);
        playPop();
      });
      tabs.appendChild(btn);
    });

    selectStory(state.currentStory);
  }

  function selectStory(story) {
    clearStoryTimers();
    state.currentStory = story;
    const stage = document.getElementById('story-stage');
    stage.className = `story-stage ${story.night ? 'night-bg' : ''}`;
    stage.innerHTML = story.sceneHtml;
    document.getElementById('story-caption').textContent = 'Tap Play to watch!';
  }

  function playStoryAnimation() {
    clearStoryTimers();
    const story = state.currentStory;
    const stage = document.getElementById('story-stage');

    stage.classList.remove('playing');
    stage.innerHTML = story.sceneHtml;
    void stage.offsetWidth;
    stage.classList.add('playing');
    playStoryJingle();

    story.steps.forEach((step) => {
      const tId = setTimeout(() => {
        document.getElementById('story-caption').textContent = step.text;
        speakEnglish(step.speech);
      }, step.delay + 450);
      state.storyTimers.push(tId);
    });

    const endId = setTimeout(() => {
      playSuccessChime();
      addStars(1);
    }, 6800);
    state.storyTimers.push(endId);
  }

  // --- Coloring Studio ---
  function initColoring() {
    const templatePicker = document.getElementById('coloring-templates');
    templatePicker.innerHTML = '';
    APP_DATA.coloringTemplates.forEach((tpl, idx) => {
      const btn = document.createElement('button');
      btn.className = `template-btn ${idx === 0 ? 'active' : ''}`;
      btn.textContent = `${tpl.emoji} ${tpl.en}`;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.template-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        loadColoringTemplate(tpl);
        playPop();
        speakEnglish(tpl.en);
      });
      templatePicker.appendChild(btn);
    });

    const paletteBar = document.getElementById('color-palette');
    paletteBar.innerHTML = '';
    APP_DATA.palette.forEach((col, idx) => {
      const swatch = document.createElement('button');
      swatch.className = `color-swatch ${idx === 0 ? 'active' : ''}`;
      swatch.style.background = col.hex;
      swatch.setAttribute('aria-label', col.name);
      swatch.addEventListener('click', () => {
        state.selectedColor = col;
        document.querySelectorAll('.color-swatch').forEach((s) => s.classList.remove('active'));
        swatch.classList.add('active');
        playPop();
        speakEnglish(col.name);
      });
      paletteBar.appendChild(swatch);
    });

    loadColoringTemplate(state.currentTemplate);
  }

  function loadColoringTemplate(tpl) {
    state.currentTemplate = tpl;
    document.getElementById('coloring-word-badge').textContent = `${tpl.en} ${tpl.emoji}`;
    const container = document.getElementById('svg-coloring-container');
    container.innerHTML = tpl.svg;

    let paintedCount = 0;
    const regions = container.querySelectorAll('.paintable');
    regions.forEach((region) => {
      region.addEventListener('click', () => {
        const wasBlank = region.getAttribute('fill') === '#ffffff';
        region.setAttribute('fill', state.selectedColor.hex);
        playPop();
        if (wasBlank) {
          paintedCount++;
          if (paintedCount === regions.length) {
            playSuccessChime();
            speakEnglish(`Great job! ${tpl.en}!`);
            addStars(1);
          }
        }
      });
    });
  }

  // --- Play & Find Game ---
  function getGamePool() {
    if (state.gameMode === 'numbers') {
      return APP_DATA.numbers.map((n) => ({
        id: String(n.num),
        en: n.en,
        display: String(n.num),
        isNumber: true,
        color: n.color
      }));
    }
    if (state.gameMode === 'colors') {
      return APP_DATA.colors.map((c) => ({
        id: c.id,
        en: c.en,
        display: c.emoji,
        color: c.hex
      }));
    }
    return APP_DATA.objects.map((o) => ({
      id: o.id,
      en: o.en,
      display: o.emoji
    }));
  }

  function startGameRound() {
    state.gameLocked = false;
    const feedback = document.getElementById('game-feedback');
    feedback.textContent = '';

    const pool = getGamePool();
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, 4);
    const target = shuffled[Math.floor(Math.random() * shuffled.length)];
    state.gameTarget = target;

    const questionText = state.gameMode === 'numbers'
      ? `Find number ${target.en}!`
      : state.gameMode === 'colors'
        ? `Find ${target.en}!`
        : `Where is the ${target.en}?`;

    document.getElementById('game-prompt-text').textContent = questionText;

    const grid = document.getElementById('game-options-grid');
    grid.innerHTML = '';
    shuffled.forEach((opt) => {
      const card = document.createElement('button');
      card.className = 'game-option-card';
      const iconStyle = opt.isNumber ? `style="color:${opt.color};font-weight:900;"` : '';
      card.innerHTML = `
        <span class="learn-emoji" ${iconStyle}>${opt.display}</span>
        <span class="learn-en">${opt.en}</span>
      `;
      card.addEventListener('click', () => handleGameChoice(card, opt));
      grid.appendChild(card);
    });

    setTimeout(() => speakEnglish(questionText), 250);
  }

  function handleGameChoice(card, chosen) {
    if (state.gameLocked) return;
    const feedback = document.getElementById('game-feedback');

    if (chosen.id === state.gameTarget.id) {
      state.gameLocked = true;
      card.classList.add('correct');
      feedback.textContent = `🎉 Yes! ${chosen.en}! ⭐ +1`;
      playSuccessChime();
      speakEnglish(`Yes! ${chosen.en}! Good job!`);
      addStars(1);
      setTimeout(startGameRound, 1500);
    } else {
      card.classList.add('gentle-try');
      setTimeout(() => card.classList.remove('gentle-try'), 400);
      feedback.textContent = `Bu "${chosen.en}"! Hadi "${state.gameTarget.en}" bulalım 😊`;
      speakEnglish(`That is ${chosen.en}. Find ${state.gameTarget.en}!`);
    }
  }

  // --- Sticker Book ---
  function renderStickers() {
    const grid = document.getElementById('stickers-grid');
    grid.innerHTML = '';
    APP_DATA.stickers.forEach((st) => {
      const unlocked = state.stars >= st.unlockStars;
      const card = document.createElement('div');
      card.className = `sticker-card ${unlocked ? '' : 'locked'}`;
      card.innerHTML = `
        <div class="sticker-emoji">${unlocked ? st.emoji : '🎁'}</div>
        <div class="sticker-name">${unlocked ? st.name : `⭐ ${st.unlockStars}`}</div>
      `;
      if (unlocked) {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
          playPop();
          speakEnglish(st.name);
        });
      }
      grid.appendChild(card);
    });
  }

  // --- Colors & Shapes Module ---
  function renderColorsAndShapes() {
    const colorsGrid = document.getElementById('colors-grid');
    colorsGrid.innerHTML = '';
    APP_DATA.colors.forEach((col) => {
      const card = document.createElement('button');
      card.className = 'color-card';
      card.style.background = col.hex;
      card.innerHTML = `
        <span style="font-size:2.4rem;">${col.emoji}</span>
        <span>${col.en}</span>
        <span class="tr-helper" style="font-size:0.85rem;opacity:0.9;">${col.tr}</span>
      `;
      card.addEventListener('click', () => {
        card.classList.remove('dance');
        void card.offsetWidth;
        card.classList.add('dance');
        playPop();
        speakEnglish(col.en);
      });
      colorsGrid.appendChild(card);
    });

    const shapesGrid = document.getElementById('shapes-grid');
    shapesGrid.innerHTML = '';
    APP_DATA.shapes.forEach((sh) => {
      const card = document.createElement('button');
      card.className = 'shape-card';
      card.innerHTML = `
        ${sh.svg}
        <span class="learn-en">${sh.en}</span>
        <span class="learn-tr tr-helper">${sh.tr}</span>
      `;
      card.addEventListener('click', () => {
        card.classList.remove('dance');
        void card.offsetWidth;
        card.classList.add('dance');
        playPop();
        speakEnglish(sh.en);
      });
      shapesGrid.appendChild(card);
    });
  }

  // --- Mini Stories / Animations Module ---
  function clearStoryTimers() {
    state.storyTimers.forEach((id) => clearTimeout(id));
    state.storyTimers = [];
  }

  function initStories() {
    const tabs = document.getElementById('story-tabs');
    tabs.innerHTML = '';
    APP_DATA.stories.forEach((story, idx) => {
      const btn = document.createElement('button');
      btn.className = `tab-btn ${idx === 0 ? 'active' : ''}`;
      btn.textContent = story.title;
      btn.addEventListener('click', () => {
        document.querySelectorAll('#story-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        selectStory(story);
        playPop();
      });
      tabs.appendChild(btn);
    });

    selectStory(state.currentStory);
  }

  function selectStory(story) {
    clearStoryTimers();
    state.currentStory = story;
    const stage = document.getElementById('story-stage');
    stage.className = `story-stage ${story.night ? 'night-bg' : ''}`;
    stage.innerHTML = story.sceneHtml;
    document.getElementById('story-caption').textContent = 'Tap Play to watch!';
  }

  function playStoryAnimation() {
    clearStoryTimers();
    const story = state.currentStory;
    const stage = document.getElementById('story-stage');

    stage.classList.remove('playing');
    stage.innerHTML = story.sceneHtml;
    void stage.offsetWidth;
    stage.classList.add('playing');
    playStoryJingle();

    story.steps.forEach((step) => {
      const tId = setTimeout(() => {
        document.getElementById('story-caption').textContent = step.text;
        speakEnglish(step.speech);
      }, step.delay + 450);
      state.storyTimers.push(tId);
    });

    const endId = setTimeout(() => {
      playSuccessChime();
      addStars(1);
    }, 6800);
    state.storyTimers.push(endId);
  }

  // --- Parental Gate & Settings ---
  function openParentModal() {
    const a = Math.floor(Math.random() * 6) + 3;
    const b = Math.floor(Math.random() * 6) + 2;
    state.mathChallengeAnswer = a + b;

    document.getElementById('math-question').textContent = `${a} + ${b} = ?`;
    document.getElementById('math-answer').value = '';
    document.getElementById('math-error').classList.add('hidden');
    document.getElementById('parent-gate-challenge').classList.remove('hidden');
    document.getElementById('parent-settings-panel').classList.add('hidden');
    document.getElementById('parent-modal').classList.remove('hidden');
  }

  function applySettingsToUI() {
    document.getElementById('star-count').textContent = state.stars;
    document.getElementById('toggle-sound').checked = state.soundEnabled;
    document.getElementById('toggle-tr-helpers').checked = state.showTurkishHelpers;
    document.getElementById('speech-rate').value = String(state.speechRate);
    document.body.classList.toggle('hide-tr', !state.showTurkishHelpers);
  }

  // --- Event Bindings ---
  function bindEvents() {
    document.getElementById('btn-home').addEventListener('click', () => {
      playPop();
      showScreen('home');
    });

    document.getElementById('btn-stickers').addEventListener('click', () => {
      playPop();
      showScreen('stickers');
    });

    document.getElementById('btn-mascot-greet').addEventListener('click', () => {
      playSuccessChime();
      speakEnglish('Hello friend! Let us learn English together!');
    });

    document.querySelectorAll('.menu-card').forEach((card) => {
      card.addEventListener('click', () => {
        playPop();
        showScreen(card.dataset.target);
      });
    });

    document.querySelectorAll('#object-tabs .tab-btn').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#object-tabs .tab-btn').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        playPop();
        renderObjects(tab.dataset.cat);
      });
    });

    document.getElementById('btn-close-stage').addEventListener('click', () => {
      document.getElementById('number-stage').classList.add('hidden');
    });

    document.getElementById('btn-replay-number').addEventListener('click', () => {
      if (state.currentNumber) speakEnglish(state.currentNumber.en);
    });

    document.getElementById('btn-coloring-speak').addEventListener('click', () => {
      speakEnglish(state.currentTemplate.en);
    });

    document.getElementById('btn-coloring-reset').addEventListener('click', () => {
      playPop();
      loadColoringTemplate(state.currentTemplate);
    });

    document.getElementById('btn-play-story').addEventListener('click', () => {
      playPop();
      playStoryAnimation();
    });

    document.querySelectorAll('#game-mode-tabs .tab-btn').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('#game-mode-tabs .tab-btn').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        state.gameMode = tab.dataset.mode;
        playPop();
        startGameRound();
      });
    });

    document.getElementById('btn-game-prompt').addEventListener('click', () => {
      if (state.gameTarget) {
        speakEnglish(document.getElementById('game-prompt-text').textContent);
      }
    });

    // Parent Gate Modal events
    document.getElementById('btn-parent-gate').addEventListener('click', openParentModal);
    document.getElementById('btn-close-parent-modal').addEventListener('click', () => {
      document.getElementById('parent-modal').classList.add('hidden');
    });

    document.getElementById('btn-verify-parent').addEventListener('click', () => {
      const val = parseInt(document.getElementById('math-answer').value, 10);
      if (val === state.mathChallengeAnswer) {
        document.getElementById('parent-gate-challenge').classList.add('hidden');
        document.getElementById('parent-settings-panel').classList.remove('hidden');
      } else {
        document.getElementById('math-error').classList.remove('hidden');
      }
    });

    document.getElementById('toggle-sound').addEventListener('change', (e) => {
      state.soundEnabled = e.target.checked;
      saveState();
    });

    document.getElementById('toggle-tr-helpers').addEventListener('change', (e) => {
      state.showTurkishHelpers = e.target.checked;
      applySettingsToUI();
      saveState();
    });

    document.getElementById('speech-rate').addEventListener('change', (e) => {
      state.speechRate = parseFloat(e.target.value);
      saveState();
      speakEnglish('Hello!');
    });

    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      state.stars = 0;
      saveState();
      applySettingsToUI();
      document.getElementById('parent-modal').classList.add('hidden');
    });
  }

  // --- Initialize App ---
  function init() {
    loadState();
    applySettingsToUI();
    renderObjects('all');
    renderNumbers();
    renderGreetings();
    renderColorsAndShapes();
    initStories();
    initColoring();
    bindEvents();

    if ('speechSynthesis' in window) {
      refreshVoices();
      window.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
    }

    initPWA();
  }

  // --- PWA Installation & Offline Support ---
  function initPWA() {
    if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    let deferredPrompt = null;
    const installBtn = document.getElementById('btn-install-pwa');

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (installBtn) installBtn.classList.remove('hidden');
    });

    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        installBtn.classList.add('hidden');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
