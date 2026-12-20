const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const root = path.resolve(__dirname, '..', 'icons');
  const jobs = [['icon.svg', 'icon-192.png', 192, true], ['icon.svg', 'icon-512.png', 512, true], ['icon-full.svg', 'icon-maskable-512.png', 512, false], ['icon-full.svg', 'apple-touch-icon.png', 180, false], ['icon.svg', 'favicon-32.png', 32, true], ['icon.svg', 'favicon-64.png', 64, true]];
  for (const [src, out, size, transp] of jobs) {
    const p = await b.newPage({ viewport: { width: size, height: size } });
    const svg = fs.readFileSync(path.join(root, src), 'utf8');
    await p.setContent('<html><body style="margin:0;background:transparent"><div style="width:' + size + 'px;height:' + size + 'px">' + svg.replace('width="512" height="512"', 'width="' + size + '" height="' + size + '"') + '</div></body></html>');
    await p.screenshot({ path: path.join(root, out), omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } }); await p.close();
  }
  await b.close();
})();
