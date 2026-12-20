p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
# css
rep("        + '@media (prefers-reduced-motion:reduce){#rwPet .bd,#rwPet .au,#rwPet .rg,#rwPet .pp{animation:none!important}}';",
"""        + '#rwPet{transition:left 1.5s cubic-bezier(.45,.05,.25,1),top 1.5s cubic-bezier(.45,.05,.25,1),scale .7s,rotate .7s;transform-origin:50% 100%}#rwPet.drag{transition:none}'
        + '#rwPet.dock{scale:.6}#rwPet.peek{opacity:.92}'
        + '#rwPet.walk .bd{animation:rwpHop .34s ease-in-out infinite}#rwPet.fl svg{transform:scaleX(-1)}'
        + '@keyframes rwpHop{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-9px) rotate(4deg)}}'
        + '@media (prefers-reduced-motion:reduce){#rwPet{transition:none}#rwPet .bd,#rwPet .au,#rwPet .rg,#rwPet .pp{animation:none!important}}';""")
# pos
a=s.index("      function pos() {\n        const w = window.innerWidth, h = window.innerHeight; let x = S.x, y = S.y;")
b=s.index("      function bubble(txt, ms) {")
newpos = """      let mode = 'home', walkT = 0;
      function homeXY() { const w = window.innerWidth, h = window.innerHeight; let x = S.x, y = S.y; const desk = w >= 1024; if (x == null || y == null) { x = w - 92 - (desk ? 28 : 12); y = h - 104 - (desk ? 28 : 96); } return [Math.max(4, Math.min(w - 96, x)), Math.max(4, Math.min(h - 108, y))]; }
      function dockXY() {
        const c = document.getElementById('rwDClock'); if (!c || !document.body.classList.contains('rw-deskon')) return null; const r = c.getBoundingClientRect(); if (!r.width) return null;
        const card = c.closest('.rwdc'); const cr = card ? card.getBoundingClientRect() : r; const vw = 92 * 0.6;
        return [cr.right - vw - 6 - (92 - vw) / 2, r.bottom + 4 - 104];
      }
      function peekXY() { const w = window.innerWidth, hm = homeXY(); const left = hm[0] + 46 < w / 2; return [left ? -54 : w - 38, hm[1], left]; }
      function pos() {
        let t = homeXY(), fl = false;
        if (mode === 'dock') { const d = dockXY(); if (d) t = d; else mode = 'peek'; }
        if (mode === 'peek') { const k = peekXY(); t = [k[0], k[1]]; el.style.rotate = (k[2] ? 14 : -14) + 'deg'; } else el.style.rotate = '0deg';
        const ox = parseFloat(el.style.left); if (!isNaN(ox)) fl = t[0] < ox - 4;
        if (!isNaN(ox) && Math.abs(t[0] - ox) > 20 && !el.classList.contains('drag')) { el.classList.add('walk'); el.classList.toggle('fl', fl); clearTimeout(walkT); walkT = setTimeout(function () { el.classList.remove('walk'); el.classList.remove('fl'); }, 1550); }
        el.classList.toggle('dock', mode === 'dock'); el.classList.toggle('peek', mode === 'peek');
        el.style.left = t[0] + 'px'; el.style.top = t[1] + 'px';
      }
      function setMode(m) { if (m === mode || !el) return; mode = m; pos(); }
      function idleTick() {
        try {
          if (!S || !el || !el.classList.contains('on')) return;
          const desk = window.innerWidth >= 1024 && window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;
          const needs = S.sick || S.food < 30 || (document.getElementById('rwPetPnl') != null);
          const idle = Date.now() - S.lastAct > (desk ? 60000 : 90000);
          if (!idle || needs || document.visibilityState !== 'visible') { if (mode !== 'home') setMode('home'); return; }
          if (desk && dockXY()) { if (mode !== 'dock') setMode('dock'); } else if (mode !== 'peek') setMode('peek');
        } catch (e) {}
      }
"""
s=s[:a]+newpos+s[b:]
rep("      function act() { S.lastAct = Date.now(); }","      function act() { S.lastAct = Date.now(); if (mode !== 'home') setMode('home'); }")
rep("function openPanel() { act(); if (tab === 'inbox')","function openPanel() { const wasAway = mode !== 'home'; act(); if (wasAway) { setTimeout(openPanel, 1600); return; } if (tab === 'inbox')")
rep("if (!drag && Math.abs(dx) + Math.abs(dy) > 9) { drag = true; clearTimeout(lp); }","if (!drag && Math.abs(dx) + Math.abs(dy) > 9) { drag = true; clearTimeout(lp); el.classList.add('drag'); }")
rep("if (drag) { save(); closePanel(); return; }","el.classList.remove('drag'); if (drag) { save(); closePanel(); return; }")
rep("el.addEventListener('mouseenter', function (e) {","el.addEventListener('mouseenter', function (e) { if (mode !== 'home') { act(); return; }")
rep("setTimeout(tick, 2500); timer = setInterval(tick, 30000);","setTimeout(tick, 2500); timer = setInterval(tick, 30000); setInterval(idleTick, 5000);")
# clock slightly smaller so pet fits
rep("font-size:30px;font-weight:800;color:#fff;line-height:1;font-variant-numeric:tabular-nums","font-size:26px;font-weight:800;color:#fff;line-height:1;font-variant-numeric:tabular-nums")
rep("""<span style="font-size:16px;color:#7dd3fc">.'""","""<span style="font-size:14px;color:#7dd3fc">.'""")
rep("const APP_VERSION = '2.245.0';","const APP_VERSION = '2.246.0';")
rep("      { v: '2.245.0',","      { v: '2.246.0', date: '2026-12-20', how: ['น้องสัตว์เลี้ยงเวลาไม่มีใครเล่นด้วย: มือถือจะค่อยๆ เดินไปแอบที่ขอบจอ โผล่ครึ่งตัว แตะแล้วเด้งกลับมา', 'คอมจะเดินไปนั่งข้างตัวเลขนาฬิกาในแผงซ้าย ชี้เมาส์หรือคลิกแล้วกลับมาตำแหน่งปกติ', 'ถ้าน้องหิว/ป่วย จะไม่หลบ เพื่อให้เห็นว่าต้องดูแล'], pub: ['น้องสัตว์เลี้ยงมีตำแหน่งพักตอนไม่มีใครเล่น'], items: ['น้องสัตว์เลี้ยงแอบข้างจอบนมือถือ และไปนั่งข้างนาฬิกาบนคอมตอนไม่มีใครเล่นด้วย'] },\n      { v: '2.245.0',")
open(p,'w',encoding='utf-8').write(s)
