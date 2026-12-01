// End-to-End-Smoketest: besucht alle Bildschirme, spielt Spiele an, sammelt JS-Fehler, macht Screenshots.
// node tools/smoke.js [outDir]
const { chromium } = require('playwright');
const path = require('path');
const http = require('http');
const fs = require('fs');

const root = path.resolve(__dirname, '../www');
const out = process.argv[2] || path.resolve(__dirname, '../shots');
fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = http.createServer((req, res) => {
  let f = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  if (f.endsWith('/')) f += 'index.html';
  fs.readFile(f, (err, data) => {
    if (err) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
    res.end(data);
  });
});

(async () => {
  await new Promise((r) => server.listen(0, r));
  const base = `http://127.0.0.1:${server.address().port}/index.html`;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 393, height: 873 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, colorScheme: process.env.SCHEME || 'dark' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  const shot = async (name) => page.screenshot({ path: path.join(out, name + '.png'), fullPage: !!process.env.FULL });
  const goto = async (hash) => {
    const same = await page.evaluate((h) => location.hash === '#/' + h, hash).catch(() => false);
    await page.goto(base + '#/' + hash);
    if (same) await page.evaluate(() => App.render());
    await page.waitForTimeout(350);
  };
  const clickFirst = async (sel) => {
    const el = await page.$(sel);
    if (!el) return false;
    try { await el.click({ timeout: 1500 }); } catch (e) {
      const info = await page.evaluate((s) => { const n = document.querySelector(s); const r = n.getBoundingClientRect(); const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return location.hash + ' | target ' + n.outerHTML.slice(0, 80) + ' | covered by ' + (top ? top.outerHTML.slice(0, 120) : null) + ' | rect ' + JSON.stringify(r); }, sel);
      errors.push('click fail ' + sel + ': ' + info); console.log('  ! click fail', sel, info.slice(0, 200));
      return false;
    }
    await page.waitForTimeout(250); return true;
  };
  const nextFb = async () => { await page.waitForTimeout(380); return clickFirst('.feedback.show button'); };
  const overflow = async (where) => {
    const ov = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (ov > 1) errors.push(`overflow ${ov}px in ${where}`);
  };

  await goto('home'); await shot('01-home'); await overflow('home');
  await goto('learn'); await shot('02-learn');
  const chapters = await page.evaluate(() => App.CH.map((c) => ({ id: c.id, n: c.sections.length })));
  for (const c of (process.env.ONLY_TAIL ? [] : chapters)) {
    console.log('chapter', c.id, errors.length, 'errors so far');
    await goto('chapter/' + c.id); await overflow('chapter ' + c.id);
    if (c.id === 'alkane') await shot('03-chapter');
    for (let i = 0; i < c.n; i++) {
      await goto(`lesson/${c.id}/${i}`);
      if (c.id === 'nomenklatur' || (c.id === 'aromaten' && i === 1) || (c.id === 'alkohole' && i === 1)) await shot(`04-lesson-${c.id}-${i}`);
      await overflow(`lesson ${c.id}/${i}`);
    }
    await goto(`summary/${c.id}`);
    await goto('quiz/' + c.id);
    for (let k = 0; k < 15; k++) { if (!(await clickFirst('.opt'))) break; if (c.id === 'alkene' && k === 0) await shot('05-quiz-feedback'); await nextFb(); }
    if (c.id === 'alkene') await shot('06-quiz-result');
    await goto('tf/' + c.id); for (let k = 0; k < 14; k++) { if (!(await clickFirst('[data-v="1"]'))) break; await nextFb(); }
    await goto('memory/' + c.id); await overflow('memory ' + c.id);
    const tiles = await page.$$('.mem');
    for (let k = 0; k < Math.min(4, tiles.length); k++) { await tiles[k].click(); await page.waitForTimeout(700); }
    if (c.id === 'carbonsaeuren') await shot('07-memory');
    await goto('sort/' + c.id);
    if (c.id === 'alkohole') await shot('08-sort');
    for (let k = 0; k < 12; k++) { if (!(await clickFirst('.bin'))) break; await page.waitForTimeout(1400); }
    await goto('order/' + c.id);
    for (let k = 0; k < 30; k++) { if (!(await clickFirst('.order-pool .opt'))) { if (!(await nextFb())) break; } }
    await goto('cards/' + c.id);
    for (let k = 0; k < 10; k++) { if (!(await clickFirst('#fc'))) break; if (c.id === 'grundlagen' && k === 0) { await page.waitForTimeout(500); await shot('09-card'); } await clickFirst(k % 3 ? '#yes' : '#no'); }
  }
  for (const lvl of (process.env.ONLY_TAIL ? [3] : [1, 2, 3])) {
    await goto('nomen');
    await clickFirst(`#lvl [data-v="${lvl}"]`);
    if (lvl === 2) await shot('10-nomen');
    for (let k = 0; k < 10; k++) { await clickFirst('.opt'); if (lvl === 3 && k === 0) { await page.waitForTimeout(400); await shot('11-nomen-solution'); } await nextFb(); await overflow('nomen'); }
  }
  await goto('nomen'); await clickFirst('#mode [data-v="type"]');
  if (!(await page.$('#inp'))) { await page.waitForTimeout(800); await clickFirst('#mode [data-v="type"]'); }
  await page.waitForSelector('#inp', { timeout: 5000 });
  await page.fill('#inp', '2-Methylpentan'); await clickFirst('#check'); await page.waitForTimeout(400); await shot('12-nomen-typed');
  await nextFb(); await clickFirst('#fmt'); await shot('13-nomen-condensed');
  await goto('nomen/sheet'); for (let k = 0; k < 13; k++) { await clickFirst('.opt'); await nextFb(); }
  await goto('build'); await clickFirst('[data-add="1"]'); await clickFirst('#plus'); await shot('14-build'); await clickFirst('#check'); await nextFb();
  await goto('build/sheet'); await shot('15-build-sheet');
  await goto('sheet'); await clickFirst('details summary'); await shot('16-sheet');
  await goto('blitz/all'); await clickFirst('#go');
  for (let k = 0; k < 6; k++) { await clickFirst('.opt, [data-v="1"]'); await page.waitForTimeout(950); }
  await shot('17-blitz');
  await goto('exam'); for (let k = 0; k < 21; k++) { if (!(await clickFirst('.opt'))) break; await nextFb(); }
  await goto('mistakes'); await shot('18-mistakes');
  await goto('cards/due'); await shot('19-due');
  await goto('practice'); await shot('20-practice');
  await goto('games'); await shot('21-games'); await clickFirst('[data-game="memory"]'); await page.waitForTimeout(400); await shot('22-picker');
  await goto('profile'); await shot('23-profile');
  await goto('home'); await shot('24-home-after');
  const backRes = await page.evaluate(() => App.back());
  if (backRes !== false) errors.push('back() on home should return false');

  await browser.close(); server.close();
  console.log(errors.length ? 'ERRORS:\n' + [...new Set(errors)].join('\n') : 'NO ERRORS');
})();
