import re
p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.289.0';","const APP_VERSION = '2.290.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.290.0', date: '2026-12-21', how: ['ย้ายแคตตาล็อกตลาดน้อง (สินค้า ราคา สเตตัส เรื่องเล่า สายพันธุ์) ไปไว้ที่ Cloudflare Worker (op catalog) — ในไฟล์แอปไม่มีข้อมูลสินค้าอีก คนก๊อปไฟล์ไปจะไม่ได้ตลาด • โหลดครั้งเดียวแล้วแคชในเครื่อง (ตรวจเวอร์ชันทุกวัน)'], pub: ['ตลาดน้องโหลดจากเซิร์ฟเวอร์ ปลอดภัยขึ้น'], items: ['ย้ายแคตตาล็อกตลาดไป Worker'] },\n")
L=s.split('\n')
a=next(i for i,l in enumerate(L) if l.startswith("      const MK = {"))
b=next(i for i,l in enumerate(L) if l.startswith("      const STN = {"))
blk='\n'.join(L[a:b])+'\n'
open('tools/worker/catalog_src.js','w',encoding='utf-8').write("// ซอร์สแคตตาล็อกตลาดน้อง (ย้ายออกจาก index.html ใน v2.290) — แก้ที่นี่แล้วรัน node tools/build_catalog.js\n"+blk)
STUB = r"""      /* v2.290 แคตตาล็อกตลาดอยู่ที่ Worker (op catalog) ซอร์สอยู่ tools/worker/catalog_src.js — ในแอปไม่มีข้อมูลสินค้า */
      let MK = { food: [], treat: [], med: [], toy: [], cos: [], deco: [], box: [], tool: [], chr: [] }; const MK_ALL = {}; let SPR = [], SPC = [], PRAR = [null], CATV = '';
      function catApply(d) { if (!d || !d.MK || !d.v) return false; MK = d.MK; SPR = d.SPR; SPC = d.SPC; PRAR = d.PRAR; Object.keys(MK_ALL).forEach(function (k) { delete MK_ALL[k]; }); Object.keys(MK).forEach(function (g) { MK[g].forEach(function (x) { x.g = g; MK_ALL[x.id] = x; }); }); CATV = d.v; return true; }
      try { catApply(JSON.parse(localStorage.getItem('rw_cat_v1') || 'null')); } catch (e) {}
      let catP = null, catAt = 0;
      function catLoad(force) {
        if (catP && !force) return catP;
        catP = (async function () {
          try {
            const C = window.YukoCloud; if (!(C && C.ready && C.user)) { catP = null; return !!CATV; }
            const tok = await C.user.getIdToken(); const r = await fetch('https://yuko-media-app.tetsuyatabasa.workers.dev', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ op: 'catalog', have: CATV }) });
            const j = await r.json(); catAt = Date.now();
            if (j && j.ok && j.MK) { catApply(j); try { localStorage.setItem('rw_cat_v1', JSON.stringify(j)); } catch (e) {} try { if (S) render(); if (mkEl) mkDraw(true); } catch (e) {} }
            else if (!(j && j.ok)) catP = null;
          } catch (e) { catP = null; }
          return !!CATV;
        })(); return catP;
      }
      setInterval(function () { if (CATV && Date.now() - catAt > 86400000) { catP = null; catLoad(); } }, 3600000);
"""
L[a:b]=STUB.rstrip('\n').split('\n')
s='\n'.join(L)
rep("function mkInit() { boxRefresh(); if (!S.fav) {","function mkInit() { boxRefresh(); if (!S.fav && MK.food.length) {")
rep("        if (!S) { try { tick(); } catch (e) {} } if (!S) { toast('ต้องเปิดน้องก่อนนะ (เมนู → เอฟเฟกต์ → สัตว์เลี้ยง)'); return; }\n        mkInit();","        if (!S) { try { tick(); } catch (e) {} } if (!S) { toast('ต้องเปิดน้องก่อนนะ (เมนู → เอฟเฟกต์ → สัตว์เลี้ยง)'); return; }\n        if (!CATV) { toast('กำลังโหลดตลาด...'); catLoad().then(function (ok) { if (ok) openMarket(); else toast('โหลดตลาดไม่สำเร็จ ลองใหม่อีกครั้งนะ'); }); return; }\n        mkInit();")
rep("          build(); decay(); el.classList.add('on'); pos(); render();\n","          build(); decay(); el.classList.add('on'); pos(); render(); if (!CATV) catLoad();\n")
open(p,'w',encoding='utf-8').write(s)
# worker
w=open('tools/worker/delete-video.js',encoding='utf-8').read()
def rw(a,b):
    global w
    assert w.count(a)==1,(w.count(a),a[:60]); w=w.replace(a,b)
rw("const LIM = { ai: [30, 600],","/*CAT_BEGIN*//*CAT_END*/\nconst LIM = { catalog: [20, 600], ai: [30, 600],")
rw("    if (op === 'feed') return feedOp(body, tok, J);","    if (op === 'catalog') { /* v2.290 แคตตาล็อกตลาดน้อง (ต้องล็อกอิน) */\n      { const g = await hit('catalog:' + uid, 20, 600); if (!g.ok) return TOO(g.retry); }\n      if (body.have === CATALOG.v) return J({ ok: true, same: true, v: CATALOG.v });\n      return J(Object.assign({ ok: true }, CATALOG));\n    }\n    if (op === 'feed') return feedOp(body, tok, J);")
open('tools/worker/delete-video.js','w',encoding='utf-8').write(w)
