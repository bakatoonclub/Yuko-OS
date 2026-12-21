p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("    // v2.187.2 ผู้ใช้ทั่วไป: ป๊อบอัพเล็กด้านล่างบอกเวอร์ชันใหม่","""    // ===== v2.301 ตัดคำไทยให้ถูก: แทรก ZWSP ตามขอบคำ (Intl.Segmenter) ในข้อความที่คนอ่าน — กันตัดกลางคำ เช่น "หา|กมี"
    (function () {
      let seg = null; try { seg = new Intl.Segmenter('th', { granularity: 'word' }); } catch (e) {}
      const TH = /[\\u0E00-\\u0E7F]/, SEL = '#rwMg .cd,#pfTimelineBio,#mpAbout,#pfAbout,.yc-list,#feedPostsList article[data-pid] p,#pfTimelinePosts article[data-pid] p,#mpPostsList article[data-pid] p,#dmMessagesList .rw-bub,#rwPetPnl,.rwpv';
      if (!document.getElementById('rwThCss')) { const st = document.createElement('style'); st.id = 'rwThCss'; st.textContent = '#rwMg .cd,#pfTimelineBio,#mpAbout,#feedPostsList article[data-pid] p,#pfTimelinePosts article[data-pid] p,#mpPostsList article[data-pid] p,.yc-list,#dmMessagesList .rw-bub{word-break:normal!important;overflow-wrap:break-word!important;line-break:auto;text-wrap:pretty;hyphens:manual}'; document.head.appendChild(st); }
      function fix(t) { if (!seg || t.__th || !TH.test(t.data) || t.data.indexOf('\\u200b') >= 0 || t.data.length > 4000) return; t.__th = 1; const out = []; let prevTh = false; for (const g of seg.segment(t.data)) { const isTh = TH.test(g.segment); if (prevTh && isTh && g.isWordLike) out.push('\\u200b'); out.push(g.segment); prevTh = isTh && g.isWordLike; } const nv = out.join(''); if (nv !== t.data) t.data = nv; }
      function walk(root) { try { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { const p = n.parentNode; return p && !/^(SCRIPT|STYLE|TEXTAREA|INPUT|CODE|PRE)$/.test(p.nodeName) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; } }); const a = []; let n; while ((n = w.nextNode())) a.push(n); a.forEach(fix); } catch (e) {} }
      function scan() { try { document.querySelectorAll(SEL).forEach(walk); } catch (e) {} }
      if (seg && window.MutationObserver) { let q = 0; new MutationObserver(function () { if (q) return; q = 1; setTimeout(function () { q = 0; scan(); }, 250); }).observe(document.body, { childList: true, subtree: true, characterData: true }); }
      setTimeout(scan, 1500); window.rwThaiWrap = scan;
    })();
    // v2.187.2 ผู้ใช้ทั่วไป: ป๊อบอัพเล็กด้านล่างบอกเวอร์ชันใหม่""")
rep("const APP_VERSION = '2.300.0';","const APP_VERSION = '2.301.0';")
a="      { v: '2.300.0', date: '2026-12-21', how:"
rep(a,"      { v: '2.301.0', date: '2026-12-21', how: ['ตัดคำไทยให้ถูกต้อง ไม่ตัดกลางคำ (เช่น \"หา|กมี\") ในป๊อบอัพแนะนำตัว, โปรไฟล์, โพสต์, คอมเมนต์, แชต'], items: ['Intl.Segmenter th + ZWSP ตามขอบคำ (rwThaiWrap)', 'CSS word-break:normal + text-wrap:pretty'] },\n"+a)
open(p,'w',encoding='utf8').write(s)
