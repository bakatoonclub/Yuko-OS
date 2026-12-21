import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.375.0';","const APP_VERSION = '2.376.0';")
rep("{ v: '2.375.0'", "{ v: '2.376.0', date: '2026-12-21', pub: ['🌀 ไอคอนแชตโลกเป็นประตูมิติ: วงแหวนสีรุ้งหมุน แกนกลางหมุนวน มีออร่าเรืองแสงหายใจ และป้ายอักษร “แชตโลก” ไล่สี • กดแล้วมีเสียง คลื่นกระจาย และประตูหมุนเร็ว • ซ่อนชิดขอบขวาโดยปกติ', '💌 ปุ่มใหม่ “แชตถึงเพื่อน” (พาสเทลน้ำเงิน-ชมพู) อยู่ชิดขอบขวา โผล่ครึ่งเดียว ดึงออกมาได้ ปล่อยแล้วเด้งกลับแบบสปริง ดึงสุดหรือแตะ = เปิดแชตเพื่อน มีตัวเลขข้อความใหม่และเรืองแสงเมื่อมีคนทัก ลากขึ้น-ลงเพื่อย้ายตำแหน่งได้'], dev: ['worldchat_v1.js: ไอคอนใหม่ .rg/.ct/.ic/em + zap() (sfx tap + burst), ขนาด 58px, ค่าเริ่มต้นชิดขวา', 'tools/friendbtn_v1.js: window.rwFriendBtn, สปริง k=240 c=15 (rAF, dt cap), rubber-band, drag แนวตั้งเก็บ rw_fc_y, อ่าน state.dmUnread, เปิดด้วย switchTab(friends-chat)'], items: [] },\n      { v: '2.375.0'")
a=s.index("/* v2.369 แชตโลก"); b=s.index("</script>",a)
s=s[:a]+open('tools/worldchat_v1.js',encoding='utf-8').read()+s[b:]
rep("window.rwMapMaker = { open: listView, close: close };\n})();\n</script>\n","window.rwMapMaker = { open: listView, close: close };\n})();\n</script>\n<script>\n"+open('tools/friendbtn_v1.js',encoding='utf-8').read()+"</script>\n")
open(path,'w',encoding='utf-8').write(s)
