---
name: yuko-os
description: วิธีทำงานกับโปรเจกต์ Yuko OS (index.html ไฟล์เดียว ~960KB) — ใช้ทุกครั้งที่จะแก้บั๊ก เพิ่มฟีเจอร์ หรือตรวจสอบ index.html ของ Yuko OS
---

# Yuko OS — ขั้นตอนทำงาน

## 0. อ่านสถานะก่อน
`docs/STATUS.md` → `docs/LESSONS.md` → `docs/ROADMAP.md` ห้ามแก้สิ่งที่อยู่ในหมวด ✅ (เสร็จแล้ว) และ 🚫 (ไม่จำเป็น) เว้นแต่พี่แบงค์สั่งตรงๆ

## 1. หาจุดแก้ (ห้ามอ่านทั้งไฟล์)
```bash
grep -n "function ชื่อฟังก์ชัน\|getElementById('id')" index.html
sed -n 1200,1260p index.html     # อ่านเฉพาะช่วง
```
ก่อนเรียกฟังก์ชันใหม่: `grep -n "function ชื่อ"` ให้แน่ใจว่ามีอยู่จริง
ก่อนผูก listener: `grep -n "getElementById('id')"` ดูว่ามีอยู่แล้วหรือไม่

## 2. จุดสำคัญในโค้ด (เลขบรรทัดโดยประมาณ ณ v2.83.0 — grep ซ้ำเสมอ)
| อะไร | ที่ไหน |
|---|---|
| `APP_VERSION`, `OWNER_EMAIL`, `APP_CHANGELOG` | ~3057 |
| `DEFAULT_MEMORIES` (ข้อมูลส่วนตัวเจ้าของ) | ~3182 |
| `loadState` / `createFreshWorkspaceForUser` / `switchActiveWorkspace` | ~3411 / 3449 / 3583 |
| ระบบชื่อถาวร `applyPermanentDisplayName`, `yuko_profile_names_v1` | ~3660–3760 |
| `saveMemberRegistry` / `mergeMemberRegistryIntoState` | ~3764 / 3798 |
| `isLegacyOwnerPlaceholder`, `deduplicateUsers`, `ensureAuthState`, `getCurrentUser` | ~6067–6230 |
| สมัคร / ล็อกอิน | `registerForm` ~6800, `loginForm` ~6750 |
| Google login `linkOrLoginExternalAccount` / `startGoogleAccountLogin` | ~7420 / 7515 |
| ฟีด `renderFeedPosts` (wrapper — ห้ามเรียก `_renderFeedPostsImpl` ตรง) | ~8820 |
| เพื่อน `getFriendStatus`, `getFriendshipStatus`, `performFriendAction` | ~8710 |
| ไลฟ์สด (vdo.ninja) `startInstantLiveInApp` | ~9860–10040 |
| Story / Album | ~11640 / ~12400 |
| QR เพื่อน `buildMyFriendQrUrl`, `processIncomingFriendLinkOrHandle` | ~12700 |

## 3. แก้ด้วย patch script
คัดลอก `tools/patch_v2_83.py` เป็น `tools/patch_vX_Y.py` ใช้ `rep(old, new)` (assert นับ anchor == 1) ถ้า anchor ไม่ตรง **หยุดแล้วบอก** ห้ามเดา
ใน patch ต้องมี: เปลี่ยน `APP_VERSION` + เพิ่มแถวบนสุดของ `APP_CHANGELOG` (เลขสะอาด เช่น `2.84.0`)

## 4. ตรวจ (ต้องผ่านทั้งหมดก่อน commit)
```bash
python3 tools/lint.py index.html     # DUPLICATE_IDS {} / BAD_TABS [] / MISSING_IDS(new) [] / UNDEFINED_CALLS [] / NODE_CHECK OK
node tools/smoke_test.js             # จำลอง 2 เครื่อง: สมัคร, QR เพื่อน, โพสต์รูป, Story, อัลบั้ม, ไลฟ์, Google link
# Cloud (Firebase Emulator — ไม่แตะข้อมูลจริง) ดูวิธีเตรียมที่หัวไฟล์ tools/cloud_test.js
FIREBASE_SDK_DIR=/tmp/yfb/node_modules/firebase /tmp/yfb/node_modules/.bin/firebase emulators:exec --project demo-yuko "node tools/cloud_test.js"
```
Cloud: โค้ดอยู่ใน `window.YukoCloud` (grep `v2.84.0 YukoCloud`), กฎความปลอดภัยใน `firestore.rules` — ทุกคอลเลกชันใหม่ต้องเพิ่มกฎ + เคสใน cloud_test.js
เพิ่มฟีเจอร์ใหม่ → เพิ่มเคสใน `tools/smoke_test.js` ด้วย

## 5. ส่งมอบ
อัปเดต `docs/STATUS.md` (+ `docs/LESSONS.md` ถ้ามีบทเรียนใหม่) → commit → push branch ที่กำหนด → สรุปสั้นๆ ให้พี่แบงค์
