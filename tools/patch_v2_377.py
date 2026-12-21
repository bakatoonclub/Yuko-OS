import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.376.0';","const APP_VERSION = '2.377.0';")
rep("{ v: '2.376.0'", "{ v: '2.377.0', date: '2026-12-21', pub: ['👻 โลโก้เดสก์ท็อปเปลี่ยนเป็นผีน้อยเทียนไขตัวแรก กดโลโก้หรือคำว่า RealWorld = เอฟเฟกต์เดิม + รีเฟรชฟีดข่าว', '🗂️ เมนูซ้ายเดสก์ท็อปจัดเป็นหมวด (หลัก / สังคม & ผู้ช่วย / ผู้ดูแลระบบ / ระบบ & ตั้งค่า) กะทัดรัดขึ้น และมีแถบสีบอกหน้าที่เปิดอยู่', '⚡ เมนูใหม่ “ความลื่น & สเปกเครื่อง”: เลือกระดับ อัตโนมัติ/ประหยัด/สมดุล/เต็ม • ขนาดตัวอักษร (มือถือ) • ปุ่มปิด/เปิดเอฟเฟกต์ทั้งหมด • ปุ่ม “คัดลอกสเปกเครื่อง” (เห็นข้อมูลก่อนคัดลอก ไม่มีชื่อ/อีเมล ไม่ส่งออกเอง)', '🎛️ แผง “ลูกเล่น & ธีม” เพิ่มสวิตช์ปิดเอฟเฟกต์อิสระทั้งมือถือและคอม: แอนิเมชันตกแต่ง, ออร่า/เงา, เบลอพื้นหลัง, เสียงเอฟเฟกต์, การสั่น, ไอคอนแชตโลก, ปุ่มแชตถึงเพื่อน (รวมของเดิม หิมะ/ไฟเทศกาล)'], dev: ['tools/deskui_v1.js: window.rwPerfPanel; localStorage rw_perf_lv (auto|low|mid|full), rw_ui_scale (เฉพาะมือถือ); html.rw-p-low/mid, rw-no-anim/glow/blur/wc/fc ผ่าน rwFx (rw_fx_*) + event rwfx', 'ตัววัดกระตุกตอนเลื่อน (scroll capture + rAF 400ms) รวมในข้อความสเปก', 'ROWS ของ rwFx เพิ่ม 7 แถว (anim,glow,blur,sfx,vib,wcOrb,fcBtn); vibrate ถูกห่อด้วย __rwNoVib; __rwMute ถูกบังคับเฉพาะเมื่อสวิตช์ sfx ปิด', 'โลโก้ sidebar: img icons/ghost.svg class rw-logo rwGhost (ไม่ชน selector Yuko Avatar เดิม)'], items: [] },\n      { v: '2.376.0'")
rep('<img src="" alt="Yuko Avatar" class="w-12 h-12 rounded-2xl object-cover glow-ring shrink-0" />','<img src="icons/ghost.svg" alt="RealWorld" class="rw-logo rwGhost w-12 h-12 object-contain shrink-0" />')
rep("        ['xmas', '🎄 ธีมคริสต์มาส'","""        ['anim', '✨ แอนิเมชันตกแต่ง', 'การเคลื่อนไหว/ออร่าหายใจ/เด้งของทั้งแอป (ปิดแล้วลื่นขึ้น)', true],
        ['glow', '🌟 ออร่า & เงาเรืองแสง', 'เงา/แสงเรืองรอบการ์ดและปุ่ม', true],
        ['blur', '🫧 เบลอพื้นหลัง', 'กระจกฝ้าหลังหน้าต่าง/แถบ (ปิดแล้วเครื่องเบาขึ้นมาก)', true],
        ['sfx', '🔊 เสียงเอฟเฟกต์ทั้งแอป', 'ปิดเสียงป๊อป/ฟรุ้งฟริ้ง/ประตูมิติ ทุกอย่างพร้อมกัน', true],
        ['vib', '📳 สั่นเมื่อกด', 'การสั่นของเครื่อง (มือถือ)', true],
        ['wcOrb', '🌀 ไอคอนแชตโลกลอย', 'ประตูมิติแชตโลกที่ลอยชิดขอบ', true],
        ['fcBtn', '💌 ปุ่มแชตถึงเพื่อน', 'ปุ่มพาสเทลชิดขอบขวา', true],
        ['xmas', '🎄 ธีมคริสต์มาส'""")
rep("window.rwFriendBtn = { open: openChat };\n})();\n</script>\n","window.rwFriendBtn = { open: openChat };\n})();\n</script>\n<script>\n"+open('tools/deskui_v1.js',encoding='utf-8').read()+"</script>\n")
open(path,'w',encoding='utf-8').write(s)
