"""v2.104.0 — สิทธิ์สมาชิกเป็น ✅/❌ แตะสลับ + ค่าเริ่มต้นตามบทบาท + ปุ่มรีเซ็ต + สิทธิ์สร้างกลุ่ม/เพจ — python3 tools/patch_v2_104.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.103.0';", "const APP_VERSION = '2.104.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.104.0', date: '2026-12-20', items: ['สิทธิ์สมาชิกเป็นปุ่ม ✅ (ทำได้) / ❌ (ทำไม่ได้) แตะสลับได้ทันที มีค่าเริ่มต้นตามบทบาท (สมาชิกทั่วไป: ทำได้ทุกอย่างยกเว้นจัดการผู้ใช้/ลบโพสต์คนอื่น/ดูรายงาน) และปุ่ม \"คืนค่าเริ่มต้น\"', 'เพิ่มสิทธิ์: สร้างกลุ่ม, สร้างเพจ'] },\n")
rep("['deleteOthersPosts', 'ลบโพสต์คนอื่น'],", "['deleteOthersPosts', 'ลบโพสต์คนอื่น'], ['createGroup', 'สร้างกลุ่ม'], ['createPage', 'สร้างเพจ'],")
rep("const BLOCKED_WHEN_SUSPENDED = ['post',", "const BLOCKED_WHEN_SUSPENDED = ['createGroup', 'createPage', 'post',")
rep("""        ['#btnOpenLiveStream,#btnOpenVdoPush', 'live', 'ไลฟ์สด']
      ];""", """        ['#btnOpenLiveStream,#btnOpenVdoPush', 'live', 'ไลฟ์สด'],
        ['#gcSave', 'createGroup', 'สร้างกลุ่ม'],
        ['#pcSave', 'createPage', 'สร้างเพจ']
      ];""")
# ช่องติ๊ก → ปุ่ม ✅/❌ + ปุ่มรีเซ็ต
rep("""<label class="flex items-center gap-2 text-[12px] text-slate-200 bg-slate-900/70 rounded-lg px-2 py-2"><input type="checkbox" class="w-4 h-4" data-adm-perm="${escapeHtml(r.uid)}" data-perm-key="${k}" ${r.perms[k] !== false ? 'checked' : ''}>${lbl}</label>""", """<label class="flex items-center gap-2 text-[12px] text-slate-200 bg-slate-900/70 rounded-lg px-2 py-2 cursor-pointer select-none"><input type="checkbox" class="peer hidden" data-adm-perm="${escapeHtml(r.uid)}" data-perm-key="${k}" ${r.perms[k] !== false ? 'checked' : ''}><span class="text-base peer-checked:hidden">❌</span><span class="text-base hidden peer-checked:inline">✅</span><span class="flex-1">${lbl}</span></label>""")
rep("""</label>`).join('')}</div></details>`
            : `<details class="mt-2">""", """</label>`).join('')}</div><button type="button" data-adm-permreset="${escapeHtml(r.uid)}" class="mt-1.5 w-full h-8 rounded-lg bg-slate-900 border border-slate-600 text-[11px] text-slate-300">↩︎ คืนค่าเริ่มต้นของบทบาท ${ROLES[r.role]}</button></details>`
            : `<details class="mt-2">""")
rep("""<input type="checkbox" class="w-4 h-4" disabled ${r.perms[k] !== false ? 'checked' : ''}>${lbl}</label>""", """<span class="text-base">${r.perms[k] !== false ? '✅' : '❌'}</span><span class="flex-1">${lbl}</span></label>""")
rep("""        const b = ev.target && ev.target.closest ? ev.target.closest('[data-adm-rename]') : null;
        if (!b) return;""", """        const rb = ev.target && ev.target.closest ? ev.target.closest('[data-adm-permreset]') : null;
        if (rb) { const r0 = roster.find(x => x.uid === rb.dataset.admPermreset); if (r0 && canEditPerms(r0.role, r0.uid) && window.confirm(`คืนสิทธิ์ของ ${r0.displayName} เป็นค่าเริ่มต้นของบทบาท ${ROLES[r0.role]} ใช่ไหมคะ?`)) saveRole(r0.uid, r0.role, defaultCloudPerms(r0.role)); return; }
        const b = ev.target && ev.target.closest ? ev.target.closest('[data-adm-rename]') : null;
        if (!b) return;""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
