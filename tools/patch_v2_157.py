"""v2.157.0 ล็อกอิน Google บนมือถือ: เลิกใช้ popup ของ Firebase (ขึ้น 'requested action is invalid') ใช้ GIS ตรง"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.156.0';", "const APP_VERSION = '2.157.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.157.0', date: '2026-12-20', pub: ['แก้ล็อกอินด้วย Google บนมือถือที่ขึ้น The requested action is invalid'], items: ['มือถือ/แท็บเล็ตเลิกใช้ signInWithPopup (หน้า firebaseapp.com ส่งผลกลับไม่ได้) ใช้ Google Identity Services ตรง', 'ถ้า popup ล้มเหลวด้วย error อื่นบนคอม ก็ fallback ไป GIS'] },\n")
rep("""        try { __fbUser = preFbUser || await window.YukoCloud.signInWithGooglePopup(); }
        catch (err) {""", """        const __mobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.platform));
        try {
          if (preFbUser) __fbUser = preFbUser;
          else if (__mobile) { const e0 = new Error('mobile-gis'); e0.code = 'auth/operation-not-supported-in-this-environment'; throw e0; }
          else __fbUser = await window.YukoCloud.signInWithGooglePopup();
        }
        catch (err) {""")
rep("if (__code === 'auth/popup-blocked' || __code === 'auth/operation-not-supported-in-this-environment' || __code === 'auth/web-storage-unsupported') {",
    "if (__code === 'auth/popup-blocked' || __code === 'auth/operation-not-supported-in-this-environment' || __code === 'auth/web-storage-unsupported' || __code === 'auth/internal-error' || __code === 'auth/network-request-failed' || !__code) {")
open(path, 'w', encoding='utf-8').write(s)
