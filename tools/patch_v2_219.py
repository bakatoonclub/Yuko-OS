p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
rep('<div id="changelogModal" class="hidden fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">\n    <div class="glass-accent rounded-t-3xl sm:rounded-2xl w-full max-w-lg max-h-[82dvh] flex flex-col p-5 safe-bottom space-y-3 animate-in">',
    '<div id="changelogModal" class="hidden fixed inset-0 z-[9800] bg-slate-950/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">\n    <div id="clPanel" class="glass-accent rounded-t-3xl sm:rounded-2xl w-full max-w-lg max-h-[86dvh] flex flex-col p-5 space-y-3" style="padding-bottom:max(env(safe-area-inset-bottom),16px)">\n      <div id="clGrab" style="width:44px;height:5px;border-radius:99px;background:rgba(255,255,255,.25);margin:-6px auto 2px;touch-action:none"></div>')
rep('        <button id="btnCloseChangelog" class="p-2 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white">\n          <i data-lucide="x" class="w-4 h-4"></i>\n        </button>\n      </div>\n      <div id="changelogList" class="flex-1 min-h-0 overflow-y-auto ios-scroll scrollbar-thin space-y-2.5 pr-1"></div>',
    '        <button type="button" id="btnCloseChangelog" aria-label="ปิด" class="rw-xbtn">✕</button>\n      </div>\n      <div id="changelogList" class="flex-1 min-h-0 overflow-y-auto ios-scroll scrollbar-thin space-y-2.5 pr-1"></div>\n      <button type="button" id="btnCloseChangelog2" class="rw-xbtn2">ปิดหน้าต่าง</button>')
rep("    document.getElementById('btnCloseChangelog').addEventListener('click', () => {\n      document.getElementById('changelogModal').classList.add('hidden');\n    });",
    "    /* v2.219 ปิดหน้าต่างประวัติอัปเดต: ดูโมดูล rwCl ด้านล่าง */")
mod = r"""    // ===== v2.219 หน้าต่างประวัติการอัปเดต: ปุ่มปิดใหญ่มีเอฟเฟกต์ + แอนิเมชันเปิด/ปิด + แตะพื้นหลัง/ปัดลง/ย้อนกลับ/Esc ปิดได้ =====
    (function () {
      const st = document.createElement('style');
      st.textContent = '.rw-xbtn{position:relative;flex:none;width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#fb7185,#f472b6 55%,#a78bfa);color:#fff;font-weight:900;font-size:18px;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px rgba(244,114,182,.45);transition:transform .25s cubic-bezier(.34,1.56,.64,1),box-shadow .2s;touch-action:manipulation}.rw-xbtn:hover{transform:rotate(90deg) scale(1.08)}.rw-xbtn:active{transform:rotate(180deg) scale(.86)}.rw-xbtn::after{content:"";position:absolute;inset:-4px;border-radius:50%;border:2px solid rgba(251,113,133,.6);animation:rwXring 2.2s ease-out infinite;pointer-events:none}@keyframes rwXring{0%{transform:scale(.9);opacity:.9}100%{transform:scale(1.5);opacity:0}}.rw-xbtn2{width:100%;height:46px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);color:#e2e8f0;font-weight:800;font-size:14px;transition:transform .15s,background .2s;touch-action:manipulation}.rw-xbtn2:active{transform:scale(.96);background:rgba(255,255,255,.16)}@keyframes rwClIn{from{transform:translateY(60px) scale(.97);opacity:0}to{transform:none;opacity:1}}@keyframes rwClOut{to{transform:translateY(70px) scale(.96);opacity:0}}@keyframes rwClBgIn{from{opacity:0}to{opacity:1}}@keyframes rwClBgOut{to{opacity:0}}';
      document.head.appendChild(st);
      const m = document.getElementById('changelogModal'), pn = document.getElementById('clPanel'); if (!m || !pn) return;
      let closing = false, pushed = false;
      function close() {
        if (closing || m.classList.contains('hidden')) return; closing = true; try { if (navigator.vibrate) navigator.vibrate(10); } catch (e) {}
        pn.style.animation = 'rwClOut .22s ease-in forwards'; m.style.animation = 'rwClBgOut .22s ease-in forwards';
        setTimeout(() => { m.classList.add('hidden'); pn.style.animation = ''; m.style.animation = ''; pn.style.transform = ''; pn.style.opacity = ''; closing = false; }, 230);
      }
      window.rwCloseChangelog = close;
      new MutationObserver(() => {
        const vis = !m.classList.contains('hidden');
        if (vis && !closing) { pn.style.animation = 'rwClIn .32s cubic-bezier(.2,.9,.25,1.1)'; m.style.animation = 'rwClBgIn .25s ease-out'; if (!pushed) { pushed = true; try { history.pushState({ cl: 1 }, ''); } catch (e) {} } }
        else if (!vis && pushed) { pushed = false; try { if (history.state && history.state.cl) history.back(); } catch (e) {} }
      }).observe(m, { attributes: true, attributeFilter: ['class'] });
      window.addEventListener('popstate', () => { if (pushed && !m.classList.contains('hidden')) { pushed = false; close(); } });
      ['btnCloseChangelog', 'btnCloseChangelog2'].forEach(id => document.getElementById(id)?.addEventListener('click', close));
      m.addEventListener('click', (e) => { if (e.target === m) close(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
      // ปัดลงเพื่อปิด (จับที่แถบด้านบนของหน้าต่าง)
      const g = document.getElementById('clGrab'); let y0 = 0, dy = 0, on = false;
      const hdr = pn.firstElementChild && pn.children[1];
      [g, hdr].forEach(h => { if (!h) return;
        h.addEventListener('touchstart', (e) => { on = true; y0 = e.touches[0].clientY; dy = 0; pn.style.transition = 'none'; }, { passive: true });
        h.addEventListener('touchmove', (e) => { if (!on) return; dy = Math.max(0, e.touches[0].clientY - y0); pn.style.transform = 'translateY(' + dy + 'px)'; pn.style.opacity = String(1 - Math.min(dy / 400, .6)); }, { passive: true });
        h.addEventListener('touchend', () => { if (!on) return; on = false; pn.style.transition = 'transform .2s, opacity .2s'; if (dy > 90) close(); else { pn.style.transform = ''; pn.style.opacity = ''; } }, { passive: true });
      });
    })();
"""
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]
rep("const APP_VERSION = '2.218.0';","const APP_VERSION = '2.219.0';")
rep("      { v: '2.218.0',","      { v: '2.219.0', date: '2026-12-20', how: ['หน้าต่างประวัติการอัปเดตปิดได้แน่นอน: ปุ่ม ✕ ใหญ่สีสันมีวงคลื่นและหมุนตอนกด + ปุ่ม ปิดหน้าต่าง ด้านล่าง + แตะพื้นหลัง/ปัดลง/ปุ่มย้อนกลับ/Esc', 'เปิด-ปิดมีแอนิเมชันเลื่อนขึ้น-ลงและจางพื้นหลัง', 'แก้หน้าต่างถูกบังด้วยองค์ประกอบอื่น (เพิ่มชั้นให้อยู่บนสุด)'], pub: ['ปิดหน้าต่างประวัติอัปเดตได้ง่ายและสวยขึ้น'], items: ['#changelogModal z-[9800]', 'rwCloseChangelog'] },\n      { v: '2.218.0',")
open(p,'w',encoding='utf-8').write(s)
