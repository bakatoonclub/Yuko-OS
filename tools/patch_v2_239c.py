p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
mod = r"""    // ===== v2.239.2 แบนเนอร์ "ยังไม่เชื่อมต่อ Cloud" (เครื่องที่ไม่ได้ล็อกอิน Cloud จะไม่เห็นโพสต์ของคนอื่น) =====
    (function () {
      function bar() {
        let b = document.getElementById('rwCloudWarn');
        const C = window.YukoCloud; const need = C && !C.user;
        if (!need) { if (b) b.remove(); return; }
        if (b) return;
        const host = document.getElementById('feedFilterBar'); if (!host || !host.parentNode) return;
        b = document.createElement('div'); b.id = 'rwCloudWarn';
        b.style.cssText = 'border-radius:16px;padding:12px 14px;background:linear-gradient(135deg,rgba(245,158,11,.2),rgba(30,41,59,.7));border:1px solid rgba(251,191,36,.45);color:#fde68a;font-size:12.5px;line-height:1.5;display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:8px';
        b.innerHTML = '<span style="flex:1;min-width:200px">☁️ <b>เครื่องนี้ยังไม่ได้เชื่อมต่อ Cloud</b> จึงยังไม่เห็นโพสต์/คลิปของเพื่อนคนอื่น เหมือนที่เห็นบนมือถือ — เข้าสู่ระบบด้วยบัญชีเดียวกับมือถือเพื่อดูฟีดเต็ม</span><button type="button" id="rwCwBtn" style="padding:8px 14px;border-radius:999px;background:#fbbf24;color:#1e293b;font-weight:800;font-size:12px">เชื่อมต่อ Cloud (Google)</button><button type="button" id="rwCwAlt" style="padding:8px 12px;border-radius:999px;background:rgba(255,255,255,.1);color:#fff;font-size:12px">วิธีอื่น</button>';
        host.parentNode.insertBefore(b, host);
        b.querySelector('#rwCwBtn').onclick = async function () { try { const u = await C.signInWithGooglePopup(); if (!u) { if (typeof openAuthModal === 'function') openAuthModal(); } } catch (e) { if (typeof openAuthModal === 'function') openAuthModal(); } };
        b.querySelector('#rwCwAlt').onclick = function () { if (typeof openAuthModal === 'function') openAuthModal(); };
      }
      window.addEventListener('yukocloud:auth', function () { setTimeout(bar, 300); });
      window.addEventListener('yukocloud:status', function () { setTimeout(bar, 500); });
      setInterval(function () { try { const C = window.YukoCloud; if (C && C.ready) bar(); } catch (e) {} }, 4000);
    })();
"""
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", mod+"    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
rep("const APP_VERSION = '2.239.1';","const APP_VERSION = '2.239.2';")
rep("      { v: '2.239.1',","      { v: '2.239.2', date: '2026-12-20', how: ['เครื่องที่ยังไม่เชื่อมต่อ Cloud จะมีแถบบอกชัดเจนพร้อมปุ่มเข้าสู่ระบบ เพื่อให้เห็นโพสต์เพื่อนเหมือนมือถือ'], pub: ['แถบชวนเชื่อมต่อ Cloud เมื่อยังไม่ได้ล็อกอิน'], items: ['มีแถบชวนเชื่อมต่อ Cloud เพื่อให้เห็นโพสต์เพื่อนบนคอม'] },\n      { v: '2.239.1',")
open(p,'w',encoding='utf-8').write(s)
