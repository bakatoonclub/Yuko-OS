# Yuko OS — สถานะโปรเจกต์ (อัปเดตทุกครั้งที่แก้)

> เวอร์ชันล่าสุด: **v2.86.0** (2026-12-19) • ประวัติเต็มทุกเวอร์ชัน: `APP_CHANGELOG` ใน `index.html` (`grep -n "APP_CHANGELOG" index.html`)
> ตรวจสถานะจริงได้ทุกเมื่อ: `node tools/smoke_test.js` (v2.83.0 = 16/16 ผ่าน, v2.82.0 = 8/16)

## ✅ เสร็จและเสถียรแล้ว — ห้ามแก้/ห้ามรื้อ/ไม่ต้องปรับประสิทธิภาพ (เว้นแต่พี่แบงค์สั่ง)
| ส่วน | หมายเหตุ |
|---|---|
| ผู้ช่วย AI ยูโกะ: แชท, ความจำ RAG, Continuity, TTS/STT ภาษาไทย, โหมดคุยสด | v1.0–1.6 |
| ระบบสมาชิก: สมัคร/ล็อกอิน/รหัสผ่าน SHA-256, OTP, Passkey, แยกพื้นที่ต่อผู้ใช้ (`userSpaces`), สิทธิ์ตามบทบาท | |
| ระบบชื่อถาวร `applyPermanentDisplayName()` + `yuko_profile_names_v1` + Member Registry | v2.49–2.64 แก้ชื่อเด้งเป็นพี่แบงค์ |
| ไม่ auto-login เป็น `u_bank` / ลิงก์สมัครไม่เข้าบัญชีเจ้าของ | v2.41, v2.63 |
| QR เพิ่มเพื่อน: สร้าง QR, สแกนในแอปด้วย jsQR (รวม iPhone), เก็บงานค้างก่อนล็อกอิน | v2.68, v2.80, v2.82 |
| ฟีด: wrapper `renderFeedPosts()` (rAF, คงตำแหน่งเลื่อน, โหลดทีละ 12) | v2.82 |
| อัปโหลดรูป: บีบอัดรูปโปรไฟล์/ปก/โพสต์/Story/อัลบั้ม, `compactStateForStorage()` | ทดสอบใน smoke test แล้ว |
| รูปแบบ UI หลบ Dynamic Island/รอยบาก, PWA manifest ไอคอน iPhone | v1.3, v2.33 |
| **v2.83.0**: ฟีดไม่พังแล้ว (`getFriendshipStatus`), ซ่อนพี่แบงค์ปลอม, Google login ไม่ผูกบัญชีที่ค้าง, ผู้เยี่ยมชมไม่เห็นความจำเจ้าของ, สแกน QR อัปเดตชื่อล่าสุด, แท็บ "เกี่ยวกับ" เรียก `renderRelationshipUi` | smoke test 16/16 |

## ❌ พลาด/ยังใช้งานจริงไม่ได้ — เพราะไม่มี Backend (ต้องทำ ROADMAP ขั้นที่ 2)
| อาการ | สาเหตุ |
|---|---|
| เพื่อนไม่เห็นโพสต์/รูป/Story/อัลบั้มของเรา | เก็บเฉพาะในเครื่อง |
| โพสต์ "กำลังไลฟ์" ไม่มีใครเห็น (ดูได้เฉพาะเมื่อส่งลิงก์ vdo.ninja `?view=` ให้กันเอง) | ไม่มีช่องทางประกาศข้ามเครื่อง |
| แชทส่วนตัว/แจ้งเตือนข้ามเครื่องไม่ทำงาน | ไม่มี realtime server |
| วิดีโอในฟีด/Story หายหลังรีโหลด (ถ้าไม่ได้เชื่อม Google Drive) | ใช้ `blob:` URL ชั่วคราว |
| ข้อมูลส่วนตัวเจ้าของยังอยู่ในซอร์ส (`DEFAULT_MEMORIES`) ใครเปิด view-source ก็เห็น | ซ่อนได้แค่ UI จนกว่าจะย้ายขึ้น backend |

