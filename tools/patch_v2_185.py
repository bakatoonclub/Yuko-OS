import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.184.0';","const APP_VERSION = '2.185.0';")
rep("      { v: '2.184.0',","      { v: '2.185.0', date: '2026-12-20', how: ['กดปุ่ม ไลฟ์สด ในช่องโพสต์ → ตั้งชื่อ → กด เริ่มไลฟ์สด','คนอื่นเห็นแถบสีแดง 🔴 LIVE บนฟีด แตะเพื่อเข้าดู','ผู้ชมแตะหน้าจอรัวๆ เพื่อส่งหัวใจ กด 🎁 เพื่อส่งสติกเกอร์'], pub: ['ไลฟ์สดผ่านระบบของเราเอง ไม่ต้องใช้เว็บภายนอก หน้าจอเต็มสวยงาม ปุ่มใหญ่กดง่าย เริ่ม/หยุดไลฟ์ได้ทันที','ผู้ชมคอมเมนต์ ส่งรีแอค ส่งสติกเกอร์ และแตะจอรัวๆ ส่งหัวใจ ทุกคนเห็นแอนิเมชันลอยขึ้นพร้อมกัน','มีแถบ 🔴 LIVE บนหน้าฟีดให้เพื่อนกดเข้าดู','จบไลฟ์แล้วเลือกบันทึกคลิปไว้โพสต์ลงฟีดได้'], items: ['C.liveOpenHost/C.liveJoin (WebRTC host→viewer, สัญญาณผ่าน lives/{hid}/sig + ice, สูงสุด 8 คน)','lives/{hid} (status/hb/viewers) + chat (msg/react/sticker/join) + Rules ใหม่','ปุ่มไลฟ์เดิม (VDO.Ninja) ถูกดักไปใช้ระบบใหม่; โค้ดเก่ายังอยู่แต่ไม่ถูกเรียก'] },\n      { v: '2.184.0',")
rep("      C.callBusy = () => Boolean(CALL.id);\n","      C.callBusy = () => Boolean(CALL.id);\n"+open('tools/live_v2_185.js',encoding='utf-8').read())
open(p,'w',encoding='utf-8').write(s)
