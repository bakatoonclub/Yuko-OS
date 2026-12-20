import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("if (pid && sec >= 1) markSeen(pid); if (p) learn(p, sec); };","if (pid && sec >= 1) markSeen(pid); if (p) { if (sec < 0.8) skip(p); else learn(p, sec); } };")
rep('            <button type="button" id="btnOpenFeedPrivacy"','            <button type="button" id="btnFeedInsights" class="px-3 py-1.5 rounded-full text-[11px] font-semibold bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/40 text-violet-200 shrink-0 transition">🎯 ฟีดของคุณ</button>\n            <button type="button" id="btnOpenFeedPrivacy"')
rep("    // v2.119.0 วิดีโอเล่นอัตโนมัติตอนเลื่อน + เอฟเฟกต์โผล่ของการ์ด","""    // v2.177 หน้า "ฟีดของคุณ": ดูว่าระบบเรียนรู้ว่าสนใจอะไร/ใครบ่อยสุด + ปิด/รีเซ็ตได้
    (function feedInsightsUi() {
      function open() {
        const Y = window.yukoInterest; if (!Y) return;
        const old = document.getElementById('feedInsightModal'); if (old) old.remove();
        const d = Y.insights();
        const mname = { video: '🎬 คลิป', image: '🖼️ รูปภาพ', album: '📚 อัลบั้ม' };
        const bars = (arr, label) => { if (!arr.length) return '<div class="text-[11px] text-slate-400">ยังไม่มีข้อมูล — ลองเลื่อนดูและหยุดดูโพสต์ที่ชอบ</div>'; const mx = Math.max(...arr.map(a => a[1])) || 1; return arr.map(a => `<div class="mb-1.5"><div class="flex justify-between text-[11px] text-slate-200"><span class="truncate">${label(a[0])}</span></div><div class="h-2 rounded-full bg-slate-700 overflow-hidden"><div class="h-2 rounded-full bg-violet-400" style="width:${Math.max(8, Math.round(a[1] / mx * 100))}%"></div></div></div>`).join(''); };
        const au = (id) => { const u = (state.users || []).find(x => x.id === id); return escapeHtml(u ? (u.displayName || u.username) : 'สมาชิก'); };
        const wrap = document.createElement('div'); wrap.id = 'feedInsightModal';
        wrap.className = 'fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-0 sm:p-4'; wrap.style.background = 'rgba(0,0,0,.6)';
        wrap.innerHTML = `<div class="w-full sm:max-w-md bg-slate-900 border border-slate-700 rounded-t-3xl sm:rounded-3xl p-4 max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between mb-1"><div class="font-bold text-base text-slate-100">🎯 ฟีดของคุณ</div><button type="button" id="fiClose" class="w-8 h-8 rounded-full bg-slate-800 text-slate-300">✕</button></div>
          <div class="text-[11px] text-slate-400 mb-3">โพสต์ใหม่ล่าสุดของทุกคนขึ้นก่อน พอไม่มีโพสต์ใหม่ ระบบจัดเรียงตามสิ่งที่คุณหยุดดู กดถูกใจ คอมเมนต์ บันทึก หรือแชร์บ่อย ข้อมูลเก็บในเครื่องคุณเท่านั้น</div>
          <div class="text-xs font-bold text-slate-200 mb-1">หมวดที่คุณสนใจ</div>${bars(d.tag, k => escapeHtml(k))}
          <div class="text-xs font-bold text-slate-200 mt-3 mb-1">ชอบดูแบบไหน</div>${bars(d.media, k => mname[k] || escapeHtml(k))}
          <div class="text-xs font-bold text-slate-200 mt-3 mb-1">โพสต์ของใครที่คุณดูบ่อยสุด</div>${bars(d.author, au)}
          ${d.kw.length ? `<div class="text-xs font-bold text-slate-200 mt-3 mb-1">แฮชแท็กที่สนใจ</div>${bars(d.kw, k => escapeHtml(k))}` : ''}
          <div class="flex gap-2 mt-4"><button type="button" id="fiToggle" class="flex-1 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200">${d.on ? '⏸️ ปิดการเรียนรู้' : '▶️ เปิดการเรียนรู้'}</button><button type="button" id="fiReset" class="flex-1 py-2.5 rounded-xl bg-rose-500/20 border border-rose-400/40 text-xs font-bold text-rose-200">🗑️ ล้างที่เรียนรู้</button></div></div>`;
        document.body.appendChild(wrap);
        wrap.addEventListener('click', (e) => {
          const t = e.target; if (t === wrap || t.id === 'fiClose') { wrap.remove(); return; }
          if (t.id === 'fiToggle') { Y.setOn(!d.on); wrap.remove(); showToast(d.on ? 'ปิดการเรียนรู้แล้ว' : 'เปิดการเรียนรู้แล้ว', 'info'); try { renderFeedPosts(); } catch (er) {} }
          if (t.id === 'fiReset') { if (window.confirm('ล้างข้อมูลที่ระบบเรียนรู้จากคุณทั้งหมดใช่ไหม?')) { Y.reset(); wrap.remove(); showToast('ล้างแล้ว', 'success'); try { renderFeedPosts(); } catch (er) {} } }
        });
      }
      document.addEventListener('click', (e) => { if (e.target && e.target.closest && e.target.closest('#btnFeedInsights')) open(); });
      window.yukoFeedInsights = open;
    })();
    // v2.119.0 วิดีโอเล่นอัตโนมัติตอนเลื่อน + เอฟเฟกต์โผล่ของการ์ด""")
a="    const APP_CHANGELOG = [\n"
s=s.replace(a,a+"      { v: '2.177.0', date: '2026-12-20', pub: ['ฟีดเรียนรู้แรงขึ้น: นอกจากหยุดดู ยังนับ ถูกใจ/คอมเมนต์/บันทึก/แชร์ เป็นความสนใจ และเลื่อนผ่านเร็วๆ จะลดความสนใจลง', 'ปุ่ม 🎯 ฟีดของคุณ ดูได้ว่าสนใจหมวดอะไร/โพสต์ของใครบ่อยสุด + ปิด/ล้างได้'], items: ['yukoInterest.strong/skip/insights/setOn','modal feedInsightModal'] },\n")
open(p,'w',encoding='utf-8').write(s)
