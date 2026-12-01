// Prüft die Lerninhalte aller Kapitel auf Vollständigkeit und typische Fehler.
// node tests/data.test.js
global.window = global;
global.navigator = {};
require('../www/js/util.js');
require('../www/js/alkane.js');
require('../www/js/mol.js');
require('../www/js/data/ch01-05.js');
require('../www/js/data/ch06-10.js');
require('../www/js/data/ch11-15.js');

const CH = global.CHAPTERS;
let fail = 0;
const err = (c, msg) => { fail++; console.log(`FAIL [${c.id}] ${msg}`); };
const strip = (s) => String(s).replace(/<[^>]+>/g, '').trim();

if (CH.length !== 15) { fail++; console.log('expected 15 chapters, got', CH.length); }
const ids = new Set();
for (const c of CH) {
  if (ids.has(c.id)) err(c, 'duplicate id'); ids.add(c.id);
  for (const k of ['title', 'short', 'glyph', 'intro']) if (!c[k]) err(c, 'missing ' + k);
  if (!Array.isArray(c.color) || c.color.length !== 2) err(c, 'color');
  if (c.sections.length < 4) err(c, 'too few sections');
  c.sections.forEach((s, i) => {
    if (!s.t || !s.h) err(c, 'section ' + i + ' empty');
    if (/undefined|NaN|\[object /.test(s.h)) err(c, 'section ' + i + ' contains undefined/NaN');
    const open = (s.h.match(/<(div|table|ol|ul|figure)\b/g) || []).length;
    const close = (s.h.match(/<\/(div|table|ol|ul|figure)>/g) || []).length;
    if (open !== close) err(c, `section ${i} unbalanced tags (${open} open / ${close} close)`);
  });
  if (c.summary.length < 4) err(c, 'summary');
  if (c.quiz.length < 8) err(c, 'quiz too short');
  c.quiz.forEach((q, i) => {
    if (!q.q || !q.e) err(c, `quiz ${i} missing text/explanation`);
    if (!Array.isArray(q.o) || q.o.length !== 4) err(c, `quiz ${i} needs 4 options`);
    if (q.a !== 0) err(c, `quiz ${i} correct answer must be index 0 (UI shuffles)`);
    if (new Set(q.o.map(strip)).size !== q.o.length) err(c, `quiz ${i} duplicate options: ${q.o.map(strip)}`);
    if (q.o.some((o) => !strip(o))) err(c, `quiz ${i} empty option`);
  });
  if (c.tf.length < 6) err(c, 'tf too short');
  c.tf.forEach((t, i) => { if (typeof t.t !== 'boolean' || !t.s || !t.e) err(c, 'tf ' + i); });
  const tfTrue = c.tf.filter((t) => t.t).length;
  if (tfTrue === 0 || tfTrue === c.tf.length) err(c, 'tf should mix true and false');
  if (c.cards.length < 6) err(c, 'cards');
  c.cards.forEach((k, i) => { if (!k.f || !k.b) err(c, 'card ' + i); });
  if (c.pairs.length < 6) err(c, 'memory needs >= 6 pairs');
  const left = c.pairs.map((p) => strip(p[0])), right = c.pairs.map((p) => strip(p[1]));
  if (new Set(left.concat(right)).size !== left.length * 2) err(c, 'memory tiles must all be distinct: ' + left.concat(right));
  if (c.sort) {
    if (!c.sort.title || c.sort.bins.length < 2 || c.sort.bins.length > 3) err(c, 'sort bins');
    c.sort.items.forEach(([t, b], i) => { if (!t || b < 0 || b >= c.sort.bins.length) err(c, 'sort item ' + i); });
    c.sort.bins.forEach((b, k) => { if (!c.sort.items.some((it) => it[1] === k)) err(c, 'sort bin without items: ' + b); });
  }
  (c.order || []).forEach((o, i) => {
    if (!o.t || o.steps.length < 3) err(c, 'order ' + i);
    if (new Set(o.steps).size !== o.steps.length) err(c, 'order ' + i + ' duplicate steps');
  });
}
const total = CH.reduce((a, c) => ({ s: a.s + c.sections.length, q: a.q + c.quiz.length, tf: a.tf + c.tf.length, k: a.k + c.cards.length }), { s: 0, q: 0, tf: 0, k: 0 });
console.log(`${CH.length} Kapitel · ${total.s} Lektionsabschnitte · ${total.q} Quizfragen · ${total.tf} Wahr/Falsch · ${total.k} Karteikarten`);
console.log(fail ? `${fail} problems` : 'data OK');
process.exit(fail ? 1 : 0);
