"""v2.112.0 — กฎหมาย/PDPA: ข้อกำหนด Cloud, ส่งออกข้อมูล, ลบบัญชี Cloud, รายงานเนื้อหา/ผู้ใช้ — python3 tools/patch_v2_112.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.111.0';", "const APP_VERSION = '2.112.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.112.0', date: '2026-12-20', items: ['กฎหมาย/PDPA: ข้อกำหนดการใช้งาน+นโยบายความเป็นส่วนตัวอัปเดตให้ครอบคลุมระบบ Cloud (โซเชียล กลุ่ม เพจ แชท ข้อมูลที่เก็บตอนสมัคร สิทธิ์ของเจ้าของข้อมูล แนวทางชุมชน การแจ้งลบเนื้อหา/ละเมิด) และบันทึกเวอร์ชันที่ผู้ใช้ยอมรับ', 'ปุ่ม 🔒 ข้อมูลของฉัน: ส่งออกข้อมูลทั้งหมดเป็นไฟล์ JSON • ลบบัญชี Cloud ถาวร (ลบโปรไฟล์ โพสต์ Story เพื่อน ข้อมูลส่วนตัว ยูสเซอร์เนม และบัญชีเข้าสู่ระบบ)', 'ปุ่ม 🚩 รายงาน: รายงานโพสต์/ผู้ใช้ที่ละเมิด แอดมินเห็นในกล่อง 📬 พร้อมเหตุผล', 'ต้องอัปเดต Firestore Rules', 'หมายเหตุ: ข้อความทางกฎหมายเป็นแนวทางเบื้องต้น ควรให้ทนายตรวจก่อนเปิดใช้งานจริง'] },\n")
# --- ข้อกำหนด Cloud ---
rep("""        <p class="text-[10px] text-slate-400 italic pt-1 border-t border-slate-800">* ข้อความนี้จัดทำเป็นแนวทางข้อตกลงเบื้อง""", """        <div>
          <div class="font-bold text-amber-300 mb-0.5">7. บริการ Cloud / โซเชียล (กลุ่ม เพจ แชท โทร Story)</div>
          <p class="text-slate-300">เมื่อคุณสมัครบัญชี Cloud ข้อมูลต่อไปนี้จะถูกเก็บบนเซิร์ฟเวอร์ Google Firebase: ชื่อ ยูสเซอร์เนม รูปโปรไฟล์/ปก อีเมล (เพื่อเข้าสู่ระบบ) โพสต์ที่คุณเลือกเป็นสาธารณะหรือเฉพาะเพื่อน Story ข้อความแชทกับเพื่อน รายชื่อเพื่อน กลุ่ม/เพจที่คุณเข้าร่วม และข้อมูลการสมัคร (วิธีสมัคร ลิงก์ที่มา ชนิดเครื่อง/เบราว์เซอร์ ภาษา เขตเวลา ขนาดจอ และรหัสเครื่องแบบสุ่ม) เพื่อความปลอดภัยและป้องกันการสร้างบัญชีซ้ำ — <b>ไม่เก็บ IP หรือพิกัด GPS</b> เว้นแต่คุณเลือกเช็กอินสถานที่เอง</p>
        </div>
        <div>
          <div class="font-bold text-amber-300 mb-0.5">8. ใครเห็นข้อมูลอะไร</div>
          <p class="text-slate-300">โพสต์สาธารณะ: สมาชิกที่ล็อกอินเห็นได้ • โพสต์เฉพาะเพื่อน/Story/แชท: เฉพาะผู้ที่ได้รับสิทธิ์ • เจ้าของระบบและแอดมินเห็นข้อมูลสมาชิกและข้อมูลการสมัครเพื่อดูแลความปลอดภัย แต่<b>ไม่อ่านแชทส่วนตัว</b>ของคุณ • ข้อมูลส่วนตัว (ความจำ/งาน/ตั้งค่า) เห็นได้เฉพาะคุณ</p>
        </div>
        <div>
          <div class="font-bold text-amber-300 mb-0.5">9. กติกาชุมชนและการลงโทษ</div>
          <p class="text-slate-300">ห้ามโพสต์/ส่งเนื้อหา: ผิดกฎหมาย ละเมิดลิขสิทธิ์หรือสิทธิส่วนบุคคลของผู้อื่น (เช่น เผยแพร่รูป/ข้อมูลผู้อื่นโดยไม่ได้รับอนุญาต) อนาจาร ข่มขู่ คุกคาม เหยียดหยาม หลอกลวง สแปม ปลอมตัวเป็นผู้อื่นหรือแอบอ้างเป็นบัญชีทางการ ผู้ฝ่าฝืนอาจถูกลบเนื้อหา ระงับบัญชีชั่วคราว หรือแบนถาวร โดยทีมงานจะบันทึกเหตุผลไว้ คุณสามารถอุทธรณ์ผ่านช่อง 💡 เสนอ/แจ้งบั๊ก</p>
        </div>
        <div>
          <div class="font-bold text-amber-300 mb-0.5">10. การแจ้งลบเนื้อหา / ละเมิดสิทธิ์ (Notice &amp; Takedown)</div>
          <p class="text-slate-300">หากพบเนื้อหาที่ละเมิดลิขสิทธิ์ ข้อมูลส่วนบุคคล หรือสิทธิของคุณ กดปุ่ม 🚩 รายงาน ที่โพสต์/โปรไฟล์นั้น หรือแจ้งผ่าน 💡 เสนอ/แจ้งบั๊ก พร้อมรายละเอียดและหลักฐาน ทีมงานจะตรวจสอบและลบเนื้อหาที่ละเมิดโดยเร็วที่สุด</p>
        </div>
        <div>
          <div class="font-bold text-amber-300 mb-0.5">11. สิทธิ์ของเจ้าของข้อมูล (PDPA) และการลบบัญชี</div>
          <p class="text-slate-300">คุณมีสิทธิ์ขอเข้าถึง ส่งออก แก้ไข คัดค้าน และลบข้อมูลของคุณ ได้ด้วยตนเองที่ <b>โปรไฟล์ → 🔒 ข้อมูลของฉัน</b> (ส่งออกเป็นไฟล์ JSON / ลบบัญชี Cloud ถาวร) ข้อความแชทที่ส่งถึงผู้อื่นแล้วอาจยังอยู่ฝั่งผู้รับ และบันทึกการลงโทษ/ความปลอดภัยอาจเก็บไว้เท่าที่จำเป็นตามกฎหมาย • ผู้ใช้อายุต่ำกว่า 20 ปีควรได้รับความยินยอมจากผู้ปกครอง และผู้ใช้อายุต่ำกว่า 13 ปีไม่ควรสมัครใช้บริการ</p>
        </div>
        <p class="text-[10px] text-slate-500">เวอร์ชันข้อกำหนด: 2026-12-20</p>
        <p class="text-[10px] text-slate-400 italic pt-1 border-t border-slate-800">* ข้อความนี้จัดทำเป็นแนวทางข้อตกลงเบื้อง""")
rep("    const TERMS_KEY = 'yuko_os_terms_accepted_v1';", "    const TERMS_KEY = 'yuko_os_terms_accepted_v1';\n    const TERMS_VERSION = '2026-12-20';")
rep("      try { localStorage.setItem(TERMS_KEY, String(Date.now())); } catch (e) {}", "      try { localStorage.setItem(TERMS_KEY, String(Date.now())); localStorage.setItem('yuko_terms_ver', TERMS_VERSION); } catch (e) {}")
# บันทึกเวอร์ชันที่ยอมรับตอนสมัคร Cloud
rep("""firstSeenAt: YUKO_ORIGIN.firstAt || 0, device: dev,""", """firstSeenAt: YUKO_ORIGIN.firstAt || 0, terms: (localStorage.getItem('yuko_terms_ver') || '2026-12-20'), device: dev,""")
# --- ปุ่มและหน้า ข้อมูลของฉัน ---
rep("""              <button type="button" id="btnPfFeedback" class=""", """              <button type="button" id="btnPfMyData" class="py-2.5 px-4 rounded-xl bg-[#3a3b3c] hover:bg-[#4e4f50] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition"><span>🔒 ข้อมูลของฉัน</span></button>
              <button type="button" id="btnPfFeedback" class=""")
rep("""  <div id="fbModal" class=""", """  <div id="myDataModal" class="hidden fixed inset-0 z-[9200] bg-black/70 flex items-end sm:items-center justify-center sm:p-4">
    <div class="w-full sm:max-w-md max-h-[92dvh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl p-4 space-y-3" style="padding-bottom:max(16px,env(safe-area-inset-bottom))">
      <div class="flex items-center justify-between"><h3 class="text-base font-bold text-white">🔒 ข้อมูลของฉัน (PDPA)</h3><button type="button" id="mdClose" class="w-9 h-9 rounded-full bg-slate-800 text-white">✕</button></div>
      <button type="button" id="mdTerms" class="w-full py-2.5 rounded-xl bg-slate-800 text-slate-100 text-sm">📜 อ่านข้อกำหนด &amp; นโยบายความเป็นส่วนตัว</button>
      <button type="button" id="mdExport" class="w-full py-2.5 rounded-xl bg-sky-500 text-slate-950 text-sm font-bold">⬇️ ส่งออกข้อมูลของฉัน (ไฟล์ JSON)</button>
      <div class="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 space-y-2"><div class="text-sm font-bold text-rose-200">ลบบัญชี Cloud ถาวร</div><div class="text-[11px] text-slate-300">ลบโปรไฟล์ โพสต์ Story เพื่อน ข้อมูลส่วนตัวบน Cloud ยูสเซอร์เนม และบัญชีเข้าสู่ระบบ — <b>กู้คืนไม่ได้</b> (ข้อมูลที่เก็บในเครื่องนี้ ลบแยกได้ที่ตั้งค่า)</div><button type="button" id="mdDelete" class="w-full py-2.5 rounded-xl bg-rose-500 text-white text-sm font-bold">ลบบัญชีของฉัน</button></div>
      <div id="mdMsg" class="text-[12px] text-slate-300"></div>
    </div>
  </div>
  <div id="fbModal" class=""")
rep("const TYPES = { feature: '💡 ฟีเจอร์', bug: '🐞 บั๊ก', other: '💬 อื่นๆ' };", "const TYPES = { feature: '💡 ฟีเจอร์', bug: '🐞 บั๊ก', other: '💬 อื่นๆ', report: '🚩 รายงาน' };")
rep("""<span>โดย <span data-view-member="">${escapeHtml(nameOf(x.uid))}</span></span>""", """<span>โดย <span data-view-member="">${escapeHtml(nameOf(x.uid))}</span></span>${x.targetUid ? `<span class="text-rose-300">→ ผู้ถูกรายงาน: ${escapeHtml(nameOf(x.targetUid))}</span>` : ''}${x.targetId ? `<span>(${escapeHtml(String(x.targetType || ''))} ${escapeHtml(String(x.targetId).slice(0, 40))})</span>` : ''}""")
LEGAL = r"""
    // ===== v2.112.0 ข้อมูลของฉัน (ส่งออก/ลบบัญชี) + รายงาน =====
    (function () {
      const C = window.YukoCloud; const $ = (id) => document.getElementById(id);
      const meL = () => (state.users || []).find(x => x.id === state.currentUserId) || null;
      const myUid = () => { const u = meL(); return (C && C.ready && C.user && u && u.cloudUid === C.user.uid) ? C.user.uid : ''; };
      const scrub = (o) => JSON.parse(JSON.stringify(o, (k, v) => (/pass|hash|salt|token|secret|apikey|api_key|otp|passkey|credential/i.test(k) ? undefined : (typeof v === 'string' && v.length > 300000 ? '[รูป/ไฟล์ขนาดใหญ่ตัดออก]' : v))));
      async function exportData() {
        const u = meL(); if (!u) { showToast('ยังไม่ได้เข้าสู่ระบบค่ะ', 'warn'); return; }
        $('mdMsg').textContent = 'กำลังรวบรวมข้อมูล...';
        const out = { exportedAt: new Date().toISOString(), appVersion: APP_VERSION, profile: scrub(u), settings: scrub(state.settings || {}), posts: scrub((state.feedPosts || []).filter(p => p.authorId === u.id)), stories: scrub((state.stories || []).filter(x => x.authorId === u.id)), memories: scrub(state.memories || []), tasks: scrub(state.tasks || []), friends: (u.friends || []).slice() };
        try { const uid = myUid(); if (uid) { const d = await C.db.collection('users').doc(uid).get(); out.cloudProfile = scrub(d.data() || {}); const ps = await C.db.collection('posts').where('authorUid', '==', uid).get(); out.cloudPosts = ps.docs.map(x => scrub(x.data())); const sg = await C.db.collection('signups').doc(uid).get().catch(() => null); if (sg && sg.exists) out.signupRecord = sg.data(); } } catch (e) { out.cloudNote = 'ดึงข้อมูล Cloud ไม่สำเร็จ: ' + ((e && e.code) || ''); }
        const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'yuko-os-my-data-' + new Date().toISOString().slice(0, 10) + '.json'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
        $('mdMsg').textContent = 'ส่งออกแล้วค่ะ ✅ (ไฟล์ถูกดาวน์โหลดในเครื่อง)';
      }
      async function deleteAccount() {
        const uid = myUid(); const u = meL(); if (!uid || !u) { showToast('ต้องเข้าสู่ระบบ Cloud ก่อนค่ะ', 'warn'); return; }
        const last = Date.parse((C.user.metadata && C.user.metadata.lastSignInTime) || '') || 0;
        if (Date.now() - last > 5 * 60 * 1000) { $('mdMsg').innerHTML = '<span class="text-amber-300">เพื่อความปลอดภัย กรุณา <b>ออกจากระบบแล้วเข้าสู่ระบบใหม่</b> ก่อน แล้วกดลบบัญชีอีกครั้งภายใน 5 นาทีค่ะ</span>'; return; }
        const typed = window.prompt('ลบบัญชี Cloud ถาวร — กู้คืนไม่ได้\\nพิมพ์คำว่า  ลบบัญชี  เพื่อยืนยัน'); if ((typed || '').trim() !== 'ลบบัญชี') { showToast('ยกเลิกแล้วค่ะ', 'info'); return; }
        $('mdMsg').textContent = 'กำลังลบ...';
        const db = C.db; const delAll = async (q) => { const sn = await q.get(); for (const d of sn.docs) { try { await d.ref.delete(); } catch (e) {} } };
        try {
          await delAll(db.collection('posts').where('authorUid', '==', uid));
          await delAll(db.collection('stories').where('authorUid', '==', uid));
          await delAll(db.collection('friendships').where('users', 'array-contains', uid));
          await delAll(db.collection('users').doc(uid).collection('private'));
          try { if (u.username) await db.collection('usernames').doc(String(u.username).toLowerCase()).delete(); } catch (e) {}
          try { await db.collection('signups').doc(uid).delete(); } catch (e) {}
          await db.collection('users').doc(uid).delete();
          await C.user.delete();
        } catch (e) { $('mdMsg').innerHTML = '<span class="text-rose-300">ลบไม่สำเร็จ: ' + escapeHtml((e && e.code) || 'ผิดพลาด') + ' — ลองออกจากระบบ เข้าใหม่ แล้วลบอีกครั้ง</span>'; return; }
        try { u.cloudUid = ''; state.users = (state.users || []).filter(x => x.id !== u.id); state.currentUserId = null; saveState(); } catch (e) {}
        showToast('ลบบัญชี Cloud แล้วค่ะ ขอบคุณที่ใช้บริการ 💙', 'success'); setTimeout(() => location.reload(), 1500);
      }
      // ---- รายงาน ----
      let lastRep = 0;
      function openReport(info) {
        if (!myUid()) { showToast('ต้องเข้าสู่ระบบ Cloud ก่อนจึงจะรายงานได้ค่ะ', 'warn'); return; }
        let d = document.getElementById('repDlg'); if (d) d.remove();
        d = document.createElement('div'); d.id = 'repDlg'; d.style.cssText = 'position:fixed;inset:0;z-index:9400;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:16px';
        d.innerHTML = `<div class="w-full max-w-sm rounded-2xl bg-slate-900 border border-slate-700 p-4 space-y-3"><div class="text-white font-bold text-sm">🚩 รายงาน: ${escapeHtml(info.label || '')}</div>
          <select id="repWhy" class="w-full rounded-xl bg-slate-800 border border-slate-600 px-3 py-2 text-white text-sm"><option>สแปม / โฆษณาหลอกลวง</option><option>ข่มขู่ คุกคาม เหยียดหยาม</option><option>เนื้อหาอนาจาร / ไม่เหมาะสม</option><option>ละเมิดลิขสิทธิ์ / ข้อมูลส่วนบุคคลของฉัน</option><option>แอบอ้างเป็นคนอื่น / บัญชีทางการปลอม</option><option>อื่นๆ</option></select>
          <textarea id="repNote" rows="3" maxlength="500" placeholder="รายละเอียดเพิ่มเติม (ไม่บังคับ)" class="w-full rounded-xl bg-slate-800 border border-slate-600 px-3 py-2 text-white text-sm outline-none"></textarea>
          <div class="flex gap-2"><button id="repCancel" class="flex-1 py-2 rounded-xl bg-slate-800 text-slate-200 text-sm">ยกเลิก</button><button id="repOk" class="flex-1 py-2 rounded-xl bg-rose-500 text-white text-sm font-bold">ส่งรายงาน</button></div></div>`;
        document.body.appendChild(d);
        d.querySelector('#repCancel').onclick = () => d.remove();
        d.querySelector('#repOk').onclick = async () => {
          if (Date.now() - lastRep < 15000) { showToast('รอสักครู่ก่อนส่งรายงานถัดไปค่ะ', 'warn'); return; }
          const why = d.querySelector('#repWhy').value; const note = d.querySelector('#repNote').value.trim();
          try {
            await C.db.collection('feedback').add({ uid: myUid(), type: 'report', text: `[${why}] ${info.label || ''}${note ? ' — ' + note : ''}`.slice(0, 1500), targetType: info.type || '', targetId: String(info.id || '').slice(0, 120), targetUid: info.uid || '', ver: APP_VERSION, device: '', at: Date.now(), status: 'new', note: '' });
            lastRep = Date.now(); d.remove(); showToast('ส่งรายงานแล้วค่ะ ทีมงานจะตรวจสอบ ขอบคุณที่ช่วยดูแลชุมชน 💙', 'success');
          } catch (e) { showToast('ส่งรายงานไม่สำเร็จ: ' + ((e && e.code) || ''), 'warn'); }
        };
      }
      window.openReport = openReport;
      document.addEventListener('click', (e) => {
        const t = e.target; if (!t.closest) return;
        if (t.closest('#btnPfMyData')) { $('myDataModal').classList.remove('hidden'); $('mdMsg').textContent = ''; return; }
        if (t.closest('#mdClose') || t.id === 'myDataModal') { $('myDataModal').classList.add('hidden'); return; }
        if (t.closest('#mdTerms')) { openTermsModal(); return; }
        if (t.closest('#mdExport')) { exportData(); return; }
        if (t.closest('#mdDelete')) { deleteAccount(); return; }
        const rb = t.closest('[data-report]'); if (rb) {
          e.preventDefault(); e.stopPropagation(); const [type, id, who] = rb.dataset.report.split('|'); const lu = (state.users || []).find(x => x.id === who);
          openReport({ type, id, uid: (lu && lu.cloudUid) || (who && who.length > 20 ? who : ''), label: (type === 'user' ? 'ผู้ใช้ ' : type === 'post' ? 'โพสต์ของ ' : 'เนื้อหาของ ') + ((lu && (lu.displayName || lu.username)) || '') });
        }
      }, true);
    })();
