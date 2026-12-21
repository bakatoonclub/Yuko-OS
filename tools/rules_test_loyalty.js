// ทดสอบกฎ loyalty/referrals/refPaid กับ Firestore Emulator
// รัน: /tmp/yfb/node_modules/.bin/firebase emulators:exec --only firestore --project demo-yuko "node tools/rules_test_loyalty.js"
// เตรียม: npm i --prefix /tmp/yfb firebase-tools@14 @firebase/rules-unit-testing@4 firebase@11.10.0
const { initializeTestEnvironment, assertFails, assertSucceeds } = require('/tmp/yfb/node_modules/@firebase/rules-unit-testing');
const fs = require('fs'); const path = require('path');
const { doc, setDoc, updateDoc, getDoc, writeBatch, serverTimestamp } = require('/tmp/yfb/node_modules/firebase/firestore');
let pass = 0, fail = 0; const ok = (n, c) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n); };
const day = () => Math.floor(Date.now() / 86400000);
const base = (o) => Object.assign({ lp: 10, days: 1, streak: 1, last: day(), act: 0, acts: 0, age: 0, joined: new Date(), taken: 0, welcome: false, refN: 0, refRw: 0, refM: 0, refMRw: 0, refLast: '', ts: 1 }, o || {});
(async () => {
  const env = await initializeTestEnvironment({ projectId: 'demo-yuko', firestore: { rules: fs.readFileSync(path.join(__dirname, '..', 'firestore.rules'), 'utf8'), host: '127.0.0.1', port: 8080 } });
  const mkc = (u) => env.authenticatedContext(u, { email: u.toLowerCase() + '@x.com', email_verified: true }).firestore();
  const Yc = mkc('Y'), Cc = mkc('C');
  const A = env.authenticatedContext('A', { email: 'a@x.com', email_verified: true }).firestore(), B = env.authenticatedContext('B', { email: 'b@x.com', email_verified: true }).firestore();
  const ref = (db, c, id) => doc(db, c, id);
  // create: joined ต้องเป็นเวลาเซิร์ฟเวอร์ (ส่งเวลาปัจจุบัน ต้องเท่ากับ request.time → ปกติไม่เท่า) จึงทดสอบเคส create ผ่าน seed แล้วทดสอบ update
  ok('สร้างโดยตั้ง lp สูงเกิน ถูกปฏิเสธ', await assertFails(setDoc(ref(A, 'loyalty', 'A'), base({ lp: 9999 }))).then(() => true, () => false));
  const yes = async (n, p) => ok(n, await p.then(() => true, () => false)); const no = async (n, p) => ok(n, await p.then(() => false, () => true));
  const Dc = mkc('D');
  await yes('สมาชิกใหม่ D สร้างเอกสารครั้งแรก (วันนี้ +10)', setDoc(doc(Dc, 'loyalty', 'D'), Object.assign(base({ joined: serverTimestamp() }), { lp: 10 })));
  await no('สร้างโดยแอบใส่ joined ย้อนหลัง', setDoc(doc(mkc('E'), 'loyalty', 'E'), base({ joined: new Date(Date.now() - 99 * 86400000) })));
  await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); await setDoc(doc(d, 'loyalty', 'A'), base({ joined: new Date(Date.now() - 70 * 86400000) })); await setDoc(doc(d, 'loyalty', 'B'), base({ joined: new Date(Date.now() - 5 * 86400000), days: 4, acts: 20, lp: 60, act: 20 })); await setDoc(doc(d, 'loyalty', 'Y'), base({ last: day() - 1, streak: 6, days: 6, lp: 100, joined: new Date(Date.now() - 70 * 86400000) })); });
  const upd = (db, id, o) => updateDoc(doc(db, 'loyalty', id), Object.assign({ ts: 2 }, o));
  await yes('ปฏิสัมพันธ์ +5 LP ในวันเดียวกัน', upd(A, 'A', { lp: 15, act: 5, acts: 5 }));
  await no('โกง: เพิ่ม lp 500 ครั้งเดียว', upd(A, 'A', { lp: 515 }));
  await no('โกง: act เกิน 60', upd(A, 'A', { lp: 100, act: 61, acts: 61 }));
  await no('ลด lp ไม่ได้', upd(A, 'A', { lp: 5, act: 0, acts: 0 }));
  await no('แก้ไขคะแนนคนอื่นไม่ได้', upd(B, 'A', { lp: 20, act: 10, acts: 10 }));
  await yes('รับ RW ตามสิทธิ์ (lp/10)', upd(A, 'A', { taken: 1 }));
  await no('รับ RW เกินสิทธิ์', upd(A, 'A', { taken: 50 }));
  await yes('เข้าวันใหม่ (สตรีค 7 → +60 LP)', upd(Yc, 'Y', { last: day(), days: 7, streak: 7, lp: 160, act: 0, acts: 0, age: 2 - 2 }));
  await no('เข้าวันใหม่ แต่โกง lp +1000', upd(Yc, 'Y', { last: day(), days: 7, streak: 7, lp: 1100, act: 0, acts: 0 }));
  // ชวนเพื่อน
  await yes('ผู้ใช้ใหม่ C สร้าง referrals ชี้ A', setDoc(doc(Cc, 'referrals', 'C'), { by: 'A', ts: 1 }));
  await no('บัญชีที่ใช้มาหลายวัน (B) สร้าง referrals ไม่ได้', setDoc(doc(B, 'referrals', 'B'), { by: 'A', ts: 1 }));
  await env.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), 'referrals', 'B'), { by: 'A', ts: 1 }); });
  await no('ชวนตัวเองไม่ได้', setDoc(doc(A, 'referrals', 'A'), { by: 'A', ts: 1 }));
  await no('แก้ referrals ไม่ได้', updateDoc(doc(B, 'referrals', 'B'), { by: 'C' }));
  const pay = (db, uid, inv, n, rw, extra) => { const b = writeBatch(db); b.set(doc(db, 'refPaid', inv), { by: uid, ts: 1 }); b.update(doc(db, 'loyalty', uid), Object.assign({ refN: n + 1, refRw: rw, refD: day(), refDN: n + 1, refLast: inv, ts: 3 }, extra || {})); return b.commit(); };
  await yes('A รับแต้มชวน B ทันที 500 (คนที่ 1 ของวัน)', pay(A, 'A', 'B', 0, 500));
  await no('รับซ้ำ B ไม่ได้ (create-only)', pay(A, 'A', 'B', 1, 1000));
  await no('คนอื่นรับแทน A ไม่ได้', pay(B, 'B', 'B', 0, 500));
  await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); await setDoc(doc(d, 'loyalty', 'N'), base({ days: 1, acts: 0 })); await setDoc(doc(d, 'referrals', 'N'), { by: 'A', ts: 1 }); });
  await yes('เพื่อนเพิ่งสมัคร (ใช้งาน 1 วัน) รับได้ทันที 500', pay(A, 'A', 'N', 1, 1000));
  await no('โกง: ขอ 5000 ต่อคน', (async () => { await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); await setDoc(doc(d, 'referrals', 'N2'), { by: 'A', ts: 1 }); }); return pay(A, 'A', 'N2', 2, 6000); })());
  await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); await setDoc(doc(d, 'loyalty', 'Z'), base({ refN: 5, refRw: 2500, refD: day(), refDN: 5 })); await setDoc(doc(d, 'referrals', 'Z1'), { by: 'Z', ts: 1 }); await setDoc(doc(d, 'referrals', 'Z2'), { by: 'Z', ts: 1 }); await setDoc(doc(d, 'loyalty', 'W'), base({ refN: 19, refRw: 5000, refD: day(), refDN: 19 })); await setDoc(doc(d, 'referrals', 'W1'), { by: 'W', ts: 1 }); await setDoc(doc(d, 'referrals', 'W2'), { by: 'W', ts: 1 }); });
  const Zc = mkc('Z'), Wc = mkc('W');
  await yes('คนที่ 6 ของวัน ได้ 250', pay(Zc, 'Z', 'Z1', 5, 2750));
  await no('คนที่ 6 ขอ 500 ไม่ได้', pay(Zc, 'Z', 'Z2', 6, 3250));
  await yes('คนที่ 20 ของวัน รับได้', pay(Wc, 'W', 'W1', 19, 5250));
  await no('คนที่ 21 ของวันเกินเพดาน 20', pay(Wc, 'W', 'W2', 20, 5500));
  await yes('ผู้ถูกชวนรับต้อนรับ +50 (มี referrals)', updateDoc(doc(B, 'loyalty', 'B'), { welcome: true, ts: 4 }));
  await no('รับต้อนรับโดยไม่มี referrals ไม่ได้', upd(A, 'A', { welcome: true }));
  // v2.280 ไลฟ์สดจำกัดสิทธิ์
  const live = (st) => ({ host: 'U1', name: 'x', title: 't', status: st || 'live', startedAt: 1, hb: 1, viewers: 0 });
  await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); await setDoc(doc(d, 'roles', 'AD'), { role: 'admin', updatedBy: 'x' }); await setDoc(doc(d, 'roles', 'PM'), { role: 'member', perms: { canLive: true }, updatedBy: 'x' }); });
  const U1 = mkc('U1'), AD = mkc('AD'), PM = mkc('PM');
  await no('สมาชิกทั่วไปเริ่มไลฟ์ไม่ได้ (ปิดอยู่)', setDoc(doc(U1, 'lives', 'U1'), live()));
  await yes('สมาชิกทั่วไปจบไลฟ์ (ended) ได้', setDoc(doc(U1, 'lives', 'U1'), Object.assign(live('ended'))));
  await yes('แอดมินเริ่มไลฟ์ได้', setDoc(doc(AD, 'lives', 'AD'), Object.assign(live(), { host: 'AD' })));
  await yes('ผู้ได้รับสิทธิ์ canLive เริ่มไลฟ์ได้', setDoc(doc(PM, 'lives', 'PM'), Object.assign(live(), { host: 'PM' })));
  await env.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), 'config', 'live'), { open: true }); });
  await yes('เมื่อเจ้าของเปิด config/live ทุกคนไลฟ์ได้', setDoc(doc(U1, 'lives', 'U1'), live()));
  // v2.308 donClaims: รับ RW ครั้งเดียวต่อรายการที่อนุมัติแล้ว
  await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); await setDoc(doc(d, 'donations', 'U1_1'), { uid: 'U1', amount: 59, status: 'approved', ts: 1, rw: 177 }); await setDoc(doc(d, 'donations', 'U1_2'), { uid: 'U1', amount: 59, status: 'pending', ts: 2 }); });
  await no('รับ RW ของรายการที่ยัง pending ไม่ได้', setDoc(doc(U1, 'donClaims', 'U1_2'), { uid: 'U1', ts: 1 }));
  await no('รับ RW ของรายการคนอื่นไม่ได้', setDoc(doc(PM, 'donClaims', 'U1_1'), { uid: 'PM', ts: 1 }));
  await yes('รับ RW รายการที่อนุมัติแล้วของตัวเอง', setDoc(doc(U1, 'donClaims', 'U1_1'), { uid: 'U1', ts: 1 }));
  await no('รับซ้ำรายการเดิมไม่ได้', setDoc(doc(U1, 'donClaims', 'U1_1'), { uid: 'U1', ts: 2 }));
  // v2.322 gifts: เจ้าของเท่านั้นที่ส่งได้
  const OWN = env.authenticatedContext('OWN', { email: 'tetsuyatabasa@gmail.com', email_verified: true }).firestore();
  await yes('เจ้าของส่ง RW ให้ U1', setDoc(doc(OWN, 'gifts/U1/items', 'g1'), { from: 'OWN', t: 'rw', amt: 5000, note: 'hi', ts: 1 }));
  await yes('เจ้าของส่งไอเทม', setDoc(doc(OWN, 'gifts/U1/items', 'g2'), { from: 'OWN', t: 'item', item: 'f_bread', n: 3, ts: 1 }));
  await yes('เจ้าของส่งให้ตัวเอง (ตั้งยอด)', setDoc(doc(OWN, 'gifts/OWN/items', 'g3'), { from: 'OWN', t: 'rwset', amt: 999999, ts: 1 }));
  await no('สมาชิกทั่วไปส่งของขวัญให้ตัวเองไม่ได้', setDoc(doc(U1, 'gifts/U1/items', 'x1'), { from: 'U1', t: 'rw', amt: 99999, ts: 1 }));
  await no('สมาชิกทั่วไปส่งให้คนอื่นไม่ได้', setDoc(doc(PM, 'gifts/U1/items', 'x2'), { from: 'PM', t: 'rw', amt: 10, ts: 1 }));
  await no('เจ้าของใส่ฟิลด์แปลก', setDoc(doc(OWN, 'gifts/U1/items', 'g4'), { from: 'OWN', t: 'rw', amt: 1, ts: 1, evil: 1 }));
  await no('เจ้าของใส่ amt เกินเพดาน', setDoc(doc(OWN, 'gifts/U1/items', 'g5'), { from: 'OWN', t: 'rw', amt: 999999999, ts: 1 }));
  await yes('ผู้รับอ่านของขวัญตัวเองได้', getDoc(doc(U1, 'gifts/U1/items', 'g1')));
  await no('คนอื่นอ่านของขวัญไม่ได้', getDoc(doc(PM, 'gifts/U1/items', 'g1')));
  await yes('ผู้รับลบหลังรับแล้ว', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(U1, 'gifts/U1/items', 'g1')));
  await no('ผู้รับแก้ของขวัญไม่ได้', updateDoc(doc(U1, 'gifts/U1/items', 'g2'), { amt: 1 }));
  // v2.323 duels
  const dv = (o) => Object.assign({ from: 'U1', fn: 'a', fname: 'p', fp: 30, to: 'PM', tn: 'b', st: 'pending', ts: 1 }, o || {});
  await yes('ท้าตี: สร้างคำท้า', setDoc(doc(U1, 'duels', 'U1_PM'), dv()));
  await no('ท้าตี: ปลอมเป็นผู้ท้าคนอื่น', setDoc(doc(U1, 'duels', 'PM_U1'), dv({ from: 'PM', to: 'U1' })));
  await no('ท้าตี: id ไม่ตรงรูปแบบ', setDoc(doc(U1, 'duels', 'zzz'), dv()));
  await no('ท้าตี: fp เกินเพดาน', setDoc(doc(U1, 'duels', 'U1_X'), dv({ to: 'X', fp: 5000 })));
  await no('ท้าตี: สร้างโดยมี st=done', setDoc(doc(U1, 'duels', 'U1_Y'), dv({ to: 'Y', st: 'done' })));
  await no('ท้าตี: ผู้ท้าแก้ผลเองไม่ได้', updateDoc(doc(U1, 'duels', 'U1_PM'), { st: 'done', win: 'from', tp: 1 }));
  await no('ท้าตี: บุคคลที่สามอ่านไม่ได้', getDoc(doc(mkc('Z3'), 'duels', 'U1_PM')));
  await no('ท้าตี: ผู้ถูกท้าแก้ฟิลด์ fp ไม่ได้', updateDoc(doc(PM, 'duels', 'U1_PM'), { st: 'done', win: 'to', tp: 5, fp: 1 }));
  await yes('ท้าตี: ผู้ถูกท้าตอบรับ/ตัดสิน', updateDoc(doc(PM, 'duels', 'U1_PM'), { st: 'done', win: 'to', tp: 25, tname: 'b', ts2: 2 }));
  await no('ท้าตี: ตัดสินซ้ำไม่ได้', updateDoc(doc(PM, 'duels', 'U1_PM'), { st: 'done', win: 'from', tp: 25, ts2: 3 }));
  await yes('ท้าตี: ผู้ท้าอ่านผลได้', getDoc(doc(U1, 'duels', 'U1_PM')));
  await yes('ท้าตี: ผู้ท้าลบหลังรับผล', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(U1, 'duels', 'U1_PM')));
  // v2.330 visits
  const vv = (o) => Object.assign({ from: 'U1', fn: 'a', pn: 'p', d: '2026-12-21', h: 9, ts: 1 }, o || {});
  await yes('เยี่ยมบ้าน: ผู้เยี่ยมบันทึกได้', setDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_9'), vv()));
  await yes('เยี่ยมบ้าน: แนบสกิน+ชุด', setDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_8'), vv({ h: 8, sk: 'rooster1', eq: { head: 'a', face: '', body: '', back: '' } })));
  await no('เยี่ยมบ้าน: eq มี key แปลก', setDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_7'), vv({ h: 7, eq: { hack: 'x' } })));
  await yes('เยี่ยมบ้าน: ผู้เยี่ยมบันทึกเวลาออก', updateDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_9'), { end: 1766300000000, act: ['fight', 'pk:slip'] }));
  await no('เยี่ยมบ้าน: แก้ฟิลด์อื่นไม่ได้', updateDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_9'), { fn: 'x' }));
  await no('เยี่ยมบ้าน: คนอื่นแก้ end ไม่ได้', updateDoc(doc(AD, 'visits/PM/items', 'U1_2026-12-21_9'), { end: 1 }));
  await yes('แกล้ง: ส่งได้', setDoc(doc(U1, 'pranks/PM/items', 'U1_2026-12-21_0'), { from: 'U1', fn: 'a', k: 'slip', d: '2026-12-21', ts: 1 }));
  await no('แกล้ง: ซ้ำ id เดิมไม่ได้', setDoc(doc(U1, 'pranks/PM/items', 'U1_2026-12-21_0'), { from: 'U1', fn: 'a', k: 'slip', d: '2026-12-21', ts: 2 }));
  await no('แกล้ง: ครั้งที่ 4 ไม่ได้', setDoc(doc(U1, 'pranks/PM/items', 'U1_2026-12-21_3'), { from: 'U1', fn: 'a', k: 'slip', d: '2026-12-21', ts: 1 }));
  await no('แกล้ง: ชนิดแปลกไม่ได้', setDoc(doc(U1, 'pranks/PM/items', 'U1_2026-12-21_1'), { from: 'U1', fn: 'a', k: 'bomb', d: '2026-12-21', ts: 1 }));
  await no('แกล้ง: แกล้งตัวเองไม่ได้', setDoc(doc(U1, 'pranks/U1/items', 'U1_2026-12-21_0'), { from: 'U1', fn: 'a', k: 'slip', d: '2026-12-21', ts: 1 }));
  await yes('แกล้ง: เจ้าของบ้านอ่านได้', getDoc(doc(PM, 'pranks/PM/items', 'U1_2026-12-21_0')));
  await no('แกล้ง: คนอื่นอ่านไม่ได้', getDoc(doc(U1, 'pranks/PM/items', 'U1_2026-12-21_0')));
  await no('เยี่ยมบ้าน: เยี่ยมตัวเองไม่ได้', setDoc(doc(U1, 'visits/U1/items', 'U1_2026-12-21_9'), vv()));
  await no('เยี่ยมบ้าน: ปลอมชื่อผู้เยี่ยม', setDoc(doc(U1, 'visits/PM/items', 'X_2026-12-21_9'), vv({ from: 'X' })));
  await no('เยี่ยมบ้าน: id ไม่ตรงชั่วโมง', setDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_10'), vv()));
  await no('เยี่ยมบ้าน: แก้ซ้ำ id เดิมไม่ได้ (กันฟาร์ม)', setDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_9'), vv({ ts: 2 })));
  await yes('เยี่ยมบ้าน: เจ้าของบ้านอ่านได้', getDoc(doc(PM, 'visits/PM/items', 'U1_2026-12-21_9')));
  await no('เยี่ยมบ้าน: คนอื่นอ่านไม่ได้', getDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_9')));
  await env.cleanup(); console.log(`\n${pass} pass / ${fail} fail`); process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
