p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("el.style.height = 'auto'; el.style.height = Math.min(el.scrollHeight, 160) + 'px'; }","el.style.height = 'auto'; if (el.scrollHeight > 20 && el.offsetParent !== null) el.style.height = Math.min(el.scrollHeight, 160) + 'px'; else el.style.height = ''; }")
rep("#pmLikes","#pmLikes",) if False else None
rep("/* RW Luxe: ดีไซน์เดียวกัน","#pmLikes,#pmBio{min-height:84px}\\n/* RW Luxe: ดีไซน์เดียวกัน") if False else None
rep("const APP_VERSION = '2.222.0';","const APP_VERSION = '2.222.1';")
rep("      { v: '2.222.0',","      { v: '2.222.1', date: '2026-12-20', how: ['แก้ช่อง สิ่งที่ชอบ ในหน้า ข้อมูลของพี่ ที่ถูกบีบเหลือบรรทัดเดียวจนอ่านไม่ได้: ตัวกู้ข้อความค้างตั้งความสูงเป็น 0 ตอนหน้าต่างยังซ่อนอยู่ ตอนนี้ข้ามและตั้งความสูงขั้นต่ำให้'], pub: ['แก้ช่องสิ่งที่ชอบเล็กผิดปกติ'], items: ['rwDrafts restore height'] },\n      { v: '2.222.0',")
# ความสูงขั้นต่ำกันซ้ำ
rep('<textarea id="pmLikes" rows="3"','<textarea id="pmLikes" rows="3" style="min-height:84px"')
open(p,'w',encoding='utf-8').write(s)
