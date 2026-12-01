// Schnelle Einzel-Screenshots: node tools/shot.js outDir route1 route2 ...   (SCHEME=light für helles Design)
// Eine Route kann Aktionen enthalten: "nomen|click:.opt|wait:500"
const { chromium } = require('playwright');
const path = require('path');
const http = require('http');
const fs = require('fs');
const root = path.resolve(__dirname, '../www');
const [out, ...routes] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  let f = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(f, (err, data) => { if (err) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' }); res.end(data); });
});
(async () => {
  await new Promise((r) => server.listen(0, r));
  const base = `http://127.0.0.1:${server.address().port}/index.html`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 393, height: 873 }, deviceScaleFactor: +(process.env.DPR || 1), isMobile: true, hasTouch: true, colorScheme: process.env.SCHEME || 'dark' });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  let n = 0;
  for (const r of routes) {
    const [hash, ...acts] = r.split('|');
    await p.goto(base + '#/' + hash); await p.waitForTimeout(400);
    for (const a of acts) {
      const [k, v] = [a.slice(0, a.indexOf(':')), a.slice(a.indexOf(':') + 1)];
      if (k === 'click') { const el = await p.$(v); if (el) await el.click(); await p.waitForTimeout(300); }
      if (k === 'wait') await p.waitForTimeout(+v);
      if (k === 'scroll') await p.evaluate((y) => window.scrollTo(0, y), +v);
      if (k === 'eval') await p.evaluate(v);
    }
    await p.screenshot({ path: path.join(out, `${String(++n).padStart(2, '0')}-${hash.replace(/\W+/g, '_')}.png`), fullPage: !!process.env.FULL });
  }
  console.log(errs.length ? 'ERRORS: ' + errs.join(' | ') : 'ok');
  await b.close(); server.close();
})();
