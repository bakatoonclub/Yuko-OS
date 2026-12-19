"""v2.84.1 — ใส่ firebaseConfig จริงของโปรเจกต์ yuko-os-601b1"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n}: {old[:80]}'; s = s.replace(old, new)
rep("""    var FIREBASE_CONFIG = null; // ใส่ค่า firebaseConfig จาก Firebase Console (เป็นค่าสาธารณะ ไม่ใช่รหัสลับ)""",
"""    // ค่าสาธารณะจาก Firebase Console (ไม่ใช่รหัสลับ — ความปลอดภัยอยู่ที่ firestore.rules)
    var FIREBASE_CONFIG = {
      apiKey: 'AIzaSyDL6LPAjryFX-isnLdCXUj3y9wiaKVpMN0',
      authDomain: 'yuko-os-601b1.firebaseapp.com',
      projectId: 'yuko-os-601b1',
      storageBucket: 'yuko-os-601b1.firebasestorage.app',
      messagingSenderId: '375277405735',
      appId: '1:375277405735:web:7053aa0a5bdb831b61b002'
    };""")
rep("""    const APP_VERSION = '2.84.0';""", """    const APP_VERSION = '2.84.1';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.84.1', date: '2026-12-19', items: ['เชื่อมแอปเข้ากับโปรเจกต์ Firebase ของ Yuko OS (yuko-os-601b1) — สถานะ ☁️ Cloud ในหน้าตั้งค่าจะขึ้น "เชื่อมต่อแล้ว"'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('OK patched')
