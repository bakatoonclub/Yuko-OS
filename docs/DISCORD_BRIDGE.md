# ตั้งค่าสะพานแชตโลก ↔ Discord (ทำครั้งเดียว ~10 นาที) — ห้ามส่งโทเคนในแชต ใส่ที่ Cloudflare เองเท่านั้น

## A) ได้ Webhook (แอป → Discord)
1. Discord เซิร์ฟเวอร์ของพี่ → คลิกขวาห้องที่จะใช้ → **Edit Channel → Integrations → Webhooks → New Webhook**
2. ตั้งชื่ออะไรก็ได้ → **Copy Webhook URL** (เก็บไว้ ห้ามโพสต์ที่ไหน)

## B) สร้างบอท (Discord → แอป)
1. เปิด https://discord.com/developers/applications → **New Application** → ตั้งชื่อ
2. เมนู **Bot** → **Reset Token** → Copy (เก็บไว้ ห้ามโพสต์) 
3. ในหน้า Bot เลื่อนลง เปิดสวิตช์ **MESSAGE CONTENT INTENT** → Save
4. เมนู **OAuth2 → URL Generator** → ติ๊ก scope `bot` → ติ๊ก permission **View Channels** + **Read Message History** → เปิดลิงก์ที่ได้ → เลือกเซิร์ฟเวอร์ของพี่ → Authorize
5. ถ้าห้องเป็นห้องส่วนตัว ต้องให้บอทเห็นห้องนั้น (Edit Channel → Permissions → เพิ่มบอท)

## C) เอา Channel ID
Discord → Settings → Advanced → เปิด **Developer Mode** → คลิกขวาห้อง → **Copy Channel ID** (ตัวเลขยาว ไม่ใช่ความลับ)

## D) ใส่ที่ Cloudflare
Cloudflare Dashboard → Workers & Pages → **yuko-media-app** → Settings → **Variables and Secrets** → Add:
| ชื่อ | ชนิด | ค่า |
|---|---|---|
| `DC_WEBHOOK` | **Secret** | Webhook URL จากข้อ A |
| `DC_TOKEN` | **Secret** | Bot Token จากข้อ B |
| `DC_CHANNEL` | Text | Channel ID จากข้อ C |
→ Deploy/Save (wrangler.toml มี `keep_vars = true` ค่าจะไม่หายตอน deploy)

## E) ทดสอบ
เปิดแอป → ไอคอน 💬 → พิมพ์ข้อความ → ควรขึ้นใน Discord ชื่อ “ชื่อ • 🌍 RealWorld” • พิมพ์ใน Discord → ภายใน ~6–18 วิ ขึ้นในแอปพร้อมป้าย 💬 Discord

## ข้อจำกัด (เบต้า)
- Discord→แอป เป็นการดึงทุก 6 วิ (เปิดหน้าต่างแชต) / 18 วิ (ปิดหน้าต่าง) ไม่ใช่เรียลไทม์ • เห็นย้อนหลัง 30 ข้อความล่าสุดของห้อง
- ยังไม่มีการผูกบัญชี (/link) — คนจาก Discord แสดงเป็นชื่อใน Discord
- Worker ต้อง deploy จาก main (merge ก่อนถึงจะมีผล)
