import re
p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
css='''  <style id="rwDrawerCss">
    #fbLeftDrawerPanel{background:linear-gradient(180deg,#191a1f 0%,#121317 100%);border-radius:0 28px 28px 0;border-right:1px solid rgba(255,255,255,.07)}
    #fbLeftDrawerPanel>div:first-child{background:transparent!important;border:0!important;padding-top:max(env(safe-area-inset-top),14px);padding-bottom:10px}
    #ldUserName{font-size:16px}
    #fbLeftDrawerPanel .grid.grid-cols-3{gap:10px}
    #fbLeftDrawerPanel .grid.grid-cols-3>button{background:rgba(255,255,255,.055)!important;border-radius:20px!important;padding:14px 6px!important;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;transition:transform .15s,background .2s}
    #fbLeftDrawerPanel .grid.grid-cols-3>button:active{transform:scale(.94)}
    #fbLeftDrawerPanel .grid.grid-cols-3>button.hidden{display:none}
    #fbLeftDrawerPanel .grid.grid-cols-3>button>.text-lg{font-size:24px;line-height:1;margin:0}
    #fbLeftDrawerPanel .grid.grid-cols-3>button>.text-xs{font-size:11px;font-weight:700;margin:0;color:#e5e7eb}
    #fbLeftDrawerPanel .grid.grid-cols-3>button.col-span-3{flex-direction:row;justify-content:space-between;padding:12px 16px!important;border-radius:18px!important}
    #fbLeftDrawerPanel .rwld-sec{background:rgba(255,255,255,.04);border-radius:22px;padding:4px 6px}
    #fbLeftDrawerPanel .rwld-sec>button[data-ld-acc]{padding:12px 10px;font-size:13px;font-weight:700;color:#e5e7eb}
    #fbLeftDrawerPanel .rwld-sec>div{padding-bottom:6px}
    #fbLeftDrawerPanel .rwld-sec>div>button{background:transparent!important;border:0!important;border-radius:14px!important;padding:11px 12px!important;font-size:13px!important;font-weight:600!important;color:#cbd5e1!important}
    #fbLeftDrawerPanel .rwld-sec>div>button:hover,#fbLeftDrawerPanel .rwld-sec>div>button:active{background:rgba(255,255,255,.07)!important}
    #fbLeftDrawerPanel [data-ld-action="switch"]{background:transparent!important;color:#94a3b8!important;font-weight:600!important}
    #fbLeftDrawerPanel [data-ld-action="logout"]{background:transparent!important;border-color:rgba(251,113,133,.25)!important;border-radius:999px!important;color:#fda4af!important;font-weight:600!important}
  </style>
'''
rep('    <div id="fbLeftDrawerPanel" class','  '+css+'    <div id="fbLeftDrawerPanel" class')
# grid 3 cols
rep('<div class="grid grid-cols-2 gap-2">\n          <button type="button" id="ldCosplayBtn"','<div class="grid grid-cols-3 gap-2">\n          <button type="button" id="ldCosplayBtn"')
rep('<button type="button" data-ld-action="qr" class="col-span-2 p-3','<button type="button" data-ld-action="qr" class="col-span-3 p-3')
# hide feed tile (duplicate of bottom nav), add groups tile after friends
rep('<button type="button" data-ld-action="feed" class="p-3','<button type="button" data-ld-action="feed" class="hidden p-3')
rep('''          <button type="button" id="ldCreatorDashBtn"''','''          <button type="button" data-ld-action="groups" class="p-3 rounded-xl bg-[#242526] text-left transition">
            <div class="text-lg">🫧</div>
            <div class="text-xs font-bold text-white mt-1">กลุ่ม</div>
          </button>
          <button type="button" id="ldCreatorDashBtn"''')
