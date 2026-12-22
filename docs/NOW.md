# NOW — สถานะล่าสุด (AI ทุกตัวอ่านไฟล์นี้ก่อนเริ่มงาน)

## v2.498
- สถานะเพื่อน เขียว/เหลือง (rwPres) ในแถว Story และจุดอื่น • ยังไม่ลองกับเพื่อนจริง


## v2.497
- ขั้นตอน Optimize อยู่ที่ docs/OPTIMIZE.md

## v2.496
- รูปโปรไฟล์/ปกเก็บ inline ตามเดิม • ค่าว่าง/เสียห้ามทับรูปเดิม • รอเจ้าของยืนยันรูปกลับมาบน iPad


## v2.495 (22 ธ.ค. 17:16)
- รูป data: ≥4KB ใน state เก็บใน IndexedDB `rw_state_blobs` (localStorage เหลือรหัส rwblob:) • คลังเพลงมี timeout 6s
- ยังไม่ยืนยันบนเครื่องจริง: คำเตือนพื้นที่เต็ม + คลังเพลงค้างบน iPhone/iPad


> ใช้สลับกันระหว่าง **Claude Code / Codex / ChatGPT** เมื่อโควตาหมด • ก่อนหยุดงานทุกครั้ง **ต้องแก้ไฟล์นี้**
> โปรเจกต์ไม่ใช้ SQL (ข้อมูลอยู่ใน Firestore) จึงใช้ไฟล์ `.md` นี้ไฟล์เดียว

## ตอนนี้อยู่ที่ไหน
- อัปเดตล่าสุด: 2026-12-22 • โดย Claude Code
- `main` = **v2.494** • กฎ v2.493 เจ้าของวางแล้ว • รอผลจาก iPad (คลังเพลง/ชื่อน้อง) • กฎ Firestore ชุด v2.484 เจ้าของแจ้งว่าวางแล้ว • ทดสอบด้วยข้อมูลจำลองเท่านั้น
- รอเจ้าของ: เปิด Facebook / Phone (OTP) ใน Firebase Console แล้วเพิ่มใน `auth-providers.json`
- branch ของ Claude: `claude/funny-knuth-di09ci` • branch ของ Codex ขึ้นต้น `realworld/`
- ก่อนเริ่มงาน: `git fetch origin main` แล้วทำจาก main ล่าสุด (เคยชนกันเพราะสองตัวทำพร้อมกัน)

## กำลังทำ / ค้าง
- **รอเจ้าของวาง `firestore.rules`** (แชตกลุ่ม • วันเกิด • เพลง • สิทธิ์ส่งเพลง • เพลงโปรไฟล์ • แจ้งจากผู้ดูแล)
- ลิงก์ YouTube → กรอกข้อมูลเพลง (v2.480) ต้องให้เจ้าของลองบนเครื่องจริง
- รีแอค 👍 บนฟีดเก็บแค่ในเครื่อง (ปุ่ม 🤍 ต่างหากที่ขึ้น Cloud) ต้องรวมเป็นอันเดียว
- ยังไม่มีโทรกลุ่ม • iTunes Search (CORS *) และ YouTube oEmbed ทดสอบจากเครื่อง Cloud แล้วใช้ได้ (ยังไม่ยืนยันจาก Worker/เครื่องจริง)
- การ์ดฟีดยังมี 👍 (ในเครื่อง) กับ 🤍 (Cloud) สองปุ่ม รอเจ้าของตัดสินใจรวม
2. **แจ้งเตือนสายเข้าตอนปิดแอปสนิท**: ต้องทำ Web Push: เจ้าของสร้างกุญแจ VAPID และใส่เป็น Secret ใน Cloudflare Worker ก่อน แล้วจึงเพิ่ม op ส่ง push + เก็บ subscription ใน users/{uid}/private/push (Worker ต้องอ่านด้วยสิทธิ์เซิร์ฟเวอร์)
3. **เพลง**: อัปไฟล์ lossless ใหญ่/เลือกคุณภาพ (`MUSIC_PLAN.md` M1–M6, ต้องตัดสินใจเรื่อง R2)
4. รออนุมัติ/รอคำตอบ: `PLAN_STABILITY.md` (S1–S4), `PLAN_GIFT_PERMS_SYNC.md` (ของขวัญ/สิทธิ์), `PLAN_LIQUID_GLASS.md`, `DESIGN_BG_UPLOAD.md` (หลอดอัปโหลด), `PLAN_PET_TALK.md`

## รอเจ้าของทำเอง
- Cloudflare Worker `yuko-media-app`: `CLD_KEY`/`CLD_SECRET` ไม่ตรง Cloudinary (อัปโหลดเจอ Invalid Signature → ตอนนี้แอปใช้ preset สำรอง ซึ่งไม่บีบอัดวิดีโอ)
- Facebook login: ต้องเปิด provider ใน Firebase Console ก่อน แล้วเพิ่ม `facebook.com` ใน `auth-providers.json`
- `firestore.rules`: ถ้าแก้ไฟล์นี้ ต้องส่งให้เจ้าของวางใน Firebase Console ทุกครั้ง

## กฎที่ห้ามพลาด
- ฟีเจอร์ใหม่ที่ให้ผู้สนับสนุนใช้ก่อน: กั้นด้วย `window.rwPerk('<รหัสสิทธิ์>')` (v2.459)
- ลบของผู้ใช้ / เปลี่ยนยศ / แก้ระบบโดยรวม: **เจ้าของคนเดียว** ทีมงานส่งคำขอ `approvals` (v2.450) — ห้ามเปิดสิทธิ์คืนโดยไม่ได้สั่ง
- เจ้าของ: พี่แบงค์ • ตอบภาษาไทย สั้น ตรงประเด็น • งานที่เสร็จและตรวจแล้ว merge เข้า main ได้ (เจ้าของอนุญาตไว้)
- ห้ามอ่าน `index.html` ทั้งไฟล์ (~3.8MB) ใช้ `grep -n` + อ่านเฉพาะช่วง
- ทุกการแก้: เพิ่ม `APP_VERSION` + แถวบนสุด `APP_CHANGELOG` (มี `at:` เวลาไทย, `pub`, `dev`) + `docs/STATUS.md`
- ตรวจ: `python3 tools/lint.py index.html` (UNDEFINED_CALLS ว่าง, NODE_CHECK OK) • `tools/smoke_test.js` ปัจจุบันพังเพราะหน่วยความจำเครื่อง Cloud (ตั้งแต่ v2.433) ให้ทดสอบทีละหน้าผ่าน `tools/test_http.js`
- มือถือ = แท็บเล็ต = คอม ข้อมูลเดียวกัน • สื่อ/ชื่อ/ไอเท็มของผู้ใช้ห้ามหาย • สิทธิ์ทีมงานอิงยศจาก Cloud เท่านั้น
- รายละเอียดเพิ่ม: `CLAUDE.md`, `docs/INDEX.md`, `docs/LESSONS.md`, `docs/LOCKED.md`
