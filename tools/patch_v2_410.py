p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
rep("const APP_VERSION = '2.409.0';","const APP_VERSION = '2.410.0';")
rep("const APP_CHANGELOG = [\n","const APP_CHANGELOG = [\n      { v: '2.410.0', date: '2026-12-22', pub: ['🧩 วิดเจ็ตบนคอมห้ามทับกันแล้ว: ลากไปชนวิดเจ็ตอื่นจะ “เด้งใส่กัน” (ตัวที่โดนชนยุบ-เด้ง + เสียงบึ๋ง) และปล่อยแล้ววิดเจ็ตจะไถลไปหาที่ว่างที่ใกล้ที่สุดเอง • ตำแหน่งเก่าที่เคยทับกันจะถูกจัดให้ใหม่อัตโนมัติ', '📱 iPad จัดระเบียบ: ปุ่มลอยขอบขวา (แชตถึงเพื่อน / แชตโลก) ไม่ซ้อนกับปุ่มภารกิจและปุ่มอื่นแล้ว ขยับหลบให้เองแบบนุ่มๆ • ปุ่ม 🎁 ชวนเพื่อนลอยไม่โผล่ครึ่งตัวบนจอกว้างที่มีแถบเมนู (ยังกดชวนเพื่อนได้ที่หัวฟีด) • โลโก้ RealWorld คมชัดขึ้นบน iPhone/iPad'], dev: ['deskwidget: GAP 12px, freeSpot() ค้นวนรอบจุดเดิมหาที่ว่าง (ไม่ทับวิดเจ็ตในคอลัมน์/ลอยอื่น และอยู่ในจอ), settle() ตอนปล่อย + ทุก scan (1.5 วิ), bump() ระหว่างลาก (.bump + --bx + เสียง boing), .slide transition เด้ง', 'edgeTidy(): #rwFcBtn/#rwWcOrb ขยับ top หลบ #rwQOrb/#rwFanD/#rwShFab/#yukoOrb (ข้ามตอนกำลังกด) ทุก 2 วิ; html.rw-ios .rw-logo ไม่ใช้ text-stroke; #rwShFab ซ่อนที่ ≥1024px'], items: [] },\n")
rep("'html.rw-lite #rwShFab{animation:none}html.rw-lite .rwShP{display:none}';","'html.rw-lite #rwShFab{animation:none}html.rw-lite .rwShP{display:none}@media (min-width:1024px){#rwShFab{display:none!important}}html.rw-ios .rw-logo{-webkit-text-stroke:0!important;text-shadow:0 1px 8px rgba(125,170,255,.45)!important}';")
a=s.index("/* v2.401 วิดเจ็ตเดสก์ท็อป"); b=s.index("</script>",a); s=s[:a]+open('tools/deskwidget_v1.js',encoding='utf-8').read()+s[b:]
open(p,'w',encoding='utf-8').write(s)
