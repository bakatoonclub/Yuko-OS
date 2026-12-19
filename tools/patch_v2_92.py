"""v2.92.0 — อัลบั้ม/โพสต์หลายรูป: เลือกเลย์เอาต์ได้, แสดงรูปบนไทม์ไลน์, ปัดซ้าย-ขวาดูรูปถัดไป — python3 tools/patch_v2_92.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

rep("const APP_VERSION = '2.91.2';", "const APP_VERSION = '2.92.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.92.0', date: '2026-12-20', items: ['โพสต์/อัลบั้มหลายรูป: เลือกเลย์เอาต์ได้ (กริด / โมเสก / เรียงยาว / ปัดข้าง) ตอนสร้างอัลบั้มหรือโพสต์ พร้อมแคปชัน', 'โพสต์อัลบั้มบนไทม์ไลน์โปรไฟล์ตอนนี้แสดงรูปแล้ว (เดิมมีแต่ชื่อ)', 'ดูรูปเต็มจอ: ปัดซ้าย/ขวาเพื่อดูรูปถัดไป-ก่อนหน้าในโพสต์หรืออัลบั้มเดียวกัน มีตัวนับ 2/5 และปุ่มลูกศร'] },\n")

# ---- helper เลย์เอาต์ ----
rep("""    function openPhotoLightbox(src) {
      if (!src) return;""",
"""    // v2.92.0 วาดรูปหลายรูปตามเลย์เอาต์ (grid | mosaic | rows | swipe) — group = ชุดสำหรับปัดดูในเต็มจอ
    function albumLayoutHtml(items, layout, group) {
      const arr = (items || []).filter(it => it && it.src);
      if (!arr.length) return '';
      const g = escapeHtml(String(group || 'g' + Date.now()));
      const im = (it, cls) => `<img src="${it.src}" data-lightbox-src="${it.src}" data-lb-group="${g}" loading="lazy" draggable="false" class="${cls} object-cover cursor-zoom-in" />`;
      const more = (n) => n > 0 ? `<div class="absolute inset-0 bg-black/55 flex items-center justify-center text-white text-2xl font-extrabold pointer-events-none">+${n}</div>` : '';
      const hidden = arr.slice(5).map(it => `<img src="${it.src}" data-lightbox-src="${it.src}" data-lb-group="${g}" class="hidden" />`).join('');
      const L = layout || 'grid';
      if (arr.length === 1) return `<div class="rounded-xl overflow-hidden">${im(arr[0], 'w-full max-h-96')}</div>`;
      if (L === 'swipe') return `<div class="flex gap-1.5 overflow-x-auto snap-x snap-mandatory rounded-xl" style="scrollbar-width:none">${arr.map(it => `<div class="snap-center shrink-0 w-[88%]">${im(it, 'w-full h-64 rounded-xl')}</div>`).join('')}</div>`;
      if (L === 'rows') return `<div class="space-y-1 rounded-xl overflow-hidden">${arr.slice(0, 6).map(it => im(it, 'w-full max-h-80')).join('')}${arr.slice(6).map(it => `<img src="${it.src}" data-lightbox-src="${it.src}" data-lb-group="${g}" class="hidden" />`).join('')}</div>`;
      if (L === 'mosaic') {
        const shown = arr.slice(0, 5); const rest = arr.length - shown.length;
        if (shown.length === 2) return `<div class="grid grid-cols-2 gap-1 rounded-xl overflow-hidden">${shown.map(it => im(it, 'w-full h-64')).join('')}</div>`;
        const top = im(shown[0], 'w-full h-56');
        const bot = shown.slice(1);
        return `<div class="space-y-1 rounded-xl overflow-hidden">${top}<div class="grid grid-cols-${Math.min(bot.length, 4)} gap-1">${bot.map((it, i) => `<div class="relative">${im(it, 'w-full h-24')}${i === bot.length - 1 ? more(rest) : ''}</div>`).join('')}</div>${hidden}</div>`;
      }
      const shown = arr.slice(0, 4); const rest = arr.length - shown.length; // grid (ค่าเริ่มต้น)
      if (shown.length === 3) return `<div class="space-y-1 rounded-xl overflow-hidden">${im(shown[0], 'w-full h-52')}<div class="grid grid-cols-2 gap-1">${shown.slice(1).map(it => im(it, 'w-full h-36')).join('')}</div></div>`;
      return `<div class="grid grid-cols-2 gap-1 rounded-xl overflow-hidden">${shown.map((it, i) => `<div class="relative">${im(it, 'w-full h-40')}${i === 3 ? more(rest) : ''}</div>`).join('')}</div>${arr.slice(4).map(it => `<img src="${it.src}" data-lightbox-src="${it.src}" data-lb-group="${g}" class="hidden" />`).join('')}`;
    }
    // ปัดดูรูปถัดไป: กดรูปที่มี data-lb-group → เปิดทั้งชุด
    document.addEventListener('click', (e) => {
      const el = e.target && e.target.closest ? e.target.closest('[data-lb-group]') : null;
      if (!el) return;
      const g = el.getAttribute('data-lb-group');
      const list = []; document.querySelectorAll('[data-lb-group]').forEach(n => { if (n.getAttribute('data-lb-group') === g) { const sr = n.getAttribute('data-lightbox-src'); if (sr && !list.includes(sr)) list.push(sr); } });
      e.stopImmediatePropagation(); e.preventDefault();
      const cur = el.getAttribute('data-lightbox-src');
      openPhotoLightbox(cur, list, Math.max(0, list.indexOf(cur)));
    }, true);

    function openPhotoLightbox(src, list, idx) {
      if (!src) return;
      lb.list = (Array.isArray(list) && list.length > 1) ? list : [src]; lb.i = lb.list.indexOf(src); if (lb.i < 0) lb.i = 0;""")
rep("""      if (img) img.src = src;
      lbReset();
      if (modal) modal.classList.remove('hidden');
    }""",
"""      if (img) img.src = src;
      lbReset(); lbCounter();
      if (modal) modal.classList.remove('hidden');
    }
    function lbCounter() {
      const c = document.getElementById('lightboxCounter'); const n = lb.list.length;
      if (c) { c.textContent = n > 1 ? `${lb.i + 1} / ${n}` : ''; c.classList.toggle('hidden', n < 2); }
      document.getElementById('lightboxPrev')?.classList.toggle('hidden', n < 2);
      document.getElementById('lightboxNext')?.classList.toggle('hidden', n < 2);
    }
    function lbGo(d) {
      const n = lb.list.length; if (n < 2) return;
      lb.i = (lb.i + d + n) % n;
      const img = document.getElementById('lightboxImg'); if (img) img.src = lb.list[lb.i];
      lbReset(); lbCounter();
    }""")
rep("const lb = { sc: 1, x: 0, y: 0, pts: new Map(), d0: 0, sc0: 1, moved: false, last: 0 };",
    "const lb = { sc: 1, x: 0, y: 0, pts: new Map(), d0: 0, sc0: 1, moved: false, last: 0, list: [], i: 0, sx: 0, sy: 0 };")
rep("lb.pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); lb.moved = false; if (lb.pts.size === 2)",
    "lb.pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); lb.moved = false; if (lb.pts.size === 1) { lb.sx = e.clientX; lb.sy = e.clientY; } if (lb.pts.size === 2)")
rep("""        if (lb.moved) return;
        if (e.target.id === 'btnCloseLightbox') return;""",
"""        if (lb.moved) { // ปัดซ้าย/ขวา (ตอนไม่ได้ซูม) = รูปก่อนหน้า/ถัดไป
          const dx = e.clientX - lb.sx, dy = e.clientY - lb.sy;
          if (lb.sc <= 1.05 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) lbGo(dx < 0 ? 1 : -1);
          return;
        }
        if (e.target.id === 'btnCloseLightbox' || e.target.id === 'lightboxPrev' || e.target.id === 'lightboxNext') return;""")
rep("""    <img id="lightboxImg" src="" alt="preview" draggable="false\"""",
"""    <div id="lightboxCounter" style="top:max(env(safe-area-inset-top),14px)" class="hidden absolute left-1/2 -translate-x-1/2 z-10 px-3 py-1 rounded-full bg-black/70 text-white text-xs font-bold pointer-events-none"></div>
    <button type="button" id="lightboxPrev" class="hidden absolute left-2 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-black/60 border border-white/40 text-white text-2xl flex items-center justify-center">‹</button>
    <button type="button" id="lightboxNext" class="hidden absolute right-2 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-black/60 border border-white/40 text-white text-2xl flex items-center justify-center">›</button>
    <img id="lightboxImg" src="" alt="preview" draggable="false\"""")
