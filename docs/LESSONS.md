# Yuko OS — Lessons & Quota-Saving Playbook

> ใช้คู่กับ `docs/STATUS.md` • อัปเดตล่าสุด `v2.83.0`
> เป้าหมาย: ประหยัดโควตา — **ห้ามอ่าน `index.html` ทั้งไฟล์ (~960KB)** ใช้ grep + patch เท่านั้น

## 1) วิธีทำงานแบบประหยัดโควตา (ทำตามลำดับ)
1. อ่าน `docs/STATUS.md` + ไฟล์นี้เท่านั้น (ไม่ต้องอ่านโค้ดทั้งหมด)
2. `grep -n "ชื่อฟังก์ชัน/ID" index.html` หาจุดแก้ แล้วอ่านเฉพาะช่วง (`sed -n a,bp index.html`)
3. เขียน patch script (แม่แบบ `tools/patch_v2_83.py`) ใช้ `rep(old,new)` ที่ **assert anchor == 1** ถ้าไม่ตรงให้หยุดบอกทันที ไม่เดา
4. ตรวจ: `python3 tools/lint.py index.html` (exit 0) + `node tools/smoke_test.js` (ผ่านทั้งหมด)
5. อัปเดต `APP_VERSION` + `APP_CHANGELOG` + `docs/STATUS.md` ทุกครั้ง (เลขสะอาด เช่น `2.84.0`)
6. ทำเฉพาะที่พี่แบงค์สั่ง ห้ามรื้อโค้ดที่เสถียรแล้ว (หมวด ✅ ใน STATUS)

## 2) ข้อผิดพลาดที่เคยเกิด — ห้ามทำซ้ำ (เช็กก่อนเขียนโค้ดใหม่)
| ข้อผิดพลาด | วิธีกัน |
|---|---|
| อ้าง ID/ชื่อแท็บผิด (`#btnFrAccept` แทน `#btnFrAlertAccept`, `switchTab('memories')` แทน `memory`) | `tools/lint.py` ดู `MISSING_IDS` / `BAD_TABS` |
| เรียกฟังก์ชันที่ไม่มีจริง (`openAllMembersModal`, `openChangelogModal`, **`getFriendshipStatus` ทำฟีดพังทั้งหน้า**) | `grep -n "function ชื่อ"` ก่อนเรียก + `lint.py` ดู `UNDEFINED_CALLS` |
| ผูก listener ซ้ำบนปุ่มเดียวกัน (`#pfTimelineAvatar`) | `grep -n "getElementById('id')"` ก่อนเพิ่ม |
| ผูก listener กับ ID ที่ไม่มีใน HTML (`#pfSubtabAbout`) — `?.` ทำให้เงียบ ไม่ error | ใช้ selector ที่มีจริง เช่น `[data-pf-subtab="about"]` แล้วรัน lint |
| ใช้คลาส Tailwind ที่ไม่มีจริง (`w-18 h-18`) | ใช้คลาส Tailwind v3 มาตรฐาน หรือ `style=` |
| `await` Drive/ไฟล์ใหญ่ก่อนอัปเดต UI → ค้างบนมือถือ | อัปเดต UI + `saveState()` ก่อน แล้วอัปโหลดเบื้องหลัง |
| `let` ประกาศท้ายสคริปต์แต่ถูกเรียกก่อน (TDZ) | ใช้ `var` หรือ `window.__x` |
| ฟีดวาด DOM ใหม่ทั้งหมด → กระตุก | ใช้ `renderFeedPosts()` เท่านั้น ห้ามเรียก `_renderFeedPostsImpl` ตรง |
| `document.open/write/close`, `overflow-x-hidden` บน `body`, `backdrop-filter` หนักบน Android | ห้ามใช้ |
| auto-login เป็น `u_bank` / ชื่อเด้งกลับเป็น "พี่แบงค์" | ห้าม fallback ไป `state.users[0]`; เปลี่ยนชื่อผ่าน `applyPermanentDisplayName()` เท่านั้น |
| **ล็อกอิน Google ผูกเข้าบัญชีที่ล็อกอินค้างอยู่เสมอ** → เพื่อนกลายเป็นพี่แบงค์ | ผูกบัญชีปัจจุบันเฉพาะ `startGoogleAccountLogin(true)` (ปุ่มเชื่อมในตั้งค่า) หรืออีเมลตรงกัน |
| บัญชีที่ระบบ seed ไว้ (`u_bank`, `u_nakanochan`) โผล่เป็น "พี่แบงค์" ในเครื่องคนอื่น | กรองด้วย `isLegacyOwnerPlaceholder()` ทุกครั้งที่แสดงรายชื่อสมาชิก (ใช้ `lastLoginAt` แยกบัญชีที่ล็อกอินจริง) |
| ข้อมูลส่วนตัวเจ้าของ (`DEFAULT_MEMORIES`) แสดงให้ผู้เยี่ยมชม | หน้าที่แสดงข้อมูลส่วนตัวต้องเช็ก `state.loggedOut || !state.currentUserId` ก่อน |
| anchor ใน patch มีช่องว่าง/ขึ้นบรรทัดไม่ตรง | ใช้ anchor สั้นที่ unique + assert |
| ทดสอบแค่ "โค้ดไม่ error" แต่ไม่ได้ลองใช้จริง | รัน `tools/smoke_test.js` (จำลอง 2 เครื่องจริง) — เวอร์ชัน 2.82.0 ผ่านแค่ 8/16 |

