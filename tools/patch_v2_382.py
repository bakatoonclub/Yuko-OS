import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.381.0';","const APP_VERSION = '2.382.0';")
rep("{ v: '2.381.0'", "{ v: '2.382.0', date: '2026-12-21', pub: ['🖥️ เดสก์ท็อป: แถบซ้ายซ่อนอัตโนมัติ — ค่าเริ่มต้นซ่อนเองหลัง 5 วินาทีที่ไม่ได้ชี้ ชี้เมาส์ที่ขอบซ้ายสุดเพื่อเรียกออกมา (เลื่อนเด้งนุ่มๆ) เลือกโหมดได้ที่ ⚡ ความลื่น & สเปกเครื่อง: เปิดตลอด / ซ่อนเอง 5 วิ / ซ่อนเสมอ (เมนูทั้งหมดอยู่ในเมนูลอย กด M)', '👻 โลโก้ RealWorld ลอยอยู่มุมจอ (เดสก์ท็อป) ทรงแคปซูลโค้งมน มีออร่าหายใจ แสงวิ่ง ตัวหนังสือไล่สีแวววาว • ลากย้ายได้อิสระ ปล่อยแล้วดูดติดมุมแบบเด้ง • กดแล้วมีคลื่นกระจาย ประกายลอย เสียงฟรุ้งฟริ้ง และรีเฟรชฟีดข่าว • ไม่ได้ใช้นานจะหดเหลือแค่ผีน้อย ชี้เมาส์แล้วขยายกลับ'], dev: ['tools/deskshell_v1.js: html.rw-sb-fix + aside.rwSb(.show) + #rwSbEdge; rw_sb_mode (on|auto|off, default auto); sbKey กัน applySb รัวทุก tick; window.rwSbMode', '#rwLogoFab (class rw-logo → ใช้เอฟเฟกต์บีบ/ไข่อีสเตอร์เดิมด้วย) ตำแหน่ง rw_lfab_v1 {c,ox,oy} ดูดติดมุมด้วย transition cubic-bezier overshoot; window.rwRefreshFeed/rwLogoFab.burst'], items: [] },\n      { v: '2.381.0'")
a=s.index("/* v2.377 โลโก้ผีน้อยเดสก์ท็อป"); b=s.index("</script>",a); s=s[:a]+open('tools/deskui_v1.js',encoding='utf-8').read()+s[b:]
a=s.index("/* v2.381 หน้าต่างเมนูลอย"); b=s.index("</script>",a)+len("</script>")
s=s[:b]+"\n<script>\n"+open('tools/deskshell_v1.js',encoding='utf-8').read()+"</script>"+s[b:]
open(path,'w',encoding='utf-8').write(s)
