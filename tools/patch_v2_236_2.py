p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("""document.querySelector('video[src^="blob:"],img[src^="blob:"]') && document.querySelector('[id*="Preview"]:not(.hidden)')""","""document.querySelector('video[src^="blob:"]:not([data-idbvid]):not([data-hlblob]):not(#svLegacyIdb),img[src^="blob:"]') && document.querySelector('[id*="Preview"]:not(.hidden)')""")
rep("        try { if (__vidUp.size) items.push('คลิปที่กำลังอัปโหลด'); } catch (e) {}\n","        /* v2.236.2 อัปโหลดคลิปต่อจากจุดเดิมได้เองหลังรีเฟรช (v2.234) จึงไม่ต้องบล็อกอัปเดตอัตโนมัติ */\n")
rep("const APP_VERSION = '2.236.1';","const APP_VERSION = '2.236.2';")
rep("items: ['rwMpX'] },","items: ['แก้ปุ่มปิดโปรไฟล์ที่กดไม่ติด'] },")
rep("items: ['rwGoBack', 'rwFx'] },","items: ['ปัดซ้าย-ขวาเพื่อย้อนกลับ/ไปต่อ และเมนูลูกเล่นใหม่'] },")
rep("items: ['rwHl'] },","items: ['ไฮไลท์ตั้งชื่อและเลือกหน้าปกได้'] },")
rep("items: ['rwKickUploads', 'vidUploadChunked resume'] },","items: ['อัปโหลดคลิปต่อเองเมื่อกลับเข้าแอป'] },")
rep("      { v: '2.236.1',","      { v: '2.236.2', date: '2026-12-20', how: ['แก้อัปเดตอัตโนมัติ: ป๊อปอัปเตือนงานค้าง (มีรูป/คลิปที่ยังไม่ได้ส่ง) เด้งผิดพลาดเพราะระบบตรวจจับภาพตัวอย่างวิดีโอ Story/ไฮไลท์ว่าเป็นงานค้าง ตอนนี้ไม่นับแล้ว และการอัปโหลดคลิปที่ต่อเองได้ไม่บล็อกอัปเดตอัตโนมัติอีก', 'ข้อความ ใหม่: ... ในป๊อปอัปอัปเดตเป็นภาษาคนอ่านรู้เรื่อง'], pub: ['แก้ป๊อปอัปอัปเดตที่เด้งโดยไม่จำเป็น'], items: ['อัปเดตอัตโนมัติกลับมาทำงานปกติ ไม่เด้งเตือนงานค้างผิดพลาด'] },\n      { v: '2.236.1',")
open(p,'w',encoding='utf-8').write(s)
