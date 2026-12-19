# Yuko OS — Roadmap

**เป้าหมายสูงสุด:** แอปมือถือจริงทั้ง iOS และ Android — **ทำ iOS ก่อน**

| ขั้น | งาน | สถานะ |
|---|---|---|
| 0 | ไฟล์ความรู้ (CLAUDE.md, SKILL.md, docs/*), `tools/lint.py`, `tools/smoke_test.js` | ✅ v2.83.0 |
| 1 | แก้บั๊กที่แก้ในเครื่องได้ (ฟีดพัง, พี่แบงค์ปลอม, Google link, ความจำรั่ว, QR ชื่อ, แท็บเกี่ยวกับ) | ✅ v2.83.0 |
| 2 | **Backend ซิงก์จริง** (Firebase หรือ Supabase — รอพี่แบงค์เลือก + สร้างโปรเจกต์): บัญชีจริง, เพื่อนสองฝั่ง, ฟีด/รูป (Storage), Story, ประกาศไลฟ์, แชท realtime, แจ้งเตือน | ⏳ รอตัดสินใจ |
| 3 | **แอป iOS**: ห่อเว็บด้วย Capacitor → Xcode → TestFlight → App Store (ต้องมี Mac + Apple Developer Program 99 USD/ปี) • Push ผ่าน APNs • กล้อง/รูปด้วย plugin native • Sign in with Apple (App Store บังคับเมื่อมี Google login) | ⏳ หลังขั้น 2 |
| 4 | แอป Android (Capacitor ใช้โค้ดเดียวกัน) → Play Store | ⏳ |
| ต่อ | Story เลื่อนอัตโนมัติ + แถบ progress, ความจำผู้ช่วยลง IndexedDB, Gemini Live API | ⏳ |

หมายเหตุ iOS: ทำขั้น 2 ก่อนเพราะ App Store ปฏิเสธแอปโซเชียลที่ข้อมูลไม่ซิงก์/ไม่มีระบบรายงานเนื้อหา-บล็อกผู้ใช้ (Guideline 1.2)
