"""v2.153.0 ล็อกอิน Google ในเบราว์เซอร์ในแอป (Messenger/LINE/IG/FB/WebView): ตรวจจับแล้วพาไปเปิดใน Chrome/Safari"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.152.0';", "const APP_VERSION = '2.153.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.153.0', date: '2026-12-20', pub: ['ถ้าเปิดลิงก์จาก Messenger/LINE/Facebook/Instagram แล้วล็อกอิน Google ไม่ได้ ระบบจะพาไปเปิดใน Chrome หรือ Safari ให้'], items: ['ตรวจ in-app browser / Android WebView (FBAN, FBAV, Messenger, Line, Instagram, TikTok, wv) ก่อนล็อกอิน Google', 'Android: ปุ่มเปิดใน Chrome ด้วย intent://; iOS: ขั้นตอนเปิดใน Safari + ปุ่มคัดลอกลิงก์', 'หน้าต้อนรับแสดงแถบเตือนเมื่ออยู่ในเบราว์เซอร์ในแอป'] },\n")
rep("    async function startGoogleAccountLogin(linkCurrentOpt, preFbUser) {\n      const __linkCurrent = linkCurrentOpt === true;", """    // v2.153: เบราว์เซอร์ในแอป (Messenger/LINE/IG/FB/WebView) ทำให้หน้า Google/Firebase ใช้ไม่ได้
    function yukoIsInAppBrowser() {
      const ua = navigator.userAgent || '';
      return /FBAN|FBAV|FB_IAB|Messenger|Line\\/|Instagram|MicroMessenger|TikTok|Twitter|; wv\\)|GSA\\//.test(ua);
    }
    function yukoShowOpenExternal() {
      document.getElementById('openExtSheet')?.remove();
      const ua = navigator.userAgent || ''; const isAnd = /Android/.test(ua);
      const url = BASE_PUBLIC_APP_URL;
      const intent = 'intent://' + url.replace(/^https?:\\/\\//, '') + '#Intent;scheme=https;package=com.android.chrome;end';
      const el = document.createElement('div'); el.id = 'openExtSheet';
      el.style.cssText = 'position:fixed;inset:0;z-index:2147482000;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:20px';
      el.innerHTML = `<div style="background:#18191a;border:1px solid rgba(255,255,255,.15);border-radius:20px;padding:20px;max-width:360px;width:100%;color:#fff;text-align:center">
        <div style="font-size:34px">🌐</div>
        <div style="font-weight:800;font-size:16px;margin-top:6px">เปิดใน ${isAnd ? 'Chrome' : 'Safari'} ก่อนนะคะ</div>
        <p style="font-size:12px;color:#cbd5e1;margin:8px 0 14px;line-height:1.6">ตอนนี้เปิดอยู่ในเบราว์เซอร์ของแอปอื่น (เช่น Messenger/LINE/Facebook) ทำให้ล็อกอิน Google ไม่ได้ ต้องเปิดในเบราว์เซอร์หลักของเครื่อง</p>
        ${isAnd ? `<a href="${intent}" style="display:block;padding:13px;border-radius:14px;background:#10b981;color:#052e1b;font-weight:800;text-decoration:none">เปิดใน Chrome</a>` : `<div style="text-align:left;font-size:12px;color:#e2e8f0;line-height:1.8;background:rgba(255,255,255,.08);border-radius:12px;padding:10px">1️⃣ แตะปุ่ม <b>⋯</b> หรือ <b>แชร์</b> ของแอปนี้<br>2️⃣ เลือก <b>เปิดใน Safari</b></div>`}
        <button type="button" id="openExtCopy" style="width:100%;margin-top:10px;padding:12px;border-radius:14px;background:#0ea5e9;color:#fff;font-weight:700">คัดลอกลิงก์ ไปเปิดเอง</button>
        <button type="button" id="openExtClose" style="margin-top:12px;font-size:12px;color:#94a3b8;text-decoration:underline">ปิด</button></div>`;
      document.body.appendChild(el);
      el.querySelector('#openExtClose').onclick = () => el.remove();
      el.querySelector('#openExtCopy').onclick = async () => { try { await navigator.clipboard.writeText(url); showToast('คัดลอกลิงก์แล้ว นำไปวางใน Chrome/Safari ได้เลยค่ะ', 'success'); } catch (e) { window.prompt('คัดลอกลิงก์นี้', url); } };
    }
    window.yukoIsInAppBrowser = yukoIsInAppBrowser; window.yukoShowOpenExternal = yukoShowOpenExternal;

    async function startGoogleAccountLogin(linkCurrentOpt, preFbUser) {
      const __linkCurrent = linkCurrentOpt === true;
      if (!preFbUser && yukoIsInAppBrowser()) { yukoShowOpenExternal(); return; }""")
rep("""<div id="welcomeGate" class="hidden">
  <div style="width:100%;max-width:360px;text-align:center;color:#fff">""", """<div id="welcomeGate" class="hidden">
  <div style="width:100%;max-width:360px;text-align:center;color:#fff">
    <div id="wgInApp" class="hidden" style="margin-bottom:14px;padding:10px 12px;border-radius:14px;background:rgba(245,158,11,.18);border:1px solid rgba(245,158,11,.5);font-size:12px;color:#fde68a;line-height:1.5">⚠️ คุณเปิดอยู่ในเบราว์เซอร์ของแอปอื่น ล็อกอิน Google อาจไม่ได้ <button type="button" id="wgOpenExt" style="text-decoration:underline;font-weight:800">วิธีเปิดใน Chrome/Safari</button></div>""")
rep("    var wg = document.getElementById('welcomeGate'); if (wg) { wg.classList.toggle('hidden', !g);", "    var wg = document.getElementById('welcomeGate'); if (wg) { var ia = document.getElementById('wgInApp'); if (ia && typeof yukoIsInAppBrowser === 'function') ia.classList.toggle('hidden', !yukoIsInAppBrowser()); wg.classList.toggle('hidden', !g);")
rep("    var t = e.target.closest && e.target.closest('#wgLogin,#wgRegister,#wgGoogle'); if (!t) return;", "    if (e.target.closest && e.target.closest('#wgOpenExt')) { if (typeof yukoShowOpenExternal === 'function') yukoShowOpenExternal(); return; }\n    var t = e.target.closest && e.target.closest('#wgLogin,#wgRegister,#wgGoogle'); if (!t) return;")
open(path, 'w', encoding='utf-8').write(s)
