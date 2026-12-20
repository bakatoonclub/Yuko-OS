"""v2.120.0 — ประวัติการแก้ไขเต็มเห็นเฉพาะแอดมิน; ผู้ใช้ทั่วไปเห็นเวอร์ชัน + ไฮไลต์ที่คัดแล้ว (pub)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.119.0';", "const APP_VERSION = '2.120.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.120.0', date: '2026-12-20', pub: ['ประวัติการอัปเดตแบบละเอียดแสดงเฉพาะผู้ดูแล — ผู้ใช้ทั่วไปเห็นเวอร์ชันและไฮไลต์สำคัญ'], items: ['ประวัติการแก้ไข (changelog) เต็มเห็นเฉพาะแอดมิน/เจ้าของ (isOwnerOrAdminUser) • ผู้ใช้ทั่วไปเห็นเลขเวอร์ชัน + รายการ pub ที่คัดไว้ต่อรุ่น (ไม่มี pub = ไม่แสดง)'] },\n")
PUB = {
 '2.119.0': ['วิดีโอในฟีดเล่นอัตโนมัติแบบปิดเสียง (ปิดได้ที่เมนู ⚙️)', 'อนิเมชันยูไอนุ่มขึ้น'],
 '2.118.0': ['ลบโพสต์วิดีโอแล้วไฟล์วิดีโอถูกลบจากที่เก็บด้วย'],
 '2.117.0': ['วิดีโออัปโหลดขึ้น Cloud เล่นลื่นขึ้น เลือกคุณภาพได้ (360p/720p/1080p)'],
 '2.116.0': ['แชร์โพสต์ได้จากไทม์ไลน์ (รีโพสต์/ส่งหาเพื่อน/แชร์ออกนอกแอป)', 'แก้วิดีโอที่เล่นไม่ได้'],
 '2.115.0': ['ไทม์ไลน์ของตัวเองหน้าตาเหมือนฟีด คอมเมนต์/ลบโพสต์ได้ (ยืนยันก่อนลบ)'],
 '2.113.0': ['แอดมินได้รับแจ้งเตือนที่กระดิ่งเมื่อมีรายงาน/ข้อเสนอใหม่'],
 '2.113.1': ['แก้ปิดโปรไฟล์คนอื่นไม่ได้ / รองรับการปัดย้อนกลับ'],
}
import re
for v, pub in PUB.items():
    m = re.search(r"\{ v: '%s', date: '([0-9-]+)', items:" % re.escape(v), s)
    assert m and len(re.findall(r"\{ v: '%s', date" % re.escape(v), s)) == 1, v
    arr = ', '.join("'" + x + "'" for x in pub)
    s = s[:m.start()] + "{ v: '%s', date: '%s', pub: [%s], items:" % (v, m.group(1), arr) + s[m.end():]
rep("      box.innerHTML = banner + APP_CHANGELOG.map((rel, i) => `",
    """      const isAdm = (typeof isOwnerOrAdminUser === 'function') && isOwnerOrAdminUser();
      const rels = isAdm ? APP_CHANGELOG : APP_CHANGELOG.filter(r => Array.isArray(r.pub) && r.pub.length).slice(0, 12);
      const admNote = isAdm ? '<div class="text-[10px] text-amber-300 text-center">🔒 ประวัติแบบเต็ม — เห็นเฉพาะแอดมิน (ผู้ใช้ทั่วไปเห็นเฉพาะไฮไลต์)</div>' : '';
      box.innerHTML = banner + admNote + rels.map((rel, i) => `""")
rep("            ${rel.items.map(it => `<li>${escapeHtml(it)}</li>`).join('')}\n          </ul>\n        </div>\n      `).join('') + resolvedHtml;",
    "            ${(isAdm ? rel.items : rel.pub).map(it => `<li>${escapeHtml(it)}</li>`).join('')}\n          </ul>\n        </div>\n      `).join('') + resolvedHtml;")
open(path, 'w', encoding='utf-8').write(s)
