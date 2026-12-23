// RealTake permissions, pointer editing and presets with the production modules.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const modules = ['grantpop', 'vrack', 'realtake', 'realtake_sync'].map(name => fs.readFileSync(path.join(__dirname, name + '_v1.js'), 'utf8'));
const html = '<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">' +
  '<style>*{box-sizing:border-box}body{margin:0;font:15px system-ui}button{font:inherit}</style><body>' +
  '<script>window.escapeHtml = String; window.showToast = () => {}; window.rwAudio = () => window.audio ||= new AudioContext();' +
  'window.YukoCloud = {ready:true,user:{uid:"first"},confirmedRoleUid:"first",myRole:"member"};</script>' +
  modules.map(js => '<script>' + js + '</script>').join('');

(async () => {
  const server = http.createServer((req, res) => {
    res.setHeader('content-type', 'text/html; charset=utf-8');
    res.end(html);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
    args: ['--autoplay-policy=no-user-gesture-required']
  });
  try {
    for (const [width, height, touch] of [[1440, 900, false], [820, 1180, true], [390, 844, true]]) {
      const ctx = await browser.newContext({ viewport: { width, height }, isMobile: touch, hasTouch: touch });
      const page = await ctx.newPage();
      await page.goto('http://127.0.0.1:' + server.address().port);
      const check = (r, p, uid) => page.evaluate(([role, grant, confirmedRoleUid]) => {
        Object.assign(YukoCloud, { myRole: role, confirmedRoleUid, __lastRoleData: { perms: { voiceStudio: grant } } });
        window.dispatchEvent(new Event('yukocloud:role'));
        return rwRealTake.can();
      }, [r, p, uid || 'first']);
      assert.equal(await check('member'), false);
      assert.equal(await check('admin'), false);
      assert.equal(await check('voice'), true);
      assert.equal(await check('creator', false), false);
      assert.equal(await check('suspended', true), false);
      assert.equal(await check('banned', true), false);
      assert.equal(await check('member', true, 'old'), false);
      assert.equal(await check('owner', false), true);
      assert.equal(await check('manager', true), true);
      await page.evaluate(() => rwRealTake.open({ fresh: true }));
      const timeline = page.locator('#rwRtk .tl canvas');
      await timeline.waitFor();
      const rect = await timeline.boundingBox();
      await page.evaluate(() => {
        const sr = rwRealTake.__().SR;
        const wave = Float32Array.from({ length: sr * 9 }, (_, i) => Math.sin(i * Math.PI * 2 * 220 / sr) * .2);
        const file = new File([rwRack.wav(wave, sr)], 'sample.wav', { type: 'audio/wav' });
        const input = document.querySelector('#rwRtk input[type=file]');
        const data = new DataTransfer();
        data.items.add(file);
        input.files = data.files;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      });
      const clips = () => page.evaluate(() => rwRealTake.__().J.T[0].C.map(({ t, o, d, b }) => ({ t, o, d, b })));
      await page.waitForFunction(() => rwRealTake.__().J.T[0].C.length === 1);
      const original = (await clips())[0];

      const cdp = touch && await ctx.newCDPSession(page);
      const point = (x, y) => ({ x: Math.round(rect.x + x), y: Math.round(rect.y + y) });
      async function drag(x, y, endX, endY) {
        if (!cdp) {
          await page.mouse.move(rect.x + x, rect.y + y);
          await page.mouse.down();
          await page.mouse.move(rect.x + endX, rect.y + endY, { steps: 8 });
          return page.mouse.up();
        }
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point(x, y)] });
        for (let i = 1; i <= 8; i++) {
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [point(x + (endX - x) * i / 8, y + (endY - y) * i / 8)] });
        }
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      }

      await page.locator('[data-tool=hand]').click();
      await drag(175, 63, 55, 63);
      assert.ok(await page.evaluate(() => rwRealTake.__().sx) >= 110);
      assert.deepEqual(await clips(), [original], 'Panning across a clip must preserve the edit');
      await drag(60, 63, 190, 63);
      await page.waitForTimeout(180);

      await page.locator('[data-tool=cut]').click();
      const pos = point(95, 63);
      const cutTime = await page.evaluate(x => (x + rwRealTake.__().sx) / rwRealTake.__().pps, pos.x - rect.x);
      if (touch) await page.touchscreen.tap(pos.x, pos.y);
      else await page.mouse.click(pos.x, pos.y);
      const parts = await clips();
      assert.equal(parts.length, 2);
      assert.ok(Math.abs(parts[1].t - cutTime) < .025);
      assert.equal(parts[0].b, parts[1].b);
      assert.ok(Math.abs(parts[0].d + parts[1].d - original.d) < .001);
      await page.locator('[data-g=undo]').click();
      assert.deepEqual(await clips(), [original]);

      await page.locator('[data-g=preset]').click();
      assert.equal(await page.locator('[data-a^=preset]').count(), 8);
      await page.locator('[data-a=preset6]').click();
      assert.equal(await page.evaluate(() => rwRealTake.__().J.T[0].P.rev.m), 8);
      const audio = await page.evaluate(() => {
        const lab = rwRealTake.lab;
        const sfx = lab.SFX.map((_, i) => lab.sfx(i, 2, 0, 1, 24000));
        return { count: sfx.length, valid: sfx.every(w => w.every(Number.isFinite) && w.some(x => Math.abs(x) > .05)),
          unique: new Set(sfx.map(w => w[12004].toFixed(5))).size };
      });
      assert.equal(audio.count, 26);
      assert.ok(audio.valid && audio.unique >= 24, JSON.stringify(audio));

      assert.equal(await check('manager', false), false);
      await page.locator('#rwRtk').waitFor({ state: 'detached' });
      assert.equal(await check('manager', true), true);
      await page.evaluate(() => rwRealTake.open());
      await page.locator('#rwRtk [data-o]').waitFor();
      const downloadPromise = page.waitForEvent('download');
      await page.locator('#rwRtk [data-backup]').click();
      const download = await downloadPromise;
      assert.ok(download.suggestedFilename().endsWith('.rtake'));
      const bundle = fs.readFileSync(await download.path());
      assert.equal(bundle.subarray(0, 4).toString(), 'RTK1');
      await page.locator('[data-rt-import]').setInputFiles({
        name: 'restored.rtake',
        mimeType: 'application/octet-stream',
        buffer: bundle,
      });
      await page.waitForFunction(() => document.querySelectorAll('#rwRtk [data-o]').length === 2);
      await page.locator('#rwRtk [data-o]').first().click();
      await page.locator('#rwRtk .tl canvas').waitFor();
      assert.deepEqual(await clips(), [original]);
      await page.evaluate(() => {
        YukoCloud.user = { uid: 'other' };
        YukoCloud.confirmedRoleUid = 'other';
        window.dispatchEvent(new Event('yukocloud:linked'));
      });
      await page.locator('#rwRtk').waitFor({ state: 'detached' });
      assert.equal(await check('manager', true, 'other'), true);
      await page.evaluate(() => rwRealTake.open());
      await page.locator('#rwRtk [data-g=new]').waitFor();
      assert.equal(await page.locator('#rwRtk [data-o]').count(), 0, 'Projects stay isolated by account');
      console.log('PASS', width, 'permission, pan, point cut, undo, presets, lossless project roundtrip, account isolation');
      await ctx.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
