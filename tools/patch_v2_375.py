import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.374.0';","const APP_VERSION = '2.375.0';")
rep("{ v: '2.374.0'", "{ v: '2.375.0', date: '2026-12-21', pub: ['✨ หน้าเมนูสวยและกะทัดรัดขึ้น: การ์ดเมนูเตี้ยลงและจัดไอคอนไว้ซ้าย มีขอบเรืองนุ่มๆ และเอฟเฟกต์ตอนกด • หัวเมนูใช้โลโก้ผีน้อยตัวใหม่ (RealWorld) แทนคำว่า “เมนู”'], dev: ['CSS #rwMenuCss (override ด้วย #tab-menu .menu-card ไม่แตะ DOM เดิม) • หัวเมนู: SVG ผีน้อยอินไลน์ + icons/ghost.svg (ยังไม่ได้แทน icon PWA/favicon)'], items: [] },\n      { v: '2.374.0'")
css = """<style id="rwMenuCss">
#tab-menu .menu-card{min-height:54px!important;padding:8px 11px!important;border-radius:16px!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:10px!important;background:linear-gradient(145deg,rgba(255,255,255,.085),rgba(255,255,255,.025))!important;border:1px solid rgba(165,180,252,.18)!important;box-shadow:0 2px 10px -4px rgba(99,102,241,.45),inset 0 1px 0 rgba(255,255,255,.07);transition:transform .15s,box-shadow .2s,border-color .2s}
#tab-menu .menu-card:hover{border-color:rgba(165,180,252,.5)!important;box-shadow:0 4px 16px -4px rgba(129,140,248,.7)}
#tab-menu .menu-card:active{transform:scale(.96)}
#tab-menu .menu-card>i,#tab-menu .menu-card>svg,#tab-menu .menu-card>span:first-child{flex:none}
#tab-menu .menu-card i[data-lucide],#tab-menu .menu-card svg.lucide{width:20px!important;height:20px!important}
#tab-menu .menu-card .text-sm{font-size:13px!important;line-height:1.2!important}
#tab-menu .menu-card .text-\\[11px\\]{font-size:10.5px!important}
#menuCardGrid{gap:8px!important}
#tab-menu .rwMenuLogo{width:46px;height:48px;flex:none;filter:drop-shadow(0 0 10px rgba(167,139,250,.55));animation:rwMlBob 3.2s ease-in-out infinite}
@keyframes rwMlBob{0%,100%{translate:0 0}50%{translate:0 -3px}}
@media (prefers-reduced-motion:reduce){#tab-menu .rwMenuLogo{animation:none}}
</style>
</head>"""
rep("</head>",css)
logo = '<div class="flex items-center gap-2.5"><img class="rwMenuLogo" src="icons/ghost.svg" alt="RealWorld"><div class="leading-tight"><h2 class="text-xl font-extrabold text-white">RealWorld</h2><div class="text-[11px] text-indigo-200/70">เมนูทั้งหมด</div></div></div>'
rep('<h2 class="text-2xl font-extrabold text-white">เมนู</h2>',logo)
open(path,'w',encoding='utf-8').write(s)
