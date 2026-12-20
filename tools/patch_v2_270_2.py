p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("    #fbLeftDrawerPanel > div:nth-child(n+2) { overscroll-behavior: contain; }",
    "    #fbLeftDrawerPanel.ld-drag, #fbLeftDrawerPanel.ld-drag.-translate-x-full { transition: none !important; }\n    #fbLeftDrawerPanel > div:nth-child(n+2) { overscroll-behavior: contain; }")
rep("        panel.style.transition = 'none'; wrap.style.transition = 'none';\n      }\n      const w = _ld.w;",
    "        panel.style.transition = 'none'; wrap.style.transition = 'none'; panel.classList.add('ld-drag');\n      }\n      const w = _ld.w;")
rep("      wrap.style.transition = ''; panel.style.transition = '';\n      const wantOpen",
    "      wrap.style.transition = ''; panel.style.transition = ''; panel.classList.remove('ld-drag');\n      const wantOpen")
rep("        if (!ok) return; ok = false; const t = e.changedTouches[0];",
    "        if (!ok) return; ok = false; if (typeof _ld !== 'undefined' && _ld.lock) return; const t = e.changedTouches[0];")
rep("const APP_VERSION = '2.270.0';","const APP_VERSION = '2.270.1';")
rep("      { v: '2.270.0', date: '2026-12-20',","      { v: '2.270.1', date: '2026-12-20', how: ['แก้เมนูแถบซ้ายที่ปัดแล้วโผล่แป๊บเดียวหายไป: ตอนนี้เมนูลากตามนิ้วทันที และไม่ถูกคำสั่งปัดย้อนกลับปิดซ้ำอีก'], pub: ['เมนูข้างปัดแล้วลื่นและไม่หายเอง'], items: ['แก้เมนูซ้ายที่ปัดแล้วโผล่แล้วหายไป ตอนนี้ลากตามนิ้วและค้างอยู่แล้ว'] },\n      { v: '2.270.0', date: '2026-12-20',")
open(p,'w',encoding='utf-8').write(s)
