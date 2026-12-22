/* Desktop catalogue voice upload: UI -> Cloudinary URL -> Firestore document */
const { chromium } = require('playwright');
const http = require('http');
const server = http.createServer(require('./test_http')()).listen(0);
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--autoplay-policy=no-user-gesture-required'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.route(/^https?:\/\/(?!localhost)/, route => route.abort());
  await page.route(/api\.cloudinary\.com/, route => route.fulfill({ contentType: 'application/json', body: JSON.stringify({ public_id: 'yuko/audio/OWNER/item123', resource_type: 'video' }), headers: { 'access-control-allow-origin': '*' } }));
  await page.goto('http://localhost:' + server.address().port + '/index.html', { waitUntil: 'domcontentloaded' });
  await page.evaluate(() => {
    const docs = {}; const col = name => ({ onSnapshot(fn) { fn({ forEach() {} }); return () => {}; }, doc(id) { return { async set(value) { docs[name + '/' + id] = value; } }; } });
    Object.assign(window.YukoCloud, { ready: true, user: { uid: 'OWNER' }, myRole: 'owner', db: { collection: col } });
    window.__catalogDocs = docs;
    window.rwCatEdit.open('');
  });
  await page.waitForSelector('#edAudio', { state: 'attached' });
  await page.setInputFiles('#edAudio', { name: 'item.wav', mimeType: 'audio/wav', buffer: Buffer.from('RIFF0000WAVEfmt ') });
  await page.waitForFunction(() => /เสียงพร้อม|อัปโหลดไม่สำเร็จ/.test(document.getElementById('edAudioStatus')?.textContent || ''), { timeout: 15000 });
  const uploadStatus = await page.locator('#edAudioStatus').textContent();
  if (!/เสียงพร้อม/.test(uploadStatus)) throw Error('Upload status: ' + uploadStatus);
  await page.locator('[data-ce=save]').click();
  await page.waitForFunction(() => Object.keys(window.__catalogDocs).some(k => k.startsWith('catalogCustom/')), { timeout: 15000 });
  const result = await page.evaluate(() => ({ value: Object.values(window.__catalogDocs)[0], errors: [] }));
  if (!result.value.audio || !result.value.audio.includes('f_mp3,br_192k/yuko/audio/OWNER/item123.mp3') || errs.length) throw Error(JSON.stringify({ result, errs }));
  console.log('PASS desktop catalogue audio upload and 192 kbps URL');
  await browser.close(); server.close();
})().catch(e => { console.error('FAIL', e); server.close(); process.exitCode = 1; });
