/* ระดับเริ่มต้นตามชิปกราฟิก: [ระดับภาพ 0-3, ขั้นลดภาระ 0-4] • หลังเล่นจริงเกมวัดเฟรมแล้วจำขั้นที่ลื่นเอง (game.js tune)
   'weak' = ชิปแรงน้อย: ล็อก 30 เฟรมให้นิ่ง ภาพไม่เกิน 1.25 เท่า ผู้เล่นตั้งเฟรมเรตหรือความคมเองได้เสมอ
   Snapdragon = Adreno • MediaTek = Mali/Immortalis และ PowerVR รุ่นเก่า • Exynos = Mali/Xclipse • iPhone/iPad ไม่บอกรุ่นชิป จึงดูจากขนาดจอ */
export function chip(name, scr, touch) {
  const s = String(name || ''), n = r => { const m = r.exec(s); return m ? +m[1] : 0; }; let a = n(/Adreno[^0-9]{0,8}(\d{3})/i);
  if (a) return a >= 800 || (a >= 740 && a < 800) || a === 730 || a === 660 || a === 690 ? [2, 0] : a >= 640 && a < 700 || a >= 720 ? [1, 0] : a >= 616 ? [1, 1] : [0, a < 512 ? 3 : 1, 'weak'];
  if (/Immortalis|Xclipse/i.test(s)) return [2, 0]; a = n(/Mali-G(\d{2,3})/i);
  if (a) return a >= 710 && a !== 715 && a < 1000 || a === 715 ? [2, 0] : a >= 610 ? [1, 0] : a === 78 || a === 77 ? [1, 0] : a === 76 || a === 68 || a === 72 ? [1, 1] : a === 57 || a === 71 ? [0, 2, 'weak'] : [0, 2, 'weak'];
  if (/Mali-[T4]/i.test(s)) return [0, 3, 'weak']; if (/PowerVR|IMG/i.test(s)) return /(BXM|BXT|CXT|DXT)/i.test(s) ? [1, 1] : [0, 2, 'weak'];
  if (/Apple/i.test(s) && touch) { const h = Math.max(...scr), w = Math.min(...scr); if (w >= 744) return [h >= 1180 ? 2 : 1, 0]; return h <= 736 ? [0, 0] : [1, 0]; }
  if (/SwiftShader|llvmpipe|Software|Basic Render/i.test(s)) return [0, 4, 'soft']; if (touch) return [1, 0];
  /* คอม: การ์ดจอแยก > ชิปรวมรุ่นใหม่ > ชิปรวมรุ่นเก่า */
  if (/RTX ?[2-9]0|RX ?[67]\d{3}|RX ?9\d{3}/i.test(s)) return [3, 0];
  if (/RTX|GTX 1[06-9]|GTX 9[78]0|RX ?[5-9]\d{3}|RX ?[5][789]0|Arc|Apple M|Radeon Pro/i.test(s)) return [2, 0]; if (/NVIDIA|GeForce|Quadro|Radeon RX|MX\d{3}/i.test(s)) return [1, 0]; if (/Iris|Xe|Radeon|Apple/i.test(s)) return [1, 1]; if (/Intel|HD Graphics|UHD/i.test(s)) return [0, 1]; return [1, 0];
}
