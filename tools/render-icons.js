// Rendert die App-Icons (PWA + Android-Mipmaps) aus www/icons/icon.svg
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
(async () => {
  const root = path.resolve(__dirname, '..');
  const svg = fs.readFileSync(path.join(root, 'www/icons/icon.svg'), 'utf8');
  const maskable = svg.replace('<rect width="512" height="512" rx="112" fill="url(#g)"/>', '<rect width="512" height="512" fill="url(#g)"/>')
    .replace('<rect width="512" height="512" rx="112" fill="url(#s)"/>', '<rect width="512" height="512" fill="url(#s)"/><g transform="translate(51.2 51.2) scale(.8)">').replace('</svg>', '</g></svg>');
  const b = await chromium.launch();
  const p = await b.newPage();
  const out = [
    [svg, 'www/icons/icon-192.png', 192], [svg, 'www/icons/icon-512.png', 512], [maskable, 'www/icons/icon-maskable-512.png', 512],
    [svg, 'android/res/mipmap-mdpi/ic_launcher.png', 48], [svg, 'android/res/mipmap-hdpi/ic_launcher.png', 72],
    [svg, 'android/res/mipmap-xhdpi/ic_launcher.png', 96], [svg, 'android/res/mipmap-xxhdpi/ic_launcher.png', 144],
    [svg, 'android/res/mipmap-xxxhdpi/ic_launcher.png', 192]
  ];
  for (const [src, file, size] of out) {
    await p.setViewportSize({ width: size, height: size });
    await p.setContent(`<html><body style="margin:0;background:transparent">${src.replace('<svg ', `<svg width="${size}" height="${size}" `)}</body></html>`);
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    await p.screenshot({ path: path.join(root, file), omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
  }
  await b.close();
  console.log('icons ok');
})();
