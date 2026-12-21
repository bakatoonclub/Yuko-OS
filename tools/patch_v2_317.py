p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.316.0';","const APP_VERSION = '2.317.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.317.0', date: '2026-12-21', pub: ['😌 หน้าต่างสัตว์เลี้ยง/ตลาด/ป๊อปอัปต่างๆ ไม่เด้งดึ๋งไปมาและไม่กะพริบวนซ้ำแล้ว — ไอเทมในตลาดนิ่ง ขอบหน้าต่างไม่สั่นเรืองแสงวน เหลือแค่เอฟเฟกต์ตอน "เปิด" และ "ปิด" หน้าต่างเหมือนเดิม'], dev: ['style#rwCalm: ปิด animation วนซ้ำภายในหน้าต่าง (mkFl, rwPrB, rwShe ของ #rwMk, rwpAu ของ #rwPetPnl, .rwMg .au spin → เรืองแสงคงที่) โดยไม่แตะ animation เปิด/ปิด (rwpIn/rwpOut/rwMgIn*/rwMgO*) และตัวน้องเอง'], items: [] },
""")
rep("</style>\n</head>","""</style>
<style id="rwCalm">
#rwMk .mki .ic,#rwMk .mki.pr .ic{animation:none!important}
#rwMk .mki.pr::before{animation:none!important;display:none}
#rwPetPnl:not(.cl){animation:rwpIn .25s both!important;box-shadow:0 18px 50px rgba(0,0,0,.6),0 0 0 1.5px rgba(167,139,250,.5),0 0 28px rgba(167,139,250,.35)!important}
.rwMg .au{animation:none!important}
</style>
</head>""")
open(p,'w',encoding='utf8').write(s)
