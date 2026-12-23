// ทดสอบกฎ loyalty/referrals/refPaid กับ Firestore Emulator
// รัน: /tmp/yfb/node_modules/.bin/firebase emulators:exec --only firestore --project demo-yuko "node tools/rules_test_loyalty.js"
// เตรียม: npm i --prefix /tmp/yfb firebase-tools@14 @firebase/rules-unit-testing@4 firebase@11.10.0
const { initializeTestEnvironment, assertFails, assertSucceeds } = require('/tmp/yfb/node_modules/@firebase/rules-unit-testing');
const fs = require('fs'); const path = require('path');
const { doc, setDoc, updateDoc, getDoc, deleteDoc, writeBatch, serverTimestamp } = require('/tmp/yfb/node_modules/firebase/firestore');
const wcPut = async (db, id, d, now) => { if (!now) await new Promise(z => setTimeout(z, 1100)); const b = writeBatch(db); b.set(doc(db, 'wcRate', d.from), { t: serverTimestamp(), m: id }); b.set(doc(db, 'worldChat', id), d); return b.commit(); };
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
  // v2.353 โค้ดรับของ
  const cd = (o) => Object.assign({ on: true, title: 'สงกรานต์', ev: 'สงกรานต์', rw: 500, items: { f_bread: 2 }, msg: 'สุขสันต์', from: 0, to: 0, max: 0, used: 0, ts: 1, by: 'OWN' }, o || {});
  const redeem = (db, u, code, n) => { const b = writeBatch(db); b.set(doc(db, 'codes/' + code + '/claims', u), { uid: u, ts: 1 }); b.update(doc(db, 'codes', code), { used: n || 1 }); return b.commit(); };
  await yes('โค้ด: เจ้าของสร้างได้', setDoc(doc(OWN, 'codes', 'SONGKRAN'), cd()));
  await no('โค้ด: สมาชิกสร้างไม่ได้', setDoc(doc(U1, 'codes', 'HACK'), cd()));
  await no('โค้ด: ชื่อมีตัวพิมพ์เล็ก/สั้นไป', setDoc(doc(OWN, 'codes', 'ab'), cd()));
  await no('โค้ด: ฟิลด์แปลก', setDoc(doc(OWN, 'codes', 'EVIL1'), cd({ evil: 1 })));
  await yes('โค้ด: สมาชิก get ได้', getDoc(doc(U1, 'codes', 'SONGKRAN')));
  await no('โค้ด: สมาชิก list ไม่ได้', require('/tmp/yfb/node_modules/firebase/firestore').getDocs(require('/tmp/yfb/node_modules/firebase/firestore').collection(U1, 'codes')));
  await yes('โค้ด: สมาชิกรับได้ (claim + used+1)', redeem(U1, 'U1', 'SONGKRAN'));
  await no('โค้ด: รับซ้ำคนเดิมไม่ได้', redeem(U1, 'U1', 'SONGKRAN', 2));
  await no('โค้ด: รับแทนคนอื่นไม่ได้', redeem(PM, 'U1', 'SONGKRAN', 2));
  await no('โค้ด: เพิ่ม used โดยไม่รับของไม่ได้', updateDoc(doc(PM, 'codes', 'SONGKRAN'), { used: 2 }));
  await no('โค้ด: ข้าม used +2 ไม่ได้', (() => { const b = writeBatch(PM); b.set(doc(PM, 'codes/SONGKRAN/claims', 'PM'), { uid: 'PM', ts: 1 }); b.update(doc(PM, 'codes', 'SONGKRAN'), { used: 5 }); return b.commit(); })());
  await yes('โค้ด: คนที่สองรับได้', redeem(PM, 'PM', 'SONGKRAN', 2));
  await yes('โค้ด: อ่าน claim ตัวเองได้', getDoc(doc(U1, 'codes/SONGKRAN/claims', 'U1')));
  await no('โค้ด: อ่าน claim คนอื่นไม่ได้', getDoc(doc(U1, 'codes/SONGKRAN/claims', 'PM')));
  await yes('โค้ด: จำกัดจำนวน (สร้าง max 1)', setDoc(doc(OWN, 'codes', 'ONLY1'), cd({ max: 1 })));
  await yes('โค้ด: คนแรกรับ ONLY1', redeem(U1, 'U1', 'ONLY1'));
  await no('โค้ด: คนที่สองเกินจำนวน', redeem(PM, 'PM', 'ONLY1', 2));
  await yes('โค้ด: ปิดโค้ด', setDoc(doc(OWN, 'codes', 'OFF1'), cd({ on: false })));
  await no('โค้ด: โค้ดปิดอยู่รับไม่ได้', redeem(U1, 'U1', 'OFF1'));
  await yes('โค้ด: หมดอายุ', setDoc(doc(OWN, 'codes', 'OLD1'), cd({ to: 1000 })));
  await no('โค้ด: หมดอายุแล้วรับไม่ได้', redeem(U1, 'U1', 'OLD1'));
  await yes('โค้ด: ยังไม่ถึงเวลา', setDoc(doc(OWN, 'codes', 'FUT1'), cd({ from: 4102444800000 })));
  await no('โค้ด: ยังไม่ถึงเวลารับไม่ได้', redeem(U1, 'U1', 'FUT1'));
  await yes('โค้ด: เจ้าของลบได้', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(OWN, 'codes', 'FUT1')));
  const gf = (o) => Object.assign({ code: 'SONGKRAN', ev: 'x', title: 'x', rw: 5, items: {}, msg: '', from: 0, to: 0, max: 0, ts: 1, by: 'OWN' }, o || {});
  await yes('ของขวัญ: เจ้าของประกาศได้', setDoc(doc(OWN, 'gifts', 'SONGKRAN'), gf()));
  await no('ของขวัญ: สมาชิกประกาศไม่ได้', setDoc(doc(U1, 'gifts', 'HACKG'), gf({ code: 'HACKG' })));
  await no('ของขวัญ: ฟิลด์แปลก', setDoc(doc(OWN, 'gifts', 'EVILG'), gf({ evil: 1 })));
  await yes('ของขวัญ: สมาชิกอ่านได้', getDoc(doc(U1, 'gifts', 'SONGKRAN')));
  await yes('ของขวัญ: คนที่รับแล้ว (U1) ลงชื่อได้', setDoc(doc(U1, 'gifts/SONGKRAN/claimed', 'U1'), { uid: 'U1', n: 'ทดสอบ', ts: 5 }));
  await no('ของขวัญ: ลงชื่อแทนคนอื่นไม่ได้', setDoc(doc(U1, 'gifts/SONGKRAN/claimed', 'PM'), { uid: 'PM', n: 'x', ts: 5 }));
  await no('ของขวัญ: ยังไม่เคยรับจริง ลงชื่อไม่ได้', setDoc(doc(AD, 'gifts/SONGKRAN/claimed', 'AD'), { uid: 'AD', n: 'x', ts: 5 }));
  await no('ของขวัญ: ชื่อยาวเกิน', setDoc(doc(PM, 'gifts/SONGKRAN/claimed', 'PM'), { uid: 'PM', n: 'x'.repeat(50), ts: 5 }));
  await yes('ของขวัญ: PM ลงชื่อได้', setDoc(doc(PM, 'gifts/SONGKRAN/claimed', 'PM'), { uid: 'PM', n: 'พีเอ็ม', ts: 6 }));
  await yes('ของขวัญ: อ่านรายชื่อได้', getDoc(doc(U1, 'gifts/SONGKRAN/claimed', 'PM')));
  await no('ของขวัญ: แก้ชื่อซ้ำไม่ได้', setDoc(doc(PM, 'gifts/SONGKRAN/claimed', 'PM'), { uid: 'PM', n: 'แก้', ts: 7 }));
  await yes('เยี่ยมบ้าน: แนบตัวละครคน', setDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_6'), vv({ h: 6, hu: { c: 'med', l: 3, hat: 'hu_cap' } })));
  await no('เยี่ยมบ้าน: ตัวละครคนอาชีพแปลก', setDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_5'), vv({ h: 5, hu: { c: 'god', l: 3 } })));
  const pet = (o) => Object.assign({ name: 'น้อง', owner: 'a', plv: 1, lv: 0, bond: 0, m: 'ok', ts: 1 }, o || {});
  await yes('pets: ตัวละครคน', setDoc(doc(U1, 'pets', 'U1'), pet({ hu: { c: 'chef', l: 5, hat: 'hu_chef', coat: 'hu_apron' } })));
  await yes('pets: แต้ม Rank (v2.579)', setDoc(doc(U1, 'pets', 'U1'), pet({ rk: 1240 }))); await no('pets: แต้ม Rank ติดลบ/เกิน', setDoc(doc(U1, 'pets', 'U1'), pet({ rk: -5 }))); await no('pets: แต้ม Rank ไม่ใช่ตัวเลข', setDoc(doc(U1, 'pets', 'U1'), pet({ rk: 'top' })));
  await no('pets: ตัวละครคนฟิลด์แปลก', setDoc(doc(U1, 'pets', 'U1'), pet({ hu: { c: 'chef', l: 5, evil: 1 } })));
  await no('pets: ตัวละครคนเลเวลเกิน', setDoc(doc(U1, 'pets', 'U1'), pet({ hu: { c: 'chef', l: 500 } })));
  await yes('pets: ช่องเท้า + ตำแหน่งที่ปรับ (v2.402)', setDoc(doc(U1, 'pets', 'U1'), pet({ eq: { head: 'c_cap', feet: 'x_sneaker' }, adj: { head: { x: 2, y: -6, r: 10, s: 1.2 } } })));
  await no('pets: adj ช่องแปลก', setDoc(doc(U1, 'pets', 'U1'), pet({ adj: { tail: { x: 1 } } })));
  await no('pets: eq ช่องแปลก', setDoc(doc(U1, 'pets', 'U1'), pet({ eq: { hand: 'c_cap' } })));
  await yes('ท้าตี: แนบตัวละครคนผู้ท้า', setDoc(doc(U1, 'duels', 'U1_PM'), { from: 'U1', fn: 'a', fname: 'n', fp: 10, to: 'PM', tn: 'm', st: 'pending', ts: 1, fh: { c: 'guard', l: 2, acc: 'hu_shield' } }));
  await yes('ท้าตี: ผู้รับตอบพร้อมตัวละครคน', updateDoc(doc(PM, 'duels', 'U1_PM'), { st: 'done', tp: 5, tname: 'x', win: 'to', ts2: 2, th: { c: 'med', l: 1 } }));
  await no('ท้าตี: ตัวละครคนแปลกไม่ได้', setDoc(doc(U1, 'duels', 'U1_AD'), { from: 'U1', fn: 'a', fname: 'n', fp: 10, to: 'AD', tn: 'm', st: 'pending', ts: 1, fh: { c: 'x', l: 2 } }));
  // v2.356 ปาร์ตี้
  const arU = require('/tmp/yfb/node_modules/firebase/firestore');
  await yes('ปาร์ตี้: สร้าง', setDoc(doc(U1, 'parties', 'P1'), { name: 'ทีมดาว', ic: '🌟', lead: 'U1', mem: ['U1'], ts: 1 }));
  await no('ปาร์ตี้: สร้างโดยตั้งคนอื่นเป็นหัวตี้', setDoc(doc(PM, 'parties', 'P2'), { name: 'ทีมดาว', ic: '🌟', lead: 'U1', mem: ['U1'], ts: 1 }));
  await no('ปาร์ตี้: คนนอกอ่านไม่ได้', getDoc(doc(PM, 'parties', 'P1')));
  await no('ปาร์ตี้: เข้าเองโดยไม่มีคำเชิญ', updateDoc(doc(PM, 'parties', 'P1'), { mem: ['U1', 'PM'] }));
  await no('คำเชิญ: คนที่ไม่ใช่หัวตี้ชวนไม่ได้', setDoc(doc(PM, 'partyInvites', 'AD_P1'), { pid: 'P1', pname: 'ทีมดาว', pic: '🌟', from: 'PM', fn: 'x', to: 'AD', ts: 1 }));
  await yes('คำเชิญ: หัวตี้ชวนได้', setDoc(doc(U1, 'partyInvites', 'PM_P1'), { pid: 'P1', pname: 'ทีมดาว', pic: '🌟', from: 'U1', fn: 'x', to: 'PM', ts: 1 }));
  await yes('คำเชิญ: ผู้ถูกเชิญอ่านได้', getDoc(doc(PM, 'partyInvites', 'PM_P1')));
  await no('คำเชิญ: คนอื่นอ่านไม่ได้', getDoc(doc(AD, 'partyInvites', 'PM_P1')));
  await yes('ปาร์ตี้: ผู้ถูกเชิญอ่านปาร์ตี้ได้ (ก่อนกดรับ)', getDoc(doc(PM, 'parties', 'P1')));
  await no('ปาร์ตี้: คนไม่ได้รับเชิญยังอ่านไม่ได้', getDoc(doc(AD, 'parties', 'P1')));
  await no('ปาร์ตี้: เข้าแบบเพิ่ม 2 คนไม่ได้', updateDoc(doc(PM, 'parties', 'P1'), { mem: ['U1', 'PM', 'AD'] }));
  await yes('ปาร์ตี้: เข้าด้วยคำเชิญ', updateDoc(doc(PM, 'parties', 'P1'), { mem: ['U1', 'PM'] }));
  await yes('ปาร์ตี้: สมาชิกอ่านได้', getDoc(doc(PM, 'parties', 'P1')));
  await no('ปาร์ตี้: สมาชิกเตะหัวตี้ไม่ได้', updateDoc(doc(PM, 'parties', 'P1'), { mem: ['PM'] }));
  await no('ปาร์ตี้: สมาชิกเปลี่ยนชื่อไม่ได้', updateDoc(doc(PM, 'parties', 'P1'), { name: 'hack' }));
  await yes('ปาร์ตี้: หัวตี้เปลี่ยนชื่อ', updateDoc(doc(U1, 'parties', 'P1'), { name: 'ทีมใหม่' }));
  await no('ปาร์ตี้: หัวตี้เพิ่มคนเองไม่ได้', updateDoc(doc(U1, 'parties', 'P1'), { mem: ['U1', 'PM', 'AD'] }));
  await yes('ปาร์ตี้: สมาชิกออกเอง', updateDoc(doc(PM, 'parties', 'P1'), { mem: ['U1'] }));
  await no('ปาร์ตี้: ยุบเมื่อยังมีคนอื่นไม่ได้', (async () => { await updateDoc(doc(PM, 'parties', 'P1'), { mem: ['U1'] }).catch(() => {}); await env.withSecurityRulesDisabled(async (c) => { await updateDoc(doc(c.firestore(), 'parties', 'P1'), { mem: ['U1', 'AD'] }); }); return arU.deleteDoc(doc(U1, 'parties', 'P1')); })());
  await yes('ปาร์ตี้: หัวตี้โอนตำแหน่งตอนออก', updateDoc(doc(U1, 'parties', 'P1'), { mem: ['AD'], lead: 'AD' }));
  // v2.358 แชตปาร์ตี้
  await env.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), 'parties', 'PC'), { name: 'แชต', ic: '💬', lead: 'U1', mem: ['U1', 'PM'], ts: 1 }); });
  await yes('แชตตี้: สมาชิกส่งได้', setDoc(doc(U1, 'parties/PC/messages', 'm1'), { from: 'U1', fn: 'a', text: 'สวัสดี', ts: 1 }));
  await yes('แชตตี้: สมาชิกอีกคนอ่านได้', getDoc(doc(PM, 'parties/PC/messages', 'm1')));
  await no('แชตตี้: คนนอกอ่านไม่ได้', getDoc(doc(AD, 'parties/PC/messages', 'm1')));
  await no('แชตตี้: คนนอกส่งไม่ได้', setDoc(doc(AD, 'parties/PC/messages', 'm2'), { from: 'AD', fn: 'a', text: 'hi', ts: 1 }));
  await no('แชตตี้: ปลอมชื่อผู้ส่งไม่ได้', setDoc(doc(PM, 'parties/PC/messages', 'm3'), { from: 'U1', fn: 'a', text: 'hi', ts: 1 }));
  await no('แชตตี้: ข้อความยาวเกิน', setDoc(doc(PM, 'parties/PC/messages', 'm4'), { from: 'PM', fn: 'a', text: 'x'.repeat(501), ts: 1 }));
  await yes('แชตตี้: ส่งรูป https ได้', setDoc(doc(U1, 'parties/PC/messages', 'mi1'), { from: 'U1', fn: 'a', text: '📷 รูปภาพ', img: 'https://res.cloudinary.com/x/y.jpg', ts: 2 }));
  await no('แชตตี้: รูปไม่ใช่ https', setDoc(doc(U1, 'parties/PC/messages', 'mi2'), { from: 'U1', fn: 'a', text: 'x', img: 'http://x/y.jpg', ts: 2 }));
  await yes('แชตตี้: รีแอคของตัวเอง', updateDoc(doc(PM, 'parties/PC/messages', 'mi1'), { rx: { PM: 'love' } }));
  await no('แชตตี้: รีแอคปลอมเป็นคนอื่น', updateDoc(doc(PM, 'parties/PC/messages', 'mi1'), { rx: { PM: 'love', U1: 'up' } }));
  await no('แชตตี้: รีแอคอีโมจิแปลก', updateDoc(doc(PM, 'parties/PC/messages', 'mi1'), { rx: { PM: 'bomb' } }));
  await no('แชตตี้: คนนอกรีแอคไม่ได้', updateDoc(doc(AD, 'parties/PC/messages', 'mi1'), { rx: { AD: 'up' } }));
  await no('แชตตี้: รีแอคพร้อมแก้ข้อความไม่ได้', updateDoc(doc(PM, 'parties/PC/messages', 'mi1'), { rx: { PM: 'up' }, text: 'hack' }));
  await yes('แชตตี้: พูดอยู่ (talk) ของตัวเอง', setDoc(doc(PM, 'parties/PC/talk', 'PM'), { on: true, ts: 5 }));
  await no('แชตตี้: talk ของคนอื่น', setDoc(doc(PM, 'parties/PC/talk', 'U1'), { on: true, ts: 5 }));
  await no('แชตตี้: คนนอกเขียน talk', setDoc(doc(AD, 'parties/PC/talk', 'AD'), { on: true, ts: 5 }));
  await yes('แชตตี้: สมาชิกอ่าน talk', getDoc(doc(U1, 'parties/PC/talk', 'PM')));
  await no('แชตตี้: คนนอกอ่าน talk ไม่ได้', getDoc(doc(AD, 'parties/PC/talk', 'PM')));
  await no('แชตตี้: แก้ข้อความไม่ได้', updateDoc(doc(U1, 'parties/PC/messages', 'm1'), { text: 'x' }));
  await yes('แชตตี้: ลบของตัวเองได้', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(U1, 'parties/PC/messages', 'm1')));
  await no('เยี่ยมบ้าน: เยี่ยมตัวเองไม่ได้', setDoc(doc(U1, 'visits/U1/items', 'U1_2026-12-21_9'), vv()));
  await no('เยี่ยมบ้าน: ปลอมชื่อผู้เยี่ยม', setDoc(doc(U1, 'visits/PM/items', 'X_2026-12-21_9'), vv({ from: 'X' })));
  await no('เยี่ยมบ้าน: id ไม่ตรงชั่วโมง', setDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_10'), vv()));
  await no('เยี่ยมบ้าน: แก้ซ้ำ id เดิมไม่ได้ (กันฟาร์ม)', setDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_9'), vv({ ts: 2 })));
  await yes('เยี่ยมบ้าน: เจ้าของบ้านอ่านได้', getDoc(doc(PM, 'visits/PM/items', 'U1_2026-12-21_9')));
  await no('เยี่ยมบ้าน: คนอื่นอ่านไม่ได้', getDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_9')));
  const wc = (o) => Object.assign({ src: 'app', from: 'U1', fn: 'A', text: 'hi', ts: Date.now() }, o || {});
  await no('แชตโลก: ส่งเดี่ยวไม่ผ่านด่านกันฟลัดไม่ได้', setDoc(doc(U1, 'worldChat', 'w0'), wc()));
  await yes('แชตโลก: ส่งข้อความของตัวเอง', wcPut(U1, 'w1', wc()));
  await no('แชตโลก: ปลอม from คนอื่น', wcPut(U1, 'w2', wc({ from: 'PM' })));
  await no('แชตโลก: ปลอม src=dc', wcPut(U1, 'w3', wc({ src: 'dc' })));
  await no('แชตโลก: ข้อความยาวเกิน 300', wcPut(U1, 'w4', wc({ text: 'x'.repeat(301) })));
  await no('แชตโลก: ข้อความว่าง', wcPut(U1, 'w5', wc({ text: '' })));
  await no('แชตโลก: ฟิลด์เกิน', wcPut(U1, 'w6', wc({ x: 1 })));
  await yes('แชตโลก: เว้น 1 วิ ส่งต่อได้', wcPut(U1, 'w7', wc()));
  await no('แชตโลก: ส่งรัวภายใน 1 วิ ไม่ได้', wcPut(U1, 'w8', wc(), 1));
  { await new Promise(z => setTimeout(z, 1200)); const b = writeBatch(U1); b.set(doc(U1, 'wcRate', wc().from), { t: serverTimestamp(), m: 'w9' }); b.set(doc(U1, 'worldChat', 'w9'), wc()); b.set(doc(U1, 'worldChat', 'w10'), wc()); await no('แชตโลก: ยัดหลายข้อความในชุดเดียวไม่ได้', b.commit()); }
  await no('แชตโลก: เขียนตัวจับเวลาของคนอื่นไม่ได้', setDoc(doc(U1, 'wcRate', 'PM'), { t: serverTimestamp(), m: 'x' }));
  await yes('แชตโลก: คนอื่นอ่านได้', getDoc(doc(PM, 'worldChat', 'w1')));
  await no('แชตโลก: แก้โดยไม่ติดป้ายแก้ไขไม่ได้', updateDoc(doc(U1, 'worldChat', 'w1'), { text: 'x' }));
  await yes('แชตโลก: แก้ข้อความตัวเอง', updateDoc(doc(U1, 'worldChat', 'w1'), { text: 'แก้แล้ว', ed: Date.now() }));
  await no('แชตโลก: แก้ถี่เกินไป', updateDoc(doc(U1, 'worldChat', 'w1'), { text: 'y', ed: Date.now() + 500 }));
  await no('แชตโลก: แก้ของคนอื่น', updateDoc(doc(PM, 'worldChat', 'w1'), { text: 'x', ed: Date.now() + 9000 }));
  await no('แชตโลก: แก้ให้เป็นลิงก์อันตราย', updateDoc(doc(U1, 'worldChat', 'w1'), { text: 'http://a.co', ed: Date.now() + 9000 }));
  await env.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), 'worldChat', 'wOld'), wc({ ts: Date.now() - 20 * 60000 })); await setDoc(doc(c.firestore(), 'roles', 'PADM'), { role: 'admin', updatedBy: 'x' }); await setDoc(doc(c.firestore(), 'roles', 'PMOD'), { role: 'moderator', updatedBy: 'x' }); });
  await no('แชตโลก: แก้หลัง 15 นาทีไม่ได้', updateDoc(doc(U1, 'worldChat', 'wOld'), { text: 'x', ed: Date.now() }));
  let bi = 0; for (const t of ['http://a.co', 'https://x@evil.com', 'https://1.2.3.4/a', 'ดู https://a.co/x.apk', 'https://xn--e1a.com', 'JavaScript:alert(1)', 'https://a.co https://b.co https://c.co']) await no('แชตโลก: ห้ามส่ง ' + t, wcPut(U1, 'wb' + bi++, wc({ text: t })));
  await yes('แชตโลก: ลิงก์ปกติส่งได้', wcPut(U1, 'wg', wc({ text: 'ดูนี่ https://youtu.be/abc?x=1 นะ' })));
  const rx = (o) => Object.assign({ m: 'w1', u: 'PM', e: '❤️', ts: Date.now() }, o || {});
  await yes('รีแอค: กดได้', setDoc(doc(PM, 'wcRx', 'w1_PM'), rx())); await yes('รีแอค: เปลี่ยนได้', setDoc(doc(PM, 'wcRx', 'w1_PM'), rx({ e: '🔥' })));
  await no('รีแอค: แทนคนอื่นไม่ได้', setDoc(doc(PM, 'wcRx', 'w1_U1'), rx({ u: 'U1' }))); await no('รีแอค: อิโมจินอกชุด', setDoc(doc(PM, 'wcRx', 'w1_PM'), rx({ e: 'xx' }))); await no('รีแอค: ข้อความไม่มีจริง', setDoc(doc(PM, 'wcRx', 'zz_PM'), rx({ m: 'zz' })));
  await yes('รีแอค: คนอื่นเห็น', getDoc(doc(U1, 'wcRx', 'w1_PM'))); await no('รีแอค: ลบของคนอื่นไม่ได้', deleteDoc(doc(U1, 'wcRx', 'w1_PM'))); await yes('รีแอค: เอาออกได้', deleteDoc(doc(PM, 'wcRx', 'w1_PM')));
  { const mk = (u) => env.authenticatedContext(u, { email: u + '@x.co', email_verified: true }).firestore(), AD = mk('PADM'), MO = mk('PMOD'), OW = env.authenticatedContext('OWN', { email: 'tetsuyatabasa@gmail.com', email_verified: true }).firestore(), pn = (by, o) => Object.assign({ text: 'hi', fn: 'A', note: 'อ่านด้วย', until: 0, ts: 1, by }, o || {});
    await yes('หมุด: แอดมินปักได้', setDoc(doc(AD, 'worldPins', 'w1'), pn('PADM'))); await yes('หมุด: เจ้าของแก้ได้', setDoc(doc(OW, 'worldPins', 'w1'), pn('OWN', { until: Date.now() + 9e5 }))); await yes('หมุด: ทุกคนเห็น', getDoc(doc(U1, 'worldPins', 'w1')));
    await no('หมุด: สมาชิกปักไม่ได้', setDoc(doc(U1, 'worldPins', 'w2'), pn('U1'))); await no('หมุด: ผู้ดูแลปักไม่ได้', setDoc(doc(MO, 'worldPins', 'w2'), pn('PMOD'))); await no('หมุด: สมาชิกลบไม่ได้', deleteDoc(doc(U1, 'worldPins', 'w1'))); await no('หมุด: โน้ตลิงก์อันตราย', setDoc(doc(AD, 'worldPins', 'w3'), pn('PADM', { note: 'http://x.co' }))); await yes('หมุด: แอดมินเอาออกได้', deleteDoc(doc(AD, 'worldPins', 'w1'))); }
  await no('แชตโลก: ลบของคนอื่นไม่ได้', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(PM, 'worldChat', 'w1')));
  await yes('แชตโลก: ลบของตัวเองได้', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(U1, 'worldChat', 'w1')));
  const mp = (o) => Object.assign({ uid: 'U1', fn: 'A', name: 'map', g: '0'.repeat(576), o: '0'.repeat(576), ts: Date.now() }, o || {});
  await yes('แมพ: สร้างช่อง 0 ของตัวเอง', setDoc(doc(U1, 'aeMaps', 'U1_0'), mp()));
  await yes('แมพ: แก้ของตัวเอง', setDoc(doc(U1, 'aeMaps', 'U1_0'), mp({ g: '3'.repeat(576), o: 'a'.repeat(576) })));
  await no('แมพ: ช่อง 5 เกินเพดาน', setDoc(doc(U1, 'aeMaps', 'U1_5'), mp()));
  await no('แมพ: id ของคนอื่น', setDoc(doc(U1, 'aeMaps', 'PM_0'), mp()));
  await no('แมพ: ปลอม uid', setDoc(doc(U1, 'aeMaps', 'U1_1'), mp({ uid: 'PM' })));
  await no('แมพ: พื้นรหัสนอกแคตตาล็อก', setDoc(doc(U1, 'aeMaps', 'U1_1'), mp({ g: '9'.repeat(576) })));
  await no('แมพ: ของแทรก HTML', setDoc(doc(U1, 'aeMaps', 'U1_1'), mp({ o: '<'.repeat(576) })));
  await no('แมพ: ขนาดผิด', setDoc(doc(U1, 'aeMaps', 'U1_1'), mp({ g: '0'.repeat(575) })));
  await no('แมพ: ชื่อยาวเกิน', setDoc(doc(U1, 'aeMaps', 'U1_1'), mp({ name: 'x'.repeat(31) })));
  await no('แมพ: ฟิลด์เกิน', setDoc(doc(U1, 'aeMaps', 'U1_1'), mp({ html: '<b>' })));
  await yes('แมพ: คนอื่นอ่านได้', getDoc(doc(PM, 'aeMaps', 'U1_0')));
  await no('แมพ: คนอื่นแก้ไม่ได้', setDoc(doc(PM, 'aeMaps', 'U1_0'), mp()));
  await no('แมพ: คนอื่นลบไม่ได้', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(PM, 'aeMaps', 'U1_0')));
  await yes('แมพ: ลบของตัวเองได้', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(U1, 'aeMaps', 'U1_0')));
  const nowT = Date.now(), af = (o) => Object.assign({ k: 'duel', a: 'U1', an: 'A', ap: 'p', ai: '🐾', b: 'PM', bn: 'B', bp: 'q', w: 'a', ts: nowT }, o || {});
  const afId = (u, t) => u + '_' + (t - t % 600000);
  await yes('arenaFeed: เขียนผลท้าตีของตัวเอง', setDoc(doc(U1, 'arenaFeed', afId('U1', nowT)), af()));
  await no('arenaFeed: เขียนซ้ำบล็อกเดิม (อัปเดต)', setDoc(doc(U1, 'arenaFeed', afId('U1', nowT)), af({ w: 'b' })));
  await no('arenaFeed: id ไม่ตรงบล็อกเวลา', setDoc(doc(U1, 'arenaFeed', 'U1_1'), af()));
  await no('arenaFeed: ปลอมเป็นคนอื่น', setDoc(doc(U1, 'arenaFeed', afId('PM', nowT)), af({ a: 'PM' })));
  await no('arenaFeed: kind แปลก', setDoc(doc(U1, 'arenaFeed', afId('U1', nowT - 700000)), af({ k: 'x', ts: nowT - 700000 })));
  await no('arenaFeed: ts ย้อนหลังเกิน 10 นาที', setDoc(doc(U1, 'arenaFeed', afId('U1', nowT - 3600000)), af({ ts: nowT - 3600000 })));
  await no('arenaFeed: ชื่อยาวเกิน', setDoc(doc(PM, 'arenaFeed', afId('PM', nowT)), af({ a: 'PM', an: 'x'.repeat(41) })));
  await no('arenaFeed: ฟิลด์เกิน', setDoc(doc(PM, 'arenaFeed', afId('PM', nowT)), af({ a: 'PM', html: '<b>' })));
  await yes('arenaFeed: คนอื่นอ่านได้', getDoc(doc(PM, 'arenaFeed', afId('U1', nowT))));
  await no('arenaFeed: คนอื่นลบไม่ได้', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(PM, 'arenaFeed', afId('U1', nowT))));
  await yes('arenaFeed: เจ้าของลบได้', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(U1, 'arenaFeed', afId('U1', nowT))));
  await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); await setDoc(doc(d, 'roles', 'ST'), { role: 'streamer', updatedBy: 'x' }); await setDoc(doc(d, 'roles', 'VT'), { role: 'vtuber', updatedBy: 'x' }); });
  const STc = mkc('ST'), VTc = mkc('VT');
  await yes('ยศ: สตรีมเมอร์เริ่มไลฟ์ได้', setDoc(doc(STc, 'lives', 'ST'), Object.assign(live(), { host: 'ST' })));
  await yes('ยศ: วีทูปเบอร์เริ่มไลฟ์ได้', setDoc(doc(VTc, 'lives', 'VT'), Object.assign(live(), { host: 'VT' })));
  await no('[v2.450 ต้องขออนุมัติ] ยศ: แอดมินตั้งสมาชิกเป็นสตรีมเมอร์ — ทำเองไม่ได้', setDoc(doc(AD, 'roles', 'PM2'), { role: 'streamer', updatedBy: 'AD' }));
  await yes('ยศ: เจ้าของตั้งวีทูปเบอร์ได้', setDoc(doc(OWN, 'roles', 'PM3'), { role: 'vtuber', updatedBy: 'OWN' }));
  await no('ยศ: สตรีมเมอร์ตั้งยศให้ตัวเองเป็นแอดมินไม่ได้', setDoc(doc(STc, 'roles', 'ST'), { role: 'admin', updatedBy: 'ST' }));
  await no('ยศ: สตรีมเมอร์ตั้งยศให้คนอื่นไม่ได้', setDoc(doc(STc, 'roles', 'PM4'), { role: 'vtuber', updatedBy: 'ST' }));
  await no('ยศ: สมาชิกตั้งตัวเองเป็นสตรีมเมอร์ไม่ได้', setDoc(doc(U1, 'roles', 'U1'), { role: 'streamer', updatedBy: 'U1' }));
  await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); await setDoc(doc(d, 'roles', 'MC'), { role: 'moderator', updatedBy: 'x', perms: { editCatalog: true } }); await setDoc(doc(d, 'roles', 'MN'), { role: 'moderator', updatedBy: 'x' }); });
  const MCc = mkc('MC'), MNc = mkc('MN');
  const ov = (o) => Object.assign({ n: 'ชื่อใหม่', d: 'รายละเอียด', ic: '🍜', by: 'AD', ts: Date.now() }, o || {});
  await no('[v2.450 ต้องขออนุมัติ] การ์ด: แอดมินแก้ — ทำเองไม่ได้', setDoc(doc(AD, 'catalogOverrides', 'f_noodle'), ov()));
  await yes('การ์ด: เจ้าของแก้ได้ + รูป Cloudinary', setDoc(doc(OWN, 'catalogOverrides', 's_slime'), ov({ by: 'OWN', img: 'https://res.cloudinary.com/v2kacv7m/image/upload/v1/x.png' })));
  await no('[v2.450 ต้องขออนุมัติ] การ์ด: ผู้ดูแลที่ติ๊กสิทธิ์ editCatalog แก้ — ทำเองไม่ได้', setDoc(doc(MCc, 'catalogOverrides', 'f_pizza'), ov({ by: 'MC' })));
  await no('การ์ด: ผู้ดูแลที่ไม่ได้ติ๊กสิทธิ์แก้ไม่ได้', setDoc(doc(MNc, 'catalogOverrides', 'f_pizza'), ov({ by: 'MN' })));
  await no('การ์ด: สมาชิกทั่วไปแก้ไม่ได้', setDoc(doc(U1, 'catalogOverrides', 'f_pizza'), ov({ by: 'U1' })));
  await no('การ์ด: รูปจากโดเมนอื่นไม่ได้', setDoc(doc(AD, 'catalogOverrides', 'f_cake'), ov({ img: 'https://evil.example/x.png' })));
  await no('การ์ด: by ไม่ตรงผู้เขียน', setDoc(doc(AD, 'catalogOverrides', 'f_cake'), ov({ by: 'U1' })));
  await no('การ์ด: ชื่อยาวเกิน', setDoc(doc(AD, 'catalogOverrides', 'f_cake'), ov({ n: 'x'.repeat(41) })));
  await no('การ์ด: ฟิลด์เกิน (ราคา)', setDoc(doc(AD, 'catalogOverrides', 'f_cake'), ov({ p: 1 })));
  await no('การ์ด: id แปลก', setDoc(doc(AD, 'catalogOverrides', 'a/b'.replace('/', '-')), ov()));
  await yes('การ์ด: ทุกคนอ่านได้', getDoc(doc(U1, 'catalogOverrides', 'f_noodle')));
  await no('การ์ด: สมาชิกลบไม่ได้', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(U1, 'catalogOverrides', 'f_noodle')));
  await no('[v2.450 ต้องขออนุมัติ] การ์ด: แอดมินลบ (คืนค่าเดิม)  — ทำเองไม่ได้', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(AD, 'catalogOverrides', 'f_noodle')));
  await env.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), 'roles', 'MG'), { role: 'manager', updatedBy: 'x' }); });
  const MGc = mkc('MG'); const cu = (o) => Object.assign({ n: 'ซุปกวนๆ', d: 'อิ่มสะใจ', ic: '🍲', g: 'food', p: 50, f: 30, m: 10, by: 'MG', ts: Date.now() }, o || {});
  await no('[v2.450 ต้องขออนุมัติ] ยศผู้จัดการ: สร้างการ์ดอาหารใหม่ — ทำเองไม่ได้', setDoc(doc(MGc, 'catalogCustom', 'x_abc123'), cu()));
  await no('[v2.450 ต้องขออนุมัติ] ยศผู้จัดการ: แก้การ์ดเดิม (override) — ทำเองไม่ได้', setDoc(doc(MGc, 'catalogOverrides', 'f_cake'), ov({ by: 'MG' })));
  await no('[v2.450 ต้องขออนุมัติ] แอดมินตั้งยศผู้จัดการให้คนอื่น — ทำเองไม่ได้', setDoc(doc(AD, 'roles', 'PM5'), { role: 'manager', updatedBy: 'AD' }));
  await no('[v2.450 ต้องขออนุมัติ] การ์ดใหม่: เสื้อผ้า cos + slot — ทำเองไม่ได้', setDoc(doc(MGc, 'catalogCustom', 'x_hat001'), { n: 'หมวกกวน', d: '', ic: '🧢', g: 'cos', s: 'head', p: 120, by: 'MG', ts: Date.now() }));
  await no('การ์ดใหม่: ราคาเกินเพดาน', setDoc(doc(MGc, 'catalogCustom', 'x_abc124'), cu({ p: 501 })));
  await no('การ์ดใหม่: ค่าอิ่มเกิน 60', setDoc(doc(MGc, 'catalogCustom', 'x_abc125'), cu({ f: 61 })));
  await no('การ์ดใหม่: id ไม่ขึ้นต้น x_', setDoc(doc(MGc, 'catalogCustom', 'f_cheat'), cu()));
  await no('การ์ดใหม่: กลุ่มแปลก', setDoc(doc(MGc, 'catalogCustom', 'x_abc126'), cu({ g: 'box' })));
  await no('การ์ดใหม่: cos ไม่มี slot', setDoc(doc(MGc, 'catalogCustom', 'x_abc127'), { n: 'x', d: '', ic: '🧢', g: 'cos', p: 100, by: 'MG', ts: Date.now() }));
  await no('การ์ดใหม่: deco แอบใส่เอฟเฟกต์', setDoc(doc(MGc, 'catalogCustom', 'x_abc128'), { n: 'x', d: '', ic: '🛋️', g: 'deco', p: 100, f: 10, by: 'MG', ts: Date.now() }));
  await no('การ์ดใหม่: รูปโดเมนอื่น', setDoc(doc(MGc, 'catalogCustom', 'x_abc129'), cu({ img: 'https://evil.example/a.png' })));
  await no('การ์ดใหม่: สมาชิกทั่วไปสร้างไม่ได้', setDoc(doc(U1, 'catalogCustom', 'x_abc130'), cu({ by: 'U1' })));
  await no('ยศผู้จัดการ: ตั้งยศให้คนอื่นไม่ได้', setDoc(doc(MGc, 'roles', 'PM6'), { role: 'member', updatedBy: 'MG' }));
  await yes('การ์ดใหม่: ทุกคนอ่านได้', getDoc(doc(U1, 'catalogCustom', 'x_abc123')));
  await no('[v2.450 ต้องขออนุมัติ] การ์ดใหม่: ผู้จัดการลบ — ทำเองไม่ได้', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(MGc, 'catalogCustom', 'x_hat001')));
  await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); await setDoc(doc(d, 'roles', 'PG'), { role: 'member', updatedBy: 'x', perms: { editCatalog: true } }); await setDoc(doc(d, 'roles', 'PN'), { role: 'member', updatedBy: 'x', perms: { editCatalog: false } }); });
  const PGc = mkc('PG'), PNc = mkc('PN');
  await no('[v2.450 ต้องขออนุมัติ] สิทธิ์รายบุคคล: สมาชิกที่ถูกติ๊ก editCatalog แก้การ์ด — ทำเองไม่ได้', setDoc(doc(PGc, 'catalogOverrides', 'f_ice'), ov({ by: 'PG' })));
  await no('[v2.450 ต้องขออนุมัติ] สิทธิ์รายบุคคล: สมาชิกที่ถูกติ๊กสร้างการ์ดใหม่ — ทำเองไม่ได้', setDoc(doc(PGc, 'catalogCustom', 'x_pg0001'), cu({ by: 'PG' })));
  await no('สิทธิ์รายบุคคล: สมาชิกที่ไม่ได้ติ๊กแก้ไม่ได้', setDoc(doc(PNc, 'catalogOverrides', 'f_ice'), ov({ by: 'PN' })));
  // v2.405 สิทธิ์ยศใช้งานจริง
  await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); await setDoc(doc(d, 'roles', 'PL'), { role: 'member', updatedBy: 'x', perms: { live: true } }); await setDoc(doc(d, 'roles', 'MX'), { role: 'moderator', updatedBy: 'x', perms: { deleteOthersPosts: false, viewReports: false } }); await setDoc(doc(d, 'roles', 'RV'), { role: 'member', updatedBy: 'x', perms: { viewReports: true } }); await setDoc(doc(d, 'worldChat', 'wd1'), { from: 'U1', t: 'x', ts: 1 }); await setDoc(doc(d, 'worldChat', 'wd2'), { from: 'U1', t: 'x', ts: 1 }); await setDoc(doc(d, 'feedback', 'fb1'), { uid: 'U1', type: 'bug', text: 'hello world', status: 'new' }); });
  const PLc = mkc('PL'), MXc = mkc('MX'), RVc = mkc('RV'); const del = require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc;
  { // v2.604 รายการสนับสนุน
    const F = require('/tmp/yfb/node_modules/firebase/firestore'); await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(), w = (i, v) => setDoc(doc(d, 'donations', i), v), r = (i, role, on) => setDoc(doc(d, 'roles', i), { role, updatedBy: 'x', perms: { viewDonations: on } }); await w('DZ_1', { uid: 'DZ', amount: 100, status: 'rejected', ts: 1, decidedAt: 5 }); await w('DZ_2', { uid: 'DZ', amount: 50, status: 'pending', ts: 2, slip: 'x' }); await r('DV', 'admin', true); await r('DA', 'admin', false); await r('DS', 'banned', true); });
    const lst = (c) => F.getDocs(F.query(F.collection(c, 'donations'), F.where('decidedAt', '>', 0), F.orderBy('decidedAt', 'desc'), F.limit(40)));
    await yes('รายการสนับสนุน: ผู้ได้สิทธิ์ดูรายการที่ตรวจแล้วได้', lst(mkc('DV'))); await no('รายการสนับสนุน: ผู้ได้สิทธิ์ดูรายการรอตรวจ (มีสลิป) ไม่ได้', getDoc(doc(mkc('DV'), 'donations', 'DZ_2'))); await no('รายการสนับสนุน: แอดมินที่ไม่ได้สิทธิ์ดูไม่ได้', lst(mkc('DA'))); await no('รายการสนับสนุน: คนโดนแบนดูไม่ได้แม้มีสิทธิ์', lst(mkc('DS'))); await no('รายการสนับสนุน: สมาชิกดูไม่ได้', lst(mkc('PNN'))); await no('รายการสนับสนุน: ผู้ได้สิทธิ์แก้ไม่ได้', F.updateDoc(doc(mkc('DV'), 'donations', 'DZ_1'), { status: 'approved' }));
  }
  await yes('สิทธิ์: ติ๊ก “ไลฟ์สด” (perms.live) รายคนแล้วไลฟ์ได้', setDoc(doc(PLc, 'lives', 'PL'), Object.assign(live(), { host: 'PL' })));
  await no('[v2.451 ต้องขออนุมัติ] ผู้ดูแลลบข้อความคนอื่นเองไม่ได้', del(doc(MNc, 'worldChat', 'wd1')));
  await no('สิทธิ์: ผู้ดูแลที่ถูกปิด deleteOthersPosts ลบไม่ได้', del(doc(MXc, 'worldChat', 'wd2')));
  await no('สิทธิ์: สมาชิกลบข้อความคนอื่นไม่ได้', del(doc(PLc, 'worldChat', 'wd2')));
  await yes('สิทธิ์: ผู้ดูแลอ่านรายงาน/feedback ได้', getDoc(doc(MNc, 'feedback', 'fb1')));
  await no('สิทธิ์: ผู้ดูแลที่ถูกปิด viewReports อ่านไม่ได้', getDoc(doc(MXc, 'feedback', 'fb1')));
  await yes('สิทธิ์: สมาชิกที่ได้ viewReports อ่านได้', getDoc(doc(RVc, 'feedback', 'fb1')));
  await no('สิทธิ์: สมาชิกทั่วไปอ่าน feedback คนอื่นไม่ได้', getDoc(doc(PLc, 'feedback', 'fb1')));
  await yes('สิทธิ์: ผู้ดูแลเปลี่ยนสถานะรายงานได้', require('/tmp/yfb/node_modules/firebase/firestore').updateDoc(doc(MNc, 'feedback', 'fb1'), { status: 'reviewing' }));
  { // v2.444 คลังเพลง + การโทร
    const S = mkc('PL'), OW = env.authenticatedContext('OWN', { email: 'tetsuyatabasa@gmail.com', email_verified: true }).firestore();
    const song = (by) => ({ title: 'a', artist: '', url: 'https://res.cloudinary.com/v2kacv7m/video/upload/f_mp3/x.mp3', pid: 'x', by, ts: 1, license: 'own' });
    await yes('คลังเพลง: เจ้าของเพิ่มได้', setDoc(doc(OW, 'musicLib', 's1'), song('OWN')));
    await yes('คลังเพลง: สมาชิกอ่านได้', getDoc(doc(S, 'musicLib', 's1')));
    await no('คลังเพลง: สมาชิกเพิ่มไม่ได้', setDoc(doc(S, 'musicLib', 's2'), song('PL')));
    await no('คลังเพลง: สมาชิกลบไม่ได้', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(S, 'musicLib', 's1')));
    await no('คลังเพลง: ลิงก์นอกระบบไม่ได้', setDoc(doc(OW, 'musicLib', 's3'), Object.assign(song('OWN'), { url: 'https://evil.example/x.mp3' })));
    const call = (a, b) => ({ users: [a, b].sort(), caller: a, callee: b, type: 'voice', status: 'ringing', offer: { type: 'offer', sdp: 'x' }, ts: 1 });
    await no('โทร: ไม่ใช่เพื่อนโทรไม่ได้', setDoc(doc(S, 'calls', 'c1'), call('PL', 'ZZ')));
    await yes('โทร: เจ้าของระบบโทรหาได้ทุกคน', setDoc(doc(OW, 'calls', 'c2'), call('OWN', 'ZZ')));
  }
  { // v2.450 อนุมัติโดยเจ้าของคนเดียว
    await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); await setDoc(doc(d, 'roles', 'AD9'), { role: 'admin', updatedBy: 'x' }); await setDoc(doc(d, 'posts', 'ZZ_1'), { authorUid: 'ZZ', privacy: 'public' }); });
    const AD = mkc('AD9'), OW = env.authenticatedContext('OWN', { email: 'tetsuyatabasa@gmail.com', email_verified: true }).firestore();
    const rq = (by) => ({ type: 'delpost', data: { id: 'ZZ_1' }, reason: 'x', by, byName: 'a', ts: 1, status: 'pending' });
    const fl = require('/tmp/yfb/node_modules/firebase/firestore');
    await no('อนุมัติ: แอดมินลบโพสต์คนอื่นเองไม่ได้', fl.deleteDoc(doc(AD, 'posts', 'ZZ_1')));
    await yes('อนุมัติ: แอดมินส่งคำขอได้', setDoc(doc(AD, 'approvals', 'r1'), rq('AD9')));
    await no('อนุมัติ: สมาชิกส่งคำขอไม่ได้', setDoc(doc(mkc('PL'), 'approvals', 'r2'), rq('PL')));
    await no('อนุมัติ: แอดมินอนุมัติเองไม่ได้', fl.updateDoc(doc(AD, 'approvals', 'r1'), { status: 'approved' }));
    await no('อนุมัติ: แอดมินแก้โลโก้เองไม่ได้', setDoc(doc(AD, 'config', 'about'), { tagline: 'x' }));
    await yes('อนุมัติ: เจ้าของอนุมัติได้', fl.updateDoc(doc(OW, 'approvals', 'r1'), { status: 'approved' }));
    await yes('อนุมัติ: เจ้าของลบโพสต์ได้', fl.deleteDoc(doc(OW, 'posts', 'ZZ_1')));
  }
  { // v2.451 แชตโลกส่งสื่อ
    const S = mkc('PL'); const w = (x) => Object.assign({ src: 'app', from: 'PL', fn: 'a', text: '', ts: 1 }, x);
    const au = 'https://res.cloudinary.com/v2kacv7m/video/upload/f_mp3/yuko/chat/PL/abc.mp3';
    await yes('แชตโลก: ส่งเสียงได้', wcPut(S, 'm1', w({ mtype: 'audio', url: au, dur: 5, peaks: '12345' })));
    await yes('แชตโลก: ส่งรูปได้', wcPut(S, 'm2', w({ mtype: 'image', url: 'https://res.cloudinary.com/v2kacv7m/image/upload/q_auto/yuko/chat/PL/abc' })));
    await no('แชตโลก: ลิงก์สื่อนอกระบบไม่ได้', wcPut(S, 'm3', w({ mtype: 'image', url: 'https://evil.example/a.png' })));
    await no('แชตโลก: ข้อความว่างไม่มีสื่อไม่ได้', wcPut(S, 'm4', w({})));
  }
  { // v2.454 แชตกลุ่ม + ปฏิทิน
    const fl = require('/tmp/yfb/node_modules/firebase/firestore');
    await env.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), 'friendships', 'G1_G2'), { users: ['G1', 'G2'], status: 'accepted' }); });
    const A = mkc('G1'), B = mkc('G2'), X = mkc('G9');
    await yes('กลุ่ม: สร้างเองได้', setDoc(doc(A, 'groupChats', 'g1'), { name: 'ทีม', ic: '💜', owner: 'G1', mem: ['G1'], ts: 1 }));
    await no('กลุ่ม: สร้างพร้อมยัดคนอื่นไม่ได้', setDoc(doc(A, 'groupChats', 'g2'), { name: 'ทีม', ic: '💜', owner: 'G1', mem: ['G1', 'G9'], ts: 1 }));
    await no('กลุ่ม: เชิญคนไม่ใช่เพื่อนไม่ได้', fl.updateDoc(doc(A, 'groupChats', 'g1'), { mem: fl.arrayUnion('G9') }));
    await yes('กลุ่ม: เชิญเพื่อนได้', fl.updateDoc(doc(A, 'groupChats', 'g1'), { mem: fl.arrayUnion('G2') }));
    await yes('กลุ่ม: สมาชิกส่งข้อความได้', setDoc(doc(B, 'groupChats', 'g1', 'messages', 'm1'), { from: 'G2', fn: 'b', text: 'hi', ts: 1 }));
    await no('กลุ่ม: คนนอกอ่านไม่ได้', getDoc(doc(X, 'groupChats', 'g1', 'messages', 'm1')));
    await no('กลุ่ม: คนนอกส่งไม่ได้', setDoc(doc(X, 'groupChats', 'g1', 'messages', 'm2'), { from: 'G9', fn: 'x', text: 'hi', ts: 1 }));
    await yes('ปฏิทินกลุ่ม: สมาชิกเพิ่มได้', setDoc(doc(B, 'groupChats', 'g1', 'events', 'e1'), { title: 'กินข้าว', date: '2027-01-01', time: '18:00', note: '', by: 'G2', byName: 'b', ts: 1, going: {} }));
    await yes('ปฏิทินกลุ่ม: ตอบรับของตัวเองได้', fl.updateDoc(doc(A, 'groupChats', 'g1', 'events', 'e1'), { 'going.G1': true }));
    await no('ปฏิทินกลุ่ม: ตอบแทนคนอื่นไม่ได้', fl.updateDoc(doc(A, 'groupChats', 'g1', 'events', 'e1'), { 'going.G2': true }));
    await setDoc(doc(A, 'groupChats', 'g1', 'messages', 'r1'), { from: 'G1', fn: 'a', text: 'hi', ts: 2, st: true, ref: { n: 'b', t: 'x' } });
    await yes('กลุ่ม: แก้ข้อความตัวเองได้', fl.updateDoc(doc(A, 'groupChats', 'g1', 'messages', 'r1'), { text: 'แก้', edited: true }));
    await no('กลุ่ม: แก้ข้อความคนอื่นไม่ได้', fl.updateDoc(doc(B, 'groupChats', 'g1', 'messages', 'r1'), { text: 'x', edited: true }));
    await yes('กลุ่ม: รีแอคของตัวเองได้', fl.updateDoc(doc(B, 'groupChats', 'g1', 'messages', 'r1'), { 'rx.G2': '❤️' }));
    await no('กลุ่ม: รีแอคแทนคนอื่นไม่ได้', fl.updateDoc(doc(B, 'groupChats', 'g1', 'messages', 'r1'), { 'rx.G1': '❤️' }));
    await yes('กลุ่ม: บันทึกอ่านแล้วของตัวเอง', fl.updateDoc(doc(B, 'groupChats', 'g1'), { 'read.G2': 5 }));
    await no('กลุ่ม: สมาชิกเปลี่ยนชื่อกลุ่มไม่ได้', fl.updateDoc(doc(B, 'groupChats', 'g1'), { name: 'ใหม่', ic: '🔥' }));
    await yes('กลุ่ม: หัวกลุ่มเปลี่ยนชื่อได้', fl.updateDoc(doc(A, 'groupChats', 'g1'), { name: 'ชื่อใหม่', ic: '🔥' }));
    await yes('กลุ่ม: สมาชิกออกเองได้', fl.updateDoc(doc(B, 'groupChats', 'g1'), { mem: fl.arrayRemove('G2') }));
  }
  { // v2.459 สิทธิ์ผู้สนับสนุน
    await env.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), 'roles', 'PK'), { role: 'moderator', updatedBy: 'x' }); });
    const M = mkc('PK'), S = mkc('PL'), k = (by) => ({ title: 'ธีมใหม่', desc: '', icon: '🎨', stage: 'early', by, ts: 1 });
    await yes('สิทธิ์ผู้สนับสนุน: ผู้ดูแลเพิ่มได้', setDoc(doc(M, 'perks', 'p1'), k('PK')));
    await yes('สิทธิ์ผู้สนับสนุน: สมาชิกอ่านได้', getDoc(doc(S, 'perks', 'p1')));
    await no('สิทธิ์ผู้สนับสนุน: สมาชิกเพิ่มไม่ได้', setDoc(doc(S, 'perks', 'p2'), k('PL')));
    await no('สิทธิ์ผู้สนับสนุน: ผู้ดูแลให้สถานะผู้สนับสนุนเองไม่ได้', setDoc(doc(M, 'supporters', 'PL'), { since: 1 }));
  }
  { // v2.463 ฟอร์มเพลง
    const OW = env.authenticatedContext('OWN', { email: 'tetsuyatabasa@gmail.com', email_verified: true }).firestore();
    const full = { title: 'a', artist: 'b', url: 'https://res.cloudinary.com/v2kacv7m/video/upload/f_mp3/x.mp3', pid: 'x', by: 'OWN', ts: 1, album: '', year: '2026', mood: 'ชิล', copyright: 'c', license: 'own', link: '', cover: 'https://res.cloudinary.com/v2kacv7m/image/upload/q_auto/x', hidden: false };
    await yes('คลังเพลง: เจ้าของเพิ่มพร้อมข้อมูลครบ', setDoc(doc(OW, 'musicLib', 'f1'), full));
    await yes('คลังเพลง: ใส่เครดิตได้', setDoc(doc(OW, 'musicLib', 'f1'), Object.assign({}, full, { credits: { sing: 'เอ, บี', master: 'ซี' } })));
    await no('คลังเพลง: เครดิตฟิลด์แปลกไม่ได้', setDoc(doc(OW, 'musicLib', 'f9'), Object.assign({}, full, { credits: { x: '1' } })));
    await no('คลังเพลง: เครดิตยาวเกินไม่ได้', setDoc(doc(OW, 'musicLib', 'f9'), Object.assign({}, full, { credits: { sing: 'ก'.repeat(201) } })));
    { const S = env.authenticatedContext('PL', { email: 'PL@x.co', email_verified: true }).firestore(), H = (n, x) => Array.from({ length: n }, (_, i) => Object.assign({ n: 'ฮุก', a: i * 10, d: 30 }, x)), put = hl => setDoc(doc(OW, 'musicLib', 'f1'), Object.assign({}, full, { hl }));
      await yes('ไฮไลท์เพลง: 6 ท่อนได้', put(H(6))); await no('ไฮไลท์เพลง: 7 ท่อนไม่ได้', put(H(7))); await no('ไฮไลท์เพลง: สมาชิกตั้งเองไม่ได้', setDoc(doc(S, 'musicLib', 'f1'), Object.assign({}, full, { hl: H(1) })));
      await yes('ทีมงาน: เจ้าของจัดหมวดได้', setDoc(doc(OW, 'config', 'team'), { groups: [], ts: 1 })); await yes('ทีมงาน: สมาชิกอ่านได้', getDoc(doc(S, 'config', 'team'))); await no('ทีมงาน: สมาชิกแก้ไม่ได้', setDoc(doc(S, 'config', 'team'), { groups: [], ts: 1 })); }
    await yes('คลังเพลง: มีเนื้อเพลงได้', setDoc(doc(OW, 'musicLib', 'f1'), Object.assign({}, full, { lyrics: 'ล า' })));
    await no('คลังเพลง: ไม่ระบุสิทธิ์ไม่ได้', setDoc(doc(OW, 'musicLib', 'f9'), Object.assign({}, full, { license: '' })));
    await no('คลังเพลง: ได้รับอนุญาตแต่ไม่มีหลักฐานไม่ได้', setDoc(doc(OW, 'musicLib', 'f9'), Object.assign({}, full, { license: 'permission', copyright: '', link: '' })));
    await env.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), 'musicLib', 'old1'), { title: 'o', artist: '', url: full.url, pid: 'x', by: 'OWN', ts: 1 }); });
    await yes('คลังเพลง: ซ่อนเพลงเก่าที่ยังไม่ระบุสิทธิ์ได้', require('/tmp/yfb/node_modules/firebase/firestore').updateDoc(doc(OW, 'musicLib', 'old1'), { hidden: true }));
    await no('คลังเพลง: สมาชิกลบไม่ได้', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(mkc('PL'), 'musicLib', 'old1')));
    await yes('คลังเพลง: เจ้าของลบได้', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(OW, 'musicLib', 'old1')));
    await yes('คลังเพลง: บันทึกแบบร่าง (ซ่อน) ได้', setDoc(doc(OW, 'musicLib', 'dr1'), Object.assign({}, full, { license: '', copyright: '', link: '', artist: '', hidden: true })));
    await yes('คลังเพลง: เจ้าของแก้ไขได้', setDoc(doc(OW, 'musicLib', 'f1'), Object.assign({}, full, { title: 'ใหม่', hidden: true })));
    await no('คลังเพลง: สมาชิกแก้ไม่ได้', setDoc(doc(mkc('PL'), 'musicLib', 'f1'), Object.assign({}, full, { by: 'PL' })));
    await no('คลังเพลง: ปกจากเว็บนอกไม่ได้', setDoc(doc(OW, 'musicLib', 'f2'), Object.assign({}, full, { cover: 'https://evil.example/a.png' })));
  }
  { // v2.465 วันเกิด
    const U = mkc('BD1'), t = new Date(Date.now() + 7 * 3600000), fl = require('/tmp/yfb/node_modules/firebase/firestore');
    const bd = (o) => Object.assign({ y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), day: t.toISOString().slice(0, 10), v: 'f', url: '', title: '', at: fl.serverTimestamp() }, o || {});
    const url = 'https://res.cloudinary.com/v2kacv7m/video/upload/f_mp3/yuko/audio/BD1/abc123.mp3';
    await yes('วันเกิด: สร้างโปรไฟล์ปกติ', setDoc(doc(U, 'users', 'BD1'), { username: 'bd1' }));
    await no('วันเกิด: ตั้งวันที่ไม่ใช่วันนี้ไม่ได้', fl.updateDoc(doc(U, 'users', 'BD1'), { bd: bd({ d: t.getUTCDate() === 1 ? 2 : 1 }) }));
    await yes('วันเกิด: ตั้งวันนี้ได้', fl.updateDoc(doc(U, 'users', 'BD1'), { bd: bd() }));
    await yes('วันเกิด: ใส่เพลงตัวเองได้', fl.updateDoc(doc(U, 'users', 'BD1'), { 'bd.url': url, 'bd.title': 'x' }));
    await no('วันเกิด: เพลงของคนอื่น/เว็บนอกไม่ได้', fl.updateDoc(doc(U, 'users', 'BD1'), { 'bd.url': 'https://evil.example/a.mp3' }));
    await no('วันเกิด: ลบฟิลด์ทิ้งเพื่อตั้งใหม่ไม่ได้', fl.updateDoc(doc(U, 'users', 'BD1'), { bd: fl.deleteField() }));
    await yes('วันเกิด: แก้โปรไฟล์อื่นได้ตามปกติ', setDoc(doc(U, 'users', 'BD1'), { bio: 'hi' }, { merge: true }));
    const old = { y: 2020, m: 1, d: 1, day: '2020-01-01', v: 'f', url, title: 'x', at: fl.Timestamp.fromMillis(Date.now() - 100 * 86400000) };
    await env.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), 'users', 'BD1'), { username: 'bd1', bd: old }); });
    await yes('วันเกิด: หมดวันแล้วล้างเพลงได้', fl.updateDoc(doc(U, 'users', 'BD1'), { 'bd.url': '', 'bd.title': '' }));
    await no('วันเกิด: เปลี่ยนวันก่อนครบรอบปีไม่ได้', fl.updateDoc(doc(U, 'users', 'BD1'), { bd: bd() }));
  }
  { // v2.471 สิทธิ์ส่งเพลง
    await env.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), 'roles', 'ME1'), { role: 'admin', updatedBy: 'x' }); });
    const AD = mkc('ME1'), OW = env.authenticatedContext('OWN', { email: 'tetsuyatabasa@gmail.com', email_verified: true }).firestore();
    const req = { type: 'song', data: { title: 'x' }, reason: '', by: 'ME1', byName: 'a', ts: 1, status: 'pending' };
    await no('ส่งเพลง: แอดมินที่ยังไม่ได้สิทธิ์ส่งไม่ได้', setDoc(doc(AD, 'approvals', 's1'), req));
    await no('ส่งเพลง: แอดมินให้สิทธิ์ตัวเองไม่ได้', setDoc(doc(AD, 'musicEditors', 'ME1'), { by: 'ME1', ts: 1 }));
    await yes('ส่งเพลง: เจ้าของให้สิทธิ์ได้', setDoc(doc(OW, 'musicEditors', 'ME1'), { by: 'OWN', ts: 1 }));
    await yes('ส่งเพลง: ได้สิทธิ์แล้วส่งคำขอได้', setDoc(doc(AD, 'approvals', 's2'), req));
    await env.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), 'roles', 'ME2'), { role: 'moderator', updatedBy: 'x' }); });
    const MD = mkc('ME2'), req2 = Object.assign({}, req, { by: 'ME2' });
    await no('ส่งเพลง: ผู้ดูแลที่ยังไม่ได้สิทธิ์ส่งไม่ได้', setDoc(doc(MD, 'approvals', 's4'), req2));
    await yes('ส่งเพลง: เจ้าของให้สิทธิ์ผู้ดูแลได้', setDoc(doc(OW, 'musicEditors', 'ME2'), { by: 'OWN', ts: 1 }));
    await yes('ส่งเพลง: ผู้ดูแลที่ได้สิทธิ์ส่งคำขอได้', setDoc(doc(MD, 'approvals', 's5'), req2));
    await no('ส่งเพลง: ผู้ดูแลเขียนคลังตรงไม่ได้', setDoc(doc(MD, 'musicLib', 's6'), { title: 'x', artist: 'a', url: 'https://res.cloudinary.com/v2kacv7m/video/upload/f_mp3/x.mp3', pid: 'x', by: 'ME2', ts: 1 }));
    await no('ส่งเพลง: แอดมินเขียนคลังตรงไม่ได้', setDoc(doc(AD, 'musicLib', 's3'), { title: 'x', artist: 'a', url: 'https://res.cloudinary.com/v2kacv7m/video/upload/f_mp3/x.mp3', pid: 'x', by: 'ME1', ts: 1 }));
  }
  { // v2.531 เสียงพากย์ + คลังมีม
    const OW = env.authenticatedContext('OWN', { email: 'tetsuyatabasa@gmail.com', email_verified: true }).firestore();
    await env.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), 'roles', 'VM'), { role: 'moderator', updatedBy: 'x' }); });
    const VA = mkc('VA1'), U2 = mkc('VU2'), MD = mkc('VM');
    const v = (by, st) => ({ text: 'ฮิๆ', norm: 'ฮิๆ', moods: ['joy'], persona: '', url: 'https://res.cloudinary.com/v2kacv7m/video/upload/f_mp3/a.mp3', status: st, by: by, byName: 'n', ts: 1 });
    await no('พากย์: ไม่มีสิทธิ์ส่งไม่ได้', setDoc(doc(VA, 'petVoice', 'p1'), v('VA1', 'pending')));
    await no('พากย์: ให้สิทธิ์ตัวเองไม่ได้', setDoc(doc(VA, 'voiceActors', 'VA1'), { by: 'VA1', ts: 1 }));
    await yes('พากย์: เจ้าของให้สิทธิ์', setDoc(doc(OW, 'voiceActors', 'VA1'), { by: 'OWN', ts: 1 }));
    { const FS = require('/tmp/yfb/node_modules/firebase/firestore'), mk = x => env.authenticatedContext(x, { email: x + '@x.co', email_verified: true }).firestore(), G1 = mk('WG1'), G2 = mk('WG2'), p = (d, u, n) => setDoc(doc(d, 'weekGoal', '2968', 'u', u), { n, ts: FS.serverTimestamp() });
      await yes('เป้าหมายรวม: ส่งของตัวเองได้', p(G1, 'WG1', 5)); await yes('เป้าหมายรวม: เพิ่มได้', p(G1, 'WG1', 6)); await no('เป้าหมายรวม: ลดไม่ได้', p(G1, 'WG1', 2)); await no('เป้าหมายรวม: เกิน 50 ไม่ได้', p(G1, 'WG1', 51)); await no('เป้าหมายรวม: ส่งแทนคนอื่นไม่ได้', p(G2, 'WG1', 9));
      await yes('เป้าหมายรวม: นับรวมได้', FS.getCountFromServer(FS.query(FS.collection(G2, 'weekGoal', '2968', 'u'), FS.where('n', '>=', 5)))); }
    { const FS = require('/tmp/yfb/node_modules/firebase/firestore'), HP = env.authenticatedContext('HLP', { email: 'hlp@x.co', email_verified: true }).firestore(), OWr = env.authenticatedContext('OWN', { email: 'tetsuyatabasa@gmail.com', email_verified: true }).firestore(), fb = (t, id) => ({ uid: 'QQ', type: t, text: 'ข้อความทดสอบ', status: 'new', note: '' });
      await env.withSecurityRulesDisabled(async c => { const d = c.firestore(); await setDoc(doc(d, 'feedback', 'hb'), fb('bug')); await setDoc(doc(d, 'feedback', 'hr'), fb('report')); });
      await no('ผู้ช่วยบั๊ก: ก่อนได้ยศอ่านไม่ได้', getDoc(doc(HP, 'feedback', 'hb'))); await yes('ผู้ช่วยบั๊ก: เจ้าของให้ยศได้', setDoc(doc(OWr, 'roles', 'HLP'), { role: 'helper', updatedBy: 'OWN', username: 'h', displayName: 'h' }));
      await yes('ผู้ช่วยบั๊ก: เห็นรายการบั๊ก', FS.getDocs(FS.query(FS.collection(HP, 'feedback'), FS.where('type', 'in', ['bug', 'feature'])))); await no('ผู้ช่วยบั๊ก: ไม่เห็นเรื่องร้องเรียนคน', getDoc(doc(HP, 'feedback', 'hr'))); await no('ผู้ช่วยบั๊ก: ดึงทั้งหมดไม่ได้', FS.getDocs(FS.collection(HP, 'feedback')));
      const up = x => updateDoc(doc(HP, 'feedback', 'hb'), Object.assign({ status: 'planned', note: 'เจอเหมือนกัน', reviewedBy: 'HLP', reviewedAt: 1 }, x)); await yes('ผู้ช่วยบั๊ก: ยืนยันบั๊กได้', up({})); await no('ผู้ช่วยบั๊ก: ปิดงานเองไม่ได้', up({ status: 'done' })); await no('ผู้ช่วยบั๊ก: แก้ข้อความคนอื่นไม่ได้', up({ text: 'x' })); await no('ผู้ช่วยบั๊ก: ให้ยศตัวเองเพิ่มไม่ได้', setDoc(doc(HP, 'roles', 'HLP'), { role: 'admin', updatedBy: 'HLP' }));
      await yes('ยศ: ระงับแล้วเก็บยศเดิมได้', setDoc(doc(OWr, 'roles', 'HLP'), { role: 'suspended', updatedBy: 'OWN', prevRole: 'helper', prevPerms: { ai: false }, suspendedUntil: 0 })); await no('ยศ: ฝากยศเจ้าของไว้คืนไม่ได้', setDoc(doc(OWr, 'roles', 'HLP'), { role: 'suspended', updatedBy: 'OWN', prevRole: 'owner' })); }
    { const { query: qy, collection: cl, where: wh, getDocs: gd, serverTimestamp: st, Timestamp: TS } = require('/tmp/yfb/node_modules/firebase/firestore'), yr = n => TS.fromMillis(Date.now() - n * 365.25 * 864e5), mk = x => env.authenticatedContext(x, { email: x + '@x.co', email_verified: true }).firestore(), KID = mk('AG10'), TEEN = mk('AG15'), ADU = mk('AG20'), NOA = mk('AG0');
      const OWv = env.authenticatedContext('OWN', { email: 'tetsuyatabasa@gmail.com', email_verified: true }).firestore(), qs = (d, x) => gd(qy(cl(d, 'petVoice'), wh('status', '==', x)));
      await yes('อายุ: ตั้งวันเกิดครั้งแรกได้', setDoc(doc(KID, 'ageGate', 'AG10'), { born: yr(10), at: st() })); await yes('อายุ: 15 ปี', setDoc(doc(TEEN, 'ageGate', 'AG15'), { born: yr(15), at: st() })); await yes('อายุ: 20 ปี', setDoc(doc(ADU, 'ageGate', 'AG20'), { born: yr(20), at: st() }));
      await no('อายุ: แก้วันเกิดเองทีหลังไม่ได้', setDoc(doc(KID, 'ageGate', 'AG10'), { born: yr(30), at: st() })); await no('อายุ: ตั้งแทนคนอื่นไม่ได้', setDoc(doc(KID, 'ageGate', 'AG0'), { born: yr(30), at: st() })); await no('อายุ: คนอื่นอ่านวันเกิดไม่ได้', getDoc(doc(KID, 'ageGate', 'AG20')));
      await yes('เรท: เจ้าของเผยแพร่ 18+', setDoc(doc(OWv, 'petVoice', 'r18'), Object.assign(v('OWN', 'live18'), { rate: '18', rude: true, lv: 3 }))); await yes('เรท: เจ้าของเผยแพร่ 13+', setDoc(doc(OWv, 'petVoice', 'r13'), Object.assign(v('OWN', 'live13'), { rate: '13' })));
      await no('เรท: เสียง 18+ เผยแพร่เป็นทั่วไปไม่ได้', setDoc(doc(OWv, 'petVoice', 'rx'), Object.assign(v('OWN', 'live'), { rate: '18' }))); await no('เรท: คำหยาบต้องไม่เป็นเรททั่วไป', setDoc(doc(VA, 'petVoice', 'ry'), Object.assign(v('VA1', 'pending'), { rude: true })));
      await no('เรท: เด็กอ่าน 18+ ไม่ได้', getDoc(doc(KID, 'petVoice', 'r18'))); await no('เรท: เด็กอ่าน 13+ ไม่ได้', qs(KID, 'live13')); await no('เรท: วัยรุ่นอ่าน 18+ ไม่ได้', qs(TEEN, 'live18')); await yes('เรท: วัยรุ่นอ่าน 13+ ได้', qs(TEEN, 'live13')); await yes('เรท: ผู้ใหญ่อ่าน 18+ ได้', qs(ADU, 'live18')); await no('เรท: ยังไม่ตั้งอายุอ่าน 13+ ไม่ได้', qs(NOA, 'live13')); await yes('เรท: ทุกคนอ่านเสียงทั่วไปได้', qs(NOA, 'live')); }
    await yes('พากย์: ระบุเพศเสียงและแทนเสียงเดิมได้', setDoc(doc(VA, 'petVoice', 'sx1'), Object.assign(v('VA1', 'pending'), { sex: 'f', rep: 'old1' })));
    await no('พากย์: เพศแปลกไม่ได้', setDoc(doc(VA, 'petVoice', 'sx2'), Object.assign(v('VA1', 'pending'), { sex: 'z' })));
    await no('พากย์: rep ยาวเกินไม่ได้', setDoc(doc(VA, 'petVoice', 'sx3'), Object.assign(v('VA1', 'pending'), { rep: 'a'.repeat(61) })));
    await yes('พากย์: นักพากย์ส่ง pending', setDoc(doc(VA, 'petVoice', 'p2'), v('VA1', 'pending')));
    await no('พากย์: นักพากย์เปิด live เองไม่ได้', setDoc(doc(VA, 'petVoice', 'p3'), v('VA1', 'live')));
    await no('พากย์: คนอื่นอ่าน pending ไม่ได้', getDoc(doc(U2, 'petVoice', 'p2')));
    await no('พากย์: นักพากย์อนุมัติเองไม่ได้', updateDoc(doc(VA, 'petVoice', 'p2'), { status: 'live' }));
    await yes('พากย์: เจ้าของอนุมัติ', updateDoc(doc(OW, 'petVoice', 'p2'), { status: 'live' }));
    await yes('พากย์: ทุกคนฟังอันที่ live', getDoc(doc(U2, 'petVoice', 'p2')));
    { // v2.548 ยศ creator / voice + สมาชิกธรรมดาที่ได้สิทธิ์เพลง
      for (const [u, r] of [['CR1', 'creator'], ['VO1', 'voice']]) await yes('ยศ: เจ้าของให้ ' + r, setDoc(doc(OW, 'roles', u), { role: r, updatedBy: 'OWN' }));
      const CR = mkc('CR1'), VO = mkc('VO1'), MB = mkc('MB1'), sq = (by) => ({ type: 'song', data: { title: 'x' }, reason: '', by, byName: 'a', ts: 1, status: 'pending' });
      await no('ยศ: ตั้งให้ตัวเองไม่ได้', setDoc(doc(MB, 'roles', 'MB1'), { role: 'creator', updatedBy: 'MB1' }));
      await yes('ยศ Creator: ส่งเสียงพากย์', setDoc(doc(CR, 'petVoice', 'c1'), v('CR1', 'pending'))); await yes('ยศ Creator: ส่งเพลง', setDoc(doc(CR, 'approvals', 'cs1'), sq('CR1'))); await no('ยศ Creator: เผยแพร่เสียงเองไม่ได้', setDoc(doc(CR, 'petVoice', 'c2'), v('CR1', 'live')));
      await yes('ยศนักพากย์: ส่งเสียงพากย์', setDoc(doc(VO, 'petVoice', 'o1'), v('VO1', 'pending'))); await no('ยศนักพากย์: ส่งเพลงไม่ได้', setDoc(doc(VO, 'approvals', 'os1'), sq('VO1'))); await no('ยศ Creator: ส่งคำขอลบโพสต์ไม่ได้', setDoc(doc(CR, 'approvals', 'cs2'), Object.assign(sq('CR1'), { type: 'delpost' })));
      const vl = (by, o) => Object.assign({ text: 'จัดไปวัยรุ่น', mood: 'joy', by, ts: 1 }, o || {}); await yes('ประโยค: นักพากย์เพิ่มได้', setDoc(doc(VO, 'voiceLines', 'l1'), vl('VO1'))); await no('ประโยค: สมาชิกเพิ่มไม่ได้', setDoc(doc(MB, 'voiceLines', 'l2'), vl('MB1'))); await no('ประโยค: อารมณ์นอกชุด', setDoc(doc(VO, 'voiceLines', 'l3'), vl('VO1', { mood: 'x' }))); await yes('ประโยค: ทุกคนอ่านได้', getDoc(doc(MB, 'voiceLines', 'l1'))); await no('ประโยค: ลบของคนอื่นไม่ได้', deleteDoc(doc(CR, 'voiceLines', 'l1')));
      const dy = new Date().toISOString().slice(0, 10), au = (o) => Object.assign({ text: 'พุงจะแตกแล้วเพื่อน', mood: 'eat', by: 'MB1', ts: Date.now(), auto: true }, o || {}); await yes('น้องคิดเอง: สมาชิกส่งเข้าคิวได้', setDoc(doc(MB, 'voiceLines', 'MB1_' + dy + '_0'), au())); await no('น้องคิดเอง: เขียนทับไม่ได้', setDoc(doc(MB, 'voiceLines', 'MB1_' + dy + '_0'), au({ text: 'อันใหม่' }))); await no('น้องคิดเอง: เกินโควตา', setDoc(doc(MB, 'voiceLines', 'MB1_' + dy + '_5'), au())); await no('น้องคิดเอง: เลขเอกสารอิสระไม่ได้', setDoc(doc(MB, 'voiceLines', 'zzz'), au())); await no('น้องคิดเอง: มีลิงก์/เบอร์', setDoc(doc(MB, 'voiceLines', 'MB1_' + dy + '_1'), au({ text: 'โทร 0812345678' })));
      await env.withSecurityRulesDisabled(async (c) => { await setDoc(doc(c.firestore(), 'posts', 'CR1_p9'), { authorUid: 'CR1', text: 'x', ts: 1, privacy: 'public' }); }); const ps = (o) => Object.assign({ p: 'CR1_p9', o: 'CR1', u: 'MB1', k: 'dm', to: '', ts: Date.now() }, o || {});
      await yes('แชร์: บันทึกของตัวเอง', setDoc(doc(MB, 'postShares', 'CR1_p9_MB1_dm'), ps())); await yes('แชร์: ไปไทม์ไลน์พร้อมปลายทาง', setDoc(doc(MB, 'postShares', 'CR1_p9_MB1_feed'), ps({ k: 'feed', to: 'MB1_post_1' }))); await no('แชร์: ทางแชตใส่ปลายทางไม่ได้', setDoc(doc(MB, 'postShares', 'CR1_p9_MB1_dm'), ps({ to: 'VO1' }))); await no('แชร์: ปลอมเป็นคนอื่น', setDoc(doc(MB, 'postShares', 'CR1_p9_VO1_dm'), ps({ u: 'VO1' }))); await no('แชร์: ปลอมเจ้าของโพสต์', setDoc(doc(MB, 'postShares', 'CR1_p9_MB1_ext'), ps({ k: 'ext', o: 'VO1' }))); await no('แชร์: โพสต์ไม่มีจริง', setDoc(doc(MB, 'postShares', 'zz_MB1_dm'), ps({ p: 'zz' }))); await yes('แชร์: เจ้าของโพสต์อ่านได้', getDoc(doc(CR, 'postShares', 'CR1_p9_MB1_dm')));
      const sn = () => ({ t: Date.now(), at: serverTimestamp() }); await yes('อ่านแล้ว: ของตัวเอง', setDoc(doc(MB, 'wcSeen', 'MB1'), sn())); await no('อ่านแล้ว: เขียนรัวไม่ได้', setDoc(doc(MB, 'wcSeen', 'MB1'), sn())); await no('อ่านแล้ว: แทนคนอื่นไม่ได้', setDoc(doc(MB, 'wcSeen', 'CR1'), sn()));
      const mm = (fx) => ({ url: 'https://res.cloudinary.com/v2kacv7m/image/upload/a.jpg', keys: ['ขำ'], by: 'CR1', ts: 1, status: 'pending', fx }); await yes('มีม: ใส่ท่าขยับ', setDoc(doc(CR, 'memes', 'fx1'), mm('laugh'))); await no('มีม: ท่านอกชุด', setDoc(doc(CR, 'memes', 'fx2'), mm('evil')));
      await no('เพลง: สมาชิกไม่มีสิทธิ์', setDoc(doc(MB, 'approvals', 'ms1'), sq('MB1'))); await yes('เพลง: ให้สิทธิ์สมาชิก', setDoc(doc(OW, 'musicEditors', 'MB1'), { by: 'OWN', ts: 1 })); await yes('เพลง: สมาชิกที่ได้สิทธิ์ส่งได้', setDoc(doc(MB, 'approvals', 'ms1'), sq('MB1'))); }
    await no('มีม: ผู้ดูแลเผยแพร่เองไม่ได้', setDoc(doc(MD, 'memes', 'm0'), { url: 'https://res.cloudinary.com/v2kacv7m/image/upload/a.jpg', keys: ['ขำ'], by: 'VM', ts: 1, status: 'live' }));
    await yes('มีม: ผู้ดูแลส่งรออนุมัติ', setDoc(doc(MD, 'memes', 'm1'), { url: 'https://res.cloudinary.com/v2kacv7m/image/upload/a.jpg', keys: ['ขำ'], by: 'VM', ts: 1, status: 'pending' }));
    await no('มีม: สมาชิกอ่าน pending ไม่ได้', getDoc(doc(U2, 'memes', 'm1')));
    await no('มีม: ผู้ดูแลอนุมัติเองไม่ได้', updateDoc(doc(MD, 'memes', 'm1'), { status: 'live' }));
    await yes('มีม: เจ้าของอนุมัติ', updateDoc(doc(OW, 'memes', 'm1'), { status: 'live' }));
    await yes('ป้าย: สมาชิกอ่านรายชื่อนักพากย์ได้', getDoc(doc(U2, 'voiceActors', 'VA1')));
    await no('มีม: สมาชิกเพิ่มไม่ได้', setDoc(doc(U2, 'memes', 'm2'), { url: 'https://res.cloudinary.com/v2kacv7m/image/upload/a.jpg', keys: ['ขำ'], by: 'VU2', ts: 1 }));
    await yes('มีม: สมาชิกส่งรออนุมัติได้', setDoc(doc(U2, 'memes', 'm3'), { url: 'https://res.cloudinary.com/v2kacv7m/image/upload/a.jpg', keys: ['ขำ'], by: 'VU2', ts: 1, status: 'pending' }));
    await no('มีม: สมาชิกเผยแพร่เองไม่ได้', setDoc(doc(U2, 'memes', 'm4'), { url: 'https://res.cloudinary.com/v2kacv7m/image/upload/a.jpg', keys: ['ขำ'], by: 'VU2', ts: 1, status: 'live' }));
    await yes('มีม: สมาชิกถอนของตัวเองที่รออยู่ได้', deleteDoc(doc(U2, 'memes', 'm3')));
    await yes('มีม: แนบเสียงได้', setDoc(doc(U2, 'memes', 'm5'), { url: 'https://res.cloudinary.com/v2kacv7m/image/upload/a.jpg', keys: ['ขำ'], by: 'VU2', ts: 1, status: 'pending', snd: 'https://res.cloudinary.com/v2kacv7m/video/upload/f_mp3/a.mp3' }));
    await no('มีม: เสียงจากเว็บนอกไม่ได้', setDoc(doc(U2, 'memes', 'm6'), { url: 'https://res.cloudinary.com/v2kacv7m/image/upload/a.jpg', keys: ['ขำ'], by: 'VU2', ts: 1, status: 'pending', snd: 'https://evil.example/a.mp3' }));
    await yes('ยอดเข้าชมโปรไฟล์: นับได้ทีละ 1', setDoc(doc(U2, 'stats', 'pf_ABC'), { v: 1 }));
    await yes('ยอดเข้าชมโปรไฟล์: รายสัปดาห์', setDoc(doc(U2, 'stats', 'pw2970_ABC'), { v: 1, w: 2970 }));
    await no('ยอดเข้าชมโปรไฟล์: ปั๊มทีละ 50 ไม่ได้', updateDoc(doc(U2, 'stats', 'pf_ABC'), { v: 51 }));
    await yes('มีม: ทุกคนอ่านได้', getDoc(doc(U2, 'memes', 'm1')));
    await no('มีม: สมาชิกลบไม่ได้', deleteDoc(doc(U2, 'memes', 'm1')));
  }
  { // v2.543 ยอดวิว ความนิยม ศิลปิน
    const OW = env.authenticatedContext('OWN', { email: 'tetsuyatabasa@gmail.com', email_verified: true }).firestore();
    const A = mkc('VW1'), B = mkc('VW2');
    await yes('วิว: บันทึกของตัวเอง', setDoc(doc(A, 'views', 'st_abc123', 'by', 'VW1'), { ts: 1 }));
    await no('วิว: บันทึกแทนคนอื่นไม่ได้', setDoc(doc(A, 'views', 'st_abc123', 'by', 'VW2'), { ts: 1 }));
    await yes('วิว: อ่านได้', getDoc(doc(B, 'views', 'st_abc123', 'by', 'VW1')));
    await yes('นิยม: สร้าง', setDoc(doc(A, 'stats', 'mk_item1'), { v: 1 }));
    await yes('นิยม: เพิ่มทีละ 1', setDoc(doc(B, 'stats', 'mk_item1'), { v: 2, b: 1 }));
    await no('นิยม: กระโดดไม่ได้', setDoc(doc(B, 'stats', 'mk_item1'), { v: 50, b: 1 }));
    await no('นิยม: ลดไม่ได้', setDoc(doc(B, 'stats', 'mk_item1'), { v: 1, b: 0 }));
    await yes('นิยม: เพลงรายสัปดาห์', setDoc(doc(B, 'stats', 'mw2652_s1'), { v: 1, w: 2652 }));
    await no('นิยม: คีย์มั่วไม่ได้', setDoc(doc(B, 'stats', 'zz_1'), { v: 1 }));
    await no('ศิลปิน: สมาชิกแก้ไม่ได้', setDoc(doc(A, 'artists', 'melon'), { name: 'x' }));
    await yes('ศิลปิน: เจ้าของแก้ได้', setDoc(doc(OW, 'artists', 'melon'), { name: 'x' }));
    await yes('ติดตาม: ของตัวเอง', setDoc(doc(A, 'artistFollows', 'VW1_melon'), { u: 'VW1', a: 'melon', ts: 1 }));
    await no('ติดตาม: แทนคนอื่นไม่ได้', setDoc(doc(A, 'artistFollows', 'VW2_melon'), { u: 'VW2', a: 'melon', ts: 1 }));
    await yes('ติดตาม: เลิกได้', deleteDoc(doc(A, 'artistFollows', 'VW1_melon')));
    await yes('เสียง: ผูกกับของได้', updateDoc(doc(OW, 'petVoice', 'p2'), { tg: 't_hat' }));
  }
  { // v2.477 เพลงหน้าโปรไฟล์
    const U = mkc('PS1'), fl = require('/tmp/yfb/node_modules/firebase/firestore');
    await setDoc(doc(U, 'users', 'PS1'), { username: 'ps1' });
    await yes('เพลงโปรไฟล์: ตั้งเพลงจากคลังได้', fl.updateDoc(doc(U, 'users', 'PS1'), { psong: { url: 'https://res.cloudinary.com/v2kacv7m/video/upload/so_5,du_30/f_mp3/yuko/audio/x/a.mp3', title: 't' } }));
    await no('เพลงโปรไฟล์: เว็บนอกไม่ได้', fl.updateDoc(doc(U, 'users', 'PS1'), { psong: { url: 'https://evil.example/a.mp3', title: 't' } }));
    await yes('เพลงโปรไฟล์: เอาออกได้', fl.updateDoc(doc(U, 'users', 'PS1'), { psong: fl.deleteField() }));
  }
  { // v2.479 แจ้งจากผู้ดูแล
    const OW = env.authenticatedContext('OWN', { email: 'tetsuyatabasa@gmail.com', email_verified: true }).firestore();
    const n = (from) => ({ from, fn: 'a', t: 'mod', text: 'x', ts: 1 });
    await yes('แจ้งจากผู้ดูแล: เจ้าของส่งได้', setDoc(doc(OW, 'inbox', 'Z9', 'items', 'm1'), n('OWN')));
    await no('แจ้งจากผู้ดูแล: สมาชิกปลอมไม่ได้', setDoc(doc(mkc('Z8'), 'inbox', 'Z9', 'items', 'm2'), n('Z8')));
  }
  { // v2.484 คู่รักของน้อง
    const A1 = mkc('LA1'), B1 = mkc('LB1'), C1 = mkc('LC1'), fl = require('/tmp/yfb/node_modules/firebase/firestore');
    await yes('คู่รัก: อ่านคู่ที่ยังไม่มีได้', getDoc(doc(A1, 'petLove', 'LA1_LB1')));
    await yes('คู่รัก: ขอได้', setDoc(doc(A1, 'petLove', 'LA1_LB1'), { u: ['LA1', 'LB1'], by: 'LA1', st: 'ask', ts: 1 }));
    await no('คู่รัก: คนขอตอบรับเองไม่ได้', fl.updateDoc(doc(A1, 'petLove', 'LA1_LB1'), { st: 'ok', ts: 2 }));
    await no('คู่รัก: คนนอกอ่านไม่ได้', getDoc(doc(C1, 'petLove', 'LA1_LB1')));
    await yes('คู่รัก: อีกฝั่งตอบรับได้', fl.updateDoc(doc(B1, 'petLove', 'LA1_LB1'), { st: 'ok', ts: 2 }));
    await yes('คู่รัก: เลิกได้', fl.deleteDoc(doc(B1, 'petLove', 'LA1_LB1')));
    await no('คู่รัก: ตั้งเป็นแฟนเลยโดยไม่ถามไม่ได้', setDoc(doc(A1, 'petLove', 'LA1_LB1'), { u: ['LA1', 'LB1'], by: 'LA1', st: 'ok', ts: 1 }));
  }
  { // v2.493 ท่อนยอดนิยม
    const U = mkc('PK1'), V = mkc('PK2');
    await yes('ท่อนนิยม: บันทึกของตัวเองได้', setDoc(doc(U, 'musicLib', 'm1', 'picks', 'PK1'), { a: 12.5, d: 30, ts: 1 }));
    await yes('ท่อนนิยม: คนอื่นอ่านได้', getDoc(doc(V, 'musicLib', 'm1', 'picks', 'PK1')));
    await no('ท่อนนิยม: เขียนแทนคนอื่นไม่ได้', setDoc(doc(V, 'musicLib', 'm1', 'picks', 'PK1'), { a: 1, d: 30, ts: 1 }));
    await no('ท่อนนิยม: ค่าเพี้ยนไม่ได้', setDoc(doc(U, 'musicLib', 'm1', 'picks', 'PK1'), { a: -1, d: 9999, ts: 1 }));
  }
  { // v2.567 คุยใต้รูปโปรไฟล์/รูปปก
    const O1 = mkc('PhotoOwner01'), F1 = mkc('PhotoFan0001'), X1 = mkc('PhotoFan0002'), id = 'ph_PhotoOwner01_av_mk1', cm = (u, o) => Object.assign({ authorUid: u, authorName: 'x', ts: 1, text: 'สวย' }, o || {}), P = (db, ...p) => doc(db, 'photoTalk', id, ...p);
    await yes('คุยใต้รูป: คอมเมนต์ได้', setDoc(P(F1, 'comments', 'c1'), cm('PhotoFan0001'))); await yes('คุยใต้รูป: ตอบกลับได้', setDoc(P(X1, 'comments', 'c2'), cm('PhotoFan0002', { parent: 'c1' })));
    await no('คุยใต้รูป: ปลอมเป็นคนอื่นไม่ได้', setDoc(P(X1, 'comments', 'c3'), cm('PhotoFan0001'))); await no('คุยใต้รูป: ใส่ช่องแปลกไม่ได้', setDoc(P(X1, 'comments', 'c3'), cm('PhotoFan0002', { z: 1 }))); await no('คุยใต้รูป: ยาวเกินไม่ได้', setDoc(P(X1, 'comments', 'c3'), cm('PhotoFan0002', { text: 'ก'.repeat(501) })));
    await no('คุยใต้รูป: รหัสรูปมั่วไม่ได้', setDoc(doc(X1, 'photoTalk', 'zz', 'comments', 'c3'), cm('PhotoFan0002'))); await no('คุยใต้รูป: ลบของคนอื่นไม่ได้', deleteDoc(P(X1, 'comments', 'c1'))); await yes('คุยใต้รูป: เจ้าของรูปลบได้', deleteDoc(P(O1, 'comments', 'c1'))); await yes('คุยใต้รูป: ลบของตัวเองได้', deleteDoc(P(X1, 'comments', 'c2')));
    await yes('คุยใต้รูป: ถูกใจได้', setDoc(P(F1, 'likes', 'PhotoFan0001'), { at: 1 })); await no('คุยใต้รูป: ถูกใจแทนคนอื่นไม่ได้', setDoc(P(F1, 'likes', 'PhotoFan0002'), { at: 1 })); await yes('คุยใต้รูป: รีแอคคอมเมนต์ได้', setDoc(P(F1, 'creacts', 'abcdefghij12_PhotoFan0001'), { e: 'love', ts: 1 })); await no('คุยใต้รูป: อีโมจินอกรายการไม่ได้', setDoc(P(F1, 'creacts', 'abcdefghij12_PhotoFan0001'), { e: 'zzz', ts: 1 }));
    await no('คุยใต้รูป: คนไม่ล็อกอินอ่านไม่ได้', getDoc(doc(env.unauthenticatedContext().firestore(), 'photoTalk', id, 'comments', 'c2')));
  }
  { // v2.575 สติกเกอร์/มีม/เพลงในแชตเพื่อน: รูปแบบเดียวกับที่แอปส่งจริง (dmSend)
    const u1 = 'StkUserAAA1', u2 = 'StkUserBBB2', a1 = mkc(u1), pid = u1 + '_' + u2; await env.withSecurityRulesDisabled(async c => setDoc(doc(c.firestore(), 'friendships', pid), { users: [u1, u2], from: u1, to: u2, status: 'accepted' }));
    const M = o => Object.assign({ users: [u1, u2], from: u1, to: u2, text: '', ts: 1, murl: 'https://res.cloudinary.com/v2kacv7m/image/upload/q_auto/yuko/cmt/x/a.png#stk', mkind: 'image', mpid: 'yuko/chat/' + u1 + '/_ref' }, o || {}), P = i => doc(a1, 'chats', pid, 'messages', i);
    await yes('แชต: ส่งสติกเกอร์/มีมได้', setDoc(P('s1'), M())); await yes('แชต: แชร์เพลงได้', setDoc(P('s2'), M({ murl: 'https://res.cloudinary.com/v2kacv7m/video/upload/f_mp3/a.mp3', mkind: 'audio', text: '🎵 เพลง', mdur: 9, mpeaks: '' }))); await no('แชต: รูปแบบเดิม (mpid ว่าง) ถูกปฏิเสธ', setDoc(P('s3'), M({ mpid: '' }))); await no('แชต: อ้างไฟล์ของคนอื่นไม่ได้', setDoc(P('s4'), M({ mpid: 'yuko/chat/' + u2 + '/a' })));
  }
  { // v2.580 วงล้อกาชาปอง
    const w = (by, status, o) => Object.assign({ n: 'วงล้อ', c: 'berry', slots: Array(8).fill({ n: 'x', w: 1 }), by, bn: 'ทีม', ts: 1, status }, o || {});
    await no('วงล้อ: สมาชิกทั่วไปสร้างไม่ได้', setDoc(doc(U1, 'wheels', 'w1'), w('U1', 'pending'))); await yes('วงล้อ: ผู้ดูแลส่งรออนุมัติ', setDoc(doc(AD, 'wheels', 'w2'), w('AD', 'pending'))); await no('วงล้อ: ผู้ดูแลเปิดใช้เองไม่ได้', setDoc(doc(AD, 'wheels', 'w3'), w('AD', 'live'))); await no('วงล้อ: ผู้ดูแลอนุมัติเองไม่ได้', updateDoc(doc(AD, 'wheels', 'w2'), { status: 'live' }));
    await no('วงล้อ: คนอื่นเห็นแบบรออนุมัติไม่ได้', getDoc(doc(U1, 'wheels', 'w2'))); await yes('วงล้อ: เจ้าของอนุมัติ', updateDoc(doc(OWN, 'wheels', 'w2'), { status: 'live' })); await yes('วงล้อ: อนุมัติแล้วทุกคนเห็น', getDoc(doc(U1, 'wheels', 'w2'))); await no('วงล้อ: แก้หลังอนุมัติไม่ได้', updateDoc(doc(AD, 'wheels', 'w2'), { n: 'แอบแก้' })); await no('วงล้อ: ช่องไม่ครบ 8', setDoc(doc(AD, 'wheels', 'w4'), w('AD', 'pending', { slots: [1] })));
  }
  { // v2.582 นักวาด
    const w = (by, o) => Object.assign({ n: 'ฮู้ดหมี', d: '', ic: '👕', img: 'https://res.cloudinary.com/v2kacv7m/image/upload/q_auto/yuko/item/x/a.png#fit=50,78,60,0,0,0', s: 'body', p: 60, forId: '', by, bn: 'นักวาด', ts: 1, note: '', status: 'pending' }, o || {}), DR = mkc('DRAW0001'), D = id => doc(DR, 'artItems', id);
    await no('นักวาด: ยังไม่มีสิทธิ์ ส่งไม่ได้', setDoc(D('a1'), w('DRAW0001'))); await no('นักวาด: ให้สิทธิ์ตัวเองไม่ได้', setDoc(doc(DR, 'drawers', 'DRAW0001'), { by: 'DRAW0001', ts: 1 })); await yes('นักวาด: เจ้าของให้สิทธิ์', setDoc(doc(OWN, 'drawers', 'DRAW0001'), { by: 'OWN', ts: 1 }));
    await yes('นักวาด: ส่งรออนุมัติ', setDoc(D('a1'), w('DRAW0001'))); await no('นักวาด: อนุมัติเองไม่ได้', setDoc(D('a2'), w('DRAW0001', { status: 'live' }))); await no('นักวาด: แก้สถานะเองไม่ได้', updateDoc(D('a1'), { status: 'live' })); await no('นักวาด: ใช้รูปนอกคลาวด์เราไม่ได้', setDoc(D('a3'), w('DRAW0001', { img: 'https://x.com/a.png' }))); await no('นักวาด: ส่งแทนคนอื่นไม่ได้', setDoc(D('a4'), w('U1')));
    await no('นักวาด: คนอื่นดูงานที่รออนุมัติไม่ได้', getDoc(doc(U1, 'artItems', 'a1'))); await no('นักวาด: ลงตลาดเองไม่ได้', setDoc(doc(DR, 'catalogCustom', 'x_draw1'), { n: 'a', d: '', ic: '👕', g: 'cos', s: 'body', p: 60, by: 'DRAW0001', ts: 1 })); await yes('นักวาด: เจ้าของตีกลับ', updateDoc(doc(OWN, 'artItems', 'a1'), { status: 'rejected', note: 'ขยับแขน' })); await yes('นักวาด: แก้แล้วส่งใหม่', setDoc(D('a1'), w('DRAW0001', { n: 'ฮู้ดหมี 2' })));
    await yes('นักวาด: เจ้าของลงตลาดพร้อมชื่อผู้วาด', setDoc(doc(OWN, 'catalogCustom', 'x_draw1'), { n: 'a', d: '', ic: '👕', g: 'cos', s: 'body', p: 60, by: 'OWN', ts: 1, art: 'นักวาด', au: 'DRAW0001' })); await yes('นักวาด: เจ้าของอนุมัติ', updateDoc(doc(OWN, 'artItems', 'a1'), { status: 'live', cid: 'x_draw1' })); await no('นักวาด: แก้หลังอนุมัติไม่ได้', updateDoc(D('a1'), { n: 'แอบแก้', status: 'pending' })); await no('นักวาด: ลบหลังอนุมัติไม่ได้', deleteDoc(D('a1')));
  }
  { // v2.613 ใบสมัครร่วมทีม
    const u = 'APPLY0001', A = mkc(u), B = mkc('APPLY0002'), w = (r, o, d) => Object.assign({ type: 'apply', data: Object.assign({ role: r, why: 'อยากพากย์เสียงน้องให้ทุกคนฟัง', link: '', exp: '' }, d || {}), reason: '', by: u, byName: 'ผู้สมัคร', ts: Date.now(), status: 'pending' }, o || {}), D = (db, r) => doc(db, 'approvals', 'ap_' + u + '_' + r);
    await yes('สมัคร: สมาชิกส่งใบสมัครได้', setDoc(D(A, 'voice'), w('voice'))); await no('สมัคร: ส่งซ้ำตอนรอผลไม่ได้', setDoc(D(A, 'voice'), w('voice'))); await no('สมัคร: แทนคนอื่นไม่ได้', setDoc(D(B, 'art'), w('art')));
    await no('สมัคร: อนุมัติตัวเองไม่ได้', updateDoc(D(A, 'voice'), { status: 'approved' })); await no('สมัคร: ส่งแบบอนุมัติแล้วไม่ได้', setDoc(D(A, 'art'), w('art', { status: 'approved' }))); await no('สมัคร: ขอเป็นแอดมินไม่ได้', setDoc(D(A, 'admin'), w('admin')));
    await no('สมัคร: ลิงก์แปลกไม่ได้', setDoc(D(A, 'art'), w('art', {}, { link: 'javascript:alert(1)' }))); await no('สมัคร: ใส่ช่องแปลกไม่ได้', setDoc(D(A, 'art'), w('art', {}, { phone: '08' }))); await no('สมัคร: คนอื่นอ่านไม่ได้', getDoc(D(B, 'voice'))); await yes('สมัคร: อ่านของตัวเองได้', getDoc(D(A, 'voice')));
    await yes('สมัคร: ถอนใบที่รอได้', deleteDoc(D(A, 'voice'))); await yes('สมัคร: ส่งใหม่หลังถอนได้', setDoc(D(A, 'voice'), w('voice'))); await yes('สมัคร: เจ้าของไม่อนุมัติ', updateDoc(D(OWN, 'voice'), { status: 'rejected', decidedAt: Date.now() }));
    await no('สมัคร: ไม่ผ่านแล้วส่งใหม่ทันทีไม่ได้', setDoc(D(A, 'voice'), w('voice'))); await updateDoc(D(OWN, 'voice'), { decidedAt: Date.now() - 9e7 }); await yes('สมัคร: ครบ 1 วันส่งใหม่ได้', setDoc(D(A, 'voice'), w('voice')));
    await yes('สมัคร: เจ้าของให้สิทธิ์นักพากย์', setDoc(doc(OWN, 'voiceActors', u), { by: 'OWN', ts: 1 })); await no('สมัคร: ให้สิทธิ์ตัวเองไม่ได้', setDoc(doc(B, 'voiceActors', 'APPLY0002'), { by: 'APPLY0002', ts: 1 }));
  }
  await env.cleanup(); console.log(`\n${pass} pass / ${fail} fail`); process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
