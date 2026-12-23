/* v2.612 อีเมลยืนยันตัวตน จุดเดียวทั้งแอป (rwVMail.send) • ส่งทันทีหลังสร้างบัญชี ไม่รอฐานข้อมูล (เดิมรอ Firestore ก่อน พอโควตาเต็มอีเมลไม่เคยถูกส่ง)
   เน็ตสะดุดลองใหม่เอง 3 ครั้ง • คนที่สมัครไว้แล้วแต่ไม่เคยได้รับ ระบบส่งให้เองครั้งเดียวตอนเปิดแอป • จองชื่อผู้ใช้ที่ค้างให้ภายหลัง • ตรวจ: vermail_check */
(function () {
  if (window.rwVMail) return; var W = window, wait = function (ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }, get = function (k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }, put = function (k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var key = function (u) { return 'rw_vm_' + u.uid; }, busy = {};
  /* คืน {ok} หรือ {code, wait} ไม่โยนข้อผิดพลาด */
  async function send(u) {
    if (!u || !u.sendEmailVerification) return { code: 'no-user' }; if (u.emailVerified) return { ok: true, done: true }; if (busy[u.uid]) return busy[u.uid]; var r = get(key(u)); if (r && r.ok && Date.now() - r.t < 60000) return { ok: true, wait: Math.ceil((60000 - Date.now() + r.t) / 1000) };
    return (busy[u.uid] = (async function () {
      try { if (W.YukoCloud && W.YukoCloud.auth) W.YukoCloud.auth.languageCode = 'th'; } catch (e) {} var code = '';
      for (var i = 0; i < 3; i++) { try { await Promise.race([u.sendEmailVerification(), wait(15000).then(function () { throw { code: 'auth/network-request-failed' }; })]); put(key(u), { ok: 1, t: Date.now() }); return { ok: true }; } catch (e) { code = (e && e.code) || 'error'; if (!/network|internal|timeout/.test(code)) break; await wait(1500 * (i + 1)); } }
      put(key(u), { ok: 0, t: Date.now(), c: code }); return { code: code };
    })().finally(function () { delete busy[u.uid]; }));
  }
  function tell(r, mail) {
    if (r.done) return showToast('อีเมลนี้ยืนยันแล้ว', 'success'); if (r.wait) return showToast('เพิ่งส่งไป รออีก ' + r.wait + ' วินาทีแล้วลองใหม่ได้', 'info');
    if (r.ok) return showToast('ส่งลิงก์ยืนยันไปที่ ' + mail + ' แล้ว ถ้าไม่เห็นให้ดูในสแปมหรือโปรโมชัน', 'success');
    showToast(/too-many/.test(r.code) ? 'ส่งถี่เกินไป ระบบจะส่งให้เองอีกครั้งภายหลัง' : 'ยังส่งอีเมลไม่ได้ ระบบจะลองให้เองอีกครั้ง', 'warn');
  }
  /* ตกหล่น: ใช้อีเมล+รหัสผ่าน ยังไม่ยืนยัน และเครื่องนี้ไม่เคยส่งสำเร็จ → ส่งให้เอง (พลาดแล้วเว้น 1 ชั่วโมง) */
  async function sweep() {
    var C = W.YukoCloud, u = C && C.ready && C.user; if (!u || u.emailVerified || !u.sendEmailVerification || W.__rwViewAs) return; if (!(u.providerData || []).some(function (p) { return p.providerId === 'password'; })) return;
    var r = get(key(u)); if (r && (r.ok || Date.now() - r.t < 36e5)) return; try { await u.reload(); } catch (e) {} if (u.emailVerified) return; var x = await send(u); if (x.ok && !x.done) tell(x, u.email);
  }
  /* ชื่อผู้ใช้ที่ยังจองไม่ได้ตอนฐานข้อมูลเต็ม */
  async function claim() {
    var C = W.YukoCloud, q = get('rw_uname_need'); if (!q || !C || !C.ready || !C.user || !C.db || C.user.uid !== q.uid) return;
    try { var ref = C.db.collection('usernames').doc(q.n), taken = false; await C.db.runTransaction(async function (tx) { var s = await tx.get(ref); if (s.exists && s.data().uid !== q.uid) { taken = true; return; } if (!s.exists) tx.set(ref, { uid: q.uid, ts: Date.now() }); }); put('rw_uname_need', null); if (taken) showToast('ชื่อผู้ใช้ @' + q.n + ' มีคนใช้แล้ว เปลี่ยนชื่อใหม่ได้ที่แก้ไขโปรไฟล์', 'warn'); } catch (e) {}
  }
  /* พิมพ์โดเมนผิดบ่อย */
  var FIX = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gmail.cm': 'gmail.com', 'gamil.com': 'gmail.com', 'gnail.com': 'gmail.com', 'gmaill.com': 'gmail.com', 'gmail.comm': 'gmail.com', 'hotmial.com': 'hotmail.com', 'hotmail.co': 'hotmail.com', 'hotmail.con': 'hotmail.com', 'homail.com': 'hotmail.com', 'outlok.com': 'outlook.com', 'outlook.co': 'outlook.com', 'yaho.com': 'yahoo.com', 'yahoo.con': 'yahoo.com', 'icloud.co': 'icloud.com', 'iclod.com': 'icloud.com' };
  function typo(m) { var p = String(m || '').toLowerCase().split('@'); return p.length === 2 && FIX[p[1]] ? p[0] + '@' + FIX[p[1]] : ''; }
  var go = function () { setTimeout(function () { sweep(); claim(); }, 5000); }; W.addEventListener('yukocloud:auth', go); go(); setInterval(function () { if (!document.hidden) { sweep(); claim(); } }, 6e5);
  W.rwVMail = { send: send, tell: tell, sweep: sweep, claim: claim, typo: typo, need: function (uid, n) { put('rw_uname_need', { uid: uid, n: n }); } };
})();
