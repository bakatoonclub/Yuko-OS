p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("      bar.addEventListener('click', (e) => {\n        const t = e.target.closest && e.target.closest('[data-lbo]');","      /* แก้ปุ่มแชท/โปรไฟล์กดแล้วเงียบ: ตัวจับท่าทางของ lightbox มองว่าแตะบนแถบคือ แตะพื้นที่ว่าง แล้วปิดรูปทันที → กันไม่ให้เหตุการณ์ทะลุขึ้นไป */\n      ['pointerdown', 'pointerup', 'pointermove', 'pointercancel', 'wheel'].forEach(ev => bar.addEventListener(ev, (e) => e.stopPropagation()));\n      bar.addEventListener('click', (e) => {\n        const t = e.target.closest && e.target.closest('[data-lbo]');")
rep("const APP_VERSION = '2.229.0';","const APP_VERSION = '2.229.1';")
rep("      { v: '2.229.0',","      { v: '2.229.1', date: '2026-12-20', how: ['แก้ปุ่ม แชท / โปรไฟล์ / เพิ่มเพื่อน ใต้รูปเต็มจอที่กดแล้วไม่มีอะไรเกิดขึ้น: สาเหตุคือการแตะบนแถบถูกนับเป็น แตะพื้นที่ว่าง ทำให้รูปปิดก่อนปุ่มทำงาน ตอนนี้แถบกันเหตุการณ์ไม่ให้ทะลุไปถึงตัวจับท่าทางของรูป'], pub: ['แก้ปุ่มใต้รูปเต็มจอกดไม่ติด'], items: ['lbOwner stopPropagation'] },\n      { v: '2.229.0',")
open(p,'w',encoding='utf-8').write(s)
