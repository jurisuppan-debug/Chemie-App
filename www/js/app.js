/* App-Kern: Router, Fortschritt, XP, Abzeichen und die Hauptbildschirme */
(function (global) {
  'use strict';
  const { Store, h, esc, FX, toast, confetti, todayKey, dayDiff } = U;

  /* ---------- Icons ---------- */
  const P = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5"/><path d="M9 7.5h7"/>',
    flask: '<path d="M9 3h6"/><path d="M10 3v6.5L4.5 19a1.5 1.5 0 0 0 1.3 2.2h12.4a1.5 1.5 0 0 0 1.3-2.2L14 9.5V3"/><path d="M7.5 15h9"/>',
    game: '<rect x="2.5" y="7" width="19" height="11" rx="5"/><path d="M7 10.5v4M5 12.5h4"/><circle cx="15.5" cy="11.5" r=".9" fill="currentColor"/><circle cx="17.8" cy="13.8" r=".9" fill="currentColor"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    next: '<path d="M9 5l7 7-7 7"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.6 1.2 2.6 2 3 0-3 .3-6 1-8.5z" fill="currentColor" stroke="none"/>',
    star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" fill="currentColor" stroke="none"/>',
    check: '<path d="M4.5 12.5l5 5L20 7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    cards: '<rect x="3" y="6" width="14" height="15" rx="2.5"/><path d="M7 3h11.5A2.5 2.5 0 0 1 21 5.5V17"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.6v.6"/><circle cx="12" cy="17" r=".8" fill="currentColor"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
    sort: '<path d="M4 6h10M4 12h7M4 18h4"/><path d="M17 4v16M14 17l3 3 3-3"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1.3"/><circle cx="4.5" cy="12" r="1.3"/><circle cx="4.5" cy="18" r="1.3"/>',
    tf: '<path d="M4 12.5l3.5 3.5L14 9"/><path d="M15 15l5 5M20 15l-5 5"/>',
    hex: '<path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z"/><path d="M12 7.5l4 2.3v4.4l-4 2.3-4-2.3V9.8z"/>',
    build: '<circle cx="6" cy="17" r="2.5"/><circle cx="12" cy="7" r="2.5"/><circle cx="18" cy="17" r="2.5"/><path d="M7.3 14.9l3.4-5.7M13.3 9.2l3.4 5.7M8.5 17h7"/>',
    warn: '<path d="M12 4 2.5 20h19z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.3" r=".8" fill="currentColor"/>',
    trophy: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5"/><path d="M12 14v4M8 21h8M9.5 18h5"/>',
    doc: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    lightbulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'
  };
  function icon(n) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;
  }

  /* ---------- Daten ---------- */
  const CH = global.CHAPTERS || [];
  CH.forEach((c, i) => { c.nr = i + 1; });
  const chapterById = (id) => CH.find((c) => c.id === id);
  const gradOf = (c) => `linear-gradient(135deg, ${c.color[0]}, ${c.color[1]})`;

  function chapterProgress(c) {
    const st = Store.data.chapters[c.id] || { read: [], quizBest: 0 };
    const read = (st.read || []).length / c.sections.length;
    const quiz = (st.quizBest || 0) / 100;
    const cardsKnown = c.cards.filter((x, i) => { const s = Store.data.cards[c.id + ':' + i]; return s && s.box >= 3; }).length / c.cards.length;
    return Math.round((read * 0.45 + quiz * 0.4 + cardsKnown * 0.15) * 100);
  }

  /* ---------- XP, Level, Serie ---------- */
  const LEVELS = ['Atom', 'Molekül', 'Monomer', 'Laborant:in', 'Analytiker:in', 'Synthetiker:in', 'Chemiker:in', 'Forscher:in', 'Professor:in', 'Nobelpreis'];
  function levelOf(xp) {
    const lvl = Math.floor(Math.sqrt(xp / 60)) + 1;
    const cur = 60 * Math.pow(lvl - 1, 2), nxt = 60 * Math.pow(lvl, 2);
    return { lvl, title: LEVELS[Math.min(lvl - 1, LEVELS.length - 1)], pct: (xp - cur) / (nxt - cur), toNext: nxt - xp };
  }

  function touchDay() {
    const d = Store.data, t = todayKey();
    if (d.todayKey !== t) { d.todayKey = t; d.todayXp = 0; }
    if (d.lastDay !== t) {
      d.streak = d.lastDay && dayDiff(d.lastDay, t) === 1 ? d.streak + 1 : 1;
      d.lastDay = t;
    }
  }

  function addXP(n, el) {
    if (!n) return;
    const d = Store.data;
    const before = levelOf(d.xp).lvl;
    touchDay();
    const goalBefore = d.todayXp >= d.dailyGoal;
    d.xp += n; d.todayXp += n;
    d.stats.days[todayKey()] = (d.stats.days[todayKey()] || 0) + n;
    Store.save();
    if (el && el.getBoundingClientRect) {
      const r = el.getBoundingClientRect();
      const f = h(`<div class="xp-float" style="left:${r.left + r.width / 2 - 20}px;top:${r.top - 10}px">+${n} XP</div>`);
      document.body.appendChild(f); setTimeout(() => f.remove(), 1200);
    }
    if (!goalBefore && d.todayXp >= d.dailyGoal) { setTimeout(() => { toast('🎯 Tagesziel erreicht!', 'badge-toast'); confetti(80); }, 400); }
    const after = levelOf(d.xp).lvl;
    if (after > before) setTimeout(() => { toast(`⬆️ Level ${after}: ${levelOf(d.xp).title}`, 'badge-toast'); FX.win(); }, 700);
    checkBadges();
  }

  function recordAnswer(ok) {
    Store.data.stats.answered++;
    if (ok) Store.data.stats.correct++;
  }

  /* ---------- Abzeichen ---------- */
  const BADGES = [
    { id: 'first', t: 'Erste Lektion', g: '1', test: (d) => Object.values(d.chapters).some((c) => c.read && c.read.length) },
    { id: 'chapter', t: 'Kapitel komplett', g: '✓', test: (d) => CH.some((c) => d.chapters[c.id] && d.chapters[c.id].read.length >= c.sections.length) },
    { id: 'allread', t: 'Alle Lektionen', g: '15', test: (d) => CH.every((c) => d.chapters[c.id] && d.chapters[c.id].read.length >= c.sections.length) },
    { id: 'quiz100', t: 'Perfektes Quiz', g: '100', test: (d) => Object.values(d.chapters).some((c) => c.quizBest >= 100) },
    { id: 'nomen10', t: 'Namensgeber', g: 'IUPAC', test: (d) => d.nomen.correct >= 10 },
    { id: 'nomen50', t: 'IUPAC-Profi', g: '50', test: (d) => d.nomen.correct >= 50 },
    { id: 'nstreak', t: '10er-Serie', g: '🔥', test: (d) => d.nomen.bestStreak >= 10 },
    { id: 'builder', t: 'Baumeister', g: '⌬', test: (d) => d.nomen.built >= 10 },
    { id: 'streak3', t: '3 Tage am Stück', g: '3', test: (d) => d.streak >= 3 },
    { id: 'streak7', t: '7 Tage am Stück', g: '7', test: (d) => d.streak >= 7 },
    { id: 'answers', t: '200 Antworten', g: '200', test: (d) => d.stats.answered >= 200 },
    { id: 'cards', t: 'Karteikönig', g: '♛', test: (d) => Object.values(d.cards).filter((c) => c.box >= 3).length >= 50 },
    { id: 'blitz', t: 'Blitzmerker', g: '⚡', test: (d) => (d.games.blitz && d.games.blitz.best >= 150) },
    { id: 'memory', t: 'Gedächtnis', g: '◫', test: (d) => (d.games.memory && d.games.memory.perfect) },
    { id: 'sheet', t: 'Arbeitsblatt', g: '📄', test: (d) => (d.games.sheet && d.games.sheet.best >= 12) }
  ];
  function checkBadges() {
    const d = Store.data;
    BADGES.forEach((b) => {
      if (!d.badges[b.id] && b.test(d)) {
        d.badges[b.id] = todayKey();
        Store.save();
        setTimeout(() => { toast(`🏅 Abzeichen: ${b.t}`, 'badge-toast'); FX.win(); }, 900);
      }
    });
  }

  /* ---------- Fehlerheft ---------- */
  function noteMistake(qid, ok) {
    const m = Store.data.mistakes;
    if (!ok) m[qid] = { count: ((m[qid] && m[qid].count) || 0) + 1, last: todayKey() };
    else if (m[qid]) { m[qid].count--; if (m[qid].count <= 0) delete m[qid]; }
    Store.save();
  }

  /* ---------- Fragenpool ---------- */
  function questionsOf(c) {
    return c.quiz.map((q, i) => Object.assign({ id: c.id + ':q:' + i, ch: c.id }, q));
  }
  function allQuestions(ids) {
    let res = [];
    CH.forEach((c) => { if (!ids || ids.indexOf(c.id) >= 0) res = res.concat(questionsOf(c)); });
    return res;
  }
  function questionById(id) {
    const [cid, , i] = id.split(':');
    const c = chapterById(cid);
    return c && c.quiz[+i] ? Object.assign({ id, ch: cid }, c.quiz[+i]) : null;
  }

  /* ---------- Karteikarten (Leitner) ---------- */
  const INTERVALS = [0, 1, 2, 4, 8, 16, 32];
  function cardState(id) { return Store.data.cards[id] || { box: 0, due: null }; }
  function dueCards(ids) {
    const t = todayKey();
    const out = [];
    CH.forEach((c) => {
      if (ids && ids.indexOf(c.id) < 0) return;
      c.cards.forEach((card, i) => {
        const id = c.id + ':' + i;
        const s = Store.data.cards[id];
        if (s && s.due && s.due <= t) out.push({ id, ch: c, card });
      });
    });
    return out;
  }
  function newCards(c) {
    return c.cards.map((card, i) => ({ id: c.id + ':' + i, ch: c, card })).filter((x) => !Store.data.cards[x.id]);
  }
  function gradeCard(id, known) {
    const s = cardState(id);
    s.box = known ? Math.min(s.box + 1, INTERVALS.length - 1) : 0;
    const d = new Date(); d.setDate(d.getDate() + (known ? INTERVALS[s.box] : 0));
    s.due = todayKey(d);
    Store.data.cards[id] = s;
    Store.save();
  }

  /* ---------- Router ---------- */
  const app = document.getElementById('app');
  const nav = document.getElementById('nav');
  const routes = {};
  let cleanup = null;
  function route(name, fn) { routes[name] = fn; }
  function go(path, replace) {
    if (replace) location.replace('#/' + path); else location.hash = '#/' + path;
  }
  function render() {
    if (cleanup) { try { cleanup(); } catch (e) { /* */ } cleanup = null; }
    closeSheet(true);
    document.querySelectorAll('.feedback').forEach((x) => x.remove());
    const parts = (location.hash.replace(/^#\/?/, '') || 'home').split('/').map(decodeURIComponent);
    const name = parts[0];
    const fn = routes[name] || routes.home;
    const tabs = ['home', 'learn', 'practice', 'games', 'profile'];
    const isTab = tabs.indexOf(name) >= 0;
    nav.classList.toggle('hidden', !isTab);
    app.classList.toggle('no-nav', !isTab);
    nav.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.tab === name));
    app.innerHTML = '';
    const scr = document.createElement('div');
    scr.className = 'screen';
    app.appendChild(scr);
    window.scrollTo(0, 0);
    try {
      const r = fn(scr, parts.slice(1));
      if (typeof r === 'function') cleanup = r;
    } catch (e) {
      console.error(e);
      scr.innerHTML = `<div class="empty"><div class="big">⚗️</div>Hoppla – hier ist etwas schiefgelaufen.<br><small>${esc(e.message)}</small><div class="mt"><button class="btn primary" data-go="home">Zur Startseite</button></div></div>`;
    }
  }
  global.addEventListener('hashchange', render);

  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]');
    if (g) { e.preventDefault(); FX.tap(); go(g.dataset.go); return; }
    const b = e.target.closest('[data-back]');
    if (b) { e.preventDefault(); FX.tap(); back(); }
  });

  const stack = [];
  global.addEventListener('hashchange', () => {
    const cur = location.hash;
    if (stack.length > 1 && stack[stack.length - 2] === cur) stack.pop();
    else stack.push(cur);
  });
  function back() {
    const name = (location.hash.replace(/^#\/?/, '') || 'home').split('/')[0];
    if (sheetOpen) { closeSheet(); return true; }
    if (name === 'home') return false;
    if (stack.length > 1) history.back();
    else { stack.length = 0; go('home', true); }
    return true;
  }

  function topbar(title, opts) {
    opts = opts || {};
    return `<div class="topbar"><button class="icon-btn" data-back aria-label="Zurück">${icon(opts.close ? 'close' : 'back')}</button><h2>${title}</h2>${opts.right || ''}</div>`;
  }

  /* ---------- Bottom-Sheet ---------- */
  let sheetOpen = null;
  function openSheet(html, onMount) {
    closeSheet(true);
    const bg = h('<div class="sheet-bg"></div>');
    const sh = h(`<div class="sheet" role="dialog"><div class="inner"><div class="grab"></div>${html}</div></div>`);
    document.body.appendChild(bg); document.body.appendChild(sh);
    requestAnimationFrame(() => { bg.classList.add('show'); sh.classList.add('show'); });
    bg.addEventListener('click', () => closeSheet());
    sheetOpen = { bg, sh };
    if (onMount) onMount(sh);
    return sh;
  }
  function closeSheet(instant) {
    if (!sheetOpen) return;
    const { bg, sh } = sheetOpen;
    sheetOpen = null;
    if (instant) { bg.remove(); sh.remove(); return; }
    bg.classList.remove('show'); sh.classList.remove('show');
    setTimeout(() => { bg.remove(); sh.remove(); }, 300);
  }

  /** Kapitelauswahl für Spiele. cb(ids) */
  function pickChapters(title, cb, filter) {
    const list = CH.filter(filter || (() => true));
    const html = `<h3>${title}</h3><div class="pick-list">
      <button class="act" data-pick="__all"><span class="ic">${icon('hex')}</span><span><b>Alle Kapitel</b><small>Gemischte Fragen aus der ganzen Organik</small></span></button>
      ${list.map((c) => `<button class="act" data-pick="${c.id}"><span class="ic" style="background:${gradOf(c)};color:#fff;font-size:${c.glyph.length > 3 ? 11 : 14}px;font-weight:900">${c.glyph}</span><span><b>${c.short}</b><small>Kapitel ${c.nr}</small></span></button>`).join('')}
    </div>`;
    openSheet(html, (sh) => {
      sh.querySelectorAll('[data-pick]').forEach((b) => b.addEventListener('click', () => {
        FX.tap();
        const id = b.dataset.pick;
        closeSheet(true);
        cb(id === '__all' ? null : [id]);
      }));
    });
  }

  /* ---------- Theme ---------- */
  let sysOverride = null;
  function onSystemTheme(dark) { sysOverride = !!dark; applyTheme(); }
  function applyTheme() {
    const t = Store.data.settings.theme;
    let sysDark = !(global.matchMedia && global.matchMedia('(prefers-color-scheme: light)').matches);
    try { if (global.AndroidBridge && global.AndroidBridge.isSystemDark) sysDark = !!global.AndroidBridge.isSystemDark(); } catch (e) { /* */ }
    if (sysOverride !== null) sysDark = sysOverride;
    const dark = t === 'dark' || (t === 'auto' && sysDark);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const col = dark ? '#0b0d1d' : '#f4f5fb';
    const meta = document.querySelector('meta[name=theme-color]');
    if (meta) meta.setAttribute('content', col);
    try { if (global.AndroidBridge && global.AndroidBridge.setTheme) global.AndroidBridge.setTheme(dark, col); } catch (e) { /* */ }
  }
  if (global.matchMedia) {
    const mq = global.matchMedia('(prefers-color-scheme: light)');
    if (mq.addEventListener) mq.addEventListener('change', applyTheme);
  }

  /* ---------- Hilfs-Widgets ---------- */
  function ring(pct, label, size) {
    size = size || 64;
    const r = 26, C = 2 * Math.PI * r;
    return `<svg class="ring" viewBox="0 0 64 64" style="width:${size}px;height:${size}px"><defs><linearGradient id="ringGrad" x1="0" x2="1"><stop offset="0" stop-color="#8b6cff"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs>
      <circle class="bg" cx="32" cy="32" r="${r}"/><circle class="fg" cx="32" cy="32" r="${r}" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - Math.min(1, pct))}" transform="rotate(-90 32 32)"/>
      <text x="32" y="37">${label}</text></svg>`;
  }
  function greeting() {
    const hr = new Date().getHours();
    return hr < 11 ? 'Guten Morgen' : hr < 18 ? 'Hallo' : 'Guten Abend';
  }
  function nextChapter() {
    return CH.find((c) => { const s = Store.data.chapters[c.id]; return !s || s.read.length < c.sections.length || s.quizBest < 80; }) || CH[0];
  }

  /* ---------- Startseite ---------- */
  // Serie/Tages-XP nur anzeigen, wenn sie noch aktuell sind (gezählt wird nur an Tagen mit Lernaktivität)
  function liveStreak() {
    const d = Store.data, t = todayKey();
    return d.lastDay && dayDiff(d.lastDay, t) <= 1 ? d.streak : 0;
  }
  function liveTodayXp() { return Store.data.todayKey === todayKey() ? Store.data.todayXp : 0; }

  route('home', (el) => {
    const d = Store.data;
    const lv = levelOf(d.xp);
    const nc = nextChapter();
    const ns = Store.data.chapters[nc.id];
    const readN = ns ? ns.read.length : 0;
    const due = dueCards().length;
    const mist = Object.keys(d.mistakes).length;
    el.innerHTML = `
      <div class="hello"><div><p>${greeting()} 👋</p><h1>Organik meistern</h1></div>
        <div class="chips"><span class="chip flame">${icon('flame')}${liveStreak()}</span></div></div>
      <div class="hero" style="background:${gradOf(nc)}">
        <div class="glyph-bg">${nc.glyph}</div>
        <small style="font-weight:900;letter-spacing:1.2px;opacity:.85;position:relative;z-index:1">KAPITEL ${nc.nr} · ${readN}/${nc.sections.length} GELESEN</small>
        <h3>${nc.title}</h3>
        <p>${nc.intro}</p>
        <div class="row"><button class="btn white" data-go="chapter/${nc.id}">${readN ? 'Weiterlernen' : 'Starten'} ${icon('next')}</button></div>
      </div>
      <div class="card goal mt">
        ${ring(liveTodayXp() / d.dailyGoal, Math.min(100, Math.round(liveTodayXp() / d.dailyGoal * 100)) + '%')}
        <div class="txt"><b>Tagesziel</b><p>${liveTodayXp()} / ${d.dailyGoal} XP heute · Level ${lv.lvl} ${lv.title}</p><div class="bar"><i style="width:${lv.pct * 100}%"></i></div></div>
      </div>
      <div class="section-title">Schnellstart</div>
      <div class="grid2">
        <button class="tile" data-go="nomen"><span class="ic" style="background:linear-gradient(135deg,#f472b6,#a855f7)">${icon('hex')}</span><span><b>Nomenklatur-Trainer</b><small>Alkane benennen</small></span></button>
        <button class="tile" data-go="cards/due">${due ? `<span class="badge-n">${due}</span>` : ''}<span class="ic" style="background:linear-gradient(135deg,#22d3ee,#2563eb)">${icon('cards')}</span><span><b>Karteikarten</b><small>${due ? due + ' fällig' : 'Wiederholen'}</small></span></button>
        <button class="tile" data-go="blitz/all"><span class="ic" style="background:linear-gradient(135deg,#fb923c,#ef4444)">${icon('bolt')}</span><span><b>Blitzrunde</b><small>60 Sekunden Quiz</small></span></button>
        <button class="tile" data-go="mistakes">${mist ? `<span class="badge-n">${mist}</span>` : ''}<span class="ic" style="background:linear-gradient(135deg,#fbbf24,#f97316)">${icon('warn')}</span><span><b>Fehlerheft</b><small>${mist ? 'Fehler üben' : 'Alles sauber!'}</small></span></button>
      </div>
      <div class="section-title">Dein Arbeitsblatt</div>
      <button class="card tap-card act" data-go="sheet" style="width:100%"><span class="ic" style="background:linear-gradient(135deg,#f472b6,#facc15);color:#fff">${icon('doc')}</span><span><b>Isomerie & Nomenklatur von Alkanen</b><small>Die 18 Aufgaben aus deinem PDF – benennen und zeichnen</small></span><span class="go">${icon('next')}</span></button>
      <div class="section-title">Kapitel</div>
      <div id="chaplist"></div>`;
    el.querySelector('#chaplist').appendChild(chapterList(CH.slice(0, 4)));
    el.querySelector('#chaplist').appendChild(h('<button class="btn block mt" data-go="learn">Alle 15 Kapitel ansehen</button>'));
  });

  function chapterList(list) {
    const wrap = document.createElement('div');
    list.forEach((c) => {
      const p = chapterProgress(c);
      wrap.appendChild(h(`<button class="card tap-card chap" data-go="chapter/${c.id}" style="width:100%;text-align:left">
        <span class="glyph ${c.glyph.length > 3 ? 'small' : ''}" style="background:${gradOf(c)}">${c.glyph}</span>
        <span class="meta"><small>Kapitel ${c.nr}</small><b>${c.title}</b><div class="bar"><i style="width:${p}%"></i></div></span>
        <span class="pct">${p >= 100 ? `<span class="done-mark">${icon('check')}</span>` : p + '%'}</span></button>`));
    });
    return wrap;
  }

  /* ---------- Lernen ---------- */
  route('learn', (el) => {
    const total = Math.round(CH.reduce((a, c) => a + chapterProgress(c), 0) / CH.length);
    el.innerHTML = `<div class="hello"><div><p>15 Kapitel · ganze Organik</p><h1>Lernpfad</h1></div>${ring(total / 100, total + '%', 58)}</div><div id="cl"></div>`;
    el.querySelector('#cl').appendChild(chapterList(CH));
  });

  /* ---------- Kapitelseite ---------- */
  route('chapter', (el, [id]) => {
    const c = chapterById(id);
    if (!c) return go('learn', true);
    const st = Store.chapter(c.id);
    const readN = st.read.length;
    const known = c.cards.filter((x, i) => cardState(c.id + ':' + i).box >= 3).length;
    el.innerHTML = `${topbar('Kapitel ' + c.nr)}
      <div class="chap-head" style="background:${gradOf(c)}"><div class="big-glyph">${c.glyph}</div><div class="kicker">${c.sections.length} Lektionen · ${c.quiz.length} Quizfragen</div><h1>${c.title}</h1><p>${c.intro}</p></div>
      <div class="section-title">1 · Verstehen</div>
      <div class="act-list">
        <button class="act" data-go="lesson/${c.id}/${Math.min(readN, c.sections.length - 1)}"><span class="ic">${icon('book')}</span><span><b>Lektion ${readN ? (readN >= c.sections.length ? 'wiederholen' : 'fortsetzen') : 'starten'}</b><small>${readN}/${c.sections.length} Abschnitte gelesen</small></span>${readN >= c.sections.length ? `<span class="score">${icon('check')}</span>` : `<span class="go">${icon('next')}</span>`}</button>
        <button class="act" data-go="summary/${c.id}"><span class="ic">${icon('lightbulb')}</span><span><b>Das Wichtigste</b><small>Zusammenfassung auf einen Blick</small></span><span class="go">${icon('next')}</span></button>
      </div>
      <div class="section-title">2 · Überprüfen</div>
      <div class="act-list">
        <button class="act" data-go="quiz/${c.id}"><span class="ic">${icon('quiz')}</span><span><b>Kapitel-Quiz</b><small>${c.quiz.length} Fragen mit Erklärungen</small></span>${st.quizBest ? `<span class="score">${st.quizBest}%</span>` : `<span class="go">${icon('next')}</span>`}</button>
        <button class="act" data-go="cards/${c.id}"><span class="ic">${icon('cards')}</span><span><b>Karteikarten</b><small>${known}/${c.cards.length} sicher gelernt</small></span><span class="go">${icon('next')}</span></button>
        <button class="act" data-go="tf/${c.id}"><span class="ic">${icon('tf')}</span><span><b>Wahr oder falsch?</b><small>${c.tf.length} Aussagen</small></span><span class="go">${icon('next')}</span></button>
      </div>
      <div class="section-title">3 · Spielen</div>
      <div class="act-list">
        <button class="act" data-go="memory/${c.id}"><span class="ic">${icon('grid')}</span><span><b>Memory</b><small>Finde die passenden Paare</small></span><span class="go">${icon('next')}</span></button>
        ${c.sort ? `<button class="act" data-go="sort/${c.id}"><span class="ic">${icon('sort')}</span><span><b>Sortieren</b><small>${c.sort.title}</small></span><span class="go">${icon('next')}</span></button>` : ''}
        ${c.order ? `<button class="act" data-go="order/${c.id}"><span class="ic">${icon('list')}</span><span><b>Reihenfolge</b><small>${c.order[0].t}</small></span><span class="go">${icon('next')}</span></button>` : ''}
        ${c.id === 'nomenklatur' ? `<button class="act" data-go="nomen"><span class="ic">${icon('hex')}</span><span><b>Nomenklatur-Trainer</b><small>Unendlich viele Alkane benennen</small></span><span class="go">${icon('next')}</span></button>
        <button class="act" data-go="build"><span class="ic">${icon('build')}</span><span><b>Molekül-Baukasten</b><small>Vom Namen zur Struktur</small></span><span class="go">${icon('next')}</span></button>
        <button class="act" data-go="sheet"><span class="ic">${icon('doc')}</span><span><b>Dein Arbeitsblatt</b><small>18 Aufgaben aus dem PDF</small></span><span class="go">${icon('next')}</span></button>` : ''}
      </div>`;
  });

  route('summary', (el, [id]) => {
    const c = chapterById(id);
    if (!c) return go('learn', true);
    el.innerHTML = `${topbar('Das Wichtigste')}
      <div class="chap-head" style="background:${gradOf(c)}"><div class="big-glyph">${c.glyph}</div><div class="kicker">Kapitel ${c.nr}</div><h1>${c.title}</h1></div>
      <div class="card"><ul class="summary-list">${c.summary.map((s) => `<li>${icon('check')}<span>${s}</span></li>`).join('')}</ul></div>
      <div class="section-title">Begriffe</div>
      <div class="card"><ul class="summary-list">${c.cards.map((k) => `<li><span><b>${k.f}:</b> ${k.b}</span></li>`).join('')}</ul></div>
      <button class="btn primary block mt" data-go="quiz/${c.id}">Jetzt das Quiz machen</button>`;
  });

  /* ---------- Lektion ---------- */
  route('lesson', (el, [id, idx]) => {
    const c = chapterById(id);
    if (!c) return go('learn', true);
    let i = Math.max(0, Math.min(+idx || 0, c.sections.length));
    const st = Store.chapter(c.id);
    const show = () => {
      window.scrollTo(0, 0);
      const done = i >= c.sections.length;
      if (!done && st.read.indexOf(i) < 0) {
        st.read.push(i); Store.save();
        addXP(5);
      }
      const prog = c.sections.map((s, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('');
      if (done) {
        el.innerHTML = `${topbar(c.short, { close: true })}<div class="lesson-progress">${prog}</div>
          <div class="result"><div class="medal">${icon('check').replace('<svg', '<svg style="width:54px;height:54px"')}</div><h2>Lektion geschafft!</h2><p>Das solltest du jetzt wissen:</p></div>
          <div class="card"><ul class="summary-list">${c.summary.map((s) => `<li>${icon('check')}<span>${s}</span></li>`).join('')}</ul></div>
          <div class="section-title">Jetzt den Stoff überprüfen</div>
          <div class="act-list">
            <button class="act" data-go="quiz/${c.id}"><span class="ic">${icon('quiz')}</span><span><b>Kapitel-Quiz</b><small>${c.quiz.length} Fragen</small></span><span class="go">${icon('next')}</span></button>
            <button class="act" data-go="memory/${c.id}"><span class="ic">${icon('grid')}</span><span><b>Memory</b><small>Begriffe zuordnen</small></span><span class="go">${icon('next')}</span></button>
            <button class="act" data-go="cards/${c.id}"><span class="ic">${icon('cards')}</span><span><b>Karteikarten</b><small>Langfristig merken</small></span><span class="go">${icon('next')}</span></button>
          </div>`;
        confetti(60); FX.win();
        return;
      }
      const s = c.sections[i];
      el.innerHTML = `${topbar(c.short, { close: true, right: `<span class="chip">${i + 1}/${c.sections.length}</span>` })}
        <div class="lesson-progress">${prog}</div>
        <article class="lesson"><h2>${s.t}</h2>${s.h}</article>
        <div style="height:80px"></div>
        <div class="lesson-nav"><div class="inner">
          <button class="btn" id="prev" ${i === 0 ? 'disabled' : ''} aria-label="Zurück">${icon('back')}</button>
          <button class="btn primary" id="next" style="flex:1">${i === c.sections.length - 1 ? 'Abschließen' : 'Weiter'} ${icon('next')}</button>
        </div></div>`;
      el.querySelector('#prev').onclick = () => { FX.tap(); i--; history.replaceState(null, '', `#/lesson/${c.id}/${i}`); show(); };
      el.querySelector('#next').onclick = () => { FX.tap(); i++; history.replaceState(null, '', `#/lesson/${c.id}/${i}`); show(); };
    };
    show();
    // Wischgesten
    let sx = null, sy = null;
    const ts = (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; };
    const te = (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      sx = null;
      if (Math.abs(dx) > 80 && Math.abs(dx) > Math.abs(dy) * 2 && !e.target.closest('figure, .eq, .tbl')) {
        const b = el.querySelector(dx < 0 ? '#next' : '#prev');
        if (b && !b.disabled) b.click();
      }
    };
    el.addEventListener('touchstart', ts, { passive: true });
    el.addEventListener('touchend', te, { passive: true });
  });

  /* ---------- Üben ---------- */
  route('practice', (el) => {
    const due = dueCards().length;
    const mist = Object.keys(Store.data.mistakes).length;
    const n = Store.data.nomen;
    el.innerHTML = `<div class="hello"><div><p>Trainieren & festigen</p><h1>Üben</h1></div></div>
      <div class="hero" style="background:linear-gradient(135deg,#f472b6,#8b5cf6)"><div class="glyph-bg">IUPAC</div>
        <h3>Nomenklatur-Trainer</h3><p>Zufällige Alkane benennen – mit Lösungsweg wie im Arbeitsblatt (Hauptkette gelb, Reste markiert).</p>
        <div class="row"><button class="btn white" data-go="nomen">Trainieren</button><button class="btn white" data-go="build">Baukasten</button></div>
        <p style="margin:12px 0 0;font-size:14px">${n.correct} richtig · beste Serie ${n.bestStreak}</p></div>
      <div class="section-title">Wiederholen</div>
      <div class="act-list">
        <button class="act" data-go="cards/due"><span class="ic">${icon('cards')}</span><span><b>Fällige Karteikarten</b><small>${due} Karten nach dem Leitner-System</small></span><span class="go">${icon('next')}</span></button>
        <button class="act" data-go="mistakes"><span class="ic">${icon('warn')}</span><span><b>Fehlerheft</b><small>${mist} Fragen, die du noch übst</small></span><span class="go">${icon('next')}</span></button>
        <button class="act" data-go="sheet"><span class="ic">${icon('doc')}</span><span><b>Arbeitsblatt-Modus</b><small>Die Aufgaben aus deinem PDF</small></span><span class="go">${icon('next')}</span></button>
      </div>
      <div class="section-title">Prüfungsvorbereitung</div>
      <div class="act-list">
        <button class="act" data-go="exam"><span class="ic">${icon('trophy')}</span><span><b>Probeklausur</b><small>20 gemischte Fragen aus allen Kapiteln</small></span><span class="go">${icon('next')}</span></button>
        <button class="act" id="pickquiz"><span class="ic">${icon('quiz')}</span><span><b>Themen-Quiz</b><small>Kapitel auswählen</small></span><span class="go">${icon('next')}</span></button>
      </div>`;
    el.querySelector('#pickquiz').onclick = () => pickChapters('Quiz zu welchem Thema?', (ids) => go('quiz/' + (ids ? ids[0] : 'all')));
  });

  /* ---------- Spiele ---------- */
  route('games', (el) => {
    const g = (id) => Store.game(id);
    el.innerHTML = `<div class="hello"><div><p>Spielerisch wiederholen</p><h1>Lernspiele</h1></div></div>
      <div class="grid2">
        <button class="tile" data-game="blitz"><span class="ic" style="background:linear-gradient(135deg,#fb923c,#ef4444)">${icon('bolt')}</span><span><b>Blitzrunde</b><small>Rekord ${g('blitz').best}</small></span></button>
        <button class="tile" data-game="memory"><span class="ic" style="background:linear-gradient(135deg,#22d3ee,#6366f1)">${icon('grid')}</span><span><b>Formel-Memory</b><small>${g('memory').played}× gespielt</small></span></button>
        <button class="tile" data-game="sort"><span class="ic" style="background:linear-gradient(135deg,#34d399,#059669)">${icon('sort')}</span><span><b>Sortieren</b><small>Begriffe zuordnen</small></span></button>
        <button class="tile" data-game="order"><span class="ic" style="background:linear-gradient(135deg,#c084fc,#7c3aed)">${icon('list')}</span><span><b>Reihenfolge</b><small>Mechanismen ordnen</small></span></button>
        <button class="tile" data-game="tf"><span class="ic" style="background:linear-gradient(135deg,#fbbf24,#f97316)">${icon('tf')}</span><span><b>Wahr oder falsch</b><small>Schnell entscheiden</small></span></button>
        <button class="tile" data-go="nomen"><span class="ic" style="background:linear-gradient(135deg,#f472b6,#a855f7)">${icon('hex')}</span><span><b>Namens-Jagd</b><small>Alkane benennen</small></span></button>
        <button class="tile" data-go="build"><span class="ic" style="background:linear-gradient(135deg,#2dd4bf,#0d9488)">${icon('build')}</span><span><b>Molekül-Baukasten</b><small>Struktur zum Namen</small></span></button>
        <button class="tile" data-go="exam"><span class="ic" style="background:linear-gradient(135deg,#818cf8,#ec4899)">${icon('trophy')}</span><span><b>Probeklausur</b><small>20 Fragen</small></span></button>
      </div>`;
    el.querySelectorAll('[data-game]').forEach((b) => b.addEventListener('click', () => {
      FX.tap();
      const gm = b.dataset.game;
      const filter = gm === 'sort' ? (c) => c.sort : gm === 'order' ? (c) => c.order : null;
      const titles = { blitz: 'Blitzrunde – welches Thema?', memory: 'Memory – welches Thema?', sort: 'Sortieren – welches Thema?', order: 'Reihenfolge – welches Thema?', tf: 'Wahr oder falsch – welches Thema?' };
      pickChapters(titles[gm], (ids) => go(gm + '/' + (ids ? ids[0] : 'all')), filter);
    }));
  });

  /* ---------- Profil ---------- */
  route('profile', (el) => {
    const d = Store.data;
    const lv = levelOf(d.xp);
    const acc = d.stats.answered ? Math.round(d.stats.correct / d.stats.answered * 100) : 0;
    const days = [];
    const max = Math.max(d.dailyGoal, ...Object.values(d.stats.days || {}));
    for (let k = 6; k >= 0; k--) {
      const dt = new Date(); dt.setDate(dt.getDate() - k);
      const key = todayKey(dt);
      days.push({ l: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][dt.getDay()], v: d.stats.days[key] || 0 });
    }
    const s = d.settings;
    el.innerHTML = `<div class="hello"><div><p>Dein Fortschritt</p><h1>Profil</h1></div></div>
      <div class="card level-card"><div class="avatar">${lv.lvl}</div><div style="flex:1"><b style="font-size:19px">${lv.title}</b><div class="muted small">${d.xp} XP · noch ${lv.toNext} XP bis Level ${lv.lvl + 1}</div><div class="bar"><i style="width:${lv.pct * 100}%"></i></div></div></div>
      <div class="stats3"><div class="stat"><b>${liveStreak()}</b><small>Tage Serie</small></div><div class="stat"><b>${acc}%</b><small>Trefferquote</small></div><div class="stat"><b>${d.stats.answered}</b><small>Antworten</small></div></div>
      <div class="card"><b>Diese Woche</b><div class="week">${days.map((x) => `<div class="d"><i><u style="height:${Math.round(x.v / max * 100)}%"></u></i>${x.l}</div>`).join('')}</div></div>
      <div class="section-title">Abzeichen · ${Object.keys(d.badges).length}/${BADGES.length}</div>
      <div class="badges">${BADGES.map((b) => `<div class="badge ${d.badges[b.id] ? '' : 'locked'}"><div class="em" style="font-size:${b.g.length > 3 ? 11 : b.g.length > 2 ? 14 : 18}px">${b.g}</div><b>${b.t}</b></div>`).join('')}</div>
      <div class="section-title">Einstellungen</div>
      <div class="card">
        <div class="set-row"><span>Design</span><div class="seg" id="theme" style="width:200px"><button data-v="auto">Auto</button><button data-v="dark">Dunkel</button><button data-v="light">Hell</button></div></div>
        <div class="set-row"><span>Tagesziel</span><div class="seg" id="goal" style="width:200px"><button data-v="30">30</button><button data-v="60">60</button><button data-v="120">120</button></div></div>
        <div class="set-row"><span>Formeln im Trainer</span><div class="seg" id="formula" style="width:200px"><button data-v="skeletal">Skelett</button><button data-v="condensed">Halbstr.</button></div></div>
        <div class="set-row"><span>Töne</span><button class="switch ${s.sound ? 'on' : ''}" id="sound" aria-label="Töne"></button></div>
        <div class="set-row"><span>Vibration</span><button class="switch ${s.haptics ? 'on' : ''}" id="haptics" aria-label="Vibration"></button></div>
      </div>
      <div class="section-title">Sicherung</div>
      <div class="row"><button class="btn" id="exp">${icon('doc')} Sichern</button><button class="btn" id="imp">${icon('refresh')} Wiederherstellen</button></div>
      <button class="btn block mt" id="reset" style="color:var(--bad)">Fortschritt zurücksetzen</button>
      <p class="center muted small mt">Organik-Lern-App · Version ${global.APP_VERSION || '1.0'}<br>Funktioniert komplett offline.</p>`;
    const seg = (id, key, conv) => {
      const box = el.querySelector('#' + id);
      const cur = String(key === 'goal' ? d.dailyGoal : s[key]);
      box.querySelectorAll('button').forEach((b) => {
        b.classList.toggle('on', b.dataset.v === cur);
        b.onclick = () => {
          FX.tap();
          if (key === 'goal') d.dailyGoal = +b.dataset.v; else s[key] = conv ? conv(b.dataset.v) : b.dataset.v;
          Store.save(); if (key === 'theme') applyTheme();
          box.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
        };
      });
    };
    seg('theme', 'theme'); seg('goal', 'goal'); seg('formula', 'formula');
    ['sound', 'haptics'].forEach((k) => {
      const b = el.querySelector('#' + k);
      b.onclick = () => { s[k] = !s[k]; b.classList.toggle('on', s[k]); Store.save(); FX.tap(); };
    });
    el.querySelector('#exp').onclick = () => {
      const code = 'ORGANIK1:' + btoa(unescape(encodeURIComponent(JSON.stringify(Store.data))));
      openSheet(`<h3>Fortschritt sichern</h3><p class="muted small">Kopiere diesen Code und speichere ihn (z. B. in einer Notiz). Damit kannst du deinen Fortschritt nach einer Neuinstallation oder auf einem anderen Gerät wiederherstellen.</p>
        <textarea class="name-input" id="code" rows="5" readonly style="font-size:12px;font-weight:600;resize:none">${code}</textarea>
        <button class="btn primary block mt" id="copy">Code kopieren</button>`, (sh) => {
        const ta = sh.querySelector('#code');
        sh.querySelector('#copy').onclick = () => {
          ta.focus(); ta.select();
          let ok = false;
          try { ok = document.execCommand('copy'); } catch (e) { /* */ }
          if (!ok && navigator.clipboard) navigator.clipboard.writeText(code).then(() => toast('Kopiert ✓')).catch(() => toast('Bitte Code markieren und kopieren'));
          else toast(ok ? 'Kopiert ✓' : 'Bitte Code markieren und kopieren');
        };
      });
    };
    el.querySelector('#imp').onclick = () => {
      openSheet(`<h3>Fortschritt wiederherstellen</h3><p class="muted small">Füge deinen Sicherungscode ein. Der aktuelle Fortschritt wird dabei ersetzt.</p>
        <textarea class="name-input" id="code" rows="5" style="font-size:12px;font-weight:600;resize:none" placeholder="ORGANIK1:…"></textarea>
        <button class="btn primary block mt" id="load">Wiederherstellen</button>`, (sh) => {
        sh.querySelector('#load').onclick = () => {
          const v = sh.querySelector('#code').value.trim();
          try {
            if (!v.startsWith('ORGANIK1:')) throw new Error('format');
            const data = JSON.parse(decodeURIComponent(escape(atob(v.slice(9)))));
            if (typeof data.xp !== 'number' || !data.settings) throw new Error('inhalt');
            localStorage.setItem('organik-app-v1', JSON.stringify(data));
            Store.load(); applyTheme(); closeSheet(true); render();
            toast('Fortschritt wiederhergestellt ✓', 'badge-toast'); FX.win();
          } catch (e) { toast('Ungültiger Code'); FX.bad(); }
        };
      });
    };
    el.querySelector('#reset').onclick = () => {
      openSheet(`<h3>Wirklich alles zurücksetzen?</h3><p class="muted">XP, Serie, Abzeichen, Karteikarten und Fehlerheft werden gelöscht.</p><div class="row"><button class="btn" id="no">Abbrechen</button><button class="btn bad" id="yes">Zurücksetzen</button></div>`, (sh) => {
        sh.querySelector('#no').onclick = () => closeSheet();
        sh.querySelector('#yes').onclick = () => { Store.reset(); applyTheme(); closeSheet(true); render(); toast('Fortschritt zurückgesetzt'); };
      });
    };
  });

  /* ---------- Start ---------- */
  function start() {
    Store.load();
    applyTheme();
    nav.innerHTML = `<div class="inner">
      <button data-tab="home" data-go="home">${icon('home')}Start</button>
      <button data-tab="learn" data-go="learn">${icon('book')}Lernen</button>
      <button data-tab="practice" data-go="practice">${icon('flask')}Üben</button>
      <button data-tab="games" data-go="games">${icon('game')}Spiele</button>
      <button data-tab="profile" data-go="profile">${icon('user')}Profil</button></div>`;
    stack.push(location.hash || '#/home');
    render();
    if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
      navigator.serviceWorker.register('sw.js').catch(() => { /* offline-Cache optional */ });
    }
  }

  global.App = {
    route, go, back, render, icon, topbar, addXP, recordAnswer, noteMistake, questionsOf, allQuestions, questionById,
    dueCards, newCards, gradeCard, cardState, chapterById, CH, gradOf, openSheet, closeSheet, pickChapters, Store, checkBadges, start, onSystemTheme
  };
})(window);