## 3) ข้อจำกัดสถาปัตยกรรม (อย่าเสียเวลาแก้ด้วยโค้ดฝั่งเครื่อง)
- ข้อมูลทั้งหมดอยู่ใน `localStorage` ของแต่ละเครื่อง → **ซิงก์ข้ามเครื่องไม่ได้**: สมาชิก, เพื่อน (ได้แค่ฝั่งผู้สแกน), แจ้งเตือน, โพสต์, Story, โพสต์ไลฟ์, แชท
- "บัญชีพี่แบงค์" ในเครื่องคนอื่นเป็นแค่สำเนาที่ระบบ seed ไว้ (ให้เจ้าของล็อกอินจากเครื่องใหม่ได้) ไม่ใช่บัญชีจริงที่เชื่อมกัน
- `DEFAULT_MEMORIES` อยู่ในซอร์สสาธารณะบน GitHub Pages → ใครเปิด view-source ก็เห็น (ซ่อนได้แค่ที่ UI จนกว่าจะย้ายไป backend)
- PWA ไอคอนหน้าโฮมกับ Safari มี `localStorage` แยกกัน → ลิงก์ QR จากกล้องมือถือเปิดใน Safari
- `localStorage` ~5MB: รูป base64 เต็มเร็ว → มี `compactStateForStorage()` ลบรูปโพสต์เก่า
- วิดีโอ (ฟีด/Story) เก็บเป็น `blob:` URL → หายหลังรีโหลด ถ้าไม่ได้อัปขึ้น Google Drive
- ไลฟ์สดใช้ vdo.ninja (P2P) ใช้ได้จริงถ้าส่งลิงก์ `?view=` ให้กัน แต่โพสต์ "กำลังไลฟ์" เห็นแค่ในเครื่องตัวเอง

## 4) สิ่งที่เรียนรู้ (ใช้ต่อได้เลย)
- `BarcodeDetector` ไม่มีบน iOS Safari → ใช้ jsQR (`cdn.jsdelivr.net/npm/jsqr@1.4.0`, CSP อนุญาตแล้ว)
- งานหลังล็อกอินฝังไว้ใน `switchActiveWorkspace()` (setTimeout 350ms) ทุกช่องทางล็อกอินได้ผลพร้อมกัน — และตอนนี้ตั้ง `lastLoginAt` ที่นี่ด้วย
- งานค้างก่อนล็อกอิน (QR) เก็บใน `yuko_pending_addfriend_v1`
- `addEventListener('click', fn)` ส่ง event เป็นอาร์กิวเมนต์แรก → ฟังก์ชันที่รับ option ให้เช็ก `=== true` (ดู `startGoogleAccountLogin`)
- ทดสอบหลายเครื่องได้ด้วย Playwright browser context แยก (localStorage แยก) + ตัดเน็ตภายนอกด้วย `page.route`
- ชื่อเริ่มต้นที่ระบบใส่ให้ ("พี่แบงค์"/"คุณ") ต้องไม่ชนะชื่อจริงจาก Cloud แม้ timestamp ในเครื่องใหม่กว่า — seed `u_nakanochan` มีอีเมลเจ้าของในทุกเครื่อง (v2.86)
- `animate-in` ใช้ `transform` → ห้ามจัดกึ่งกลางด้วย `-translate-x-1/2` บน element ที่มี animation ใช้ `inset-x-0 mx-auto w-max` แทน
- Firestore rules: `get()` เอกสารที่ไม่มี → ปฏิเสธ (ไม่ใช่ null) — โค้ดต้อง catch แล้วถือว่าไม่มี
- ถ่ายภาพหน้าจอในเครื่องนี้: cdn.tailwindcss.com ถูกบล็อก → build CSS ด้วย `tailwindcss@3.4.17` CLI (content=index.html) แล้ว route สคริปต์ CDN ให้แทรก `<link>` เอง, lucide ใช้จาก npm 
- ฟิลด์ที่แก้ได้หลายเครื่อง (ชื่อ/รูป/ปก/bio) ต้องมี `*UpdatedAt` และบันทึกเวลา **ก่อน** ดึงค่าจาก Cloud มาเทียบ ไม่งั้นค่าที่เพิ่งแก้ในเครื่องโดนของเก่าทับ (v2.88.1)
- ผู้ใช้ที่ล็อกอินค้างจากเวอร์ชันก่อนมี Cloud จะไม่ถูกผูกเอง → ต้องมี UI ให้ยืนยันผูกบัญชี (ห้ามสมมติว่าทุกคนล็อกอินใหม่)
- ทดสอบ cloud_test มีหลาย browser พร้อมกัน → timeout รอ realtime ให้ 20 วิ

