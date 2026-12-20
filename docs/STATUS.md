# Yuko OS — สถานะโปรเจกต์ (อัปเดตทุกครั้งที่แก้)

> เวอร์ชันล่าสุด: **v2.199.0** (2026-12-20) • ประวัติเต็มทุกเวอร์ชัน: `APP_CHANGELOG` ใน `index.html` (`grep -n "APP_CHANGELOG" index.html`)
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
| **v2.86–2.88**: เพื่อนข้ามเครื่อง, ชื่อตรงกันทุกเครื่อง, จัดการผู้ใช้/บทบาท, หน้าเมนูรวม | cloud 41/41, smoke 20/20 |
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
- v2.86/2.87 ต้องให้พี่แบงค์ **วาง `firestore.rules` ใหม่ใน Console** (friendships, roles, adminLog) + เจ้าของต้องกด "✉️ ยืนยันอีเมลเจ้าของ" ครั้งเดียว
- สิทธิ์ (ระงับ/ห้ามโพสต์) ตอนนี้บังคับฝั่งแอป เพราะโพสต์ยังอยู่ในเครื่อง → เมื่อโพสต์/แชทขึ้น Cloud ต้องเพิ่มเช็ก `myRole()` ในกฎด้วย
- **คิวงานจากพี่แบงค์ (ทำต่อเนื่องได้ รวบงานง่ายได้ ไม่ต้องถามทีละขั้น)**: ✅ หน้าแจ้งเตือน+ขอสิทธิ์ (2.89) • ✅ คอมเมนต์รูป+เวลา, ฟีดใหม่บนสุด+รีเฟรชไม่ทับการพิมพ์ (2.89) • ✅ จัดตำแหน่ง/ซูมรูปโปรไฟล์+รูปปก (2.90) → **ถัดไป (งานง่ายก่อน): หน้าแชทแบบ Messenger (แถวสตอรี่/ออนไลน์ + รายการแชท) • หน้าสร้างโพสต์เต็มจอ • ฟีดแบบ Facebook (การ์ดสตอรี่ใหญ่) • เมนูแบบ Facebook (ทางลัด + การ์ด 2 คอลัมน์)** → ส่องโปรไฟล์คนอื่นเห็นโพสต์สาธารณะ (ต้องย้ายโพสต์ขึ้น Cloud ก่อน — งานใหญ่) → ผู้ช่วย AI: ปุ่มขอสิทธิ์ API (OAuth) ผูกบัญชี+แพ็กเกจ (พักไว้ตามสั่ง) → **เก็บไฟล์รูป/วิดีโอ/ไลฟ์ย้อนหลังบน Cloud จริง (Firebase Storage/Blaze แทน Google Drive — รอพี่แบงค์อัปเกรด Blaze)** → แชทข้ามเครื่อง+เสียงแจ้งเตือน → ส่งรูป/วิดีโอ/เสียงในแชท → ตัวอย่างลิงก์ YouTube/โซเชียล → โทร/วิดีโอคอล → ไลฟ์ในแอปเครื่องไม่ร้อน (หน้าเตรียมไลฟ์เต็มจอตามรูป) → หน้าสร้างโพสต์เต็มจอ → กดแช่รีแอคชันอิโมจิแอนิเมชัน → กลุ่ม/คอมมูนิตี้/เพจ → ตรวจทุกเมนู+ล็อกอิน Google/Facebook/X/LINE + กันชื่อสงวนตอนเปลี่ยนชื่อในตั้งค่า → Terms of Use + PDPA → ยูโกะ AI ออฟไลน์/เรียนรู้ผู้ใช้ (Firebase AI Logic หรือ WebLLM)
- คำขอจากพี่แบงค์ที่รอวางแผนและอนุมัติ: เสียงแจ้งเตือนทุกกิจกรรม, โทรเสียง/วิดีโอในแชท, ไลฟ์ในแอปแบบเครื่องไม่ร้อน, ส่งรูป/วิดีโอ/MP3/WAV ในแชท, ตรวจทุกเมนูบนมือถือ/iPad/คอม แล้วตัดเมนูที่ไม่จำเป็น
- กฎตอนนี้ลบ `users/{uid}` ไม่ได้ (rule เช็ก request.resource) → แก้ใน 2.90 พร้อมระบบลบบัญชี • มีเอกสารทดสอบค้าง 1 อันใน `users` (username=tmpcheck) ลบใน Console ได้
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
| 2.97.0 | @mention: พิมพ์ @ แล้วมีรายชื่อเด้ง (แคปชัน/คอมเมนต์/Story/อัลบั้ม/แชต) • `mentionize()` ทำ @ เป็นลิงก์เปิดโปรไฟล์ • `notifyMentions()` แจ้งคนที่ถูกแท็กตอนโพสต์ | smoke 25/25 + Playwright |
| 2.96.2 | กดรูป/ชื่อ (`data-view-member`) เปิดโปรไฟล์ได้ทุกจุด ด้วยตัวจับกลางแบบ capture • โปรไฟล์ z-9100 | smoke 25/25 + Playwright |
| 2.96.1 | `yukoConfirm()` ถามยืนยันก่อนลบโพสต์/ลบ Story/เลิกเป็นเพื่อน | smoke 25/25 + Playwright |
| 2.96.0 | ตัวดูรูป: ดับเบิลแตะ/ปุ่ม 🏷️ → แท็กเพื่อน+สถานที่ (Google/Apple Maps) เก็บบน item ของรูป • จัดเรียงรูปในอัลบั้ม (ตั้งเป็นรูปแรก/ซ้าย/ขวา) ซิงก์กับโพสต์อัลบั้มในฟีด | smoke 25/25 + Playwright |
| 2.95.1 | โปรไฟล์คนอื่นเต็มจอ (max-w-3xl, ปุ่มปิดเคารพ safe-area) • `__slimState()` ไม่เก็บ `media.src` ของโพสต์/Story ที่มาจาก Cloud ลง localStorage (เติมกลับจาก Cloud ตอน import) • ไม่เตือน "พื้นที่ใกล้เต็ม" เมื่อล็อกอิน Cloud | smoke 25/25, cloud 69/69 |
| 2.95.0 | หน้าต่าง/โมดัลขยายตามจอ (CSS: max-w ใหญ่ขึ้นบน iPad/แนวนอน, ห้องแชตสูง min(92dvh,900px), ไม่มี max-h-80 ตายตัว) • แตะพื้นที่ว่างปิดหน้าต่าง (`initBackdropClose` ข้าม live/force/imgCrop/storyEditor/call/lightbox/storyViewer) • ตัดข้อความ Google Drive จากหัวแชต | smoke 25/25 + Playwright + cloud 69/69 |
| 2.94.1 | แก้วิดีโอคอลไม่เห็นภาพบน Safari: สร้าง MediaStream เองและผูก `srcObject` ใหม่ทุกครั้งที่แทร็กมา • ซ่อนรูปโปรไฟล์ใหญ่เมื่อภาพขึ้น • เตือนถ้า 8 วิยังไม่มีภาพ • เทสต์ cloud เช็ก `videoWidth>0` ทั้งสองฝั่ง | cloud 69/69 |
| 2.94.0 | Story ใหม่: ตัวสร้างเต็มจอ `#storyEditorModal` (รูป/วิดีโอ, ตัดช่วง ≤60 วิ ด้วย metadata `media.trim`, ข้อความ, สติกเกอร์, ลากจัดตำแหน่ง) • วิดีโอเก็บใน IndexedDB `yuko_media_v1` • Story รูป/ข้อความขึ้น Cloud `stories/{uid_id}` (viewers=เพื่อน) • วิดีโอ Story ยังเห็นเฉพาะเครื่องผู้โพสต์ (รอ Storage) • กฎ stories **ต้อง Publish ซ้ำ** | smoke 25/25 + Playwright (ลาก/โพสต์/ดู) + cloud 69/69 |
| 2.93.1 | ซ่อนเมนูภายใน (Google Drive, ระดับความรู้จัก, สมองความจำ, งาน, ผู้ใช้&สิทธิ์, โครงสร้าง, ป้ายโหมดสมอง) ด้วยคลาส `admin-only` + `body.is-staff` — เห็นเฉพาะเจ้าของ (อีเมล tetsuyatabasa@gmail.com ยืนยันแล้ว) และบทบาท admin/moderator บน Cloud • คนอื่น = member | smoke 25/25 |
| 2.93.0 | โทรเสียง/วิดีโอคอลจริง WebRTC + สัญญาณ Firestore `calls/{id}` + `ice` • `YukoCloud.callStart/callAnswer/callDecline/callEnd` • หน้าจอสายเข้า+เสียงเรียก+สั่น+สายที่ไม่ได้รับ • ถ้าไม่ได้ล็อกอิน Cloud ใช้ vdo.ninja แบบเดิมสำรอง • กฎ calls **ต้อง Publish ซ้ำ** • ข้อจำกัด: ใช้ STUN สาธารณะ (ไม่มี TURN บางเครือข่ายต่อไม่ติด) • สายเข้าตอนปิดแอป/ล็อกจอเด้งไม่ได้จนกว่าจะเป็นแอปเนทีฟ (Capacitor + push) | smoke 25/25, cloud 66/66 (โทรจริงด้วยกล้องจำลอง) |
| 2.92.0 | `albumLayoutHtml(items, layout, group)` เลย์เอาต์ grid/mosaic/rows/swipe (เลือกตอนสร้างอัลบั้ม/โพสต์หลายรูป เก็บใน `media.layout`) • ไทม์ไลน์โปรไฟล์แสดงรูปอัลบั้ม • lightbox ปัดซ้าย-ขวา + ตัวนับ + ลูกศร (กลุ่มด้วย `data-lb-group`) | smoke 25/25 + Playwright (เลย์เอาต์/ปัด) |
| 2.91.2 | ดูรูปเต็มจอ: pinch/ดับเบิลแตะ/ลาก/wheel ซูม • แตะพื้นที่ว่างปิด • ปุ่ม ✕ ใหญ่ z-9800 | smoke 25/25 + ทดสอบท่าทางด้วย Playwright |
| 2.91.1 | โพสต์ขึ้น Cloud `posts/{uid_postId}` (public / friends + viewers) • `mirrorPosts` `startPostSync` `loadUserPosts` • ดูโพสต์ในโปรไฟล์คนอื่น • feed เพื่อน/ติดตาม/ของฉันก่อน แล้วเติมคนอื่น + ปุ่ม + เพิ่มเพื่อนบนโพสต์ • กฎ posts **ต้อง Publish ซ้ำ** • ข้อจำกัด: ไลก์/คอมเมนต์ยังอยู่ในเครื่อง, รูปโพสต์ขึ้น Cloud เฉพาะ <450KB, วิดีโอยังไม่ขึ้น (รอ Storage) | cloud 61/61 |
| 2.91.0 | แชตส่วนตัวข้ามเครื่อง: `chats/{pid}/messages` (Cloud) • `YukoCloud.dmSend` / `dmSyncFriends` • ข้อความเข้า → แจ้งเตือน+เสียง+ตัวเลขแดง (เปิดห้องอยู่ = เสียงอย่างเดียว) • กฎใหม่ใน firestore.rules **ต้อง Publish ซ้ำ** • รูปในแชตส่งได้ถ้า <600KB (ยังไม่ใช้ Storage) | smoke 25/25, cloud 59/59 |
| 2.90.8 | ค้นหาคน: fallback สแกนสมาชิกล่าสุด 200 คนกรองในเครื่อง (รองรับโปรไฟล์เก่าไม่มี nameLower) + ดันโปรไฟล์ตัวเองขึ้นหลังล็อกอินเพื่อใส่คีย์ค้นหา • เปิดโปรไฟล์เพื่อน/คนอื่นดึงรูป ปก ชื่อ ไบโอจาก Cloud แล้ววาดซ้ำ | smoke 25/25, cloud 55/55 |
| 2.90.7 | แจ้งเตือนแยกต่อบัญชี `state.notifByUser[uid]` + `myNotifArr()` (ย้ายข้อมูลเก่า `appNotifications` อัตโนมัติ) • `pushSystemNotification` เก็บลงกล่องของผู้รับ • เสียง/ป๊อปอัปเฉพาะผู้รับ | smoke 25/25 (cloud ยังไม่ได้รันรอบ 2.90.7) |
| 2.90.6 | `mirrorFriendAction` ไม่อ่านก่อนเขียนแล้ว: accept = update ตรง, add = set แล้ว fallback เป็น accept, cancel/decline/unfriend = delete ตรง (เดิมอ่านล้มเหลว → ไม่ซิงก์) | cloud 55/55, smoke 25/25 |
| 2.90.5 | `C.loadSuggestions` (users orderBy updatedAt desc limit 15, ทุก 5 นาที, เรียกตอน startFriendSync) → PYMK เห็นสมาชิก Cloud • `applyRemoteProfile` รับ `username` ใหม่เมื่อ `renamedAt` ใหม่กว่า, `refreshFromProfile` อัปเดต username ของคนอื่น | |
| 2.90.4 | `YukoCloud.searchPeople(q)`: Firestore prefix `nameLower`, prefix `username`, `nameKeys` array-contains (คำเต็ม) → ผูกกับ `#pymkSearchInput` และ `#allMembersSearchInput` (debounce 600ms) • profile เพิ่ม `nameLower`, `nameKeys` (รวม 15 ฟิลด์ < 20 ตามกฎ) | |
| 2.90.3 | `pushSystemNotification`: เสียง/สั่น/Notification เฉพาะเมื่อ `toUserId` เป็นผู้ใช้ปัจจุบัน (เดิมเด้งที่เครื่องผู้ส่ง) • `fsErr` แจ้ง toast เมื่อ permission-denied/unavailable • เตือนเมื่อคำขอค้างแค่ในเครื่อง (เพื่อนไม่มี cloudUid) • `C.userForUid`, `C.findByUsername` | smoke 25/25 |
| 2.90.2 | Friend `onSnap`: เก็บ `yuko_fr_seen_<uid>` → snapshot แรกหลังเปิดแอปแจ้งเตือนคำขอ/ตอบรับที่ `updatedAt` > เวลาที่เห็นล่าสุด | |
| 2.90.1 | พักผู้ช่วย AI: class `ai-feature` + CSS `body:not(.ai-on) .ai-feature{display:none}` (แถบล่าง/แถบข้าง/การ์ดเมนู/ปุ่มหน้าแชทเพื่อน), แถบล่าง grid-cols-5 — เปิดคืน: เพิ่ม class `ai-on` ที่ body | |
| 2.90.0 | `openImageCropper(file, kind)` + capture `change` บน `pmAvatarInput/setUserAvatarInput/pfAvatarInput/frAvatarFile` (avatar 720², กรอบวงกลม) และ `pfCoverInput` (cover 1500×600) → ส่งไฟล์ที่ครอปกลับเข้า input (DataTransfer + `__cropPass`) ให้ handler เดิมทำต่อ • ลาก/ถ่างนิ้ว/สไลเดอร์/ล้อเมาส์/จัดกึ่งกลาง | smoke 24/24 |
| 2.89.0 | หน้าแจ้งเตือนจัดกลุ่ม ใหม่/วันนี้/ก่อนหน้านี้ + ป้ายประเภทบนรูป + `nfRelTime` + เมนู ••• (`data-nf-more`/`data-nf-act`) • `maybeAskNotifPermission` (กล่องถามล่างจอ สูงสุด 3 ครั้ง/ห่าง 3 วัน, key `yuko_notif_ask_v1`) • `renderChat` แทนชื่อในข้อความ `m_init_` ด้วยชื่อปัจจุบัน • คอมเมนต์มีรูป+เวลา (+`authorId`) • `sortFeedByAffinity` เรียงตาม ts ใหม่สุดก่อน • `renderFeedPosts` เก็บ/คืนค่าช่องคอมเมนต์+โฟกัส • `feedAutoRefreshTick` ทุก 60 วิ (ข้ามขณะพิมพ์/ไลฟ์/คอล) | cloud 53/53, smoke 23/23 |
| 2.88.4 | `applyRemoteProfile`: ชื่อตั้งต้น ("พี่แบงค์"/"คุณ") บน Cloud ห้ามทับชื่อจริงในเครื่อง ไม่ว่าเวลาใหม่กว่า — เครื่องที่มีชื่อจริงดันชื่อจริงกลับขึ้น Cloud | cloud 53/53, smoke 20/20 |
| 2.88.3 | Admin: ปุ่ม `data-adm-rename` → `roles/{uid}.mustRenameAt` → เครื่องผู้ใช้เปิด `#forceRenameModal` (ชื่อ/@username/รูป, เคลม `usernames` ใหม่ ลบอันเก่า, `renamedAt` ในโปรไฟล์ปิดคำขอ) • `YukoCloud.isReservedName` สงวนชื่อเจ้าของ + กันสมัคร (capture submit `registerForm`) • ยังไม่กันการเปลี่ยนชื่อในหน้าตั้งค่า/โปรไฟล์ | cloud 52/52, smoke 20/20 |
| 2.88.2 | ปุ่ม Google ทางสำรอง (GIS token) เดิมไม่เข้า Cloud → `YukoCloud.linkCurrentWithGoogleToken` (signInWithCredential) • `fixPlaceholderName` แทน "พี่แบงค์"/"คุณ" ด้วยชื่อ Google แบบเวลา 0 (Cloud ชนะ) • **ต้องเพิ่ม client ID ของ GIS (137988400234-…) ใน Firebase → Auth → Google → Safelist client IDs** | cloud 48/48, smoke 20/20 |
| 2.88.1 | แก้คนละเครื่องชื่อ/รูปไม่ตรง: บัญชีในเครื่องที่ยังไม่ผูก Cloud (ล็อกอินค้างก่อน 2.85 / รหัสไม่ตรง / อีกเครื่องใช้ Google) → `cloudLinkBox` (ตั้งค่า) + `menuCloudWarn` ซิงก์ด้วยรหัส/Google/รีเซ็ตรหัส, autoLink เมื่อ Firebase อีเมลตรง • โปรไฟล์ซิงก์ avatar/cover/bio พร้อม `*UpdatedAt` (`stampProfileChanges` ก่อน apply/push, ดึงของใหม่ก่อน push), `userCover` ไม่ไปทาง workspace, pushNow ไม่ทิ้งงานที่มาระหว่างซิงก์ | cloud 46/46 ×2, smoke 20/20 |
| 2.88.0 | หน้าเมนูรวม `#tab-menu` (ปุ่ม ☰ แทนปุ่มงานในแถบล่าง + แถบซ้ายบนคอม): การ์ด `data-menu-go` → `runMenuAction()`, ค้นหาเมนู, หมวดพับได้, รายชื่อแชทด้านขวา (md+) `renderMenuChatList` | smoke 20/20, ภาพหน้าจอ 390/820/1180/1440 ไม่ล้นจอ |
| 2.87.0 | จัดการผู้ใช้ทั้งระบบ: `roles/{uid}` + `adminLog`, เจ้าของ = OWNER_EMAIL ที่ email_verified (กฎตรวจ), หน้าต่าง `#cloudAdminModal` (ปุ่มในตั้งค่าใต้ `cloudStatusLabel`), `yukoCan(perm)` + ตัวกัน click/submit แบบ capture (โพสต์/คอมเมนต์/ไลฟ์/ยูโกะ) • อัปเดตเวอร์ชัน: ไม่เด้งทับตอนไลฟ์ + เก็บแคปชันโพสต์ | smoke 16/16, cloud 41/41 |
| 2.86.0 | เพื่อนข้ามเครื่อง `friendships/{uidเล็ก_uidใหญ่}` (QR มี `cu`+`ct` รหัสลับใน `users/{uid}/private/qr` → accepted ทันที, กดแอด/@username → pending realtime, ยกเลิก/เลิกเพื่อนลบเอกสาร) โมดูล grep `v2.86.0 YukoCloud Friends` • แก้ชื่อ iPad เป็น "พี่แบงค์": `applyRemoteProfile` ให้ Cloud ชนะชื่อเริ่มต้น, reconcile ใช้โปรไฟล์หลัง workspace, เปิดแอปดึงของล่าสุด + ฟังโปรไฟล์ realtime • toast ย้ายล่างกลางจอ | smoke 16/16, cloud 28/28 |
| 2.85.0 | บัญชีเดียวกันทุกเครื่อง: `YukoCloud.afterLocalLogin` (สมัคร/ล็อกอิน→สร้าง/ผูกบัญชี Cloud), `signInAndAdopt` (เครื่องใหม่ล็อกอินด้วยอีเมล), `reconcile` (โปรไฟล์ + workspace, merge ครั้งแรกต่อเครื่อง), Google ผ่าน Firebase popup (fallback วิธีเดิม), `saveState`→`scheduleSync` 4 วิ, logout→signOut, ปิดช่องโหว่ pwHash ว่าง • **ต้องวาง `firestore.rules` ใน Console เอง** | smoke 16/16, cloud 14/14 |
| 2.84.1 | ใส่ `FIREBASE_CONFIG` จริง (yuko-os-601b1) — ตรวจ apiKey กับ Google แล้ว ถูกต้อง • Firestore/Auth ยังไม่เปิดใน Console | smoke 16/16, เชื่อมโปรเจกต์จริงได้ |
| 2.84.0 | ฐาน Cloud: `YukoCloud` (Firebase compat 11.10.0 โหลดเมื่อมี config), CSP, `firestore.rules`, `tools/cloud_test.js` — config ใส่ใน 2.84.1 | smoke 16/16, cloud 7/7 |
| 2.83.0 | ขั้นที่ 0 (ไฟล์ความรู้ + lint + smoke test) และขั้นที่ 1 (แก้บั๊กในเครื่อง 6 จุด) | lint exit 0, smoke 16/16 |

