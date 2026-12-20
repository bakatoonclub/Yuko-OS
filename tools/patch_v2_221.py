p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
css = r"""
/* RW Luxe: ดีไซน์เดียวกันทั้งแพลตฟอร์ม — มืดหรู มินิมอล เส้นขอบบาง แสงทองชมพูนุ่ม */
:root{--lx-bg:#0b0d13;--lx-card:rgba(255,255,255,.035);--lx-line:rgba(255,255,255,.09);--lx-a:#f472b6;--lx-b:#a78bfa;--lx-g:#fbbf77}
#memberProfileModal{background:radial-gradient(120% 60% at 50% 0%,#151826 0%,#0b0d13 60%)!important}
#memberProfileModal>div,#tab-profile{background:var(--lx-bg)!important}
#memberProfileModal>div>div:first-child,#tab-profile>div:first-child>div:first-child{position:relative}
#memberProfileModal>div>div:first-child::after,#tab-profile>div:first-child>div:first-child::after{content:"";position:absolute;inset:auto 0 0 0;height:70%;background:linear-gradient(180deg,transparent,var(--lx-bg));pointer-events:none}
#tab-profile>div:first-child{background:var(--lx-bg)!important;border-bottom:1px solid var(--lx-line)!important}
#mpAvatarImg,#pfTimelineAvatar{border:3px solid var(--lx-bg)!important;box-shadow:0 0 0 2px rgba(244,114,182,.7),0 0 0 7px rgba(167,139,250,.14),0 16px 34px -10px rgba(0,0,0,.8)!important;transition:transform .35s cubic-bezier(.34,1.56,.64,1)}
#mpAvatarImg:active,#pfTimelineAvatar:active{transform:scale(.94)}
#pfAvatarRingWrap{background:linear-gradient(135deg,var(--lx-a),var(--lx-b),var(--lx-g))!important;box-shadow:0 18px 40px -14px rgba(244,114,182,.45)!important}
#mpName,#pfTimelineName{letter-spacing:-.01em;font-weight:800}
#btnCloseMemberProfile{background:rgba(11,13,19,.55)!important;backdrop-filter:blur(14px);border:1px solid var(--lx-line);transition:transform .3s cubic-bezier(.34,1.56,.64,1),background .2s!important}
#btnCloseMemberProfile:hover{transform:rotate(90deg) scale(1.06)}#btnCloseMemberProfile:active{transform:rotate(180deg) scale(.88)}
#btnMpFollow,#btnPfEditInfo{background:linear-gradient(135deg,var(--lx-a),var(--lx-b))!important;color:#fff!important;border:0!important;border-radius:999px!important;box-shadow:0 10px 24px -10px rgba(244,114,182,.7)!important;font-weight:800!important}
#btnMpFriend,#btnMpChat,#mpReportBtn,#mpManageBtn,#tab-profile .grid>button:not(#btnPfEditInfo){background:var(--lx-card)!important;border:1px solid var(--lx-line)!important;border-radius:999px!important;color:#e7e9f0!important;backdrop-filter:blur(10px)}
#mpStatsRow{border:0!important;gap:8px!important}
#mpStatsRow>*{flex:1;text-align:center;padding:9px 6px;border-radius:16px;background:var(--lx-card);border:1px solid var(--lx-line)}
#mpAbout,#mpReqBanner{border-radius:20px!important;background:var(--lx-card)!important;border:1px solid var(--lx-line)!important}
#mpPostsList>div:first-child,#memberProfileModal .uppercase{letter-spacing:.18em!important;color:#8b91a3!important}
#feedPostsList article[data-pid],#pfTimelinePosts article[data-pid],#mpPostsList article[data-pid]{border-radius:22px!important;background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.02))!important;border:1px solid var(--lx-line)!important;box-shadow:0 18px 36px -24px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,255,255,.06)!important;transition:transform .25s ease,border-color .25s ease,box-shadow .25s ease;animation:lxIn .45s cubic-bezier(.2,.9,.3,1) both}
@media(hover:hover){#feedPostsList article[data-pid]:hover,#pfTimelinePosts article[data-pid]:hover,#mpPostsList article[data-pid]:hover{transform:translateY(-2px);border-color:rgba(244,114,182,.28)!important}}
@keyframes lxIn{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}
article[data-pid] img[alt="avatar"]{box-shadow:0 0 0 2px rgba(244,114,182,.6),0 0 0 6px rgba(167,139,250,.10)!important;border:2px solid var(--lx-bg)!important}
article[data-pid] button{transition:transform .2s cubic-bezier(.34,1.56,.64,1),background .2s,border-color .2s,box-shadow .2s!important}
article[data-pid] button:active{transform:scale(.92)}
article[data-pid] input[type=text],article[data-pid] input:not([type]){background:rgba(255,255,255,.04)!important;border:1px solid var(--lx-line)!important;border-radius:999px!important;transition:border-color .2s,box-shadow .2s}
article[data-pid] input:focus{border-color:rgba(244,114,182,.55)!important;box-shadow:0 0 0 4px rgba(244,114,182,.12)!important;outline:0}
article[data-pid] .y-media1{border-radius:18px!important}
.lx-rip{position:absolute;border-radius:50%;pointer-events:none;background:radial-gradient(circle,rgba(255,255,255,.5),rgba(244,114,182,.28) 55%,transparent 70%);transform:scale(0);animation:lxRip .55s ease-out forwards}
@keyframes lxRip{to{transform:scale(1);opacity:0}}
@media(prefers-reduced-motion:reduce){article[data-pid]{animation:none!important}.lx-rip{display:none}}
"""
mod = "    // ===== v2.221 RW Luxe: สไตล์เดียวกันทั้งแพลตฟอร์ม (โปรไฟล์ตัวเอง/ผู้อื่น/การ์ดโพสต์) + เอฟเฟกต์คลื่นตอนกดปุ่ม =====\n    (function () {\n      const st = document.createElement('style'); st.id = 'rwLuxe'; st.textContent = " + repr(css) + ";\n      document.head.appendChild(st);\n      if (document.documentElement.classList.contains('yuko-low-spec')) return;\n      document.addEventListener('pointerdown', (e) => {\n        const b = e.target.closest && e.target.closest('#memberProfileModal button, #tab-profile button, article[data-pid] button, #changelogModal button');\n        if (!b || b.disabled || b.closest('video')) return;\n        try {\n          const cs = getComputedStyle(b); if (cs.position === 'static') b.style.position = 'relative'; b.style.overflow = b.style.overflow || 'hidden';\n          const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, x = document.createElement('span'); x.className = 'lx-rip';\n          x.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';\n          b.appendChild(x); setTimeout(() => x.remove(), 600);\n          if (navigator.vibrate && b.id !== 'btnCloseMemberProfile') navigator.vibrate(6);\n        } catch (er) {}\n      }, { passive: true });\n    })();\n"
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]
rep("const APP_VERSION = '2.220.2';","const APP_VERSION = '2.221.0';")
rep("      { v: '2.220.2',","      { v: '2.221.0', date: '2026-12-20', how: ['ดีไซน์ RW Luxe ใหม่: โปรไฟล์ตัวเอง/ผู้อื่น/การ์ดโพสต์ทุกที่เป็นสไตล์เดียวกัน มืดหรู มินิมอล เส้นขอบบาง ไล่สีชมพู-ม่วง', 'ปกไล่เฉดกลืนพื้น วงรูปโปรไฟล์เรืองแสง ปุ่มทรงแคปซูล สถิติเป็นการ์ดเล็ก', 'ทุกปุ่มมีเอฟเฟกต์คลื่นแสงเมื่อกด + สั่นเบาๆ การ์ดโพสต์ลอยขึ้นตอนโหลดและยกตัวตอนชี้'], pub: ['หน้าตาโปรไฟล์และโพสต์สวยหรูขึ้น'], items: ['rwLuxe style', 'lx-rip'] },\n      { v: '2.220.2',")
open(p,'w',encoding='utf-8').write(s)
