#!/usr/bin/env python3
"""หา id ที่โมดูล tools/*_v1.js สร้าง แล้วไปซ้ำกับโค้ดส่วนอื่นใน index.html (เคยทำให้น้องสัตว์เลี้ยงโดนพื้นดำของเครื่องเล่นเพลง)"""
import re, glob, sys
s = open('index.html', encoding='utf-8').read()
mods = {f: open(f, encoding='utf-8').read() for f in glob.glob('tools/*_v1.js')}
mods = {f: m for f, m in mods.items() if m in s}  # เฉพาะโมดูลที่ฝังตรงกัน (ไฟล์เก่าบางตัวไม่ซิงค์แล้ว)
rest = s
for m in mods.values():
    rest = rest.replace(m, '')
rx = re.compile(r"""(?:\.id\s*=\s*|\sid=\\?["'])['"]?(rw[A-Za-z0-9_-]+)['"\\]""")
made = lambda t: set(rx.findall(t))
bad = []
other = made(rest)
for f, m in mods.items():
    for i in made(m) & other:
        bad.append((f, i))
    for g, n in mods.items():
        if f < g:
            bad += [(f + ' + ' + g, i) for i in made(m) & made(n)]
print('ID_COLLISIONS:', sorted(bad))
