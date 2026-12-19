"""v2.86.0 (ส่วน C) — ย้ายข้อความแจ้งสถานะ (toast) ลงล่างกลางจอ พ้นมุมบนที่โดนรอยบาก/แถบสถานะบัง — python3 tools/patch_v2_86_c.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
POS = "fixed inset-x-0 mx-auto z-[9999] max-w-[92vw] w-max text-center justify-center"
STYLE = 'bottom: calc(env(safe-area-inset-bottom, 0px) + 88px)'
rep('''<div id="toast" class="fixed top-4 right-4 z-50 hidden px-4 py-2.5''', f'''<div id="toast" style="{STYLE}" class="{POS} hidden px-4 py-2.5''')
rep('''el.className = `fixed top-4 right-4 z-50 px-4 py-2.5''', f'''el.className = `{POS} px-4 py-2.5''')
rep("""'แก้บั๊ก: ล็อกอินอีเมลเดียวกันบนอีกเครื่อง""", """'ข้อความแจ้งสถานะ (เช่น รีเฟรชสำเร็จ) ย้ายมาอยู่ล่างกลางจอ ไม่โดนมุมจอ/รอยบากบังบน iPhone iPad', 'แก้บั๊ก: ล็อกอินอีเมลเดียวกันบนอีกเครื่อง""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.86.0 C')
