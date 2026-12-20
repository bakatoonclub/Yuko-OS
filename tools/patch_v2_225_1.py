p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep('<div id="storiesNotesCarousel" class="flex items-stretch gap-2.5 overflow-x-auto pb-1 no-scrollbar"></div>','<div id="storiesNotesCarousel" class="flex items-stretch gap-2.5 overflow-x-auto pb-1 no-scrollbar" style="overflow-y:hidden;overscroll-behavior:contain;touch-action:pan-x;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch"></div>')
rep("      box.innerHTML = addCard + cardsHtml;","      { const __h = addCard + cardsHtml; if (box.__rwSig !== __h) { box.__rwSig = __h; box.innerHTML = __h; } else { return; } } /* ไม่วาดซ้ำถ้าข้อมูลเดิม: ลื่นขึ้น ไม่กระพริบ */")
rep("const APP_VERSION = '2.225.0';","const APP_VERSION = '2.225.1';")
rep("      { v: '2.225.0',","      { v: '2.225.1', date: '2026-12-20', how: ['แถบ Story/โน้ต: เลื่อนได้เฉพาะแนวนอน ไม่เด้งขึ้นลงตอนไม่มีข้อมูล (ล็อกแกนตั้ง กันเลื่อนทะลุ)', 'ไม่วาดแถบซ้ำถ้าข้อมูลไม่เปลี่ยน → ลื่นขึ้น ไม่กระพริบตอนรีเฟรชอัตโนมัติ'], pub: ['แก้แถบ Story เลื่อนขึ้นลงไปเปล่าๆ'], items: ['storiesNotesCarousel'] },\n      { v: '2.225.0',")
open(p,'w',encoding='utf-8').write(s)
