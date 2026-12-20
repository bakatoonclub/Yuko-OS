"""v2.114.0 — Firebase App Check (reCAPTCHA v3) พร้อมใช้: ใส่ site key ที่ APPCHECK_SITE_KEY แล้วเปิดทำงาน; ว่างไว้ = ปิด"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.113.1';", "const APP_VERSION = '2.114.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.114.0', date: '2026-12-20', items: ['ความปลอดภัย: เตรียมระบบ Firebase App Check (reCAPTCHA v3) กันบอต/สคริปต์ที่ไม่ใช่แอปเรายิง Firestore ตรงๆ — เปิดทำงานเมื่อใส่ site key (ว่างไว้ = ปิด ไม่กระทบการใช้งาน) • CSP เพิ่มโดเมน reCAPTCHA'] },\n")
# CSP
rep("script-src 'self' 'unsafe-inline' 'unsafe-eval' https://apis.google.com", "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.google.com https://www.gstatic.com https://apis.google.com")
rep("connect-src 'self' https://firestore.googleapis.com", "connect-src 'self' https://firebaseappcheck.googleapis.com https://www.google.com https://firestore.googleapis.com")
rep("https://accounts.google.com https://*.firebaseapp.com; object-src 'none'; base-uri 'self';", "https://accounts.google.com https://*.firebaseapp.com https://www.google.com https://recaptcha.google.com; object-src 'none'; base-uri 'self';")
rep("    var FIREBASE_SDK_VER = '11.10.0';\n", "    var FIREBASE_SDK_VER = '11.10.0';\n    // reCAPTCHA v3 site key (สาธารณะ ไม่ใช่รหัสลับ) — ว่างไว้ = ไม่เปิด App Check\n    var APPCHECK_SITE_KEY = '';\n")
rep("            C.app = fb.apps.length ? fb.app() : fb.initializeApp(cfg);\n", """            C.app = fb.apps.length ? fb.app() : fb.initializeApp(cfg);
            // App Check: เปิดเฉพาะเมื่อมี site key, ไม่ใช่โหมดทดสอบ/emulator, และไม่ใช่ localhost
            try {
              if (APPCHECK_SITE_KEY && !localStorage.getItem('yuko_firebase_emulator_v1') && !localStorage.getItem('yuko_firebase_config_override_v1') && !/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname)) {
                await loadScript(base + 'firebase-app-check-compat.js');
                fb.appCheck().activate(APPCHECK_SITE_KEY, true);
                C.appCheck = true;
              }
            } catch (e) { C.appCheck = false; }
""")
open(path, 'w', encoding='utf-8').write(s)