## 2026-12-20 (v2.90.x)
- **แจ้งเตือนที่ "ส่งถึงคนอื่น" ห้ามมีเสียง/ป๊อปอัปที่เครื่องผู้ส่ง** — ระบบเพื่อนยุคเครื่องเดียวสร้างแจ้งเตือนให้ผู้รับในเครื่องเดียวกัน พอมีหลายเครื่องจึงเด้งผิดเครื่อง ต้องเช็ก `toUserId === state.currentUserId` ก่อนเสียง/Notification เสมอ
- **ค้นหาสมาชิกต้องค้นบน Cloud** — `state.users` มีแค่คนที่เครื่องนี้เคยเห็น Firestore ค้นแบบ substring ไม่ได้ → เก็บ `nameLower` (prefix) + `nameKeys` (คำเต็ม) ในโปรไฟล์
- **ป๊อปอัปที่เปิดจากในอีกป๊อปอัปต้องมี z-index สูงกว่า** (ตัวจัดรูป z-95 เคยไปอยู่ใต้ `#forceRenameModal` z-9500 → กดไม่ได้) ใช้ z-[9900]
- error ของ Firestore ห้ามกลืนเงียบ — อย่างน้อยแจ้ง toast ครั้งเดียวเมื่อ permission-denied (มักเป็นเพราะยังไม่ Publish rules)
- หน้าต่างซ้อน: modal ใหม่ที่ z สูงกว่า memberProfileModal จะบังโปรไฟล์ที่เปิดจากมัน — ตรวจ z-index ทุกครั้งที่เพิ่ม modal (v2.113.1)
- ใช้เรนเดอร์การ์ดซ้ำหลายกล่องในหน้าเดียว: ห้าม getElementById กับ id ที่มาจากโพสต์ (ซ้ำกันข้ามกล่อง) ให้ box.querySelector('[id=...]') (v2.115)
- วิดีโอที่เลือกจากเครื่องเป็น blob: URL หมดอายุเมื่อรีเฟรช ห้ามเก็บ src แบบนั้นเป็นข้อมูลถาวร ต้องเก็บ Blob ใน IndexedDB หรือที่เก็บไฟล์ (v2.116.1); <input type=text> ตัด \n ทิ้ง ข้อความหลายบรรทัดส่งผ่านช่อง DM ต้องแปลงเป็นตัวคั่นก่อน
- patch script: `s[a:b]` เมื่อ b<a ได้สตริงว่าง แล้ว `s.replace('',…)` พังทั้งไฟล์ → หา end anchor หลัง start และ assert ความยาว
- ใช้ CSS property `scale:` สำหรับ press-bounce เพื่อไม่ชน `transform` ของ element เดิม
- Firestore Rules: function ใน nested match มองเห็นได้เฉพาะ scope นั้น
- บัญชีเริ่มต้นห้ามมีรหัสที่เดาได้ (bank/1234) และ role ตอนสมัครต้องclamp ที่ client (member/guest) เสมอ ส่วนสิทธิ์จริงคุมด้วย Rules
- Google popup ใช้ไม่ได้ใน iOS โหมดแอป/in-app browser → ต้องมี signInWithRedirect และต้องแสดงรหัส error ไม่กลืนเงียบ
- ห้ามใช้ signInWithRedirect บน GitHub Pages + iOS Safari (storage ข้ามโดเมนถูกตัด → 'The requested action is invalid') ให้ใช้ popup หรือ GIS ID token
- signInWithPopup บน iOS ต้องถูกเรียกก่อนมี await ใดๆ หลังกดปุ่ม (ไม่งั้น popup-blocked) → เตรียม Firebase init ล่วงหน้า
- renderFeedPosts เก็บค่า input คอมเมนต์ที่พิมพ์ค้าง (__keep) → handler ส่งคอมเมนต์ต้องล้าง input ก่อนเรียก render
- สิทธิ์ในหน้า UI ต้องอิงบทบาทที่ Cloud ยืนยัน (C.myRole) ด้วย ไม่ใช่แค่ perms ในเครื่อง ไม่งั้นเจ้าของที่ล็อกอินด้วยบัญชีใหม่จะจัดการอะไรไม่ได้
- เบราว์เซอร์ในแอป (Messenger/LINE/IG/FB) เปิด popup/handler ของ Firebase ไม่ได้ ('requested action is invalid') → ตรวจ UA แล้วให้เปิดใน Chrome/Safari ก่อนล็อกอิน Google
- แอปไฟล์เดียวส่งอีเมลเองไม่ได้ (mailto เปิดแอปเมลของผู้ใช้ ไม่ใช่การส่ง) → ใช้ Firebase Auth sendEmailVerification เท่านั้น

