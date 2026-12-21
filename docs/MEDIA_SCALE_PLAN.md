# แผน: ดูรูป/วิดีโอต่อเนื่อง ไม่เปลืองโควตา Firestore/Cloudinary/Worker

หลักคิด: ให้ "ไฟล์" และ "รายการ" ถูกอ่านจากต้นทางครั้งเดียว แล้วแจกจ่ายจากแคช
1. [ทำแล้ว v2.275.1] SW แคชรูป/โปสเตอร์ Cloudinary ในเครื่อง (cache-first, 400 ไฟล์) → ดูซ้ำไม่โหลดใหม่
2. [ทำแล้ว v2.275.0] ไม่รีสตาร์ท listener ซ้ำ + Firestore offline cache
3. Edge cache ฟีดสาธารณะ: Worker เก็บ JSON (โพสต์/Story/โน้ต/น้อง) ด้วย Cache API 60 วิ → คน 100 คนใช้ 1 read ต่อนาที (Firestore reads คงที่ไม่ขึ้นกับจำนวนผู้ใช้) [งานหนัก]
4. ย้ายรูปที่ฝัง base64 ในเอกสาร Firestore (สูงสุด ~440KB) ไปไฟล์ (R2/Cloudinary) เหลือเอกสารเล็กๆ ลดแบนด์วิดท์ [งานกลาง]
5. R2 (ไม่มีค่า egress, ฟรี 10GB) เป็นที่เก็บ/แจกไฟล์หลัก หน้า Worker + Cache; Cloudinary ใช้บีบตอนอัปโหลดอย่างเดียว [งานหนัก ต้อง R2 token]
6. วิดีโอ: poster รูปนิ่งก่อน, preload=metadata, เล่นเฉพาะที่อยู่ในจอ, H.265 เมื่อเครื่องรองรับ
7. สำรองหลายเจ้า: Firestore→R2/Drive รายวัน (ดู DRIVE_FALLBACK_PLAN.md)
8. โหมดฉุกเฉิน: ถ้า Firestore error resource-exhausted → อ่านจากสแนปช็อต JSON ใน Worker/R2 แทน (อ่านอย่างเดียว) ผู้ใช้ไม่เห็นความผิดปกติ
