p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.287.0';","const APP_VERSION = '2.288.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.288.0', date: '2026-12-21', how: ['น้องสัตว์เลี้ยงปรับตามเครื่อง: เครื่องสเปกต่ำ/โหมดลื่น ปิดอนุภาคและวงแสงที่หนัก ลดความถี่แอนิเมชัน • ซ่อนแท็บ/พับจอ หยุดแอนิเมชันน้องและหน้าต่างเวทมนตร์ทั้งหมดเพื่อประหยัดแบต'], pub: ['น้องลื่นขึ้นบนเครื่องสเปกต่ำ และประหยัดแบตตอนซ่อนแอป'], items: ['ปรับประสิทธิภาพน้องตามระดับเครื่อง'] },\n")
rep("        if (built) return; built = true;\n        ensureCss();","""        if (built) return; built = true;
        ensureCss();
        /* v2.288 จูนตามเครื่อง: low/lite = ปิดอนุภาค/วงแสง • ซ่อนแท็บ = หยุดแอนิเมชัน */
        if (!document.getElementById('rwPetPerf')) { const pc = document.createElement('style'); pc.id = 'rwPetPerf'; pc.textContent = 'html.rw-petlow #rwPet .pp,html.rw-petlow #rwPet .rg,html.rw-petlow #rwPet .rwaura,html.rw-petlow #rwPet .rwapt,html.rw-petlow .rwpv .rg{display:none!important}html.rw-petlow #rwPet .bd{animation-duration:7s}html.rw-petlow #rwPetPnl,html.rw-petlow .rwMg .au{animation:none}html.rw-petlow .rwMg .au{filter:blur(10px);opacity:.55}html.rw-hid #rwPet,html.rw-hid #rwPet *,html.rw-hid .rwMg *,html.rw-hid #rwPetPnl,html.rw-hid #rwQOrb,html.rw-hid #rwQOrb *{animation-play-state:paused!important}'; document.head.appendChild(pc); }
        const perfPet = function () { try { const low = !!(window.rwDev && window.rwDev.tier === 'low') || document.documentElement.classList.contains('rw-lite'); document.documentElement.classList.toggle('rw-petlow', low); } catch (e) {} };
        perfPet(); setInterval(perfPet, 30000);
        document.addEventListener('visibilitychange', function () { document.documentElement.classList.toggle('rw-hid', document.visibilityState === 'hidden'); });""")
open(p,'w',encoding='utf-8').write(s)