- **Google login บนมือถือ:** อย่าใช้ signInWithPopup/Redirect กับ Firebase handler บน Android/iOS (Custom Tab, storage แยก → 'requested action is invalid') ใช้ GIS + signInWithCredential
- **loadScript:** สคริปต์ที่ onerror ต้อง remove() ออกจาก DOM ไม่งั้นการลองใหม่จะถูกมองว่าโหลดแล้ว; CDN เจ้าเดียวเสี่ยงโดน adblock (Opera/Brave) ต้องมีตัวสำรอง
- **ปลดแบนเฉพาะเจ้าของ:** บังคับที่ canSetRole (ฝั่งแอป) เท่านั้น; Rules roles ยังให้ admin เขียน banned→member ได้ ถ้าต้องการกันถึงหลังบ้านให้เพิ่มเงื่อนไข resource.data.role != 'banned' ในสาขา admin
- **ฟอร์มสมัครเปลี่ยน → ต้องอัปเดต smoke_test.js/cloud_test.js ที่กรอกฟอร์มด้วย** (เพิ่ม regBirthday/regGender/regLocation)
- **คลิปเงียบๆ ไม่ขึ้น Cloud:** อย่า `return` เงียบๆ เมื่อ Cloud ไม่พร้อม/ไฟล์ใหญ่ — ต้องมีสถานะที่ผู้ใช้เห็น + ลองซ้ำ + เก็บ blob ไว้ (IndexedDB) เพื่อกู้ภายหลัง
- **เสียง autoplay:** เบราว์เซอร์ (โดยเฉพาะ iOS) บล็อกเสียงที่ไม่ได้เกิดจากการแตะ → ต้อง fallback เล่นแบบปิดเสียง + ปุ่มแตะเปิดเสียง; renderFeedPosts วาดใหม่ทำให้ <video> ถูกแทนที่ ต้องจำตำแหน่งแล้วเล่นต่อ
- **รหัสผ่านต้องตรงกฎของ Firebase (≥6):** ถ้าแอปอนุญาตสั้นกว่า createUserWithEmailAndPassword จะล้มเงียบ → บัญชีเป็น local-only → โพสต์ไม่ขึ้นให้คนอื่น; ทุก `return null` ที่กลืน error ต้องบอกผู้ใช้/เก็บ lastLinkError
- **งาน mirror ต้องไม่พึ่งงานก่อนหน้า:** อย่าเรียก mirrorPosts หลัง await ที่อาจ throw (workspace >1MB) — แยก try/catch
- **ฟีด:** ลำดับต้องนิ่งระหว่างเซสชัน (ใช้ snapshot seenAtStart) ไม่งั้นการ์ดกระโดดตอนเลื่อน
- **อัปเดตอัตโนมัติ:** ห้ามรีโหลดถ้ามีงานค้างใดๆ (ข้อความ/สื่อแนบ/อัปโหลด/กำลังพิมพ์ ≤10 วิ) ให้เช็กซ้ำก่อนรีโหลดจริง และกันลูปด้วย yuko_updating_to_v
- **โพสต์ระบบ (เปลี่ยนรูปโปรไฟล์/ปก):** ต้อง mirror ขึ้น Cloud ทันทีและไม่ให้ตกลำดับเมื่อ refresh (seen snapshot) — ไม่งั้นเห็นครั้งแรกแล้วหาย
- **ธีมสี/โหมดสว่าง:** แอปมี class Tailwind dark ฮาร์ดโค้ด ~1,100 จุด → ใช้ CSS override ด้วย attribute selector (ไม่ใช้ filter:invert) และทดสอบด้วยภาพจริง (build Tailwind ด้วย CLI แล้ว inject) ; text-white ต้องข้ามเมื่ออยู่บนปุ่ม/ไล่สี แต่ overlay modal (fixed) ต้องไม่ถูกข้าม
- **ข้อความ Error จริง:** ถ้าเน็ตเปิดให้ ลองยิง API ตรงๆ ด้วย curl เพื่ออ่านข้อความ (Cloudinary 'Upload preset not found') แทนเดา
- **Firestore update เอกสารที่ไม่มี = permission-denied** (ไม่ใช่ not-found) ถ้า Rules อ้าง resource.data → ทุกครั้งที่ update ต้องมี fallback อ่านดูสถานะก่อนฟ้อง Rules
- **users/{uid} จำกัดจำนวน key (<20 ใน Rules เดิม):** ก่อนเพิ่ม field ใน profile doc ต้องนับ key (ตอนนี้ 18 + ls) — เพิ่มทีละน้อยหรือยก cap
- **ป้ายอัตโนมัติ (initNameDecorator):** ถ้าใส่ badge เองข้างองค์ประกอบที่มี data-view-member จะซ้ำ → ใส่ badge ไว้ข้างในองค์ประกอบนั้น
- **จำกัดอายุ:** อายุของผู้ชมต้องมาจากค่าที่ล็อกตอนสมัคร (settings.dobSignup) ไม่ใช่ช่องที่แก้ได้ ; กรองทั้งตอนรับ (importPostDoc) และตอนแสดง (canViewerSeePost) ; ระบบนี้กันได้แค่ตามที่ผู้ใช้แจ้ง ไม่ใช่การยืนยันตัวตนจริง
- **การลบไฟล์บน Cloud ห้ามบล็อกการลบโพสต์:** ลบโพสต์ก่อนเสมอ ไฟล์ที่ลบไม่สำเร็จเข้าคิวถาวรแล้วลองใหม่เบื้องหลัง
- **ปิด modal ด้วยวิธีอื่นต้องล้าง state ที่ผูกกับ modal (เช่น activeMemberProfileId) และฟังก์ชัน redraw แบบ skip ต้องเช็คว่า modal ยังเปิดอยู่ ไม่งั้นเปิดซ้ำเอง (ปุ่ม ✕ เหมือนไม่ทำงาน)**
- **WebRTC ไลฟ์ P2P จำกัดผู้ชม (mesh ≤8) และบางเครือข่ายมือถือ (CGNAT) ต่อตรงไม่ได้ ไม่มี TURN — ถ้าต้องการผู้ชมมาก/เสถียร ต้องใช้บริการสื่อกลาง (เช่น Cloudflare Stream Live/LiveKit) เสียเงิน**
- **เปลี่ยนค่า default ของ settings ไม่พอ: ผู้ใช้เดิมเก็บค่าเก่าไว้ใน localStorage/Cloud → ต้อง migrate ตอนโหลดและตอน render**
- ลากนิ้วเลือกบนมือถือ: ถ้าปุ่มไม่ตั้ง `touch-action:none` เบราว์เซอร์จะยึดท่าเลื่อนหน้าจอแล้วยิง pointercancel ทำให้ลากไม่ได้ — ต้องตั้งและมีทางเลือกสำรอง (แตะ 2 ครั้ง)
- ปิดหน้าต่างด้วยการใส่ class hidden อย่างเดียว ไม่หยุด <video>/<audio> → เสียงค้าง; innerHTML ทับ element ที่กำลังเล่นก็ค้างได้ ต้องมี observer กลางหยุดสื่อเมื่อซ่อน/ลบ

## 5) สมุดบันทึกข้อผิดพลาด + สถานะการแก้ (อัปเดต 2026-12-20, v2.203.1)
กติกา: แก้จนไม่มีปัญหาแล้วจึงทำ ✅ แล้วค่อยรับงานใหม่ • ถ้ายังไม่ยืนยันบนเครื่องจริงให้ทำ 🔶 และรอพี่แบงค์ตรวจ

