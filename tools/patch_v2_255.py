p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
# market flex fix + safe area
rep("'#rwMk .mkh{display:flex;align-items:center;gap:10px;padding:14px 16px 6px}","'#rwMk .mkh,#rwMk .mkt,#rwMk .mkst{flex:none}#rwMk .mkb{flex:1 1 auto;min-height:0;padding-bottom:calc(22px + env(safe-area-inset-bottom))}#rwMk .mkh{display:flex;align-items:center;gap:10px;padding:14px 16px 6px}")
rep("max-height:86vh;display:flex;flex-direction:column;","max-height:calc(100dvh - var(--rw-top,56px) - 8px);max-height:min(86vh,calc(100dvh - var(--rw-top,56px) - 8px));display:flex;flex-direction:column;")
mod = r"""    // ===== v2.255 เลย์เอาต์ตามอุปกรณ์/ระบบปฏิบัติการ: วัดแถบหัว-เมนูล่างจริง ไม่ให้ของลอยทับกัน =====
    (function () {
      const ua = navigator.userAgent || '', pf = navigator.platform || '', tp = navigator.maxTouchPoints || 0;
      const ios = /iPhone|iPad|iPod/.test(ua) || (pf === 'MacIntel' && tp > 1);
      const and = /Android/i.test(ua), win = /Windows/i.test(ua), mac = !ios && /Mac/i.test(pf), lin = !and && /Linux/i.test(pf);
      const cl = document.documentElement.classList; cl.add(ios ? 'rw-ios' : and ? 'rw-android' : win ? 'rw-win' : mac ? 'rw-mac' : lin ? 'rw-linux' : 'rw-other');
      if (/iPad/.test(ua) || (pf === 'MacIntel' && tp > 1) || (and && !/Mobile/i.test(ua))) cl.add('rw-tablet');
      const css = document.createElement('style'); css.id = 'rwLayCss';
      css.textContent = '#rwShFab{top:calc(var(--rw-top,56px) + 10px)!important}#rwPetBub{max-width:min(220px,calc(100vw - 16px))}html.rw-ios #rwMk .mkc{padding-bottom:env(safe-area-inset-bottom)}';
      document.head.appendChild(css);
      window.__rwLay = { top: 0, nav: 0 };
      function measure() {
        try {
          const vv = window.visualViewport, vh = vv ? vv.height : window.innerHeight;
          const hd = document.querySelector('header.sticky'); let top = 0;
          if (hd && hd.offsetParent !== null) { const r = hd.getBoundingClientRect(); if (r.bottom > 0 && r.bottom < vh * 0.4) top = Math.round(r.bottom); }
          const nv = document.querySelector('nav.fb-floating-nav'); let nav = 0;
          if (nv && nv.offsetParent !== null) { const r = nv.getBoundingClientRect(); if (r.height && r.top < window.innerHeight) nav = Math.max(0, Math.round(window.innerHeight - r.top)); }
          const L = window.__rwLay; if (L.top !== top || L.nav !== nav) { L.top = top; L.nav = nav; const rt = document.documentElement.style; rt.setProperty('--rw-top', (top || 56) + 'px'); rt.setProperty('--rw-nav', nav + 'px'); if (window.rwPet && window.rwPet.relayout) window.rwPet.relayout(); }
        } catch (e) {}
      }
      let mt = 0; function sched() { clearTimeout(mt); mt = setTimeout(measure, 120); }
      window.addEventListener('resize', sched); window.addEventListener('orientationchange', sched); if (window.visualViewport) window.visualViewport.addEventListener('resize', sched);
      setInterval(measure, 2500); setTimeout(measure, 500);
    })();
"""
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", mod+"    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
# pet homeXY avoid header/nav/right panel
rep("if (x == null || y == null) { x = w - 92 - (desk ? 28 : 12); y = h - 104 - (desk ? 28 : 96); } return [Math.max(4, Math.min(w - 96, x)), Math.max(4, Math.min(h - 108, y))]; }",
"""const L = window.__rwLay || { top: 0, nav: 0 }; if (x == null || y == null) { x = w - 92 - (desk ? 28 : 12); y = h - 104 - (desk ? 28 : (L.nav ? L.nav + 10 : 96)); if (desk) { const rr = document.getElementById('rwDR'); if (rr && document.body.classList.contains('rw-deskon')) { const q = rr.getBoundingClientRect(); if (q.width && q.left > 200) x = q.left - 104; } } }
        return [Math.max(4, Math.min(w - 96, x)), Math.max((L.top || 0) + 4, Math.min(h - 108 - (desk ? 0 : L.nav || 0), y))]; }""")
rep("window.rwPet = { tick: tick,","window.rwPet = { relayout: function () { try { if (el && S) pos(); } catch (e) {} }, tick: tick,")
s=s.replace("const APP_VERSION = '2.254.1';","const APP_VERSION = '2.255.0';")
a="      { v: '2.254.1',"; assert s.count(a)==1
s=s.replace(a,"      { v: '2.255.0', date: '2026-12-20', how: ['วัดแถบหัวและเมนูล่างจริงตามอุปกรณ์ (iOS/Android/คอม/แท็บเล็ต) แล้วจัดตำแหน่งน้อง ปุ่มชวนเพื่อน และหน้าต่างตลาดไม่ให้ทับกัน', 'แก้หน้าตลาดที่แท็บถูกบีบจนเล็กบนมือถือ', 'คอม: น้องไม่ไปจอดทับแผงขวา'], pub: ['จัดตำแหน่งของลอยไม่ให้ทับกันตามอุปกรณ์'], items: ['ปรับตำแหน่งน้อง ปุ่มลอย และหน้าต่างให้ไม่ทับกันตามอุปกรณ์ที่ใช้'] },\n"+a)
open(p,'w',encoding='utf-8').write(s)
