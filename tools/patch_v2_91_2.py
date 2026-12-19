"""v2.91.2 — ดูรูปซูมได้ (หุบ/ขยาย/ดับเบิลแตะ/ลาก) แตะพื้นที่ว่างเพื่อปิด + ปุ่มปิดเด่นชัด — python3 tools/patch_v2_91_2.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.91.1';", "const APP_VERSION = '2.91.2';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.91.2', date: '2026-12-20', items: ['ดูรูปแบบเต็มจอ: หุบ/ขยายด้วยสองนิ้วได้ ดับเบิลแตะเพื่อซูม ลากเลื่อนรูปที่ซูมได้ แตะพื้นที่ว่างเพื่อปิดรูป และปุ่มปิด ✕ ใหญ่ขึ้นอยู่ในตำแหน่งที่เห็นชัด'] },\n")
rep("""  <div id="photoLightboxModal" class="hidden fixed inset-0 z-[90] bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-3">
    <button type="button" id="btnCloseLightbox" class="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-900/90 border border-slate-700 text-white text-lg font-bold flex items-center justify-center hover:bg-rose-500 transition">✕</button>
    <img id="lightboxImg" src="" alt="preview" class="max-w-full max-h-[88vh] rounded-2xl object-contain shadow-2xl border border-slate-800" />""",
"""  <div id="photoLightboxModal" class="hidden fixed inset-0 z-[9800] bg-black/95 flex items-center justify-center overflow-hidden" style="touch-action:none">
    <button type="button" id="btnCloseLightbox" style="top:max(env(safe-area-inset-top),14px);right:14px" class="absolute z-10 w-12 h-12 rounded-full bg-black/70 border-2 border-white/80 text-white text-xl font-bold flex items-center justify-center shadow-lg">✕</button>
    <img id="lightboxImg" src="" alt="preview" draggable="false" style="transform-origin:center center;will-change:transform;touch-action:none;user-select:none;-webkit-user-select:none" class="max-w-full max-h-full object-contain" />""")
rep("""      if (img) img.src = src;
      if (modal) modal.classList.remove('hidden');
    }""",
"""      if (img) img.src = src;
      lbReset();
      if (modal) modal.classList.remove('hidden');
    }
    // v2.91.2 ซูม/ลาก/แตะพื้นที่ว่างเพื่อปิด
    const lb = { sc: 1, x: 0, y: 0, pts: new Map(), d0: 0, sc0: 1, moved: false, last: 0 };
    function lbApply() { const i = document.getElementById('lightboxImg'); if (i) i.style.transform = `translate(${lb.x}px,${lb.y}px) scale(${lb.sc})`; }
    function lbReset() { lb.sc = 1; lb.x = 0; lb.y = 0; lb.pts.clear(); lbApply(); }
    function lbClose() { document.getElementById('photoLightboxModal')?.classList.add('hidden'); lbReset(); }
    (function initLightboxGestures() {
      const m = document.getElementById('photoLightboxModal'); const img = document.getElementById('lightboxImg');
      if (!m || !img) return;
      const dist = () => { const a = [...lb.pts.values()]; return a.length > 1 ? Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) : 0; };
      m.addEventListener('pointerdown', e => { if (e.target.id === 'btnCloseLightbox') return; lb.pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); lb.moved = false; if (lb.pts.size === 2) { lb.d0 = dist(); lb.sc0 = lb.sc; } });
      m.addEventListener('pointermove', e => {
        const p = lb.pts.get(e.pointerId); if (!p) return;
        if (lb.pts.size === 2) { lb.pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (lb.d0) { lb.sc = Math.min(6, Math.max(1, lb.sc0 * dist() / lb.d0)); lb.moved = true; if (lb.sc === 1) { lb.x = 0; lb.y = 0; } lbApply(); } return; }
        const dx = e.clientX - p.x, dy = e.clientY - p.y; lb.pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (Math.abs(dx) + Math.abs(dy) > 2) lb.moved = true;
        if (lb.sc > 1) { lb.x += dx; lb.y += dy; lbApply(); }
      });
      const up = e => {
        const had = lb.pts.has(e.pointerId); lb.pts.delete(e.pointerId); if (!had || lb.pts.size) return;
        if (lb.moved) return;
        if (e.target.id === 'btnCloseLightbox') return;
        const now = Date.now();
        if (e.target === img) { // ดับเบิลแตะที่รูป = ซูมเข้า/ออก
          if (now - lb.last < 320) { lb.sc = lb.sc > 1 ? 1 : 2.5; lb.x = 0; lb.y = 0; lbApply(); lb.last = 0; } else lb.last = now;
        } else lbClose(); // แตะพื้นที่ว่าง = ปิด
      };
      m.addEventListener('pointerup', up); m.addEventListener('pointercancel', e => { lb.pts.delete(e.pointerId); });
      m.addEventListener('wheel', e => { e.preventDefault(); lb.sc = Math.min(6, Math.max(1, lb.sc * (e.deltaY < 0 ? 1.15 : 0.87))); if (lb.sc === 1) { lb.x = 0; lb.y = 0; } lbApply(); }, { passive: false });
    })();""")
rep("""    document.getElementById('btnCloseLightbox')?.addEventListener('click', () => {
      document.getElementById('photoLightboxModal')?.classList.add('hidden');""",
"""    document.getElementById('btnCloseLightbox')?.addEventListener('click', () => {
      lbClose();
      document.getElementById('photoLightboxModal')?.classList.add('hidden');""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
