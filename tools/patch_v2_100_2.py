"""v2.100.2 — สิทธิ์สมาชิกเป็นช่องติ๊กเปิดไว้เลย แอดมินติ๊กออกได้ — python3 tools/patch_v2_100_2.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.100.1';", "const APP_VERSION = '2.100.2';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.100.2', date: '2026-12-20', items: ['แผงแอดมิน: สิทธิ์ของสมาชิกแต่ละคนแสดงเป็นช่องติ๊กกางไว้เลย (ติ๊กอยู่ = มีสิทธิ์) แอดมิน/เจ้าของติ๊กออกเพื่อถอนสิทธิ์ได้ทันที • ผู้ที่แก้ไม่ได้จะเห็นเป็นช่องติ๊กแบบอ่านอย่างเดียว'] },\n")
rep("""            ? `<details class="mt-2"><summary class="text-[12px] text-sky-300 cursor-pointer py-1">⚙️ สิทธิ์รายคน</summary>""", """            ? `<details open class="mt-2"><summary class="text-[12px] text-sky-300 cursor-pointer py-1">✅ สิทธิ์ของสมาชิก (ติ๊กออก = ถอนสิทธิ์)</summary>""")
rep("""</label>`).join('')}</div></details>`
            : '';""", """</label>`).join('')}</div></details>`
            : `<details class="mt-2"><summary class="text-[12px] text-slate-400 cursor-pointer py-1">สิทธิ์ (อ่านอย่างเดียว)</summary><div class="grid grid-cols-2 gap-1.5 mt-1">${PERMS.map(([k, lbl]) => `<label class="flex items-center gap-2 text-[12px] text-slate-300 bg-slate-900/50 rounded-lg px-2 py-2"><input type="checkbox" class="w-4 h-4" disabled ${r.perms[k] !== false ? 'checked' : ''}>${lbl}</label>`).join('')}</div></details>`;""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
