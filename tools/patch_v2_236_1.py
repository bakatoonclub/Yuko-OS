p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
mod = """    // ===== v2.236.1 ปุ่ม ✕ โปรไฟล์สมาชิก: ตัวปิดสำรองแบบดักที่ระดับเอกสาร (ทำงานแม้ปุ่มเดิมถูกบัง/ตัวฟังหาย) =====
    (function () {
      let lastT = 0;
      function closeMp(e) {
        const b = e.target && e.target.closest && e.target.closest('#btnCloseMemberProfile'); if (!b) return;
        const n = Date.now(); if (e.type === 'click' && n - lastT < 500) { e.preventDefault(); e.stopPropagation(); return; }
        lastT = n; if (e.cancelable) e.preventDefault(); e.stopPropagation();
        const m = document.getElementById('memberProfileModal'); if (m) m.classList.add('hidden');
        try { activeMemberProfileId = null; } catch (x) {}
      }
      document.addEventListener('touchend', closeMp, true);
      document.addEventListener('click', closeMp, true);
      document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; const m = document.getElementById('memberProfileModal'); if (m && !m.classList.contains('hidden')) { m.classList.add('hidden'); try { activeMemberProfileId = null; } catch (x) {} } });
      const st = document.createElement('style'); st.id = 'rwMpX';
      st.textContent = '#btnCloseMemberProfile{position:absolute!important;z-index:60!important;width:48px!important;height:48px!important;pointer-events:auto!important;font-size:18px!important;display:flex;align-items:center;justify-content:center}#memberProfileModal>div>div:first-child::after{z-index:0!important}';
      document.head.appendChild(st);
    })();
"""
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", mod+"    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
rep("const APP_VERSION = '2.236.0';","const APP_VERSION = '2.236.1';")
rep("      { v: '2.236.0',","      { v: '2.236.1', date: '2026-12-20', how: ['แก้ปุ่ม ✕ ในหน้าโปรไฟล์สมาชิกที่กดแล้วไม่ปิด: เพิ่มตัวปิดสำรองที่ดักระดับเอกสาร (ทั้งแตะและคลิก) ขยายปุ่มเป็น 48px ยกชั้นให้อยู่บนสุด และกด Esc ปิดได้'], pub: ['แก้ปิดโปรไฟล์ไม่ได้'], items: ['rwMpX'] },\n      { v: '2.236.0',")
open(p,'w',encoding='utf-8').write(s)