rep("""    document.getElementById('btnCloseLightbox')?.addEventListener('click', () => {
      lbClose();""",
"""    document.getElementById('lightboxPrev')?.addEventListener('click', (e) => { e.stopPropagation(); lbGo(-1); });
    document.getElementById('lightboxNext')?.addEventListener('click', (e) => { e.stopPropagation(); lbGo(1); });
    document.addEventListener('keydown', (e) => { if (document.getElementById('photoLightboxModal')?.classList.contains('hidden')) return; if (e.key === 'ArrowLeft') lbGo(-1); else if (e.key === 'ArrowRight') lbGo(1); else if (e.key === 'Escape') lbClose(); });
    document.getElementById('btnCloseLightbox')?.addEventListener('click', () => {
      lbClose();""")

# ฟีด: ใช้เลย์เอาต์
rep("""            const items = p.media.items;
            const cnt = items.length;
            if (cnt === 2) {""", """            const items = p.media.items;
            const cnt = items.length;
            if (cnt > 0) {
              mediaHtml = albumLayoutHtml(items, p.media.layout, 'feed_' + p.id);
            } else if (cnt === 2) {""")

# ไทม์ไลน์โปรไฟล์: แสดงอัลบั้ม
rep("""            const mediaHtml = (p.media && p.media.src && p.media.type === 'image')""",
"""            const mediaHtml = (p.media && p.media.type === 'album' && Array.isArray(p.media.items) && p.media.items.length)
              ? `<div class="mt-2">${albumLayoutHtml(p.media.items, p.media.layout, 'pf_' + p.id)}</div>`
              : (p.media && p.media.src && p.media.type === 'image')""")

