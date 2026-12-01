/* Alkan-Engine: Graph, IUPAC-Benennung (deutsch), Generator, Parser, Zeichnung.
 * Ein Molekül wird über eine "Spec" beschrieben: { n: Länge der gezeichneten Kette,
 * subs: [{ pos: 1-basiert, len: Anzahl C-Atome des (unverzweigten) Restes }] }.
 * Die Benennung arbeitet aber auf dem Graphen und findet selbst die echte Hauptkette. */
(function (global) {
  'use strict';

  const ROOTS = ['', 'Meth', 'Eth', 'Prop', 'But', 'Pent', 'Hex', 'Hept', 'Oct', 'Non', 'Dec',
    'Undec', 'Dodec', 'Tridec', 'Tetradec', 'Pentadec', 'Hexadec', 'Heptadec', 'Octadec', 'Nonadec', 'Icos'];
  const MULT = ['', '', 'di', 'tri', 'tetra', 'penta', 'hexa', 'hepta', 'octa'];
  const MULT_COMPLEX = ['', '', 'bis', 'tris', 'tetrakis', 'pentakis', 'hexakis'];

  /* ---------- Graph ---------- */
  function buildGraph(spec) {
    const adj = [];
    const meta = []; // pro Atom: {chain:i} oder {sub:si, k}
    for (let i = 0; i < spec.n; i++) { adj.push([]); meta.push({ chain: i }); }
    for (let i = 0; i < spec.n - 1; i++) { adj[i].push(i + 1); adj[i + 1].push(i); }
    spec.subs.forEach((s, si) => {
      let prev = s.pos - 1;
      for (let k = 0; k < s.len; k++) {
        const id = adj.length;
        adj.push([]); meta.push({ sub: si, k });
        adj[prev].push(id); adj[id].push(prev);
        prev = id;
      }
    });
    return { adj, meta };
  }

  function validSpec(spec) {
    if (!spec || spec.n < 1 || spec.n > 20) return false;
    const count = new Array(spec.n).fill(0);
    for (const s of spec.subs) {
      if (s.pos < 1 || s.pos > spec.n || s.len < 1) return false;
      count[s.pos - 1]++;
    }
    for (let i = 0; i < spec.n; i++) {
      const chainDeg = spec.n === 1 ? 0 : (i === 0 || i === spec.n - 1 ? 1 : 2);
      if (chainDeg + count[i] > 4) return false;
    }
    return true;
  }

  // Alle Pfade von `start` zu Blättern innerhalb des Teilbaums (ohne `block`)
  function pathsFrom(adj, start, block) {
    const out = [];
    const stack = [[start, block, [start]]];
    while (stack.length) {
      const [node, parent, path] = stack.pop();
      const next = adj[node].filter((x) => x !== parent);
      if (!next.length) out.push(path);
      for (const nb of next) stack.push([nb, node, path.concat(nb)]);
    }
    return out;
  }

  function subtreeAtoms(adj, root, block) {
    const res = [];
    const stack = [[root, block]];
    while (stack.length) {
      const [n, p] = stack.pop();
      res.push(n);
      for (const nb of adj[n]) if (nb !== p) stack.push([nb, n]);
    }
    return res;
  }

  function cmpArr(a, b) {
    for (let i = 0; i < Math.min(a.length, b.length); i++) {
      if (a[i] !== b[i]) return a[i] - b[i];
    }
    return a.length - b.length;
  }

  // Alphabetische Reihenfolge der Substituenten (Vervielfachungssilben zählen bei
  // einfachen Resten nicht; bei komplexen Resten zählt der vollständige Name).
  function alphaKey(sub) {
    return sub.key;
  }

  function citationLocants(subs) {
    const sorted = subs.slice().sort((a, b) => (alphaKey(a) < alphaKey(b) ? -1 : alphaKey(a) > alphaKey(b) ? 1 : a.loc - b.loc));
    return sorted.map((s) => s.loc);
  }

  /** vergleicht zwei Ketten-Analysen; <0 heißt: a ist besser */
  function compareChains(a, b) {
    if (a.path.length !== b.path.length) return b.path.length - a.path.length;
    if (a.subs.length !== b.subs.length) return b.subs.length - a.subs.length;
    const la = a.subs.map((s) => s.loc).sort((x, y) => x - y);
    const lb = b.subs.map((s) => s.loc).sort((x, y) => x - y);
    const c = cmpArr(la, lb);
    if (c) return c;
    // weniger komplexe Reste bevorzugen
    const ca = a.subs.filter((s) => s.complex).length;
    const cb = b.subs.filter((s) => s.complex).length;
    if (ca !== cb) return ca - cb;
    return cmpArr(citationLocants(a.subs), citationLocants(b.subs));
  }

  function analyzeChain(adj, path) {
    const inPath = new Set(path);
    const subs = [];
    path.forEach((atom, i) => {
      for (const nb of adj[atom]) {
        if (inPath.has(nb)) continue;
        const sn = nameSubstituent(adj, nb, atom);
        subs.push(Object.assign({ loc: i + 1, atoms: subtreeAtoms(adj, nb, atom) }, sn));
      }
    });
    return { path, subs };
  }

  // Benennt einen Rest (Anknüpfungsatom = Position 1)
  function nameSubstituent(adj, root, from) {
    const cands = pathsFrom(adj, root, from);
    let maxLen = 0;
    cands.forEach((p) => { maxLen = Math.max(maxLen, p.length); });
    let best = null;
    for (const p of cands) {
      if (p.length !== maxLen) continue;
      const inPath = new Set(p);
      inPath.add(from);
      const subs = [];
      p.forEach((atom, i) => {
        for (const nb of adj[atom]) {
          if (inPath.has(nb)) continue;
          const sn = nameSubstituent(adj, nb, atom);
          subs.push(Object.assign({ loc: i + 1 }, sn));
        }
      });
      const cand = { path: p, subs };
      if (!best || compareSubChains(cand, best) < 0) best = cand;
    }
    const len = best.path.length;
    const stem = ROOTS[len].toLowerCase() + 'yl';
    if (!best.subs.length) {
      return { name: stem, key: stem, complex: false, len };
    }
    const inner = prefixString(best.subs, {}) + stem;
    return { name: '(' + inner + ')', key: inner.replace(/[^a-zäöüß]/gi, '').toLowerCase(), complex: true, len };
  }

  function compareSubChains(a, b) {
    if (a.subs.length !== b.subs.length) return b.subs.length - a.subs.length;
    const la = a.subs.map((s) => s.loc).sort((x, y) => x - y);
    const lb = b.subs.map((s) => s.loc).sort((x, y) => x - y);
    const c = cmpArr(la, lb);
    if (c) return c;
    return cmpArr(citationLocants(a.subs), citationLocants(b.subs));
  }

  /** Erzeugt die Vorsilben-Zeichenkette, z. B. "4-ethyl-2,8-dimethyl" */
  function prefixString(subs, opt) {
    opt = opt || {};
    const groups = new Map();
    subs.forEach((s) => {
      if (!groups.has(s.name)) groups.set(s.name, { name: s.name, key: s.key, complex: s.complex, locs: [] });
      groups.get(s.name).locs.push(s.loc);
    });
    let arr = Array.from(groups.values());
    arr.sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
    if (opt.reverseAlpha) arr.reverse();
    const parts = arr.map((g) => {
      g.locs.sort((a, b) => a - b);
      const k = g.locs.length;
      let mult = '';
      if (k > 1 && !opt.noMult) mult = g.complex ? MULT_COMPLEX[k] : MULT[k];
      return g.locs.join(',') + '-' + mult + g.name;
    });
    return parts.join('-');
  }

  function capitalize(name) {
    const lower = name.toLowerCase();
    const idx = lower.search(/[a-zäöü]/);
    if (idx < 0) return lower;
    return lower.slice(0, idx) + lower[idx].toUpperCase() + lower.slice(idx + 1);
  }

  function formatName(len, subs, opt) {
    if (!ROOTS[len]) return null;
    const stem = ROOTS[len].toLowerCase() + 'an';
    if (!subs.length) return capitalize(stem);
    return capitalize(prefixString(subs, opt) + stem);
  }

  /** Benennt einen Alkan-Graphen. Liefert {name, len, path, subs} */
  function nameGraph(adj) {
    const N = adj.length;
    if (!N) return null;
    if (N === 1) return { name: 'Methan', len: 1, path: [0], subs: [] };
    const leaves = [];
    for (let i = 0; i < N; i++) if (adj[i].length === 1) leaves.push(i);
    let best = null;
    for (const a of leaves) {
      for (const p of pathsFrom(adj, a, -1)) {
        if (best && p.length < best.path.length) continue;
        const cand = analyzeChain(adj, p);
        if (!best || compareChains(cand, best) < 0) best = cand;
      }
    }
    const name = formatName(best.path.length, best.subs);
    return { name, len: best.path.length, path: best.path, subs: best.subs };
  }

  function nameSpec(spec) {
    const g = buildGraph(spec);
    const r = nameGraph(g.adj);
    r.graph = g;
    return r;
  }

  /** Summenformel */
  function formula(spec) {
    const c = spec.n + spec.subs.reduce((a, s) => a + s.len, 0);
    return { c, h: 2 * c + 2 };
  }

  /* ---------- Parser: Name -> Spec ---------- */
  const SUB_LEN = { methyl: 1, ethyl: 2, propyl: 3, butyl: 4, pentyl: 5, hexyl: 6 };
  const MULT_NUM = { '': 1, di: 2, tri: 3, tetra: 4, penta: 5, hexa: 6 };

  function normalize(s) {
    return String(s || '').toLowerCase()
      .replace(/\s+/g, '')
      .replace(/[‐‑‒–—−]/g, '-')
      .replace(/okt/g, 'oct')
      .replace(/dek/g, 'dec')
      .replace(/ä/g, 'ae');
  }

  function parseName(name) {
    let s = normalize(name);
    const stemRe = /(meth|eth|prop|but|pent|hex|hept|oct|non|dec|undec|dodec)an$/;
    const m = s.match(stemRe);
    if (!m) return null;
    const n = ROOTS.findIndex((r) => r.toLowerCase() === m[1]);
    let pre = s.slice(0, s.length - m[0].length);
    const subs = [];
    if (pre) {
      if (pre.endsWith('-')) return null;
      const re = /^-?(\d+(?:,\d+)*)-(di|tri|tetra|penta|hexa)?(methyl|ethyl|propyl|butyl|pentyl|hexyl)/;
      while (pre.length) {
        const g = pre.match(re);
        if (!g) return null;
        const locs = g[1].split(',').map(Number);
        if (locs.length !== MULT_NUM[g[2] || '']) return null;
        locs.forEach((l) => subs.push({ pos: l, len: SUB_LEN[g[3]] }));
        pre = pre.slice(g[0].length);
      }
    }
    const spec = { n, subs };
    return validSpec(spec) ? spec : null;
  }

  /** Prüft eine Benutzereingabe gegen den richtigen Namen.
   *  'exact' | 'structure' (gleiche Struktur, aber Name nicht regelkonform) | 'wrong' */
  function checkAnswer(input, correctName) {
    if (normalize(input) === normalize(correctName)) return 'exact';
    const sp = parseName(input);
    if (sp) {
      try {
        if (normalize(nameSpec(sp).name) === normalize(correctName)) return 'structure';
      } catch (e) { /* ignore */ }
    }
    return 'wrong';
  }

  /* ---------- Generator ---------- */
  function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  const LEVELS = {
    1: { n: [4, 7], k: [1, 2], types: [[1, 1]], trick: 0 },
    2: { n: [5, 8], k: [2, 3], types: [[1, 0.72], [2, 0.28]], trick: 0.2 },
    3: { n: [6, 10], k: [3, 5], types: [[1, 0.6], [2, 0.3], [3, 0.1]], trick: 0.3 }
  };

  function pickType(types) {
    let r = Math.random();
    for (const [len, p] of types) { if ((r -= p) <= 0) return len; }
    return types[0][0];
  }

  function generate(level, avoid) {
    const L = LEVELS[level] || LEVELS[2];
    for (let tries = 0; tries < 400; tries++) {
      const n = rnd(L.n[0], L.n[1]);
      const k = rnd(L.k[0], L.k[1]);
      const trick = Math.random() < L.trick;
      const subs = [];
      const cap = new Array(n + 1).fill(2);
      let ok = true;
      for (let j = 0; j < k; j++) {
        const len = pickType(L.types);
        const positions = [];
        for (let p = 2; p <= n - 1; p++) {
          if (cap[p] <= 0) continue;
          const safe = len <= p - 1 && len <= n - p;
          if (safe || (trick && j === 0)) positions.push(p);
        }
        if (!positions.length) { ok = false; break; }
        const pos = pick(positions);
        cap[pos]--;
        subs.push({ pos, len });
      }
      if (!ok) continue;
      const spec = { n, subs };
      if (!validSpec(spec)) continue;
      const res = nameSpec(spec);
      if (res.subs.some((s) => s.complex)) continue;
      if (res.subs.length === 0 && level > 1) continue;
      if (level === 1 && res.len !== n) continue;
      if (formula(spec).c > 16) continue;
      if (avoid && avoid.indexOf(res.name) >= 0) continue;
      res.spec = spec;
      res.tricky = res.len !== n || res.path.some((a) => res.graph.meta[a].sub !== undefined);
      return res;
    }
    // Fallback
    const spec = { n: 5, subs: [{ pos: 2, len: 1 }] };
    const res = nameSpec(spec); res.spec = spec; res.tricky = false;
    return res;
  }

  /** Typische Fehler als falsche Antwortmöglichkeiten */
  function distractors(res, count) {
    count = count || 3;
    const out = new Set();
    const correct = res.name;
    const add = (n) => { if (n && n !== correct && !out.has(n)) out.add(n); };
    const subs = res.subs;
    const len = res.len;
    // 1) falsche Nummerierungsrichtung
    add(formatName(len, subs.map((s) => Object.assign({}, s, { loc: len + 1 - s.loc }))));
    // 2) gezeichnete (nicht längste) Kette benutzt
    if (res.spec) {
      const g = res.graph || buildGraph(res.spec);
      const straight = [];
      for (let i = 0; i < res.spec.n; i++) straight.push(i);
      const a1 = analyzeChain(g.adj, straight);
      const a2 = analyzeChain(g.adj, straight.slice().reverse());
      const bestStraight = compareChains(a1, a2) <= 0 ? a1 : a2;
      if (!bestStraight.subs.some((s) => s.complex)) add(formatName(straight.length, bestStraight.subs));
    }
    // 3) alphabetische Reihenfolge missachtet
    add(formatName(len, subs, { reverseAlpha: true }));
    // 4) Vervielfachungssilbe vergessen
    add(formatName(len, subs, { noMult: true }));
    // 5) Kette falsch gezählt
    const maxLoc = Math.max.apply(null, subs.map((s) => s.loc).concat([0]));
    if (len - 1 > maxLoc && len - 1 >= 3) add(formatName(len - 1, subs));
    add(formatName(len + 1, subs));
    // 6) ein Lokant verrutscht
    for (let i = 0; i < subs.length && out.size < 8; i++) {
      const sh = subs.map((s, j) => Object.assign({}, s, { loc: j === i ? s.loc + 1 : s.loc }));
      if (sh[i].loc < len) add(formatName(len, sh));
    }
    // 7) Ethyl <-> Methyl verwechselt
    if (subs.some((s) => s.name === 'ethyl')) {
      add(formatName(len, subs.map((s) => s.name === 'ethyl' ? Object.assign({}, s, { name: 'methyl', key: 'methyl' }) : s)));
    }
    const arr = Array.from(out);
    for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
    return arr.slice(0, count);
  }

  /* ---------- Zeichnung ---------- */
  const SUB_COLORS = { 1: 'var(--hl-pink)', 2: 'var(--hl-green)', 3: 'var(--hl-blue)', 4: 'var(--hl-orange)' };

  function layoutSkeletal(spec, g) {
    const pos = [];
    const C = Math.cos(Math.PI / 6);
    for (let i = 0; i < spec.n; i++) pos[i] = { x: i * C, y: i % 2 ? -0.5 : 0 };
    const placed = pos.slice(0, spec.n);
    const byAtom = {};
    spec.subs.forEach((s, si) => { (byAtom[s.pos - 1] = byAtom[s.pos - 1] || []).push(si); });
    const outward = (i) => (spec.n === 1 ? -1 : (i % 2 ? -1 : 1));
    // Startrichtung jedes Restes
    const startDir = {};
    Object.keys(byAtom).forEach((key) => {
      const i = +key; const list = byAtom[i]; const o = outward(i);
      if (list.length === 1) startDir[list[0]] = { x: 0, y: o };
      else { startDir[list[0]] = { x: -0.5, y: o * C }; startDir[list[1]] = { x: 0.5, y: o * C }; }
    });
    // Reste in Reihenfolge der Atom-IDs platzieren (Atome eines Restes sind fortlaufend)
    let lastTurn = {};
    for (let id = spec.n; id < g.adj.length; id++) {
      const m = g.meta[id];
      const parent = g.adj[id][0];
      const pp = pos[parent];
      let dir;
      if (m.k === 0) {
        dir = startDir[m.sub];
      } else {
        const gp = g.adj[parent][0];
        const prevDir = { x: pp.x - pos[gp].x, y: pp.y - pos[gp].y };
        const cands = [];
        const pref = lastTurn[m.sub] ? -lastTurn[m.sub] : 1;
        [60, -60, 30, -30, 90, -90, 0].forEach((deg) => {
          const a = deg * Math.PI / 180;
          const d = { x: prevDir.x * Math.cos(a) - prevDir.y * Math.sin(a), y: prevDir.x * Math.sin(a) + prevDir.y * Math.cos(a) };
          const p = { x: pp.x + d.x, y: pp.y + d.y };
          let minD = 99;
          placed.forEach((q, qi) => { if (q && qi !== parent) minD = Math.min(minD, Math.hypot(q.x - p.x, q.y - p.y)); });
          const zig = Math.abs(deg) === 60;
          let score = minD + (zig ? 0.35 : 0) + (Math.sign(deg) === pref ? 0.1 : 0);
          if (minD < 0.95) score -= 5;
          cands.push({ d, score, deg });
        });
        cands.sort((a, b) => b.score - a.score);
        dir = cands[0].d;
        lastTurn[m.sub] = Math.sign(cands[0].deg) || lastTurn[m.sub] || 1;
      }
      pos[id] = { x: pp.x + dir.x, y: pp.y + dir.y };
      placed[id] = pos[id];
    }
    return pos;
  }

  function bbox(pts, pad) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    pts.forEach((p) => { if (!p) return; x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); });
    return { x0: x0 - pad, y0: y0 - pad, x1: x1 + pad, y1: y1 + pad };
  }

  function edges(adj) {
    const e = [];
    adj.forEach((nbs, a) => nbs.forEach((b) => { if (a < b) e.push([a, b]); }));
    return e;
  }

  function subColorOf(res, atom) {
    if (!res) return null;
    for (const s of res.subs) if (s.atoms && s.atoms.indexOf(atom) >= 0) return SUB_COLORS[Math.min(s.len, 4)] || SUB_COLORS[4];
    return null;
  }

  /** opt: {mode:'skeletal'|'condensed', solution: res|null, numbers:bool, clickable:bool} */
  function render(spec, opt) {
    opt = opt || {};
    const g = buildGraph(spec);
    return opt.mode === 'condensed' ? renderCondensed(spec, g, opt) : renderSkeletal(spec, g, opt);
  }

  function renderSkeletal(spec, g, opt) {
    const U = 46;
    const pos = layoutSkeletal(spec, g);
    const b = bbox(pos, 0.75);
    const W = (b.x1 - b.x0) * U, H = (b.y1 - b.y0) * U;
    const X = (p) => ((p.x - b.x0) * U).toFixed(1);
    const Y = (p) => ((p.y - b.y0) * U).toFixed(1);
    const res = opt.solution;
    const onChain = new Set(res ? res.path : []);
    let s = `<svg class="mol skeletal" viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" width="${W.toFixed(0)}" height="${H.toFixed(0)}" role="img" aria-label="Skelettformel">`;
    const E = edges(g.adj);
    if (res) {
      // Textmarker-Effekt
      E.forEach(([a, c]) => {
        if (onChain.has(a) && onChain.has(c) && Math.abs(res.path.indexOf(a) - res.path.indexOf(c)) === 1) {
          s += `<line x1="${X(pos[a])}" y1="${Y(pos[a])}" x2="${X(pos[c])}" y2="${Y(pos[c])}" class="hl-chain"/>`;
        } else if (!onChain.has(a) || !onChain.has(c)) {
          const col = subColorOf(res, onChain.has(a) ? c : a);
          s += `<line x1="${X(pos[a])}" y1="${Y(pos[a])}" x2="${X(pos[c])}" y2="${Y(pos[c])}" class="hl-sub" style="stroke:${col}"/>`;
        }
      });
      res.subs.forEach((sub) => {
        if (sub.atoms.length === 1) { const p = pos[sub.atoms[0]]; s += `<circle cx="${X(p)}" cy="${Y(p)}" r="${U * 0.22}" class="hl-dot" style="fill:${SUB_COLORS[1]}"/>`; }
      });
    }
    E.forEach(([a, c]) => { s += `<line x1="${X(pos[a])}" y1="${Y(pos[a])}" x2="${X(pos[c])}" y2="${Y(pos[c])}" class="bond"/>`; });
    if (res && opt.numbers) {
      res.path.forEach((atom, i) => {
        const p = pos[atom];
        let vx = 0, vy = 0;
        g.adj[atom].forEach((nb) => { vx += p.x - pos[nb].x; vy += p.y - pos[nb].y; });
        let l = Math.hypot(vx, vy);
        if (l < 0.01) { vx = 0; vy = 1; l = 1; }
        const q = { x: p.x + vx / l * 0.42, y: p.y + vy / l * 0.42 };
        s += `<text x="${X(q)}" y="${(+Y(q) + 5).toFixed(1)}" class="loc">${i + 1}</text>`;
      });
    }
    if (opt.clickable) {
      for (let i = 1; i < spec.n - 1; i++) s += `<circle cx="${X(pos[i])}" cy="${Y(pos[i])}" r="${U * 0.4}" class="tap" data-pos="${i + 1}"/>`;
    }
    return s + '</svg>';
  }

  function labelFor(deg) { return ['CH4', 'CH3', 'CH2', 'CH', 'C'][deg]; }
  function labelSvg(lbl) {
    const m = lbl.match(/^(CH|C)(\d?)$/);
    return m[2] ? `${m[1]}<tspan class="sub" dy="5">${m[2]}</tspan>` : m[1];
  }
  const LBL_W = { C: 14, CH: 30, CH2: 40, CH3: 40, CH4: 40 };

  function renderCondensed(spec, g, opt) {
    const COL = 70, ROW = 46;
    const pos = [];
    for (let i = 0; i < spec.n; i++) pos[i] = { x: i * COL, y: 0 };
    const byAtom = {};
    spec.subs.forEach((s, si) => { (byAtom[s.pos - 1] = byAtom[s.pos - 1] || []).push(si); });
    const dirOf = {};
    Object.keys(byAtom).forEach((key) => {
      const i = +key; const list = byAtom[i];
      if (list.length === 1) dirOf[list[0]] = i % 2 ? -1 : 1; // C2, C4 … nach oben, C3, C5 … nach unten
      else { dirOf[list[0]] = -1; dirOf[list[1]] = 1; }
    });
    for (let id = spec.n; id < g.adj.length; id++) {
      const m = g.meta[id];
      const s = spec.subs[m.sub];
      pos[id] = { x: (s.pos - 1) * COL, y: dirOf[m.sub] * ROW * (m.k + 1) };
    }
    const b = bbox(pos, 0);
    const padX = 30, padY = 24;
    const W = b.x1 - b.x0 + padX * 2, H = b.y1 - b.y0 + padY * 2 + 6;
    const X = (p) => p.x - b.x0 + padX;
    const Y = (p) => p.y - b.y0 + padY + 4;
    const res = opt.solution;
    const onChain = new Set(res ? res.path : []);
    // etwas verkleinert, damit lange Ketten auf Handybildschirme passen (breitere scrollen)
    const k = 0.78;
    let s = `<svg class="mol condensed" viewBox="0 0 ${W} ${H}" width="${Math.round(W * k)}" height="${Math.round(H * k)}" role="img" aria-label="Halbstrukturformel">`;
    const E = edges(g.adj);
    const lbl = g.adj.map((nbs) => labelFor(nbs.length));
    if (res) {
      res.path.forEach((a, i) => {
        if (i) { const c = res.path[i - 1]; s += `<line x1="${X(pos[a])}" y1="${Y(pos[a])}" x2="${X(pos[c])}" y2="${Y(pos[c])}" class="hl-chain"/>`; }
        s += `<rect x="${X(pos[a]) - LBL_W[lbl[a]] / 2 - 5}" y="${Y(pos[a]) - 15}" width="${LBL_W[lbl[a]] + 10}" height="28" rx="9" class="hl-chain-box"/>`;
      });
      res.subs.forEach((sub) => {
        const pts = sub.atoms.map((a) => pos[a]);
        const bb = bbox(pts, 0);
        const w = Math.max.apply(null, sub.atoms.map((a) => LBL_W[lbl[a]]));
        s += `<rect x="${bb.x0 - b.x0 + padX - w / 2 - 8}" y="${bb.y0 - b.y0 + padY + 4 - 18}" width="${w + 16}" height="${bb.y1 - bb.y0 + 34}" rx="16" class="hl-sub-box" style="stroke:${SUB_COLORS[Math.min(sub.len, 4)]}"/>`;
      });
    }
    E.forEach(([a, c]) => {
      const pa = pos[a], pc = pos[c];
      if (pa.y === pc.y) {
        const l = pa.x < pc.x ? a : c, r = l === a ? c : a;
        s += `<line x1="${X(pos[l]) + LBL_W[lbl[l]] / 2 + 4}" y1="${Y(pa)}" x2="${X(pos[r]) - LBL_W[lbl[r]] / 2 - 4}" y2="${Y(pa)}" class="bond"/>`;
      } else {
        const t = pa.y < pc.y ? a : c, u = t === a ? c : a;
        s += `<line x1="${X(pa)}" y1="${Y(pos[t]) + 13}" x2="${X(pa)}" y2="${Y(pos[u]) - 15}" class="bond"/>`;
      }
    });
    g.adj.forEach((nbs, a) => {
      s += `<text x="${X(pos[a])}" y="${Y(pos[a]) + 6}" class="atom${onChain.has(a) ? ' on' : ''}">${labelSvg(lbl[a])}</text>`;
    });
    if (res && opt.numbers) {
      res.path.forEach((a, i) => {
        s += `<text x="${X(pos[a]) - LBL_W[lbl[a]] / 2 - 4}" y="${Y(pos[a]) - 17}" class="loc">${i + 1}</text>`;
      });
    }
    if (opt.clickable) {
      for (let i = 1; i < spec.n - 1; i++) s += `<rect x="${X(pos[i]) - 26}" y="${Y(pos[i]) - 22}" width="52" height="44" rx="10" class="tap" data-pos="${i + 1}"/>`;
    }
    return s + '</svg>';
  }

  global.Alkane = {
    ROOTS, buildGraph, validSpec, nameGraph, nameSpec, formatName, parseName, normalize,
    checkAnswer, generate, distractors, render, formula, LEVELS
  };
})(typeof window !== 'undefined' ? window : globalThis);
