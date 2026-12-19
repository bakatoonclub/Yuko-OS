"""v2.98.0 — Story ดูทีละคน (แตะ=Story ถัดไปของคนเดิม, หมดแล้วขึ้นคนใหม่พร้อม transition, ปัดซ้าย/ขวา=ข้ามคน) + คอมเมนต์/รีแอค/แชร์ในโปรไฟล์คนอื่น — python3 tools/patch_v2_98.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.97.0';", "const APP_VERSION = '2.98.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.98.0', date: '2026-12-20', items: ['Story ดูทีละคน: แตะซ้าย/ขวาเลื่อนไป Story ก่อนหน้า/ถัดไปของคนเดิมจนหมด แล้วจึงขึ้นคนใหม่พร้อมแอนิเมชันเลื่อนให้รู้ว่าเปลี่ยนคน • ปัดซ้าย/ขวาเพื่อข้ามไปคนถัดไป/ก่อนหน้าทันที • แถบ Story แสดงหนึ่งวงกลมต่อหนึ่งคน', 'โปรไฟล์คนอื่น: รีแอค คอมเมนต์ และแชร์โพสต์ได้ในหน้าโปรไฟล์'] },\n")

# ---- กลุ่ม Story ต่อคน ----
rep("""    function getActiveStoriesList() {""", """    // v2.98.0 จัดกลุ่ม Story ต่อคน (เรียงเก่า→ใหม่ในแต่ละคน)
    function storyGroups() {
      const list = getActiveStoriesList(); const order = []; const m = {};
      list.forEach(s => { if (!m[s.authorId]) { m[s.authorId] = []; order.push(s.authorId); } m[s.authorId].push(s); });
      order.forEach(a => m[a].sort((x, y) => (x.createdAt || 0) - (y.createdAt || 0)));
      return order.map(a => m[a]);
    }
    function storyGroupFor(st) { return storyGroups().find(g => g[0].authorId === st.authorId) || [st]; }
    let __svSwipeAt = 0;
    function getActiveStoriesList() {""")
rep("""    function stepStoryViewer(delta) {
      const list = getActiveStoriesList();
      if (!list.length) return;
      const idx = list.findIndex(x => x.id === viewingStoryId);
      const next = idx + delta;
      if (next >= 0 && next < list.length) {
        openStoryViewer(list[next].id);
      } else if (next >= list.length) {
        document.getElementById('storyViewerModal')?.classList.add('hidden');
      }
    }""", """    function stepStoryViewer(delta) { // แตะ: Story ถัดไป/ก่อนหน้าของ "คนเดิม" จนหมดแล้วค่อยข้ามคน
      const groups = storyGroups(); if (!groups.length) return;
      const gi = groups.findIndex(g => g.some(x => x.id === viewingStoryId)); if (gi < 0) return;
      const g = groups[gi]; const si = g.findIndex(x => x.id === viewingStoryId); const ns = si + delta;
      if (ns >= 0 && ns < g.length) openStoryViewer(g[ns].id);
      else if (delta > 0) { if (gi + 1 < groups.length) openStoryViewer(groups[gi + 1][0].id, 1); else document.getElementById('storyViewerModal')?.classList.add('hidden'); }
      else if (gi > 0) openStoryViewer(groups[gi - 1][0].id, -1);
    }
    function stepStoryPerson(delta) { // ปัด: ข้ามไปคนถัดไป/ก่อนหน้าทันที
      const groups = storyGroups(); const gi = groups.findIndex(g => g.some(x => x.id === viewingStoryId)); if (gi < 0) return;
      const t = gi + delta;
      if (t >= 0 && t < groups.length) openStoryViewer(groups[t][0].id, delta);
      else if (delta > 0) document.getElementById('storyViewerModal')?.classList.add('hidden');
    }""")
rep("""    function openStoryViewer(storyId) {""", """    function openStoryViewer(storyId, dir) {""")
rep("""        const curIdx = idx >= 0 ? idx : 0;
        const total = Math.max(list.length, 1);""", """        const gl = storyGroupFor(s);
        const curIdx = Math.max(0, gl.findIndex(x => x.id === s.id));
        const total = Math.max(gl.length, 1);""")
rep("""      renderStoryReactionSummary(s);
      document.getElementById('svViewersSheet')?.classList.add('hidden');
      document.getElementById('storyViewerModal')?.classList.remove('hidden');""", """      renderStoryReactionSummary(s);
      document.getElementById('svViewersSheet')?.classList.add('hidden');
      document.getElementById('storyViewerModal')?.classList.remove('hidden');
      if (dir && body && body.animate) { // เปลี่ยนคน: เลื่อนเข้า + ป้ายชื่อเด้ง
        try {
          body.animate([{ transform: `translateX(${dir > 0 ? 45 : -45}%)`, opacity: 0 }, { transform: 'translateX(0)', opacity: 1 }], { duration: 300, easing: 'ease-out' });
          document.getElementById('svAvatar')?.animate([{ transform: 'scale(1.6)' }, { transform: 'scale(1)' }], { duration: 350, easing: 'ease-out' });
          document.getElementById('svAuthorName')?.animate([{ opacity: 0, transform: `translateX(${dir > 0 ? 20 : -20}px)` }, { opacity: 1, transform: 'translateX(0)' }], { duration: 300 });
        } catch (e) {}
      }""")
# ปัดซ้าย/ขวา
rep("""    document.getElementById('svPrevZone')?.addEventListener('click', () => stepStoryViewer(-1));
    document.getElementById('svNextZone')?.addEventListener('click', () => stepStoryViewer(1));""", """    document.getElementById('svPrevZone')?.addEventListener('click', () => { if (Date.now() - __svSwipeAt > 450) stepStoryViewer(-1); });
    document.getElementById('svNextZone')?.addEventListener('click', () => { if (Date.now() - __svSwipeAt > 450) stepStoryViewer(1); });
    (function initStorySwipe() {
      const m = document.getElementById('storyViewerModal'); if (!m) return; let sx = 0, sy = 0, on = false;
      m.addEventListener('pointerdown', (e) => { if (e.target.closest && e.target.closest('button:not(#svPrevZone):not(#svNextZone),input,textarea')) { on = false; return; } sx = e.clientX; sy = e.clientY; on = true; });
      m.addEventListener('pointerup', (e) => { if (!on) return; on = false; const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.3) { __svSwipeAt = Date.now(); stepStoryPerson(dx < 0 ? 1 : -1); } });
    })();""")
# แถบ Story: หนึ่งวงกลมต่อคน
rep("""      const activeStoriesHtml = state.stories.map(s => {""", """      const activeStoriesHtml = storyGroups().map(g => {
        const s = g[g.length - 1]; const first = g[0];""")
rep("""data-view-story="${s.id}">""", """data-view-story="${first.id}">""")

# ---- โปรไฟล์คนอื่น: รีแอค/คอมเมนต์/แชร์ ----
rep("""                ${(p.media && p.media.type === 'image' && p.media.src) ? `<img src="${p.media.src}" class="rounded-lg max-h-40 object-contain mt-1" />` : ''}
              </div>
            `).join('')""", """                ${(p.media && p.media.type === 'image' && p.media.src) ? `<img src="${p.media.src}" class="rounded-lg max-h-40 object-contain mt-1" />` : ''}
                ${mpActionsHtml(p, cu)}
              </div>
            `).join('')""")
rep("""    let activeMemberProfileId = null;""", """    // v2.98.0 รีแอค/คอมเมนต์/แชร์ในหน้าโปรไฟล์คนอื่น
    function mpActionsHtml(p, cu) {
      const my = cu ? cu.id : 'guest'; const rx = p.reactions || {};
      const btns = FEED_REACTIONS.map(r => { const a = Array.isArray(rx[r.k]) ? rx[r.k] : []; const on = a.includes(my); return `<button type="button" data-mprx="${p.id}:${r.k}" title="${r.label}" class="px-1.5 py-0.5 rounded-full text-[11px] border ${on ? 'bg-sky-500/25 border-sky-400/50 text-white font-bold' : 'bg-slate-900/70 border-slate-800 text-slate-300'}">${r.e}${a.length ? ' ' + a.length : ''}</button>`; }).join('');
      const cm = (p.comments || []).slice(-3).map(c => `<div class="text-[11px] text-slate-300"><b class="text-white">${escapeHtml(c.author || '')}</b> ${c.sticker ? escapeHtml(c.sticker) : mentionize(c.text || '')}</div>`).join('');
      return `<div class="pt-1.5 space-y-1.5"><div class="flex flex-wrap items-center gap-1">${btns}<button type="button" data-mpshare="${p.id}" class="ml-auto px-2 py-0.5 rounded-full text-[11px] bg-slate-800 border border-slate-700 text-slate-200">↗ แชร์</button></div>${cm}<div class="flex gap-1.5"><input id="mpc_${p.id}" type="text" placeholder="เขียนคอมเมนต์..." class="flex-1 min-w-0 rounded-lg bg-slate-950/70 border border-slate-700 px-2 py-1 text-[11px] text-white outline-none" /><button type="button" data-mpsend="${p.id}" class="px-2.5 rounded-lg bg-sky-500 text-slate-950 text-[11px] font-bold">ส่ง</button></div></div>`;
    }
    (function initMpActions() {
      const box = document.getElementById('mpPostsList'); if (!box) return;
      const redraw = () => { try { saveState(); if (activeMemberProfileId) openMemberProfile(activeMemberProfileId, true); } catch (e) {} };
      box.addEventListener('click', async (e) => {
        const cu = (state.users || []).find(x => x.id === state.currentUserId);
        if (!cu) { showToast('กรุณาเข้าสู่ระบบก่อนค่ะ', 'warn'); return; }
        const rb = e.target.closest('[data-mprx]');
        if (rb) { const [pid, rk] = rb.dataset.mprx.split(':'); const p = (state.feedPosts || []).find(x => x.id === pid); if (!p) return; p.reactions = p.reactions || {}; const a = p.reactions[rk] = Array.isArray(p.reactions[rk]) ? p.reactions[rk] : []; const i = a.indexOf(cu.id); if (i >= 0) a.splice(i, 1); else { a.push(cu.id); if (p.authorId && p.authorId !== cu.id && typeof pushSystemNotification === 'function') pushSystemNotification({ type: rk === 'heart' ? 'love' : 'like', toUserId: p.authorId, fromId: cu.id, fromName: cu.displayName || cu.username, fromAvatar: cu.avatar || '', title: `${cu.displayName || cu.username} รีแอคโพสต์ของคุณ`, body: (FEED_REACTIONS.find(r => r.k === rk) || {}).e || '', targetPostId: p.id, playSound: false }); } redraw(); return; }
        const sb = e.target.closest('[data-mpsend]');
        if (sb) { const pid = sb.dataset.mpsend; const inp = document.getElementById('mpc_' + pid); const txt = (inp && inp.value || '').trim(); if (!txt) return; const p = (state.feedPosts || []).find(x => x.id === pid); if (!p) return; if (!Array.isArray(p.comments)) p.comments = []; p.comments.push({ author: cu.displayName || cu.username, authorId: cu.id, text: txt, ts: Date.now() }); if (p.authorId && p.authorId !== cu.id && typeof pushSystemNotification === 'function') pushSystemNotification({ type: 'comment', toUserId: p.authorId, fromId: cu.id, fromName: cu.displayName || cu.username, fromAvatar: cu.avatar || '', title: `${cu.displayName || cu.username} คอมเมนต์โพสต์ของคุณ`, body: txt.slice(0, 60), targetPostId: p.id, playSound: false }); try { notifyMentions(txt, p.id); } catch (er) {} redraw(); return; }
        const sh = e.target.closest('[data-mpshare]');
        if (sh) { const p = (state.feedPosts || []).find(x => x.id === sh.dataset.mpshare); if (!p) return; const t = `${p.authorName || 'Yuko OS'}: ${p.text || '(รูป/วิดีโอ)'}\\nhttps://bakatoonclub.github.io/Yuko-OS/index.html`; if (navigator.share) { try { await navigator.share({ title: 'Yuko OS', text: t }); return; } catch (er) {} } copyText(t, 'คัดลอกโพสต์สำหรับแชร์แล้วค่ะ!'); }
      });
      box.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id && e.target.id.startsWith('mpc_')) { e.preventDefault(); const b = box.querySelector(`[data-mpsend="${e.target.id.slice(4)}"]`); if (b) b.click(); } });
    })();
    let activeMemberProfileId = null;""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
