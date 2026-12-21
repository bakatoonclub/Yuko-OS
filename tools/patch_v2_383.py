import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.382.0';","const APP_VERSION = '2.383.0';")
rep("{ v: '2.382.0'", "{ v: '2.383.0', date: '2026-12-21', pub: ['🖼️ รูปในโพสต์จัดเลย์เอาต์ตามสัดส่วน: ภาพกว้าง (16:9 ขึ้นไป) ขึ้นเต็มความกว้างตามสัดส่วนจริง • ภาพแนวตั้งแสดงเป็น 2 การ์ดคู่กัน (รูป + การ์ดผู้โพสต์ที่มีชื่อ เวลา ข้อความ และจำนวนรีแอคชัน/คอมเมนต์) ไม่ยืดยาวเต็มจออีกแล้ว', '🧩 การ์ดแทรกระหว่างโพสต์ในฟีด (ทุก ~6 โพสต์): 🎯 เควสต์วันนี้ • 📰 มีอะไรใหม่ในแอป • 🐾 น้องของคุณวันนี้ • 🔮 กำลังสร้าง/เร็วๆ นี้ • 🌀 ประตูข้ามมิติ — กด ✕ ซ่อนทั้งวัน หรือปิดถาวรได้ที่ 🎛️ ลูกเล่น & ธีม'], dev: ['tools/feedfx_v1.js: MutationObserver บน #feedPostsList (childList) → classify รูป .y-media1 img (rwWide ≥1.6 / rwPortrait <0.8 + .rwSide จาก state.feedPosts) และ cards() แทรก .rwFc หลังโพสต์ที่ 3,9,15… (idempotent ไม่ลูป); ไม่แตะ template ของ _renderFeedPostsImpl', 'สวิตช์ rw_fx_fcards (แถวใหม่ใน ROWS ของแผง rwFx, อยู่ใน FXALL ปิด/เปิดทั้งหมด); ซ่อนทั้งวัน rw_fcards_off=toDateString', 'การ์ด ⚔️ผลท้าตี / 🏠ตีบ้านใคร ยังไม่ทำ: ต้องมีคอลเลกชันสาธารณะ arenaFeed + กฎใหม่ (ดู docs/PLAN_FEED_CARDS.md)'], items: [] },\n      { v: '2.382.0'")
rep("        ['xmas', '🎄 ธีมคริสต์มาส'","        ['fcards', '🧩 การ์ดแทรกในฟีด', 'อัปเดต/เกมที่กำลังมา/น้อง/เควสต์ แทรกระหว่างโพสต์', true],\n        ['xmas', '🎄 ธีมคริสต์มาส'")
a=s.index("/* v2.377 โลโก้ผีน้อยเดสก์ท็อป"); b=s.index("</script>",a); s=s[:a]+open('tools/deskui_v1.js',encoding='utf-8').read()+s[b:]
a=s.index("/* v2.382 เดสก์ท็อป: (1) แถบซ้าย"); b=s.index("</script>",a)+len("</script>")
s=s[:b]+"\n<script>\n"+open('tools/feedfx_v1.js',encoding='utf-8').read()+"</script>"+s[b:]
open(path,'w',encoding='utf-8').write(s)
