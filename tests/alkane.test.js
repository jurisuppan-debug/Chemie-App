// node tests/alkane.test.js
require('../www/js/alkane.js');
const A = globalThis.Alkane;
let fail = 0, pass = 0;
function eq(a, b, msg) { if (a === b) pass++; else { fail++; console.log('FAIL', msg, '\n   got:', a, '\n  want:', b); } }

// Namen aus dem Arbeitsblatt (PDF): Parser -> Benennung muss denselben Namen liefern
const sheet = ['Pentan','2-Methylpentan','2,3-Dimethylpentan','2-Methylhexan','2,5-Dimethylhexan','2,3-Dimethylheptan',
 '2,3,4-Trimethylheptan','2,3,6-Trimethyloctan','2,4,6-Trimethyloctan','4-Ethyl-2,8-dimethylnonan','4-Ethyl-2,5,8-trimethylnonan',
 '4-Ethyl-2,2,5,8-tetramethylnonan','2,4-Dimethylpentan','2,3,4-Trimethylhexan','3,5,7-Trimethylnonan','5-Ethyl-3,4-dimethylnonan',
 '3-Ethyl-2,4,6,6-tetramethyloctan','4-Ethyl-2,4,5,6-tetramethyloctan'];
for (const n of sheet) { const sp = A.parseName(n); if (!sp) { fail++; console.log('PARSE FAIL', n); continue; } eq(A.nameSpec(sp).name, n, n); }

// Fallen: falsch gewählte Kette / Nummerierung
const traps = [
  [{n:5,subs:[{pos:2,len:2}]}, '3-Methylhexan'],            // 2-Ethylpentan
  [{n:4,subs:[{pos:2,len:3}]}, '3-Methylhexan'],             // 2-Propylbutan
  [{n:5,subs:[{pos:4,len:1}]}, '2-Methylpentan'],            // 4-Methylpentan
  [{n:6,subs:[{pos:3,len:2},{pos:4,len:1}]}, '3-Ethyl-4-methylhexan'],
  [{n:6,subs:[{pos:4,len:2},{pos:3,len:1}]}, '3-Ethyl-4-methylhexan'],
  [{n:7,subs:[{pos:3,len:1},{pos:5,len:2}]}, '3-Ethyl-5-methylheptan'],
  [{n:3,subs:[{pos:2,len:1},{pos:2,len:1}]}, '2,2-Dimethylpropan'],
  [{n:1,subs:[]}, 'Methan'],
  [{n:2,subs:[]}, 'Ethan'],
  [{n:7,subs:[{pos:4,len:3}]}, '4-Propylheptan'],
  [{n:8,subs:[{pos:4,len:1},{pos:4,len:3}]}, '4-Methyl-4-propyloctan'],
  [{n:5,subs:[{pos:3,len:2},{pos:3,len:2}]}, '3,3-Diethylpentan'],
  // Isopropyl-Rest entsteht: 4-(1-Methylethyl)heptan
  [{n:7,subs:[{pos:4,len:1}]}, '4-Methylheptan'],
];
for (const [sp, n] of traps) eq(A.nameSpec(sp).name, n, JSON.stringify(sp));

// komplexer Rest: Kette 7, an C4 Ethyl mit Methyl am 1. C -> bauen über Graph direkt
{
  const g = A.buildGraph({n:7, subs:[{pos:4,len:2}]});
  // Methyl an erstes Atom des Ethylrests (id 7)
  g.adj.push([7]); g.adj[7].push(g.adj.length-1);
  eq(A.nameGraph(g.adj).name, '4-(1-Methylethyl)heptan', 'isopropyl');
}

// checkAnswer
eq(A.checkAnswer('2,3-dimethylpentan', '2,3-Dimethylpentan'), 'exact', 'case');
eq(A.checkAnswer('2,3-Dimethyl pentan', '2,3-Dimethylpentan'), 'exact', 'space');
eq(A.checkAnswer('2,4,6-Trimethyloktan', '2,4,6-Trimethyloctan'), 'exact', 'k/c');
eq(A.checkAnswer('3,4-Dimethylpentan', '2,3-Dimethylpentan'), 'structure', 'numbering');
eq(A.checkAnswer('2-Ethylpentan', '3-Methylhexan'), 'structure', 'chain');
eq(A.checkAnswer('2-Methylhexan', '3-Methylhexan'), 'wrong', 'wrong');

// Generator-Stresstest
const seen = new Set();
for (let lvl = 1; lvl <= 3; lvl++) for (let i = 0; i < 1500; i++) {
  const r = A.generate(lvl);
  if (!r.name || /undefined|null/.test(r.name)) { fail++; console.log('GEN BAD', r); break; }
  // Name zurückparsen und erneut benennen -> stabil
  const sp = A.parseName(r.name);
  if (!sp) { fail++; console.log('REPARSE FAIL', r.name); break; }
  const again = A.nameSpec(sp).name;
  if (again !== r.name) { fail++; console.log('UNSTABLE', r.name, again, JSON.stringify(r.spec)); break; }
  const d = A.distractors(r);
  if (d.includes(r.name) || d.length < 3) { fail++; console.log('DISTRACTOR', r.name, d); break; }
  // Distraktoren dürfen nicht zufällig dieselbe Struktur korrekt benennen
  for (const x of d) { if (A.checkAnswer(x, r.name) === 'exact') { fail++; console.log('DUP', x); } }
  const svg1 = A.render(r.spec, {mode:'skeletal', solution:r, numbers:true});
  const svg2 = A.render(r.spec, {mode:'condensed', solution:r, numbers:true});
  if (/NaN|undefined/.test(svg1 + svg2)) { fail++; console.log('SVG NaN', JSON.stringify(r.spec)); break; }
  seen.add(r.name);
}
console.log('unique generated:', seen.size);
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
