p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
rep("const APP_VERSION = '2.408.0';","const APP_VERSION = '2.409.0';")
rep("const APP_CHANGELOG = [\n","const APP_CHANGELOG = [\n      { v: '2.409.0', date: '2026-12-22', pub: ['💎 หน้าสนับสนุนใหม่ หรูหราเต็มจอ: เพชรหมุน 3D มงกุฎ ฝนทองลอย ปุ่มทองเรืองแสง “💎 สนับสนุนผ่าน Easy Donate” (ezdn.app/nakanochan) พร้อมรายการสิทธิ์ที่ได้ และ 🏆 Hall of Fame รายชื่อผู้สนับสนุน', '📨 โดเนทแล้วกด “แจ้งโดเนท” ใส่ยอด + แนบภาพหน้าจอยืนยัน → ทีมงานตรวจแล้วได้ป้าย 💎 Supporter ข้างชื่อ (ระบบเดิม) • ปุ่ม “💎 สนับสนุน RealWorld” ขึ้นให้ทุกคนในเมนูซ้ายและเมนูลัด ✦ • พร้อมเพย์ยังใช้ได้เป็นช่องทางสำรอง'], dev: ['tools/donate_v1.js: แทน rwDonate.open (เดิมเก็บที่ __rwDonOld = หน้าพร้อมเพย์) • แจ้งโดเนทเขียน donations+slips แบบเดิม (ไม่ต้องแก้ rules) • Hall of Fame จาก RW_SUPPORT ที่ยังไม่หมดอายุ + ชื่อจาก roster • ldDonate แสดงทุกคน, FAN +💎'], items: [] },\n")
rep("$('ldDonate')?.classList.toggle('hidden', !(own || (cfg && cfg.enabled && cfg.pp)));","$('ldDonate')?.classList.toggle('hidden', false);")
rep(">💎 สนับสนุนนักพัฒนา</button>",">💎 สนับสนุน RealWorld</button>")
rep("      { ic: '🆕', t: 'ประวัติอัปเดต',","      { ic: '💎', t: 'สนับสนุน RealWorld', d: 'โดเนท รับป้าย Supporter', ok: function () { return !!window.rwDonate; }, go: function () { window.rwDonate.open(); } },\n      { ic: '🆕', t: 'ประวัติอัปเดต',")
a=s.index("/* v2.403 แผงตั้งค่ารวม"); b=s.index("</script>",a)+len("</script>")
s=s[:b]+"\n<script>\n"+open('tools/donate_v1.js',encoding='utf-8').read()+"</script>"+s[b:]
open(p,'w',encoding='utf-8').write(s)
