import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.386.0';","const APP_VERSION = '2.387.0';")
rep("{ v: '2.386.0'", "{ v: '2.387.0', date: '2026-12-21', pub: ['🫧 เมนูบับเบิลยื่นลงมา (เดสก์ท็อป): โลโก้ RealWorld ลอยมุมซ้ายบนมีปุ่ม ▾ กดแล้วเมนูทั้งหมดยื่นลงมาเป็นบับเบิลเด้งนุ่มๆ พร้อมวิดเจ็ต (เวลา/ภารกิจรอรับ/ข้อความใหม่) รายการเมนูแบ่งหมวด และทางลัด (เมนูลอย ประตูข้ามมิติ ภารกิจ ลูกเล่น ความลื่น) — ไม่ต้องเอาเมาส์ไปไล่หาแถบซ้ายอีก • แถบซ้ายซ่อนถาวรเป็นค่าเริ่มต้น (ยังเลือก เปิดตลอด/ซ่อนเอง ได้ใน ⚡ ความลื่น & สเปกเครื่อง) วิดเจ็ตข้างๆ ฟีดเหมือนเดิม'], dev: ['deskshell: toggleBm()/closeBm() สร้าง #rwBm จากรายการ aside nav (ข้าม display:none/admin-only) + ทางลัด; ยึดตำแหน่งตาม FAB (ล่างถ้า FAB อยู่ครึ่งบน ไม่งั้นขึ้นบน) แอนิเมชัน scale + stagger ต่อรายการ; ปุ่ม .dd แยกจากเอฟเฟกต์/รีเฟรชของโลโก้', 'ค่าเริ่มต้น rw_sb_mode = off (migration ครั้งเดียว rw_sb_v2: auto→off); ตำแหน่งโลโก้เริ่มต้น tl'], items: [] },\n      { v: '2.386.0'")
a=s.index("/* v2.377 โลโก้ผีน้อยเดสก์ท็อป"); b=s.index("</script>",a); s=s[:a]+open('tools/deskui_v1.js',encoding='utf-8').read()+s[b:]
a=s.index("/* v2.382 เดสก์ท็อป: (1) แถบซ้าย"); b=s.index("</script>",a); s=s[:a]+open('tools/deskshell_v1.js',encoding='utf-8').read()+s[b:]
open(path,'w',encoding='utf-8').write(s)
