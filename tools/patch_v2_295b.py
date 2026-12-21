p='index.html'
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
s=open(p,encoding='utf8').read()
rep("""        if (getActiveWorkItems().length) return false;
        const tgt = localStorage.getItem('yuko_updating_to_v')""","""        { const SOFT = ['มีข้อความที่ยังพิมพ์ไม่เสร็จ', 'กำลังพิมพ์อยู่']; const wi = getActiveWorkItems(); window.__rwUpdWhy = wi;
          const hard = wi.filter(x => SOFT.indexOf(x) < 0); if (hard.length) return false;
          if (wi.length && document.visibilityState === 'visible' && Date.now() - (window.__yukoLastKey || 0) < 60000) return false; }
        const tgt = localStorage.getItem('yuko_updating_to_v')""")
rep("""          if (getActiveWorkItems().length) { window.__yukoAutoUpd = false; return; } // เพิ่งเริ่มพิมพ์ → ยกเลิก""","""          if (getActiveWorkItems().filter(x => x !== 'มีข้อความที่ยังพิมพ์ไม่เสร็จ').length && document.visibilityState === 'visible' && Date.now() - (window.__yukoLastKey || 0) < 10000) { window.__yukoAutoUpd = false; return; } // เพิ่งเริ่มพิมพ์ → ยกเลิก""")
rep("""      if (!activeItems.length && tryAutoUpdate('found')) return;""","""      if (tryAutoUpdate('found')) return;""")
open(p,'w',encoding='utf8').write(s)
