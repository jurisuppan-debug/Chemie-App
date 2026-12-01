/* Kleiner Strukturformel-Zeichner für Lektionen.
 * M(spec): spec.a = "Label x y; Label x y; ..."  ('C' ohne Beschriftung = Skelett-Ecke,
 *          'C!' = beschriftetes C, Label mit '<' am Ende: letztes Zeichen sitzt am Atom)
 *          spec.b = "0-1 1=2 2#3 3>4 4:5"  (- einfach, = doppelt, # dreifach, > Keil, : gestrichelter Keil)
 *          spec.ring = [[cx, cy, r]] aromatischer Kreis, spec.w = Breite in px (optional) */
(function (global) {
  'use strict';
  const COLORS = { O: 'var(--el-o)', N: 'var(--el-n)', Cl: 'var(--el-cl)', Br: 'var(--el-br)', S: 'var(--el-s)', I: 'var(--el-br)', F: 'var(--el-cl)' };

  function elemOf(label) {
    const m = label.replace(/^H\d?/, '').match(/^(Cl|Br|[A-Z])/);
    if (/^H/.test(label) && label.length > 1) {
      const n = label.match(/(Cl|Br|O|N|S|C)/);
      return n ? n[1] : 'C';
    }
    return m ? m[1] : 'C';
  }

  function labelHtml(lbl) {
    return lbl.replace(/(\d+)/g, '<tspan class="sub" dy="4">$1</tspan><tspan dy="-4">​</tspan>')
      .replace(/\^([+\-−δ]+)/g, '<tspan class="sup" dy="-8">$1</tspan><tspan dy="8">​</tspan>');
  }

  function parse(spec) {
    const atoms = spec.a.split(';').map((t) => t.trim()).filter(Boolean).map((t) => {
      const p = t.split(/\s+/);
      let lbl = p[0];
      let right = false;
      if (lbl.endsWith('<')) { right = true; lbl = lbl.slice(0, -1); }
      const show = lbl !== 'C';
      if (lbl === 'C!') lbl = 'C';
      return { lbl, x: +p[1], y: +p[2], show, right };
    });
    const bonds = (spec.b || '').split(/\s+/).filter(Boolean).map((t) => {
      const m = t.match(/^(\d+)([-=#>:~])(\d+)$/);
      return { a: +m[1], t: m[2], c: +m[3] };
    });
    return { atoms, bonds };
  }

  function M(spec) {
    const { atoms, bonds } = parse(spec);
    const U = spec.u || 40;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    atoms.forEach((a) => {
      const ext = a.show ? 0.25 * Math.max(1, a.lbl.replace(/\d|\^.*$/g, '').length) : 0;
      x0 = Math.min(x0, a.x - (a.right ? ext * 2 : 0.2)); x1 = Math.max(x1, a.x + (a.right ? 0.2 : ext * 2));
      y0 = Math.min(y0, a.y - 0.3); y1 = Math.max(y1, a.y + 0.3);
    });
    (spec.ring || []).forEach(([cx, cy, r]) => { x0 = Math.min(x0, cx - r); x1 = Math.max(x1, cx + r); });
    const pad = 0.35;
    x0 -= pad; y0 -= pad; x1 += pad; y1 += pad;
    const W = (x1 - x0) * U, H = (y1 - y0) * U;
    const X = (x) => (x - x0) * U, Y = (y) => (y - y0) * U;
    let s = `<svg class="mol lesson-mol" viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" width="${(spec.w || W).toFixed ? (spec.w || W).toFixed(0) : W}" role="img">`;

    const trim = (a, from) => (a.show ? 0.3 : 0);
    bonds.forEach(({ a, t, c }) => {
      const A = atoms[a], C = atoms[c];
      let dx = C.x - A.x, dy = C.y - A.y; const L = Math.hypot(dx, dy); dx /= L; dy /= L;
      const ta = trim(A), tc = trim(C);
      const ax = A.x + dx * ta, ay = A.y + dy * ta, cx = C.x - dx * tc, cy = C.y - dy * tc;
      const nx = -dy, ny = dx;
      const line = (o, cls, sh) => {
        const s1 = sh || 0;
        return `<line x1="${X(ax + nx * o + dx * s1).toFixed(1)}" y1="${Y(ay + ny * o + dy * s1).toFixed(1)}" x2="${X(cx + nx * o - dx * s1).toFixed(1)}" y2="${Y(cy + ny * o - dy * s1).toFixed(1)}" class="${cls || 'bond'}"/>`;
      };
      if (t === '-') s += line(0);
      else if (t === '=') s += line(0.07) + line(-0.07);
      else if (t === '#') s += line(0) + line(0.12) + line(-0.12);
      else if (t === '~') s += line(0) + line(0.16, 'bond', 0.14); // Doppelbindung im Ring (innen)
      else if (t === '>') {
        const w = 0.12;
        s += `<polygon points="${X(ax).toFixed(1)},${Y(ay).toFixed(1)} ${X(cx + nx * w).toFixed(1)},${Y(cy + ny * w).toFixed(1)} ${X(cx - nx * w).toFixed(1)},${Y(cy - ny * w).toFixed(1)}" class="wedge"/>`;
      } else if (t === ':') {
        for (let k = 1; k <= 6; k++) {
          const f = k / 6.5, w = 0.13 * f;
          const px = ax + (cx - ax) * f, py = ay + (cy - ay) * f;
          s += `<line x1="${X(px + nx * w).toFixed(1)}" y1="${Y(py + ny * w).toFixed(1)}" x2="${X(px - nx * w).toFixed(1)}" y2="${Y(py - ny * w).toFixed(1)}" class="bond thin"/>`;
        }
      }
    });
    (spec.ring || []).forEach(([cx, cy, r]) => { s += `<circle cx="${X(cx)}" cy="${Y(cy)}" r="${r * U}" class="ring"/>`; });
    atoms.forEach((a) => {
      if (!a.show) return;
      const col = COLORS[elemOf(a.lbl)] || 'var(--ink)';
      const anchor = a.right ? 'end' : 'start';
      const off = a.right ? 0.17 : -0.17;
      s += `<text x="${X(a.x + off).toFixed(1)}" y="${(Y(a.y) + 7).toFixed(1)}" text-anchor="${anchor}" class="atl" style="fill:${col}">${labelHtml(a.lbl)}</text>`;
    });
    return s + '</svg>';
  }

  const c = 0.866;
  // Bibliothek häufiger Strukturen
  const LIB = {
    methan: { a: `H 0 -1; H -1 0; C! 0 0; H 1 0; H 0 1`, b: '2-0 2-1 2-3 2-4' },
    ethanol: { a: `C 0 0; C ${c} -0.5; OH ${2 * c} 0`, b: '0-1 1-2' },
    propan1ol: { a: `C 0 0; C ${c} -0.5; C ${2 * c} 0; OH ${3 * c} -0.5`, b: '0-1 1-2 2-3' },
    propan2ol: { a: `C 0 0; C ${c} -0.5; C ${2 * c} 0; OH ${c} -1.5`, b: '0-1 1-2 1-3' },
    methylpropan2ol: { a: `C 0 0; C ${c} -0.5; C ${2 * c} 0; OH ${c} -1.5; C ${c} 0.5`, b: '0-1 1-2 1-3 1-4' },
    ethanal: { a: `C 0 0; C ${c} -0.5; O ${2 * c} 0; H ${c} -1.5`, b: '0-1 1=2 1-3' },
    methanal: { a: `H 0 0; C! ${c} -0.5; H ${2 * c} 0; O ${c} -1.6`, b: '0-1 1-2 1=3' },
    propanon: { a: `C 0 0; C ${c} -0.5; C ${2 * c} 0; O ${c} -1.5`, b: '0-1 1-2 1=3' },
    ethansaeure: { a: `C 0 0; C ${c} -0.5; OH ${2 * c} 0; O ${c} -1.5`, b: '0-1 1-2 1=3' },
    carboxylat: { a: `C 0 0; C ${c} -0.5; O^− ${2 * c} 0; O ${c} -1.5`, b: '0-1 1-2 1=3' },
    ethylethanoat: { a: `C 0 0; C ${c} -0.5; O ${2 * c} 0; C ${3 * c} -0.5; C ${4 * c} 0; O ${c} -1.5`, b: '0-1 1-2 2-3 3-4 1=5' },
    diethylether: { a: `C 0 0; C ${c} -0.5; O ${2 * c} 0; C ${3 * c} -0.5; C ${4 * c} 0`, b: '0-1 1-2 2-3 3-4' },
    ethen: { a: `H 0 0; H 0 1; C! ${c} 0.5; C! ${2 * c + 0.2} 0.5; H ${3 * c + 0.2} 0; H ${3 * c + 0.2} 1`, b: '2-0 2-1 2=3 3-4 3-5' },
    ethin: { a: `H 0 0; C! 1 0; C! 2.2 0; H 3.2 0`, b: '0-1 1#2 2-3' },
    cisbuten: { a: `C -0.5 ${c}; C 0 0; C 1 0; C 1.5 ${c}`, b: '0-1 1=2 2-3' },
    transbuten: { a: `C -0.5 ${c}; C 0 0; C 1 0; C 1.5 ${-c}`, b: '0-1 1=2 2-3' },
    chlorethan: { a: `C 0 0; C ${c} -0.5; Cl ${2 * c} 0`, b: '0-1 1-2' },
    brommethan: { a: `H 0 -1; H -1 0; C! 0 0; H 0 1; Br 1.1 0`, b: '2-0 2-1 2-3 2-4' },
    methylamin: { a: `C 0 0; NH2 ${c} -0.5`, b: '0-1' },
    benzol: { a: `C 0 -1; C ${c} -0.5; C ${c} 0.5; C 0 1; C ${-c} 0.5; C ${-c} -0.5`, b: '0-1 1-2 2-3 3-4 4-5 5-0', ring: [[0, 0, 0.58]] },
    benzolKekule: { a: `C 0 -1; C ${c} -0.5; C ${c} 0.5; C 0 1; C ${-c} 0.5; C ${-c} -0.5`, b: '0~1 1-2 2~3 3-4 4~5 5-0' },
    benzolKekule2: { a: `C 0 -1; C ${c} -0.5; C ${c} 0.5; C 0 1; C ${-c} 0.5; C ${-c} -0.5`, b: '0-1 1~2 2-3 3~4 4-5 5~0' },
    phenol: { a: `C 0 -1; C ${c} -0.5; C ${c} 0.5; C 0 1; C ${-c} 0.5; C ${-c} -0.5; OH 0 -2`, b: '0-1 1-2 2-3 3-4 4-5 5-0 0-6', ring: [[0, 0, 0.58]] },
    toluol: { a: `C 0 -1; C ${c} -0.5; C ${c} 0.5; C 0 1; C ${-c} 0.5; C ${-c} -0.5; C 0 -2`, b: '0-1 1-2 2-3 3-4 4-5 5-0 0-6', ring: [[0, 0, 0.58]] },
    cyclohexan: { a: `C 0 -1; C ${c} -0.5; C ${c} 0.5; C 0 1; C ${-c} 0.5; C ${-c} -0.5`, b: '0-1 1-2 2-3 3-4 4-5 5-0' },
    glycin: { a: `H2N< 0 0; C ${c} -0.5; C ${2 * c} 0; OH ${3 * c} -0.5; O ${2 * c} 1`, b: '0-1 1-2 2-3 2=4' },
    milchsaeure: { a: `C 0 0; C ${c} -0.5; C ${2 * c} 0; OH ${3 * c} -0.5; O ${2 * c} 1; OH ${c} -1.55`, b: '0-1 1-2 2-3 2=4 1>5' },
    peptid: { a: `C 0 0; C ${c} -0.5; N ${2 * c} 0; H ${2 * c} 1; C ${3 * c} -0.5; O ${c} -1.5`, b: '0-1 1-2 2-3 2-4 1=5' },
    ethandiol: { a: `HO< 0 0; C ${c} -0.5; C ${2 * c} 0; OH ${3 * c} -0.5`, b: '0-1 1-2 2-3' },
    glycerin: { a: `HO< 0 0; C ${c} -0.5; C ${2 * c} 0; C ${3 * c} -0.5; OH ${4 * c} 0; OH ${2 * c} 1`, b: '0-1 1-2 2-3 3-4 2-5' },
    harnstoff: { a: `H2N< 0 0; C! ${c} -0.5; NH2 ${2 * c} 0; O ${c} -1.6`, b: '0-1 1-2 1=3' },
    isopren: { a: `C 0 0; C ${c} -0.5; C ${2 * c} 0; C ${3 * c} -0.5; C ${c} -1.5`, b: '0=1 1-2 2=3 1-4' },
    ethylbenzol: { a: `C 0 -1; C ${c} -0.5; C ${c} 0.5; C 0 1; C ${-c} 0.5; C ${-c} -0.5; C 0 -2; C ${c} -2.5`, b: '0-1 1-2 2-3 3-4 4-5 5-0 0-6 6-7', ring: [[0, 0, 0.58]] }
  };

  function lib(name, opt) {
    const s = Object.assign({}, LIB[name], opt || {});
    return M(s);
  }

  global.Mol = { M, lib, LIB };
})(window);
