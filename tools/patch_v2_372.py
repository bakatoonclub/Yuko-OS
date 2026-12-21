import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.371.0';","const APP_VERSION = '2.372.0';")
rep("{ v: '2.371.0'", "{ v: '2.372.0', date: '2026-12-21', pub: ['💬 แชตโลกเชื่อม Discord (เตรียมพร้อม): ข้อความที่พิมพ์ในแชตโลกจะส่งไปห้อง Discord พร้อมชื่อ “ชื่อ • 📱แอป” และข้อความที่คนพิมพ์ใน Discord จะมาโผล่ในแชตโลกพร้อมป้าย 💬 Discord (อัปเดตทุก ~6–18 วิ) — เริ่มทำงานเมื่อแอดมินตั้งค่าสะพานที่ Cloudflare เสร็จ'], dev: ['worker: op wcsend (Webhook secret DC_WEBHOOK, ล้าง @mention, จำกัด 20/นาที/คน) และ wcpull (บอทอ่านห้อง secret DC_TOKEN + var DC_CHANNEL, แคช 8 วิ, กรองบอท/เว็บฮุก/ข้อความว่าง) — ไม่ตั้งค่า = 501 แล้วไคลเอนต์หยุดเรียกทั้งเซสชัน', 'worldchat_v1.js: bridge()/pull() รวมข้อความ Discord (DCM) กับ Firestore (M) ผ่าน ALL(); ไม่ต้องใช้ Firebase Service Account', 'Worker ต้อง deploy จาก main'], items: [] },\n      { v: '2.371.0'")
a=s.index("/* v2.369 แชตโลก"); b=s.index("</script>",a)
s=s[:a]+open('tools/worldchat_v1.js',encoding='utf-8').read()+s[b:]
open(path,'w',encoding='utf-8').write(s)
