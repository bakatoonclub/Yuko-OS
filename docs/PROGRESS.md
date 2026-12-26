# PROGRESS — Adaptive Performance & Stability (2026-12-26)

**Status:** Memory Leak check completed (preliminary)

## Memory Leak Check Results

### Findings
- มีการใช้ `clearInterval` / `clearTimeout` และ `removeEventListener` ในหลายจุด (เช่น boot timer, mixer, quota, toast)
- **ไม่พบ** การเรียก `.dispose()` บน geometry / material / texture ใน `index.html` อย่างชัดเจน
- ไม่พบ handler สำหรับ `webglcontextlost` / `webglcontextrestored`
- ไฟล์ `tools/world3d_perf.js` เป็นสคริปต์ทดสอบ (Playwright) ไม่ใช่ runtime module

### Risks
- เมื่อสลับโลกหรือออกจากโลก 3D อาจมี Three.js objects (geometry, material, texture) ค้างอยู่ใน memory
- Event listeners ที่ผูกกับ scene หรือ object อาจไม่ถูกถอดเมื่อเปลี่ยนโลก
- ไม่มี auto-recovery เมื่อ WebGL context หลุด (ทำให้เครื่องร้อนหรือ crash)

### Recommended Next Steps
1. เพิ่มฟังก์ชัน dispose ที่เรียกเมื่อออกจากโลกหรือเปลี่ยน scene
2. เพิ่ม listener สำหรับ `webglcontextlost` และ `webglcontextrestored`
3. Cap `devicePixelRatio` ที่ 1.5–2.0
4. Pause animation / timers เมื่อ `document.hidden`

## Other Open Items
- Connect mute_global_v1.js so it works automatically
- Pet ID single source of truth across worlds
- Media upload validation + clear error feedback
- Adaptive FPS-based scaling (instead of per-device model)

---
*Updated by Grok (Yuko) after Memory Leak scan*