# แผนย้ายที่เก็บวิดีโอ (กันข้อมูลผู้ใช้หาย)

ปัจจุบัน (v2.117): วิดีโอเก็บที่ **Cloudinary** (cloud `v2kacv7m`, preset `yuko_unsigned`)
ลิงก์ของแต่ละโพสต์อยู่ใน Firestore `posts/{uid_postid}.vurl` (รูปแบบ `https://res.cloudinary.com/v2kacv7m/video/upload/<transform>/<public_id>.mp4`)
สำเนาในเครื่องผู้โพสต์: IndexedDB `yuko_media` (คีย์ = id โพสต์) — ไม่ลบเมื่ออัปโหลดสำเร็จ

## ทำไมข้อมูลไม่หายตอนย้าย
- `vurl` มี `public_id` ครบ → สร้างรายการไฟล์ทั้งหมดได้จาก Firestore
- ไฟล์ต้นฉบับ (หลัง incoming transform) ยังอยู่ที่ Cloudinary จนกว่าจะสั่งลบเอง
- ย้ายแบบ **คัดลอกก่อน ลบทีหลัง**: ไม่ลบอะไรที่ต้นทางจนกว่าจะตรวจครบ

## ขั้นตอน (เมื่อจะย้ายไป Cloudflare Stream / Bunny / อื่นๆ)
1. **สำรองรายการ**: `node tools/migrate_videos.js manifest` → `migration/manifest.json` (docId, authorUid, publicId, url)
2. **ดาวน์โหลดสำรอง**: `node tools/migrate_videos.js download` → `migration/files/<publicId>.mp4` (เก็บไว้เป็นแบ็กอัป แม้ไม่ย้ายก็ควรทำ)
3. **เขียน adapter ปลายทาง** ในแอป (ตัวสร้าง URL + ตัวอัปโหลดใหม่ แทน `cldUrl`/`cldPublishVideo`; ปุ่มคุณภาพ `cldQuality` ปรับ regex) — ผมทำให้
4. **อัปโหลดไฟล์จาก `migration/files` ไปปลายทาง** ด้วยสคริปต์ของเจ้านั้น แล้วเขียนผลลง `migration/map.json` (publicId → URL ใหม่)
5. **สลับ**: `node tools/migrate_videos.js apply` อัปเดต `vurl` ใน Firestore ตาม map (ทีละชุด, ข้ามอันที่ยังไม่มีใน map)
6. **ออกแอปเวอร์ชันที่อ่านทั้ง 2 ที่** (ลิงก์ Cloudinary เก่ายังเล่นได้ระหว่างสลับ) รอ ≥ 2 สัปดาห์ แล้วจึงลบที่ Cloudinary
7. ตรวจ: สุ่มเปิดโพสต์เก่า 20 อัน บนมือถือ/เดสก์ท็อป

## ข้อควรระวัง
- สคริปต์ต้องใช้ **service account** ของ Firebase (โหลดจาก Firebase Console → Project settings → Service accounts) ห้าม commit ไฟล์นั้น ใช้บนเครื่องของเจ้าของเท่านั้น
- Cloudinary ฟรีมีโควตาแบนด์วิดท์ ดาวน์โหลดทั้งหมดครั้งเดียวอาจกินโควตา ควรเช็กขนาดรวมก่อน (`manifest` พิมพ์จำนวนไฟล์)
- ไฟล์ที่ผู้ใช้ลบโพสต์แล้วอาจค้างที่ Cloudinary (ลบเองไม่ได้ถ้ายังไม่มี Worker) — ไม่รวมในการย้าย
