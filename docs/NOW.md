# NOW — สถานะล่าสุด (AI ทุกตัวอ่านไฟล์นี้ก่อนเริ่มงาน)

> ใช้สลับกันระหว่าง **Claude Code / Codex / ChatGPT** เมื่อโควตาหมด • ก่อนหยุดงานทุกครั้ง **ต้องแก้ไฟล์นี้**
> โปรเจกต์ไม่ใช้ SQL (ข้อมูลอยู่ใน Firestore) จึงใช้ไฟล์ `.md` นี้ไฟล์เดียว

## ตอนนี้อยู่ที่ไหน
- อัปเดตล่าสุด: 2026-12-22 • โดย Claude Code
- `main` = **v2.441** (อัลบั้มจริง แท็บเพื่อน กล่องโพสต์แถวเดียว) ขึ้น GitHub Pages แล้ว
- branch ของ Claude: `claude/funny-knuth-di09ci` • branch ของ Codex ขึ้นต้น `realworld/`
- ก่อนเริ่มงาน: `git fetch origin main` แล้วทำจาก main ล่าสุด (เคยชนกันเพราะสองตัวทำพร้อมกัน)

## ทำเสร็จ รอ merge
- **v2.442** branch Claude: ปุ่ม ⋯ + แก้ไขโพสต์ + ประวัติ (`tools/postedit_v1.js`), แก้บั๊กโพสต์เกิน 50 ถูกลบจาก Cloud • ยังไม่ได้ทดสอบกับ Cloud จริง • โพสต์เฉพาะเพื่อนที่เก่ากว่า 3 วัน การแก้ไขอาจไม่ถึงเพื่อน (อาจต้องมี index `viewers`+`eday`)
- **v2.443** ต่อจาก v2.442: ศูนย์กิจกรรม (`tools/events_v1.js`) + แก้ Story/โพสต์คนอื่นว่างเปล่า • ยังไม่ได้ทดสอบกับ Cloud จริง
- **v2.444**: โทร/เสียงเรียกเข้า/คลังเพลง (`tools/sounds_v1.js`) • **ต้องวาง `firestore.rules` ใหม่ก่อน** (musicLib + เจ้าของโทรได้ทุกคน)

## กำลังทำ / ค้าง (เรียงตามลำดับ)
1. **แถบกรอคลิป** (Story, ฟีด, ไทม์ไลน์) ลากเลื่อนได้ + แอนิเมชันตอนปัดไป Story คนอื่น
2. **แจ้งเตือนสายเข้าตอนปิดแอปสนิท**: ต้องทำ Web Push (FCM/VAPID + Worker ส่ง) ยังไม่ได้ทำ
3. **เพลง**: เลือกเพลงใส่ Story, อัปไฟล์ lossless ใหญ่/เลือกคุณภาพ (`MUSIC_PLAN.md` M1–M6, ต้องตัดสินใจเรื่อง R2)
4. รออนุมัติ/รอคำตอบ: `PLAN_STABILITY.md` (S1–S4), `PLAN_GIFT_PERMS_SYNC.md` (ของขวัญ/สิทธิ์), `PLAN_LIQUID_GLASS.md`, `DESIGN_BG_UPLOAD.md` (หลอดอัปโหลด), `PLAN_PET_TALK.md`

## รอเจ้าของทำเอง
- Cloudflare Worker `yuko-media-app`: `CLD_KEY`/`CLD_SECRET` ไม่ตรง Cloudinary (อัปโหลดเจอ Invalid Signature → ตอนนี้แอปใช้ preset สำรอง ซึ่งไม่บีบอัดวิดีโอ)
- Facebook login: ต้องเปิด provider ใน Firebase Console ก่อน แล้วเพิ่ม `facebook.com` ใน `auth-providers.json`
- `firestore.rules`: ถ้าแก้ไฟล์นี้ ต้องส่งให้เจ้าของวางใน Firebase Console ทุกครั้ง

## กฎที่ห้ามพลาด
- เจ้าของ: พี่แบงค์ • ตอบภาษาไทย สั้น ตรงประเด็น • ไม่ merge เข้า main จนกว่าเจ้าของสั่ง
- ห้ามอ่าน `index.html` ทั้งไฟล์ (~3.8MB) ใช้ `grep -n` + อ่านเฉพาะช่วง
- ทุกการแก้: เพิ่ม `APP_VERSION` + แถวบนสุด `APP_CHANGELOG` (มี `at:` เวลาไทย, `pub`, `dev`) + `docs/STATUS.md`
- ตรวจ: `python3 tools/lint.py index.html` (UNDEFINED_CALLS ว่าง, NODE_CHECK OK) • `tools/smoke_test.js` ปัจจุบันพังเพราะหน่วยความจำเครื่อง Cloud (ตั้งแต่ v2.433) ให้ทดสอบทีละหน้าผ่าน `tools/test_http.js`
- มือถือ = แท็บเล็ต = คอม ข้อมูลเดียวกัน • สื่อ/ชื่อ/ไอเท็มของผู้ใช้ห้ามหาย • สิทธิ์ทีมงานอิงยศจาก Cloud เท่านั้น
- รายละเอียดเพิ่ม: `CLAUDE.md`, `docs/INDEX.md`, `docs/LESSONS.md`, `docs/LOCKED.md`
