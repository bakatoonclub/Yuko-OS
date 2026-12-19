// Yuko OS cloud test — ทดสอบ YukoCloud กับ Firebase Emulator (ไม่แตะข้อมูลจริง)
// เตรียม (ครั้งเดียว): npm i --prefix /tmp/yfb firebase@11.10.0 firebase-tools@14   (v14 ใช้ได้กับ Java 21; v15+ ต้อง Java 25)
// รัน: FIREBASE_SDK_DIR=/tmp/yfb/node_modules/firebase \
//      /tmp/yfb/node_modules/.bin/firebase emulators:exec --project demo-yuko "node tools/cloud_test.js"
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const FILE = path.resolve(process.argv[2] || path.join(__dirname, '..', 'index.html'));
const SDK = process.env.FIREBASE_SDK_DIR;
if (!SDK) { console.error('ต้องตั้ง FIREBASE_SDK_DIR'); process.exit(2); }
const results = [];
const ok = (name, cond, info = '') => results.push({ name, pass: Boolean(cond), info });

(async () => {
  // เปิด CSP ให้คุยกับ emulator บน 127.0.0.1 (เฉพาะตอนทดสอบ)
  const html = fs.readFileSync(FILE, 'utf8').replace("connect-src 'self'", "connect-src 'self' http://127.0.0.1:9099 http://127.0.0.1:8080");
  const srv = http.createServer((q, r) => { r.setHeader('Content-Type', 'text/html; charset=utf-8'); r.end(html); });
  await new Promise(r => srv.listen(0, r));
  const base = `http://localhost:${srv.address().port}/index.html`;
  const browser = await chromium.launch();
  const errors = [];

  async function device(name) {
    const ctx = await browser.newContext();
    await ctx.addInitScript(() => {
      localStorage.setItem('yuko_firebase_config_override_v1', JSON.stringify({ apiKey: 'demo-key', authDomain: 'demo-yuko.firebaseapp.com', projectId: 'demo-yuko', appId: '1:1:web:demo' }));
      localStorage.setItem('yuko_firebase_emulator_v1', '127.0.0.1');
    });
    const p = await ctx.newPage();
    p.on('pageerror', e => errors.push(`${name}: ${e.message}`));
    await p.route(/cdn\.jsdelivr\.net\/npm\/firebase@[^/]+\/(.+\.js)$/, (route) => {
      const file = route.request().url().match(/firebase@[^/]+\/(.+\.js)$/)[1];
      route.fulfill({ contentType: 'application/javascript', body: fs.readFileSync(path.join(SDK, file)) });
    });
    await p.route(/^(?!http:\/\/(localhost|127\.0\.0\.1))(?!.*cdn\.jsdelivr\.net\/npm\/firebase@)/, r => r.abort());
    await p.goto(base);
    await p.waitForFunction(() => window.YukoCloud && ['ready', 'error'].includes(window.YukoCloud.status), null, { timeout: 20000 });
    return p;
  }

  const A = await device('A');
  ok('YukoCloud เชื่อมต่อ emulator ได้', await A.evaluate(() => YukoCloud.status) === 'ready', await A.evaluate(() => YukoCloud.error));
  ok('สถานะ Cloud แสดงในหน้าตั้งค่า', /เชื่อมต่อแล้ว/.test(await A.evaluate(() => document.getElementById('cloudStatusLabel').textContent)));
  const uidA = await A.evaluate(async () => (await YukoCloud.auth.createUserWithEmailAndPassword('a@example.com', 'pass1234')).user.uid);
  ok('สมัครบัญชี Cloud ได้', Boolean(uidA));
  await A.evaluate(async uid => YukoCloud.db.collection('users').doc(uid).set({ displayName: 'อาร์ต', username: 'art01' }), uidA);

  const B = await device('B');
  await B.evaluate(async () => YukoCloud.auth.createUserWithEmailAndPassword('b@example.com', 'pass1234'));
  const seen = await B.evaluate(async uid => (await YukoCloud.db.collection('users').doc(uid).get()).data(), uidA);
  ok('เครื่อง B อ่านโปรไฟล์ของ A ข้ามเครื่องได้', seen && seen.displayName === 'อาร์ต', JSON.stringify(seen));
  const denied = await B.evaluate(async uid => { try { await YukoCloud.db.collection('users').doc(uid).set({ displayName: 'พี่แบงค์' }); return false; } catch (e) { return /permission/i.test(e.code || e.message); } }, uidA);
  ok('Security Rules: B แก้โปรไฟล์ของ A ไม่ได้', denied);
  const privDenied = await B.evaluate(async uid => { try { await YukoCloud.db.collection('users').doc(uid).collection('private').doc('x').get(); return false; } catch (e) { return true; } }, uidA);
  ok('Security Rules: B อ่านข้อมูลส่วนตัวของ A ไม่ได้', privDenied);
  ok('ไม่มี JavaScript error', errors.length === 0, errors.slice(0, 3).join(' | '));

  await browser.close(); srv.close();
  let fail = 0;
  for (const r of results) { console.log(`${r.pass ? 'PASS' : 'FAIL'}  ${r.name}${r.info && !r.pass ? '  → ' + r.info : ''}`); if (!r.pass) fail++; }
  console.log(`\n${results.length - fail}/${results.length} passed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
