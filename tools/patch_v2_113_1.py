"""v2.113.1 — แก้บั๊กโปรไฟล์คนอื่นปิด/ย้อนกลับไม่ได้ (ถูกหน้าต่างอื่น z สูงกว่าทับ + รองรับปุ่ม/ท่าย้อนกลับ)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.113.0';", "const APP_VERSION = '2.113.1';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.113.1', date: '2026-12-20', items: ['แก้บั๊ก: เปิดโปรไฟล์คนอื่นจากกลุ่ม/เพจ/กล่องข้อเสนอแล้วกดปิด (✕) หรือย้อนกลับไม่ได้ (หน้าต่างโปรไฟล์ถูกบังอยู่ข้างหลัง) — ยกระดับให้อยู่บนสุด + รองรับปุ่มย้อนกลับ/ปัดย้อนกลับของเครื่อง'] },\n")
rep('<div id="memberProfileModal" class="hidden fixed inset-0 z-[9100]', '<div id="memberProfileModal" class="hidden fixed inset-0 z-[9300]')
rep("    document.getElementById('btnMpFollow')?.addEventListener('click', () => {", """    (function () {
      const m = document.getElementById('memberProfileModal'); if (!m || !window.MutationObserver) return;
      let pushed = false;
      new MutationObserver(() => {
        const vis = !m.classList.contains('hidden');
        if (vis && !pushed) { pushed = true; try { history.pushState({ mp: 1 }, ''); } catch (e) {} }
        else if (!vis && pushed) { pushed = false; try { if (history.state && history.state.mp) history.back(); } catch (e) {} }
      }).observe(m, { attributes: true, attributeFilter: ['class'] });
      window.addEventListener('popstate', () => {
        if (pushed && !m.classList.contains('hidden')) { pushed = false; document.getElementById('btnCloseMemberProfile')?.click(); }
      });
    })();
    document.getElementById('btnMpFollow')?.addEventListener('click', () => {""")
open(path, 'w', encoding='utf-8').write(s)
