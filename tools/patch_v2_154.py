"""v2.154.0 เข้าใช้ได้ทุกแอป: ในเบราว์เซอร์ในแอป (Google ถูกบล็อกโดย Google เอง) ให้ใช้อีเมล/Username สมัครและล็อกอินได้ทันที"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.153.0';", "const APP_VERSION = '2.154.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.154.0', date: '2026-12-20', pub: ['เปิดลิงก์จากแอปไหนก็สมัคร/ล็อกอินได้ด้วยอีเมลทันที ไม่ต้องเปิดเบราว์เซอร์อื่น'], items: ['หน้าต่าง เปิดใน Chrome/Safari เพิ่มปุ่ม ใช้อีเมลสมัคร/ล็อกอินในหน้านี้เลย (ไม่พึ่ง popup Google)', 'แถบเตือนหน้าต้อนรับในเบราว์เซอร์ในแอป: ชี้ว่าอีเมลใช้ได้ทันที', 'หมายเหตุ: Google บล็อกการล็อกอินในเบราว์เซอร์ฝังตัวเอง (disallowed_useragent) แก้ฝั่งเราไม่ได้'] },\n")
rep("""        <button type="button" id="openExtCopy" style="width:100%;margin-top:10px;padding:12px;border-radius:14px;background:#0ea5e9;color:#fff;font-weight:700">คัดลอกลิงก์ ไปเปิดเอง</button>""",
"""        <button type="button" id="openExtCopy" style="width:100%;margin-top:10px;padding:12px;border-radius:14px;background:#0ea5e9;color:#fff;font-weight:700">คัดลอกลิงก์ ไปเปิดเอง</button>
        <button type="button" id="openExtEmail" style="width:100%;margin-top:8px;padding:12px;border-radius:14px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);color:#fff;font-weight:700">✉️ ใช้อีเมลสมัคร/ล็อกอินในหน้านี้เลย</button>""")
rep("      el.querySelector('#openExtClose').onclick = () => el.remove();", """      el.querySelector('#openExtClose').onclick = () => el.remove();
      el.querySelector('#openExtEmail').onclick = () => { el.remove(); try { openAuthModal(); setTimeout(() => { (document.getElementById('loginUsername') || {}).focus && document.getElementById('loginUsername').focus(); }, 150); } catch (e) {} };""")
rep("ล็อกอิน Google อาจไม่ได้ <button type=\"button\" id=\"wgOpenExt\" style=\"text-decoration:underline;font-weight:800\">วิธีเปิดใน Chrome/Safari</button>", "Google อาจใช้ไม่ได้ แต่ <b>สมัคร/ล็อกอินด้วยอีเมลได้ทันที</b> หรือ <button type=\"button\" id=\"wgOpenExt\" style=\"text-decoration:underline;font-weight:800\">เปิดใน Chrome/Safari</button>")
open(path, 'w', encoding='utf-8').write(s)