## ⏳ ค้าง (แก้ในเครื่องได้ รอพี่แบงค์สั่ง)
- **ถัดไป 2.87** (รอพี่แบงค์สั่ง): ฟีด/รูปขึ้น Cloud • Google popup ยังไม่ได้ทดสอบบน iPhone จริง
- v2.86.0 ต้องให้พี่แบงค์ **วาง `firestore.rules` ใหม่ใน Console** (เพิ่ม friendships) ไม่งั้นเพื่อนข้ามเครื่องใช้ไม่ได้
- คำขอจากพี่แบงค์ที่รอวางแผนและอนุมัติ: เสียงแจ้งเตือนทุกกิจกรรม, โทรเสียง/วิดีโอในแชท, ไลฟ์ในแอปแบบเครื่องไม่ร้อน, ส่งรูป/วิดีโอ/MP3/WAV ในแชท, ตรวจทุกเมนูบนมือถือ/iPad/คอม แล้วตัดเมนูที่ไม่จำเป็น
- กฎตอนนี้ลบ `users/{uid}` ไม่ได้ (rule เช็ก request.resource) → แก้ใน 2.90 พร้อมระบบลบบัญชี • มีเอกสารทดสอบค้าง 1 อันใน `users` (username=tmpcheck) ลบใน Console ได้
- PR #1 (v2.83–2.85 → main) เปิดแล้ว รอพี่แบงค์กด Merge
- ทุกครั้งที่แก้ `firestore.rules` ต้องให้พี่แบงค์คัดลอกไปวางที่ Firestore → Rules → Publish (ผมไม่มีสิทธิ์ deploy)
- ID ที่อ้างแต่ไม่มีใน HTML (เป็น `?.` fallback ไม่พัง): `bgNotifToggle`, `btnAccSecLogout`, `btnProfileGoAdmin`, `btnProfileLogout`, `btnRegisterPasskey`, `secPasskeyStatus`, `sidebarDriveBtn` (lint แสดงเป็น known)
- ไลฟ์สด: ยังไม่ได้ทดสอบบน iPhone จริง (vdo.ninja ใน iframe ต้องอนุญาตกล้อง — ทดสอบตอนทำแอป iOS)
- Story video / วิดีโอฟีด: เก็บลง IndexedDB แทน `blob:` (หรือรอ backend Storage)

## 🚫 ไม่จำเป็นต้องแก้ (ตัดสินแล้ว — อย่าเสียโควตา)
- `getCurrentUser()` มี `syncVersionBadges()` ซ้อนข้างใน + เรียก `ensureAuthState()` ทุกครั้ง: เรียกแค่ ~10 จุด ทำงานถูกต้อง ไม่คุ้มเสี่ยงรื้อ
- รื้อ `index.html` แยกเป็นหลายไฟล์: รอทำพร้อมขั้นแอป iOS (Capacitor) ทีเดียว
- ข้อความ "พี่แบงค์" ในประวัติ `APP_CHANGELOG`, ปุ่ม "ส่งอีเมลหาพี่แบงค์", เมมโมรีเริ่มต้นของเจ้าของ: ตั้งใจให้เป็นแบบนั้น

## บันทึกการเปลี่ยนแปลงของไฟล์นี้
| เวอร์ชัน | สิ่งที่ทำ | ตรวจแล้ว |
|---|---|---|
| 2.86.0 | เพื่อนข้ามเครื่อง `friendships/{uidเล็ก_uidใหญ่}` (QR มี `cu`+`ct` รหัสลับใน `users/{uid}/private/qr` → accepted ทันที, กดแอด/@username → pending realtime, ยกเลิก/เลิกเพื่อนลบเอกสาร) โมดูล grep `v2.86.0 YukoCloud Friends` • แก้ชื่อ iPad เป็น "พี่แบงค์": `applyRemoteProfile` ให้ Cloud ชนะชื่อเริ่มต้น, reconcile ใช้โปรไฟล์หลัง workspace, เปิดแอปดึงของล่าสุด + ฟังโปรไฟล์ realtime • toast ย้ายล่างกลางจอ | smoke 16/16, cloud 28/28 |
| 2.85.0 | บัญชีเดียวกันทุกเครื่อง: `YukoCloud.afterLocalLogin` (สมัคร/ล็อกอิน→สร้าง/ผูกบัญชี Cloud), `signInAndAdopt` (เครื่องใหม่ล็อกอินด้วยอีเมล), `reconcile` (โปรไฟล์ + workspace, merge ครั้งแรกต่อเครื่อง), Google ผ่าน Firebase popup (fallback วิธีเดิม), `saveState`→`scheduleSync` 4 วิ, logout→signOut, ปิดช่องโหว่ pwHash ว่าง • **ต้องวาง `firestore.rules` ใน Console เอง** | smoke 16/16, cloud 14/14 |
| 2.84.1 | ใส่ `FIREBASE_CONFIG` จริง (yuko-os-601b1) — ตรวจ apiKey กับ Google แล้ว ถูกต้อง • Firestore/Auth ยังไม่เปิดใน Console | smoke 16/16, เชื่อมโปรเจกต์จริงได้ |
| 2.84.0 | ฐาน Cloud: `YukoCloud` (Firebase compat 11.10.0 โหลดเมื่อมี config), CSP, `firestore.rules`, `tools/cloud_test.js` — config ใส่ใน 2.84.1 | smoke 16/16, cloud 7/7 |
| 2.83.0 | ขั้นที่ 0 (ไฟล์ความรู้ + lint + smoke test) และขั้นที่ 1 (แก้บั๊กในเครื่อง 6 จุด) | lint exit 0, smoke 16/16 |
