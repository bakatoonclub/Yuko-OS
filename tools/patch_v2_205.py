p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# chips: no other people's names
rep("        peerNames(2).forEach(u => out.push(['💬 ' + (u.displayName || u.username), () => { close(); openPrivateChat(u.id); }]));\n","        out.push(['🎯 ฉันชอบอะไร', () => handle('ฉันชอบอะไร')]);\n")
# intent
rep("        if (/(จำอะไรไว้|ที่จำไว้|ฉันให้จำ|สิ่งที่จำ)/.test(q)) {","""        if (/(ฉันชอบ|ชอบอะไร|สนใจอะไร|ฟีดของฉัน|เรียนรู้อะไร|รู้จักฉัน|ความสนใจ)/.test(q)) {
          try {
            ensurePrivacyState(); const on = !!state.privacy.allowFeedLearning; const sa = (state.feedAffinities && state.feedAffinities.__sai) || {};
            const top = Object.entries(sa).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]).slice(0, 6); const mx = top.length ? top[0][1] : 1;
            const row = ([id, v]) => { const it = SAI_LIST.find(x => x.id === id); return '<div style="margin:5px 0">' + escapeHtml(it ? it.n : id) + '<div style="height:7px;border-radius:9px;background:rgba(255,255,255,.1);margin-top:3px"><div style="height:7px;border-radius:9px;width:' + Math.max(8, Math.round(v / mx * 100)) + '%;background:linear-gradient(90deg,#38bdf8,#a855f7)"></div></div></div>'; };
            const extra = [['🧹 ล้างสิ่งที่เรียนรู้', () => { state.feedAffinities = state.feedAffinities || {}; state.feedAffinities.__sai = {}; saveState(); try { renderFeedPosts(); } catch (e) {} bot('ล้างสิ่งที่เรียนรู้ของคุณแล้วค่ะ เริ่มเรียนรู้ใหม่จากศูนย์ ✨'); }]];
            if (!on) extra.unshift(['✅ เปิดให้เรียนรู้', () => { state.privacy.allowFeedLearning = true; saveState(); bot('เปิดแล้วค่ะ ฉันจะเรียนรู้จากสิ่งที่คุณกดถูกใจ คอมเมนต์ และดูนาน เพื่อจัดฟีดให้ตรงใจ 💜'); }]);
            bot(top.length ? '🎯 <b>สิ่งที่ฉันเรียนรู้เกี่ยวกับคุณ</b> (เฉพาะของคุณคนเดียว เก็บในเครื่องนี้)<br>' + top.map(row).join('') + '<div style="font-size:11px;opacity:.7;margin-top:6px">เรียนรู้จาก: กดถูกใจ/รีแอค คอมเมนต์ แชร์ และโพสต์ที่คุณหยุดดูนาน • ใช้จัดลำดับฟีดให้ตรงใจ</div>' : (on ? 'ยังเรียนรู้ได้ไม่พอค่ะ ลองกดถูกใจ/ดูโพสต์ที่ชอบสักพัก แล้วถามอีกครั้งนะคะ 💜' : 'ตอนนี้ปิดการเรียนรู้ไว้ค่ะ เปิดแล้วฉันจะจัดฟีดให้ตรงใจคุณ'), extra);
          } catch (e) { bot('ขอโทษค่ะ ดูสิ่งที่เรียนรู้ไม่ได้ตอนนี้'); }
          return;
        }
        if (/(จำอะไรไว้|ที่จำไว้|ฉันให้จำ|สิ่งที่จำ)/.test(q)) {""")
# dwell learner
mod=r'''    // ===== v2.205 เอเจนต์ส่วนตัว: เรียนรู้จากโพสต์ที่ "หยุดดูนาน" (เฉพาะของผู้ใช้คนนั้น ในเครื่องนี้) =====
    (function () {
      const dwell = {}, done = new Set();
      setInterval(() => {
        try {
          if (document.hidden || typeof learnSai !== 'function') return; ensurePrivacyState(); if (!state.privacy.allowFeedLearning) return;
          const vh = innerHeight; document.querySelectorAll('article[data-pid]').forEach(a => {
            const pid = a.dataset.pid; if (done.has(pid)) return; const r = a.getBoundingClientRect(); if (!r.height) return;
            const vis = Math.min(r.bottom, vh) - Math.max(r.top, 0); if (vis / Math.min(r.height, vh) < 0.6) return;
            dwell[pid] = (dwell[pid] || 0) + 1.5; if (dwell[pid] >= 4) { done.add(pid); const po = (state.feedPosts || []).find(x => x.id === pid); if (po && po.authorId !== state.currentUserId) learnSai(po, 3); }
          });
        } catch (e) {}
      }, 1500);
    })();

'''
k=s.index("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
s=s[:k]+mod+s[k:]
rep("const APP_VERSION = '2.204.0';","const APP_VERSION = '2.205.0';")
rep("      { v: '2.204.0',","      { v: '2.205.0', date: '2026-12-20', how: ['ผู้ช่วยไม่เอาชื่อคนอื่นมาเป็นปุ่มลัดแล้ว เปลี่ยนเป็น 🎯 ฉันชอบอะไร ถามได้ว่าเรียนรู้อะไรจากคุณ', 'เรียนรู้เพิ่มจากโพสต์ที่หยุดดูนาน (นอกจากกดถูกใจ/คอมเมนต์/แชร์)'], pub: ['ผู้ช่วยเป็นของแต่ละคนโดยตรง เรียนรู้ความชอบของผู้ใช้คนนั้นเพื่อจัดฟีดให้ตรงใจ เก็บในเครื่อง ล้างได้ทุกเมื่อ'], items: ['chips ไม่มี peerNames, intent ฉันชอบอะไร, dwell learner'] },\n      { v: '2.204.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.204.0**","**v2.205.0**",1).rstrip('\n')+"\n- v2.205: ผู้ช่วยส่วนตัว: ไม่โชว์ชื่อคนอื่นในปุ่มลัด + ฉันชอบอะไร + เรียนรู้จากการหยุดดู\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
