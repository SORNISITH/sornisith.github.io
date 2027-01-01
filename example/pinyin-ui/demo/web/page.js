(() => {
  const VOICES = {
    boy:         { label: "男童 · ក្មេងប្រុស",  gender: "male",   pitch: 1.38, rate: 0.98, baseFreq: 295, vibrato: 0,   formantShift: 1.22 },
    girl:        { label: "女童 · ក្មេងស្រី",  gender: "female", pitch: 1.50, rate: 1.00, baseFreq: 335, vibrato: 0,   formantShift: 1.28 },
    woman:       { label: "女声 · ស្ត្រី",      gender: "female", pitch: 1.15, rate: 0.94, baseFreq: 220, vibrato: 0,   formantShift: 1.08 },
    man:         { label: "男声 · បុរស",       gender: "male",   pitch: 0.85, rate: 0.92, baseFreq: 128, vibrato: 0,   formantShift: 0.90 },
    elder_man:   { label: "老先生 · លោកតា",    gender: "male",   pitch: 0.75, rate: 0.82, baseFreq: 105, vibrato: 1.2, formantShift: 0.86 },
    elder_woman: { label: "老奶奶 · លោកយាយ",   gender: "female", pitch: 1.00, rate: 0.84, baseFreq: 190, vibrato: 1.5, formantShift: 1.00 },
    opera:       { label: "戏腔 · បុរាណ",     gender: "female", pitch: 1.28, rate: 0.76, baseFreq: 270, vibrato: 5.5, formantShift: 1.15 }
  };

  // Unambiguous Mandarin homophones per Pinyin [default, tone1, tone2, tone3, tone4]
  const SPOKEN_MAP = {
    b: ["播", "播", "伯", "跛", "簸"],
    p: ["坡", "坡", "婆", "叵", "破"],
    m: ["摸", "摸", "魔", "抹", "磨"],
    f: ["佛", "佛", "佛", "否", "佛"],
    d: ["嘚", "嘚", "德", "得", "特"],
    t: ["特", "忒", "特", "特", "特"],
    n: ["呢", "呢", "呢", "哪", "讷"],
    l: ["勒", "勒", "乐", "了", "乐"],
    g: ["哥", "哥", "格", "葛", "个"],
    k: ["科", "科", "咳", "可", "克"],
    h: ["喝", "喝", "河", "呵", "贺"],
    j: ["鸡", "鸡", "极", "几", "记"],
    q: ["期", "期", "齐", "起", "气"],
    x: ["西", "西", "习", "洗", "细"],
    zh: ["知", "知", "直", "纸", "志"],
    ch: ["吃", "吃", "池", "尺", "赤"],
    sh: ["诗", "诗", "十", "使", "是"],
    r: ["日", "日", "日", "日", "日"],
    z: ["资", "资", "子", "紫", "字"],
    c: ["次", "雌", "词", "此", "次"],
    s: ["丝", "丝", "丝", "死", "四"],
    y: ["衣", "衣", "移", "以", "意"],
    w: ["乌", "乌", "吴", "五", "物"],

    a: ["阿", "阿", "啊", "啊", "啊"],
    o: ["喔", "喔", "哦", "嚄", "哦"],
    e: ["鹅", "婀", "鹅", "恶", "饿"],
    i: ["衣", "衣", "移", "以", "意"],
    u: ["乌", "乌", "吴", "五", "物"],
    "ü": ["迂", "迂", "鱼", "雨", "玉"],

    ai: ["哀", "哀", "挨", "矮", "爱"],
    ei: ["诶", "诶", "诶", "诶", "诶"],
    ui: ["威", "威", "围", "伟", "卫"],
    ao: ["凹", "凹", "熬", "袄", "奥"],
    ou: ["欧", "欧", "鸥", "偶", "沤"],
    iu: ["优", "优", "油", "友", "又"],
    ie: ["耶", "耶", "爷", "也", "夜"],
    "üe": ["约", "约", "月", "月", "月"],
    er: ["儿", "而", "儿", "耳", "二"],

    an: ["安", "安", "俺", "俺", "按"],
    en: ["恩", "恩", "恩", "恩", "摁"],
    in: ["音", "音", "银", "引", "印"],
    un: ["温", "温", "文", "稳", "问"],
    "ün": ["晕", "晕", "云", "允", "运"],

    ang: ["昂", "肮", "昂", "盎", "盎"],
    eng: ["鞥", "哼", "恒", "哼", "哼"],
    ing: ["鹰", "鹰", "迎", "影", "硬"],
    ong: ["嗡", "嗡", "翁", "嗡", "瓮"],

    zhi: ["知", "知", "直", "纸", "志"],
    chi: ["吃", "吃", "池", "尺", "赤"],
    shi: ["诗", "诗", "十", "使", "是"],
    ri: ["日", "日", "日", "日", "日"],
    zi: ["资", "资", "子", "紫", "字"],
    ci: ["次", "雌", "词", "此", "次"],
    si: ["丝", "丝", "丝", "死", "四"],
    yi: ["衣", "衣", "移", "以", "意"],
    wu: ["乌", "乌", "吴", "五", "物"],
    yu: ["迂", "迂", "鱼", "雨", "玉"],
    ye: ["耶", "耶", "爷", "也", "夜"],
    yue: ["约", "约", "月", "月", "月"],
    yuan: ["渊", "渊", "圆", "远", "院"],
    yin: ["音", "音", "银", "引", "印"],
    yun: ["晕", "晕", "云", "允", "运"],
    ying: ["鹰", "鹰", "迎", "影", "硬"]
  };

  // Vowel formant frequencies (F1, F2) in Hz for realistic fallback synthesis
  const VOWEL_FORMANTS = {
    a: [730, 1090],
    o: [570, 840],
    e: [500, 1350],
    i: [280, 2250],
    u: [310, 870],
    "ü": [280, 1850]
  };

  const TONE_MAP = {
    a: ["a", "ā", "á", "ǎ", "à"],
    o: ["o", "ō", "ó", "ǒ", "ò"],
    e: ["e", "ē", "é", "ě", "è"],
    i: ["i", "ī", "í", "ǐ", "ì"],
    u: ["u", "ū", "ú", "ǔ", "ù"],
    "ü": ["ü", "ǖ", "ǘ", "ǚ", "ǜ"]
  };

  const state = {
    voice: "boy",
    accent: "zh-CN",
    tone: 0,
    speed: 1.0,
    script: "trad",
    playingQueue: false,
    queueTimer: null,
    audioCtx: null,
    currentAudio: null
  };

  const scriptEl = document.querySelector('script[src*="web/page.js"]');
  const BASE_PATH = scriptEl ? scriptEl.getAttribute("src").replace(/\/web\/page\.js.*$/, "") : "";

  const voiceStatus = document.getElementById("voice-status");
  const nowText = document.getElementById("now-text");
  const stopBtn = document.getElementById("stop-btn");
  const speedRange = document.getElementById("speed-range");
  const speedVal = document.getElementById("speed-val");
  const accentSelect = document.getElementById("accent-select");
  const scriptSelect = document.getElementById("script-select");

  function applyTone(py, tone) {
    if (!tone || tone < 1 || tone > 4) return py;
    if (py.includes("a")) return py.replace("a", TONE_MAP.a[tone]);
    if (py.includes("o")) return py.replace("o", TONE_MAP.o[tone]);
    if (py.includes("e")) return py.replace("e", TONE_MAP.e[tone]);
    if (py.includes("iu")) return py.replace("u", TONE_MAP.u[tone]);
    if (py.includes("i")) return py.replace("i", TONE_MAP.i[tone]);
    if (py.includes("u")) return py.replace("u", TONE_MAP.u[tone]);
    if (py.includes("ü")) return py.replace("ü", TONE_MAP["ü"][tone]);
    return py;
  }

  function refreshTiles() {
    document.querySelectorAll(".pinyin-tile").forEach((tile) => {
      const py = tile.dataset.pinyin;
      const pyEl = tile.querySelector(".py-text");
      const hzEl = tile.querySelector(".hz-text");
      if (pyEl) pyEl.textContent = applyTone(py, state.tone);
      if (hzEl) hzEl.textContent = state.script === "trad" ? hzEl.dataset.trad : hzEl.dataset.simp;
    });
  }

  function pickSystemVoice(accent, gender) {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const prefix = accent.toLowerCase();
    const langMatches = voices.filter((v) => v.lang && v.lang.toLowerCase().replace("_", "-").startsWith(prefix));
    const zhMatches = langMatches.length
      ? langMatches
      : voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith("zh"));
    if (!zhMatches.length) return null;

    const femaleHints = /female|woman|girl|tingting|meijia|hsiaochen|hsiaoyu|xiaoxiao|xiaoyi|huihui|yaoyao|sinji|yating|lili/i;
    const maleHints = /male|man|boy|kangkang|yunxi|yunjian|yunyang|yunjhe|zhiwei|liang/i;
    const wantFemale = gender === "female";
    const gendered = zhMatches.find((v) => (wantFemale ? femaleHints.test(v.name) : maleHints.test(v.name)));
    return gendered || zhMatches[0];
  }

  function pickFormants(py) {
    for (const v of ["a", "o", "e", "i", "u", "ü"]) {
      if (py.includes(v)) return VOWEL_FORMANTS[v];
    }
    if (/^[bpmf]$/.test(py)) return VOWEL_FORMANTS.o;
    if (/^[dtnlgkh]$/.test(py)) return VOWEL_FORMANTS.e;
    return VOWEL_FORMANTS.i;
  }

  function hasConsonantBurst(py) {
    return /^(p|t|k|f|h|q|x|ch|sh|c|s)/.test(py);
  }

  function playFormantSynth(py, profile, tone, durationSec) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!state.audioCtx) state.audioCtx = new AudioCtx();
    const ctx = state.audioCtx;
    if (ctx.state === "suspended") ctx.resume();

    const now = ctx.currentTime;
    const dur = Math.max(0.28, durationSec / Math.max(0.6, state.speed));
    const f0 = profile.baseFreq;
    const [f1Base, f2Base] = pickFormants(py);
    const shift = profile.formantShift || 1.0;

    // Optional consonant aspiration/fricative burst
    if (hasConsonantBurst(py)) {
      const bufSize = Math.floor(ctx.sampleRate * 0.06);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * 0.35;
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const hp = ctx.createBiquadFilter();
      hp.type = "bandpass";
      hp.frequency.value = /^(s|c|x|q)/.test(py) ? 4800 : 2400;
      hp.Q.value = 1.5;
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.14, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      noise.connect(hp);
      hp.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(now);
    }

    const osc = ctx.createOscillator();
    osc.type = "sawtooth";

    const f1 = ctx.createBiquadFilter();
    f1.type = "bandpass";
    f1.frequency.setValueAtTime(f1Base * shift, now);
    f1.Q.value = 5;

    const f2 = ctx.createBiquadFilter();
    f2.type = "bandpass";
    f2.frequency.setValueAtTime(f2Base * shift, now);
    f2.Q.value = 7;

    const gain = ctx.createGain();
    if (tone === 2) {
      osc.frequency.setValueAtTime(f0 * 0.84, now);
      osc.frequency.linearRampToValueAtTime(f0 * 1.28, now + dur);
    } else if (tone === 3) {
      osc.frequency.setValueAtTime(f0 * 0.90, now);
      osc.frequency.linearRampToValueAtTime(f0 * 0.66, now + dur * 0.45);
      osc.frequency.linearRampToValueAtTime(f0 * 1.06, now + dur);
    } else if (tone === 4) {
      osc.frequency.setValueAtTime(f0 * 1.32, now);
      osc.frequency.exponentialRampToValueAtTime(f0 * 0.72, now + dur);
    } else {
      osc.frequency.setValueAtTime(f0 * 1.05, now);
    }

    if (profile.vibrato > 0) {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = profile.vibrato;
      lfoGain.gain.value = 8;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      lfo.start(now);
      lfo.stop(now + dur);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.45, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    osc.connect(f1);
    osc.connect(f2);
    f1.connect(gain);
    f2.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur);
  }

  function clearActiveTiles() {
    document.querySelectorAll(".pinyin-tile.playing").forEach((el) => el.classList.remove("playing"));
  }

  function spokenCharFor(py, fallbackHz, tone) {
    const entry = SPOKEN_MAP[py];
    if (entry && entry[tone]) return entry[tone];
    if (entry && entry[0]) return entry[0];
    return fallbackHz || py;
  }

  function speakTile(tile, onDone) {
    const py = tile.dataset.pinyin;
    const displayHz = state.script === "trad" ? tile.dataset.trad : tile.dataset.hanzi;
    const spokenText = spokenCharFor(py, displayHz, state.tone);
    const displayPy = applyTone(py, state.tone);
    const profile = VOICES[state.voice] || VOICES.boy;

    clearActiveTiles();
    tile.classList.add("playing");
    nowText.textContent = `${displayPy} (${displayHz}) · ${profile.label} · ${state.accent}`;

    const finish = () => {
      if (!state.playingQueue) tile.classList.remove("playing");
      if (onDone) onDone();
    };

    const sysVoice = pickSystemVoice(state.accent, profile.gender);
    if (state.tone > 0 && "speechSynthesis" in window && sysVoice) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(spokenText);
      utter.voice = sysVoice;
      utter.lang = sysVoice.lang || state.accent;
      utter.pitch = Math.min(1.8, Math.max(0.6, profile.pitch));
      utter.rate = Math.min(1.6, Math.max(0.6, profile.rate * state.speed));
      utter.onend = finish;
      utter.onerror = finish;
      window.speechSynthesis.speak(utter);
      voiceStatus.textContent = `TTS: ${sysVoice.name}`;
      return;
    }

    const safePy = py.replace(/ü/g, "v");
    const audioUrl = `${BASE_PATH}/web/audio/${state.voice}/${safePy}.mp3`;
    if (state.currentAudio) {
      state.currentAudio.pause();
      state.currentAudio = null;
    }
    const audio = new Audio(audioUrl);
    audio.playbackRate = Math.min(1.5, Math.max(0.6, state.speed));
    state.currentAudio = audio;
    audio.onended = finish;
    audio.onerror = () => {
      if ("speechSynthesis" in window && sysVoice) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(spokenText);
        utter.voice = sysVoice;
        utter.lang = sysVoice.lang || state.accent;
        utter.pitch = Math.min(1.8, Math.max(0.6, profile.pitch));
        utter.rate = Math.min(1.6, Math.max(0.6, profile.rate * state.speed));
        utter.onend = finish;
        utter.onerror = finish;
        window.speechSynthesis.speak(utter);
        voiceStatus.textContent = `TTS: ${sysVoice.name}`;
      } else {
        playFormantSynth(py, profile, state.tone, 0.38);
        voiceStatus.textContent = `Synth: ${profile.label}`;
        setTimeout(finish, 400);
      }
    };
    audio.play().then(() => {
      voiceStatus.textContent = `Voice: ${profile.label}`;
    }).catch(() => {
      audio.onerror();
    });
  }

  function stopPlayback() {
    state.playingQueue = false;
    if (state.queueTimer) {
      clearTimeout(state.queueTimer);
      state.queueTimer = null;
    }
    if (state.currentAudio) {
      state.currentAudio.pause();
      state.currentAudio = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    clearActiveTiles();
    stopBtn.hidden = true;
  }

  function playSection(sectionId) {
    stopPlayback();
    const section = document.getElementById(sectionId);
    if (!section) return;
    const tiles = Array.from(section.querySelectorAll(".pinyin-tile"));
    if (!tiles.length) return;

    state.playingQueue = true;
    stopBtn.hidden = false;
    let idx = 0;

    const step = () => {
      if (!state.playingQueue || idx >= tiles.length) {
        stopPlayback();
        return;
      }
      const tile = tiles[idx];
      idx += 1;
      speakTile(tile, () => {
        if (!state.playingQueue) return;
        const gap = Math.round(220 / state.speed);
        state.queueTimer = setTimeout(step, gap);
      });
    };
    step();
  }

  function updateVoiceStatus() {
    const profile = VOICES[state.voice] || VOICES.boy;
    voiceStatus.textContent = `Ready · ${profile.label}`;
  }

  document.getElementById("voice-buttons")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-voice]");
    if (!btn) return;
    state.voice = btn.dataset.voice;
    document.querySelectorAll("#voice-buttons .btn").forEach((b) => b.classList.toggle("active", b === btn));
    updateVoiceStatus();
  });

  document.getElementById("tone-buttons")?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-tone]");
    if (!btn) return;
    state.tone = Number(btn.dataset.tone) || 0;
    document.querySelectorAll("#tone-buttons .btn").forEach((b) => b.classList.toggle("active", b === btn));
    refreshTiles();
  });

  accentSelect?.addEventListener("change", () => {
    state.accent = accentSelect.value;
    updateVoiceStatus();
  });

  scriptSelect?.addEventListener("change", () => {
    state.script = scriptSelect.value;
    refreshTiles();
  });

  speedRange?.addEventListener("input", () => {
    state.speed = Number(speedRange.value) || 1.0;
    speedVal.textContent = `${state.speed.toFixed(1)}x`;
  });

  stopBtn?.addEventListener("click", stopPlayback);

  document.querySelectorAll(".pinyin-tile").forEach((tile) => {
    tile.addEventListener("click", () => {
      stopPlayback();
      speakTile(tile);
    });
  });

  document.querySelectorAll(".play-section-btn").forEach((btn) => {
    btn.addEventListener("click", () => playSection(btn.dataset.section));
  });

  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = updateVoiceStatus;
    updateVoiceStatus();
  }
})();
