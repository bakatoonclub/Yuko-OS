p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("const APP_VERSION = '2.307.0';","const APP_VERSION = '2.308.0';")
rep("APP_CHANGELOG = [\n","APP_CHANGELOG = [\n      { v: '2.308.0', date: '2026-12-21', pub: ['ผู้สนับสนุนจะได้รับ RW เป็นของขอบคุณตามยอดที่โอน (฿1 = 3 RW) หลังผู้ดูแลอนุมัติ — ไม่เพิ่ม LP/ยศ จึงไม่กระทบความยุติธรรมของสายฟรี', 'หน้าสนับสนุนแสดงทันทีว่ายอดนี้จะได้ RW เท่าไร'], dev: ['เจ้าของ: onSnapshot donations(status==pending) → ป๊อปอัปทันที (ชื่อ/ยอด/สลิป/RW) อนุมัติ=supporters + donations.rw, ไม่ผ่านใส่เหตุผลได้', 'ผู้ใช้: claim donClaims/{donId} ครั้งเดียวข้ามเครื่อง (rules create-only) แล้วเรียก rwPetCredit(rw) เติม S.coins', 'rwFor(amount): ≤1000 บาท x rwPerBaht (config, default 3) ส่วนเกินบาทละ 1 RW, เพดาน 5000', 'ต้องวาง firestore.rules ใหม่ (donClaims)'], items: [] },\n")
# pet credit
rep("      window.rwPetCloudSync = cloudSync;\n","      window.rwPetCloudSync = cloudSync;\n      window.rwPetCredit = function (n) { try { const id = uid(); if (!id) return false; if (!S || S.__id !== id) { S = load(); if (!S) return false; S.__id = id; delete S.__csync; cSig = impSig(S); setTimeout(cloudSync, 2500); } S.coins = (S.coins || 0) + Math.max(0, Math.floor(n)); save(); return true; } catch (e) { return false; } };\n")
# rw preview in QR box
rep("<div style=\"font-weight:900;font-size:20px;margin-top:8px\">฿' + a.toFixed(2) + '</div>","<div style=\"font-weight:900;font-size:20px;margin-top:8px\">฿' + a.toFixed(2) + '</div><div style=\"font-size:12px;color:#fde68a;margin-top:2px\">🎁 เมื่ออนุมัติ รับ +' + rwFor(a, c) + ' RW เป็นของขอบคุณ</div>")
# rwFor helper + rw in approve
rep("      async function openDonate() {","      function rwFor(a, c) { a = Math.max(0, Number(a) || 0); const k = Math.max(0, Math.min(10, Number((c || cfg || {}).rwPerBaht) || 3)); return Math.min(5000, Math.round(Math.min(a, 1000) * k + Math.max(0, a - 1000))); }\n      window.rwDonRw = rwFor;\n      async function openDonate() {")
rep("bt.update(dref, { status: ok ? 'approved' : 'rejected', decidedAt: now, note: note.slice(0, 80), slip: '' });","bt.update(dref, { status: ok ? 'approved' : 'rejected', decidedAt: now, note: note.slice(0, 80), slip: '', rw: ok ? rwFor(r.amount, cfg) : 0 });")
mod = r"""
      // ---- v2.308 ป๊อปอัปแจ้งเจ้าของทันทีเมื่อมีสลิปใหม่ + ผู้ใช้รับ RW ครั้งเดียว
      (function () {
        let watching = '', pq = [], shown = null, seen = {};
        function css() { if ($('rwDpCss')) return; const c = document.createElement('style'); c.id = 'rwDpCss'; c.textContent = '#rwDp{position:fixed;inset:0;z-index:9670;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(3,5,10,.72);backdrop-filter:blur(10px);animation:rwDpB .3s both}@keyframes rwDpB{from{opacity:0}to{opacity:1}}#rwDp .au{position:absolute;width:min(92vw,380px);height:min(78dvh,560px);border-radius:36px;background:conic-gradient(from 0deg,#fbbf24,#f472b6,#a78bfa,#38bdf8,#fbbf24);filter:blur(24px);opacity:.55;animation:rwDpS 5s linear infinite}@keyframes rwDpS{to{rotate:360deg}}#rwDp .cd{position:relative;width:min(92vw,380px);max-height:88dvh;overflow:auto;border-radius:26px;padding:16px;background:linear-gradient(170deg,#1e1b4b,#0b0d13);border:1px solid rgba(253,224,71,.4);color:#fff;text-align:center;box-shadow:0 30px 80px -10px rgba(0,0,0,.9);animation:rwDpI .8s both}@keyframes rwDpI{0%{opacity:0;transform:translateY(-240px) rotate(-6deg)}55%{opacity:1;transform:translateY(14px)}75%{transform:translateY(-8px)}100%{transform:none}}#rwDp .em{font-size:38px;animation:rwDpE 1.2s ease-in-out infinite}@keyframes rwDpE{50%{transform:scale(1.15) rotate(8deg)}}#rwDp .am{font-size:30px;font-weight:900;color:#fde68a}#rwDp img.sl{display:block;max-width:100%;max-height:34dvh;margin:10px auto;border-radius:14px;border:1px solid rgba(255,255,255,.2);background:#000}#rwDp button{width:100%;height:46px;border-radius:999px;font-weight:800;margin-top:8px}'; document.head.appendChild(c); }
        async function decide(r, ok) {
          const C = C0(); const now = Date.now(); let note = ''; if (!ok) { note = prompt('เหตุผลที่ไม่ผ่าน (ผู้ใช้จะเห็น)', 'ไม่พบยอดเข้าบัญชี'); if (note === null) return false; }
          const cf = (await loadCfg(true)) || {}; const bt = C.db.batch(); const dref = C.db.collection('donations').doc(r.id);
          if (ok) { const sref = C.db.collection('supporters').doc(r.uid); const ex = await sref.get(); const days = cf.days == null ? 30 : cf.days; const base = Math.max(now, (ex.exists && ex.data().until) || 0); bt.set(sref, { since: (ex.exists && ex.data().since) || now, until: days ? base + days * 864e5 : 0, tier: 'gold' }); }
          bt.update(dref, { status: ok ? 'approved' : 'rejected', decidedAt: now, note: String(note || '').slice(0, 80), slip: '', rw: ok ? rwFor(r.amount, cf) : 0 }); await bt.commit(); supAt = 0; loadSup(true); return true;
        }
        function next() {
          if (shown || !pq.length) return; const r = pq.shift(); if (seen['d' + r.id]) return next(); shown = r; css();
          const d = document.createElement('div'); d.id = 'rwDp'; const rw = rwFor(r.amount, cfg);
          d.innerHTML = '<i class="au"></i><div class="cd"><div class="em">💎</div><div style="font-weight:900;font-size:16px">มีคนโดเนต!</div><div style="font-size:15px;font-weight:800;margin-top:4px" data-n></div><div class="am">฿' + Number(r.amount).toLocaleString() + '</div><div style="font-size:12px;color:#a5f3fc">อนุมัติ → ได้สิทธิ์ Supporter + 🎁 ' + rw + ' RW</div><img class="sl" alt="slip"><div style="font-size:11px;color:#94a3b8">' + new Date(r.ts).toLocaleString('th-TH') + ' • เช็กยอดเข้าบัญชีก่อนกดอนุมัติ</div><button data-ok style="background:linear-gradient(135deg,#10b981,#06b6d4)">✅ อนุมัติ +' + rw + ' RW</button><button data-no style="background:rgba(244,63,94,.2);color:#fda4af">❌ ไม่ผ่าน</button><button data-later style="color:#94a3b8;height:38px">ไว้ทีหลัง</button></div>';
          d.querySelector('[data-n]').textContent = r.name || 'ผู้ใช้'; if (r.slip) d.querySelector('img.sl').src = r.slip; else d.querySelector('img.sl').remove();
          document.body.appendChild(d); try { if (typeof playNotifBeep === 'function') playNotifBeep(); } catch (e) {}
          const close = function () { d.remove(); shown = null; setTimeout(next, 300); };
          d.addEventListener('click', async function (e) {
            if (e.target.closest('[data-later]')) { seen['d' + r.id] = 1; close(); return; }
            const ok = !!e.target.closest('[data-ok]'), no = !!e.target.closest('[data-no]'); if (!ok && !no) return;
            if (ok && !confirm('ยืนยันว่าเห็นเงิน ฿' + r.amount + ' เข้าบัญชีแล้ว?')) return;
            try { const done = await decide(r, ok); if (!done) return; seen['d' + r.id] = 1; showToast(ok ? 'ให้สิทธิ์ + ' + rw + ' RW แล้วค่ะ 💎' : 'ปฏิเสธแล้วค่ะ', 'success'); close(); } catch (er) { showToast('ทำรายการไม่สำเร็จ ลองใหม่ค่ะ', 'warn'); }
          });
        }
        function watch() {
          try {
            const C = C0(); if (!isOwner() || !C || !C.ready || !C.user || !C.db || watching === C.user.uid) return; watching = C.user.uid;
            C.db.collection('donations').where('status', '==', 'pending').limit(20).onSnapshot(function (sn) { sn.docChanges().forEach(function (ch) { if (ch.type === 'added') { const r = Object.assign({ id: ch.doc.id }, ch.doc.data()); if (!seen['d' + r.id] && !pq.some(x => x.id === r.id) && !(shown && shown.id === r.id)) pq.push(r); } }); next(); }, function () { watching = ''; });
          } catch (e) {}
        }
        async function claim() {
          try {
            const C = C0(); if (!C || !C.ready || !C.user || !C.db) return; let got = {}; try { got = JSON.parse(localStorage.getItem('rw_don_cl') || '{}'); } catch (e) {}
            if (!localStorage.getItem('rw_don_sent') && !localStorage.getItem('rw_don_chk_' + C.user.uid)) { localStorage.setItem('rw_don_chk_' + C.user.uid, '1'); } else if (!localStorage.getItem('rw_don_sent')) return;
            const sn = await C.db.collection('donations').where('uid', '==', C.user.uid).limit(30).get(); let any = false, pend = false;
            for (const x of sn.docs) { const v = x.data(); if (v.status === 'pending') pend = true; if (v.status !== 'approved' || !(v.rw > 0) || got[x.id]) continue; any = true;
              try { await C.db.collection('donClaims').doc(x.id).set({ uid: C.user.uid, ts: Date.now() }); if (window.rwPetCredit && window.rwPetCredit(v.rw)) { got[x.id] = 1; showToast('ขอบคุณที่สนับสนุน! ได้รับ +' + v.rw + ' RW 💎', 'success'); try { window.rwUpdPop && 0; } catch (e) {} } }
              catch (e) { if (e && /permission|PERMISSION/.test(String(e.code || e.message))) got[x.id] = 1; } }
            localStorage.setItem('rw_don_cl', JSON.stringify(got)); if (!pend) localStorage.removeItem('rw_don_sent');
          } catch (e) {}
        }
        window.rwDonClaim = claim;
        setInterval(function () { watch(); }, 5000); setTimeout(watch, 3000);
        setInterval(function () { claim(); }, 60000); setTimeout(claim, 8000);
      })();
"""
rep("      window.rwDonate = { open: openDonate, cfg: openCfg, queue: openQueue };","      window.rwDonate = { open: openDonate, cfg: openCfg, queue: openQueue };" + mod)
# mark sent
rep("await bt.commit(); showToast('ส่งสลิปแล้วค่ะ","await bt.commit(); try { localStorage.setItem('rw_don_sent', '1'); } catch (e2) {} showToast('ส่งสลิปแล้วค่ะ")
open(p,'w',encoding='utf8').write(s)

r=open('firestore.rules',encoding='utf8').read()
a="    match /slips/{h} {"
assert r.count(a)==1
r=r.replace(a,"""    // v2.308 รับ RW จากการสนับสนุน: สร้างได้ครั้งเดียวต่อรายการ (กันรับซ้ำข้ามเครื่อง) และต้องเป็นรายการที่อนุมัติแล้วของตัวเอง
    match /donClaims/{id} {
      allow read: if signedIn() && id.split('_')[0] == request.auth.uid;
      allow create: if signedIn() && !blocked() && id.split('_')[0] == request.auth.uid && inc().uid == request.auth.uid && inc().keys().hasOnly(['uid', 'ts'])
        && exists(/databases/$(database)/documents/donations/$(id)) && get(/databases/$(database)/documents/donations/$(id)).data.status == 'approved'
        && get(/databases/$(database)/documents/donations/$(id)).data.uid == request.auth.uid;
    }
"""+a)
open('firestore.rules','w',encoding='utf8').write(r)
