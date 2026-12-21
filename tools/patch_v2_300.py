p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("const APP_VERSION = '2.299.0';","const APP_VERSION = '2.300.0';")
a="      { v: '2.299.0', date: '2026-12-21', how:"
rep(a,"      { v: '2.300.0', date: '2026-12-21', how: ['แก้น้องเลี้ยงหายเหลือแต่ฐาน/โปรไฟล์น้องว่างเปล่า: ตัวน้อง (SVG) ถูกตัดขาดจากกันเพราะบรรทัดโค้ดสลับที่ — คืนรูปร่างน้องแล้ว'], items: ['ย้าย const svgU ไปหลังนิยาม SVG0 ทั้งก้อน', 'smoke test: เช็กว่า #rwPet svg มี path'] },\n"+a)
open(p,'w',encoding='utf8').write(s)
