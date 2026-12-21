import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.380.0';","const APP_VERSION = '2.381.0';")
rep("{ v: '2.380.0'", "{ v: '2.381.0', date: '2026-12-21', pub: ['🪟 เมนูลอย (เดสก์ท็อป): ปุ่ม “🪟 เมนูลอย” ในแถบซ้าย (หรือกดปุ่ม M) เปิดหน้าต่างลอยที่ลากย้าย ปรับขนาด ย่อ และเลื่อนได้อิสระ จำตำแหน่งไว้ให้ • แท็บ 🏠 Home เป็นค่าเริ่มต้น มีนาฬิกาเดินสด วันที่ คำทักทายตามเวลา วิดเจ็ต (ภารกิจรอรับ/ข้อความใหม่/น้อง/เพื่อนออนไลน์) และทางลัด 12 ปุ่ม • แท็บ ☰ เมนูทั้งหมด ค้นหาได้'], dev: ['tools/menuwin_v1.js: window.rwMenuWin {open,close}; localStorage rw_mw_v1 {x,y,w,h}; ปุ่มเมนูทั้งหมดโคลนจาก #menuCardGrid แล้วสั่ง .click() ต้นฉบับ; resize ด้วย CSS resize:both + ResizeObserver; มือถือ/จอสัมผัส → ตกกลับไปแท็บเมนูเดิม'], items: [] },\n      { v: '2.380.0'")
a=s.index("/* v2.379 วินิจฉัยบั๊ก"); b=s.index("</script>",a)+len("</script>")
s=s[:b]+"\n<script>\n"+open('tools/menuwin_v1.js',encoding='utf-8').read()+"</script>"+s[b:]
open(path,'w',encoding='utf-8').write(s)
