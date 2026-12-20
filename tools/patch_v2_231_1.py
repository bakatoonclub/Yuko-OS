p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
css=("/* RW Contrast: ยกสีตัวอักษรเทาจางให้อ่านชัดบนพื้นมืด */\\n"
"body .text-slate-400,body .text-gray-400{color:#b4bdd0!important}\\n"
"body .text-slate-500,body .text-gray-500{color:#a3adc2!important}\\n"
"body .text-slate-600{color:#94a0b8!important}\\n"
"body .text-slate-300{color:#dbe2ee!important}\\n"
"button[data-pcx=dis]{color:#cbd5e1!important;font-size:13px!important;font-weight:600;padding:6px 8px!important}\\n"
"#mpUsername,#pfTimelineHandle{color:#b4bdd0!important}\\n"
"#pfTimelineBio,#mpAbout{color:#e5e9f2!important}\\n"
"#rwNpNo{color:#cbd5e1!important}\\n"
"input::placeholder,textarea::placeholder{color:#8b96ad!important;opacity:1!important}\\n")
mod=("    (function () { const st = document.createElement('style'); st.id = 'rwContrast'; st.textContent = '\\n"+css+"'; document.head.appendChild(st); })();\n")
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", mod+"    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
rep("const APP_VERSION = '2.231.0';","const APP_VERSION = '2.231.1';")
rep("      { v: '2.231.0',","      { v: '2.231.1', date: '2026-12-20', how: ['เพิ่มชั้นปรับความคมชัดตัวอักษรทั้งแอป: ตัวเทาจางที่จมกับพื้นมืด (ไว้ทีหลัง, คำอธิบายเล็ก, @ชื่อ, placeholder ฯลฯ) ถูกยกให้สว่างอ่านชัดขึ้น'], pub: ['ตัวอักษรอ่านง่ายขึ้น'], items: ['rwContrast'] },\n      { v: '2.231.0',")
open(p,'w',encoding='utf-8').write(s)
