/* Hilfsfunktionen: Formeln, Speicher, Feedback (Ton/Vibration), Effekte */
(function (global) {
  'use strict';

  /** Formel-Formatierung: F('CH3-CH2-OH') -> CH₃–CH₂–OH als HTML.
   *  Ziffern nach Buchstaben/Klammern werden tiefgestellt, ^x hochgestellt (bis Leerzeichen),
   *  _{...} explizit tiefgestellt, '-' wird zum Bindungsstrich, '#' zur Dreifachbindung. */
  function F(str) {
    let s = String(str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    s = s.replace(/\^\{([^}]*)\}/g, (m, x) => '\u0001' + x + '\u0002');
    s = s.replace(/\^(δ?\d*[+\-−])/g, (m, x) => '\u0001' + x + '\u0002');
    s = s.replace(/_\{([^}]*)\}/g, (m, x) => '\u0003' + x + '\u0004');
    s = s.replace(/_([A-Za-z0-9])/g, (m, x) => '\u0003' + x + '\u0004');
    s = s.replace(/([A-Za-z)\]])(\d+)/g, (m, a, d) => a + '\u0003' + d + '\u0004');
    s = s.replace(/-/g, '–').replace(/#/g, '≡');
    s = s.replace(/\u0001([^\u0002]*)\u0002/g, (m, x) => '<sup>' + x.replace(/–/g, '−') + '</sup>');
    s = s.replace(/\u0003([^\u0004]*)\u0004/g, '<sub>$1</sub>');
    return '<span class="f">' + s + '</span>';
  }

  /* ---------- Speicher ---------- */
  const KEY = 'organik-app-v1';
  const Store = {
    data: null,
    defaults() {
      return {
        xp: 0, streak: 0, lastDay: null, todayXp: 0, todayKey: null, dailyGoal: 60,
        chapters: {},       // id -> {read:[sectionIdx], quizBest:0, quizDone:0, seen:true}
        cards: {},          // cardId -> {box, due}
        mistakes: {},       // qid -> {count, last}
        games: {},          // gameId -> {best, played}
        nomen: { solved: 0, correct: 0, bestStreak: 0, built: 0 },
        badges: {},
        settings: { theme: 'auto', sound: true, haptics: true, formula: 'skeletal' },
        stats: { answered: 0, correct: 0, days: {} }
      };
    },
    load() {
      try {
        const raw = localStorage.getItem(KEY);
        const d = raw ? JSON.parse(raw) : null;
        this.data = Object.assign(this.defaults(), d || {});
        this.data.settings = Object.assign(this.defaults().settings, (d && d.settings) || {});
        this.data.nomen = Object.assign(this.defaults().nomen, (d && d.nomen) || {});
        this.data.stats = Object.assign(this.defaults().stats, (d && d.stats) || {});
      } catch (e) {
        this.data = this.defaults();
      }
      return this.data;
    },
    save() {
      try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* voll/privat */ }
    },
    reset() { this.data = this.defaults(); this.save(); },
    chapter(id) {
      if (!this.data.chapters[id]) this.data.chapters[id] = { read: [], quizBest: 0, quizDone: 0 };
      return this.data.chapters[id];
    },
    game(id) {
      if (!this.data.games[id]) this.data.games[id] = { best: 0, played: 0 };
      return this.data.games[id];
    }
  };

  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function dayDiff(a, b) {
    const pa = new Date(a + 'T12:00:00'), pb = new Date(b + 'T12:00:00');
    return Math.round((pb - pa) / 86400000);
  }

  /* ---------- Ton & Vibration ---------- */
  let actx = null;
  function tone(freqs, dur, type, vol) {
    if (!Store.data || !Store.data.settings.sound) return;
    try {
      actx = actx || new (global.AudioContext || global.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const t0 = actx.currentTime;
      freqs.forEach((f, i) => {
        const o = actx.createOscillator(); const g = actx.createGain();
        o.type = type || 'sine'; o.frequency.value = f;
        const st = t0 + i * dur * 0.8;
        g.gain.setValueAtTime(0.0001, st);
        g.gain.exponentialRampToValueAtTime(vol || 0.12, st + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, st + dur);
        o.connect(g); g.connect(actx.destination);
        o.start(st); o.stop(st + dur + 0.02);
      });
    } catch (e) { /* kein Audio */ }
  }
  function buzz(p) {
    if (!Store.data || !Store.data.settings.haptics) return;
    try {
      if (global.AndroidBridge && global.AndroidBridge.vibrate) {
        global.AndroidBridge.vibrate(Array.isArray(p) ? p.reduce((a, b, i) => a + (i % 2 ? 0 : b), 0) : p);
      } else if (navigator.vibrate) navigator.vibrate(p);
    } catch (e) { /* */ }
  }
  const FX = {
    good() { tone([660, 880], 0.12, 'sine', 0.1); buzz(18); },
    bad() { tone([220, 180], 0.16, 'triangle', 0.09); buzz([40, 40, 40]); },
    tap() { buzz(8); },
    win() { tone([523, 659, 784, 1046], 0.13, 'sine', 0.1); buzz([20, 30, 20, 30, 60]); },
    flip() { tone([440], 0.05, 'sine', 0.04); buzz(6); }
  };

  /* ---------- DOM-Helfer ---------- */
  function h(html) {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function sample(a, n) { return shuffle(a).slice(0, n); }

  // Toasts nacheinander anzeigen (nie übereinander)
  const toastQ = [];
  let toastBusy = false;
  function toast(msg, kind) {
    toastQ.push([msg, kind]);
    if (!toastBusy) nextToast();
  }
  function nextToast() {
    const it = toastQ.shift();
    if (!it) { toastBusy = false; return; }
    toastBusy = true;
    const el = h(`<div class="toast ${it[1] || ''}">${it[0]}</div>`);
    document.body.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => { el.remove(); nextToast(); }, 380);
    }, 1900);
  }

  function confetti(n) {
    const reduce = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const c = document.createElement('canvas');
    c.className = 'confetti';
    const dpr = Math.min(global.devicePixelRatio || 1, 2);
    c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    document.body.appendChild(c);
    const ctx = c.getContext('2d');
    ctx.scale(dpr, dpr);
    const cols = ['#7c5cff', '#22d3ee', '#f472b6', '#facc15', '#34d399', '#fb923c'];
    const parts = [];
    for (let i = 0; i < (n || 110); i++) {
      parts.push({
        x: innerWidth / 2 + (Math.random() - 0.5) * 80, y: innerHeight * 0.35,
        vx: (Math.random() - 0.5) * 13, vy: -Math.random() * 13 - 4,
        r: Math.random() * 6 + 4, c: cols[i % cols.length], rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
        hex: Math.random() < 0.35
      });
    }
    let frame = 0;
    (function loop() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      parts.forEach((p) => {
        p.vy += 0.32; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.c;
        if (p.hex) {
          ctx.strokeStyle = p.c; ctx.lineWidth = 2; ctx.beginPath();
          for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; ctx.lineTo(Math.cos(a) * p.r, Math.sin(a) * p.r); }
          ctx.closePath(); ctx.stroke();
        } else ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
        ctx.restore();
      });
      if (++frame < 150) requestAnimationFrame(loop); else c.remove();
    })();
  }

  global.U = { F, Store, todayKey, dayDiff, FX, h, esc, shuffle, sample, toast, confetti };
})(window);
