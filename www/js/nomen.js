/* Nomenklatur-Trainer, Molekül-Baukasten und Arbeitsblatt-Modus */
(function (global) {
  'use strict';
  const { Store, h, esc, FX, toast, confetti, shuffle } = U;
  const A = App;
  const icon = A.icon;
  const AK = Alkane;

  /* Aufgaben aus dem Arbeitsblatt (PDF) */
  const SHEET_NAME = ['Pentan', '2-Methylpentan', '2,3-Dimethylpentan', '2-Methylhexan', '2,5-Dimethylhexan', '2,3-Dimethylheptan',
    '2,3,4-Trimethylheptan', '2,3,6-Trimethyloctan', '2,4,6-Trimethyloctan', '4-Ethyl-2,8-dimethylnonan', '4-Ethyl-2,5,8-trimethylnonan',
    '4-Ethyl-2,2,5,8-tetramethylnonan'];
  const SHEET_DRAW = ['2,4-Dimethylpentan', '2,3,4-Trimethylhexan', '3,5,7-Trimethylnonan', '5-Ethyl-3,4-dimethylnonan',
    '3-Ethyl-2,4,6,6-tetramethyloctan', '4-Ethyl-2,4,5,6-tetramethyloctan'];

  const LEVEL_NAMES = { 1: 'Leicht', 2: 'Mittel', 3: 'Schwer' };

  function formulaTag(spec) {
    const f = AK.formula(spec);
    return U.F(`C${f.c}H${f.h}`);
  }

  /** Erklärt den Lösungsweg */
  function explain(res) {
    const steps = [];
    const stem = AK.ROOTS[res.len] + 'an';
    steps.push(`Längste Kette: <b>${res.len} C-Atome</b> → ${stem}` + (res.tricky ? ' <span class="mark yellow">Achtung: Sie verläuft nicht geradlinig!</span>' : ''));
    if (res.subs.length) {
      const groups = {};
      res.subs.forEach((s) => { (groups[s.name] = groups[s.name] || []).push(s.loc); });
      const parts = Object.keys(groups).sort().map((n) => `${n[0].toUpperCase() + n.slice(1)} an C${groups[n].sort((a, b) => a - b).join(', C')}`);
      steps.push('Seitenketten: ' + parts.join('; '));
      const fw = res.subs.map((s) => s.loc).sort((a, b) => a - b);
      const bw = res.subs.map((s) => res.len + 1 - s.loc).sort((a, b) => a - b);
      if (fw.join() !== bw.join()) steps.push(`Nummerierung: <b>${fw.join(',')}</b> statt ${bw.join(',')} – die kleineren Nummern gewinnen.`);
      else steps.push(`Nummerierung: von beiden Seiten ${fw.join(',')} → die alphabetisch erste Gruppe bekommt die kleinere Nummer.`);
      if (Object.keys(groups).length > 1) steps.push('Alphabetisch ordnen: ' + Object.keys(groups).sort().map((n) => n[0].toUpperCase() + n.slice(1)).join(' vor '));
    }
    steps.push(`Name: <b>${res.name}</b>`);
    return `<div class="explain"><ol>${steps.map((s) => `<li>${s}</li>`).join('')}</ol></div>`;
  }

  /* ---------- Trainer ---------- */
  A.route('nomen', (el, [arg]) => {
    const s = Store.data.settings;
    let level = +(s.nomenLevel || 1);
    let mode = s.nomenMode || 'mc';
    let fixed = null;
    if (arg === 'sheet') fixed = SHEET_NAME.slice();
    runTrainer(el, { level, mode, fixed });
  });

  function runTrainer(el, cfg) {
    const s = Store.data.settings;
    const N = cfg.fixed ? cfg.fixed.length : 10;
    let i = 0, right = 0, streak = 0, xp = 0;
    const recent = [];
    let res = null, answered = false, hinted = false;
    const title = cfg.fixed ? 'Arbeitsblatt: Benennen' : 'Nomenklatur-Trainer';

    const newQuestion = () => {
      if (cfg.fixed) {
        const spec = AK.parseName(cfg.fixed[i]);
        res = AK.nameSpec(spec); res.spec = spec; res.tricky = false;
      } else {
        res = AK.generate(cfg.level, recent);
        recent.push(res.name); if (recent.length > 15) recent.shift();
      }
      answered = false; hinted = false;
      draw();
    };

    const molSvg = (sol) => AK.render(res.spec, { mode: s.formula, solution: sol ? res : null, numbers: sol === 'full' });

    const draw = () => {
      const settings = cfg.fixed ? '' : `
        <div class="row" style="margin-bottom:10px">
          <div class="seg" id="lvl">${[1, 2, 3].map((l) => `<button data-v="${l}" class="${l === cfg.level ? 'on' : ''}">${LEVEL_NAMES[l]}</button>`).join('')}</div>
        </div>`;
      el.innerHTML = `${A.topbar(title, { close: true, right: `<button class="icon-btn" id="fmt" aria-label="Formelart wechseln">${icon('eye')}</button>` })}
        ${settings}
        <div class="q-head"><div class="bar"><i style="width:${i / N * 100}%"></i></div><span class="q-count">${i + 1}/${N}</span></div>
        <div class="mol-stage" id="stage"><span class="formula-tag">${formulaTag(res.spec)}</span>${molSvg(false)}</div>
        <div class="row" style="margin:10px 0 4px;align-items:center"><span class="muted small" style="font-weight:800">${streak >= 2 ? '🔥 Serie: ' + streak : 'Wie heißt dieses Alkan?'}</span>
          <div class="seg" id="mode" style="flex:0 0 auto"><button data-v="mc" class="${cfg.mode === 'mc' ? 'on' : ''}">Auswahl</button><button data-v="type" class="${cfg.mode === 'type' ? 'on' : ''}">Tippen</button></div></div>
        <div id="answer" class="mt"></div>`;
      el.querySelector('#fmt').onclick = () => {
        s.formula = s.formula === 'condensed' ? 'skeletal' : 'condensed'; Store.save(); FX.tap();
        el.querySelector('#stage').innerHTML = `<span class="formula-tag">${formulaTag(res.spec)}</span>` + molSvg(answered ? 'full' : hinted);
        toast(s.formula === 'condensed' ? 'Halbstrukturformel' : 'Skelettformel');
      };
      const lvl = el.querySelector('#lvl');
      if (lvl) lvl.querySelectorAll('button').forEach((b) => b.onclick = () => {
        if (+b.dataset.v === cfg.level) return;
        cfg.level = +b.dataset.v; s.nomenLevel = cfg.level; Store.save(); FX.tap();
        i = 0; right = 0; streak = 0; newQuestion();
      });
      el.querySelector('#mode').querySelectorAll('button').forEach((b) => b.onclick = () => {
        if (b.dataset.v === cfg.mode || answered) return;
        cfg.mode = b.dataset.v; s.nomenMode = cfg.mode; Store.save(); FX.tap(); draw();
      });
      if (cfg.mode === 'mc') drawMC(); else drawType();
    };

    const drawMC = () => {
      const opts = shuffle([res.name].concat(AK.distractors(res, 3)));
      const box = el.querySelector('#answer');
      box.innerHTML = `<div class="opts">${opts.map((o, k) => `<button class="opt" data-k="${k}"><span class="k">${'ABCD'[k]}</span><span>${o}</span></button>`).join('')}</div>`;
      box.querySelectorAll('.opt').forEach((b) => b.onclick = () => {
        if (answered) return;
        const ok = opts[+b.dataset.k] === res.name;
        box.querySelector('.opts').classList.add('locked');
        box.querySelectorAll('.opt').forEach((x, j) => { if (opts[j] === res.name) x.classList.add('right'); else if (x === b) x.classList.add('wrong'); else x.classList.add('dim'); });
        finish(ok ? 'exact' : 'wrong');
      });
    };

    const KEYS = ['2', '3', '4', '5', '6', ',', '-', 'Methyl', 'Ethyl', 'Propyl', 'di', 'tri', 'tetra', 'pentan', 'hexan', 'heptan', 'octan', 'nonan', 'decan'];
    const drawType = () => {
      const box = el.querySelector('#answer');
      box.innerHTML = `<input class="name-input" id="inp" placeholder="z. B. 2,3-Dimethylpentan" autocomplete="off" autocapitalize="off" spellcheck="false">
        <div class="keys">${KEYS.map((k) => `<button data-key="${k}">${k}</button>`).join('')}<button data-key="⌫" class="wide">⌫</button></div>
        <div class="row"><button class="btn" id="hint">${icon('lightbulb')} Tipp</button><button class="btn primary" id="check">Prüfen</button></div>`;
      const inp = box.querySelector('#inp');
      box.querySelectorAll('[data-key]').forEach((b) => b.onclick = () => {
        FX.tap();
        const k = b.dataset.key;
        if (k === '⌫') inp.value = inp.value.slice(0, -1);
        else {
          // Groß-/Kleinschreibung ist egal; Namensteile nach dem ersten klein
          const add = inp.value.length ? k.toLowerCase() : k;
          inp.value += add;
        }
      });
      box.querySelector('#hint').onclick = () => {
        if (answered) return;
        hinted = true; FX.tap();
        el.querySelector('#stage').innerHTML = `<span class="formula-tag">${formulaTag(res.spec)}</span>` + molSvg(true);
        toast('Gelb = Hauptkette, farbig = Seitenketten');
      };
      box.querySelector('#check').onclick = () => {
        if (answered) return;
        const v = inp.value.trim();
        if (!v) { inp.classList.add('shake'); setTimeout(() => inp.classList.remove('shake'), 400); return; }
        finish(AK.checkAnswer(v, res.name), v);
      };
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') box.querySelector('#check').click(); });
    };

    const finish = (verdict, typed) => {
      answered = true;
      const ok = verdict === 'exact';
      A.recordAnswer(ok);
      const n = Store.data.nomen;
      n.solved++;
      if (ok) {
        right++; streak++; n.correct++;
        n.bestStreak = Math.max(n.bestStreak, streak);
        const gain = (cfg.mode === 'type' ? 18 : 10) + (cfg.level - 1) * 4 - (hinted ? 6 : 0);
        xp += Math.max(4, gain);
        FX.good();
      } else { streak = 0; FX.bad(); }
      Store.save();
      el.querySelector('#stage').innerHTML = `<span class="formula-tag">${formulaTag(res.spec)}</span>` + molSvg('full');
      const title = ok ? 'Richtig benannt!' : verdict === 'structure' ? 'Fast – Struktur stimmt, Name nicht regelkonform' : 'Leider falsch';
      const extra = typed && !ok ? `<p style="margin:0 0 6px">Deine Eingabe: <b>${esc(typed)}</b></p>` : '';
      const fb = global.Games.showFeedback(ok ? 'good' : verdict === 'structure' ? 'meh' : 'bad', title, '', i === N - 1 ? 'Ergebnis' : 'Nächstes Molekül', () => {
        i++;
        if (i >= N) return done();
        newQuestion();
      });
      fb.querySelector('h4').insertAdjacentHTML('afterend', extra + explain(res));
    };

    const done = () => {
      if (cfg.fixed) {
        const g = Store.game('sheet');
        g.best = Math.max(g.best, right); g.played++; Store.save();
      }
      global.Games.resultScreen(el, { title, right, total: N, xp: xp + (right === N ? 25 : 0) });
    };

    newQuestion();
  }

  /* ---------- Molekül-Baukasten ---------- */
  A.route('build', (el, [arg]) => {
    const fixed = arg === 'sheet' ? SHEET_DRAW.slice() : null;
    runBuilder(el, { fixed, level: +(Store.data.settings.buildLevel || 1) });
  });

  function runBuilder(el, cfg) {
    const s = Store.data.settings;
    const N = cfg.fixed ? cfg.fixed.length : 8;
    let i = 0, right = 0, xp = 0, tries = 0;
    let target = null, spec = null, sel = 2, solved = false;
    const recent = [];
    const title = cfg.fixed ? 'Arbeitsblatt: Zeichnen' : 'Molekül-Baukasten';

    const newTask = () => {
      if (cfg.fixed) target = cfg.fixed[i];
      else {
        const r = AK.generate(cfg.level, recent);
        target = r.name; recent.push(target);
      }
      spec = { n: 5, subs: [] };
      sel = 2; solved = false; tries = 0;
      draw();
    };

    const draw = () => {
      const cur = AK.nameSpec(spec).name;
      const atPos = spec.subs.filter((x) => x.pos === sel);
      el.innerHTML = `${A.topbar(title, { close: true, right: `<button class="icon-btn" id="fmt" aria-label="Formelart wechseln">${icon('eye')}</button>` })}
        ${cfg.fixed ? '' : `<div class="seg" id="blvl" style="margin-bottom:10px">${[1, 2, 3].map((l) => `<button data-v="${l}" class="${l === cfg.level ? 'on' : ''}">${LEVEL_NAMES[l]}</button>`).join('')}</div>`}
        <div class="q-head"><div class="bar"><i style="width:${i / N * 100}%"></i></div><span class="q-count">${i + 1}/${N}</span></div>
        <p class="center muted small" style="margin:0;font-weight:800">Baue dieses Molekül:</p>
        <div class="target-name">${target}</div>
        <div class="mol-stage" id="stage"><span class="formula-tag">${formulaTag(spec)}</span>${AK.render(spec, { mode: s.formula, clickable: !solved, solution: solved ? AK.nameSpec(spec) : null, numbers: true })}</div>
        <div class="builder-panel">
          <div class="row" style="align-items:center;margin-bottom:10px"><span style="font-weight:800">Hauptkette</span>
            <div class="stepper" style="justify-content:flex-end"><button class="icon-btn" id="minus" aria-label="kürzer">−</button><b style="white-space:nowrap">${spec.n} C</b><button class="icon-btn" id="plus" aria-label="länger">+</button></div></div>
          <p class="muted small" style="margin:0 0 6px;font-weight:700">Position wählen (oder auf ein C-Atom tippen):</p>
          <div class="pos-chips">${Array.from({ length: Math.max(0, spec.n - 2) }, (_, k) => k + 2).map((p) => `<button data-p="${p}" class="${p === sel ? 'on' : ''} ${spec.subs.some((x) => x.pos === p) ? 'has' : ''}">C${p}</button>`).join('') || '<span class="muted small">Kette zu kurz für Seitenketten</span>'}</div>
          <div class="row"><button class="btn" data-add="1">+ Methyl</button><button class="btn" data-add="2">+ Ethyl</button><button class="btn" data-add="3">+ Propyl</button></div>
          <div class="row mt"><button class="btn" id="clr" ${atPos.length ? '' : 'disabled'}>Reste an C${sel} entfernen</button></div>
          <p class="center muted small mt">Dein Molekül heißt gerade: <b>${cur}</b></p>
          <button class="btn primary block mt" id="check">Prüfen</button>
        </div>`;
      el.querySelector('#fmt').onclick = () => { s.formula = s.formula === 'condensed' ? 'skeletal' : 'condensed'; Store.save(); FX.tap(); draw(); };
      const bl = el.querySelector('#blvl');
      if (bl) bl.querySelectorAll('button').forEach((b) => b.onclick = () => {
        if (+b.dataset.v === cfg.level) return;
        cfg.level = +b.dataset.v; s.buildLevel = cfg.level; Store.save(); FX.tap();
        i = 0; right = 0; xp = 0; newTask();
      });
      el.querySelector('#minus').onclick = () => { if (spec.n > 3) { spec.n--; spec.subs = spec.subs.filter((x) => x.pos < spec.n); sel = Math.min(sel, Math.max(2, spec.n - 1)); FX.tap(); draw(); } };
      el.querySelector('#plus').onclick = () => { if (spec.n < 12) { spec.n++; FX.tap(); draw(); } };
      el.querySelectorAll('[data-p]').forEach((b) => b.onclick = () => { sel = +b.dataset.p; FX.tap(); draw(); });
      el.querySelectorAll('svg .tap').forEach((t) => t.addEventListener('click', () => { sel = +t.getAttribute('data-pos'); FX.tap(); draw(); }));
      const tapSel = el.querySelector(`svg .tap[data-pos="${sel}"]`);
      if (tapSel) tapSel.classList.add('sel');
      el.querySelectorAll('[data-add]').forEach((b) => b.onclick = () => {
        if (sel < 2 || sel > spec.n - 1) return;
        if (spec.subs.filter((x) => x.pos === sel).length >= 2) { toast('Ein C-Atom der Kette kann höchstens 2 Seitenketten tragen.'); FX.bad(); return; }
        spec.subs.push({ pos: sel, len: +b.dataset.add }); FX.tap(); draw();
      });
      el.querySelector('#clr').onclick = () => { spec.subs = spec.subs.filter((x) => x.pos !== sel); FX.tap(); draw(); };
      el.querySelector('#check').onclick = check;
    };

    const check = () => {
      if (solved) return;
      tries++;
      const r = AK.nameSpec(spec);
      const ok = AK.normalize(r.name) === AK.normalize(target);
      A.recordAnswer(ok);
      if (ok) {
        solved = true; right += tries === 1 ? 1 : 0;
        const gain = tries === 1 ? 15 : 6;
        xp += gain;
        Store.data.nomen.built++; Store.save();
        FX.good(); draw();
        global.Games.showFeedback('good', tries === 1 ? 'Perfekt gebaut!' : 'Geschafft!', `Die Struktur heißt <b>${r.name}</b>.`, i === N - 1 ? 'Ergebnis' : 'Nächster Name', () => {
          i++; if (i >= N) return global.Games.resultScreen(el, { title, right, total: N, xp: xp + (right === N ? 20 : 0), sub: `${right} von ${N} beim ersten Versuch` });
          newTask();
        });
      } else {
        FX.bad();
        const tgt = AK.parseName(target);
        const fT = AK.formula(tgt), fC = AK.formula(spec);
        let hint = fT.c !== fC.c ? `Die Anzahl der C-Atome stimmt nicht (${fC.c} statt ${fT.c}).` : 'Die Summenformel stimmt schon – du hast ein Isomer gebaut! Prüfe Kettenlänge und Positionen.';
        global.Games.showFeedback('bad', 'Noch nicht richtig', `Deine Struktur heißt <b>${r.name}</b>. ${hint}`, 'Weiter bauen', () => { });
      }
    };

    newTask();
  }

  /* ---------- Arbeitsblatt ---------- */
  A.route('sheet', (el) => {
    const g = Store.game('sheet');
    el.innerHTML = `${A.topbar('Dein Arbeitsblatt')}
      <div class="chap-head" style="background:linear-gradient(135deg,#f472b6,#f59e0b)"><div class="big-glyph">📄</div><div class="kicker">Vertiefende Übung</div><h1>Isomerie und Nomenklatur von Alkanen</h1><p>Die Aufgaben aus deinem PDF – mit Lösungsweg und Markierungen wie auf dem Blatt.</p></div>
      <div class="section-title">Arbeitsauftrag 1 · Benennen</div>
      <button class="act" data-go="nomen/sheet"><span class="ic">${icon('hex')}</span><span><b>12 Strukturformeln benennen</b><small>Bestes Ergebnis: ${g.best}/12</small></span><span class="go">${icon('next')}</span></button>
      <div class="section-title">Arbeitsauftrag 2 · Zeichnen</div>
      <button class="act" data-go="build/sheet"><span class="ic">${icon('build')}</span><span><b>6 Strukturformeln bauen</b><small>Vom Namen zur Struktur</small></span><span class="go">${icon('next')}</span></button>
      <div class="section-title">Lösungen zum Nachschlagen</div>
      <div id="sol"></div>`;
    const sol = el.querySelector('#sol');
    SHEET_NAME.concat(SHEET_DRAW).forEach((name, k) => {
      const spec = AK.parseName(name);
      const res = AK.nameSpec(spec);
      const part = k < SHEET_NAME.length ? `1.${k + 1}` : `2.${k - SHEET_NAME.length + 1}`;
      const item = h(`<details class="card" style="margin-bottom:10px"><summary style="font-weight:900;cursor:pointer;list-style:none;display:flex;gap:10px;align-items:center"><span class="chip">${part}</span>${name}</summary><div class="mol-stage mt" style="min-height:120px"></div></details>`);
      item.addEventListener('toggle', () => {
        if (item.open) item.querySelector('.mol-stage').innerHTML = `<span class="formula-tag">${formulaTag(spec)}</span>` + AK.render(spec, { mode: 'condensed', solution: res, numbers: true });
      });
      sol.appendChild(item);
    });
  });

  global.Nomen = { SHEET_NAME, SHEET_DRAW, explain };
})(window);
