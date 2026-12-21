# แผน: Google Drive เป็นที่สำรองเมื่อ Firestore เกินโควตา (รอพี่แบงค์เลือก)

## ข้อจำกัดจริง
- โทเคน Drive ฝั่งเบราว์เซอร์หมดอายุ 1 ชม. ต่อให้เชื่อมครั้งเดียว ก็ต่ออายุเงียบๆ ไม่ได้เสมอ (iOS/Safari มักเด้งขอใหม่)
- ผู้ใช้คนอื่นอ่านไฟล์ใน Drive ของพี่ไม่ได้ ถ้าไม่ผ่านเซิร์ฟเวอร์กลาง
## ทางที่ทำได้จริง
1. Cloudflare Worker (มีอยู่แล้ว) เก็บ refresh token ของ Drive พี่แบงค์ (เป็น secret) เชื่อมครั้งเดียว ใช้ได้ตลอด
2. Worker มี op: drivePut / driveGet / driveList เก็บ JSON เล็กๆ (โพสต์ Story โน้ต น้อง ผู้ติดตาม) ในโฟลเดอร์ RealWorld
3. แอปตรวจจับ error resource-exhausted จาก Firestore → สลับอ่าน/เขียนผ่าน Worker→Drive ชั่วคราว แล้วซิงก์กลับเมื่อโควตารีเซ็ต
4. ข้อควรรู้: Drive API มีโควตาและช้ากว่า Firestore เหมาะเป็นสำรองฉุกเฉิน ไม่ใช่ฐานข้อมูลหลัก
## ต้องใช้จากพี่
- สร้าง OAuth Client (Google Cloud) + ให้ยินยอมครั้งเดียว ส่ง client secret/refresh token ผ่าน request_credential เท่านั้น ห้ามส่งในแชต
