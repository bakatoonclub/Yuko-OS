# แผนขั้นที่ 2 — Backend ซิงก์จริง (ร่าง รออนุมัติ)

> เป้าหมาย: เพื่อน/ฟีด/รูป/Story/ไลฟ์/แชท/แจ้งเตือน เห็นข้ามเครื่องจริง และพร้อมสำหรับแอป iOS (ขั้นที่ 3)
> ข้อเสนอ: **Firebase** (Auth + Firestore + Storage + Cloud Messaging) — เลือกเพราะ Push บน iOS (FCM→APNs) และ Google Login เชื่อมง่ายที่สุด

## หลักการ (กันของเดิมพัง)
1. **ไม่รื้อ** — เพิ่มชั้น `YukoCloud` แยกต่างหาก ถ้ายังไม่ใส่ `firebaseConfig` แอปทำงานแบบเดิม 100%
2. **localStorage = แคชออฟไลน์** — อัปเดต UI ทันที แล้วค่อยส่งขึ้น Cloud เบื้องหลัง (ตามบทเรียน "ห้าม await ก่อนอัปเดต UI")
3. ทำทีละเวอร์ชันย่อย แต่ละเวอร์ชันต้องผ่าน `lint.py` + `smoke_test.js` + เทสต์ Cloud กับ **Firebase Emulator** (ไม่แตะข้อมูลจริงระหว่างพัฒนา)
4. ข้อมูลเดิมในเครื่องไม่หาย — มีขั้นย้ายข้อมูล (migration) ตอนล็อกอิน Cloud ครั้งแรก

## โครงสร้างข้อมูล (Firestore)
| คอลเลกชัน | แทนที่ของเดิม | ใครอ่าน/เขียนได้ (Security Rules) |
|---|---|---|
| `users/{uid}` ชื่อ, @username, รูป, bio, privacy | `state.users` | ทุกคนที่ล็อกอินอ่านได้ / เจ้าของเขียน |
| `usernames/{username}` → uid | กันชื่อซ้ำ | สร้างได้ครั้งเดียว |
| `users/{uid}/private/*` ความจำ, งาน, แชทกับยูโกะ, settings | `state.userSpaces` | เจ้าของเท่านั้น |
| `friendRequests/{id}`, `users/{uid}/friends/{fid}` | `friends`, `friendRequests*` | สองฝ่ายที่เกี่ยวข้อง |
| `qrTokens/{token}` (หมดอายุ 10 นาที) | QR `?addfriend=` | สแกน QR = เป็นเพื่อนทั้ง **สองฝั่ง** ทันที |
| `posts/{id}` + `comments`, `reactions` | `state.feedPosts`, `albums` | ตาม privacy: public / friends / onlyme |
| `stories/{id}` (หมดอายุ 24–48 ชม.) | `state.stories`, `notes` | เพื่อน/สาธารณะ |
| `lives/{id}` ห้อง vdo.ninja + สถานะ live/ended | โพสต์ลิงก์ไลฟ์ | เพื่อนเห็นแบนเนอร์ "กำลังไลฟ์" แบบ realtime |
| `chats/{chatId}/messages` | `state.directChats`, `dmUnread` | สมาชิกในห้องเท่านั้น |
| `notifications/{uid}/items` | `appNotifications`, `friendNotifications` | เจ้าของ |
| `reports/{id}`, `users/{uid}/blocked` | `state.reports` | ใหม่ — App Store บังคับ (Guideline 1.2) |
| **Cloud Storage** `media/{uid}/...` | รูป base64 ใน localStorage | พ้นเพดาน 5MB, วิดีโอไม่หายหลังรีโหลด |

