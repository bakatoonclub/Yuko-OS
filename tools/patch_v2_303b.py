p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("${rel.items.map(it => `<li>${escapeHtml(it)}</li>`).join('')}</ul></details>` : '';","${__tech.map(it => `<li>${escapeHtml(it)}</li>`).join('')}</ul></details>` : '';")
rep("const isAdm = (typeof isOwnerOrAdminUser === 'function') && isOwnerOrAdminUser();\n      window.__clPrev = prevVersion;","const isAdm0 = (typeof isOwnerOrAdminUser === 'function') && isOwnerOrAdminUser(); const isAdm = isAdm0 && !window.__clAsUser;\n      window.__clPrev = prevVersion;")
rep("""const admNote = isAdm ? '<div class="text-[10px] text-amber-300 text-center">🔒 แอดมิน: กดดู "รายละเอียดเทคนิค" ของแต่ละเวอร์ชันได้</div>' : '';""","""const admNote = isAdm0 ? '<div class="flex items-center justify-between gap-2 rounded-xl bg-amber-500/10 border border-amber-400/25 px-3 py-2"><span class="text-[10px] text-amber-300">' + (isAdm ? '🔒 มุมมองแอดมิน (เต็ม): กด "รายละเอียดเทคนิค" ได้' : '👁 กำลังดูแบบผู้ใช้ทั่วไป') + '</span><button type="button" data-cl-as class="px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-bold">' + (isAdm ? 'ดูแบบผู้ใช้ทั่วไป' : 'กลับมุมมองแอดมิน') + '</button></div>' : '';""")
rep("""    document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-clf]'); if (b) {""","""    document.addEventListener('click', (e) => { const t = e.target.closest && e.target.closest('[data-cl-as]'); if (t) { window.__clAsUser = !window.__clAsUser; renderChangelogModal(window.__clPrev); } });
    document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-clf]'); if (b) {""")
rep("const APP_VERSION = '2.302.0';","const APP_VERSION = '2.303.0';")
a="      { v: '2.302.0', date: '2026-12-21', pub:"
rep(a,"      { v: '2.303.0', date: '2026-12-21', pub: ['ประวัติอัปเดตเรียบเรียงใหม่ ผู้ใช้เห็นสรุปอ่านง่าย (ฟีเจอร์ใหม่ / แก้บั๊ก)'], dev: ['แอดมินเห็นแบบเต็มพร้อมรายละเอียดเทคนิค และกดสลับ \"ดูแบบผู้ใช้ทั่วไป\" ได้', 'เพิ่ม pub ให้ v2.295–2.302 ที่หายจากมุมมองผู้ใช้', 'docs/LOCKED.md รายการที่เสร็จและพี่ยืนยันแล้ว ห้ามแก้'], items: ['__clAsUser toggle', 'rel.dev + rel.items = เทคนิค (แอดมิน)'] },\n"+a)
open(p,'w',encoding='utf8').write(s)
