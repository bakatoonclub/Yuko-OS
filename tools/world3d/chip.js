/* ระดับเริ่มต้นตามชิปกราฟิก: [ระดับภาพ 0-3, ขั้นลดภาระ 0-4] • หลังเล่นจริงเกมวัดเฟรมแล้วจำขั้นที่ลื่นเอง (game.js tune)
   Snapdragon = Adreno • MediaTek = Mali/Immortalis และ PowerVR รุ่นเก่า • Exynos = Mali/Xclipse • iPhone/iPad ไม่บอกรุ่นชิป จึงดูจากขนาดจอ */
export function chip(name, scr, touch) {
  const s = String(name || ''), n = r => { const m = r.exec(s); return m ? +m[1] : 0; }; let a = n(/Adreno[^0-9]{0,8}(\d{3})/i);
  if (a) return a >= 800 || (a >= 740 && a < 800) || a === 730 || a === 660 || a === 690 ? [2, 0] : a >= 640 && a < 700 || a >= 720 ? [1, 0] : a >= 616 ? [1, 1] : [0, a < 512 ? 3 : 1];
  if (/Immortalis|Xclipse/i.test(s)) return [2, 0]; a = n(/Mali-G(\d{2,3})/i);
  if (a) return a >= 710 && a !== 715 && a < 1000 || a === 715 ? [2, 0] : a >= 610 || a === 78 || a === 77 ? [1, 0] : a === 76 || a === 68 || a === 72 ? [1, 1] : a === 57 || a === 71 ? [0, 0] : [0, 2];
  if (/Mali-[T4]/i.test(s)) return [0, 3]; if (/PowerVR|IMG/i.test(s)) return /(BXM|BXT|CXT|DXT)/i.test(s) ? [1, 1] : [0, 2];
  if (/Apple/i.test(s) && touch) { const h = Math.max(...scr), w = Math.min(...scr); if (w >= 744) return [h >= 1180 ? 2 : 1, 0]; return h <= 736 ? [0, 0] : [852, 932, 874, 956, 912].includes(h) ? [2, 0] : [1, 0]; }
  if (/SwiftShader|llvmpipe|Software/i.test(s)) return [0, 0]; return touch ? [1, 0] : /Intel|HD Graphics|UHD/i.test(s) ? [1, 0] : [2, 0];
}
