# Yuko OS — อ่านก่อนเริ่มงานทุกครั้ง

แอปไฟล์เดียว `index.html` (~960KB, HTML+Tailwind CDN+JS ล้วน, เก็บข้อมูลใน `localStorage`) โฮสต์บน GitHub Pages
เจ้าของ: พี่แบงค์ (@nakanochan) • ตอบเป็นภาษาไทย สั้น ตรงประเด็น

## ลำดับการอ่าน (ประหยัดโควตา)
1. `docs/STATUS.md` — อะไรเสร็จแล้ว (ห้ามแตะ) / อะไรพลาด / อะไรค้าง / อะไรไม่ต้องปรับ
2. `docs/LESSONS.md` — ข้อผิดพลาดที่ห้ามทำซ้ำ + ข้อจำกัดสถาปัตยกรรม
3. `docs/ROADMAP.md` — เป้าหมาย (แอป iOS ก่อน แล้ว Android) และลำดับขั้น
4. Skill `.claude/skills/yuko-os/SKILL.md` — ขั้นตอนแก้โค้ดแบบ patch + ตรวจ

## กฎเหล็ก
- **ห้ามอ่าน `index.html` ทั้งไฟล์** ใช้ `grep -n` แล้วอ่านเฉพาะช่วง (`sed -n a,bp`)
- แก้ด้วย patch script ที่ assert anchor ต้องเจอ **ครั้งเดียว** (ดู `tools/patch_v2_83.py` เป็นแม่แบบ)
- ก่อน commit ต้องผ่าน: `python3 tools/lint.py index.html` (exit 0) และ `node tools/smoke_test.js` (ผ่านทั้งหมด)
- ทุกครั้งที่แก้: เพิ่ม `APP_VERSION` + แถวบนสุดของ `APP_CHANGELOG` + อัปเดต `docs/STATUS.md`
- ทำเฉพาะที่พี่แบงค์สั่ง วางแผนก่อนลงมือ ห้ามรื้อ/ปรับประสิทธิภาพส่วนที่อยู่ในหมวด ✅ หรือ 🚫 ของ STATUS
- มีบทเรียนใหม่ → บันทึกลง `docs/LESSONS.md`
