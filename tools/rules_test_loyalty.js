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
  const pay = (db, uid, inv, rn, extra) => { const b = writeBatch(db); b.set(doc(db, 'refPaid', inv), { by: uid, ts: 1 }); b.update(doc(db, 'loyalty', uid), Object.assign({ refN: rn + 1, refRw: 100, refM: Math.floor(day() / 30), refMRw: 100, refLast: inv, ts: 3 }, extra || {})); return b.commit(); };
  await yes('A รับแต้มชวน B (ใช้งาน 4 วัน, ปฏิสัมพันธ์ 20)', pay(A, 'A', 'B', 0));
  await no('รับซ้ำ B ไม่ได้ (create-only)', pay(A, 'A', 'B', 1, { refRw: 200, refMRw: 200 }));
  await no('คนอื่นรับแทน A ไม่ได้', pay(B, 'B', 'B', 0));
  await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); await setDoc(doc(d, 'loyalty', 'N'), base({ days: 1, acts: 0 })); await setDoc(doc(d, 'referrals', 'N'), { by: 'A', ts: 1 }); });
  await no('เพื่อนยังไม่ครบ 3 วัน รับไม่ได้', pay(A, 'A', 'N', 1, { refRw: 200, refMRw: 200 }));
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
  await env.cleanup(); console.log(`\n${pass} pass / ${fail} fail`); process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
