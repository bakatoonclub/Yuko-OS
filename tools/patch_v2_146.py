"""v2.146.0 Google GIS ใช้ Web client ID ของ Firebase (375277405735-…) แทน Client ID ของ Drive ที่คนละโปรเจกต์"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.145.0';", "const APP_VERSION = '2.146.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.146.0', date: '2026-12-20', pub: ['ปรับการเข้าสู่ระบบด้วย Google ให้ใช้รหัสของระบบ Firebase โดยตรง'], items: ['แผ่นปุ่ม Google (GIS) ใช้ Web client ID ของ Firebase 375277405735-… (ตรงกับ audience ที่ Firebase ยอมรับ) แทน Client ID ของ Drive', 'แสดง error.message ประกอบรหัสเมื่อ GIS ล้มเหลว'] },\n")
rep("            const cid = ((state.drive && state.drive.clientId) || '137988400234-j2806mc91n5l28la6ltak1h8c4hbhj8h.apps.googleusercontent.com').trim();",
    "            const cid = '375277405735-mp0dogc7b686k9kj81e5p9nukgugs63b.apps.googleusercontent.com'; // Web client ID ของ Firebase (Authentication > Google > Web SDK configuration)")
rep("          const __c2 = (err && err.code) || (err && err.message) || __code || 'unknown';", "          const __c2 = (err && err.code) || (err && err.message) || __code || 'unknown';\n          try { console.warn('google login error', err); } catch (e0) {}")
open(path, 'w', encoding='utf-8').write(s)
