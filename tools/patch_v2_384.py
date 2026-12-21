import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.383.0';","const APP_VERSION = '2.384.0';")
rep("{ v: '2.383.0'", "{ v: '2.384.0', date: '2026-12-21', pub: ['🎬 เครื่องเล่นวิดีโอสไตล์ใหม่: วิดีโอในฟีดเหลือภาพปกพร้อมปุ่ม ▶ และเวลา แตะแล้วเด้งเปิดเครื่องเล่นลอยแบบมีเงาและแสงเรืองรอบจอ มีแถบควบคุมกระจกฝ้า (เล่น/หยุด ข้าม ±10 วิ เลื่อนเวลา เสียง ความเร็ว เล่นซ้ำ PiP เต็มจอ) ดับเบิลแตะซ้าย/ขวาเพื่อข้าม คีย์ลัด Space ← → F M Esc', '🎨 ปรับเองได้อิสระ: ⚙️ ในเครื่องเล่น เลือกธีมสี (6 สีสำเร็จรูป + เลือกสีเอง) เปิด/ปิดแสงเรือง แถบกระจกฝ้า เสียงตอนกด และซ่อนแถบอัตโนมัติ — จำค่าไว้ให้'], dev: ['tools/videoplayer_v1.js: window.rwVideoPlayer {open,close}; dress() เอา controls ออกจาก video ใน #feedPostsList (MutationObserver) แล้วใส่ .rwVpB; ธีมเก็บ rw_vp_theme_v1 {c,glow,glass,sfx,hide}; เวลา/ตำแหน่งเล่นต่อกับ video เดิมตอนปิด', 'ยังไม่ครอบคลุม: วิดีโอในแชต/สตอรี่/โปรไฟล์คนอื่น (#mpPostsList) ใช้ตัวเล่นเดิม'], items: [] },\n      { v: '2.383.0'")
a=s.index("/* v2.383 ฟีดสนุกขึ้น"); b=s.index("</script>",a)+len("</script>")
s=s[:b]+"\n<script>\n"+open('tools/videoplayer_v1.js',encoding='utf-8').read()+"</script>"+s[b:]
open(path,'w',encoding='utf-8').write(s)