# accordions: restyle wrappers
rep('<div class="border-t border-white/10 pt-2">\n          <button type="button" data-ld-acc="ldAccHelp"','<div class="rwld-sec">\n          <button type="button" data-ld-acc="ldAccHelp"')
rep('<div class="border-t border-white/10 pt-2">\n          <button type="button" data-ld-acc="ldAccSettings"','<div class="rwld-sec">\n          <button type="button" data-ld-acc="ldAccSettings"')
rep("<span>⚙️ การตั้งค่าและความเป็นส่วนตัว</span>","<span>🔐 บัญชี & ความปลอดภัย</span>")
rep("<span>❓ ความช่วยเหลือและการสนับสนุน</span>","<span>💬 ช่วยเหลือ & อัปเดต</span>")
rep('<div id="ldAccSettings" class="space-y-1 pl-1">','<div id="ldAccSettings" class="hidden space-y-0.5">')
rep('<div id="ldAccHelp" class="hidden space-y-1 pl-1">','<div id="ldAccHelp" class="hidden space-y-0.5">')
# split: new app accordion before notifications row
m=re.search(r'            <button type="button" data-ld-action="notifications"',s); assert m
a=m.start()
new='''          </div>
        </div>
        <div class="rwld-sec">
          <button type="button" data-ld-acc="ldAccApp" class="w-full flex items-center justify-between px-2 py-2.5 text-sm font-bold text-white">
            <span>🎀 ปรับแต่งแอป</span><span class="text-slate-400">⌄</span>
          </button>
          <div id="ldAccApp" class="hidden space-y-0.5">
'''
s=s[:a]+new+s[a:]
# changelog row in help
rep('            <button type="button" data-ld-action="update"','            <button type="button" data-ld-action="changelog" class="w-full text-left px-3 py-2.5 rounded-xl bg-[#242526] text-xs font-semibold text-slate-200">📜 ประวัติการอัปเดต</button>\n            <button type="button" data-ld-action="update"')
# actions
rep("        else if (act === 'update') checkForNewVersion(true);","        else if (act === 'update') checkForNewVersion(true);\n        else if (act === 'changelog') { if (typeof openChangelogModal === 'function') openChangelogModal(); }\n        else if (act === 'groups') { setTimeout(() => document.getElementById('btnOpenGroups')?.click(), 80); }")
# handle text
rep("if (hdEl) hdEl.textContent = cu ? `@${cu.username} • ดูโปรไฟล์ของคุณ` : 'แตะเพื่อเข้าสู่ระบบ';","if (hdEl) hdEl.textContent = cu ? 'ดูโปรไฟล์ของคุณ ›' : 'แตะเพื่อเข้าสู่ระบบ';")
rep("const APP_VERSION = '2.191.0';","const APP_VERSION = '2.192.0';")
rep("      { v: '2.191.0',","      { v: '2.192.0', date: '2026-12-20', pub: ['เมนูซ้ายจัดใหม่แบบมินิมอล: ปุ่มลัดเป็นไอคอนกลม 3 คอลัมน์ (เพื่อน กลุ่ม คอสเพลย์&ตลาด ที่บันทึกไว้ ความทรงจำ QR) และหมวดพับเก็บ 3 หมวด บัญชี&ความปลอดภัย / ปรับแต่งแอป / ช่วยเหลือ&อัปเดต', 'เพิ่มทางเข้า กลุ่ม และ ประวัติการอัปเดต ในเมนูซ้าย ตัดปุ่มฟีดข่าวที่ซ้ำกับแถบล่างออก ไม่โชว์ @username'], items: ['rwDrawerCss: restyle fbLeftDrawerPanel, ldAccApp, data-ld-action groups/changelog'] },\n      { v: '2.191.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.191.0**","**v2.192.0**",1).rstrip('\n')+"\n- v2.192: เมนูซ้ายมินิมอล (กริด 3 คอลัมน์ + 3 หมวดพับ), เพิ่มกลุ่ม/ประวัติอัปเดต, ซ่อน @username\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
