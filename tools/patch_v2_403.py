p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
rep("const APP_VERSION = '2.402.0';","const APP_VERSION = '2.403.0';")
rep("const APP_CHANGELOG = [\n","const APP_CHANGELOG = [\n      { v: '2.403.0', date: '2026-12-21', pub: ['🎛️ แผงตั้งค่ารวมใหม่: ลูกเล่น/เอฟเฟกต์ และ ความลื่น/สเปกเครื่อง อยู่ด้วยกันในแผงเดียว เลื่อนออกมาจากด้านขวา (คอม 2 คอลัมน์ • มือถือเป็นแผ่นด้านล่าง) สวิตช์เปิด-ปิดแบบใหม่ มีปุ่มคัดลอกสเปก ประวัติอัปเดต และคืนตำแหน่งวิดเจ็ตในที่เดียว', '🆕 “ประวัติอัปเดต” อยู่ในเมนูลัด ✦ และหน้าต่างเมนูลอย (กด M) แล้ว', '🪟 หน้าต่างเมนูลอย: ปุ่ม ⬜ หรือดับเบิลคลิกหัวหน้าต่าง = ขยายเต็มจอ/คืนขนาด • ลากมุมยืดหดได้ • มีปุ่ม “↺ คืนขนาด/ตำแหน่งเดิม” ด้านล่างเมื่อมีการปรับ • ลากย้ายแล้วมีเอฟเฟกต์+เสียงสุ่ม'], dev: ['tools/setdock_v1.js: #rwSd/#rwSdBg แทน window.rwFxOpen/rwPerfPanel (แผงเดิมเก็บที่ rwFxOpenOld และ rwPerfApi.oldPanel); ใช้ window.rwFxRows (ROWS เดิม) + window.rwPerfApi (deskui: LV/get/set/applyPerf/applyFx/FXALL/specText/fps/copy/isDesk)', 'menuwin: ปุ่ม max + dblclick หัว, .rs คืนค่า (ลบ rw_mw_v1), rsSync เทียบค่าเริ่มต้น, ลากจบเรียก rwDW.fx; SC เพิ่ม 🆕/🎛️; FAN (เมนูลัด ✦) เพิ่ม 🆕 ประวัติอัปเดต'], items: [] },\n")
rep("      function openPanel() {\n        document.getElementById('rwFxPanel')?.remove();","      window.rwFxRows = ROWS;\n      function openPanel() {\n        document.getElementById('rwFxPanel')?.remove();")
rep("      { ic: '📜', t: 'ภารกิจประจำวัน', d: 'ทำภารกิจ รับรางวัล', ok: function () { return !!qs('rwQsCard'); }, go: function () { cl('rwQsCard'); } }\n    ];",
    "      { ic: '📜', t: 'ภารกิจประจำวัน', d: 'ทำภารกิจ รับรางวัล', ok: function () { return !!qs('rwQsCard'); }, go: function () { cl('rwQsCard'); } },\n      { ic: '🆕', t: 'ประวัติอัปเดต', d: 'ดูว่าแอปมีอะไรใหม่', ok: function () { return typeof openChangelogModal === 'function'; }, go: function () { openChangelogModal(); } }\n    ];")
for mk,f in [("/* v2.377 โลโก้ผีน้อยเดสก์ท็อป",'tools/deskui_v1.js'),("/* v2.381 หน้าต่างเมนูลอย",'tools/menuwin_v1.js')]:
    a=s.index(mk); b=s.index("</script>",a); s=s[:a]+open(f,encoding='utf-8').read()+s[b:]
a=s.index("/* v2.401 วิดเจ็ตเดสก์ท็อป"); b=s.index("</script>",a)+len("</script>")
s=s[:b]+"\n<script>\n"+open('tools/setdock_v1.js',encoding='utf-8').read()+"</script>"+s[b:]
open(p,'w',encoding='utf-8').write(s)