## ลำดับงาน (แต่ละข้อ = 1 เวอร์ชัน ทดสอบได้)
| เวอร์ชัน | งาน | ผลที่พี่เห็น |
|---|---|---|
| 2.84 ✅ | ฐาน: โหลด Firebase SDK (jsDelivr — CSP อนุญาตแล้ว) + ช่องใส่ config + เพิ่มโดเมน Firebase ใน CSP | ยังไม่เปลี่ยนอะไร (ปิดไว้จนใส่ config) |
| 2.85 ✅ | บัญชีจริง: สมัคร/ล็อกอินอีเมล+Google ผ่าน Firebase Auth, ย้ายบัญชีเดิมในเครื่องตามอีเมล, เจ้าของ = `OWNER_EMAIL` | ล็อกอินบัญชีเดียวกันได้ทุกเครื่อง ชื่อ/รูปตรงกันทุกเครื่อง |
| ✅ 2.86 | เพื่อน + QR สองฝั่ง + คำขอเป็นเพื่อน realtime | สแกนครั้งเดียว เป็นเพื่อนกันทั้งคู่ |
| ✅ 2.87 (ทำจริง) | จัดการผู้ใช้/บทบาท/สิทธิ์ทั้งระบบ (roles, adminLog) | เจ้าของแต่งตั้งได้ |
| ถัดไป | ฟีด/รูป/อัลบั้ม/Story ขึ้น Cloud + Storage | เพื่อนเห็นโพสต์และรูปเราจริง |
| 2.88 | แชทส่วนตัว + แจ้งเตือนในแอป realtime | แชทข้ามเครื่องได้ กระดิ่งเด้งจริง |
| 2.89 | ไลฟ์สด: ประกาศ/จบไลฟ์ realtime + ปุ่มเข้าชมในแอป | เพื่อนเห็น "กำลังไลฟ์" แล้วกดดูได้ |
| 2.90 | ความปลอดภัย: Security Rules เต็ม, รายงาน/บล็อกผู้ใช้, ลบบัญชี, ย้าย `DEFAULT_MEMORIES` ออกจากซอร์ส | พร้อมยื่น App Store |
| (ขั้น 3) | Web Push / FCM → ทำพร้อมแอป iOS (Capacitor) | แจ้งเตือนเด้งแม้ปิดแอป |

## สิ่งที่พี่แบงค์ต้องทำ (ผมทำแทนไม่ได้ ใช้เวลา ~15 นาที)
1. https://console.firebase.google.com → Create project (ชื่อ เช่น `yuko-os`)
2. Build → **Authentication** → เปิด Email/Password และ Google
3. Build → **Firestore Database** → Create (โหมด production, region `asia-southeast1`)
4. Build → **Storage** → ต้องอัปเกรดเป็นแผน **Blaze** (ผูกบัตร จ่ายตามใช้ มีโควตาฟรี; ตั้ง Budget alert ได้) — ถ้ายังไม่อยากผูกบัตร ทำ 2.84–2.86, 2.88, 2.89 ได้ก่อน รูปยังเก็บในเครื่อง
5. Authentication → Settings → Authorized domains → เพิ่ม `bakatoonclub.github.io`
6. Project settings → Your apps → เพิ่ม Web app → คัดลอก `firebaseConfig` ส่งมา (ค่านี้เป็นค่าสาธารณะ ไม่ใช่รหัสลับ ส่งในแชทได้)

## ความเสี่ยง / สิ่งที่จะเกิดขึ้น
- ช่วงเปลี่ยนผ่าน: บัญชีที่สมัครแบบเดิม (เก็บในเครื่อง) ต้อง "ล็อกอินอีกครั้ง" ด้วยอีเมลเดิม ระบบจะย้ายความจำ/งาน/แชทยูโกะขึ้น Cloud ให้
- รหัสผ่านเดิม (SHA-256 ในเครื่อง) ย้ายไป Firebase ไม่ได้โดยตรง → ผู้ใช้ตั้งรหัสใหม่ครั้งเดียว หรือใช้ Google
- ถ้าไม่มีเน็ต: อ่าน/โพสต์ได้จากแคช แล้วซิงก์เมื่อออนไลน์ (Firestore offline persistence)
- ค่าใช้จ่าย: ผู้ใช้หลักสิบ–หลักร้อยคน อยู่ในโควตาฟรีเกือบทั้งหมด
