"""v2.123.0 — เจ้าของให้/ถอนติ๊กถูกได้ทันที (ไม่ถามซ้ำ) และกดได้จากหน้าโปรไฟล์สมาชิก"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.122.0';", "const APP_VERSION = '2.123.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.123.0', date: '2026-12-20', items: ['เจ้าของระบบให้/ถอนเครื่องหมายติ๊กถูกได้ทันที (ตัด confirm) ทั้งในแผงแอดมินและปุ่ม ✅ บนหน้าโปรไฟล์สมาชิกทุกคน (#mpVerifyBtn)'] },\n")
rep("if (!window.confirm(on ? `ถอนเครื่องหมายบัญชีทางการของ ${r1.displayName} ใช่ไหมคะ?` : `ให้เครื่องหมายบัญชีทางการแก่ ${r1.displayName} (@${r1.username}) — ยืนยันว่าเป็นตัวจริงใช่ไหมคะ?`)) return;", "")
rep("""<button type="button" id="mpReportBtn" class="float-right text-[11px] px-2 py-1 rounded-lg bg-slate-800 text-amber-200">🚩 รายงาน</button>""",
    """<button type="button" id="mpReportBtn" class="float-right text-[11px] px-2 py-1 rounded-lg bg-slate-800 text-amber-200">🚩 รายงาน</button><button type="button" id="mpVerifyBtn" class="hidden float-right mr-1.5 text-[11px] px-2 py-1 rounded-lg bg-sky-500/20 border border-sky-400/40 text-sky-200">✅ ให้ติ๊กถูก</button>""")
rep("{ const rb = document.getElementById('mpReportBtn'); if (rb) {",
    """{ const vb = document.getElementById('mpVerifyBtn'); if (vb) { const C0 = window.YukoCloud; const ok = !!(C0 && C0.myRole === 'owner' && target.cloudUid && target.id !== state.currentUserId); vb.classList.toggle('hidden', !ok); if (ok) { vb.dataset.uid = target.cloudUid; vb.dataset.nm = target.displayName || target.username || ''; const on = !!(window.YUKO_VERIFIED || {})[target.cloudUid]; vb.textContent = on ? '☑️ ถอนติ๊กถูก' : '✅ ให้ติ๊กถูก'; } } }
      { const rb = document.getElementById('mpReportBtn'); if (rb) {""")
rep("    // v2.65.0 Facebook-style Left Side Menu Drawer + Swipe Gestures\n", """    document.addEventListener('click', async (e) => {
      const vb = e.target.closest && e.target.closest('#mpVerifyBtn'); if (!vb) return; const C0 = window.YukoCloud; const uid = vb.dataset.uid;
      if (!C0 || C0.myRole !== 'owner' || !uid) return; const on = !!(window.YUKO_VERIFIED || {})[uid];
      try { if (on) await C0.db.collection('verified').doc(uid).delete(); else await C0.db.collection('verified').doc(uid).set({ by: C0.user.uid, at: Date.now(), label: 'บัญชีทางการ', name: String(vb.dataset.nm || '') });
        vb.textContent = on ? '✅ ให้ติ๊กถูก' : '☑️ ถอนติ๊กถูก'; showToast(on ? 'ถอนเครื่องหมายแล้วค่ะ' : 'ให้เครื่องหมายแล้วค่ะ ✅', 'success'); } catch (er) { showToast('ทำรายการไม่สำเร็จ: ' + ((er && er.code) || ''), 'warn'); }
    });

    // v2.65.0 Facebook-style Left Side Menu Drawer + Swipe Gestures
""")
open(path, 'w', encoding='utf-8').write(s)
