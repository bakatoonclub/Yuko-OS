# สารบัญ — อ่านไฟล์นี้ก่อนเริ่มงานทุกครั้ง (Yuko OS / RealWorld)

> ⚡ **เริ่ม session ใหม่ (ประหยัดโควตา):** อ่านแค่ `CLAUDE.md` → ไฟล์นี้ → `HANDOFF.md` (สถานะ/งานค้างล่าสุด) → `.claude/skills/yuko-os/yuko-os.skillknowledge` (แผนที่โค้ด+คำสั่งทดสอบ+กับดัก) แล้วลงมือได้เลย

ใช้เป็นแผนที่: เจอเรื่องไหน → เปิดไฟล์นั้น ไม่ต้องอ่านทุกไฟล์

| อยากรู้ | เปิดไฟล์ | สรุป |
|---|---|---|
| 🔁 ส่งงาน Claude ↔ Codex/ChatGPT (อ่านก่อน) | `AI_RELAY.md` | สถานะ งานค้าง กติกา บันทึกการทำงาน ข้อความก๊อปวาง |
| 🏡 บ้าน/สวน 3 มิติ | `PLAN_HOME.md` | รออนุมัติ |
| 📍 ตอนนี้ทำถึงไหน / ค้างอะไร | `HANDOFF.md` | งานค้างกลางทาง + รายงานทุกรุ่นว่าแก้ไฟล์ไหน (ประวัติเก่าอยู่ `HANDOFF_OLD.md`), ตารางสิ่งที่ทำแล้ว v2.345–2.366, งานค้าง, ข้อจำกัด |
| 🗺️ จุดสำคัญในโค้ด + คำสั่ง test + กับดัก | `../.claude/skills/yuko-os/yuko-os.skillknowledge` | anchor สำหรับ grep ทุกโมดูล (ปาร์ตี้/ของขวัญ/โค้ด/ภารกิจ/สัตว์ ฯลฯ) |
| ✅ ทำไปแล้ว / ห้ามแตะ / ไม่ต้องปรับ | `STATUS.md` | ตารางสถานะทุกเวอร์ชัน (ล่าสุดอยู่ใกล้แถว "ผู้ช่วย AI") |
| ❌ พลาดมาแล้ว / ห้ามทำซ้ำ | `LESSONS.md` | บทเรียน + ข้อจำกัดสถาปัตยกรรม (เช่น anchor patch, stash ตอนเทสต์, auto-update) |
| 🙅 ชอบ/ไม่ชอบของพี่แบงค์ | `DO_DONT.md` | UI มินิมอล, ขอ token ต้องส่งลิงก์+ขั้นตอนก่อน, งานใหญ่วางแผนก่อน |
| ⏳ งานค้าง / พับไว้ | `BACKLOG.md` | เตือนพี่แบงค์ทุกครั้ง + อัปเดตเมื่อสถานะเปลี่ยน |
| 🔒 ล็อกแล้ว (ห้ามแก้) | `LOCKED.md` | ของที่เสร็จ+พี่ยืนยัน — แก้เฉพาะบั๊ก ไม่รื้อดีไซน์ |
| ⭐ เวอร์ชันที่พี่ชอบ (ห้ามถอยหลัง) | `GOLDEN.md` | v2.301 = มาตรฐาน + วิธีกู้คืน |
| 🗺️ แผนอัปเดตถัดไป | `PLAN_NEXT.md` | A ความมั่นคง → B ปรับปรุง → C ฟีเจอร์ใหม่ |
| 🌀 อีเทอเรีย (โลกสร้างเอง/MMORPG/บ้าน/ฟาร์ม) | `PLAN_AETHERIA_MASTER.md` | แผนแม่บท 5 มิติ + 11 เฟส (ไฟล์ย่อย: PLAN_OPENWORLD, PLAN_AETHERIA_UGC, PLAN_WORLDCHAT) |
| 🖥️ เดสก์ท็อปวิดเจ็ต/ฟีด/สตอรี่/คลังเพลง (v2.400+) | `PLAN_DESKTOP_UX_V2.md` | P0–P12 รออนุมัติ (P12 = `DESIGN_BG_UPLOAD.md`) |
| 🛡️ กันบั๊กข้ามอุปกรณ์ + แจ้งบั๊ก 1 แตะ + ตรวจทั้งระบบ | `PLAN_STABILITY.md` | S1–S4 รออนุมัติ |
| 🫧 UI กระจกใส Liquid Glass + รูด + เสียงตามมือ | `PLAN_LIQUID_GLASS.md` | G1–G4 รออนุมัติ |
| 🎁 ของขวัญรับซ้ำ/สิทธิ์ใหม่/ล็อกอินข้ามเครื่อง/สื่อห้ามหาย | `PLAN_GIFT_PERMS_SYNC.md` | A–D รออนุมัติ |
| 🐾 น้องฉลาดขึ้น (แตะตามจุด/บับเบิลคุย/สั่งแต่งตัว) | `PLAN_PET_TALK.md` | T1–T3 รออนุมัติ |
| 🎯 ทิศทาง | `ROADMAP.md` | iOS ก่อน แล้ว Android |
| 🛡️ Rank / DDoS / ประสิทธิภาพ / ราคาตลาดน้อง | `PLAN_RANK_DDOS_PERF.md` | §3 pet perf, §6 ช่องเก็บของ/กล่อง, §7 referral |
| 🐾 น้องเลี้ยง | `PET.md`, `PET_ENDGAME.md`, `PET_SOCIAL.md` | |
| 🔧 วิธีแก้โค้ด | `.claude/skills/yuko-os/SKILL.md` | patch script + lint + smoke |

## กฎด่วน (จำให้ขึ้นใจ)
1. ห้ามอ่าน `index.html` ทั้งไฟล์ — `grep -n` แล้ว `sed -n a,bp`
2. แก้ด้วย `tools/patch_v2_XXX.py` ที่ assert anchor เจอ 1 ครั้ง; **CSS ให้แทรกก่อนทั้งกฎ**
3. ก่อน commit: `python3 tools/lint.py index.html` + `node tools/smoke_test.js` (29/29)
4. ทุกครั้ง: เพิ่ม `APP_VERSION` + แถวบน `APP_CHANGELOG` + แถว `STATUS.md` + `BACKLOG.md`
5. push เฉพาะ branch ที่กำหนด; ไม่เปิด PR ถ้าไม่สั่ง; ห้ามแปะ secret
6. ตรรกะสำคัญย้ายไป Worker (`tools/worker/`); Worker deploy จาก `main` เท่านั้น
7. ตอบพี่แบงค์เป็นภาษาไทย สั้น ตรงประเด็น

## ของที่เจ้าของต้องทำเอง (เตือนทุกครั้ง)
merge เข้า `main` • App Check Enforce + Budget alert • เบอร์ PromptPay • Cloudinary transformation • Facebook login • เปิดไลฟ์สดให้ทุกคน (🎛️)
