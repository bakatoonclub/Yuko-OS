p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("      if (!skipCount && typeof renderFeedPosts === 'function') renderFeedPosts();\n      // v2.90.8",
    "      if (!skipCount && typeof renderFeedPosts === 'function') window.__rwFeedDirty = 1; /* v2.264: ไม่วาดฟีดทั้งหมดใหม่ตอนเปิดโปรไฟล์ (ทำให้ค้าง) รอจนปิดโปรไฟล์ค่อยวาดครั้งเดียว */\n      // v2.90.8")
mod = r"""    // ===== v2.264 กันค้าง/ลดภาระเครื่อง: รวมการบันทึก, ไม่วาดฟีดซ้ำตอนเปิดโปรไฟล์, ข้ามการวาดโพสต์นอกจอ =====
    (function () {
      /* 1) saveState เขียน JSON ทั้งก้อน + หลายที่เก็บ ทุกครั้ง → รวมครั้งที่ถี่เกินไปให้เหลือ 1 ครั้งต่อ 600ms (ครั้งแรกทำทันที) และบังคับบันทึกก่อนปิดแท็บ */
      try {
        const ss0 = saveState; let last = 0, tmr = 0, pend = false;
        const run = function () { tmr = 0; pend = false; last = Date.now(); try { ss0.apply(null, []); } catch (e) {} };
        saveState = function () {
          const now = Date.now();
          if (now - last > 600 && !pend) { last = now; return ss0.apply(this, arguments); }
          pend = true; if (!tmr) tmr = setTimeout(run, Math.max(80, 600 - (now - last)));
        };
        const flush = function () { if (pend) { clearTimeout(tmr); run(); } };
        window.addEventListener('pagehide', flush); document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(); });
        window.rwFlushState = flush;
      } catch (e) {}
      /* 2) วาดฟีดใหม่ครั้งเดียวหลังปิดโปรไฟล์สมาชิก */
      try {
        const mm = document.getElementById('memberProfileModal');
        if (mm) new MutationObserver(function () { if (mm.classList.contains('hidden') && window.__rwFeedDirty) { window.__rwFeedDirty = 0; setTimeout(function () { try { renderFeedPosts(); } catch (e) {} }, 300); } }).observe(mm, { attributes: true, attributeFilter: ['class'] });
      } catch (e) {}
      /* 3) โพสต์นอกจอไม่ต้องคำนวณเลย์เอาต์/วาด (ลื่นขึ้นและกินหน่วยความจำน้อยลงเมื่อไถยาวๆ) */
      const st = document.createElement('style'); st.id = 'rwPerf264';
      st.textContent = '#feedPostsList>article[data-pid],#pfTimelinePosts>article[data-pid],#mpPostsList>article[data-pid]{content-visibility:auto;contain-intrinsic-size:auto 480px}';
      document.head.appendChild(st);
    })();
"""
anchor="    // ===== v2.262 ปุ่มยศบนไทม์ไลน์"
rep(anchor, mod+anchor)
s=s.replace("const APP_VERSION = '2.263.1';","const APP_VERSION = '2.264.0';")
k="      { v: '2.263.1',"; assert s.count(k)==1
s=s.replace(k,"      { v: '2.264.0', date: '2026-12-20', how: ['แก้อาการค้างตอนไถฟีดและกดเข้าโปรไฟล์: ไม่วาดฟีดทั้งหมดใหม่ทุกครั้งที่เปิดโปรไฟล์ รวมการบันทึกข้อมูลที่ถี่เกินไป และข้ามการวาดโพสต์ที่อยู่นอกจอ ทำให้ลื่นขึ้นและกินหน่วยความจำน้อยลง'], pub: ['ลดอาการค้างตอนไถฟีดและเปิดโปรไฟล์'], items: ['แก้อาการค้างตอนไถฟีดและเปิดโปรไฟล์ ให้ลื่นขึ้นและกินหน่วยความจำน้อยลง'] },\n"+k)
open(p,'w',encoding='utf-8').write(s)
