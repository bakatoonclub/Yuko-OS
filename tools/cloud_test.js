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
const ok = (name, cond, info = '') => { results.push({ name, pass: Boolean(cond), info }); if (process.env.CT_LIVE) console.log((cond ? 'ok ' : 'XX ') + name); };

(async () => {
  // เปิด CSP ให้คุยกับ emulator บน 127.0.0.1 (เฉพาะตอนทดสอบ)
  const html = fs.readFileSync(FILE, 'utf8').replace("connect-src 'self'", "connect-src 'self' http://127.0.0.1:9099 http://127.0.0.1:8080");
  const srv = http.createServer((q, r) => { r.setHeader('Content-Type', 'text/html; charset=utf-8'); r.end(html); });
  await new Promise(r => srv.listen(0, r));
  const base = `http://localhost:${srv.address().port}/index.html`;
  const browser = await chromium.launch({ args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
  const errors = [];

  async function device(name) {
    const ctx = await browser.newContext({ permissions: ['camera', 'microphone'] });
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
      f('regDisplayName', dn); f('regEmail', em); f('regUsername', un); f('regPassword', 'pass1234'); f('regBirthday', '1995-05-05'); f('regGender', 'ไม่ระบุ'); f('regLocation', 'กรุงเทพฯ');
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
  // v2.86.0 เพื่อนข้ามเครื่อง: C สแกน QR ของ A (เครื่อง A) → เป็นเพื่อนทั้งสองฝั่ง
  const uidC = await Cdev.evaluate(() => YukoCloud.user.uid);
  await A.waitForFunction(() => { const u = state.users.find(x => x.id === state.currentUserId); return u && u.qrTokenSaved; }, null, { timeout: 10000 }).catch(() => {});
  const qrA = await A.evaluate(() => buildMyFriendQrUrl());
  ok('QR มี uid Cloud และรหัสลับ', /[?&]cu=/.test(qrA) && /[?&]ct=[0-9a-f]{32}/.test(qrA), qrA);
  await Cdev.evaluate(async url => { processIncomingFriendLinkOrHandle(url); }, qrA);
  const friendOf = (p, uid, rel) => p.waitForFunction(([uid, rel]) => { const t = state.users.find(x => x.cloudUid === uid); return t && getFriendshipStatus(t.id) === rel; }, [uid, rel], { timeout: 20000 }).then(() => true).catch(() => false);
  ok('สแกน QR แล้ว Cloud บันทึกเป็นเพื่อน (accepted)', await Cdev.evaluate(async (a) => { for (let i = 0; i < 30; i++) { try { const s = await YukoCloud.db.collection('friendships').doc([a, YukoCloud.user.uid].sort().join('_')).get(); if (s.exists) return s.data().status === 'accepted'; } catch (e) {} await new Promise(r => setTimeout(r, 300)); } return false; }, uidA));
  ok('เครื่อง A เห็น C เป็นเพื่อนเอง (realtime ไม่ต้องสแกนกลับ)', await friendOf(A, uidC, 'friends'));
  ok('ชื่อ C ที่เครื่อง A ถูกต้อง', await A.evaluate(uid => (state.users.find(x => x.cloudUid === uid) || {}).displayName, uidC) === 'ซี');
  // เลิกเป็นเพื่อนที่ A → C เห็นด้วย
  await A.evaluate(uid => performFriendAction('unfriend', state.users.find(x => x.cloudUid === uid).id, true), uidC);
  ok('เลิกเป็นเพื่อนแล้วอีกฝั่งอัปเดตเอง', await friendOf(Cdev, uidA, 'none'));
  // คำขอแบบไม่มี QR: C แอด A → A ได้คำขอ → A ยอมรับ → C เป็นเพื่อน
  await Cdev.evaluate(uid => performFriendAction('add', state.users.find(x => x.cloudUid === uid).id), uidA);
  ok('กดแอดแล้วอีกฝั่งได้คำขอ realtime', await friendOf(A, uidC, 'received'));
  await A.evaluate(uid => performFriendAction('accept', state.users.find(x => x.cloudUid === uid).id), uidC);
  ok('ยอมรับคำขอแล้วทั้งสองฝั่งเป็นเพื่อน', await friendOf(Cdev, uidA, 'friends'), await A.evaluate(async (c) => { let st = '?'; try { const d = await Promise.race([YukoCloud.db.collection('friendships').doc([YukoCloud.user.uid, c].sort().join('_')).get(), new Promise((_, j) => setTimeout(() => j({ code: 'timeout' }), 5000))]); st = d.exists ? JSON.stringify(d.data()) : 'none'; } catch (e) { st = 'err ' + e.code; } const t = state.users.find(x => x.cloudUid === c); return (YukoCloud.lastFriendError || '') + ' doc=' + st + ' Arel=' + getFriendshipStatus(t.id); }, uidC) + ' Crel=' + await Cdev.evaluate(a => { const t = state.users.find(x => x.cloudUid === a); return getFriendshipStatus(t.id) + ' n=' + state.users.filter(x => x.cloudUid === a).length; }, uidA));
  // Rules
  const D = await device('D');
  await register(D, 'ดี', 'dee01', 'd@example.com');
  await waitLinked(D);
  const tryD = (fn, arg) => D.evaluate(async ([src, arg]) => { try { await (new Function('arg', 'return (async()=>{' + src + '})()'))(arg); return 'ok'; } catch (e) { return 'denied'; } }, [fn, arg]);
  // v2.91 แชตข้ามเครื่อง: A พิมพ์ → C ได้ข้อความ + แจ้งเตือน + ตัวเลขแดง; C ตอบกลับ → A ได้
  await Cdev.waitForTimeout(1500);
  await A.evaluate(async (c) => { const t = state.users.find(x => x.cloudUid === c); openPrivateChat(t.id); document.getElementById('dmChatInput').value = 'สวัสดีจากA'; await sendPrivateMessage(); }, uidC);
  ok('แชต: ข้อความจาก A ไปถึง C ข้ามเครื่อง', await Cdev.waitForFunction(() => Object.values(state.directChats || {}).some(a => a.some(m => m.text === 'สวัสดีจากA')), null, { timeout: 12000 }).then(() => true).catch(() => false));
  ok('แชต: C ได้แจ้งเตือน + ตัวเลขข้อความใหม่', await Cdev.evaluate(() => (myNotifArr().some(n => n.type === 'chat' && /สวัสดีจากA/.test(n.body))) && Object.values(state.dmUnread || {}).some(n => n > 0)));
  await Cdev.evaluate(async (a) => { const t = state.users.find(x => x.cloudUid === a); openPrivateChat(t.id); document.getElementById('dmChatInput').value = 'ตอบกลับจากC'; await sendPrivateMessage(); }, uidA);
  ok('แชต: ข้อความตอบกลับจาก C ไปถึง A และไม่เด้งซ้ำที่ผู้ส่ง', await A.waitForFunction(() => Object.values(state.directChats || {}).some(a => a.some(m => m.text === 'ตอบกลับจากC')), null, { timeout: 12000 }).then(() => true).catch(() => false) && await Cdev.evaluate(() => !myNotifArr().some(n => n.type === 'chat' && /ตอบกลับจากC/.test(n.body))));
  // v2.91.1 โพสต์บน Cloud: A โพสต์สาธารณะ+เฉพาะเพื่อน → C (เพื่อน) เห็นทั้งคู่, D (คนอื่น) เห็นเฉพาะสาธารณะตอนเปิดโปรไฟล์
  await A.evaluate(async () => { const cu = state.users.find(x => x.id === state.currentUserId); const n = Date.now(); state.feedPosts.unshift({ id: 'post_pub' + n, authorId: cu.id, authorName: cu.displayName, privacy: 'public', text: 'โพสต์สาธารณะของA', ts: n, reactions: {}, comments: [] }, { id: 'post_fr' + n, authorId: cu.id, authorName: cu.displayName, privacy: 'friends', text: 'โพสต์เพื่อนของA', ts: n + 1, reactions: {}, comments: [] }); await YukoCloud.mirrorPosts(); });
  ok('โพสต์: เพื่อน (C) เห็นโพสต์สาธารณะและเฉพาะเพื่อนของ A ใน feed ข้ามเครื่อง', await Cdev.waitForFunction(() => state.feedPosts.some(p => p.text === 'โพสต์สาธารณะของA') && state.feedPosts.some(p => p.text === 'โพสต์เพื่อนของA'), null, { timeout: 15000 }).then(() => true).catch(() => false));
  const dv = await D.evaluate(async (a) => { const n = await YukoCloud.loadUserPosts(a); const t = state.feedPosts.filter(p => p.cloud); return { pub: t.some(p => p.text === 'โพสต์สาธารณะของA'), fr: t.some(p => p.text === 'โพสต์เพื่อนของA') }; }, uidA);
  ok('โพสต์: คนที่ไม่ใช่เพื่อนเปิดโปรไฟล์เห็นเฉพาะสาธารณะ', dv.pub && !dv.fr, JSON.stringify(dv));
  // v2.178 เนื้อหา 18+: ผู้ใหญ่เห็น (มีแฟลก) / ผู้ใช้ต่ำกว่า 18 ไม่เห็นเลย
  await A.evaluate(async () => { const cu = state.users.find(x => x.id === state.currentUserId); state.feedPosts.unshift({ id: 'post_adult1', authorId: cu.id, authorName: cu.displayName, tag: 'ทั่วไป', privacy: 'public', text: 'โพสต์ 18+ ทดสอบ', adult: true, sai: ['cosplay'], media: null, ts: Date.now(), reactions: {}, comments: [] }); await YukoCloud.mirrorPosts(); });
  const ad1 = await Cdev.evaluate(async (a) => { state.settings.dobSignup = '1990-01-01'; await YukoCloud.loadUserPosts(a); const p = state.feedPosts.find(x => x.text === 'โพสต์ 18+ ทดสอบ'); return { has: !!p, adult: p && p.adult, sai: p && p.sai }; }, uidA);
  ok('18+: ผู้ใหญ่ (C) เห็นโพสต์ 18+ พร้อมแฟลกและสาย', ad1.has && ad1.adult === true && (ad1.sai || [])[0] === 'cosplay', JSON.stringify(ad1));
  const ad2 = await Cdev.evaluate(async (a) => { state.feedPosts = state.feedPosts.filter(x => x.text !== 'โพสต์ 18+ ทดสอบ'); state.settings.dobSignup = '2012-06-01'; await YukoCloud.loadUserPosts(a); const p = state.feedPosts.find(x => x.text === 'โพสต์ 18+ ทดสอบ'); const cu = state.users.find(x => x.id === state.currentUserId); const fake = { id: 'z', authorId: 'q', adult: true, privacy: 'public' }; state.settings.dobSignup = '1990-01-01'; return { has: !!p, minorSee: (function () { state.settings.dobSignup = '2012-06-01'; const r = canViewerSeePost(fake, cu); state.settings.dobSignup = '1990-01-01'; return r; })() }; }, uidA);
  ok('18+: ผู้ใช้อายุต่ำกว่า 18 ไม่ได้รับ/ไม่เห็นโพสต์ 18+', !ad2.has && !ad2.minorSee, JSON.stringify(ad2));
  // v2.179 กล่องแจ้งเตือนข้ามเครื่อง + รีแอคคอมเมนต์
  await A.evaluate((c) => window.yukoInboxSend(c, 'comment', 'ข้อความทดสอบกล่อง'), uidC);
  const ib1 = await Cdev.waitForFunction(() => (myNotifArr() || []).some(n => /คอมเมนต์โพสต์ของคุณ/.test(n.title || '') && /ข้อความทดสอบกล่อง/.test(n.body || '')), null, { timeout: 15000 }).then(() => true).catch(() => false);
  ok('แจ้งเตือนข้ามเครื่อง: A คอมเมนต์ → C ได้แจ้งเตือนในแอป', ib1);
  const rA = (src) => A.evaluate(async ([src, c, u]) => { try { await (new Function('c', 'u', 'return (async()=>{' + src + '})()'))(c, u); return 'ok'; } catch (e) { return 'denied'; } }, [src, uidC, uidA]);
  ok('กล่องแจ้งเตือน Rules: ปลอมเป็นคนอื่นไม่ได้', await rA(`await YukoCloud.db.collection('inbox').doc(c).collection('items').add({from: c, fn: 'x', t: 'comment', text: 'x', ts: Date.now()});`) === 'denied');
  ok('กล่องแจ้งเตือน Rules: ชนิดแปลกไม่ได้', await rA(`await YukoCloud.db.collection('inbox').doc(c).collection('items').add({from: u, fn: 'x', t: 'hack', text: 'x', ts: Date.now()});`) === 'denied');
  ok('กล่องแจ้งเตือน Rules: อ่านกล่องของคนอื่นไม่ได้', await rA(`await YukoCloud.db.collection('inbox').doc(c).collection('items').limit(1).get();`) === 'denied');
  ok('รีแอคคอมเมนต์ Rules: กดแทนคนอื่นไม่ได้ / อิโมจิแปลกไม่ได้ / ของตัวเองได้', await rA(`const r = YukoCloud.db.collection('posts').doc(u + '_post_adult1').collection('creacts'); let bad = 0; try { await r.doc('abcdefghijklmnop_' + c).set({e: 'like', ts: 1}); } catch (e) { bad++; } try { await r.doc('abcdefghijklmnop_' + u).set({e: 'zzz', ts: 1}); } catch (e) { bad++; } await r.doc('abcdefghijklmnop_' + u).set({e: 'love', ts: 1}); if (bad !== 2) throw new Error('x');`) === 'ok');
  // v2.185 ไลฟ์สด Rules
  ok('ไลฟ์ Rules: เจ้าของเปิดห้องของตัวเองได้', await rA(`await YukoCloud.db.collection('lives').doc(u).set({host: u, name: 'x', title: 't', status: 'live', startedAt: 1, hb: 1, viewers: 0});`) === 'ok');
  ok('ไลฟ์ Rules: เปิดห้องในชื่อคนอื่นไม่ได้', await rA(`await YukoCloud.db.collection('lives').doc(c).set({host: c, name: 'x', title: 't', status: 'live', startedAt: 1, hb: 1, viewers: 0});`) === 'denied');
  ok('ไลฟ์ Rules: แชต/รีแอคในห้องได้ (from ตรง)', await rA(`await YukoCloud.db.collection('lives').doc(u).collection('chat').add({from: u, fn: 'x', t: 'react', text: '❤️', n: 3, ts: Date.now()});`) === 'ok');
  ok('ไลฟ์ Rules: ปลอม from / ใส่ key แปลกไม่ได้', await rA(`await YukoCloud.db.collection('lives').doc(u).collection('chat').add({from: c, fn: 'x', t: 'msg', text: 'x', ts: 1});`) === 'denied' && await rA(`await YukoCloud.db.collection('lives').doc(u).collection('chat').add({from: u, fn: 'x', t: 'msg', text: 'x', ts: 1, evil: 1});`) === 'denied');
  ok('ไลฟ์ Rules: ผู้ชมขอเชื่อมต่อ (sig) ได้เฉพาะของตัวเอง / คนนอกอ่าน sig ของคนอื่นไม่ได้', await rA(`await YukoCloud.db.collection('lives').doc(c).collection('sig').doc(u).set({want: true, ts: 1});`) === 'ok' && await rA(`await YukoCloud.db.collection('lives').doc(c).collection('sig').doc('zzz').set({want: true, ts: 1});`) === 'denied' && await rA(`await YukoCloud.db.collection('lives').doc(c).collection('sig').doc('zzz').get();`) === 'denied');
  // v2.176 สถานะออนไลน์จริง
  await A.evaluate(async () => { state.myOnline = true; await YukoCloud.presenceBeat(); });
  const pr1 = await Cdev.evaluate(async (a) => { await YukoCloud.presencePull(); const f = state.users.find(x => x.cloudUid === a); return { on: isUserOnline(f), txt: lastSeenText(f), ls: f && f.lastSeen }; }, uidA);
  ok('ออนไลน์จริง: A ส่งสัญญาณ → เพื่อน (C) เห็นออนไลน์', pr1.on && pr1.txt === 'ออนไลน์', JSON.stringify(pr1));
  const pr2 = await Cdev.evaluate(async (a) => { const f = state.users.find(x => x.cloudUid === a); f.lastSeen = Date.now() - 3 * 3600 * 1000; return { on: isUserOnline(f), txt: lastSeenText(f) }; }, uidA);
  ok('ออนไลน์จริง: เงียบเกิน 4 นาที → ออฟไลน์ + บอกว่าใช้งานเมื่อกี่ชั่วโมงที่แล้ว', !pr2.on && /3 ชั่วโมง/.test(pr2.txt), JSON.stringify(pr2));
  await A.evaluate(async () => { state.myOnline = false; await YukoCloud.presenceBeat(); });
  const pr3 = await Cdev.evaluate(async (a) => { await YukoCloud.presencePull(); const f = state.users.find(x => x.cloudUid === a); return { on: isUserOnline(f), txt: lastSeenText(f) }; }, uidA);
  ok('ออนไลน์จริง: A ซ่อนสถานะ → เพื่อนเห็นออฟไลน์', !pr3.on && pr3.txt === 'ออฟไลน์', JSON.stringify(pr3));
  await A.evaluate(() => { state.myOnline = true; });
  // v2.93.0 โทร: A วิดีโอคอลหา C → C เห็นสายเข้า → รับ → ต่อกันได้ → วางสาย
  await A.evaluate(async (c) => { const t = state.users.find(x => x.cloudUid === c); window.__callP = YukoCloud.callStart(t.id, 'video'); await window.__callP; }, uidC);
  ok('โทร: C เห็นสายเข้า (หน้าจอรับสาย)', await Cdev.waitForFunction(() => { const o = document.getElementById('callOverlay'); return o && !o.classList.contains('hidden') && !document.getElementById('callBtnAccept').classList.contains('hidden'); }, null, { timeout: 15000 }).then(() => true).catch(() => false));
  await Cdev.evaluate(() => document.getElementById('callBtnAccept').click());
  ok('โทร: รับสายแล้วทั้งสองฝั่งเชื่อมต่อกัน (WebRTC connected)', await Promise.all([A, Cdev].map(pg => pg.waitForFunction(() => { const v = document.getElementById('callRemoteVideo'); return v && v.srcObject && v.srcObject.getTracks().length > 0 && /^\d\d:\d\d$/.test(document.getElementById('callStatus').textContent) && v.videoWidth > 0; }, null, { timeout: 25000 }).then(() => true).catch(() => false))).then(r => r.every(Boolean)));
  await A.evaluate(() => document.getElementById('callBtnEnd').click());
  ok('โทร: ผู้โทรวางสาย → อีกฝั่งปิดหน้าจอสายอัตโนมัติ', await Cdev.waitForFunction(() => document.getElementById('callOverlay').classList.contains('hidden'), null, { timeout: 12000 }).then(() => true).catch(() => false));
  // โทรแล้วปฏิเสธ
  await A.evaluate(async (c) => { const t = state.users.find(x => x.cloudUid === c); await YukoCloud.callStart(t.id, 'voice'); }, uidC);
  await Cdev.waitForFunction(() => !document.getElementById('callBtnDecline').classList.contains('hidden'), null, { timeout: 15000 }).catch(() => {});
  await Cdev.evaluate(() => document.getElementById('callBtnDecline').click());
  ok('โทร: C ปฏิเสธสาย → ผู้โทรหน้าจอสายปิด', await A.waitForFunction(() => document.getElementById('callOverlay').classList.contains('hidden'), null, { timeout: 12000 }).then(() => true).catch(() => false));
  ok('Security Rules: ไม่ใช่เพื่อน โทรหากันไม่ได้', await tryD(`const me=YukoCloud.user.uid; const t=arg; await YukoCloud.db.collection('calls').add({users:[me,t].sort(),caller:me,callee:t,type:'voice',status:'ringing',ts:Date.now()});`, uidA) === 'denied');
  // v2.94.0 Story ขึ้น Cloud: A โพสต์ Story (ข้อความ+สติกเกอร์) → C (เพื่อน) เห็นในแถบ Story, D (ไม่ใช่เพื่อน) ไม่เห็น
  await A.evaluate(async () => { const cu = state.users.find(x => x.id === state.currentUserId); const n = Date.now(); state.stories.unshift({ id: 'st_' + n, v: 2, authorId: cu.id, authorName: cu.displayName, text: 'สตอรี่ทดสอบA', media: null, ov: [{ t: 'text', v: 'สตอรี่ทดสอบA', x: 50, y: 40, s: 0.08, c: '#fff' }, { t: 'sticker', v: '🔥', x: 70, y: 60, s: 0.2, c: '#fff' }], bg: 1, durationHours: 24, createdAt: n, expiresAt: n + 86400000 }); await YukoCloud.mirrorStories(); });
  ok('Story: เพื่อน (C) เห็น Story ของ A ข้ามเครื่อง พร้อมข้อความและสติกเกอร์', await Cdev.waitForFunction(() => state.stories.some(s => s.text === 'สตอรี่ทดสอบA' && s.cloud && (s.ov || []).length === 2), null, { timeout: 15000 }).then(() => true).catch(() => false));
  ok('Story: แถบ Story ของ C แสดงวงกลม Story ของ A', await Cdev.evaluate(() => { renderStoriesAndNotes(); return document.querySelectorAll('[data-view-story]').length > 0; }));
  ok('Security Rules: อ่าน Story ที่ไม่ได้อยู่ในรายชื่อผู้ชมไม่ได้', await tryD(`await YukoCloud.db.collection('stories').where('authorUid','==',arg).get();`, uidA) === 'denied');
  // v2.100.0 กลุ่มคอมมูนิตี้
  const gid = await A.evaluate(async () => { const u = YukoCloud.user.uid; const r = YukoCloud.db.collection('groups').doc(); await r.set({ name: 'กลุ่มทดสอบ', desc: 'x', privacy: 'closed', ownerUid: u, adminUids: [u], memberUids: [u], pending: [], sai: ['anime'], createdAt: Date.now() }); return r.id; });
  ok('กลุ่ม: A สร้างกลุ่มปิดได้', !!gid);
  ok('กลุ่ม Rules: คนนอกเข้ากลุ่มปิดเองไม่ได้ (เพิ่มตัวเองใน memberUids)', await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('groups').doc(arg).update({memberUids: firebase.firestore.FieldValue.arrayUnion(u)});`, gid) === 'denied');
  ok('กลุ่ม Rules: คนนอกยกตัวเองเป็นแอดมินไม่ได้', await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('groups').doc(arg).update({adminUids: firebase.firestore.FieldValue.arrayUnion(u)});`, gid) === 'denied');
  ok('กลุ่ม Rules: คนนอกโพสต์ในกลุ่มไม่ได้', await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('groups').doc(arg).collection('posts').doc(u+'_1').set({authorUid:u,ts:1,text:'x'});`, gid) === 'denied');
  ok('กลุ่ม Rules: คนนอกอ่านโพสต์กลุ่มปิดไม่ได้', await tryD(`await YukoCloud.db.collection('groups').doc(arg).collection('posts').get();`, gid) === 'denied');
  ok('กลุ่ม: D ขอเข้ากลุ่มปิด (pending) ได้', await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('groups').doc(arg).update({pending: firebase.firestore.FieldValue.arrayUnion(u)});`, gid) === 'ok');
  ok('กลุ่ม: แอดมิน (A) อนุมัติแล้ว D โพสต์ในกลุ่มได้', await (async () => {
    const uidDd = await D.evaluate(() => YukoCloud.user.uid);
    await A.evaluate(async ([g, d]) => { const F = firebase.firestore.FieldValue; await YukoCloud.db.collection('groups').doc(g).update({ pending: F.arrayRemove(d), memberUids: F.arrayUnion(d) }); }, [gid, uidDd]);
    return (await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('groups').doc(arg).collection('posts').doc(u+'_1').set({authorUid:u,ts:1,text:'สวัสดีกลุ่ม'});`, gid)) === 'ok';
  })());
  ok('กลุ่ม Rules: สมาชิก (ไม่ใช่แอดมิน) ลบสมาชิกคนอื่นไม่ได้', await tryD(`await YukoCloud.db.collection('groups').doc(arg).update({memberUids: []});`, gid) === 'denied');
  await A.evaluate(async (g) => { const u = YukoCloud.user.uid; await YukoCloud.db.collection('groups').doc(g).collection('posts').doc(u + '_e1').set({ authorUid: u, ts: 1, text: 'อีเวนต์' }); }, gid);
  const eid = await A.evaluate(() => YukoCloud.user.uid + '_e1');
  ok('กลุ่ม: สมาชิก D กดถูกใจโพสต์ได้', await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('groups').doc(arg[0]).collection('posts').doc(arg[1]).collection('likes').doc(u).set({at:1});`, [gid, eid]) === 'ok');
  ok('Note: เจ้าของเขียน notes/{uid} ของตัวเองได้ / เขียนแทนคนอื่นไม่ได้', await A.evaluate(async () => { const u = YukoCloud.user.uid; await YukoCloud.db.collection('notes').doc(u).set({ authorUid: u, text: 'hi', ts: 1, expiresAt: Date.now() + 1e6, viewers: [] }); return true; })
    && await tryD(`await YukoCloud.db.collection('notes').doc(arg).set({authorUid:YukoCloud.user.uid,text:'x',ts:1,expiresAt:1,viewers:[]});`, await A.evaluate(() => YukoCloud.user.uid)) === 'denied');
  ok('ตลาด: ลงประกาศถูกต้องได้ / ราคาติดลบหรือรูปจากที่อื่นถูกปฏิเสธ', await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('market').doc(u+'_m1').set({sellerUid:u,sellerName:'t',ts:1,title:'ชุดทดสอบ',cat:'costume',cond:'new',price:500,text:'x',imgs:['https://res.cloudinary.com/v2kacv7m/image/upload/q_auto/yuko/market/'+u+'/a'],pids:['yuko/market/'+u+'/a'],status:'open'});`, 0) === 'ok'
    && await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('market').doc(u+'_m2').set({sellerUid:u,ts:1,title:'ชุดทดสอบ',cat:'costume',cond:'new',price:-5,text:'x',imgs:[],pids:[],status:'open'});`, 0) === 'denied'
    && await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('market').doc(u+'_m3').set({sellerUid:u,ts:1,title:'ชุดทดสอบ',cat:'costume',cond:'new',price:5,text:'x',imgs:['https://evil.example/a.png'],pids:[],status:'open'});`, 0) === 'denied');
  ok('ตลาด: คนอื่นแก้/ลบประกาศของ D ไม่ได้ (A ไม่ใช่ผู้ดูแล → ยกเว้นเจ้าของระบบ)', await A.evaluate(async () => { const sn = await YukoCloud.db.collection('market').limit(5).get(); const d = sn.docs[0]; if (!d) return false; try { await d.ref.update({ price: 1 }); return false; } catch (e) { return true; } }));
  ok('Story: vurl ต้องเป็นลิงก์ Cloudinary ของเรา (ลิงก์อื่นถูกปฏิเสธ)', await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('stories').doc(u+'_s1').set({authorUid:u,viewers:[],vurl:'https://evil.example/x.mp4'});`, 0) === 'denied'
    && await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('stories').doc(u+'_s2').set({authorUid:u,viewers:[],vurl:'https://res.cloudinary.com/v2kacv7m/video/upload/x/y.mp4'});`, 0) === 'ok');
  ok('กลุ่ม: กดถูกใจแทนคนอื่นไม่ได้', await tryD(`await YukoCloud.db.collection('groups').doc(arg[0]).collection('posts').doc(arg[1]).collection('likes').doc('someoneElse').set({at:1});`, [gid, eid]) === 'denied');
  ok('กลุ่ม: สมาชิก D คอมเมนต์ได้ / ปลอมเป็นคนอื่นไม่ได้', await tryD(`const u=YukoCloud.user.uid; const c=YukoCloud.db.collection('groups').doc(arg[0]).collection('posts').doc(arg[1]).collection('comments'); await c.add({authorUid:u,ts:1,text:'ดีจ้า'});`, [gid, eid]) === 'ok'
    && await tryD(`const c=YukoCloud.db.collection('groups').doc(arg[0]).collection('posts').doc(arg[1]).collection('comments'); await c.add({authorUid:'x',ts:1,text:'ปลอม'});`, [gid, eid]) === 'denied');
  ok('กลุ่ม: แอดมิน (A) ลบโพสต์ของสมาชิกได้', await A.evaluate(async (g) => { const sn = await YukoCloud.db.collection('groups').doc(g).collection('posts').get(); for (const d of sn.docs) await d.ref.delete(); return (await YukoCloud.db.collection('groups').doc(g).collection('posts').get()).size === 0; }, gid));
  await A.evaluate(async () => { const u = YukoCloud.user.uid; await YukoCloud.db.collection('posts').doc(u + '_delt').set({ authorUid: u, ts: Date.now(), day: new Date().toISOString().slice(0, 10), privacy: 'public', viewers: [], text: 'โพสต์ทดสอบการลบ' }); });
  const delId = await A.evaluate(() => YukoCloud.user.uid + '_delt');
  ok('ลบโพสต์ Rules: สมาชิกทั่วไปลบโพสต์คนอื่นไม่ได้เด็ดขาด', await tryD(`await YukoCloud.db.collection('posts').doc(arg).delete();`, delId) === 'denied');
  ok('ความปลอดภัย Rules: ยัดรูปใหญ่เกิน 500KB ในโพสต์ไม่ได้', await A.evaluate(async () => { const u = YukoCloud.user.uid; try { await YukoCloud.db.collection('posts').doc(u + '_big').set({ authorUid: u, ts: Date.now(), day: '2026-01-01', privacy: 'public', viewers: [], text: 'x', msrc: 'a'.repeat(600000) }); return false; } catch (e) { return true; } }));
  ok('ความปลอดภัย Rules: signups เขียนได้ครั้งเดียว แก้ไม่ได้', await A.evaluate(async () => { const u = YukoCloud.user.uid; const r = YukoCloud.db.collection('signups').doc(u); try { const ex = (await r.get().catch(() => ({ exists: false }))).exists; } catch (e) {} try { await r.set({ uid: u, at: 1, method: 'password' }); } catch (e) {} try { await r.set({ uid: u, at: 2, method: 'hack' }); return false; } catch (e) { return true; } }));
  ok('ความปลอดภัย Rules: สมาชิกทั่วไปอ่านที่มาการสมัครของคนอื่นไม่ได้', await tryD(`await YukoCloud.db.collection('signups').get();`) === 'denied');
  ok('บัญชีทางการ Rules: สมาชิกทั่วไปให้เครื่องหมายตัวเอง/คนอื่นไม่ได้', await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('verified').doc(u).set({by:u,at:1,label:'x'});`) === 'denied');
  ok('บัญชีทางการ Rules: สมาชิกทั่วไปอ่านรายชื่อได้', await tryD(`await YukoCloud.db.collection('verified').get();`) === 'ok');
  const fbId = await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('feedback').doc('t1').set({uid:u,type:'bug',text:'ทดสอบแจ้งบั๊ก',ver:'x',device:'x',at:1,status:'new',note:''});`);
  ok('ข้อเสนอ: สมาชิกส่งข้อเสนอ/บั๊กได้', fbId === 'ok');
  ok('ข้อเสนอ Rules: สมาชิกทั่วไปอ่านข้อเสนอของคนอื่นทั้งหมดไม่ได้', await tryD(`await YukoCloud.db.collection('feedback').get();`) === 'denied');
  ok('ข้อเสนอ Rules: สมาชิกเปลี่ยนสถานะเองไม่ได้', await tryD(`await YukoCloud.db.collection('feedback').doc('t1').update({status:'done'});`) === 'denied');
  ok('ข้อเสนอ Rules: ส่งในนามคนอื่นไม่ได้', await tryD(`await YukoCloud.db.collection('feedback').doc('t2').set({uid:'someoneelse',type:'bug',text:'ทดสอบปลอม',at:1,status:'new'});`) === 'denied');
  ok('PDPA Rules: ลบข้อมูลที่มาการสมัครของคนอื่นไม่ได้', await tryD(`await YukoCloud.db.collection('signups').doc(arg).delete();`, uidA) === 'denied');
  ok('PDPA Rules: ลบโปรไฟล์ของคนอื่นไม่ได้', await tryD(`await YukoCloud.db.collection('users').doc(arg).delete();`, uidA) === 'denied');
  ok('รายงาน: สมาชิกส่งรายงานโพสต์/ผู้ใช้ได้', await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('feedback').add({uid:u,type:'report',text:'[สแปม] ทดสอบรายงาน',targetType:'post',targetId:'x',targetUid:arg,ver:'x',device:'',at:1,status:'new',note:''});`, uidA) === 'ok');
  ok('PDPA: ปุ่มข้อมูลของฉัน/ส่งออก/ลบบัญชี มีในหน้าโปรไฟล์', await A.evaluate(() => !!document.getElementById('btnPfMyData') && !!document.getElementById('mdExport') && !!document.getElementById('btnCloseAccount') && !!document.getElementById('caDelete')));
  ok('PDPA: ส่งออกข้อมูลของฉันสร้างไฟล์ JSON ได้', await A.evaluate(async () => { document.getElementById('btnPfMyData').click(); const dl = []; const oc = HTMLAnchorElement.prototype.click; HTMLAnchorElement.prototype.click = function () { if (this.download) dl.push(this.download); else oc.call(this); }; document.getElementById('mdExport').click(); await new Promise(r => setTimeout(r, 2500)); HTMLAnchorElement.prototype.click = oc; return dl.length === 1 && /my-data/.test(dl[0]); }));
  // v2.102.0 เพจ
  const pgid = await A.evaluate(async () => { const u = YukoCloud.user.uid; const r = YukoCloud.db.collection('pages').doc(); await r.set({ name: 'เพจทดสอบ', desc: 'x', avatar: '', ownerUid: u, adminUids: [u], followerUids: [], sai: ['music'], createdAt: Date.now() }); await r.collection('posts').doc(u + '_1').set({ authorUid: u, ts: 1, text: 'โพสต์เพจ' }); return r.id; });
  ok('เพจ: A สร้างเพจและโพสต์ในนามเพจได้', !!pgid);
  ok('เพจ: D ติดตามเพจได้', await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('pages').doc(arg).update({followerUids: firebase.firestore.FieldValue.arrayUnion(u)});`, pgid) === 'ok');
  ok('เพจ: D อ่านโพสต์เพจได้', await tryD(`await YukoCloud.db.collection('pages').doc(arg).collection('posts').get();`, pgid) === 'ok');
  ok('เพจ Rules: D โพสต์ในนามเพจไม่ได้', await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('pages').doc(arg).collection('posts').doc(u+'_1').set({authorUid:u,ts:1,text:'x'});`, pgid) === 'denied');
  ok('เพจ Rules: D ตั้งตัวเองเป็นทีมงานเพจไม่ได้', await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('pages').doc(arg).update({adminUids: firebase.firestore.FieldValue.arrayUnion(u)});`, pgid) === 'denied');
  ok('เพจ Rules: D ยัดคนอื่นเป็นผู้ติดตามไม่ได้', await tryD(`await YukoCloud.db.collection('pages').doc(arg).update({followerUids: ['x1','x2']});`, pgid) === 'denied');
  ok('เพจ Rules: D ลบเพจไม่ได้', await tryD(`await YukoCloud.db.collection('pages').doc(arg).delete();`, pgid) === 'denied');
  ok('เพจ: D เลิกติดตามได้', await tryD(`const u=YukoCloud.user.uid; await YukoCloud.db.collection('pages').doc(arg).update({followerUids: firebase.firestore.FieldValue.arrayRemove(u)});`, pgid) === 'ok');
  ok('Security Rules: ไม่ใช่เพื่อน ส่งข้อความหากันไม่ได้', await tryD(`const me=YukoCloud.user.uid; const t=arg; const pid=[me,t].sort().join('_'); await YukoCloud.db.collection('chats').doc(pid).collection('messages').add({users:[me,t].sort(),from:me,to:t,text:'x',ts:1});`, uidA) === 'denied');
  ok('Security Rules: ปลอมเป็นเพื่อน (accepted) โดยไม่มีรหัส QR ไม่ได้', await tryD(`const me=YukoCloud.user.uid; const t=arg; await YukoCloud.db.collection('friendships').doc([me,t].sort().join('_')).set({users:[me,t],from:me,to:t,status:'accepted',qr:'0123456789abcdef0123',createdAt:1,updatedAt:1});`, uidA) === 'denied');
  ok('Security Rules: อ่านความสัมพันธ์ของคนอื่นไม่ได้', await tryD(`await YukoCloud.db.collection('friendships').doc([arg[0],arg[1]].sort().join('_')).get();`, [uidA, uidC]) === 'denied');
  ok('Security Rules: ส่งคำขอในนามคนอื่นไม่ได้', await tryD(`const t=arg[0], f=arg[1]; await YukoCloud.db.collection('friendships').doc([f,t].sort().join('_')).set({users:[f,t],from:f,to:t,status:'pending',createdAt:1,updatedAt:1});`, [uidA, uidC]) === 'denied');
  ok('Security Rules: ยอมรับคำขอแทนผู้รับไม่ได้ (ผู้ส่งกด accept เอง)', await (async () => {
    await D.evaluate(async t => { const me = YukoCloud.user.uid; await YukoCloud.db.collection('friendships').doc([me, t].sort().join('_')).set({ users: [me, t], from: me, to: t, status: 'pending', createdAt: 1, updatedAt: 1 }); }, uidA);
    return (await tryD(`const me=YukoCloud.user.uid; await YukoCloud.db.collection('friendships').doc([me,arg].sort().join('_')).update({status:'accepted',updatedAt:2});`, uidA)) === 'denied';
  })());
  // v2.86.0 บั๊กจริง: อีเมลเดียวกันบน iPad ที่มีบัญชีชื่อ "พี่แบงค์" ค้างในเครื่อง → ต้องได้ชื่อจริงจาก Cloud
  const P1 = await device('iPhone');
  await register(P1, 'โนวา ทาบี', 'novat', 'nt@example.com');
  await waitLinked(P1);
  const P2 = await device('iPad');
  await P2.evaluate(async () => {
    state.users.push({ id: 'u_old_ipad', username: 'novat', displayName: 'พี่แบงค์', email: 'nt@example.com', pwHash: await hashPassword('pass1234'), nameUpdatedAt: Date.now() + 60000, role: 'member', perms: defaultPermsForRole('member') });
    saveState();
    openAuthModal(); document.getElementById('loginUsername').value = 'nt@example.com'; document.getElementById('loginPassword').value = 'pass1234'; document.getElementById('loginForm').requestSubmit();
  });
  await waitLinked(P2);
  await P2.waitForTimeout(1500);
  const ipadName = await P2.evaluate(() => ({ u: state.users.find(x => x.id === state.currentUserId).displayName, s: state.settings.userName }));
  ok('iPad ล็อกอินอีเมลเดียวกัน ได้ชื่อจริง ไม่ใช่ "พี่แบงค์"', ipadName.u === 'โนวา ทาบี' && ipadName.s === 'โนวา ทาบี', JSON.stringify(ipadName));
  ok('Cloud ไม่ถูกเขียนทับเป็น "พี่แบงค์"', await P1.evaluate(async () => (await YukoCloud.db.collection('users').doc(YukoCloud.user.uid).get()).data().displayName) === 'โนวา ทาบี');
  await P1.evaluate(async () => { applyPermanentDisplayName('นากาโนะ'); saveState(); await YukoCloud.pushNow(); });
  ok('เปลี่ยนชื่อที่ iPhone แล้ว iPad เปลี่ยนตามเอง (realtime)', await P2.waitForFunction(() => state.users.find(x => x.id === state.currentUserId).displayName === 'นากาโนะ', null, { timeout: 10000 }).then(() => true).catch(() => false));
  // v2.88.1 เครื่องที่ล็อกอินค้าง (ยังไม่ผูก Cloud, รหัสในเครื่องต่างจาก Cloud) → แถบเตือน + ซิงก์ด้วยรหัสผ่าน
  await P1.evaluate(async () => { const u = state.users.find(x => x.id === state.currentUserId); u.avatar = 'data:image/png;base64,AVATAR_IPHONE'; u.coverPhoto = 'data:image/png;base64,COVER_IPHONE'; u.bio = 'ไบโอจาก iPhone'; saveState(); await YukoCloud.pushNow(); await new Promise(r => setTimeout(r, 200)); await YukoCloud.pushNow(); });
  const P3 = await device('iPad2');
  await P3.evaluate(async () => {
    state.users.push({ id: 'u_stale', username: 'novat', displayName: 'พี่แบงค์', email: 'nt@example.com', pwHash: await hashPassword('localonly'), avatar: 'data:image/png;base64,OLD', role: 'member', perms: defaultPermsForRole('member') });
    openAuthModal(); document.getElementById('loginUsername').value = 'novat'; document.getElementById('loginPassword').value = 'localonly'; document.getElementById('loginForm').requestSubmit();
  });
  await P3.waitForTimeout(2500);
  await P3.evaluate(() => switchTab('menu'));
  ok('เครื่องที่ยังไม่ซิงก์ เห็นแถบเตือนในเมนู', await P3.waitForFunction(() => !document.getElementById('menuCloudWarn').classList.contains('hidden'), null, { timeout: 8000 }).then(() => true).catch(() => false));
  await P3.evaluate(() => { document.getElementById('menuCloudWarn').click(); document.getElementById('cloudLinkPassword').value = 'pass1234'; document.getElementById('btnCloudLinkPw').click(); });
  const synced = await P3.waitForFunction(() => { const u = state.users.find(x => x.id === state.currentUserId); return u && u.cloudUid && u.displayName === 'นากาโนะ'; }, null, { timeout: 12000 }).then(() => true).catch(() => false);
  ok('กดซิงก์ด้วยรหัสผ่าน → ชื่อตรงกับ iPhone', synced, await P3.evaluate(() => document.getElementById('cloudLinkMsg').textContent));
  const p3 = await P3.evaluate(() => { const u = state.users.find(x => x.id === state.currentUserId); return { id: u.id, sc: (state.settings.userCover || '').slice(0, 30), cvts: u.coverUpdatedAt, fp: u._fp, av: u.avatar, cv: u.coverPhoto || state.settings.userCover, bio: u.bio, hidden: document.getElementById('cloudLinkBox').classList.contains('hidden') }; });
  ok('รูปโปรไฟล์ / รูปปก / คำแนะนำตัว ตรงกับ iPhone', /AVATAR_IPHONE/.test(p3.av) && /COVER_IPHONE/.test(p3.cv || '') && p3.bio === 'ไบโอจาก iPhone', JSON.stringify(p3).slice(0, 200) + ' P1cloud:' + await P1.evaluate(async () => { const d = (await YukoCloud.db.collection('users').doc(YukoCloud.user.uid).get()).data(); const u = state.users.find(x => x.id === state.currentUserId); return JSON.stringify({ keys: Object.keys(d), cover: (d.cover || '').slice(0, 40), local: (u.coverPhoto || '').slice(0, 40), err: YukoCloud.lastSyncError }); }));
  ok('ซิงก์แล้วแถบเตือนหายไป', p3.hidden);
  await P3.evaluate(async () => { const u = state.users.find(x => x.id === state.currentUserId); u.avatar = 'data:image/png;base64,AVATAR_IPAD_NEW'; state.settings.userAvatar = u.avatar; saveState(); await YukoCloud.pushNow(); });
  ok('เปลี่ยนรูปที่ iPad → iPhone เปลี่ยนตาม', await P1.waitForFunction(() => /AVATAR_IPAD_NEW/.test(state.users.find(x => x.id === state.currentUserId).avatar || ''), null, { timeout: 10000 }).then(() => true).catch(() => false), await P3.evaluate(async () => { const u = state.users.find(x => x.id === state.currentUserId); const d = (await YukoCloud.db.collection('users').doc(YukoCloud.user.uid).get()).data(); return JSON.stringify({ l: u.avatar.slice(-12), lts: u.avatarUpdatedAt, fp: u._fp, c: d.avatar.slice(-12), cts: d.avatarUpdatedAt, err: YukoCloud.lastSyncError }); }) + ' P1:' + await P1.evaluate(() => { const u = state.users.find(x => x.id === state.currentUserId); return JSON.stringify({ l: (u.avatar || '').slice(-12), lts: u.avatarUpdatedAt, s: (state.settings.userAvatar || '').slice(-12) }); }));

  // v2.87.0 จัดการผู้ใช้ทั้งระบบ
  const OWNER = await A.evaluate(() => OWNER_EMAIL);
  const O = await device('Owner');
  O.on('dialog', d => d.accept());
  const ownerUid = await O.evaluate(async em => { const c = await YukoCloud.auth.createUserWithEmailAndPassword(em, 'ownerpw1'); const id = c.user.uid; await YukoCloud.auth.signOut(); return id; }, OWNER);
  await fetch('http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/projects/demo-yuko/accounts:update', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer owner' }, body: JSON.stringify({ localId: ownerUid, emailVerified: true }) });
  await O.evaluate(em => { openAuthModal(); document.getElementById('loginUsername').value = em; document.getElementById('loginPassword').value = 'ownerpw1'; document.getElementById('loginForm').requestSubmit(); }, OWNER);
  await waitLinked(O);
  ok('เจ้าของ (อีเมลยืนยันแล้ว) ได้บทบาท 👑 เจ้าของ', await O.waitForFunction(() => YukoCloud.myRole === 'owner', null, { timeout: 10000 }).then(() => true).catch(() => false), await O.evaluate(() => YukoCloud.myRole));
  ok('ปุ่ม "จัดการผู้ใช้ทั้งระบบ" แสดงให้เจ้าของ', await O.evaluate(() => !document.getElementById('btnOpenCloudAdmin').classList.contains('hidden')));
  ok('สมาชิกทั่วไปไม่เห็นปุ่มจัดการผู้ใช้', await D.evaluate(() => document.getElementById('btnOpenCloudAdmin').classList.contains('hidden')));
  await O.evaluate(() => YukoCloud.openAdminPanel());
  await O.waitForSelector('[data-adm-role]', { timeout: 10000 });
  const uidD = await D.evaluate(() => YukoCloud.user.uid);
  ok('หน้าจัดการเห็นสมาชิกทั้งระบบ', await O.evaluate(() => document.querySelectorAll('#cloudAdminList > div').length) >= 4);
  const setRole = (uid, role) => O.evaluate(([uid, role]) => { const sel = document.querySelector(`[data-adm-role="${uid}"]`); sel.value = role; sel.dispatchEvent(new Event('change', { bubbles: true })); }, [uid, role]);
  await setRole(uidD, 'admin');
  ok('แต่งตั้ง D เป็นแอดมิน → เครื่อง D เปลี่ยนทันที', await D.waitForFunction(() => YukoCloud.myRole === 'admin' && !document.getElementById('btnOpenCloudAdmin').classList.contains('hidden'), null, { timeout: 10000 }).then(() => true).catch(() => false));
  ok('ลบโพสต์ Rules: แอดมินลบโพสต์ของคนอื่นได้', await tryD(`await YukoCloud.db.collection('posts').doc(arg).delete();`, delId) === 'ok');
  await O.waitForTimeout(800);
  await setRole(uidC, 'suspended');
  await O.waitForSelector('#modDlg', { timeout: 5000 });
  await O.evaluate(() => { document.getElementById('modAct').value = '-1'; document.getElementById('modReason').value = 'ทดสอบระงับ'; document.getElementById('modOk').click(); });
  ok('ระงับ C → C โพสต์ไม่ได้', await Cdev.waitForFunction(() => YukoCloud.myRole === 'suspended' && !yukoCan('post'), null, { timeout: 10000 }).then(() => true).catch(() => false));
  ok('C ที่ถูกระงับกดโพสต์แล้วโพสต์ไม่ขึ้น', await Cdev.evaluate(async () => { switchTab && switchTab('feed'); const n = (state.feedPosts || []).length; const i = document.getElementById('feedComposerInput'); if (i) i.value = 'ทดสอบโพสต์ตอนถูกระงับ'; document.getElementById('btnPublishFeedPost')?.click(); await new Promise(r => setTimeout(r, 400)); return (state.feedPosts || []).length === n; }));
  // v2.110.0 ระงับ/แบน บังคับที่ Rules
  const POSTSRC = `const u=YukoCloud.user.uid; await YukoCloud.db.collection('posts').doc(u+'_mod'+Date.now()).set({authorUid:u,ts:Date.now(),day:'2026-01-01',privacy:'public',viewers:[],text:'ทดสอบ'});`;
  ok('ระงับ Rules: C ที่ถูกระงับ (ไม่กำหนดวัน) เขียนโพสต์ลง Cloud ไม่ได้', await Cdev.evaluate(async (src) => { try { await (new Function('return (async()=>{' + src + '})()'))(); return false; } catch (e) { return true; } }, POSTSRC));
  await O.evaluate(async (uid) => { await YukoCloud.db.collection('roles').doc(uid).set({ role: 'suspended', suspendedUntil: Date.now() - 60000, reason: 'ทดสอบหมดอายุ', updatedBy: YukoCloud.user.uid, updatedAt: Date.now() }); }, uidC);
  ok('ระงับ Rules: ระงับที่หมดอายุแล้ว C เขียนโพสต์ได้อีก', await Cdev.evaluate(async (src) => { try { await (new Function('return (async()=>{' + src + '})()'))(); return true; } catch (e) { return false; } }, POSTSRC));
  await O.evaluate(async (uid) => { await YukoCloud.db.collection('roles').doc(uid).set({ role: 'banned', suspendedUntil: 0, reason: 'ทดสอบแบน', updatedBy: YukoCloud.user.uid, updatedAt: Date.now() }); }, uidC);
  ok('แบน Rules: C ที่ถูกแบนเขียนโพสต์ไม่ได้', await Cdev.evaluate(async (src) => { await new Promise(r => setTimeout(r, 1500)); try { await (new Function('return (async()=>{' + src + '})()'))(); return false; } catch (e) { return true; } }, POSTSRC));
  ok('แบน: C เห็นหน้าล็อกบัญชีถูกแบน', await Cdev.waitForFunction(() => !!document.getElementById('banLock'), null, { timeout: 8000 }).then(() => true).catch(() => false));
  await O.evaluate(async (uid) => { await YukoCloud.db.collection('roles').doc(uid).set({ role: 'member', updatedBy: YukoCloud.user.uid, updatedAt: Date.now() }); }, uidC);
  ok('ปลดโทษ: ล็อกหายและ C กลับมาโพสต์ได้', await Cdev.waitForFunction(() => !document.getElementById('banLock'), null, { timeout: 8000 }).then(() => true).catch(() => false));
  const tryP = (p, src, arg) => p.evaluate(async ([src, arg]) => { try { await (new Function('arg', 'return (async()=>{' + src + '})()'))(arg); return 'ok'; } catch (e) { return 'denied'; } }, [src, arg]);
  const W = `await YukoCloud.db.collection('roles').doc(arg[0]).set({ role: arg[1], updatedBy: YukoCloud.user.uid, updatedAt: Date.now() });`;
  ok('Security Rules: สมาชิกตั้งตัวเองเป็นแอดมินไม่ได้', await tryP(P1, W, [await P1.evaluate(() => YukoCloud.user.uid), 'admin']) === 'denied');
  ok('Security Rules: แอดมินแต่งตั้งแอดมินคนอื่นไม่ได้', await tryP(D, W, [uidA, 'admin']) === 'denied');
  ok('Security Rules: แอดมินแก้บทบาทเจ้าของไม่ได้', await tryP(D, W, [ownerUid, 'suspended']) === 'denied');
  ok('Security Rules: แอดมินตั้งผู้ดูแลได้', await tryP(D, W, [uidC, 'moderator']) === 'ok');
  ok('Security Rules: สมาชิกอ่านบันทึกการแต่งตั้งไม่ได้', await tryP(P1, `await YukoCloud.db.collection('adminLog').limit(1).get();`, null) === 'denied');
  // v2.88.2 iPad กดปุ่ม Google ทางสำรอง (GIS) → ต้องเข้าบัญชี Cloud เดียวกัน ชื่อไม่เป็น "พี่แบงค์"
  await O.evaluate(async () => { applyPermanentDisplayName('Nakano Tabasa'); saveState(); await YukoCloud.pushNow(); });
  const O2 = await device('OwnerIPad');
  const o2 = await O2.evaluate(async (em) => {
    const seed = state.users.find(x => x.id === 'u_nakanochan'); seed.displayName = 'พี่แบงค์'; seed.nameUpdatedAt = Date.now() + 60000;
    linkOrLoginExternalAccount({ provider: 'google', providerId: 'g-owner-1', email: em, name: 'Google Name', avatar: '', linkCurrent: false });
    const ok = await YukoCloud.linkCurrentWithGoogleToken({ idToken: JSON.stringify({ sub: 'g-owner-1', email: em, email_verified: true, name: 'Google Name' }) }, 'Google Name');
    await new Promise(r => setTimeout(r, 1500));
    const u = state.users.find(x => x.id === state.currentUserId);
    return { ok, name: u.displayName, uid: YukoCloud.user && YukoCloud.user.uid, err: YukoCloud.lastSyncError };
  }, OWNER);
  ok('ปุ่ม Google ทางสำรองเข้าบัญชี Cloud เดียวกับเครื่องแรก', o2.ok && o2.uid === ownerUid, JSON.stringify(o2) + ' owner=' + ownerUid);
  ok('iPad ได้ชื่อ Nakano Tabasa ไม่ใช่ "พี่แบงค์"', o2.name === 'Nakano Tabasa', JSON.stringify(o2));
  // v2.88.4 Cloud ค้างชื่อ "พี่แบงค์" (เวลาใหม่กว่า) → เครื่องที่มีชื่อจริงต้องไม่ถูกทับ และส่งชื่อจริงกลับขึ้นไป
  await O.evaluate(async () => { await YukoCloud.db.collection('users').doc(YukoCloud.user.uid).set({ displayName: 'พี่แบงค์', nameUpdatedAt: Date.now() + 999999, username: state.users.find(x => x.id === state.currentUserId).username }, { merge: true }); });
  await O.waitForTimeout(1500);
  await O.evaluate(async () => { await YukoCloud.pushNow(); });
  const o3 = await O.evaluate(async () => ({ local: state.users.find(x => x.id === state.currentUserId).displayName, cloud: (await YukoCloud.db.collection('users').doc(YukoCloud.user.uid).get()).data().displayName }));
  ok('ชื่อ "พี่แบงค์" บน Cloud ไม่ทับชื่อจริง และชื่อจริงกลับขึ้น Cloud', o3.local === 'Nakano Tabasa' && o3.cloud === 'Nakano Tabasa', JSON.stringify(o3));

  // v2.88.3 เจ้าของขอให้สมาชิกเปลี่ยนชื่อ/ยูสเซอร์เนม/รูป
  const uidP1 = await P1.evaluate(() => YukoCloud.user.uid);
  await O.evaluate(() => YukoCloud.openAdminPanel());
  await O.waitForSelector(`[data-adm-rename="${uidP1}"]`, { timeout: 10000 });
  await O.evaluate(uid => document.querySelector(`[data-adm-rename="${uid}"]`).click(), uidP1);
  ok('สมาชิกที่ถูกขอ ขึ้นหน้าให้ตั้งชื่อ/รูปใหม่', await P1.waitForFunction(() => !document.getElementById('forceRenameModal').classList.contains('hidden'), null, { timeout: 12000 }).then(() => true).catch(() => false));
  await P1.evaluate(() => { document.getElementById('frName').value = 'พี่แบงค์ตัวจริง'; document.getElementById('frUsername').value = 'nova_new'; });
  await P1.setInputFiles('#frAvatarFile', { name: 'a.png', mimeType: 'image/png', buffer: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64') });
  await P1.waitForTimeout(500);
  await P1.waitForFunction(() => { const m = document.getElementById('imgCropModal'); const i = m && m.querySelector('img'); return i && i.naturalWidth > 0; }, null, { timeout: 8000 }).catch(() => {}); await P1.evaluate(() => document.querySelector('#imgCropModal [data-crop="ok"]')?.click()); await P1.waitForTimeout(2500); // v2.90 หน้าจัดตำแหน่งรูป
  await P1.evaluate(() => document.getElementById('btnFrSave').click());
  ok('ตั้งชื่อเลียนแบบเจ้าของไม่ได้', /สงวน/.test(await P1.evaluate(() => document.getElementById('frMsg').textContent)));
  await P1.evaluate(() => { document.getElementById('frName').value = 'โนวาใหม่'; document.getElementById('btnFrSave').click(); });
  const fr = await P1.waitForFunction(() => document.getElementById('forceRenameModal').classList.contains('hidden'), null, { timeout: 10000 }).then(() => true).catch(() => false);
  const frCloud = await P1.evaluate(async () => { await YukoCloud.pushNow(); const d = (await YukoCloud.db.collection('users').doc(YukoCloud.user.uid).get()).data(); const c = await YukoCloud.db.collection('usernames').doc('nova_new').get(); return { name: d.displayName, un: d.username, av: (d.avatar || '').slice(0, 15), claim: c.exists && c.data().uid === YukoCloud.user.uid }; });
  ok('บันทึกชื่อ/ยูสเซอร์เนม/รูปใหม่ขึ้น Cloud', fr && frCloud.name === 'โนวาใหม่' && frCloud.un === 'nova_new' && /^data:image/.test(frCloud.av) && frCloud.claim, JSON.stringify(frCloud) + ' ' + await P1.evaluate(() => document.getElementById('frMsg').textContent));
  ok('สมัครด้วยชื่อ "พี่แบงค์" ไม่ได้', await (async () => { const X = await device('X'); await register(X, 'พี่แบงค์', 'fakebank', 'fake@example.com'); await X.waitForTimeout(1500); return X.evaluate(() => !state.users.some(u => u.username === 'fakebank')); })());
  // v2.160 เจ้าของลบ/ถูกแตะโดยแอดมินไม่ได้
  await O.evaluate(async () => { const u = YukoCloud.user.uid; await YukoCloud.db.collection('posts').doc(u + '_own1').set({ authorUid: u, ts: Date.now(), day: new Date().toISOString().slice(0, 10), privacy: 'public', viewers: [], text: 'โพสต์เจ้าของ' }); await YukoCloud.db.collection('posts').doc(u + '_own1').collection('comments').doc('c1').set({ authorUid: u, ts: Date.now(), text: 'คอมเมนต์เจ้าของ' }); });
  ok('เจ้าของ: แอดมินลบโพสต์เจ้าของไม่ได้', await tryP(D, `await YukoCloud.db.collection('posts').doc(arg+'_own1').delete();`, ownerUid) === 'denied');
  ok('เจ้าของ: แอดมินลบคอมเมนต์เจ้าของไม่ได้', await tryP(D, `await YukoCloud.db.collection('posts').doc(arg+'_own1').collection('comments').doc('c1').delete();`, ownerUid) === 'denied');
  ok('เจ้าของ: แอดมินแบนเจ้าของไม่ได้', await tryP(D, W, [ownerUid, 'banned']) === 'denied');
  ok('เจ้าของ: เจ้าของลบโพสต์ตัวเองได้', await tryP(O, `await YukoCloud.db.collection('posts').doc(arg+'_own1').delete();`, ownerUid) === 'ok');
  ok('เจ้าของเห็นบันทึกการแต่งตั้ง', await O.evaluate(async () => (await YukoCloud.db.collection('adminLog').get()).size) >= 2);
  await Cdev.evaluate(() => performUserLogout());
  ok('ออกจากระบบแล้วออกจาก Cloud ด้วย', await Cdev.waitForFunction(() => !YukoCloud.user, null, { timeout: 8000 }).then(() => true).catch(() => false));
  // v2.90.4 ค้นหาเพื่อนบน Cloud ด้วยชื่อ / @username (คนละเครื่อง)
  const srch = await A.evaluate(async () => {
    const byName = (await YukoCloud.searchPeople('โนวาใ')).map(u => u.username);
    const byUser = (await YukoCloud.searchPeople('@nova_')).map(u => u.username);
    return { byName, byUser };
  });
  ok('ค้นหาเพื่อนบน Cloud ด้วยชื่อและ @username เจอคนที่อยู่คนละเครื่อง', srch.byName.includes('nova_new') && srch.byUser.includes('nova_new'), JSON.stringify(srch));
  const sug = await A.evaluate(async () => { state.users = state.users.filter(u => u.username !== 'nova_new' && u.username !== 'novat'); await YukoCloud.loadSuggestions(true); return state.users.filter(u => u.cloudUid && u.id !== state.currentUserId).map(u => u.username); });
  ok('คนที่คุณอาจรู้จัก ดึงสมาชิกจาก Cloud (รวมคนที่ไม่เคยเจอในเครื่อง)', sug.includes('nova_new'), JSON.stringify(sug));
  // v2.163 ผลงานคอสเพลย์ (cosworks)
  const CL = 'https://res.cloudinary.com/v2kacv7m';
  const wkSrc = `const u=YukoCloud.user.uid; await YukoCloud.db.collection('cosworks').doc(u+'_'+arg.id).set(Object.assign({authorUid:u,authorName:'ทดสอบ',ts:Date.now(),title:'ผลงานทดสอบ',character:'Mikasa',text:'x',kind:'album',urls:[arg.v,arg.i],kinds:['video','image'],coverIdx:0,poster:arg.po,n:2}, arg.extra||{}));`;
  const good = { id: 'w1', v: CL + '/video/upload/vc_h264/abc.mp4', i: CL + '/image/upload/q_auto/def', po: CL + '/video/upload/so_0/abc.jpg' };
  ok('ผลงาน Rules: สมาชิกลงอัลบั้ม (คลิปเป็นปก + รูป) ได้', await tryP(P1, wkSrc, good) === 'ok');
  ok('ผลงาน Rules: ลิงก์นอก Cloudinary ถูกปฏิเสธ', await tryP(P1, wkSrc, { ...good, id: 'w2', i: 'https://evil.example/a.png' }) === 'denied');
  ok('ผลงาน Rules: ปกชี้เกินจำนวนไฟล์ / คีย์แปลกปลอมถูกปฏิเสธ', await tryP(P1, wkSrc, { ...good, id: 'w3', extra: { coverIdx: 5 } }) === 'denied' && await tryP(P1, wkSrc, { ...good, id: 'w4', extra: { evil: 1 } }) === 'denied');
  ok('ผลงาน Rules: โพสต์แทนคนอื่นไม่ได้', await tryP(P1, `await YukoCloud.db.collection('cosworks').doc(arg[0]+'_zz').set({authorUid:arg[0],authorName:'x',ts:1,title:'ปลอม',kind:'single',urls:[arg[1]],kinds:['image'],coverIdx:0,poster:'',n:1});`, [uidA, CL + '/image/upload/x']) === 'denied');
  await tryP(O, wkSrc.replace(/'ทดสอบ'/, "'เจ้าของ'"), { ...good, id: 'ow1' });
  ok('ผลงาน Rules: สมาชิกอื่นลบผลงานคนอื่นไม่ได้', await tryP(A, `await YukoCloud.db.collection('cosworks').doc(arg).delete();`, uidP1 + '_w1') === 'denied');
  ok('ผลงาน Rules: แอดมินลบผลงานเจ้าของไม่ได้', await tryP(D, `await YukoCloud.db.collection('cosworks').doc(arg).delete();`, ownerUid + '_ow1') === 'denied');
  await A.evaluate(() => document.getElementById('btnOpenCosplay')?.click());
  const gal = await A.waitForSelector('[data-cpwork]', { timeout: 8000 }).then(() => true).catch(() => false);
  ok('ผลงาน: แกลเลอรีแสดงการ์ดผลงาน และปกเป็นคลิป', gal && await A.evaluate(() => !!document.querySelector('#cpBody video[data-cpvid]') && /📚/.test(document.querySelector('[data-cpwork]').textContent)));
  await A.evaluate(() => document.querySelector('[data-cpwork]').click());
  ok('ผลงาน: เปิดดูอัลบั้ม มีคลิป+รูป และปุ่มรายงาน', await A.evaluate(() => { const d = document.getElementById('cpWorkDlg'); return !!d && d.querySelectorAll('video').length === 1 && d.querySelectorAll('img').length === 1 && !!d.querySelector('[data-report^="cosw|"]'); }));
  await A.evaluate(() => { document.querySelector('[data-cpwclose]')?.click(); document.getElementById('cpClose')?.click(); });
  ok('ผลงาน Rules: แอดมินลบผลงานสมาชิกได้ / เจ้าของผลงานลบเองได้', await tryP(D, `await YukoCloud.db.collection('cosworks').doc(arg).delete();`, uidP1 + '_w1') === 'ok');
  // v2.167 อัลบั้มในโพสต์ (mitems)
  const alb = (extra) => `const u=YukoCloud.user.uid; await YukoCloud.db.collection('posts').doc(u+'_alb'+arg.id).set(Object.assign({authorUid:u,ts:Date.now(),day:new Date().toISOString().slice(0,10),privacy:'public',viewers:[],text:'อัลบั้ม',mtype:'album',msrc:'data:image/png;base64,AAAA',mitems:['data:image/png;base64,AAAA','data:image/png;base64,BBBB'],mlayout:'grid'}, ${extra}));`;
  ok('โพสต์อัลบั้ม Rules: mitems ≤4 รูปขึ้นได้', await tryP(P1, alb('{}'), { id: 1 }) === 'ok');
  ok('โพสต์อัลบั้ม Rules: 5 รูป / รูปใหญ่เกิน 200KB ถูกปฏิเสธ', await tryP(P1, alb("{mitems:['a','b','c','d','e']}"), { id: 2 }) === 'denied' && await tryP(P1, alb("{mitems:['x'.repeat(250000)]}"), { id: 3 }) === 'denied');
  // v2.161 ดำเนินการกับรายงาน
  const p1uid = await P1.evaluate(() => YukoCloud.user.uid);
  await P1.evaluate(async (t) => { await YukoCloud.db.collection('feedback').add({ uid: YukoCloud.user.uid, type: 'report', text: '[สแปม] ทดสอบรายงาน — x', targetType: 'user', targetId: '', targetUid: t, ver: 'x', device: '', at: Date.now(), status: 'new', note: '' }); }, uidA);
  await O.evaluate(() => document.getElementById('btnAdminFeedback').click());
  const hasAct = await O.waitForSelector('[data-fbact]', { timeout: 8000 }).then(() => true).catch(() => false);
  ok('รายงาน: เจ้าของเห็นปุ่ม ดำเนินการ', hasAct);
  if (hasAct) {
    await O.evaluate(() => document.querySelector('[data-fbact]').click());
    await O.selectOption('#raAct', 'sus'); await O.fill('#raNum', '5'); await O.selectOption('#raUnit', '60000'); await O.fill('#raReason', 'ทดสอบ');
    await O.evaluate(() => document.getElementById('raOk').click());
    await O.waitForFunction(() => !document.getElementById('repActDlg'), null, { timeout: 8000 }).catch(() => {});
    const rr = await O.evaluate(async (t) => { const r = await YukoCloud.db.collection('roles').doc(t).get(); const f = await YukoCloud.db.collection('feedback').where('type', '==', 'report').get(); return { role: r.exists && r.data().role, left: f.docs.filter(d => String(d.data().text).includes('ทดสอบรายงาน — x')).length, until: r.exists && r.data().suspendedUntil - Date.now(), ui: document.querySelectorAll('[data-fbact]').length }; }, uidA);
    ok('รายงาน: กดระงับ 5 นาที → บัญชีถูกระงับ + รายงานหายทันที', rr.role === 'suspended' && rr.until > 200000 && rr.until < 400000 && rr.left === 0, JSON.stringify(rr));
  }
  ok('ไม่มี JavaScript error', errors.length === 0, errors.slice(0, 3).join(' | '));

  await browser.close(); srv.close();
  let fail = 0;
  for (const r of results) { console.log(`${r.pass ? 'PASS' : 'FAIL'}  ${r.name}${r.info && !r.pass ? '  → ' + r.info : ''}`); if (!r.pass) fail++; }
  console.log(`\n${results.length - fail}/${results.length} passed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