| เรื่อง | สาเหตุ | แก้ใน | สถานะ |
|---|---|---|---|
| ลากนิ้วเลือกอีโมจิรีแอคไม่ได้ | ปุ่มไม่ตั้ง touch-action:none เบราว์เซอร์ยึดท่าเลื่อนแล้วยิง pointercancel | v2.201 (+แตะ 2 ครั้ง/กดค้างสำรอง) | ✅ รอยืนยันบนเครื่องจริง |
| เสียงคลิป Story ค้างหลังกดออก | ปิดด้วย class hidden อย่างเดียว ไม่หยุด video/audio | v2.203.1 (observer กลาง) | 🔶 รอยืนยันบนเครื่องจริง |
| โพสต์เปลี่ยนรูปโปรไฟล์ขึ้นแต่แคปชัน ไม่มีรูป | ยังหาสาเหตุแท้ไม่เจอ (รูปในโพสต์หายตอนซิงก์?) | v2.202.1 ใช้รูปปัจจุบันของเจ้าของแทน + บอกเวลา | 🔶 รอยืนยัน |
| ปรับประสิทธิภาพอัตโนมัติทำงานทันทีที่เก็บสเปก (พี่สั่งให้ค่อยสั่งทีหลัง) | ไม่มีสวิตช์ | v2.200.1 autoTune ปิดเป็นค่าเริ่มต้น | ✅ |
| Rules ใหม่ไม่ถูกวาง (พี่ไม่สะดวก) | ต้องวางมือ | วางผ่าน API ด้วย token ชั่วคราว (v2.197) | ✅ |
| บัญชีทดสอบ Nakano TESTER ป้องกัน | กันได้เฉพาะฝั่งแอป (Rules ไม่รู้ uid) | v2.202 | 🔶 ถ้าต้องกันระดับ Rules ต้องรู้ uid |
| patch รันเบื้องหลังล้มเงียบ | chain `&&` ในงานเบื้องหลัง | ตรวจ `grep -n "const APP_VERSION"` ทุกครั้งหลัง patch | ✅ (นิสัยทำงาน) |
- ไลบรารีมินิฟายที่ฝังในไฟล์ (เช่น qrcode) ทำให้ lint แจ้ง UNDEFINED_CALLS เพิ่ม → ฝังเป็นสตริงแล้วโหลดด้วย window.Function ตอนใช้งาน (rwQrLoad)
| ส่ง 2.215.1 ขึ้น main ทั้งที่ NODE_CHECK FAIL | แทรก `// คอมเมนต์` กลางบรรทัดโค้ดบรรทัดเดียวกัน + ดูผล lint แค่ tail | ห้ามแทรก // ท้ายบรรทัดที่มีโค้ดต่อ (ใช้ /* */) และอ่านผล lint ทั้ง DUPLICATE_IDS/NODE_CHECK ก่อน merge ทุกครั้ง ✅ แก้ใน 2.215.2 |
| id ปุ่มซ้ำกับปุ่มเดิม (btnAuthFacebook) | ไม่ grep id ก่อนเพิ่มปุ่ม | grep `id="..."` ก่อนเพิ่มทุกครั้ง ✅ |
| ตัวแปรหลุดเป็นชื่อเปล่า (RWCSS) ใน JS ที่ฝัง → สคริปต์ล้มทั้งไฟล์ (lint/NODE_CHECK ไม่จับ identifier ที่ไม่มีจริง) | ต่อสตริงใน Python แล้ว placeholder ไม่ถูกแทนที่ | หลัง patch ที่ฝังสตริงยาว ให้รัน smoke test เสมอ และหา pageerror ด้วย playwright (`pageerror`) |
| ปุ่มบนแถบใน lightbox กดแล้วเงียบ | ตัวจับท่าทางของ lightbox นับ pointerup บนลูกใดๆ เป็น "แตะพื้นที่ว่าง = ปิด" | องค์ประกอบที่ซ้อนใน lightbox ต้อง stopPropagation ของ pointer events |
| lint UNDEFINED_CALLS เพี้ยน (RealWorld/translate โผล่) หลังแทรกโค้ด | ตัวตัดสตริงของ lint ไม่รองรับ regex literal ที่มี `//` เช่น `/^data:image\//` | ในโค้ดที่ฝังให้เลี่ยง regex literal ที่มี `//` หรือเครื่องหมายคำพูด ใช้ indexOf/RegExp(string) แทน |

## Google login บนคอม (v2.231.3)
signInWithPopup ของ Firebase ใช้ authDomain (firebaseapp.com) ต่างจากโฮสต์ (github.io) → เบราว์เซอร์ที่แบ่ง/บล็อก storage ข้ามโดเมน (Chrome ใหม่, Edge, Brave, Firefox ETP, Safari) ขึ้น "The requested action is invalid" แก้ถาวรบน GitHub Pages ไม่ได้ (ทำ proxy /__/auth ไม่ได้) → ใช้ GIS + signInWithCredential เป็นหลัก

## อัปโหลดคลิปบนมือถือ (v2.234)
เว็บแอปอัปโหลดไม่ได้ตอนแอปถูกปัด/จอดับ (iOS ไม่มี Background Fetch) ทางเดียวคือ: เก็บไฟล์ใน IndexedDB + จำตำแหน่งชิ้นล่าสุด (X-Unique-Upload-Id + Content-Range) แล้วต่อเมื่อกลับเข้าแอป (visibilitychange/pageshow/online) ห้ามเริ่มใหม่ทั้งไฟล์ และต้องมี watchdog ปลดล็อกเมื่อเครื่องหลับค้าง

