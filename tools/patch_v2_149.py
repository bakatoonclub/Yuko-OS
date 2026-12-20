"""v2.149.0 ย้ายลบบัญชีไปตั้งค่า (ปิดบัญชีแบบยืนยัน 3 ขั้น) + บันทึกการกระทำของแอดมินครบ (ลบโพสต์/คอมเมนต์/ประกาศ/ระงับ/แบน)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.148.0';", "const APP_VERSION = '2.149.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.149.0', date: '2026-12-20', pub: ['ย้ายการปิด/ลบบัญชีไปไว้ที่ตั้งค่า ต้องยืนยันตามขั้นตอน', 'แอดมินมีบันทึกการทำงาน (log) ที่แอดมินทุกคนดูได้'], items: ['ปุ่มปิดบัญชีย้ายจาก ข้อมูลของฉัน ไป ตั้งค่า (#btnCloseAccount) → หน้าต่าง #closeAcctModal 3 ขั้น: อ่านผลกระทบ/ส่งออกข้อมูล → ติ๊กยืนยัน+พิมพ์คำว่า ลบบัญชี → กดปิดบัญชีถาวร', 'adminLog: เพิ่ม action delpost/delcmt/delmarket บันทึกเมื่อทีมงานลบของคนอื่น (yukoAdminLog) แสดงในแผงแอดมิน Cloud ล่าสุด 100 รายการ', 'ระงับ/แบน/ตั้งบทบาท ถูกบันทึกอยู่แล้ว (moderate/role)'] },\n")
# 1 remove delete block from myData modal
a = s.index('      <div class="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 space-y-2"><div class="text-sm font-bold text-rose-200">ลบบัญชี Cloud ถาวร</div>')
b = s.index('      <div id="mdMsg" class="text-[12px] text-slate-300"></div>', a)
assert 0 < b - a < 1500
s = s[:a] + '      <div class="text-[11px] text-slate-400 rounded-xl bg-slate-800/60 p-3">ต้องการปิด/ลบบัญชี? ไปที่ <b>ตั้งค่า</b> ด้านล่างสุด → <b>ปิดบัญชีของฉัน</b></div>\n' + s[b:]
# 2 settings section + modal
rep("""            <span>ออกจากระบบ (Logout)</span>
          </button>
        </div>
      </section>""", """            <span>ออกจากระบบ (Logout)</span>
          </button>
        </div>
        <div class="rounded-2xl border border-rose-500/30 bg-rose-500/5 p-4 space-y-2">
          <div class="text-sm font-bold text-rose-200">🗑️ ปิดบัญชี</div>
          <p class="text-[11px] text-slate-400 leading-relaxed">ลบบัญชีและข้อมูลบน Cloud ถาวร กู้คืนไม่ได้ ต้องยืนยันตามขั้นตอน 3 ขั้น</p>
          <button type="button" id="btnCloseAccount" class="w-full py-2.5 rounded-xl bg-rose-600/80 hover:bg-rose-500 text-white text-sm font-bold">ปิดบัญชีของฉัน…</button>
        </div>
      </section>""")
rep("""  <div id="myDataModal" class=""", """  <div id="closeAcctModal" class="hidden fixed inset-0 z-[9250] bg-black/75 flex items-end sm:items-center justify-center sm:p-4">
    <div class="w-full sm:max-w-md max-h-[92dvh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-slate-900 border border-rose-500/40 shadow-2xl p-4 space-y-3" style="padding-bottom:max(16px,env(safe-area-inset-bottom))">
      <div class="flex items-center justify-between"><h3 class="text-base font-bold text-rose-200">ปิดบัญชี • ขั้นที่ <span id="caStepNo">1</span>/3</h3><button type="button" id="caClose" class="w-9 h-9 rounded-full bg-slate-800 text-white">✕</button></div>
      <div id="caStep1" class="space-y-2">
        <p class="text-[12px] text-slate-300 leading-relaxed">สิ่งที่จะถูกลบถาวร: โปรไฟล์ โพสต์ Story โน้ต ประกาศขาย เพื่อน ไฟล์แชต/วิดีโอ/เพลงบน Cloud username และบัญชีเข้าสู่ระบบ <b>กู้คืนไม่ได้</b></p>
        <button type="button" id="caExport" class="w-full py-2.5 rounded-xl bg-sky-500 text-slate-950 text-sm font-bold">⬇️ ส่งออกข้อมูลของฉันก่อน (แนะนำ)</button>
        <button type="button" id="caNext1" class="w-full py-2.5 rounded-xl bg-slate-700 text-white text-sm font-bold">ถัดไป</button>
      </div>
      <div id="caStep2" class="hidden space-y-2">
        <label class="flex items-start gap-2 text-[12px] text-slate-200"><input type="checkbox" id="caChk" class="mt-0.5 accent-rose-500"><span>ฉันเข้าใจว่าการปิดบัญชีกู้คืนไม่ได้</span></label>
        <input id="caWord" type="text" placeholder="พิมพ์คำว่า  ลบบัญชี  เพื่อยืนยัน" class="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-white text-sm outline-none">
        <button type="button" id="caNext2" class="w-full py-2.5 rounded-xl bg-slate-700 text-white text-sm font-bold">ถัดไป</button>
      </div>
      <div id="caStep3" class="hidden space-y-2">
        <p class="text-[12px] text-amber-300">ขั้นสุดท้าย: ถ้าเข้าสู่ระบบมานานกว่า 5 นาที ระบบจะให้ออกจากระบบแล้วเข้าใหม่ก่อน เพื่อความปลอดภัย</p>
        <button type="button" id="caDelete" class="w-full py-3 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-extrabold">ปิดบัญชีถาวร</button>
      </div>
      <div id="caMsg" class="text-[12px] text-slate-300"></div>
    </div>
  </div>
  <div id="myDataModal" class=""")
# 3 deleteAccount: remove prompt, use caMsg
a = s.index("      async function deleteAccount() {")
b = s.index("      // ---- รายงาน ----", a)
body = s[a:b]
import re
body = body.replace("$('mdMsg')", "$('caMsg')")
i = body.index("const typed = window.prompt(")
j = body.index("\n", i)
body = body[:i] + "/* v2.149: ยืนยันผ่านหน้าต่าง 3 ขั้นในตั้งค่าแล้ว */" + body[j:]
s = s[:a] + body + s[b:]
# 4 handlers
rep("        if (t.closest('#mdDelete')) { deleteAccount(); return; }", """        if (t.closest('#btnCloseAccount')) { if (!meL()) { showToast('ยังไม่ได้เข้าสู่ระบบค่ะ', 'warn'); return; } ['caStep1', 'caStep2', 'caStep3'].forEach((x, i) => $(x).classList.toggle('hidden', i !== 0)); $('caStepNo').textContent = '1'; $('caMsg').textContent = ''; $('caChk').checked = false; $('caWord').value = ''; $('closeAcctModal').classList.remove('hidden'); return; }
        if (t.closest('#caClose')) { $('closeAcctModal').classList.add('hidden'); return; }
        if (t.closest('#caExport')) { exportData(); return; }
        if (t.closest('#caNext1')) { $('caStep1').classList.add('hidden'); $('caStep2').classList.remove('hidden'); $('caStepNo').textContent = '2'; return; }
        if (t.closest('#caNext2')) { if (!$('caChk').checked || ($('caWord').value || '').trim() !== 'ลบบัญชี') { $('caMsg').innerHTML = '<span class="text-amber-300">ติ๊กยืนยัน และพิมพ์คำว่า ลบบัญชี ให้ถูกต้องก่อนค่ะ</span>'; return; } $('caMsg').textContent = ''; $('caStep2').classList.add('hidden'); $('caStep3').classList.remove('hidden'); $('caStepNo').textContent = '3'; return; }
        if (t.closest('#caDelete')) { deleteAccount(); return; }""")
# exportData message target: keep mdMsg if present else caMsg
rep("        $('mdMsg').textContent = 'กำลังรวบรวมข้อมูล...';", "        const __mm = () => ($('closeAcctModal') && !$('closeAcctModal').classList.contains('hidden')) ? $('caMsg') : $('mdMsg');\n        __mm().textContent = 'กำลังรวบรวมข้อมูล...';")
rep("        $('mdMsg').textContent = 'ส่งออกแล้วค่ะ ✅ (ไฟล์ถูกดาวน์โหลดในเครื่อง)';", "        __mm().textContent = 'ส่งออกแล้วค่ะ ✅ (ไฟล์ถูกดาวน์โหลดในเครื่อง)';")
# 5 admin log helper + hooks
rep("    function canDeletePost(p, cu) {", """    // v2.149: บันทึกการกระทำของทีมงาน (แอดมินทุกคนเห็นในแผงแอดมิน Cloud)
    window.yukoAdminLog = function (action, detail, targetUid, targetName) {
      try {
        const C = window.YukoCloud; if (!(C && C.ready && C.user && ['owner', 'admin', 'moderator'].includes(C.myRole))) return;
        const me = (state.users || []).find(x => x.id === state.currentUserId) || {};
        C.db.collection('adminLog').add({ by: C.user.uid, byName: me.displayName || me.username || '', target: targetUid || '', targetName: targetName || '', action, detail: String(detail || '').slice(0, 200), role: C.myRole, perms: null, ts: Date.now() }).catch(() => {});
      } catch (e) {}
    };
    function canDeletePost(p, cu) {""")
rep("          if (__dp && __dp.authorId !== __cu.id && __dp.cloud && window.YukoCloud && YukoCloud.db) { try { await YukoCloud.db.collection('posts').doc(__dp.id).delete(); }",
    "          if (__dp && __dp.authorId !== __cu.id && typeof yukoAdminLog === 'function') yukoAdminLog('delpost', 'ลบโพสต์: ' + String(__dp.text || '[สื่อ]').slice(0, 80), (((state.users || []).find(u => u.id === __dp.authorId) || {}).cloudUid) || '', __dp.authorName || '');\n          if (__dp && __dp.authorId !== __cu.id && __dp.cloud && window.YukoCloud && YukoCloud.db) { try { await YukoCloud.db.collection('posts').doc(__dp.id).delete(); }")
rep("else if (act === 'cdel') { if (!await yukoConfirm('ลบคอมเมนต์นี้?', 'ลบ', true)) return; const a = anchor.dataset;", "else if (act === 'cdel') { if (!await yukoConfirm('ลบคอมเมนต์นี้?', 'ลบ', true)) return; const a = anchor.dataset; if (b.dataset.eu !== uid() && window.yukoAdminLog) window.yukoAdminLog('delcmt', 'XX || '').slice(0, 40), b.dataset.eu || '', '');")
rep("              await c.db.collection('market').doc(x.id).delete(); d.remove(); }", "              if (x.sellerUid !== c.user.uid && window.yukoAdminLog) window.yukoAdminLog('delmarket', 'ลบประกาศ: ' + String(x.title || '').slice(0, 60), x.sellerUid || '', '');\n              await c.db.collection('market').doc(x.id).delete(); d.remove(); }")
# 6 admin log display
rep("orderBy('ts', 'desc').limit(50).get();\n          const rows = [];", "orderBy('ts', 'desc').limit(100).get();\n          const rows = [];")
rep("""          s.forEach(d => { const x = d.data(); rows.push(x.action === 'moderate'""", """          s.forEach(d => { const x = d.data(); rows.push(['delpost', 'delcmt', 'delmarket'].includes(x.action)
            ? `<div>${new Date(x.ts).toLocaleString('th-TH')} • <b class="text-slate-200">${escapeHtml(x.byName || '')}</b> 🗑️ ${escapeHtml(x.detail || '')}${x.targetName ? ' (ของ <b class="text-slate-200">' + escapeHtml(x.targetName) + '</b>)' : ''}</div>`
            : x.action === 'moderate'""")
open(path, 'w', encoding='utf-8').write(s)
