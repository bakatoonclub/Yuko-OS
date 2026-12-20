p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
rep("""${btns}<button type="button" data-mpshare="${p.id}\"""","""${btns}${(() => { const tot = FEED_REACTIONS.reduce((a, r) => a + (Array.isArray(rx[r.k]) ? rx[r.k].length : 0), 0); const sc = (state.feedPosts || []).filter(x => x.sharedFrom && x.sharedFrom.id === p.id).length + (p.shareLog || []).length; return (tot ? `<button type="button" data-rxwho="${p.id}" class="px-2 py-0.5 rounded-full text-[11px] bg-slate-900/70 border border-slate-800 text-slate-300">👀 ดูว่าใครรีแอค ${tot}</button>` : '') + (sc ? `<button type="button" data-sharewho="${p.id}" class="px-2 py-0.5 rounded-full text-[11px] bg-slate-900/70 border border-slate-800 text-slate-300">🔁 ${sc} แชร์</button>` : ''); })()}<button type="button" data-mpshare="${p.id}\"""")
rep("        const rb = e.target.closest('[data-mprx]');","        const wr = e.target.closest('[data-rxwho]'); if (wr) { window.rwWho.rx(wr.dataset.rxwho); return; }\n        const ws = e.target.closest('[data-sharewho]'); if (ws) { window.rwWho.sh(ws.dataset.sharewho); return; }\n        const rb = e.target.closest('[data-mprx]');")
rep("const APP_VERSION = '2.199.0';","const APP_VERSION = '2.199.1';")
rep("      { v: '2.199.0',","      { v: '2.199.1', date: '2026-12-20', how: ['ในหน้าโปรไฟล์สมาชิก แตะ ดูว่าใครรีแอค / แชร์ ใต้โพสต์ได้แล้ว'], pub: ['หน้าโปรไฟล์สมาชิกดูรายชื่อคนรีแอคและยอดแชร์ได้'], items: ['mpActionsHtml + rwWho'] },\n      { v: '2.199.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.199.0**","**v2.199.1**",1).rstrip('\n')+"\n- v2.199.1: ปุ่มดูว่าใครรีแอค/แชร์ ในโปรไฟล์สมาชิก\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