- คิวใหม่ (พี่แบงค์สั่ง): feed ให้โพสต์/สเตตัสของเพื่อนขึ้นก่อนเสมอ ถ้าไม่พอให้เติมโพสต์สาธารณะของคนอื่นที่แนะนำ + ปุ่มเพิ่มเพื่อน (ต้องย้ายโพสต์ขึ้น Cloud) • แชตข้ามเครื่อง • โทร/วิดีโอคอล

- คิวใหม่: ความปลอดภัย/กฎหมาย (PDPA, ข้อตกลง, นโยบายความเป็นส่วนตัว, ปุ่มลบบัญชี/ส่งออกข้อมูล, รายงานเนื้อหา/DMCA, เข้ารหัสข้อมูลสำคัญบางส่วนฝั่งเครื่อง) — ต้องให้ทนายตรวจก่อนใช้จริง

- คิวถัดไป (พี่แบงค์สั่ง): แตะรูปสองครั้งในตัวดูรูป → เมนูแท็กเพื่อน/ตัวเอง + สถานที่ (Google Maps) • จัดลำดับรูปในอัลบั้ม (ย้ายรูปที่ n เป็นรูปแรก) • Push แจ้งเตือนตอนปิดจอ (ต้อง Blaze + PWA — ยังไม่ทำ) • PDPA/ข้อตกลง/เข้ารหัส
- v2.98.0: Story ดูทีละคน (แตะ=ในคนเดิมจนหมด→คนใหม่+transition, ปัดซ้าย/ขวา=ข้ามคน) + รีแอค/คอมเมนต์/แชร์ในโปรไฟล์คนอื่น • ค้าง: Admin Panel (ระงับกี่วัน/แบน/ลบบัญชี)
- v2.99.0: เลือก สาย/ด้อม (18 สาย) ใน แก้ข้อมูล + ฟีดจัดตามสาย/เรียนรู้ (feedAffinities.__sai) • ค้าง: กลุ่มคอมมูนิตี้ (ลงรูป/จัดการสมาชิก), เพจ, สายใส่ในโพสต์ให้คนอื่นเห็นข้ามเครื่อง
- v2.100.0: กลุ่มคอมมูนิตี้ (groups + groups/{id}/posts; เปิดเสรี/ปิด, ขออนุมัติ, แอดมินกลุ่ม, ลบโพสต์/สมาชิก/กลุ่ม) ต้องวาง firestore.rules ใหม่ • v2.100.1: แผงแอดมินแสดงเวลาเข้าเป็นสมาชิก/เข้าสู่ระบบล่าสุด/ซิงก์ล่าสุด+uid • ค้าง: เพจ, คอมเมนต์/รีแอคในกลุ่ม, Admin Panel ระงับ/แบน/ลบบัญชี
- v2.100.2: สิทธิ์สมาชิกเป็นช่องติ๊กกางไว้ในแผงแอดมิน (ติ๊กออก=ถอนสิทธิ์)
- v2.101.0: โปรไฟล์ตัวเองโพสต์ได้ครบ (รูป/วิดีโอ/ไลฟ์สด/เช็กอิน/แท็ก/Story/เลือกความเป็นส่วนตัว) ผ่านตัวประกอบโพสต์ของฟีด
- v2.102–2.106: เพจ (pages), ห้ามลบโพสต์คนอื่นถ้าไม่ใช่เจ้าของ/ทีมงานมีสิทธิ์ (บังคับที่ Rules ด้วย), สิทธิ์ ✅/❌ + ค่าเริ่มต้น + รีเซ็ต + สร้างกลุ่ม/เพจ, แอดมินเห็นที่มาการสมัคร (signups), เสริมความปลอดภัย (safeSrc กัน XSS, CSP, จำกัดขนาด Rules) • ต้องวาง firestore.rules ใหม่
- v2.107–2.108: บัญชีทางการ ✔️ (collection verified, เจ้าของมอบ/ถอนในแผงแอดมิน, กันแอบอ้างชื่อ) + ยศ 👑/🛡️/🔧 ติดชื่อทุกจุด (decorator [data-view-member]) • ต้องวาง firestore.rules ใหม่
- v2.109: ช่องเสนอฟีเจอร์/แจ้งบั๊ก (feedback) + แอดมินดู/จัดสถานะ/คัดลอกให้ Claude ประเมิน
- v2.110: Admin Panel ลงโทษ (ระงับ N วัน/แบน/ปลดโทษ+เหตุผล+Log) บังคับที่ Rules (blocked()) • ล็อกหน้าจอผู้ถูกแบน • ต้องวาง rules ใหม่
- v2.111: บีบอัดรูปแบบปรับอัตโนมัติให้พอดี ~430KB (ทุกจุดอัปโหลดรูป) + แจ้งวิดีโอใหญ่ • วิดีโอบีบอัดฝั่งเซิร์ฟเวอร์ รอ Firebase Storage/Blaze
- v2.112: PDPA/กฎหมาย — ข้อกำหนดครอบคลุม Cloud (ข้อ 7–11), 🔒 ข้อมูลของฉัน (ส่งออก JSON / ลบบัญชี Cloud ถาวร), 🚩 รายงานโพสต์/ผู้ใช้ (feedback type=report), บันทึกเวอร์ชันข้อกำหนดตอนสมัคร • ต้องวาง rules ใหม่ • ควรให้ทนายตรวจข้อความ • ค้าง: รายงานในกลุ่ม/เพจ, ลบข้อความแชทที่ส่ง, เข้ารหัสข้อมูลสำคัญเพิ่ม
- v2.113: 🔔 แจ้งเตือนแอดมิน/เจ้าของเมื่อมีรายงาน/ข้อเสนอ/บั๊กใหม่ (onSnapshot feedback status=new, dedupe ด้วย localStorage) • ยังไม่มีเด้งตอนปิดหน้าจอ (ต้อง Web Push)
- v2.113.1: แก้โปรไฟล์คนอื่นปิด/ย้อนกลับไม่ได้ (z-index 9100→9300 เพราะเปิดจากกลุ่ม/เพจ z9150 แล้วถูกบัง) + รองรับ back gesture
- v2.114: เตรียม App Check (reCAPTCHA v3) — ใส่ site key ที่ `APPCHECK_SITE_KEY` ใน index.html (ว่าง=ปิด) • ห้ามกด Enforce ใน Firebase Console จนกว่า key ใส่แล้วและเห็น metrics 'verified' ส่วนใหญ่
- v2.115: ไทม์ไลน์โปรไฟล์ตัวเองใช้การ์ดเดียวกับฟีด (`_renderFeedPostsImpl({box,mine:true})`, `renderMyTimelinePosts`) รีแอค/คอมเมนต์/แชร์/ลบ+ยืนยัน • ID ของช่องคอมเมนต์ซ้ำกันได้ระหว่างฟีดกับโปรไฟล์ จึงค้นด้วย box.querySelector
- v2.115.1: ใส่ site key App Check แล้ว (เปิดฝั่งแอป) • ขั้นต่อไป: รอ 1–2 วัน ดู App Check → Metrics ว่า Verified ส่วนใหญ่ แล้วค่อยกด Enforce ที่ Firestore (ห้ามกดก่อน)
- v2.116: แผงแชร์โพสต์ (openShareSheet: รีโพสต์/ส่งเพื่อน/นอกแอป/คัดลอก) • v2.116.1: วิดีโอเก็บใน IndexedDB (vidSave/vidGet/rehydrateVideos) แก้ blob: URL หมดอายุ — คนอื่นยังดูวิดีโอไม่ได้ ต้องมีที่เก็บบน Cloud (รอพี่แบงค์เลือก Firebase Storage/Blaze หรือ Cloudinary)
- v2.117: วิดีโอขึ้น Cloudinary (cloud v2kacv7m, preset yuko_unsigned unsigned, จำกัด 50MB) • cldPublishVideo → media.vurl/src, mirror ส่ง field vurl, import ตรวจ regex • ต้องสร้าง preset ใน Cloudinary • Rules เพิ่ม okVurl (ไม่บังคับวางทันที) • ลบโพสต์ไม่ลบไฟล์ที่ Cloudinary (unsigned ลบไม่ได้) ระบุในข้อกำหนดแล้ว
- v2.117.1: ปุ่ม ⚙️ เลือกคุณภาพวิดีโอ Cloudinary (360/720/1080/H.265 เฉพาะเครื่องที่ canPlayType hvc1) เก็บค่าใน localStorage yuko_vq
- แผนย้ายที่เก็บวิดีโอ: ดู `docs/MIGRATION.md` + `tools/migrate_videos.js` (manifest/download/apply) — เริ่มที่ Cloudinary ฟรี ย้ายไป Cloudflare Stream เมื่อพร้อมผูกบัตร • ค้าง: Worker ลบไฟล์เมื่อลบโพสต์
- v2.118/118.1: ลบไฟล์วิดีโอที่ Cloudinary เมื่อลบโพสต์ผ่าน Cloudflare Worker yuko-media-app (deploy จาก GitHub main, root tools/worker) • Worker ต้องมี secret CLD_KEY, CLD_SECRET, OWNER_EMAIL • ถ้าไม่ตั้ง secret การลบโพสต์วิดีโอจะถูกบล็อก (แจ้งลองใหม่)
- v2.119: วิดีโอเล่นอัตโนมัติตอนเลื่อน (IntersectionObserver, ปิดเสียง, ปิดเมื่อ saveData/reduced-motion/ผู้ใช้ปิดในเมนู ⚙️ yuko_autoplay) + อนิเมชันการ์ด y-rise / tab fade / ปุ่มกด (ปิดใน low-spec)
- v2.120: ประวัติอัปเดต (changelog) เต็มเห็นเฉพาะแอดมิน/เจ้าของ; ผู้ใช้ทั่วไปเห็นเวอร์ชัน + ไฮไลต์ `pub:[...]` ต่อรุ่น (ไม่ใส่ pub = ซ่อน). รุ่นใหม่ต้องใส่ pub เองถ้าอยากให้ผู้ใช้เห็น
- v2.121: โพสต์กลุ่ม/เพจ: ❤️ ถูกใจ (likes/{uid}) 💬 คอมเมนต์ (comments) 🚩 รายงาน (type gpost/gcomment) — Rules ใหม่ใน firestore.rules (ต้องวางใน Console) • cloud test 110/110
- v2.122: เมนูซ้ายลากตามนิ้ว/ปิดแล้วเปิดเร็วไม่หาย/ไม่ blur ในเครื่องช้า + ปุ่ม :active เด้งสปริง + Modal/Sheet เด้งเข้า-ออก (hook classList add/remove hidden ของ id ลงท้าย Modal/Sheet; ข้ามเมื่อ reduced-motion)
- v2.123: เจ้าของให้/ถอนติ๊กถูกทันที (ไม่ confirm) + ปุ่มในโปรไฟล์สมาชิก • v2.123.1: ซ่อน UI Google Drive ทั้งหมด (CSS บล็อก "v2.123.1 ซ่อน Drive" ลบเพื่อเปิดคืน)
- v2.124–2.128: story จากรูปโปรไฟล์ทุกที่, แชตแนบรูป/วิดีโอ/เสียง→Cloudinary(yuko/chat/<uid>) ลบข้อความ=ลบไฟล์ (Worker op chat/purge/usage), Story วิดีโอ+Note ซิงก์ (notes/{uid}), ปุ่ม ⚙️ จัดการผู้ใช้ในโปรไฟล์, แผง 📊 สถานะระบบ • v2.129 โปรไฟล์ตัวเอง (ภาพรวม/เครื่องหมาย/เพื่อน/ชีตโน้ต) • v2.130 ปุ่ม reaction ใหม่+เด้งทุกปุ่ม+กันบันทึกรูป • v2.131 สื่อแนวตั้งเป็นการ์ดคู่
- v2.134–2.136: Cosplay Hub + ตลาด, เพจที่ติดตามในฟีด, ไลก์/คอมเมนต์ข้ามเครื่อง, ยืนยันอีเมล (emailOk), ผู้ช่วย AI Orb (กฎในเครื่อง + เรียนรู้จากการใช้)
- v2.137: แก้บั๊กสมัครแล้วเป็นแอดมิน (ล็อก role member/guest, ถอดรหัสเริ่มต้น bank/1234, ถอนแอดมินที่ไม่มี adminGrantedBy) + ปุ่มแชร์ = ลิงก์ล้วน (quickShareApp)
- v2.138: หน้าจอบังคับติดตั้ง Shortcut ลงหน้าจอโฮมบนมือถือ (#a2hsGate, ข้ามได้หลัง 6 วิ)
- v2.139: เปลี่ยนรูปโปรไฟล์/ปก → โพสต์ลงฟีด (postProfileChange) ลบได้ปกติ
- v2.140: แนบเพลง/ไฟล์เสียงในโพสต์ (IndexedDB aud_<id> + Cloudinary yuko/audio) ฟังและลากตำแหน่งได้ ยังไม่ mirror ขึ้น Cloud ให้เครื่องอื่น
- v2.141: Google login แสดงรหัส error จริง + fallback redirect เมื่อ popup ถูกบล็อก (iOS โหมดแอป)
- v2.142: Google login iOS — เลิก signInWithRedirect (หน้า firebaseapp.com 'requested action is invalid') ใช้ GIS ID token + signInWithCredential; Client ID 137988400234-… ต่างโปรเจกต์กับ Firebase (sender 375277405735) → อาจต้อง whitelist ใน Firebase Google provider
- v2.143: โหมดผู้เยี่ยมชม (body.y-guest) ซ่อนแจ้งเตือน/รูปโปรไฟล์ค้าง ปุ่มโปรไฟล์ = เด้งล็อกอิน • Google GIS ได้ auth/invalid-credential เพราะ Client ID คนละโปรเจกต์ → ต้อง whitelist ใน Firebase
- v2.144: Google popup เรียก synchronous ในจังหวะกด (iOS บล็อก popup ถ้ามี await ก่อน) + init Firebase ที่ 300ms
- v2.145: ล้างช่องคอมเมนต์หลังส่ง (กลไก __keep เดิมเก็บข้อความ) + แจ้งเตือนมีเสียงเมื่อมีคนคอมเมนต์/รีแอคโพสต์เรา (ในเครื่อง + Cloud watcher yuko_ntf_seen_<uid>)
- v2.146: GIS ใช้ Web client ID ของ Firebase (375277405735-mp0d…) ต้องเพิ่ม https://bakatoonclub.github.io ใน Authorized JavaScript origins ของ client นั้นถ้า GIS ใช้ไม่ได้
- v2.147: จัดการผู้ใช้ — hasPerm ให้เจ้าของ (Cloud ยืนยัน) ทุกสิทธิ์/แอดมิน Cloud ได้ isAdmin + บัญชีอีเมลเจ้าของ verified ได้แอดมินในเครื่องอัตโนมัติ
- v2.148: กันลบโพสต์/Story คนอื่น — isCloudStaff ต้อง deleteOthersPosts===true, Story ใช้ isCloudStaff แทน role ในเครื่อง (Rules ฝั่ง Cloud บังคับอยู่แล้ว)
- v2.149: ปิดบัญชีย้ายไปตั้งค่า (ยืนยัน 3 ขั้น #closeAcctModal) + adminLog ครอบคลุมลบโพสต์/คอมเมนต์/ประกาศโดยทีมงาน (แอดมินดูได้ 100 รายการ)
- v2.150: ติดตั้งลงหน้าจอ — คอมไม่ถาม, มือถือเลือก iOS/Android หรือกดทราบวิธีแล้ว (จำ 14 วัน)
- v2.151: หน้าต้อนรับ #welcomeGate ครอบทั้งแอปจนกว่าจะล็อกอิน/สมัคร
- v2.152: แสดงวันที่สร้างบัญชีในโปรไฟล์ตัวเอง (#pfOverviewRows) และโปรไฟล์สมาชิก (#mpJoined) — yukoJoinedText ซ่อนค่า createdAt ตั้งต้นของบัญชีเจ้าของ
- v2.153: ล็อกอิน Google ในเบราว์เซอร์ในแอป (Messenger/LINE/FB/IG/WebView) ตรวจจับแล้วให้เปิดใน Chrome/Safari (หน้า firebaseapp.com 'requested action is invalid' มาจากกรณีนี้)
- v2.154: ในเบราว์เซอร์ในแอป เพิ่มทางเลือกสมัคร/ล็อกอินด้วยอีเมลทันที (Google บล็อก webview เอง)
- v2.155: yukoIsInAppBrowser เช็ค document.referrer=android-app://… (Chrome Custom Tab จาก Messenger ที่ UA เหมือน Chrome)
- v2.156: อีเมลยืนยันจริงจาก Firebase (sendEmailVerification) ส่งอัตโนมัติหลังสมัคร + จากโปรไฟล์ แทน OTP/mailto เดิมที่ไม่เคยส่งจริง • ต้องตั้ง Templates ใน Firebase (ภาษาไทย/ผู้ส่ง) ถ้าต้องการ
- v2.157: ล็อกอิน Google บนมือถือเลิกใช้ signInWithPopup (หน้า firebaseapp.com ขึ้น 'requested action is invalid' ใน Custom Tab/Android) ใช้ GIS ตรง; คอมยังใช้ popup + fallback GIS
- v2.158: ระบบสมาชิกทุกเบราว์เซอร์: Firebase SDK มี CDN สำรอง (jsDelivr→gstatic→unpkg), สคริปต์ที่โหลดล้มเหลวถูกลบ, GIS โหลดซ้ำ, ข้อความแนะนำใช้อีเมลเมื่อ Google ถูกบล็อก; ทดสอบ UA 11 แบบ (Chrome/Edge/Opera/Samsung/Firefox/Safari/Messenger) สมัคร+ล็อกอินอีเมลผ่านหมด
- v2.159: แจ้งเตือน (มีเสียง) เฉพาะเจ้าของเมื่อมีรายงาน หรือแอดมิน/ผู้ดูแลคนอื่นแบน-ระงับ-ปลดโทษ (ตัวเฝ้า adminLog); ปลดแบนได้เฉพาะเจ้าของ (ฝั่งแอป — Rules ยังเปิดให้ admin เขียน roles ได้ ถ้าจะบังคับหลังบ้านต้องแก้ Rules)
- v2.160: Rules canModOver — แอดมิน/ผู้ดูแลลบโพสต์/คอมเมนต์/ประกาศของเจ้าของไม่ได้ (ต้องวาง Rules ใหม่ใน Firebase); signInWithGooglePopup บนมือถือเรียก GIS เอง (ครอบคลุมปุ่มผูกบัญชีในโปรไฟล์); cloud_test 118/118
- v2.161: ปุ่ม ⚖️ ดำเนินการ ในรายงาน (เจ้าของ/แอดมิน): ระงับ N นาที/ชม./วัน, แบนถาวร, ลบโพสต์, หรือไม่ทำอะไร → รายงานหายทันที (เจ้าของลบเอกสารจริง, แอดมินตั้งสถานะ); เทสต์ cloud ครอบคลุม
- v2.162: สมัครสมาชิกต้องเลือกวันเกิด (แสดงอายุ, <13 สมัครไม่ได้) เพศ จังหวัด + อาชีพ(ไม่บังคับ) เก็บใน user.about/aboutPrivacy/settings.userAge; บัญชี Google ใหม่ (needProfile) ติดหน้า #profGate ต้องกรอกก่อนใช้งาน; smoke/cloud test เติมช่องใหม่
- v2.163: Cosplay Hub ผลงาน/Photobook: แท็บ 🎬 ลงผลงาน (รูปเดี่ยว/อัลบั้ม ≤12 ไฟล์/คลิป ≤90s,50MB, เลือกปก ⭐, คลิปปกเล่นวน) เก็บที่ Firestore `cosworks` (Rules ใหม่ — ต้องวาง Rules) กดชื่อเจ้าของดูผลงานทั้งหมด ลบ/รายงานได้ (เจ้าของระบบถูกคุ้มครอง)
- v2.164: คลิปไม่ขึ้น Cloud: retry 3 ครั้ง + กู้จาก IndexedDB อัตโนมัติ (ทุก 90s/online/auth) + ป้ายสถานะ/ปุ่ม ลองอัปโหลดใหม่ (data-vretry); เสียงคลิปในฟีดเปิดเป็นค่าเริ่มต้น + ปุ่มลอยปิดเสียง (yuko_feed_sound); กันคลิปเด้งเมื่อฟีดวาดใหม่ (จำตำแหน่ง/เล่นต่อคลิปเดิม)
- v2.165: CSS การ์ดโพสต์นุ่ม เป็นมิตร (มุมมน เงานุ่ม รูป/คลิปโค้ง ปุ่มทรงเม็ดยา; ตัดเงาในเครื่องสเปกต่ำ)
- v2.166: ตัวเลือก 😂 คลิปนี้เป็นมีม (แท็ก มีม) + yukoInterest เรียนรู้ความสนใจจากเวลาหยุดดู (เก็บในเครื่อง; ปิดด้วย yuko_interest_off=1)
- v2.167: โพสต์ที่คนอื่นไม่เห็น — รหัสผ่านสมัคร ≥6 ตัว (Firebase บังคับ), แจ้ง/แก้การเชื่อม Cloud ใต้โพสต์ (yukoCloudFix), pushNow ไม่ข้าม mirrorPosts เมื่อ workspace พลาด, อัลบั้มขึ้น Cloud (mitems; Rules okMitems), รูปใหญ่ย่อแทนทิ้ง
- v2.168: ฟีดสดใหม่ก่อน (โพสต์ที่ยังไม่เคยเห็น ≤72 ชม. ใหม่→เก่า) แล้วค่อยตามความชอบ (dwell) — seen เก็บใน yuko_seen_posts_v1_<user>
- **Rules ใหม่ต้องวาง:** docs/firestore.rules.clean.txt (canModOver คุ้มครองเจ้าของ, cosworks, okMitems)
- v2.169: อัปเดตอัตโนมัติเมื่อว่าง (tryAutoUpdate) — รอถ้ามีงานค้าง/พิมพ์/อัปโหลด, สำรองร่างก่อนรีโหลด, กันลูป 5 นาที
- v2.170: โพสต์เปลี่ยนรูปโปรไฟล์/ปกของเพื่อนปักหมุดใน tier ใหม่ 72 ชม. + mirror ทันที (ยังไม่ทำธีมสี: tools/theme_v2_170.js ยังไม่ผูกแอป)
- v2.171: กดเข้าแจ้งเตือน=อ่านแล้ว (เลขกระดิ่งหาย) ไฮไลต์ 'ใหม่' คงไว้จนออกจากหน้า, แท็ก/กล่าวถึงเป็นสีเหลือง+ป้าย, แถบสีตามประเภท
- v2.172: ธีมสี yukoTheme (มืด/สว่าง/ตามเครื่อง/กำหนดเอง + สีเน้น) CSS override ใน head, เมนูซ้าย 🎨 ธีมและสี; ตรวจด้วยภาพ (build Tailwind CLI ใน scratchpad)
- ⚠️ Cloudinary: preset yuko_unsigned 'not found' (ทดสอบจริงแล้ว) — พี่แบงค์ต้องสร้าง preset แบบ Unsigned ใน dashboard
- v2.173: คอมเมนต์ใหม่ (บับเบิล+✔️+ยศ+แคปซูล) ทั้งคอมเมนต์ local และ Cloud; แจ้งเตือนเมื่อยศ/สิทธิ์ถูกเปลี่ยน (notifyRoleChange) — ยังไม่ได้ทดสอบข้ามเครื่องจริง
- v2.174: รับเพื่อนไม่ได้ (permission-denied) → fallback: เป็นเพื่อนแล้ว=สำเร็จ / ไม่มีคำขอบน Cloud=ส่งคำขอกลับ (สาเหตุหนึ่ง: update เอกสารที่ไม่มีอยู่ถูก Rules ปฏิเสธ)
- v2.175: แท็ก 🛒 ขายของ (โพสต์ปกติ ไม่ทำ marketplace แยก) + ปุ่มกรอง
- v2.176: ออนไลน์จริง (users/{uid}.ls heartbeat 90วิ, ซ่อน=-1, pull เพื่อน 60วิ, ออฟไลน์>4นาที + 'ใช้งานเมื่อ…'); แก้ ✔️/ยศซ้ำในคอมเมนต์; Rules users size<32 (วางใหม่ได้ ไม่บังคับ)
- v2.177: เรียนรู้ความสนใจแรงขึ้น (ถูกใจ/คอมเมนต์/บันทึก/แชร์ = สัญญาณแรง, เลื่อนผ่านเร็ว = ลดเล็กน้อย) + ปุ่ม 🎯 ฟีดของคุณ (ดู/ปิด/ล้างสิ่งที่เรียนรู้)
- v2.178: 18+ (ติ๊ก 🔞 เฉพาะผู้ใหญ่; อายุจาก settings.dobSignup ล็อกตอนสมัคร; <18/ไม่ทราบอายุ ไม่เห็น+ไม่รับโพสต์; ผู้ใหญ่ต้องกดยืนยันก่อนดู) + สาย/ด้อม (สมัคร/โพสต์/โปรไฟล์, mirror ไป Cloud). ข้อจำกัด: พึ่งผู้โพสต์ติ๊กเอง+รายงาน, สตอรี่/แชท/ผลงานคอสเพลย์ยังไม่มีป้าย 18+, ตรวจอายุจริงต้องใช้ eKYC
- v2.179: รีแอค/ตอบกลับคอมเมนต์ (cloud: creacts + parent) + กล่องแจ้งเตือนข้ามเครื่อง inbox/{uid}/items (ถูกใจ/คอมเมนต์/ตอบ/รีแอค/@กล่าวถึง) — ต้องวาง Rules ใหม่ (docs/firestore.rules.clean.txt) ; อีเมลแจ้งเตือนทำไม่ได้ฝั่งแอปล้วน (ต้องมี Cloud Functions)
- v2.180: ลบโพสต์/คลิปไม่ถูกบล็อกด้วยการลบไฟล์ Cloud — ไฟล์เข้าคิว (yuko_cld_delq_v1) ลองใหม่เบื้องหลัง; อัปโหลดวิดีโอเข้า yuko/video/<uid>; Worker เพิ่ม op:'pid' (ต้อง redeploy Worker) ⚠ ตั้ง Incoming transformation ของ preset เพื่อบีบไฟล์ต้นฉบับ
- v2.181: เปลี่ยนรูปโปรไฟล์/ปก → แผ่นถามแคปชัน (ไม่บังคับ/เลือกไม่แชร์ได้); ไม่มีแคปชัน = การ์ดสวย สรรพนาม คุณ/เธอ/เขา (pcAsk, pcAutoOf, pcCardHtml)
- v2.182: หน้า เพื่อน & สมาชิก ดีไซน์ใหม่ (เพื่อนร่วมกัน N คน + สมาชิกตั้งแต่, ไม่โชว์ @username, ปุ่ม เพิ่มเพื่อน/ลบ ใช้ dismissedPymkIds ร่วมกับ PYMK)
- v2.183: ช่องโพสต์ซ่อนตัวเลือกจนกว่าจะพิมพ์/แนบสื่อ; แผง feedAudPanel การ์ด ทั่วไป/18+ (มี ✓) + คำเตือนใครเห็นบ้าง
- v2.184: เปลี่ยนชื่อเป็น RealWorld (โลโก้ .rw-logo ตัวหนาสีขาว; คง Drive folder 'Yuko OS Media'/key เดิม); ข้อกำหนด+PDPA 16 หมวด (TERMS_VERSION 2026-12-20.2) ยอมรับตั้งแต่สมัคร, ยอมรับแล้วปุ่มหาย, ไม่ยอมรับ=ล็อกฟีเจอร์ (rwNeedTerms); ประวัติอัปเดตแยกหมวด+วิธีใช้ (field how); แก้ ✕ โปรไฟล์ไม่ยอมออก
- v2.185: ไลฟ์สดของเราเอง (WebRTC host→viewer ≤8 คน, สัญญาณ Firestore lives/{hid}/sig+ice, แชต/รีแอค/สติกเกอร์/แตะจอส่งหัวใจ, แถบ 🔴 LIVE บนฟีด) ⚠ ต้องวาง Rules ใหม่ (lives); คนที่คุณอาจรู้จักซ่อนเพื่อนแล้ว + ปุ่มเพิ่มเพื่อน/ติดตาม (friendAdd, field fa); ติดต่อผู้พัฒนาในแอป; โลโก้โค้งมน; cloud_test 146/146
- v2.185.1: migrate ชื่อ persona เก่า Yuko OS → RealWorld (ผู้ใช้เดิมที่เก็บชื่อไว้ใน settings)
- v2.185.2: การ์ด PYMK เหลือชื่อ+เพื่อนร่วมกัน+เพิ่มเพื่อน/ติดตาม+ลบ
- v2.186: หลอดอัปโหลดสวย (cldPill) + พลุเมื่อสำเร็จ (rwUpDone) ไม่ใช้ toast; การ์ดส่งรายงาน error ถึงแอดมิน (rwErrCard → feedback bug)
- v2.187: ไลฟ์แตะสองทีสลับกล้อง + เลือกเลนส์/ซูม + โปรไฟล์เครื่อง low/mid/high (ถามครั้งเดียว) จำกัดบิตเรต/จำนวนคนดู
- v2.187.1: โลโก้ RealWorld แตะเด้งดึ๋ง ครบ 5 ครั้งเวทมนตร์+เสียงปิ๊ง
- v2.187.2: อัปเดตเวอร์ชัน → แอดมินเปิดประวัติอัตโนมัติ, ผู้ใช้ทั่วไปเห็นแค่ป๊อบอัพล่าง (rwUpdPop); ดูประวัติจากเมนูซ้ายได้ทุกคน
- v2.187.4: PDPA อีเมล: ไม่ฝังใน authorEmail ของโพสต์, ค้นหา mask อีเมล
- v2.188: ตอบ Story/โน้ต — เพื่อน→แชตทันที, ไม่ใช่เพื่อน→คำขอ (inbox sreply + เสียง) ต้องวาง Rules ใหม่
- v2.188.1: แก้กล้องไลฟ์ครอป/ซูมเกิน (aspectRatio ตามเซนเซอร์, รีเซ็ตซูม, object-contain) + รายงานบั๊กกล้องพร้อมรุ่นเครื่อง
- v2.188.2: ซ่อน @username/อีเมลบนหน้าโปรไฟล์+ไทม์ไลน์
- Worker yuko-media-app deploy แล้ว (op:'pid' v2.180) ผ่าน Cloudflare API token; secrets CLD_KEY/CLD_SECRET/OWNER_EMAIL มีอยู่แล้ว
- v2.189: ไลฟ์เลือก อัตโนมัติ/720p/1080p, บิตเรตสูงขึ้น, ลดความละเอียดอัตโนมัติเมื่อกระตุก, iOS อย่างน้อย mid
- v2.190: กดแท็บซ้ำ=รีเฟรช; เอฟเฟกต์คอมเมนต์/ตอบ/โพสต์ (สั่น+เสียง+ประกาย) + เลื่อนกลับมาที่โพสต์
- v2.191: กลุ่ม: ตั้งค่า (รูป/ปก/ชื่อ/เปิดปิด), ชวนเพื่อน, ผู้ดูแล; ไทม์ไลน์: วงแหวน Story + ปุ่มดู Story ของฉัน
- v2.192: เมนูซ้ายมินิมอล (กริด 3 คอลัมน์ + 3 หมวดพับ), เพิ่มกลุ่ม/ประวัติอัปเดต, ซ่อน @username
- v2.193: ไลฟ์: ป้ายกำลังไลฟ์บนไทม์ไลน์/โปรไฟล์, เลนส์เสถียร+ซูมสมูท(บีบนิ้ว), ขอยินยอมก่อนเข้ากล้อง/ไมค์ทุกครั้ง, บันทึกย้อนหลังโพสต์ให้เอง
- v2.193.1: เมนูซ้าย: ถอดแชต Gemini ใช้ผู้ช่วยอัจฉริยะ (yukoAssistant) แทน; ไลฟ์แบบเซิร์ฟเวอร์กลาง (Stream/LiveKit) เป็นแผนถัดไป
- v2.194: กระดิ่งไม่รวมแชต; คุณพลาดสาย+โทรกลับ; หน้าสายเรียกเข้าใหม่
- v2.195: แชตใหม่ (เด้ง/รีแอค/แก้ไข/อ่านแล้ว) — ต้องวาง Rules ใหม่ (chats update)
- v2.196: ผู้ช่วยอัจฉริยะค้นหาทุกอย่าง + จำไว้ + เรียนรู้ตัวเลือกที่เคยกด
- v2.197: ยินยอมข้อมูลเครื่องชัดเจน (ข้อกำหนด 10ก. v.3), devices/{uid} + config/perf, สถิติแอดมิน, โหมดประหยัด; ไม่ยินยอม=ไลฟ์ไม่ได้ — ต้องวาง Rules ใหม่
- v2.198: ปุ่มไลก์ปุ่มเดียว แตะ=ไลก์ กดค้าง=เลือกอารมณ์ + เวทมนตร์/เสียง (rwRx)
- v2.199: ดูรายชื่อคนรีแอค + ยอด/รายละเอียดแชร์ (rwWho)
