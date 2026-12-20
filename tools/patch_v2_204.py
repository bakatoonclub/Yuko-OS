p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# anchor container before subtabs
rep("          <!-- Facebook Pill Sub-tabs -->","          <div id=\"pfMyStories\" class=\"hidden mt-4 px-3\"></div>\n          <!-- Facebook Pill Sub-tabs -->")
# feed own card: posted-when
rep("""${hasMine ? `<span class="text-[9px] text-amber-200/90">${myStories.length > 1 ? myStories.length + ' เรื่อง · ' : ''}${formatRemaining(myStories[myStories.length - 1].expiresAt)}</span>` : ''}""","""${hasMine ? `<span class="text-[9px] text-amber-200/90">${myStories.length > 1 ? myStories.length + ' เรื่อง · ' : ''}${formatRemaining(myStories[myStories.length - 1].expiresAt)}</span><span class="text-[9px] text-slate-400">ลง${window.rwAgo(myStories[myStories.length - 1].createdAt)}</span>` : ''}""")
# pcCard ago
rep("return typeof nfRelTime === 'function' ? nfRelTime(p.ts) : ''; } catch (e) { return ''; } })();","return window.rwAgo ? window.rwAgo(p.ts) : ''; } catch (e) { return ''; } })();")
# rwAgo must exist early: define near formatRemaining
rep("    function formatRemaining(expiresAt) {","""    window.rwAgo = function (ts) {
      const t = Number(ts || 0); if (!t) return '';
      const m = Math.floor(Math.max(0, Date.now() - t) / 60000);
      if (m < 1) return 'เมื่อสักครู่'; if (m < 60) return m + ' นาทีที่แล้ว';
      const h = Math.floor(m / 60); if (h < 24) return h + ' ชั่วโมงที่แล้ว';
      const d = Math.floor(h / 24); return d + ' วันที่แล้ว';
    };
    function formatRemaining(expiresAt) {""")
# strip render in rwProfRing
rep("    function rwProfRing() {\n      try {","""    function rwMyStories() {
      try {
        const box = document.getElementById('pfMyStories'); if (!box) return;
        const cu = (state.users || []).find(x => x.id === state.currentUserId);
        const my = cu && typeof getActiveStoriesList === 'function' ? getActiveStoriesList().filter(x => x.authorId === cu.id).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)) : [];
        if (!my.length) { box.classList.add('hidden'); box.innerHTML = ''; return; }
        const card = (st) => {
          const m = st.media && st.media.src ? safeSrc(st.media.src) : '';
          const bgOk = typeof st.bg === 'string' && /^[#a-z0-9(),.%\\s-]+$/i.test(st.bg) ? st.bg : 'linear-gradient(135deg,#a855f7,#ec4899)';
          const inner = m ? (st.media.type === 'video' ? `<video src="${escapeHtml(m)}#t=0.1" muted playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;pointer-events:none"></video><div style="position:absolute;top:6px;right:6px;font-size:12px;background:rgba(0,0,0,.5);border-radius:999px;padding:1px 6px">▶</div>` : `<img src="${escapeHtml(m)}" style="width:100%;height:100%;object-fit:cover" loading="lazy">`) : `<div style="width:100%;height:100%;background:${bgOk};display:flex;align-items:center;justify-content:center;padding:8px;text-align:center;font-size:13px;font-weight:700;word-break:break-word">${escapeHtml(String(st.text || '').slice(0, 60))}</div>`;
          return `<button type="button" data-my-story="${escapeHtml(st.id)}" style="position:relative;flex:none;width:96px;height:150px;border-radius:16px;overflow:hidden;background:#111;border:2px solid transparent;background-clip:padding-box;box-shadow:0 0 0 2px #f472b6,0 6px 16px rgba(0,0,0,.4);color:#fff;text-align:left">${inner}<div style="position:absolute;left:0;right:0;bottom:0;padding:16px 6px 5px;background:linear-gradient(transparent,rgba(0,0,0,.8));font-size:10px;line-height:1.3"><b>ลง${window.rwAgo(st.createdAt)}</b><br><span style="opacity:.8">${formatRemaining(st.expiresAt)}</span></div></button>`;
        };
        box.classList.remove('hidden');
        box.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px"><b style="font-size:13px;color:#fff">📖 Story ของฉัน <span style="font-size:11px;color:#94a3b8;font-weight:500">(อยู่ได้ 24 ชม.)</span></b></div><div style="display:flex;gap:8px;overflow-x:auto;padding:4px 2px 8px" class="no-scrollbar">${my.map(card).join('')}</div>`;
        box.querySelectorAll('[data-my-story]').forEach(b => b.addEventListener('click', () => openStoryViewer(b.dataset.myStory)));
      } catch (e) {}
    }
    window.rwMyStories = rwMyStories;
    function rwProfRing() {
      try { rwMyStories(); } catch (e) {}
      try {""")
rep("const APP_VERSION = '2.203.1';","const APP_VERSION = '2.204.0';")
rep("      { v: '2.203.1',","      { v: '2.204.0', date: '2026-12-20', how: ['หน้าโปรไฟล์ของฉัน มีแถว Story ของฉัน (คลิป/รูป) แตะเพื่อดู พร้อมบอกว่าลงเมื่อกี่นาที/ชั่วโมง/วันที่แล้ว และเหลือเวลาอีกเท่าไร', 'การ์ด Story ของฉันในหน้าฟีดบอกเวลาที่ลงด้วย'], pub: ['เห็น Story ของตัวเองในไทม์ไลน์พร้อมเวลาที่ลง Story อยู่ได้ 24 ชม.'], items: ['rwMyStories + rwAgo; #pfMyStories'] },\n      { v: '2.203.1',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.203.1**","**v2.204.0**",1).rstrip('\n')+"\n- v2.204: แถว Story ของฉันในโปรไฟล์ + บอกเวลาที่ลง (rwAgo)\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
