/* v2.653 เศรษฐกิจต่างโลก: ปรับราคาทั้งเกมที่นี่ที่เดียว (ราคาตั้งต้นอยู่ใน items.js more.js tame.js)
   ตั้งจากรายได้จริงเลเวล 8: ~40 ลูมิ/นาที • อาวุธแรก ~5 นาที • ของหายาก ~1.5 ชม. • ของตำนาน ~4 ชม.
   คอยน์ (เติมเงิน) ซื้อได้เฉพาะของแต่งตัวไม่มีค่าพลัง ราคาจริงอยู่ที่เซิร์ฟเวอร์ (W3C ใน tools/worker/delete-video.js) */
import { IT } from './items.js'; import './more.js'; import './tame.js';
const GEAR = [1.5, 2.6, 4, 6], r5 = n => (n < 100 ? Math.round(n / 5) * 5 : Math.round(n / 10) * 10);
for (const id in IT) { const t = IT[id]; if (!t.p || t.ec) continue; t.ec = 1; t.p = id === 'dart' ? 280 : r5(t.p * (/[wahobgtdr]/.test(t.k) ? GEAR[t.r] : t.k === 'f' ? 1.8 : [1.8, 2.2, 3, 4][t.r])); }
for (const id in IT) if (IT[id].k === 'm' && !IT[id].ev) { IT[id].ev = 1; IT[id].v = Math.round(IT[id].v * .6); }
/* ร้านคอยน์: สวยอย่างเดียว ไม่มีค่าพลัง */
export const COINS = [['kc1', 'หูแมวซากุระ', 'cat', 'h', 2, 29, '#ff9ecb', 'cat'], ['kc2', 'หูกระต่ายจันทรา', 'rabbit', 'h', 2, 29, '#8f8bff', 'bunny'], ['kc3', 'มงกุฎดอกไม้ทองคำ', 'flower', 'h', 3, 49, '#ffd34d', 'flower'], ['kc4', 'วงแหวนออโรรา', 'sun', 'h', 3, 59, '#6dffd6', 'halo'], ['kc5', 'กิโมโนราตรีดวงดาว', 'flower-2', 'o', 3, 69, '#3b3a86', 'kimono:#ffd34d'], ['kc6', 'ชุดราตรีกุหลาบขาว', 'shirt', 'o', 3, 69, '#fff0f6', 'dress:#ff8fbf'], ['kc7', 'แว่นดาวนีออน', 'star', 'g', 2, 29, '#7dffcf', 'star'], ['kc8', 'หน้ากากจิ้งจอกหิมะ', 'sparkles', 'g', 3, 49, '#f4f8ff', 'fox']];
for (const [id, n, i, k, r, cp, c, lk] of COINS) IT[id] = { n, i, k, r, cp, c, lk, lv: 1, x: 1, no: 1, v: 1, d: 'ของแต่งตัวพิเศษ ไม่มีค่าพลัง' };
