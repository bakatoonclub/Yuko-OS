import re
p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]);s=s.replace(a,b)
rep("const APP_VERSION = '2.397.0';","const APP_VERSION = '2.398.0';")
rep("const APP_CHANGELOG = [\n","const APP_CHANGELOG = [\n      { v: '2.398.0', date: '2026-12-21', pub: ['🖥️ แก้หน้าโปรไฟล์ของตัวเองบนคอมเลื่อนลงไม่ได้ — เนื้อหาด้านล่าง (โพสต์/รูป/อัลบั้ม) ถูกตัดทิ้ง ตอนนี้เลื่อนดูได้ครบเหมือนมือถือ'], dev: ['#tab-profile มี overflow-hidden → เป็น flex item ใน main (desktop: height 100dvh, flex-col) จึงหดเหลือความสูง main แล้วตัดเนื้อหา; เพิ่ม #tab-profile{flex-shrink:0} ใน rwDeskScale'], items: [] },\n")
rep("#tab-profile{max-width:60rem!important}","#tab-profile{max-width:60rem!important}")
rep("<style id=\"rwDeskScale\">\n","<style id=\"rwDeskScale\">\n#tab-profile{flex-shrink:0}\n")
open(p,'w',encoding='utf-8').write(s)
