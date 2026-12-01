/* Lernmodi & Spiele: Quiz, Probeklausur, Fehlerheft, Karteikarten, Wahr/Falsch, Blitzrunde, Memory, Sortieren, Reihenfolge */
(function (global) {
  'use strict';
  const { Store, h, esc, FX, toast, confetti, shuffle, sample } = U;
  const A = App;
  const icon = A.icon;

  function chaptersFor(arg) {
    if (!arg || arg === 'all') return A.CH;
    const c = A.chapterById(arg);
    return c ? [c] : A.CH;
  }
  function titleFor(arg) {
    const c = arg && arg !== 'all' ? A.chapterById(arg) : null;
    return c ? c.short : 'Alle Kapitel';
  }

  /* ---------- Feedback-Leiste ---------- */
  function showFeedback(kind, title, text, btnLabel, onNext) {
    document.querySelectorAll('.feedback').forEach((x) => x.remove());
    const ic = kind === 'good' ? 'check' : kind === 'bad' ? 'x' : 'lightbulb';
    const fb = h(`<div class="feedback ${kind}"><div class="inner"><h4>${icon(ic)}${title}</h4>${text ? `<p>${text}</p>` : ''}<button class="btn ${kind === 'good' ? 'good' : kind === 'bad' ? 'bad' : 'primary'} block">${btnLabel || 'Weiter'}</button></div></div>`);
    document.body.appendChild(fb);
    requestAnimationFrame(() => requestAnimationFrame(() => fb.classList.add('show')));
    const btn = fb.querySelector('button');
    btn.onclick = () => { FX.tap(); fb.classList.remove('show'); setTimeout(() => fb.remove(), 300); onNext(); };
    return fb;
  }

  /* ---------- Ergebnis ---------- */
  function resultScreen(el, o) {
    const pct = o.total ? Math.round(o.right / o.total * 100) : 0;
    const stamp = pct >= 90 ? 'Ausgezeichnet' : pct >= 70 ? 'Bestanden' : pct >= 50 ? 'Ausbaufähig' : 'Wiederholen';
    const msg = pct >= 90 ? 'Das sitzt.' : pct >= 70 ? 'Gute Arbeit.' : pct >= 50 ? 'Auf dem richtigen Weg.' : 'Noch einmal in Ruhe ansehen.';
    el.innerHTML = `${A.topbar(o.title, { close: true })}
      <div class="result"><div class="medal">${o.big !== undefined ? o.big : `${o.right}<span style="color:var(--ink3)">/${o.total}</span>`}</div><br><div class="stamp ${pct >= 70 ? 'good' : ''}">${o.stampText || stamp}</div><h2>${msg}</h2><p>${o.sub || `${pct} % richtig beantwortet`}</p></div>
      <div class="stats3"><div class="stat"><b>${o.right}</b><small>richtig</small></div><div class="stat"><b>${o.total - o.right}</b><small>falsch</small></div><div class="stat"><b>+${o.xp}</b><small>XP</small></div></div>
      ${o.extra || ''}
      <div class="row mt"><button class="btn" data-back>Fertig</button><button class="btn primary" id="again">${icon('refresh')} Nochmal</button></div>`;
    el.querySelector('#again').onclick = () => { FX.tap(); A.render(); };
    if (pct >= 70) FX.win();
    A.addXP(o.xp);
  }

  /* ---------- Multiple-Choice-Quiz (allgemein) ---------- */
  function runQuiz(el, qs, o) {
    let i = 0, right = 0, xp = 0;
    const wrongList = [];
    qs = qs.map((q) => {
      const opts = q.o.map((t, k) => ({ t, ok: k === q.a }));
      return Object.assign({}, q, { opts: shuffle(opts) });
    });
    const show = () => {
      if (i >= qs.length) {
        if (o.onDone) o.onDone(right, qs.length);
        const extra = wrongList.length ? `<div class="section-title">Nochmal anschauen</div><div class="card"><ul class="summary-list">${wrongList.map((q) => `<li><span><b>${q.q}</b><br><span class="muted">→ ${q.o[q.a]}</span></span></li>`).join('')}</ul></div>` : '';
        return resultScreen(el, { title: o.title, right, total: qs.length, xp: xp + (right === qs.length ? 20 : 0), extra });
      }
      const q = qs[i];
      const ch = q.ch && o.showChapter ? A.chapterById(q.ch) : null;
      el.innerHTML = `${A.topbar(o.title, { close: true })}
        <div class="q-head"><div class="bar"><i style="width:${i / qs.length * 100}%"></i></div><span class="q-count">${i + 1}/${qs.length}</span></div>
        ${ch ? `<span class="chip small" style="margin-bottom:6px">${ch.short}</span>` : ''}
        <div class="q-text">${q.q}</div>
        <div class="opts">${q.opts.map((op, k) => `<button class="opt" data-k="${k}"><span class="k">${'ABCD'[k]}</span><span>${op.t}</span></button>`).join('')}</div>`;
      const opts = el.querySelector('.opts');
      opts.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
        if (opts.classList.contains('locked')) return;
        opts.classList.add('locked');
        const k = +b.dataset.k;
        const ok = q.opts[k].ok;
        A.recordAnswer(ok);
        if (q.id) A.noteMistake(q.id, ok);
        opts.querySelectorAll('.opt').forEach((x, j) => {
          if (q.opts[j].ok) x.classList.add('right');
          else if (j === k) x.classList.add('wrong');
          else x.classList.add('dim');
        });
        if (ok) { right++; xp += 10; FX.good(); } else { wrongList.push(q); FX.bad(); }
        showFeedback(ok ? 'good' : 'bad', ok ? pickPraise() : 'Nicht ganz', q.e || '', i === qs.length - 1 ? 'Ergebnis' : 'Weiter', () => { i++; show(); });
      }));
    };
    show();
  }
  const PRAISE = ['Richtig', 'Genau', 'Stimmt', 'Korrekt'];
  function pickPraise() { return PRAISE[Math.floor(Math.random() * PRAISE.length)]; }

  A.route('quiz', (el, [arg]) => {
    const chs = chaptersFor(arg);
    const all = arg === 'all' || !arg;
    const qs = all ? sample(A.allQuestions(), 15) : shuffle(A.questionsOf(chs[0]));
    runQuiz(el, qs, {
      title: all ? 'Gemischtes Quiz' : 'Quiz: ' + chs[0].short,
      showChapter: all,
      onDone: (r, t) => {
        if (all) return;
        const st = Store.chapter(chs[0].id);
        st.quizBest = Math.max(st.quizBest || 0, Math.round(r / t * 100));
        st.quizDone = (st.quizDone || 0) + 1;
        Store.save(); A.checkBadges();
      }
    });
  });

  A.route('exam', (el) => {
    // ausgewogen: aus jedem Kapitel mind. eine Frage
    let qs = [];
    A.CH.forEach((c) => { qs.push(sample(A.questionsOf(c), 1)[0]); });
    const rest = A.allQuestions().filter((q) => !qs.some((x) => x.id === q.id));
    qs = shuffle(qs.concat(sample(rest, 20 - qs.length)));
    runQuiz(el, qs, { title: 'Probeklausur', showChapter: true, onDone: (r, t) => {
      const g = Store.game('exam'); g.played++; g.best = Math.max(g.best, Math.round(r / t * 100)); Store.save();
    } });
  });

  A.route('mistakes', (el) => {
    const ids = Object.keys(Store.data.mistakes);
    const qs = ids.map(A.questionById).filter(Boolean);
    if (!qs.length) {
      el.innerHTML = `${A.topbar('Fehlerheft')}<div class="empty"><div class="big">0</div><b>Keine offenen Fehler</b><p>Falsch beantwortete Quizfragen landen automatisch hier – bis du sie richtig beantwortest.</p><button class="btn primary" data-go="exam">Probeklausur starten</button></div>`;
      return;
    }
    runQuiz(el, shuffle(qs).slice(0, 15), { title: 'Fehlerheft', showChapter: true });
  });

  /* ---------- Karteikarten ---------- */
  A.route('cards', (el, [arg]) => {
    let deck;
    let title;
    if (arg === 'due') {
      deck = A.dueCards();
      title = 'Fällige Karten';
      if (deck.length < 12) {
        // mit neuen Karten auffüllen (Kapitel in Reihenfolge des Lernpfads)
        const dueN = deck.length;
        for (const c of A.CH) { deck = deck.concat(A.newCards(c)); if (deck.length >= 12) break; }
        deck = deck.slice(0, Math.max(12, dueN));
        if (!dueN) title = 'Neue Karteikarten';
      }
    } else {
      const c = A.chapterById(arg);
      if (!c) return A.go('learn', true);
      deck = c.cards.map((card, i) => ({ id: c.id + ':' + i, ch: c, card }));
      title = 'Karten: ' + c.short;
    }
    deck = shuffle(deck);
    if (!deck.length) {
      el.innerHTML = `${A.topbar('Karteikarten')}<div class="empty"><div class="big">0</div><b>Für heute ist alles wiederholt</b><p>Komm morgen wieder – oder lerne die Karten eines Kapitels.</p><button class="btn primary" data-go="learn">Zu den Kapiteln</button></div>`;
      return;
    }
    let i = 0, known = 0, firstTry = 0;
    const again = [];
    const seen = new Set();
    const unique = deck.length;
    const show = () => {
      if (i >= deck.length) {
        if (again.length) { deck = deck.concat(again.splice(0)); }
        else {
          return resultScreen(el, { title, right: firstTry, total: unique, big: unique, stampText: 'Gelernt', sub: `${unique} Karten gelernt – ${firstTry} davon auf Anhieb`, xp: 5 });
        }
      }
      const it = deck[i];
      const st = A.cardState(it.id);
      el.innerHTML = `${A.topbar(title, { close: true })}
        <div class="q-head"><div class="bar"><i style="width:${i / deck.length * 100}%"></i></div><span class="q-count">${i + 1}/${deck.length}</span></div>
        <div class="flash-wrap"><div class="flash" id="fc">
          <div class="face front"><span class="tag">${it.ch.short}</span><b>${it.card.f}</b><span class="hint">Tippen zum Umdrehen</span></div>
          <div class="face back"><span class="tag">Antwort</span><div class="back-txt">${it.card.b}</div></div>
        </div></div>
        <div class="boxes">${[1, 2, 3, 4, 5].map((k) => `<i class="${st.box >= k ? 'on' : ''}"></i>`).join('')}</div>
        <p class="center muted small">Fach ${st.box} von 5 im Karteikasten</p>
        <div class="row mt" id="grade" style="visibility:hidden"><button class="btn bad" id="no">${icon('refresh')} Nochmal</button><button class="btn good" id="yes">${icon('check')} Gewusst</button></div>`;
      const fc = el.querySelector('#fc');
      const grade = el.querySelector('#grade');
      fc.onclick = () => { fc.classList.toggle('flipped'); FX.flip(); grade.style.visibility = 'visible'; };
      el.querySelector('#yes').onclick = (e) => {
        if (!seen.has(it.id)) firstTry++;
        seen.add(it.id);
        A.gradeCard(it.id, true); known++; FX.good(); A.addXP(3, e.target); i++; show();
      };
      el.querySelector('#no').onclick = () => { seen.add(it.id); A.gradeCard(it.id, false); again.push(it); FX.tap(); i++; show(); };
    };
    show();
  });

  /* ---------- Wahr oder falsch ---------- */
  function tfPool(arg) {
    let pool = [];
    chaptersFor(arg).forEach((c) => c.tf.forEach((t) => pool.push(Object.assign({ ch: c }, t))));
    return pool;
  }
  A.route('tf', (el, [arg]) => {
    const items = sample(tfPool(arg), 12);
    let i = 0, right = 0;
    const title = 'Wahr oder falsch · ' + titleFor(arg);
    const show = () => {
      if (i >= items.length) return resultScreen(el, { title, right, total: items.length, xp: right * 6 });
      const t = items[i];
      el.innerHTML = `${A.topbar(title, { close: true })}
        <div class="q-head"><div class="bar"><i style="width:${i / items.length * 100}%"></i></div><span class="q-count">${i + 1}/${items.length}</span></div>
        <div class="card tf-card" id="tc">${t.s}</div>
        <div class="row"><button class="btn bad" data-v="0">${icon('x')} Falsch</button><button class="btn good" data-v="1">${icon('check')} Wahr</button></div>
        <p class="center muted small mt">Tipp: Du kannst auch nach links (falsch) oder rechts (wahr) wischen.</p>`;
      const card = el.querySelector('#tc');
      let done = false;
      const answer = (v) => {
        if (done) return; done = true;
        const ok = v === t.t;
        A.recordAnswer(ok);
        card.classList.add(v ? 'out-r' : 'out-l');
        if (ok) { right++; FX.good(); } else FX.bad();
        setTimeout(() => showFeedback(ok ? 'good' : 'bad', ok ? pickPraise() : `Nicht ganz – die Aussage ist ${t.t ? 'wahr' : 'falsch'}.`, t.e, 'Weiter', () => { i++; show(); }), 180);
      };
      el.querySelectorAll('[data-v]').forEach((b) => b.onclick = () => answer(b.dataset.v === '1'));
      swipe(card, (dir) => answer(dir > 0));
    };
    show();
  });

  function swipe(node, cb) {
    let sx = null;
    node.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; node.style.transition = 'none'; }, { passive: true });
    node.addEventListener('touchmove', (e) => {
      if (sx === null) return;
      const dx = e.touches[0].clientX - sx;
      node.style.transform = `translateX(${dx}px) rotate(${dx / 25}deg)`;
    }, { passive: true });
    node.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      sx = null;
      node.style.transition = '';
      node.style.transform = '';
      if (Math.abs(dx) > 90) cb(dx > 0 ? 1 : -1);
    }, { passive: true });
  }

  /* ---------- Blitzrunde ---------- */
  A.route('blitz', (el, [arg]) => {
    const TIME = 60;
    const title = 'Blitzrunde · ' + titleFor(arg);
    const chs = chaptersFor(arg);
    let pool = [];
    chs.forEach((c) => {
      A.questionsOf(c).forEach((q) => pool.push({ type: 'mc', q }));
      c.tf.forEach((t) => pool.push({ type: 'tf', t }));
    });
    pool = shuffle(pool);
    let score = 0, combo = 0, right = 0, total = 0, left = TIME, idx = 0, timer = null, ended = false;
    const g = Store.game('blitz');
    el.innerHTML = `${A.topbar(title, { close: true })}
      <div class="empty"><div class="big">60 s</div><b>So viele Treffer wie möglich</b>
      <p>Jede richtige Antwort bringt Punkte, Serien geben Bonus. Falsche Antworten kosten 3 Sekunden.</p>
      <p class="muted">Dein Rekord: <b>${g.best}</b></p><button class="btn primary" id="go">Los geht's</button></div>`;
    el.querySelector('#go').onclick = () => { FX.tap(); begin(); };
    const begin = () => {
      timer = setInterval(() => {
        left -= 0.25;
        const bar = el.querySelector('.timer > i');
        if (bar) bar.style.width = Math.max(0, left / TIME * 100) + '%';
        const lt = el.querySelector('#left');
        if (lt) lt.textContent = Math.ceil(Math.max(0, left)) + ' s';
        if (left <= 0) finish();
      }, 250);
      next();
    };
    const finish = () => {
      if (ended) return; ended = true;
      clearInterval(timer);
      const rec = score > g.best;
      g.best = Math.max(g.best, score); g.played++; Store.save();
      resultScreen(el, { title, right, total, big: score, stampText: rec ? 'Neuer Rekord' : undefined, sub: rec ? `${right} von ${total} richtig` : `Rekord: ${g.best} Punkte`, xp: Math.round(score / 5) });
    };
    const next = () => {
      if (ended) return;
      if (idx >= pool.length) { pool = shuffle(pool); idx = 0; }
      const it = pool[idx++];
      const head = `${A.topbar(title, { close: true, right: `<span class="chip" id="left">${Math.ceil(left)} s</span>` })}
        <div class="timer"><i style="width:${left / TIME * 100}%"></i></div>
        <div class="row" style="margin:12px 0"><span class="big-score">Punkte: ${score}</span><span class="combo" style="text-align:right">${combo >= 2 ? 'Serie ×' + Math.min(combo, 5) : ''}</span></div>`;
      if (it.type === 'mc') {
        const q = it.q;
        const opts = shuffle(q.o.map((t, k) => ({ t, ok: k === q.a })));
        el.innerHTML = head + `<div class="q-text">${q.q}</div><div class="opts">${opts.map((op, k) => `<button class="opt" data-k="${k}"><span class="k">${'ABCD'[k]}</span><span>${op.t}</span></button>`).join('')}</div>`;
        el.querySelectorAll('.opt').forEach((b) => b.onclick = () => judge(opts[+b.dataset.k].ok, b, el.querySelectorAll('.opt')[opts.findIndex((x) => x.ok)]));
      } else {
        const t = it.t;
        el.innerHTML = head + `<div class="card tf-card" style="min-height:160px">${t.s}</div><div class="row"><button class="btn bad" data-v="0">${icon('x')} Falsch</button><button class="btn good" data-v="1">${icon('check')} Wahr</button></div>`;
        el.querySelectorAll('[data-v]').forEach((b) => b.onclick = () => judge((b.dataset.v === '1') === t.t, b));
      }
    };
    const judge = (ok, btn, rightBtn) => {
      if (ended) return;
      total++;
      A.recordAnswer(ok);
      el.querySelectorAll('.opt, [data-v]').forEach((x) => { x.style.pointerEvents = 'none'; });
      if (ok) {
        combo++; right++;
        score += 10 * Math.min(combo, 5);
        FX.good();
        btn.classList.add(btn.classList.contains('opt') ? 'right' : 'pop');
      } else {
        combo = 0; left -= 3; FX.bad();
        btn.classList.add(btn.classList.contains('opt') ? 'wrong' : 'shake');
        if (rightBtn) rightBtn.classList.add('right');
      }
      setTimeout(next, ok ? 380 : 900);
    };
    return () => clearInterval(timer);
  });

  /* ---------- Memory ---------- */
  A.route('memory', (el, [arg]) => {
    const chs = chaptersFor(arg);
    let pairs = [];
    chs.forEach((c) => c.pairs.forEach((p) => pairs.push(p)));
    pairs = sample(pairs, 6);
    const title = 'Memory · ' + titleFor(arg);
    const tiles = shuffle(pairs.flatMap((p, k) => [{ t: p[0], k }, { t: p[1], k }]));
    let open = [], found = 0, moves = 0, lock = false;
    const t0 = Date.now();
    el.innerHTML = `${A.topbar(title, { close: true, right: '<span class="chip" id="mv">0 Züge</span>' })}
      <p class="muted small" style="margin:0 0 12px">Finde die zusammengehörigen Paare: Begriff und Formel bzw. Erklärung.</p>
      <div class="mem-grid">${tiles.map((x, j) => `<div class="mem" data-j="${j}"><div class="face front">${icon('hex')}</div><div class="face back">${x.t}</div></div>`).join('')}</div>`;
    el.querySelectorAll('.mem').forEach((m) => m.addEventListener('click', () => {
      if (lock || m.classList.contains('open') || m.classList.contains('done')) return;
      m.classList.add('open'); FX.flip();
      open.push(m);
      if (open.length === 2) {
        moves++;
        el.querySelector('#mv').textContent = moves + ' Züge';
        const [a, b] = open;
        if (tiles[+a.dataset.j].k === tiles[+b.dataset.j].k) {
          open = [];
          setTimeout(() => { a.classList.add('done'); b.classList.add('done'); FX.good(); }, 300);
          found++;
          if (found === pairs.length) setTimeout(finish, 900);
        } else {
          lock = true;
          setTimeout(() => { a.classList.add('miss'); b.classList.add('miss'); }, 350);
          setTimeout(() => { a.classList.remove('open', 'miss'); b.classList.remove('open', 'miss'); open = []; lock = false; }, 1150);
        }
      }
    }));
    const finish = () => {
      const g = Store.game('memory');
      g.played++;
      const secs = Math.round((Date.now() - t0) / 1000);
      if (moves <= pairs.length) g.perfect = true;
      g.best = g.best ? Math.min(g.best, moves) : moves;
      Store.save();
      const stars = moves;
      resultScreen(el, { title, right: pairs.length, total: pairs.length, big: stars, stampText: moves <= 8 ? 'Ausgezeichnet' : moves <= 12 ? 'Gut gemacht' : 'Geschafft', sub: `Züge, ${secs} Sekunden`, xp: Math.max(10, 40 - moves * 2) });
    };
  });

  /* ---------- Sortieren ---------- */
  A.route('sort', (el, [arg]) => {
    let chs = chaptersFor(arg).filter((c) => c.sort);
    let items = [];
    let bins, title;
    if (chs.length === 1) {
      const s = chs[0].sort;
      bins = s.bins; title = s.title;
      items = shuffle(s.items);
    } else {
      // gemischt: zufälliges Kapitel mit Sortierspiel
      const c = sample(chs, 1)[0];
      bins = c.sort.bins; title = c.sort.title;
      items = shuffle(c.sort.items);
    }
    let i = 0, right = 0;
    const show = () => {
      if (i >= items.length) return resultScreen(el, { title: 'Sortieren', right, total: items.length, xp: right * 5 });
      const [txt, bin] = items[i];
      el.innerHTML = `${A.topbar('Sortieren', { close: true })}
        <div class="q-head"><div class="bar"><i style="width:${i / items.length * 100}%"></i></div><span class="q-count">${i + 1}/${items.length}</span></div>
        <p class="center muted" style="font-family:var(--mono);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;margin:0">${title}</p>
        <div class="card sort-item pop">${txt}</div>
        <div class="bins n${Math.min(bins.length, 3)}">${bins.map((b, k) => `<button class="bin" data-b="${k}">${b}</button>`).join('')}</div>`;
      let done = false;
      el.querySelectorAll('.bin').forEach((b) => b.onclick = () => {
        if (done) return; done = true;
        const ok = +b.dataset.b === bin;
        A.recordAnswer(ok);
        b.classList.add(ok ? 'right' : 'wrong');
        if (!ok) el.querySelector(`.bin[data-b="${bin}"]`).classList.add('right');
        if (ok) { right++; FX.good(); } else FX.bad();
        setTimeout(() => { i++; show(); }, ok ? 550 : 1300);
      });
    };
    show();
  });

  /* ---------- Reihenfolge ---------- */
  A.route('order', (el, [arg]) => {
    let tasks = [];
    chaptersFor(arg).forEach((c) => (c.order || []).forEach((o) => tasks.push(o)));
    tasks = shuffle(tasks).slice(0, 4);
    let ti = 0, mistakes = 0, totalSteps = 0;
    const showTask = () => {
      if (ti >= tasks.length) {
        return resultScreen(el, { title: 'Reihenfolge', right: Math.max(0, totalSteps - mistakes), total: totalSteps, sub: `${mistakes} Fehlversuche`, xp: Math.max(5, totalSteps * 3 - mistakes * 2) });
      }
      const task = tasks[ti];
      const pool = shuffle(task.steps.map((s, k) => ({ s, k })));
      let next = 0;
      totalSteps += task.steps.length;
      const draw = () => {
        el.innerHTML = `${A.topbar('Reihenfolge', { close: true, right: `<span class="chip">${ti + 1}/${tasks.length}</span>` })}
          <p style="font-family:var(--serif);font-weight:600;font-size:21px;margin:10px 0 12px">${task.t}</p>
          <p class="muted small" style="margin:-6px 0 12px">Tippe die Schritte in der richtigen Reihenfolge an.</p>
          <div class="order-done">${task.steps.slice(0, next).map((s, k) => `<div class="st"><span class="n">${k + 1}</span>${s}</div>`).join('')}${next < task.steps.length ? `<div class="slot-empty">Schritt ${next + 1} …</div>` : ''}</div>
          <div class="order-pool">${pool.filter((p) => p.k >= next).map((p) => `<button class="opt" data-k="${p.k}">${p.s}</button>`).join('')}</div>`;
        el.querySelectorAll('.order-pool .opt').forEach((b) => b.onclick = () => {
          const k = +b.dataset.k;
          if (k === next) {
            next++; FX.good();
            if (next >= task.steps.length) {
              draw();
              showFeedback('good', 'Richtig geordnet', '', 'Weiter', () => { ti++; showTask(); });
            } else draw();
          } else {
            mistakes++; FX.bad();
            b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong');
          }
        });
      };
      draw();
    };
    if (!tasks.length) { el.innerHTML = `${A.topbar('Reihenfolge')}<div class="empty">Für dieses Kapitel gibt es keine Reihenfolge-Aufgabe.</div>`; return; }
    showTask();
  });

  global.Games = { runQuiz, resultScreen, showFeedback };
})(window);