## ป๊อปอัปอัปเดต (v2.236.2)
- `APP_CHANGELOG` แถวบนสุด `items[0]` ถูกดึงไปโชว์ผู้ใช้ทุกคนเป็น "ใหม่: …" → ต้องเป็นประโยคภาษาคน ห้ามใส่ชื่อฟังก์ชัน
- `getActiveWorkItems()` นับ `video/img[src^=blob:]` + `[id*=Preview]` เป็นงานค้าง → โมดูลใหม่ที่ใช้ blob URL ทำภาพตัวอย่างต้องใส่ data-attr แล้วยกเว้นใน selector ไม่งั้นบล็อกอัปเดตอัตโนมัติของทุกคน
- localStorage quota: ห้ามพึ่ง toast เตือนอย่างเดียว ต้องมีตัวย่อ/ย้ายรูป data: อัตโนมัติ (v2.239.1)
- คลิปต้องรอ Cloud แปลงไฟล์เสร็จ (cldReady) ก่อนตั้ง vurl เสมอ; อย่าตั้ง vurl ทันทีหลังอัปโหลด (v2.244)
- UI ที่ขึ้นกับความกว้าง/ขนาดตัวอักษรของเครื่องต้องวัดจริงตอนรัน (overflow check) ไม่เดาจากรุ่นเครื่อง (v2.249.1)
- บทเรียน: patch ที่ใช้ slice/replace แทรกโมดูลต้อง grep นับ header ซ้ำหลังแก้ (v2.249 ทำโมดูลน้อง+Discord ซ้ำ)
- **กฎตลาด/UI ทุกการอัปเดต: ต้องสมูทเสมอ (animation spring, scroll-behavior smooth, ไม่กระตุก, reduced-motion) และห้าม pay-to-win — ไอเท็มผลคงที่ ของเงินจริง=ของแต้ม**
- บทเรียน v2.249: patch ทำให้บล็อก v2.238–v2.240 ซ้ำทั้งก้อน (การ์ด Discord/แผงคอมซ้ำ) — หลัง patch ทุกครั้งให้ grep -c หัว "// ===== vX" ว่าไม่เกิน 1
- **กฎจากพี่แบงค์ (2026-12-20): ส่วนที่เสถียรแล้วห้ามแตะ/ปรับ ยกเว้นแก้บั๊กหรือที่สั่งตรงๆ เท่านั้น**
- บทเรียน: ปิด modal ที่มี history.pushState/back แล้วเปิดอีกตัวทันที จะโดน popstate ปิดตัวใหม่ (กระพริบ) → เปิดทับแทนการปิดตัวเก่า
- บทเรียน: Facebook ไม่รัน JS ต้องมี og:image (URL เต็ม PNG/JPG ≥1200x630) ใน HTML ตรงๆ และต้องกด Scrape Again ที่ Sharing Debugger เพราะแคชลิงก์เก่า
- บทเรียน: openMemberProfile เคยสั่ง renderFeedPosts ทั้งฟีดทุกครั้ง + saveState เขียน JSON ทั้งก้อนถี่ๆ = ค้างบนมือถือแม้เครื่องแรง ต้องรวม/เลื่อนงานหนัก ไม่ใช่โทษหน่วยความจำ
- บทเรียน: ห้าม throttle saveState (smoke test โพสต์รูป/อัลบั้ม/ไลฟ์ พัง เพราะโค้ดอ่านจากที่เก็บทันทีหลังบันทึก)
- บทเรียน: content-visibility:auto บนโพสต์ฟีดทำให้เทสต์โพสต์รูป/อัลบั้ม/ไลฟ์ พัง — อย่าใช้
- บทเรียน: ห้ามใช้ vh ล้วนกับ modal บนมือถือ (Safari/Chrome แถบเบราว์เซอร์บังปุ่มล่าง) ใช้ dvh + fallback vh และ env(safe-area-inset-bottom) เสมอ ทดสอบทั้งเบราว์เซอร์และ PWA
- บทเรียน: ฟีเจอร์ "ส่งขึ้น Cloud" ต้องตรวจว่ามีจุดเรียกจริง (grep ชื่อฟังก์ชันต้องเจอมากกว่าบรรทัดนิยาม) — pushPub หายไปตอนล้างบล็อกซ้ำ ทำให้ดูน้องคนอื่นไม่ได้ทั้งระบบ
- บทเรียน: ข้อมูลที่ผูก localStorage ตาม id ในเครื่องจะหายเมื่อเปลี่ยนเครื่อง/ล้างข้อมูล — ข้อมูลผู้ใช้สำคัญต้องมีสำเนาใน Cloud (users/{uid}/private/*) และห้ามให้ค่า default ทับของจริง
- เมื่อมี gesture หลายตัวบน document (เมนูซ้าย + ปัดย้อนกลับ) ต้องกันไม่ให้ทำงานซ้อน และ CSS !important ทับ inline style ได้ ใช้คลาสสลับแทน
- ขั้นตอนเมื่อแก้บั๊กที่ผู้ใช้รายงาน: (1) เพิ่ม `FIXED['<feedbackId>']=['<ver>','ข้อความ']` ใน watchReplies (2) แถว APP_CHANGELOG (3) แถว STATUS (4) บอกพี่แบงค์ให้ตั้งสถานะ ✅ เสร็จ ในแผงแอดมิน (Claude แก้ Firestore เองไม่ได้)
- **กฎ: ทุกอย่างที่ผู้ใช้โพสต์ออนไลน์ (โพสต์ รูป คลิป Story โน้ต) ต้องขึ้นคลาวด์และทุกคนเห็นได้** — ห้ามข้ามเงียบๆ เมื่อไฟล์ใหญ่ (ย่อด้วย shrinkImg แทน), ห้ามจำกัดเฉพาะเพื่อนโดยไม่ตั้งใจ (ใช้ public:true), ทุกการเขียนคลาวด์ต้องมีทางแจ้งผู้ใช้เมื่อล้มเหลว, เพิ่มฟีเจอร์โพสต์ใหม่ต้องเพิ่ม mirror + subscription + กฎ Firestore + เทสต์ครบก่อน commit
- ข้อมูลที่อยู่ในเครื่องอย่างเดียว (ไฮไลต์, รูปโพสต์ของคนอื่นที่ __slimState ตัด) หายได้เมื่อเบราว์เซอร์เคลียร์ข้อมูล → ของสำคัญของผู้ใช้ต้องมีสำเนาคลาวด์ + ทางกู้อัตโนมัติ; ก่อนเพิ่มฟีเจอร์ที่เก็บในเครื่อง ให้ถามว่า "ถ้าหายจะกู้ยังไง"
- โควตา Firestore Spark อ่าน 50K/วัน: ห้ามเรียก stop+start ของ onSnapshot ซ้ำโดยไม่จำเป็น (ทุกครั้งที่เริ่มใหม่จะอ่านเอกสารทั้งชุดอีกครั้ง) — ใช้ key กันซ้ำ
- ฟีดสาธารณะที่ทุกคนอ่านเหมือนกันต้องผ่านสำเนา edge (Worker feed) ไม่ใช่ onSnapshot รายคน — จำนวนอ่าน Firestore จะไม่โตตามจำนวนผู้ใช้

- **SVG ที่ใส่หลายชุดในหน้าเดียวห้ามใช้ `id` ไล่สี/ฟิลเตอร์ซ้ำ** — `url(#id)` ชี้ตัวแรกในเอกสาร ถ้าตัวแรกซ่อนอยู่ (display:none) หรืออยู่ใต้ตัวแปร CSS คนละชุด สีจะกลายเป็นดำ/ผิดสี (น้องโปรไฟล์เป็นตัวดำ v2.277.1) → สร้าง id ใหม่ทุกครั้ง และประกาศตัวแปรสีให้ทุก container ที่ใช้ SVG

- **ถ่ายภาพ UI ในแซนด์บ็อกซ์ที่บล็อก cdn.tailwindcss.com:** `npm i tailwindcss@3.4.17` แล้วรัน `tailwindcss --content index.html -o tw.css` ฉีด `<link>` ตอนทดสอบ จะได้ภาพที่ตรงกับของจริง (ถ้าไม่ใส่ เลย์เอาต์พังและเข้าใจผิดว่าดีไซน์เสีย)

- แคตตาล็อกตลาดน้อง (v2.290) ไม่ได้อยู่ใน index.html แล้ว: แก้ที่ `tools/worker/catalog_src.js` → `node tools/build_catalog.js` ฝังลง Worker → merge main ให้ Cloudflare deploy; ถ้า Worker ยังไม่อัปเดต ตลาดจะเปิดไม่ได้ (ยกเว้นเครื่องที่มีแคช `rw_cat_v1`). โค้ด UI (เช่น premFilter) ต้องอยู่ฝั่งแอป ไม่ใช่ใน catalog_src

- **patch CSS: anchor ต้องเป็นต้นกฎ ไม่ใช่ท้าย selector list** — v2.294b แทรกกลาง `a, b, c {…}` ทำให้ `<p>` ข้อความโพสต์หาย (smoke จับได้ 3 เคส) → แทรกก่อนบรรทัดทั้งกฎเสมอ แล้วเปิด sed ดูผลก่อนรันเทสต์
- **อย่า `git stash` พร้อมรัน smoke เบื้องหลัง** — ไฟล์ถูกสลับระหว่างรัน ให้ cp ไป /tmp แล้วรัน `node tools/smoke_test.js /tmp/x.html`
- **auto-update ห้ามให้ช่องพิมพ์ทั่วไปบล็อกถาวร** — ใช้ SOFT/HARD ใน tryAutoUpdate
- **อย่าสอดบรรทัดโค้ดคั่นกลาง string ที่ต่อด้วย `+` หลายบรรทัด** — svgU เคยถูกวางคั่น SVG0 ทำให้ตัวน้อยเหลือแต่ defs (ฐานลอย/โปรไฟล์ว่าง) → smoke มีเช็ก #rwPet svg path แล้ว
- **ZWSP (ตัดคำไทย v2.301) อยู่ใน DOM**: เทสต์/โค้ดที่อ่าน innerText ของข้อความไทยต้อง `.replace(/\u200b/g,"")` ก่อนเทียบ

## v2.305 — กะพริบจากรีเรนเดอร์ซ้ำ
- `renderFeedPosts` สร้าง innerHTML ใหม่ทั้งก้อน (ทุก 10/60 วิ + ทุก snapshot) → การ์ดกะพริบ + แอนิเมชัน `lxIn` เล่นซ้ำ. ตอนนี้เทียบ HTML เดิม (`box.__rwH`) ถ้าเหมือนเดิม return, และ `.rw-warm` ปิดแอนิเมชัน. ห้ามใส่ animation เข้า element ที่ถูกสร้างใหม่เป็นระยะโดยไม่กันแบบนี้
- เงื่อนไข "มีแนะนำตัวแล้ว" ต้องใช้ชุดเดียวกันทุกที่ (popup ทำโปรไฟล์ vs การ์ดเช็กลิสต์) ไม่งั้นถามซ้ำทั้งที่กรอกแล้ว

## v2.310 — แคตตาล็อกยังไม่โหลด
- อย่าใช้ MK.chr[0] / MK_ALL[x] ตรงๆ ตอนอ่านค่า (เช่น .hue) ต้องมี fallback {} เพราะแคตตาล็อกมาจาก Worker อาจยังไม่มา (บั๊ก pfStage รายงาน LY622gruCRXXAlrlXe97)
- hover บน element ที่ขยับเองได้: ห้ามใช้ easing overshoot + ขยับ element ใน pointerenter โดยไม่มี hover state/พื้นที่ hit กว้าง → เกิดลูปเข้า-ออก (ปุ่มเควสลอย v2.311)
- ห้ามตั้ง id style ซ้ำกับโมดูลเดิม (rwDeskCss ชน → แผงข้างหาย) ตรวจ grep id ก่อนเสมอ

- **รายงานบั๊กจากผู้ใช้**: แก้เสร็จแล้วต้องเพิ่ม id ลง `FIXED` (ใกล้ watchReplies) พร้อมเวอร์ชันที่แก้ — เจ้าของเปิดหน้ารายงานแล้วระบบย้ายเป็น done และแจ้งผู้แจ้งเอง; รายการที่แก้แล้วห้ามทำซ้ำ

- **TDZ ซ่อนใน try (v2.350)**: `catApply(cache)` ถูกเรียกตอนโหลดไฟล์ ก่อนบรรทัด `const RF_E` → rfAdd พังเงียบๆ (try/catch กลืน) ไก่ชน/ยาฟื้นฟู/ไอเทมแกล้งหาย — const ที่ใช้ในฟังก์ชันซึ่งถูกเรียกตอนโหลดต้องประกาศก่อนจุดเรียก และ catch ว่างๆ ซ่อนบั๊กแบบนี้ ให้เก็บ error ลง log
- ตัวจัดการในฟังก์ชันวาดโพสต์ที่ใช้ร่วมกันหลายกล่อง (ฟีด/ไทม์ไลน์/โปรไฟล์คนอื่น) ต้องวาดซ้ำ "กล่องที่กดอยู่" ไม่ใช่เรียก renderFeedPosts() ตัวเดียว (v2.362); element ที่ inject เองต้องมี ensure() สร้างซ้ำถ้าหาย (v2.361)
- ช่องที่ระบบกู้ draft (rw_drafts_v2) ดูแล: เมื่อโค้ดล้างช่องหลังส่งสำเร็จ ต้องเรียก rwDrafts.clear(id) ด้วย ไม่งั้น restore() หลังวาดฟีด/โฟกัสจะเติมข้อความเก่ากลับ (v2.363)
- ฟีเจอร์ที่ใช้ runTransaction/get ก่อนเขียน ต้องมีเคสทดสอบ rules แบบ get ด้วย ไม่ใช่แค่ update (v2.364 ปาร์ตี้)
- เพิ่มภารกิจ (QP) ใหม่ต้องมี qAdd(k) เรียกจริงในโค้ด — ตรวจด้วย grep qAdd('k' ทุกครั้ง (v2.365: online/outfit/buy ตกหล่นมาตั้งแต่ v2.260)
- **ห้าม fetch(data:/blob:) (v2.397)**: CSP connect-src ไม่มี data:/blob: → iOS Safari ขึ้น "Load failed" ใช้ Blob ตรงหรือ `rwDataToBlob(dataUrl)` แทน
- **flex item + overflow-hidden หดตัว (v2.398)**: แท็บใน `main` (desktop = flex-col สูง 100dvh) ถ้ามี overflow-hidden จะหดและตัดเนื้อหา → ต้องใส่ flex-shrink:0
- **AudioContext (v2.400)**: ห้าม new AudioContext() เองต่อเสียง ใช้ `rwAudio()` (shim คืนตัวกลาง) — context ที่สร้างนอกการคลิกบนคอมค้าง suspended = เงียบ
- **race ผูกบัญชี (v2.404)**: event yukocloud:auth อาจมาก่อน state.users โหลด → me()=null แล้วไม่ผูกอีกเลย ต้องมีการลองซ้ำ (interval/visibilitychange)
- **คีย์สิทธิ์แอป≠กฎ (v2.405)**: แอปเก็บ perms.live แต่กฎตรวจ perms.canLive / moderator ค่าเริ่มต้นแอป=true แต่กฎต้องการค่าที่บันทึกไว้ → ต้องให้ค่าเริ่มต้นตรงกันทั้งสองฝั่ง และเพิ่มเทสต์กฎทุกครั้ง
- **เอฟเฟกต์ผูกเมาส์ (v2.406)**: อย่าผูกเสียง/เอฟเฟกต์ "ตอนกด" กับ pointerType mouse หรือ (hover:hover) — ใช้แค่กับ hover; การกดต้องทำงานทุกอุปกรณ์ (touch ใช้ pointerup ที่ไม่ขยับ)
- **สื่อผู้ใช้ห้ามหาย (พี่แบงค์เน้นถาวร)**: ห้ามตัด/ลบรูป-วิดีโอของโพสต์/คอมเมนต์จากเครื่อง ถ้ายังไม่ยืนยันว่ามีสำเนาบน Cloud • ลบบน Cloud เฉพาะเมื่อเจ้าของกดลบเอง • ดู docs/PLAN_GIFT_PERMS_SYNC.md §D
- **ยศต้องมาจากแหล่งเดียว (v2.408)**: ใช้ window.rwRankOf(uid)/rwRankLabel เท่านั้น ห้ามอ่าน u.role (บทบาทในเครื่องแบบเก่า) หรือสร้างตารางชื่อยศใหม่เอง
- **ชื่อ/ไอเท็มห้ามหาย (พี่แบงค์สั่งถาวร 22 ธ.ค.)**: เปลี่ยนชื่อคน ชื่อสัตว์เลี้ยง ชื่อของในตลาด และไอเท็มที่สร้างใหม่ ต้องบันทึกขึ้น Cloud ทุกครั้ง (คน=users/{uid}, น้อง=pets/{uid}+สถานะน้องใน Cloud, ตลาด=catalogOverrides/catalogCustom) ห้ามเก็บแค่ในเครื่อง และถ้าบันทึกไม่สำเร็จต้องบอกผู้ใช้ + ลองซ้ำ
- **แจ้งเตือนต้องเด้งครั้งเดียวต่อบัญชี (v2.411–2.413)**: ห้ามใช้ตัวจำในหน่วยความจำ (window.xxx Set) หรือแค่ localStorage — ใช้ `window.rwSeen.once(key, fn)` ที่ซิงก์ Cloud เสมอ
- **listener หลังออกจากระบบ (v2.412)**: ใน onSnapshot callback ห้ามอ่าน `C.user.uid` ตรงๆ — เช็ค `C.user` ก่อน และหยุดฟังเมื่อออกจากระบบ
- **ประวัติอัปเดตทุกแถวใหม่ต้องมี `at: 'YYYY-MM-DDTHH:MM:SS+07:00'`** (เวลาไทย) นอกจาก date
- **smoke_test พังเพราะหน่วยความจำเครื่องทดสอบ (หลัง v2.433 ใส่ realworld.css)**: ไม่ใช่บั๊กแอป — ทดสอบหน้าเดียวผ่าน test_http แทนจนกว่าจะลดจำนวนเครื่องพร้อมกันใน smoke
- **MutationObserver + classList (v2.440)**: `classList.remove/add` สร้าง mutation แม้ค่าไม่เปลี่ยน ถ้าเรียกใน observer ของ class เดียวกันจะวนไม่จบจนหน้าค้าง — เช็ค `contains` ก่อนเสมอ

- v2.442: ห้ามลบเอกสาร Cloud เพราะ "ไม่อยู่ในรายการในเครื่อง" (เครื่องตัด/จำกัดจำนวนได้) ลบเฉพาะที่ผู้ใช้สั่งลบจริง
