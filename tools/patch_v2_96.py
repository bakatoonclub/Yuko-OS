"""v2.96.0 — ดูรูป: แตะสองครั้ง → เมนูแท็กเพื่อน/ตัวเอง + สถานที่ (Google Maps) • จัดลำดับรูปในอัลบั้ม — python3 tools/patch_v2_96.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.95.1';", "const APP_VERSION = '2.96.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.96.0', date: '2026-12-20', items: ['ดูรูปเต็มจอ: แตะสองครั้ง (หรือปุ่ม 🏷️) เพื่อแท็กเพื่อน/ตัวเอง และใส่สถานที่ (ค้น/เปิดใน Google Maps) แท็กและสถานที่แสดงใต้รูป เพื่อนที่ถูกแท็กได้แจ้งเตือน (ซูมใช้สองนิ้วหรือเลื่อนล้อเมาส์)', 'อัลบั้ม: ปุ่ม ↕️ จัดเรียงรูป เลือกรูปที่ต้องการแล้วตั้งเป็นรูปแรก หรือเลื่อนซ้าย-ขวาเพื่อจัดลำดับ โพสต์อัลบั้มในฟีดเรียงตามด้วย'] },\n")

# ---- HTML: ปุ่ม/แถบข้อมูลในตัวดูรูป + แผ่นแท็ก + แผ่นจัดเรียงอัลบั้ม ----
rep("""    <div id="lightboxCounter" """, """    <button type="button" id="lightboxTagBtn" style="top:max(env(safe-area-inset-top),14px)" class="absolute left-3 z-10 w-12 h-12 rounded-full bg-black/70 border-2 border-white/80 text-white text-xl flex items-center justify-center shadow-lg">🏷️</button>
    <div id="lightboxInfo" class="hidden absolute left-0 right-0 bottom-0 z-10 px-4 text-white text-sm font-semibold text-center pointer-events-none" style="padding-bottom:max(env(safe-area-inset-bottom),16px);text-shadow:0 1px 6px #000"></div>
    <div id="lightboxCounter" """)
rep("""  <!-- v2.93.0 หน้าจอโทร/วิดีโอคอล -->""", """  <!-- v2.96.0 แท็ก/สถานที่ของรูป + จัดเรียงอัลบั้ม -->
  <div id="lbTagSheet" class="hidden fixed inset-0 z-[9850] bg-black/60 flex items-end justify-center">
    <div class="w-full max-w-lg max-h-[85dvh] overflow-y-auto rounded-t-3xl bg-[#242526] border-t border-white/10 p-4 space-y-3 text-white" style="padding-bottom:max(env(safe-area-inset-bottom),16px)">
      <div class="flex items-center justify-between"><div class="text-sm font-bold">🏷️ แท็กและสถานที่ของรูป</div><button type="button" id="lbTagClose" class="px-3 py-1 rounded-full bg-white/15 text-xs font-bold">เสร็จ</button></div>
      <div id="lbTagReadonly" class="hidden text-[11px] text-amber-300">รูปนี้เป็นของคนอื่น ดูได้อย่างเดียว</div>
      <div id="lbTagEdit" class="space-y-3">
        <input id="lbTagSearch" type="text" placeholder="ค้นหาเพื่อนที่จะแท็ก..." class="w-full rounded-xl bg-[#18191a] border border-white/10 px-3 py-2 text-sm outline-none" />
        <div id="lbTagList" class="space-y-1 max-h-48 overflow-y-auto"></div>
        <div class="space-y-1.5">
          <div class="text-[11px] text-slate-300 font-bold">📍 สถานที่</div>
          <input id="lbPlaceInput" type="text" placeholder="ชื่อสถานที่ (เช่น Siam Paragon)" class="w-full rounded-xl bg-[#18191a] border border-white/10 px-3 py-2 text-sm outline-none" />
          <div class="flex gap-2 text-[11px] font-semibold"><a id="lbPlaceGoogle" href="#" target="_blank" rel="noopener" class="flex-1 text-center py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200">ค้นใน Google Maps</a><a id="lbPlaceApple" href="#" target="_blank" rel="noopener" class="flex-1 text-center py-2 rounded-xl bg-sky-500/20 border border-sky-400/40 text-sky-200">Apple Maps</a><button type="button" id="lbPlaceClear" class="px-3 rounded-xl bg-white/10">ล้าง</button></div>
        </div>
      </div>
    </div>
  </div>
  <div id="albumSortSheet" class="hidden fixed inset-0 z-[9840] bg-black/70 flex items-end justify-center">
    <div class="w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-t-3xl bg-[#242526] border-t border-white/10 p-4 space-y-3 text-white" style="padding-bottom:max(env(safe-area-inset-bottom),16px)">
      <div class="flex items-center justify-between"><div class="text-sm font-bold">↕️ จัดเรียงรูปในอัลบั้ม</div><button type="button" id="asDone" class="px-3 py-1 rounded-full bg-[#0866FF] text-xs font-bold">เสร็จ</button></div>
      <div class="text-[11px] text-slate-300">แตะรูปที่ต้องการ แล้วกดตั้งเป็นรูปแรก หรือเลื่อนซ้าย/ขวา</div>
      <div id="asGrid" class="grid grid-cols-3 gap-2"></div>
      <div class="flex gap-2 text-xs font-bold"><button type="button" id="asFirst" class="flex-1 py-2.5 rounded-xl bg-[#0866FF]">⭐ ตั้งเป็นรูปแรก</button><button type="button" id="asLeft" class="px-4 rounded-xl bg-white/15">◀</button><button type="button" id="asRight" class="px-4 rounded-xl bg-white/15">▶</button></div>
    </div>
  </div>

  <!-- v2.93.0 หน้าจอโทร/วิดีโอคอล -->""")

# ---- ตรรกะ ----
rep("""    function lbCounter() {""", """    // v2.96.0 แท็ก/สถานที่ของรูป (เก็บบน item ของรูป: tags[], place)
    function lbCurSrc() { return lb.list[lb.i] || ''; }
    function lbHolders(src) { // ทุกที่ที่เก็บรูปนี้ (โพสต์ + อัลบั้ม) เพื่ออัปเดตให้ตรงกัน
      const out = []; if (!src) return out;
      (state.feedPosts || []).forEach(p => { const m = p.media; if (!m) return; if (Array.isArray(m.items)) m.items.forEach(it => { if (it && it.src === src) out.push({ h: it, owner: p }); }); if (m.src === src) out.push({ h: m, owner: p }); });
      (state.albums || []).forEach(a => (a.items || []).forEach(it => { if (it && it.src === src) out.push({ h: it, owner: a }); }));
      return out;
    }
    function lbRenderInfo() {
      const el = document.getElementById('lightboxInfo'); if (!el) return;
      const hs = lbHolders(lbCurSrc()); const h = (hs.find(x => (x.h.tags && x.h.tags.length) || x.h.place) || hs[0] || {}).h || {};
      const parts = [];
      if (h.tags && h.tags.length) parts.push('👤 ' + h.tags.map(t => escapeHtml(t.displayName || t.username)).join(', '));
      if (h.place) parts.push('📍 ' + escapeHtml(h.place));
      el.innerHTML = parts.join('<br>'); el.classList.toggle('hidden', !parts.length);
    }
    function lbOpenTagSheet() {
      const src = lbCurSrc(); const hs = lbHolders(src); const cu = (state.users || []).find(x => x.id === state.currentUserId);
      const mine = hs.filter(x => cu && x.owner.authorId === cu.id);
      const sheet = document.getElementById('lbTagSheet'); if (!sheet) return;
      const editable = mine.length > 0;
      document.getElementById('lbTagEdit').classList.toggle('hidden', !editable);
      document.getElementById('lbTagReadonly').classList.toggle('hidden', editable);
      if (!hs.length) { showToast('รูปนี้ยังแท็กไม่ได้ค่ะ', 'info'); return; }
      const cur = () => (mine[0] ? mine[0].h : hs[0].h);
      const cands = () => { const q = (document.getElementById('lbTagSearch').value || '').trim().toLowerCase(); const ids = new Set([...(cu && cu.friends || []), cu && cu.id].filter(Boolean)); return (state.users || []).filter(u => ids.has(u.id) && (!q || String(u.displayName || '').toLowerCase().includes(q) || String(u.username || '').toLowerCase().includes(q))); };
      const draw = () => {
        const tags = cur().tags || [];
        document.getElementById('lbTagList').innerHTML = cands().map(u => `<label class="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-white/10"><input type="checkbox" data-tg="${u.id}" ${tags.some(t => t.id === u.id) ? 'checked' : ''} /><span class="text-sm">${escapeHtml(u.displayName || u.username)}${cu && u.id === cu.id ? ' (ฉัน)' : ''}</span><span class="text-[10px] text-slate-400">@${escapeHtml(u.username)}</span></label>`).join('') || '<div class="text-xs text-slate-400 py-2">ยังไม่มีเพื่อนให้แท็กค่ะ</div>';
        document.getElementById('lbPlaceInput').value = cur().place || '';
        lbPlaceLinks();
      };
      sheet.__draw = draw; document.getElementById('lbTagSearch').value = ''; draw(); sheet.classList.remove('hidden');
    }
    function lbPlaceLinks() { const q = encodeURIComponent((document.getElementById('lbPlaceInput').value || '').trim() || 'กรุงเทพมหานคร'); document.getElementById('lbPlaceGoogle').href = 'https://www.google.com/maps/search/?api=1&query=' + q; document.getElementById('lbPlaceApple').href = 'https://maps.apple.com/?q=' + q; }
    (function initLbTag() {
      const $ = (id) => document.getElementById(id);
      $('lightboxTagBtn')?.addEventListener('click', (e) => { e.stopPropagation(); lbOpenTagSheet(); });
      $('lightboxTagBtn')?.addEventListener('pointerdown', (e) => e.stopPropagation());
      $('lbTagSheet')?.addEventListener('pointerdown', (e) => e.stopPropagation());
      $('lbTagClose')?.addEventListener('click', () => { $('lbTagSheet').classList.add('hidden'); lbRenderInfo(); });
      $('lbTagSheet')?.addEventListener('click', (e) => { if (e.target.id === 'lbTagSheet') { $('lbTagSheet').classList.add('hidden'); lbRenderInfo(); } });
      $('lbTagSearch')?.addEventListener('input', () => $('lbTagSheet').__draw && $('lbTagSheet').__draw());
      $('lbTagList')?.addEventListener('change', (e) => {
        const cb = e.target.closest('[data-tg]'); if (!cb) return;
        const cu = (state.users || []).find(x => x.id === state.currentUserId); const u = (state.users || []).find(x => x.id === cb.dataset.tg); if (!u || !cu) return;
        const on = cb.checked; let notify = false;
        lbHolders(lbCurSrc()).filter(x => x.owner.authorId === cu.id).forEach(x => {
          x.h.tags = (x.h.tags || []).filter(t => t.id !== u.id);
          if (on) { x.h.tags.push({ id: u.id, username: u.username, displayName: u.displayName || u.username }); notify = true; }
        });
        if (on && notify && u.id !== cu.id && typeof pushSystemNotification === 'function') {
          const owner = (lbHolders(lbCurSrc()).find(x => x.owner.authorId === cu.id) || {}).owner;
          pushSystemNotification({ type: 'tag', toUserId: u.id, fromId: cu.id, fromName: cu.displayName || cu.username, fromAvatar: cu.avatar || '', title: `${cu.displayName || cu.username} แท็กคุณในรูปภาพ`, body: 'แตะเพื่อดูรูป', targetPostId: owner ? owner.id : '', playSound: true });
        }
        saveState(); lbRenderInfo();
      });
      const setPlace = (v) => { const cu = (state.users || []).find(x => x.id === state.currentUserId); lbHolders(lbCurSrc()).filter(x => cu && x.owner.authorId === cu.id).forEach(x => { if (v) x.h.place = v; else delete x.h.place; }); saveState(); lbRenderInfo(); lbPlaceLinks(); };
      $('lbPlaceInput')?.addEventListener('change', () => setPlace(($('lbPlaceInput').value || '').trim().slice(0, 100)));
      $('lbPlaceInput')?.addEventListener('input', lbPlaceLinks);
      $('lbPlaceClear')?.addEventListener('click', () => { $('lbPlaceInput').value = ''; setPlace(''); });
    })();
    function lbCounter() {
      lbRenderInfo();""")
# ดับเบิลแตะ → เมนูแท็ก (ถ้ารูปนี้มีเจ้าของ) ไม่งั้นซูมเหมือนเดิม
rep("""          if (now - lb.last < 320) { lb.sc = lb.sc > 1 ? 1 : 2.5; lb.x = 0; lb.y = 0; lbApply(); lb.last = 0; } else lb.last = now;""",
    """          if (now - lb.last < 320) { lb.last = 0; if (lbHolders(lbCurSrc()).length) lbOpenTagSheet(); else { lb.sc = lb.sc > 1 ? 1 : 2.5; lb.x = 0; lb.y = 0; lbApply(); } } else lb.last = now;""")

# ---- จัดเรียงอัลบั้ม ----
rep("""<div class="grid grid-cols-3 gap-1">${a.items.slice(0, 6).map(it => """, """${(cu && a.authorId === cu.id && a.items.length > 1) ? `<div class="flex justify-end"><button type="button" data-alb-sort="${a.id}" class="px-2.5 py-1 rounded-full bg-[#0866FF]/25 border border-[#0866FF]/50 text-sky-200 text-[10px] font-bold">↕️ จัดเรียงรูป</button></div>` : ''}<div class="grid grid-cols-3 gap-1">${a.items.slice(0, 6).map(it => """)
rep("""        albList.querySelectorAll('[data-lightbox-src]')""", """        albList.querySelectorAll('[data-alb-sort]').forEach(b => b.addEventListener('click', () => openAlbumSort(b.dataset.albSort)));
        albList.querySelectorAll('[data-lightbox-src]')""")
rep("""    // v2.88.0 หน้าเมนูรวม""", """    // v2.96.0 จัดเรียงรูปในอัลบั้ม
    let __asId = '', __asSel = 0;
    function openAlbumSort(albumId) {
      const a = (state.albums || []).find(x => x.id === albumId); if (!a) return;
      __asId = albumId; __asSel = 0; document.getElementById('albumSortSheet')?.classList.remove('hidden'); drawAlbumSort();
    }
    function drawAlbumSort() {
      const a = (state.albums || []).find(x => x.id === __asId); const g = document.getElementById('asGrid'); if (!a || !g) return;
      g.innerHTML = a.items.map((it, i) => `<div data-as="${i}" class="relative rounded-xl overflow-hidden ${i === __asSel ? 'ring-4 ring-[#0866FF]' : ''}"><img src="${it.src}" draggable="false" class="w-full h-28 object-cover" /><span class="absolute top-1 left-1 min-w-[22px] h-[22px] px-1 rounded-full bg-black/75 text-white text-[11px] font-bold flex items-center justify-center">${i + 1}</span></div>`).join('');
    }
    function albumApplyOrder(a, oldSrcs) { // โพสต์อัลบั้มในฟีดที่เป็นชุดเดียวกันเรียงตามด้วย
      const order = a.items.map(x => x.src);
      (state.feedPosts || []).forEach(p => { const m = p.media; if (!m || m.type !== 'album' || !Array.isArray(m.items) || p.authorId !== a.authorId || m.items.length !== oldSrcs.length) return; const ss = m.items.map(x => x.src); if (!oldSrcs.every(x => ss.includes(x))) return; m.items = order.map(src => m.items.find(x => x.src === src)); m.src = order[0]; });
    }
    (function initAlbumSort() {
      const $ = (id) => document.getElementById(id);
      const mv = (to) => { const a = (state.albums || []).find(x => x.id === __asId); if (!a) return; const old = a.items.map(x => x.src); const i = __asSel; const j = to === 'first' ? 0 : Math.max(0, Math.min(a.items.length - 1, i + to)); if (i === j) return; const [it] = a.items.splice(i, 1); a.items.splice(j, 0, it); __asSel = j; albumApplyOrder(a, old); saveState(); drawAlbumSort(); };
      $('asGrid')?.addEventListener('click', (e) => { const c = e.target.closest('[data-as]'); if (!c) return; __asSel = Number(c.dataset.as); drawAlbumSort(); });
      $('asFirst')?.addEventListener('click', () => mv('first'));
      $('asLeft')?.addEventListener('click', () => mv(-1));
      $('asRight')?.addEventListener('click', () => mv(1));
      $('asDone')?.addEventListener('click', () => { $('albumSortSheet').classList.add('hidden'); try { renderProfilePhotosSubView(); renderFeedPosts(); renderProfileTimeline(); } catch (e) {} showToast('จัดเรียงรูปในอัลบั้มแล้วค่ะ', 'success'); });
    })();

    // v2.88.0 หน้าเมนูรวม""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
