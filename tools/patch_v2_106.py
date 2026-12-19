"""v2.106.0 — เสริมความปลอดภัย: กันรูป/ข้อมูลจาก Cloud ฝังโค้ด (XSS), จำกัดขนาดข้อมูลใน Rules, CSP พื้นฐาน — python3 tools/patch_v2_106.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.105.0';", "const APP_VERSION = '2.106.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.106.0', date: '2026-12-20', items: ['ความปลอดภัย: กรองรูป/อวาตาร์/ปกที่มาจากผู้ใช้อื่นบน Cloud ให้เป็นรูป data:image หรือลิงก์ https ที่ปลอดภัยเท่านั้น (กันฝังโค้ดอันตราย XSS) ทุกจุดที่แสดงผล', 'เพิ่ม Content-Security-Policy พื้นฐาน (ห้าม object/base แปลก) • Firestore Rules จำกัดขนาดรูป/ข้อความ/จำนวนสมาชิก และบังคับชนิดข้อมูล', 'ต้องอัปเดต Firestore Rules'] },\n")
# CSP พื้นฐานที่ไม่กระทบการทำงานเดิม
rep('  <meta charset="UTF-8" />', '  <meta charset="UTF-8" />\n  <meta http-equiv="Content-Security-Policy" content="object-src \'none\'; base-uri \'self\'; form-action \'self\'" />')
# ตัวกรอง src
rep("    function mentionize(text) {", """    // v2.106.0 กรอง src ที่มาจากผู้ใช้อื่น: รับเฉพาะ data:image (base64) หรือ https ที่ไม่มีอักขระหลุด attribute
    function safeSrc(v) {
      const t = String(v || '');
      if (t.length > 700000) return '';
      if (/^data:image\\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+\\/=_-]+$/.test(t)) return t;
      if (/^https:\\/\\/[^\\s"'<>`\\\\]+$/.test(t) && t.length < 2000) return t;
      return '';
    }
    function mentionize(text) {""")
rep("u.avatar = p.avatar; u.avatarUpdatedAt", "u.avatar = safeSrc(p.avatar); u.avatarUpdatedAt")
rep("u.coverPhoto = p.cover; u.coverUpdatedAt", "u.coverPhoto = safeSrc(p.cover); u.coverUpdatedAt")
rep("        if (p.avatar) u.avatar = p.avatar;\n        if (p.cover) u.coverPhoto = p.cover;", "        if (p.avatar) u.avatar = safeSrc(p.avatar);\n        if (p.cover) u.coverPhoto = safeSrc(p.cover);")
rep("if (m.msrc && !(ex.media && ex.media.src)) { ex.media = { type: 'image', src: m.msrc }; return true; }", "if (safeSrc(m.msrc) && !(ex.media && ex.media.src)) { ex.media = { type: 'image', src: safeSrc(m.msrc) }; return true; }")
rep("media: m.msrc ? { type: 'image', src: m.msrc }", "media: safeSrc(m.msrc) ? { type: 'image', src: safeSrc(m.msrc) }")
rep("const media = m.msrc ? { type: m.mtype || 'image', src: m.msrc } : null;", "const media = safeSrc(m.msrc) ? { type: 'image', src: safeSrc(m.msrc) } : null;")
rep('src="${p.msrc}" data-lb-group', 'src="${escapeHtml(safeSrc(p.msrc))}" data-lb-group', 2)
open(path, 'w', encoding='utf-8').write(s); print('ok')
