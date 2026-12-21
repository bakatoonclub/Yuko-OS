import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.368.0';","const APP_VERSION = '2.369.0';")
rep("{ v: '2.368.0'", "{ v: '2.369.0', date: '2026-12-21', pub: ['🌐 แชตโลก “สายลมสื่อสาร” (เบต้า): มีไอคอน 💬 ลอยบนจอ (ลากย้ายได้) เมื่อมีคนพิมพ์ ไอคอนจะเรืองแสง สั่น และมีออร่าเป็นคลื่น (เงียบ ไม่มีเสียง) กดเปิดเป็นหน้าต่างแชตลอยพร้อมเสียงเข้า/ออก เห็นชื่อผู้พิมพ์และที่มา (📱 แอป) — ขั้นต่อไปจะเชื่อม Discord ให้คุยข้ามกันได้ (ต้องวางกฎ Firestore ใหม่)'], dev: ['tools/worldchat_v1.js → <script> ท้ายไฟล์: window.rwWorldChat {open,close}; คอลเลกชัน worldChat/{id} {src app|dc, from, fn, text≤300, ts}; listener orderBy ts desc limit 40; อ่าน/ส่งต้องล็อกอิน', 'rules: worldChat read signedIn / create เฉพาะ src=app from=uid / ลบเฉพาะของตัวเองหรือผู้ดูแล; src=dc เขียนได้เฉพาะสะพาน (C3) — เพิ่มเคสใน rules_test_loyalty.js', 'ยังไม่มี rate limit ฝั่งกฎ (จำกัด 2 วิ/ข้อความฝั่งไคลเอนต์) — ต้องเพิ่มที่ Worker เมื่อต่อ Discord'], items: [] },\n      { v: '2.368.0'")
rep("window.rwArenaTrain = menu; window.rwArenaStart = start;\n})();\n</script>\n","window.rwArenaTrain = menu; window.rwArenaStart = start;\n})();\n</script>\n<script>\n"+open('tools/worldchat_v1.js',encoding='utf-8').read()+"</script>\n")
open(path,'w',encoding='utf-8').write(s)
