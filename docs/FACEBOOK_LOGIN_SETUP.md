# Facebook Login — สิ่งที่ต้องตั้งค่าก่อนเปิดให้ผู้ใช้

โค้ดล็อกอิน Facebook มีอยู่แล้วใน `index.html` ผ่าน Firebase Auth และปุ่มถูกซ่อนด้วย `auth-providers.json` จนกว่าผู้ให้บริการจะพร้อม การเปิดปุ่มก่อนตั้งค่าจะทำให้ผู้ใช้พบ `auth/operation-not-allowed`.

1. สร้างแอปใน Meta for Developers และเพิ่ม Facebook Login สำหรับเว็บ ใช้โดเมนจริงของ RealWorld, Privacy Policy URL และ Data Deletion URL ของโปรเจ็กต์ ตรวจหน้า privacy.html และ data-deletion.html ก่อนยื่นจริง
2. ใน Firebase Authentication > Sign-in method เปิด Facebook ใส่ App ID และ App Secret จาก Meta **ใน Firebase Console เท่านั้น** ห้ามเก็บ App Secret ในรีโป แล้วคัดลอก OAuth redirect URI ที่ Firebase แสดงไปใส่ Valid OAuth Redirect URIs ใน Meta
3. ใน Firebase Authentication > Settings > Authorized domains เพิ่มโดเมนเว็บจริง และทดสอบด้วยบัญชี Facebook ที่มีสิทธิ์ทดสอบใน Meta (แอป Development Mode)
4. เมื่อทดสอบสมัครใหม่, ล็อกอินซ้ำ, อีเมลชน Google, ยกเลิก popup, เบราว์เซอร์ในแอป และผูกบัญชีเดิมผ่านแล้ว จึงเพิ่ม `facebook.com` ใน `auth-providers.json` และตรวจว่า Meta App อยู่ Live Mode สำหรับผู้ใช้ทั่วไป

ยังไม่สามารถถือว่า Facebook Login ใช้งานจริงจนกว่าฝั่ง Meta และ Firebase จะถูกเปิดและผ่านการทดสอบจริง
