p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
css = r"""
/* RW Type scale: ตัวอักษรโปรไฟล์/โพสต์ให้ขนาดเป็นระบบเดียวกัน */
#mpDisplayName,#pfTimelineName{font-size:22px!important;line-height:1.2!important;font-weight:800!important;letter-spacing:-.01em}
#mpUsername,#pfTimelineHandle{font-size:13px!important;color:#9aa3b8!important}
#memberProfileModal .pb-1.min-w-0{display:flex!important;flex-wrap:wrap;align-items:center;gap:6px}
#memberProfileModal .pb-1.min-w-0>#mpDisplayName{order:-3;width:100%}
#memberProfileModal .pb-1.min-w-0>#mpUsername{order:-2;width:100%}
#memberProfileModal .pb-1.min-w-0>*:not(#mpDisplayName):not(#mpUsername){float:none!important;margin:0!important}
#mpReportBtn,#mpManageBtn,#mpVerifyBtn{font-size:12px!important;font-weight:700!important;padding:6px 12px!important;line-height:1.2}
#btnMpFollow,#btnMpFriend,#btnMpChat,#btnPfEditInfo,#tab-profile .grid>button{font-size:13px!important;font-weight:800!important;min-height:42px;padding-top:0!important;padding-bottom:0!important}
#mpStatsRow{font-size:13px!important}#mpStatsRow b{font-size:16px!important}
#pfStatPosts,#pfStatFriends,#pfStatPhotos{font-size:16px!important}
#tab-profile .mt-2.text-xs{font-size:13px!important}
#pfTimelineBio,#mpAbout{font-size:13px!important;line-height:1.65!important}
#memberProfileModal .uppercase{font-size:11px!important}
#memberProfileModal [class*="text-[9px]"],#memberProfileModal [class*="text-[10px]"],#tab-profile [class*="text-[9px]"],#tab-profile [class*="text-[10px]"],article[data-pid] [class*="text-[9px]"],article[data-pid] [class*="text-[10px]"]{font-size:11px!important}
#feedPostsList article[data-pid]>p,#pfTimelinePosts article[data-pid]>p,#mpPostsList article[data-pid]>p,article[data-pid] p.whitespace-pre-wrap{font-size:14px!important;line-height:1.65!important}
article[data-pid] button{font-size:12px}
article[data-pid] input[type=text],article[data-pid] input:not([type]){font-size:13px!important}
"""
mod = "    // ===== v2.226 ชุดขนาดตัวอักษรโปรไฟล์/โพสต์ (ไม่ใหญ่ๆ เล็กๆ สลับกัน) + จัดแถวชื่อ/ปุ่มไม่ให้ชื่อถูกตัด =====\n    (function () { const st = document.createElement('style'); st.id = 'rwType'; st.textContent = " + repr(css) + "; document.head.appendChild(st); })();\n"
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]
rep("const APP_VERSION = '2.225.1';","const APP_VERSION = '2.226.0';")
rep("      { v: '2.225.1',","      { v: '2.226.0', date: '2026-12-20', how: ['ปรับตัวอักษรหน้าโปรไฟล์ (ตัวเอง/คนอื่น) + การ์ดโพสต์ให้เป็นชุดขนาดเดียวกัน: ชื่อ 22, @user 13, ปุ่ม 13, สถิติ 13/16, เนื้อหาโพสต์ 14, ข้อความเล็กสุดไม่ต่ำกว่า 11', 'หน้าโปรไฟล์คนอื่น: ชื่อขึ้นเต็มบรรทัดไม่ถูกตัดเป็น Ku... ปุ่มรายงาน/จัดการ/ติ๊กถูกลงแถวใต้ชื่อ'], pub: ['ตัวอักษรหน้าโปรไฟล์สม่ำเสมอและอ่านง่ายขึ้น'], items: ['rwType'] },\n      { v: '2.225.1',")
open(p,'w',encoding='utf-8').write(s)