# โพสต์เก็บเลย์เอาต์
rep("""        count: mediaSnap.count || (Array.isArray(mediaSnap.items) ? mediaSnap.items.length : undefined),
        isLiveReplay""", """        count: mediaSnap.count || (Array.isArray(mediaSnap.items) ? mediaSnap.items.length : undefined),
        layout: mediaSnap.layout || (document.getElementById('feedAlbumLayout') ? document.getElementById('feedAlbumLayout').value : undefined),
        isLiveReplay""")
# ตัวเลือกเลย์เอาต์ในตัวเขียนโพสต์ (โผล่เมื่อเลือกหลายรูป)
rep("""              <div id="feedMediaMeta" class="text-[10px] text-slate-400 px-1 pt-1"></div>""",
"""              <div id="feedMediaMeta" class="text-[10px] text-slate-400 px-1 pt-1"></div>
              <div id="feedAlbumLayoutRow" class="hidden px-1 pt-1.5 flex items-center gap-2 text-[11px] text-slate-300"><span>🎨 เลย์เอาต์</span><select id="feedAlbumLayout" class="bg-[#18191a] border border-white/10 rounded-lg px-2 py-1 text-[11px] text-white outline-none"><option value="grid">กริด</option><option value="mosaic">โมเสก (ใหญ่ + เล็ก)</option><option value="rows">เรียงยาว</option><option value="swipe">ปัดข้าง</option></select></div>""")
rep("""          pendingFeedMedia = { type: 'album', items: compressed,""", """          document.getElementById('feedAlbumLayoutRow')?.classList.remove('hidden');
          pendingFeedMedia = { type: 'album', items: compressed,""")
# อัลบั้ม: ตัวเลือกเลย์เอาต์ + บันทึก
rep("""        <input id="albumLocInput" type="text\"""", """        <div class="flex items-center gap-2 text-[11px] text-slate-300"><span>🎨 เลย์เอาต์</span><select id="albumLayoutSelect" class="flex-1 bg-[#18191a] border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none"><option value="grid">กริด</option><option value="mosaic">โมเสก (ใหญ่ + เล็ก)</option><option value="rows">เรียงยาว</option><option value="swipe">ปัดข้าง</option></select></div>
        <input id="albumLocInput" type="text\"""")
rep("""        media: { type: 'album', items: pendingAlbumItems, count: pendingAlbumItems.length, src: pendingAlbumItems[0].src, compressed: true },""",
    """        media: { type: 'album', items: pendingAlbumItems, count: pendingAlbumItems.length, src: pendingAlbumItems[0].src, compressed: true, layout: document.getElementById('albumLayoutSelect')?.value || 'grid' },""")
# รายการอัลบั้ม (โปรไฟล์ > รูปภาพ) ให้ปัดดูได้
rep("""<img src="${it.src}" data-lightbox-src="${it.src}" class="w-full h-20 object-cover rounded-lg cursor-zoom-in" />`).join('')}</div>""",
    """<img src="${it.src}" data-lightbox-src="${it.src}" data-lb-group="alb_${a.id}" class="w-full h-20 object-cover rounded-lg cursor-zoom-in" />`).join('')}${a.items.slice(6).map(it => `<img src="${it.src}" data-lightbox-src="${it.src}" data-lb-group="alb_${a.id}" class="hidden" />`).join('')}</div>""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
