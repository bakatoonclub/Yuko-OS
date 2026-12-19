"""v2.90.1 — พักโปรเจกต์ผู้ช่วย AI: ซ่อนทุกปุ่มทางเข้า (เปิดคืนได้ด้วย body.ai-on) — python3 tools/patch_v2_90_1.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep('</head>', '<style>/* v2.90.1 พักผู้ช่วย AI — เปิดคืน: document.body.classList.add("ai-on") */ body:not(.ai-on) .ai-feature{display:none!important}</style>\n</head>')
rep('''        <button data-tab="chat" class="nav-btn w-full flex''', '''        <button data-tab="chat" class="ai-feature nav-btn w-full flex''')
rep('''      <button data-tab="chat" class="nav-btn touch-target flex''', '''      <button data-tab="chat" class="ai-feature nav-btn touch-target flex''')
rep('''    <nav class="lg:hidden fb-floating-nav grid grid-cols-6 gap-0.5 items-center">''', '''    <nav class="lg:hidden fb-floating-nav grid grid-cols-5 gap-0.5 items-center">''')
rep('''<button type="button" data-menu-go="ai" data-menu-label="ยูโกะ AI ผู้ช่วยส่วนตัว" class="menu-card ''', '''<button type="button" data-menu-go="ai" data-menu-label="ยูโกะ AI ผู้ช่วยส่วนตัว" class="ai-feature menu-card ''')
rep('''<button type="button" id="btnFcGoAssistant" class="ml-auto''', '''<button type="button" id="btnFcGoAssistant" class="ai-feature ml-auto''')
rep("""    const APP_VERSION = '2.90.0';""", """    const APP_VERSION = '2.90.1';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.90.1', date: '2026-12-20', items: ['พักโปรเจกต์ผู้ช่วย AI ไว้ก่อน: ซ่อนปุ่มแชทผู้ช่วยในแถบล่าง แถบข้าง การ์ดเมนู และหน้าแชทเพื่อน (ข้อมูลและโค้ดยังอยู่ครบ เปิดคืนได้ภายหลัง)'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.90.1')
