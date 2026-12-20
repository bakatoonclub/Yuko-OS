p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("article[data-pid] button{font-size:12px}","article[data-pid] button{font-size:12px}\\narticle[data-pid] p.whitespace-pre-wrap,#mpPostsList article[data-pid]>p{font-weight:400!important}\\narticle[data-pid]{font-variant-numeric:tabular-nums;letter-spacing:0!important}\\narticle[data-pid] .text-slate-500{font-size:11px!important}")
rep("const APP_VERSION = '2.226.0';","const APP_VERSION = '2.226.1';")
rep("      { v: '2.226.0',","      { v: '2.226.1', date: '2026-12-20', how: ['เนื้อหาโพสต์ตัวหนาปกติ (ไม่หนาเกิน) ตัวเลขวันเวลากว้างเท่ากัน ไม่เว้นห่างผิดปกติ และข้อความเวลาใต้ชื่อขนาดเท่ากันทุกโพสต์'], pub: [], items: ['rwType weight'] },\n      { v: '2.226.0',")
open(p,'w',encoding='utf-8').write(s)
