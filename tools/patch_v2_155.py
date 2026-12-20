"""v2.155.0 ตรวจจับลิงก์ที่เปิดจากแอปอื่นบน Android (Chrome Custom Tab ผ่าน document.referrer android-app://)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.154.0';", "const APP_VERSION = '2.155.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.155.0', date: '2026-12-20', pub: ['จับได้ว่าเปิดลิงก์มาจากแอปอื่น (เช่น Messenger บน Android) แล้วแนะนำให้เปิดใน Chrome เพื่อล็อกอิน Google'], items: ['yukoIsInAppBrowser เพิ่มเช็ค document.referrer = android-app://<แพ็กเกจแอปอื่น> (Chrome Custom Tab ที่ UA เหมือน Chrome ปกติ) เก็บใน sessionStorage yuko_ref_app', 'ยกเว้นแอปที่เป็น Chrome / Google Search'] },\n")
rep("""    function yukoIsInAppBrowser() {
      const ua = navigator.userAgent || '';
      return /FBAN|FBAV|FB_IAB|Messenger|Line\\/|Instagram|MicroMessenger|TikTok|Twitter|; wv\\)|GSA\\//.test(ua);
    }""", """    function yukoIsInAppBrowser() {
      const ua = navigator.userAgent || '';
      if (/FBAN|FBAV|FB_IAB|Messenger|Line\\/|Instagram|MicroMessenger|TikTok|Twitter|; wv\\)|GSA\\//.test(ua)) return true;
      try {
        let r = sessionStorage.getItem('yuko_ref_app');
        if (r === null) { const ref = document.referrer || ''; r = /^android-app:\\/\\//.test(ref) ? ref : ''; sessionStorage.setItem('yuko_ref_app', r); }
        if (r && /Android/.test(ua) && !/^android-app:\\/\\/(com\\.android\\.chrome|com\\.google\\.android\\.googlequicksearchbox|com\\.google\\.android\\.gm)/.test(r)) return true;
      } catch (e) {}
      return false;
    }
    try { yukoIsInAppBrowser(); } catch (e) {}""")
open(path, 'w', encoding='utf-8').write(s)
