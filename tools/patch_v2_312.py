p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.311.0';","const APP_VERSION = '2.312.0';")
rep("APP_CHANGELOG = [\n","APP_CHANGELOG = [\n      { v: '2.312.0', date: '2026-12-21', pub: ['เดสก์ท็อปใหญ่ขึ้นเหมาะกับขนาดจอ: ตัวหนังสือ ปุ่ม เมนู ทุกหน้าขยายตามความกว้างจอ (จอ 1920 ใหญ่ขึ้นราว 25% จอ 4K ราว 55%) และหน้าโปรไฟล์/แชท/เมนูกว้างขึ้นใช้พื้นที่ได้เต็มจอ', 'มือถือและแท็บเล็ตไม่เปลี่ยน'], dev: ['CSS #rwDeskScale @media(min-width:1280px): html font-size clamp(16px, 8px+.65vw, 26px) + --rwu; text-[Npx] 9–16 สเกลด้วย calc(N*--rwu); ขยาย max-width ของ tab-profile/friends-chat/chat/memory/menu/home'], items: [] },\n")
css = r'''<style id="rwDeskScale">
@media (min-width:1280px){
html{font-size:clamp(16px,calc(8px + .65vw),26px);--rwu:calc(1rem / 16)}
#tab-home{max-width:min(100rem,100%)!important}
#tab-profile{max-width:60rem!important}
#tab-friends-chat{max-width:72rem!important}
#tab-chat{max-width:80rem!important}
#tab-memory,#tab-menu{max-width:min(96rem,100%)!important}
@@SIZES@@
}
</style>
</head>'''
sizes=[]
v=9.0
while v<=16.0:
    t=('%g'%v)
    sizes.append('html [class*="text-[%spx]"]{font-size:calc(%s * var(--rwu))!important}'%(t,t)); v+=0.5
rep("</head>", css.replace("@@SIZES@@", "\n".join(sizes)))
open(p,'w',encoding='utf8').write(s)
