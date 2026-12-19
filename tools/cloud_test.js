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

  async function register(p, dn, un, email) {
    await p.evaluate(([dn, un, em]) => {
      openAuthModal(); document.getElementById('authTabRegister').click();
      const f = (id, v) => { document.getElementById(id).value = v; };
      f('regDisplayName', dn); f('regEmail', em); f('regUsername', un); f('regPassword', 'pass1234');
      const t = document.getElementById('regAcceptTerms'); if (t) t.checked = true;
      document.getElementById('registerForm').requestSubmit();
    }, [dn, un, email]);
  }
  const waitLinked = (p) => p.waitForFunction(() => { const u = state.users.find(x => x.id === state.currentUserId); return u && u.cloudUid && YukoCloud.lastSyncAt; }, null, { timeout: 20000 });

  const A = await device('A');
  ok('YukoCloud เชื่อมต่อ emulator ได้', await A.evaluate(() => YukoCloud.status) === 'ready', await A.evaluate(() => YukoCloud.error));
  ok('สถานะ Cloud แสดงในหน้าตั้งค่า', /เชื่อมต่อแล้ว/.test(await A.evaluate(() => document.getElementById('cloudStatusLabel').textContent)));
  await register(A, 'อาร์ต', 'art01', 'art@example.com');
  await waitLinked(A);
  await A.evaluate(async () => { state.memories.push({ id: 'm_cloud1', title: 'ความจำจากเครื่อง A', content: 'ทดสอบ', category: 'personal', tags: [], importance: 3, updatedAt: Date.now(), hitCount: 0 }); state.settings.apiKey = 'SECRET-KEY-A'; saveState(); await YukoCloud.pushNow(); });
  const uidA = await A.evaluate(() => YukoCloud.user.uid);
  ok('สมัครในแอปแล้วได้บัญชี Cloud อัตโนมัติ', Boolean(uidA));

  // เครื่อง B (เครื่องใหม่) ล็อกอินด้วยอีเมล
  const B = await device('B');
  await B.evaluate(() => { openAuthModal(); document.getElementById('loginUsername').value = 'art@example.com'; document.getElementById('loginPassword').value = 'pass1234'; document.getElementById('loginForm').requestSubmit(); });
  await waitLinked(B);
  const b1 = await B.evaluate(() => { const u = state.users.find(x => x.id === state.currentUserId); return { name: u.displayName, un: u.username, mem: state.memories.some(m => m.id === 'm_cloud1'), api: state.settings.apiKey || '' }; });
  ok('เครื่องใหม่ล็อกอินด้วยอีเมลแล้วได้บัญชีเดิม (ชื่อ/@username)', b1.name === 'อาร์ต' && b1.un === 'art01', JSON.stringify(b1));
  ok('ความจำตามมาจากเครื่อง A', b1.mem);
  ok('API Key ไม่ถูกส่งขึ้น Cloud', b1.api === '');
  const wrong = await B.evaluate(async () => { const r = await YukoCloud.signInAndAdopt('art@example.com', 'wrongpw', 'x'); return r; });
  ok('รหัสผ่านผิดเข้าบัญชี Cloud ไม่ได้', !wrong);

  // B เปลี่ยนชื่อ → A ล็อกอินใหม่แล้วเห็นชื่อใหม่
  await B.evaluate(async () => { applyPermanentDisplayName('อาร์ตใหม่'); saveState(); await new Promise(r => setTimeout(r, 300)); await YukoCloud.pushNow(); });
  await A.evaluate(async () => { const u = state.users.find(x => x.id === state.currentUserId); u.cloudWsTs = 0; await YukoCloud.afterLocalLogin(u, 'pass1234'); });
  ok('เปลี่ยนชื่อที่เครื่อง B แล้วเครื่อง A ได้ชื่อใหม่', await A.evaluate(() => state.users.find(x => x.id === state.currentUserId).displayName) === 'อาร์ตใหม่');

  // C: อีกคน — Security Rules
  const Cdev = await device('C');
  await register(Cdev, 'ซี', 'cee01', 'c@example.com');
  await waitLinked(Cdev);
  const seen = await Cdev.evaluate(async uid => (await YukoCloud.db.collection('users').doc(uid).get()).data(), uidA);
  ok('คนอื่นอ่านโปรไฟล์สาธารณะของ A ได้', seen && seen.username === 'art01');
  ok('Security Rules: แก้โปรไฟล์คนอื่นไม่ได้', await Cdev.evaluate(async uid => { try { await YukoCloud.db.collection('users').doc(uid).set({ displayName: 'พี่แบงค์', username: 'x' }); return false; } catch (e) { return true; } }, uidA));
  ok('Security Rules: อ่านพื้นที่ส่วนตัวคนอื่นไม่ได้', await Cdev.evaluate(async uid => { try { await YukoCloud.db.collection('users').doc(uid).collection('private').doc('workspace').get(); return false; } catch (e) { return true; } }, uidA));
  ok('Security Rules: แย่ง @username คนอื่นไม่ได้', await Cdev.evaluate(async () => { try { await YukoCloud.db.collection('usernames').doc('art01').set({ uid: YukoCloud.user.uid }); return false; } catch (e) { return true; } }));
  await Cdev.evaluate(() => performUserLogout());
  ok('ออกจากระบบแล้วออกจาก Cloud ด้วย', await Cdev.waitForFunction(() => !YukoCloud.user, null, { timeout: 8000 }).then(() => true).catch(() => false));
  ok('ไม่มี JavaScript error', errors.length === 0, errors.slice(0, 3).join(' | '));

  await browser.close(); srv.close();
  let fail = 0;
  for (const r of results) { console.log(`${r.pass ? 'PASS' : 'FAIL'}  ${r.name}${r.info && !r.pass ? '  → ' + r.info : ''}`); if (!r.pass) fail++; }
  console.log(`\n${results.length - fail}/${results.length} passed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
