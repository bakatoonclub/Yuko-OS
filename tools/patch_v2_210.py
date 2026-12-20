p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
rep('<div id="photoLightboxModal" class="hidden fixed inset-0 z-[9800] bg-black/95 flex items-center justify-center overflow-hidden" style="touch-action:none">',
    '<div id="photoLightboxModal" class="hidden fixed inset-0 z-[9800] flex items-center justify-center overflow-hidden" style="touch-action:none;background:#07080c">\n    <img id="lbAmbImg" src="" alt="" aria-hidden="true" draggable="false" style="position:absolute;inset:-12%;width:124%;height:124%;object-fit:cover;filter:blur(46px) saturate(1.5);opacity:.55;pointer-events:none;transition:opacity .25s" />\n    <div aria-hidden="true" style="position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 35%,rgba(0,0,0,.55) 100%)"></div>')
rep('style="transform-origin:center center;will-change:transform;touch-action:none;user-select:none;-webkit-user-select:none" class="max-w-full max-h-full object-contain" />',
    'style="position:relative;z-index:1;max-width:94vw;max-height:88vh;max-height:88dvh;border-radius:22px;box-shadow:0 18px 60px rgba(0,0,0,.55),0 0 0 1px rgba(255,255,255,.08);transform-origin:center center;will-change:transform;touch-action:none;user-select:none;-webkit-user-select:none" class="object-contain" />')
# ambient + open animation
rep("      if (img) img.src = src;\n      lbReset(); lbCounter();\n      if (modal) modal.classList.remove('hidden');",
    "      if (img) img.src = src;\n      try { const am = document.getElementById('lbAmbImg'); if (am) am.src = src; } catch (e) {}\n      lbReset(); lbCounter();\n      if (modal) { modal.style.opacity = ''; modal.classList.remove('hidden'); try { if (img && img.animate) img.animate([{ opacity: 0, transform: 'scale(.93)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 230, easing: 'cubic-bezier(.2,.8,.2,1)' }); } catch (e) {} }")
rep("const img = document.getElementById('lightboxImg'); if (img) img.src = lb.list[lb.i];\n      lbReset(); lbCounter();",
    "const img = document.getElementById('lightboxImg'); if (img) img.src = lb.list[lb.i];\n      try { const am = document.getElementById('lbAmbImg'); if (am) am.src = lb.list[lb.i]; } catch (e) {}\n      lbReset(); lbCounter();")
rep("    function lbReset() { lb.sc = 1; lb.x = 0; lb.y = 0; lb.pts.clear(); lbApply(); }",
    "    function lbReset() { lb.sc = 1; lb.x = 0; lb.y = 0; lb.pts.clear(); lb.vd = false; const i = document.getElementById('lightboxImg'); if (i) i.style.transition = ''; const m = document.getElementById('photoLightboxModal'); if (m) { m.style.opacity = ''; } lbApply(); }")
# swipe to dismiss: move
rep("        if (Math.abs(dx) + Math.abs(dy) > 2) lb.moved = true;\n        if (lb.sc > 1) { lb.x += dx; lb.y += dy; lbApply(); }",
    """        if (Math.abs(dx) + Math.abs(dy) > 2) lb.moved = true;
        if (lb.sc > 1) { lb.x += dx; lb.y += dy; lbApply(); return; }
        { const tx = e.clientX - lb.sx, ty = e.clientY - lb.sy;
          if (lb.vd || (Math.abs(ty) > 10 && Math.abs(ty) > Math.abs(tx) * 1.2)) { lb.vd = true; const k = Math.min(Math.abs(ty) / 420, 0.6);
            img.style.transition = 'none'; img.style.transform = `translate(0px,${ty}px) scale(${1 - k * 0.2})`; m.style.opacity = String(1 - k); } }""")
rep("        if (lb.moved) { // ปัดซ้าย/ขวา",
    """        if (lb.vd) { // ปัดขึ้น/ลง = ปิด (ถ้าเลื่อนไม่ถึง เด้งกลับ)
          lb.vd = false; const dy0 = e.clientY - lb.sy;
          if (Math.abs(dy0) > 110) { img.style.transition = 'transform .18s ease-in'; img.style.transform = `translate(0px,${dy0 > 0 ? 100 : -100}vh) scale(.8)`; m.style.transition = 'opacity .18s'; m.style.opacity = '0'; setTimeout(() => { m.style.transition = ''; lbClose(); }, 190); }
          else { img.style.transition = 'transform .2s'; m.style.opacity = ''; lbApply(); setTimeout(() => { img.style.transition = ''; }, 220); }
          return;
        }
        if (lb.moved) { // ปัดซ้าย/ขวา""")
rep("const lb = { sc: 1,","const lb = { vd: false, sc: 1,")
rep("const APP_VERSION = '2.209.0';","const APP_VERSION = '2.210.0';")
rep("      { v: '2.209.0',","      { v: '2.210.0', date: '2026-12-20', how: ['ดูรูปเต็มจอ (รวมรูปโปรไฟล์/รูปปก): รูปมุมมนตามสัดส่วนจริง ไม่ล้นจอ มีแสงเรืองสีจากรูปเองเป็นพื้นหลังแทนสีดำ', 'ปัดรูปขึ้นหรือลงเพื่อปิด (ฉากจางตามนิ้ว) หรือแตะที่ว่างก็ปิดได้ ซูม 2 นิ้ว/แตะสองครั้งเหมือนเดิม'], pub: ['ดูรูปใหญ่สวยขึ้น ปัดทิ้งเพื่อปิดได้'], items: ['#lbAmbImg ambient + lb.vd swipe-dismiss'] },\n      { v: '2.209.0',")
open(p,'w',encoding='utf-8').write(s)
