"""v2.152.0 แสดงวันที่สร้างบัญชีของผู้ใช้ทุกคน (โปรไฟล์ตัวเอง + โปรไฟล์สมาชิก)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.151.0';", "const APP_VERSION = '2.152.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.152.0', date: '2026-12-20', pub: ['โปรไฟล์ของทุกคนแสดงวันที่สร้างบัญชี'], items: ['yukoJoinedText(u): วันที่สร้างบัญชีจาก createdAt (ซิงก์จาก Cloud) แสดงในภาพรวมโปรไฟล์ตัวเอง (#pfOverviewRows) และโปรไฟล์สมาชิก (#mpJoined)', 'บัญชีเจ้าของที่สร้างล่วงหน้า (createdAt ค่าตั้งต้น) ไม่แสดงวันที่ปลอม'] },\n")
rep("    function canDeletePost(p, cu) {", """    // v2.152: วันที่สร้างบัญชี
    function yukoJoinedText(u) {
      try {
        const t = Number(u && u.createdAt || 0);
        if (!t || t === 1700000000000) return '';
        return '🗓️ สร้างบัญชีเมื่อ ' + new Date(t).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' });
      } catch (e) { return ''; }
    }
    function canDeletePost(p, cu) {""")
rep("""        if (about.bio) rows.push(`<div>✨ ${escapeHtml(about.bio)}</div>`);
        if (!rows.length)""", """        if (about.bio) rows.push(`<div>✨ ${escapeHtml(about.bio)}</div>`);
        { const jt = yukoJoinedText(cu); if (jt) rows.push(`<div class="text-slate-300">${jt}</div>`); }
        if (!rows.length)""")
rep("      document.getElementById('mpUsername').textContent = '@' + target.username;", """      document.getElementById('mpUsername').textContent = '@' + target.username;
      { let jEl = document.getElementById('mpJoined'); const uEl = document.getElementById('mpUsername');
        if (!jEl && uEl) { jEl = document.createElement('div'); jEl.id = 'mpJoined'; jEl.className = 'text-[11px] text-slate-400 mt-0.5'; uEl.insertAdjacentElement('afterend', jEl); }
        if (jEl) jEl.textContent = yukoJoinedText(target); }""")
open(path, 'w', encoding='utf-8').write(s)
