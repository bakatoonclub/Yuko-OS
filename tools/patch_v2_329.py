p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.328.0';","const APP_VERSION = '2.329.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.329.0', date: '2026-12-21', pub: ['🐾 ย้ายหน้าต่างสัตว์เลี้ยงได้อิสระ: ลากที่แถบชื่อน้อง (ด้านบนของหน้าต่าง) ไปวางตรงไหนก็ได้ ระบบจำตำแหน่งไว้ ดับเบิลคลิก/แตะสองทีที่แถบชื่อ = กลับตำแหน่งเดิม (หน้าต่างแชทเต็มจอไม่ย้าย)'], dev: ['pnlApplyDrag(p): pointer drag บน p.firstElementChild (ไม่แตะ button/input/[data-pa]) → left/top + เก็บ rw_petpnl_xy (clamp ในจอ); panel() เรียกทุกครั้งที่วาดใหม่เพื่อคงตำแหน่ง; dblclick = ล้างค่า; CSS cursor:grab/touch-action:none ใน #rwCalm'], items: [] },
""")
rep("        const ph = p.offsetHeight; let y = r.top - ph - 12; if (y < 10) y = Math.min(window.innerHeight - ph - 10, r.bottom + 12); p.style.top = Math.max(10, y) + 'px';\n","""        const ph = p.offsetHeight; let y = r.top - ph - 12; if (y < 10) y = Math.min(window.innerHeight - ph - 10, r.bottom + 12); p.style.top = Math.max(10, y) + 'px';
        try { pnlApplyDrag(p); } catch (e) {}
""")
rep("      function closePanel() {","""      let pnlXY = null; try { pnlXY = JSON.parse(localStorage.getItem('rw_petpnl_xy') || 'null'); } catch (e) {}
      function pnlApplyDrag(p) {
        if (!p.__dg) {
          p.__dg = 1;
          p.addEventListener('pointerdown', function (e) {
            if (p.classList.contains('cf')) return; const h = p.firstElementChild; if (!h || !h.contains(e.target) || (e.target.closest && e.target.closest('button,input,a,[data-pa]'))) return;
            const r = p.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top; try { p.setPointerCapture(e.pointerId); } catch (x) {}
            const mv = function (ev) { const nx = Math.max(4, Math.min(innerWidth - r.width - 4, ev.clientX - dx)), ny = Math.max(4, Math.min(innerHeight - 60, ev.clientY - dy)); p.style.left = nx + 'px'; p.style.top = ny + 'px'; pnlXY = { x: nx, y: ny }; };
            const up = function () { p.removeEventListener('pointermove', mv); p.removeEventListener('pointerup', up); p.removeEventListener('pointercancel', up); try { if (pnlXY) localStorage.setItem('rw_petpnl_xy', JSON.stringify(pnlXY)); } catch (x) {} };
            p.addEventListener('pointermove', mv); p.addEventListener('pointerup', up); p.addEventListener('pointercancel', up); e.preventDefault();
          });
          p.addEventListener('dblclick', function (e) { const h = p.firstElementChild; if (h && h.contains(e.target) && !(e.target.closest && e.target.closest('button,input,a,[data-pa]'))) { pnlXY = null; try { localStorage.removeItem('rw_petpnl_xy'); } catch (x) {} panel(); } });
        }
        if (pnlXY && !p.classList.contains('cf')) { const w = p.offsetWidth || 340; p.style.left = Math.max(4, Math.min(innerWidth - w - 4, pnlXY.x)) + 'px'; p.style.top = Math.max(4, Math.min(innerHeight - 60, pnlXY.y)) + 'px'; }
      }
      function closePanel() {""")
rep("#rwPetPnl:not(.cl){animation:rwpIn","#rwPetPnl:not(.cf)>div:first-child{cursor:grab;touch-action:none}\n#rwPetPnl:not(.cl){animation:rwpIn")
open(p,'w',encoding='utf8').write(s)
