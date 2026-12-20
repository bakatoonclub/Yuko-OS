"""v2.151.0 หน้าต้อนรับ (Welcome): ยังไม่ล็อกอิน/ไม่เป็นสมาชิก ห้ามใช้ระบบทั้งหมดจนกว่าจะล็อกอินหรือสมัคร"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.150.0';", "const APP_VERSION = '2.151.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.151.0', date: '2026-12-20', pub: ['ต้องเข้าสู่ระบบหรือสมัครสมาชิกก่อนจึงจะใช้งานระบบและผู้ช่วย AI ได้ มีหน้าต้อนรับสำหรับเข้าสู่ระบบ/สมัคร'], items: ['หน้าต้อนรับ #welcomeGate ครอบทั้งแอปเมื่อ getCurrentUser() เป็น null (z 9000, หน้าต่างล็อกอิน/ข้อกำหนดอยู่เหนือกว่า)', 'ปุ่ม: เข้าสู่ระบบ / สมัครสมาชิก / ดำเนินการต่อด้วย Google', 'ปิดอัตโนมัติทันทีที่ล็อกอินสำเร็จ (sync ทุก 0.8 วิ + หลัง login)'] },\n")
rep("body.y-guest .fb-floating-nav { grid-template-columns: repeat(5, minmax(0, 1fr)) !important; }", """body.y-guest .fb-floating-nav { grid-template-columns: repeat(5, minmax(0, 1fr)) !important; }
body.y-guest #authModal { z-index: 9100 !important; }
body.y-guest #termsModal { z-index: 9200 !important; }
#welcomeGate { position: fixed; inset: 0; z-index: 9000; display: flex; align-items: center; justify-content: center; padding: 24px; background: radial-gradient(900px 600px at 50% 0%, #312e81 0%, #0b1020 65%); overflow-y: auto; }
#welcomeGate.hidden { display: none; }
#welcomeGate .wg-logo { width: 96px; height: 96px; border-radius: 28px; object-fit: cover; box-shadow: 0 10px 40px rgba(99,102,241,.5); }""")
rep("""<style>
/* v2.143.0 โหมดผู้เยี่ยมชม */""", """<div id="welcomeGate" class="hidden">
  <div style="width:100%;max-width:360px;text-align:center;color:#fff">
    <img class="wg-logo mx-auto" id="wgLogo" alt="Yuko OS" src="">
    <div style="font-size:26px;font-weight:900;margin-top:16px">ยินดีต้อนรับสู่ Yuko OS</div>
    <p style="font-size:13px;color:#cbd5e1;margin-top:8px;line-height:1.6">โซเชียล แชต ผู้ช่วย AI และคอมมูนิตี้ในที่เดียว<br>เข้าสู่ระบบหรือสมัครสมาชิกก่อนเริ่มใช้งานนะคะ</p>
    <button type="button" id="wgLogin" style="width:100%;margin-top:22px;padding:14px;border-radius:16px;background:#0ea5e9;color:#fff;font-weight:800;font-size:15px">เข้าสู่ระบบ</button>
    <button type="button" id="wgRegister" style="width:100%;margin-top:10px;padding:14px;border-radius:16px;background:#10b981;color:#052e1b;font-weight:800;font-size:15px">สมัครสมาชิกใหม่</button>
    <button type="button" id="wgGoogle" style="width:100%;margin-top:10px;padding:13px;border-radius:16px;background:#fff;color:#111827;font-weight:700;font-size:14px">G  ดำเนินการต่อด้วย Google Account</button>
    <p style="font-size:10px;color:#64748b;margin-top:16px">การใช้งานถือว่ายอมรับข้อกำหนดและนโยบายความเป็นส่วนตัว</p>
  </div>
</div>
<style>
/* v2.143.0 โหมดผู้เยี่ยมชม */""")
rep("    document.body.classList.toggle('y-guest', g);\n    if (!g) return;", """    document.body.classList.toggle('y-guest', g);
    var wg = document.getElementById('welcomeGate'); if (wg) { wg.classList.toggle('hidden', !g); if (g) { var lg = document.getElementById('wgLogo'); if (lg && !lg.src && typeof getAiAvatar === 'function') { try { lg.src = getAiAvatar(); } catch (e) {} } } }
    if (!g) return;""")
rep("  var tries = 0;\n  (function wrapSwitch() {", """  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('#wgLogin,#wgRegister,#wgGoogle'); if (!t) return;
    if (typeof openAuthModal === 'function') openAuthModal();
    if (t.id === 'wgRegister') { var r = document.getElementById('authTabRegister'); if (r) r.click(); }
    if (t.id === 'wgGoogle') { var gb = document.getElementById('btnAuthGoogle'); if (gb) gb.click(); }
  });
  var tries = 0;
  (function wrapSwitch() {""")
open(path, 'w', encoding='utf-8').write(s)