"""
rep("    // v2.69.0 Auto-learn Bug/Feature Resolution", LEGAL + "\n    // v2.69.0 Auto-learn Bug/Feature Resolution")
# ปุ่มรายงานบนโพสต์ฟีด
rep("""              ${canDel ? `<button type="button" data-del-post="${p.id}" """, """              ${(cu && p.authorId && p.authorId !== 'guest' && p.authorId !== cu.id) ? `<button type="button" data-report="post|${p.id}|${p.authorId}" class="p-1.5 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-amber-300 text-xs" title="รายงานโพสต์นี้">🚩</button>` : ''}
              ${canDel ? `<button type="button" data-del-post="${p.id}" """)
# ปุ่มรายงานในโปรไฟล์คนอื่น
rep("""<div id="mpDisplayName" class=""", """<button type="button" id="mpReportBtn" class="float-right text-[11px] px-2 py-1 rounded-lg bg-slate-800 text-amber-200">🚩 รายงาน</button><div id="mpDisplayName" class=""")
rep("""      setNameWithBadge('mpDisplayName', target.displayName || target.username, target);""", """      setNameWithBadge('mpDisplayName', target.displayName || target.username, target);
      { const rb = document.getElementById('mpReportBtn'); if (rb) { rb.setAttribute('data-report', 'user|' + target.id + '|' + target.id); rb.classList.toggle('hidden', target.id === state.currentUserId); } }""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
