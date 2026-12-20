"""v2.114.1 — ใส่ reCAPTCHA v3 site key (สาธารณะ) เปิด App Check"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.115.0';", "const APP_VERSION = '2.115.1';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.115.1', date: '2026-12-20', items: ['ความปลอดภัย: เปิดใช้ Firebase App Check (reCAPTCHA v3) ฝั่งแอป — ยังไม่บังคับ (Enforce) จนกว่าจะตรวจ Metrics'] },\n")
rep("var APPCHECK_SITE_KEY = '';", "var APPCHECK_SITE_KEY = '6LfbSkwuAAAAAApWwLizbGL5KgFMuUeffnz3cV3W';")
open(path, 'w', encoding='utf-8').write(s)
