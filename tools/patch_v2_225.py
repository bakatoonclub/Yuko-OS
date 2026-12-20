p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
a=s.index("      const activeStoriesHtml = storyGroups().filter(g => !cu || g[0].authorId !== cu.id).map(g => {")
e_marker="      box.innerHTML = addCard + activeStoriesHtml + notesHtml;"
b=s.index(e_marker)
new = r"""      /* v2.225 เรียง: เพื่อน → คนที่ติดตาม → คนอื่น • ในกลุ่มเดียวกันใครลงก่อนขึ้นก่อน • โน้ตกับ Story อยู่ลำดับเดียวกัน */
      const tierOf = (uid) => { try { if (cu && Array.isArray(cu.friends) && cu.friends.includes(uid)) return 0; if (typeof isFollowingUser === 'function' && isFollowingUser(uid)) return 1; } catch (e) {} return 2; };
      const TIER = [['เพื่อน', 'text-emerald-300', 'from-emerald-400 via-sky-400 to-violet-400'], ['ติดตาม', 'text-amber-300', 'from-amber-300 via-rose-400 to-fuchsia-500'], ['', 'text-slate-400', 'from-sky-400 via-violet-400 to-rose-400']];
      const bubble = (txt, hot) => `<div class="absolute left-1/2 -translate-x-1/2 z-10 px-2.5 py-1 rounded-2xl text-[10px] leading-snug text-center shadow-lg ${hot ? 'bg-sky-500/20 border border-sky-400/60 text-sky-50' : 'bg-slate-800/95 border border-slate-600 text-slate-100'}" style="bottom:calc(100% + 6px);width:max-content;max-width:92px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word">${escapeHtml(txt)}</div><span class="absolute left-1/2 z-10 w-2 h-2 rotate-45 ${hot ? 'bg-sky-500/40' : 'bg-slate-800'}" style="bottom:calc(100% + 2px);margin-left:-4px"></span>`;
      const entries = [];
      storyGroups().filter(g => !cu || g[0].authorId !== cu.id).forEach(g => entries.push({ id: g[0].authorId, t: Math.min(...g.map(x => x.createdAt || Date.now())), g }));
      (state.users || []).filter(u => state.notes[u.id] && (!cu || u.id !== cu.id) && !entries.some(x => x.id === u.id)).forEach(u => entries.push({ id: u.id, t: state.notes[u.id].ts || 0, u }));
      entries.forEach(x => { x.tier = tierOf(x.id); });
      entries.sort((a, b) => (a.tier - b.tier) || (a.t - b.t));
      const cardsHtml = entries.map(x => {
        const T = TIER[x.tier], tag = T[0] ? `<span class="text-[8px] font-bold ${T[1]} leading-none">${T[0]}</span>` : '';
        if (x.g) {
          const g = x.g, s = g[g.length - 1], first = g[0];
          const u = (state.users || []).find(y => y.id === s.authorId);
          const av = (u && u.avatar) || s.authorAvatar || (typeof AVATAR_URL !== 'undefined' ? AVATAR_URL : '');
          const on = isUserOnline(u); const seen = cu && g.every(z => Array.isArray(z.views) && z.views.some(v => v && v.userId === cu.id));
          const nt = state.notes[s.authorId];
          return `
          <div class="w-20 shrink-0 flex flex-col items-center gap-1 cursor-pointer" data-view-story="${first.id}">
            <div class="relative mt-8 p-0.5 rounded-full bg-gradient-to-tr ${seen ? 'from-slate-500 to-slate-600' : T[2]}">
              ${nt ? bubble(nt.text, false) : ''}
              <img src="${escapeHtml(av)}" class="w-13 h-13 rounded-full object-cover border-2 border-slate-950 bg-slate-900" />
              <span class="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full ${on ? 'bg-emerald-400' : 'bg-slate-500'} border-2 border-slate-950"></span>
            </div>
            <span class="text-[10px] text-white font-semibold truncate w-full text-center">${escapeHtml(s.authorName || 'เพื่อน')}</span>
            ${tag}<span class="text-[9px] text-sky-300/80">${formatRemaining(s.expiresAt)}</span>
          </div>`;
        }
        const u = x.u, n = state.notes[u.id], on = isUserOnline(u);
        return `
          <div class="w-20 shrink-0 flex flex-col items-center gap-1 cursor-pointer" data-open-dm="${u.id}">
            <div class="relative mt-8">
              ${bubble(n.text, false)}
              <img src="${escapeHtml(u.avatar || (typeof AVATAR_URL !== 'undefined' ? AVATAR_URL : ''))}" class="w-14 h-14 rounded-full object-cover border-2 border-emerald-400/50 bg-slate-900" />
              <span class="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full ${on ? 'bg-emerald-400' : 'bg-slate-500'} border-2 border-slate-950"></span>
            </div>
            <span class="text-[10px] text-slate-200 truncate w-full text-center">${escapeHtml(u.displayName || u.username)}</span>
            ${tag}<span class="text-[9px] text-slate-400">โน้ต ${window.rwAgo ? window.rwAgo(n.ts) : ''}</span>
          </div>`;
      }).join('');

"""
s=s[:a]+new+s[b:]
rep("      box.innerHTML = addCard + activeStoriesHtml + notesHtml;","      box.innerHTML = addCard + cardsHtml;")
# โน้ตของฉัน + การ์ดของฉัน
rep("""            ${myNote ? `<div class="absolute -top-6 left-1/2 -translate-x-1/2 max-w-[82px] truncate px-2 py-0.5 rounded-full bg-slate-800 border border-sky-400/50 text-[9px] text-sky-100 shadow">${escapeHtml(myNote.text)}</div>` : ''}""","""            ${myNote ? bubbleMine(myNote.text) : ''}""")
rep("          <div class=\"relative mt-4 ${hasMine ? 'p-0.5 rounded-full bg-gradient-to-tr from-amber-300 via-rose-400 to-violet-500' : ''}\">","          <div class=\"relative mt-8 ${hasMine ? 'p-0.5 rounded-full bg-gradient-to-tr from-amber-300 via-rose-400 to-violet-500' : ''}\">")
rep("      const myStories = cu ? getActiveStoriesList()","      const bubbleMine = (t) => `<div class=\"absolute left-1/2 -translate-x-1/2 z-10 px-2.5 py-1 rounded-2xl text-[10px] leading-snug text-center shadow-lg bg-sky-500/20 border border-sky-400/60 text-sky-50\" style=\"bottom:calc(100% + 6px);width:max-content;max-width:92px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word\">${escapeHtml(t)}</div><span class=\"absolute left-1/2 z-10 w-2 h-2 rotate-45 bg-sky-500/40\" style=\"bottom:calc(100% + 2px);margin-left:-4px\"></span>`;\n      const myStories = cu ? getActiveStoriesList()")
# รีเฟรชอัตโนมัติ
mod = r"""    // ===== v2.225 รีเฟรช Story/โน้ตอัตโนมัติ: ทุก 40 วิ + ตอนกลับมาเปิดแอป + ปุ่ม 🔄 =====
    (function () {
      let busy = 0;
      function refresh(force) {
        if (busy) return; busy = 1; setTimeout(() => { busy = 0; }, 1500);
        try { const C = window.YukoCloud; if (force && C && C.user && C.startStorySync) C.startStorySync(); } catch (e) {}
        try { renderStoriesAndNotes(); } catch (e) {}
      }
      setInterval(() => { if (document.visibilityState === 'visible') { const h = document.getElementById('tab-home'); if (!h || !h.classList.contains('hidden')) refresh(false); } }, 40000);
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refresh(true); });
      window.addEventListener('online', () => refresh(true));
      const box = document.getElementById('storiesNotesCarousel'); const card = box && box.parentElement;
      const hdr = card && card.querySelector('#btnOpenCreateNote'); const row = hdr && hdr.parentElement;
      if (row && !document.getElementById('btnSnRefresh')) { const b = document.createElement('button'); b.type = 'button'; b.id = 'btnSnRefresh'; b.setAttribute('aria-label', 'รีเฟรช'); b.textContent = '🔄'; b.className = 'w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-sm flex items-center justify-center shrink-0 transition'; b.addEventListener('click', () => { b.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 600, easing: 'ease-in-out' }); refresh(true); showToast('รีเฟรช Story และโน้ตแล้วค่ะ', 'success'); }); row.insertBefore(b, hdr); }
    })();
"""
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]
rep("const APP_VERSION = '2.224.0';","const APP_VERSION = '2.225.0';")
rep("      { v: '2.224.0',","      { v: '2.225.0', date: '2026-12-20', how: ['Story/โน้ต เรียงใหม่: เพื่อน → คนที่ติดตาม → คนอื่น และในกลุ่มเดียวกันใครลงก่อนขึ้นก่อน (โน้ตกับ Story อยู่ลำดับเดียวกัน) พร้อมป้ายเพื่อน/ติดตาม สีวงแหวนตามกลุ่ม และวงแหวนเทาเมื่อดูครบแล้ว', 'ข้อความโน้ตเป็นฟองจัดกึ่งกลางเหนือรูป มีหางชี้ 2 บรรทัด ไม่ถูกตัดขอบ', 'รีเฟรชอัตโนมัติทุก 40 วินาที / ตอนกลับมาเปิดแอป / ตอนกลับมาออนไลน์ + ปุ่ม 🔄 รีเฟรชเอง'], pub: ['Story/โน้ตเรียงตามความสนิทและรีเฟรชเอง'], items: ['renderStoriesAndNotes order', 'btnSnRefresh'] },\n      { v: '2.224.0',")
open(p,'w',encoding='utf-8').write(s)
