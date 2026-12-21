import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.369.0';","const APP_VERSION = '2.370.0';")
rep("{ v: '2.369.0'", "{ v: '2.370.0', date: '2026-12-21', pub: ['🛠️ สร้างแมพของฉัน (U1 อีเทอเรีย): เมนูใหม่ “สร้างแมพของฉัน” ออกแบบแมพกริด 24×24 เลือกพื้น (หญ้า/ทราย/หิมะ/น้ำ/หิน) และวางของตกแต่ง (ต้นไม้ บ้าน น้ำพุ กองไฟ ฯลฯ) ลากนิ้วระบายได้ ตั้งชื่อ บันทึกได้ 5 แมพ แล้วกด ▶ เล่น เดินในแมพที่สร้างเองกับน้อง (ต้องวางกฎ Firestore ใหม่)'], dev: ['tools/mapmaker_v1.js → window.rwMapMaker {open,close}; aeMaps/{uid_slot} {uid,fn,name,g(576 อักษร 0-4),o(576 อักษร 0,a-j),ts}; slot 0-4 = เพดาน 5 แมพ/คน ผ่าน doc id', 'world_v1.js: open(map) รับแมพ (วาดพื้น/ของ/ชน/สุ่มของเกิดเฉพาะจุดเดินได้); window.rwWorld.T = ตารางพื้น/ของ (แคตตาล็อกของเราเท่านั้น ไม่มี HTML จากผู้ใช้)', 'rules aeMaps: regex ^[0-4]{576}$ / ^[0a-j]{576}$, ลบเฉพาะเจ้าของ/ผู้ดูแล; เคสทดสอบเพิ่มใน rules_test_loyalty.js'], items: [] },\n      { v: '2.369.0'")
a=s.index("/* v2.367 โลกเปิด W1"); b=s.index("</script>",a)
s=s[:a]+open('tools/world_v1.js',encoding='utf-8').read()+s[b:]
rep("window.rwWorldChat = { open: open, close: close };\n})();\n</script>\n","window.rwWorldChat = { open: open, close: close };\n})();\n</script>\n<script>\n"+open('tools/mapmaker_v1.js',encoding='utf-8').read()+"</script>\n")
open(path,'w',encoding='utf-8').write(s)
