p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("      window.rwSearch = { open: openS,","""      /* แป้นพิมพ์บัง: ปรับกรอบค้นหาให้สูงเท่าพื้นที่ที่มองเห็นจริง (visualViewport) ผลลัพธ์จึงอยู่เหนือแป้นพิมพ์ */
      function fitVV() { const v = window.visualViewport; if (!v) return; modal.style.top = v.offsetTop + 'px'; modal.style.height = v.height + 'px'; modal.style.bottom = 'auto'; $b.style.paddingBottom = '16px'; }
      if (window.visualViewport) { visualViewport.addEventListener('resize', fitVV); visualViewport.addEventListener('scroll', fitVV); }
      $i.addEventListener('focus', () => { fitVV(); setTimeout(fitVV, 300); try { window.scrollTo(0, 0); } catch (e) {} });
      $i.addEventListener('blur', () => { setTimeout(fitVV, 200); });
      window.rwSearch = { open: openS,""")
rep("const APP_VERSION = '2.227.0';","const APP_VERSION = '2.227.1';")
rep("      { v: '2.227.0',","      { v: '2.227.1', date: '2026-12-20', how: ['ค้นหา: ผลลัพธ์ไม่ถูกแป้นพิมพ์บังอีก — กรอบค้นหาปรับความสูงตามพื้นที่เหนือแป้นพิมพ์จริง ผลลัพธ์เลื่อนดูได้เหนือแป้นพิมพ์'], pub: ['แก้ผลค้นหาถูกแป้นพิมพ์บัง'], items: ['rwSearch visualViewport'] },\n      { v: '2.227.0',")
open(p,'w',encoding='utf-8').write(s)
