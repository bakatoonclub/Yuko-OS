"""v2.111.0 — บีบอัดรูปอัตโนมัติให้พอดีขนาด (ไม่ต้องรออัปนาน) + แจ้งเมื่อวิดีโอใหญ่ — python3 tools/patch_v2_111.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.110.0';", "const APP_VERSION = '2.111.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.111.0', date: '2026-12-20', items: ['รูปใหญ่/ไฟล์จากกล้องความละเอียดสูง: บีบอัดทันทีแบบปรับอัตโนมัติ (ลดขนาดและคุณภาพเป็นขั้นจนพอดี ~430KB) เพื่อให้โพสต์/Story/กลุ่ม/เพจขึ้น Cloud ได้ทุกรูป ไม่ต้องรอส่งนาน และไม่มีรูปที่ \"ไม่ซิงก์\" เพราะใหญ่เกิน', 'แสดงสถานะ \"กำลังบีบอัด...\" ทันทีที่เลือกรูป • วิดีโอใหญ่: แจ้งขนาดและโพสต์ได้ทันทีโดยไม่ต้องรอ (การบีบอัดวิดีโอฝั่งเซิร์ฟเวอร์จะทำเมื่อเปิด Firebase Storage)'] },\n")
rep("    function compressImageToMedia(file, maxDim = 1280, quality = 0.78) {", """    // v2.111.0 บีบอัดแบบปรับอัตโนมัติ: ถ้ายังใหญ่กว่า limit (ตัวอักษร data URL) ให้ลดขนาด/คุณภาพเป็นขั้นจนพอดี
    async function compressImageToMedia(file, maxDim = 1280, quality = 0.78, limit = 440000) {
      let dim = maxDim, q = quality, c = await compressImageToMediaOnce(file, dim, q);
      const lim = (maxDim <= 400) ? 200000 : limit;
      for (let i = 0; i < 6 && c.dataUrl.length > lim; i++) {
        dim = Math.max(480, Math.round(dim * 0.82)); q = Math.max(0.4, q - 0.07);
        c = await compressImageToMediaOnce(file, dim, q);
      }
      return c;
    }
    function compressImageToMediaOnce(file, maxDim = 1280, quality = 0.78) {""")
rep("""          const c = await compressImageToMedia(file, 1280, 0.78);
          pendingFeedMedia = { type: 'image',""", """          const __mt = document.getElementById('feedMediaMeta'); if (__mt) { __mt.textContent = `กำลังบีบอัดรูป (${(file.size / 1048576).toFixed(1)} MB)...`; document.getElementById('feedMediaPreview')?.classList.remove('hidden'); }
          const c = await compressImageToMedia(file, 1280, 0.78);
          pendingFeedMedia = { type: 'image',""")
rep("""        pendingFeedMedia = { type: 'video', src: objUrl, blob: file,""", """        if (file.size > 100 * 1048576) showToast(`วิดีโอใหญ่ ${(file.size / 1048576).toFixed(0)} MB — โพสต์ได้เลย แต่เก็บในเครื่อง/Drive เท่านั้น (ยังไม่ขึ้น Cloud จนกว่าจะเปิด Storage)`, 'info');
        pendingFeedMedia = { type: 'video', src: objUrl, blob: file,""")
rep("""const r = await compressImageToMedia(e.target.files[0], 1024, 0.7); if (r.dataUrl.length > 450000)""", """const r = await compressImageToMedia(e.target.files[0], 1024, 0.7); if (r.dataUrl.length > 480000)""")
rep("""const r = await compressImageToMedia(f, 1024, 0.7); if (r.dataUrl.length > 450000)""", """const r = await compressImageToMedia(f, 1024, 0.7); if (r.dataUrl.length > 480000)""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
