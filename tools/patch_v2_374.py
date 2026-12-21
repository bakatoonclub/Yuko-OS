import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.373.0';","const APP_VERSION = '2.374.0';")
rep("{ v: '2.373.0'", "{ v: '2.374.0', date: '2026-12-21', pub: ['💬 ไอคอนแชตโลกซ่อนเข้าขอบจอได้: ถ้าไม่ได้แตะเกิน 7 วินาที ไอคอนจะเลื่อนเข้าขอบซ้ายหรือขวา เหลือโผล่นิดเดียวแบบจางๆ (ไม่รบกวน) • ลากไปชิดขอบแล้วปล่อยก็ซ่อนทันที • มีคนพิมพ์ใหม่ ไอคอนที่ซ่อนอยู่จะโผล่ออกมามากขึ้นและเรืองแสง/สั่น • แตะหรือเอาเมาส์ชี้เพื่อเรียกกลับออกมา'], dev: ['worldchat_v1.js: docked/side/dockTm, applyDock() ใช้ CSS translate (แยกจาก rotate ของแอนิเมชันสั่น), dockNow()/schedDock(), class .drg ปิด transition ตอนลาก, .sr ย้ายป้ายตัวเลขเมื่อชิดขวา'], items: [] },\n      { v: '2.373.0'")
a=s.index("/* v2.369 แชตโลก"); b=s.index("</script>",a)
s=s[:a]+open('tools/worldchat_v1.js',encoding='utf-8').read()+s[b:]
open(path,'w',encoding='utf-8').write(s)
