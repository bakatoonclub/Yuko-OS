"""v2.161.0 เจ้าของ/แอดมินกด ดำเนินการ ในรายงาน: ระงับ (นาที/ชม./วัน) แบนถาวร ลบโพสต์ หรือไม่ทำอะไร → รายงานหายทันที"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.160.0';", "const APP_VERSION = '2.161.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.161.0', date: '2026-12-20', pub: ['เปิดรายงานแล้วกด ดำเนินการ ได้ทันที: ระงับกี่นาที/ชั่วโมง/วัน, แบนถาวร, ลบโพสต์ หรือไม่ทำอะไรเลย — รายงานนั้นหายจากรายการทันที'], items: ['ปุ่ม data-fbact ในหน้าข้อเสนอ/รายงาน (เฉพาะรายงานที่มีผู้ถูกรายงาน)', 'เจ้าของ: ลบเอกสารรายงานจริง / แอดมิน: ตั้งสถานะ done|rejected (Rules ให้ลบได้เฉพาะเจ้าของ)', 'ปฏิเสธการลงโทษบัญชีที่เป็นเจ้าของ/แอดมิน/ผู้ดูแล (ต้องปรับบทบาทในแผงแอดมินก่อน)', 'บันทึกใน adminLog action=moderate'] },\n")
rep("""<button data-fbsave="${x.id}" class="h-8 px-2.5 rounded-lg bg-sky-500 text-slate-950 text-xs font-bold">บันทึก</button>""", """${(x.type === 'report' && x.targetUid && ['owner', 'admin'].includes(C.myRole)) ? `<button data-fbact="${x.id}" class="h-8 px-2.5 rounded-lg bg-rose-500 text-white text-xs font-bold">⚖️ ดำเนินการ</button>` : ''}<button data-fbsave="${x.id}" class="h-8 px-2.5 rounded-lg bg-sky-500 text-slate-950 text-xs font-bold">บันทึก</button>""")
rep("""        const sv = t.closest('[data-fbsave]'); if (sv) {""", """        const ac = t.closest('[data-fbact]'); if (ac) { const it = items.find(x => x.id === ac.dataset.fbact); if (it) openAct(it); return; }
        const sv = t.closest('[data-fbsave]'); if (sv) {""")
rep("""      function visible() { return items.filter(""", """      // v2.161 ดำเนินการกับรายงาน
      function openAct(it) {
        document.getElementById('repActDlg')?.remove();
        const name = nameOf(it.targetUid) || 'ผู้ถูกรายงาน';
        const d = document.createElement('div'); d.id = 'repActDlg'; d.style.cssText = 'position:fixed;inset:0;z-index:9600;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;padding:16px';
        d.innerHTML = `<div class="w-full max-w-sm rounded-2xl bg-slate-900 border border-slate-700 p-4 space-y-3 max-h-[90vh] overflow-y-auto"><div class="text-white font-bold text-sm">⚖️ ดำเนินการ: ${escapeHtml(name)}</div>
          <div class="text-[11px] text-slate-400 whitespace-pre-wrap">${escapeHtml(String(it.text || '').slice(0, 300))}</div>
          <select id="raAct" class="w-full rounded-xl bg-slate-800 border border-slate-600 px-3 py-2 text-white text-sm"><option value="none">✅ ไม่ทำอะไร (ปิดรายงานนี้)</option><option value="sus">⏳ ระงับบัญชีชั่วคราว</option><option value="ban">🚫 แบนถาวร</option></select>
          <div id="raDur" class="hidden flex gap-2"><input id="raNum" type="number" min="1" max="999" value="1" class="w-24 rounded-xl bg-slate-800 border border-slate-600 px-3 py-2 text-white text-sm"><select id="raUnit" class="flex-1 rounded-xl bg-slate-800 border border-slate-600 px-3 py-2 text-white text-sm"><option value="60000">นาที</option><option value="3600000">ชั่วโมง</option><option value="86400000" selected>วัน</option></select></div>
          <input id="raReason" maxlength="200" placeholder="เหตุผล (ผู้ถูกลงโทษจะเห็น)" class="hidden w-full rounded-xl bg-slate-800 border border-slate-600 px-3 py-2 text-white text-sm outline-none">
          ${it.targetType === 'post' ? '<label class="flex items-center gap-2 text-xs text-slate-200"><input id="raDelPost" type="checkbox"> ลบโพสต์ที่ถูกรายงานด้วย</label>' : ''}
          <div class="flex gap-2"><button id="raCancel" class="flex-1 py-2 rounded-xl bg-slate-800 text-slate-200 text-sm">ยกเลิก</button><button id="raOk" class="flex-1 py-2 rounded-xl bg-rose-500 text-white text-sm font-bold">ยืนยัน</button></div></div>`;
        document.body.appendChild(d);
        const sync = () => { const v = d.querySelector('#raAct').value; d.querySelector('#raDur').classList.toggle('hidden', v !== 'sus'); d.querySelector('#raReason').classList.toggle('hidden', v === 'none'); };
        d.querySelector('#raAct').onchange = sync; sync();
        d.querySelector('#raCancel').onclick = () => d.remove();
        d.querySelector('#raOk').onclick = async () => {
          const act = d.querySelector('#raAct').value; const reason = d.querySelector('#raReason').value.trim().slice(0, 200);
          let until = 0;
          if (act !== 'none' && !reason) { showToast('กรุณาใส่เหตุผลด้วยค่ะ', 'warn'); return; }
          if (act === 'sus') { const n = Math.floor(Number(d.querySelector('#raNum').value)); if (!(n >= 1 && n <= 999)) { showToast('ใส่ตัวเลข 1–999 ค่ะ', 'warn'); return; } until = Date.now() + n * Number(d.querySelector('#raUnit').value); }
          if (act === 'ban' && !window.confirm('แบน ' + name + ' ถาวร ใช่ไหมคะ?')) return;
          d.querySelector('#raOk').disabled = true;
          try {
            let what = 'ไม่ดำเนินการ (ปิดรายงาน)';
            if (act !== 'none') {
              const rs = await C.db.collection('roles').doc(it.targetUid).get(); const cur = rs.exists ? (rs.data().role || 'member') : 'member';
              if (['owner', 'admin', 'moderator'].includes(cur)) { showToast('บัญชีนี้เป็นทีมงาน — ปรับบทบาทในแผงแอดมินก่อนค่ะ', 'warn'); d.querySelector('#raOk').disabled = false; return; }
              const u = await C.userForUid(it.targetUid).catch(() => null);
              const role = act === 'ban' ? 'banned' : 'suspended';
              await C.db.collection('roles').doc(it.targetUid).set({ role, username: (u && u.username) || '', displayName: (u && u.displayName) || name, updatedBy: myUid(), updatedAt: Date.now(), suspendedUntil: until, reason, punishedAt: Date.now() });
              what = act === 'ban' ? 'แบนถาวร' : 'ระงับถึง ' + new Date(until).toLocaleString('th-TH');
              C.db.collection('adminLog').add({ by: myUid(), byName: (window.getCurrentUser && (getCurrentUser() || {}).displayName) || '', target: it.targetUid, targetName: name, role, action: 'moderate', detail: what + ' — ' + reason + ' (จากรายงาน)', perms: null, ts: Date.now() }).catch(() => {});
            }
            if (d.querySelector('#raDelPost')?.checked && it.targetId) {
              const tid = String(it.targetId); const dd = C.db.collection('posts');
              await Promise.all([dd.doc(tid).delete().catch(() => {}), dd.doc(it.targetUid + '_' + tid).delete().catch(() => {})]);
              what += ' + ลบโพสต์';
            }
            // ปิดรายงาน: เจ้าของลบเอกสารจริง, แอดมินตั้งสถานะ (Rules ให้ลบได้เฉพาะเจ้าของ)
            if (C.myRole === 'owner') await C.db.collection('feedback').doc(it.id).delete();
            else await C.db.collection('feedback').doc(it.id).update({ status: act === 'none' ? 'rejected' : 'done', note: what.slice(0, 300), reviewedBy: myUid(), reviewedAt: Date.now() });
            items = items.filter(x => x.id !== it.id);
            d.remove(); showToast('ดำเนินการแล้ว: ' + what, 'success'); drawAdmin();
          } catch (e) { d.querySelector('#raOk').disabled = false; showToast('ทำรายการไม่สำเร็จ: ' + ((e && e.code) || 'ลองใหม่'), 'warn'); }
        };
      }
      function visible() { return items.filter(""")
open(path, 'w', encoding='utf-8').write(s)
