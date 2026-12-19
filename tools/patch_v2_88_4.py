"""v2.88.4 — ชื่อตั้งต้น "พี่แบงค์" บน Cloud ห้ามทับชื่อจริงในเครื่อง (ไม่ว่าเวลาใหม่กว่าแค่ไหน) — python3 tools/patch_v2_88_4.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("""        if (p.displayName && p.displayName !== u.displayName && (rTs >= lTs || (isPh(u.displayName) && !isPh(p.displayName)))) {""",
    """        const remoteIsPlaceholderOverReal = isPh(p.displayName) && !isPh(u.displayName); // v2.88.4
        if (p.displayName && p.displayName !== u.displayName && !remoteIsPlaceholderOverReal && (rTs >= lTs || (isPh(u.displayName) && !isPh(p.displayName)))) {""")
rep("""    const APP_VERSION = '2.88.3';""", """    const APP_VERSION = '2.88.4';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.88.4', date: '2026-12-20', items: ['แก้บั๊ก: ถ้าบน Cloud ค้างชื่อตั้งต้น "พี่แบงค์" (จากเครื่องที่ยังไม่อัปเดต) จะไม่ทับชื่อจริงในเครื่องอีกแล้ว และเครื่องที่มีชื่อจริงจะส่งชื่อจริงกลับขึ้น Cloud ให้ทุกเครื่องตรงกัน'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.88.4')
