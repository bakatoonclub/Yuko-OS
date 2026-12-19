"""v2.94.0 — Story ใหม่: ตัวสร้างเต็มจอ (รูป/วิดีโอ ตัดช่วงไม่เกิน 60 วิ, ข้อความ, สติกเกอร์, ลากจัดตำแหน่ง) + Story ขึ้น Cloud ให้เพื่อนเห็น — python3 tools/patch_v2_94.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

rep("const APP_VERSION = '2.93.1';", "const APP_VERSION = '2.94.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.94.0', date: '2026-12-20', items: ['Story ใหม่: กด Story ของฉันแล้วเลือกรูป/วิดีโอได้ทันทีในหน้าเต็มจอ วิดีโอตัดช่วงที่ต้องการได้ (สูงสุด 60 วินาที) เพิ่มข้อความและสติกเกอร์ ลากจัดตำแหน่ง ย่อ/ขยายได้', 'Story (รูป/ข้อความ) ขึ้น Cloud แล้ว เพื่อนเห็นข้ามเครื่อง — วิดีโอ Story ยังเห็นเฉพาะในเครื่องผู้โพสต์จนกว่าจะเปิดที่เก็บไฟล์ (Storage)', 'ต้อง Publish กฎ Firestore อีกครั้ง (เพิ่มส่วน stories)'] },\n")

# ---------- HTML ตัวสร้าง Story ----------
rep("""  <!-- Modal: Create Note (Short 24h Bubble like Messenger Notes) -->""",
"""  <!-- v2.94.0 ตัวสร้าง Story เต็มจอ -->
  <div id="storyEditorModal" class="hidden fixed inset-0 z-[9600] bg-black flex flex-col text-white">
    <div class="flex items-center justify-between px-3 pb-2" style="padding-top:max(env(safe-area-inset-top),10px)">
      <button type="button" id="seClose" class="w-10 h-10 rounded-full bg-white/15 text-lg font-bold">✕</button>
      <div class="text-sm font-bold">สร้าง Story</div>
      <button type="button" id="sePublish" class="px-4 py-2 rounded-full bg-[#0866FF] text-white text-sm font-bold">แชร์</button>
    </div>
    <div class="flex-1 min-h-0 flex items-center justify-center px-2">
      <div id="seStage" class="relative overflow-hidden rounded-2xl bg-slate-900" style="height:100%;aspect-ratio:9/16;max-width:100%;touch-action:none"></div>
    </div>
    <div id="seTrim" class="hidden px-4 pt-2 text-[11px] space-y-1">
      <div class="flex items-center justify-between"><span>✂️ ตัดวิดีโอ (ไม่เกิน 60 วินาที)</span><span id="seTrimLabel" class="font-bold text-sky-300"></span></div>
      <div class="flex items-center gap-2"><span class="w-10">เริ่ม</span><input id="seStart" type="range" min="0" max="60" step="0.1" value="0" class="flex-1" /></div>
      <div class="flex items-center gap-2"><span class="w-10">จบ</span><input id="seEnd" type="range" min="0" max="60" step="0.1" value="60" class="flex-1" /></div>
    </div>
    <div id="seTextRow" class="hidden px-3 pt-2 flex gap-2"><input id="seTextInput" type="text" maxlength="80" placeholder="พิมพ์ข้อความ..." class="flex-1 rounded-xl bg-white/15 text-white px-3 py-2 text-sm outline-none" /><button type="button" id="seTextAdd" class="px-4 rounded-xl bg-sky-500 text-slate-950 text-sm font-bold">เพิ่ม</button></div>
    <div id="seStickerRow" class="hidden px-3 pt-2 flex gap-2 overflow-x-auto no-scrollbar text-3xl"></div>
    <div class="flex items-center gap-2 px-3 pt-2 overflow-x-auto no-scrollbar text-xs font-semibold whitespace-nowrap">
      <button type="button" id="seBtnPick" class="px-3 py-2 rounded-full bg-white/15">🖼️ รูป/วิดีโอ</button>
      <button type="button" id="seBtnText" class="px-3 py-2 rounded-full bg-white/15">Aa ข้อความ</button>
      <button type="button" id="seBtnSticker" class="px-3 py-2 rounded-full bg-white/15">😀 สติกเกอร์</button>
      <button type="button" id="seBtnColor" class="px-3 py-2 rounded-full bg-white/15">🎨 สี</button>
      <button type="button" id="seBtnBigger" class="px-3 py-2 rounded-full bg-white/15">A+</button>
      <button type="button" id="seBtnSmaller" class="px-3 py-2 rounded-full bg-white/15">A−</button>
      <button type="button" id="seBtnDel" class="px-3 py-2 rounded-full bg-rose-600/80">🗑 ลบ</button>
      <button type="button" id="seBtnBg" class="px-3 py-2 rounded-full bg-white/15">🌈 พื้นหลัง</button>
    </div>
    <div class="flex items-center gap-2 px-3 pt-2 text-[11px]" style="padding-bottom:max(env(safe-area-inset-bottom),12px)">
      <span>แสดงนาน</span>
      <select id="seDuration" class="bg-white/15 rounded-lg px-2 py-1 text-white outline-none"><option value="12" class="text-black">12 ชม.</option><option value="24" selected class="text-black">24 ชม.</option><option value="72" class="text-black">3 วัน</option><option value="168" class="text-black">7 วัน</option></select>
      <span id="seHint" class="text-white/60 truncate">แตะข้อความ/สติกเกอร์แล้วลากเพื่อย้าย</span>
    </div>
    <input id="seFile" type="file" accept="image/*,video/*" class="hidden" />
  </div>

  <!-- Modal: Create Note (Short 24h Bubble like Messenger Notes) -->""")

# ---------- JS: IndexedDB + stage + editor ----------
rep("""    // Story & Note Modal bindings""",
"""    // ===== v2.94.0 Story ใหม่ =====
    function yIdb() { return new Promise((res, rej) => { const r = indexedDB.open('yuko_media_v1', 1); r.onupgradeneeded = () => r.result.createObjectStore('blobs'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); }
    async function yIdbPut(k, b) { const db = await yIdb(); return new Promise((res, rej) => { const t = db.transaction('blobs', 'readwrite'); t.objectStore('blobs').put(b, k); t.oncomplete = () => res(true); t.onerror = () => rej(t.error); }); }
    async function yIdbGet(k) { const db = await yIdb(); return new Promise((res, rej) => { const q = db.transaction('blobs').objectStore('blobs').get(k); q.onsuccess = () => res(q.result || null); q.onerror = () => rej(q.error); }); }
    const STORY_BGS = ['linear-gradient(135deg,#312e81,#0c4a6e,#020617)', 'linear-gradient(135deg,#be185d,#f97316)', 'linear-gradient(135deg,#065f46,#0891b2)', 'linear-gradient(135deg,#7c3aed,#ec4899)', 'linear-gradient(135deg,#111827,#374151)', 'linear-gradient(135deg,#f59e0b,#ef4444)'];
    const STORY_COLORS = ['#ffffff', '#fde047', '#f472b6', '#38bdf8', '#4ade80', '#111827'];
    const STORY_STICKERS = ['❤️', '🔥', '😂', '😍', '🥳', '😎', '👍', '🎉', '✨', '🌈', '💯', '😭', '🙏', '👏', '🍕', '☕', '🎵', '📍', '💙', '⭐', '🐱', '🌸', '🎮', '🚀'];
    // วาดเวที Story (ใช้ทั้งตัวสร้างและตัวดู) — ตำแหน่ง x,y เป็น % ขนาดตัวอักษร s เป็นสัดส่วนความกว้างเวที
    function storyStageInner(st, opts) {
      const o = opts || {};
      const bg = STORY_BGS[Number(st.bg) || 0] || STORY_BGS[0];
      let media = '';
      if (st.media && st.media.type === 'image' && st.media.src) media = `<img src="${st.media.src}" draggable="false" class="absolute inset-0 w-full h-full object-cover" />`;
      else if (st.media && st.media.type === 'video') media = `<video id="${o.videoId || 'svVid'}" ${st.media.src ? `src="${st.media.src}"` : ''} playsinline ${o.muted ? 'muted' : ''} class="absolute inset-0 w-full h-full object-cover bg-black"></video>`;
      const ovs = (st.ov || []).map((v, i) => `<div data-ov="${i}" class="absolute ${o.edit ? 'cursor-move' : 'pointer-events-none'} ${o.sel === i ? 'outline outline-2 outline-white/80 rounded-lg' : ''}" style="left:${v.x}%;top:${v.y}%;transform:translate(-50%,-50%);font-size:calc(var(--sw,360px)*${v.s});color:${v.c};font-weight:800;line-height:1.15;white-space:pre-wrap;text-align:center;max-width:92%;text-shadow:0 2px 8px rgba(0,0,0,.55);touch-action:none">${escapeHtml(v.v)}</div>`).join('');
      return `<div class="absolute inset-0" style="background:${bg}"></div>${media}${ovs}`;
    }
    function storyFitWidth(stage) { try { stage.style.setProperty('--sw', stage.clientWidth + 'px'); } catch (e) {} }
    function storyV2Render(body, st) {
      body.innerHTML = `<div id="svStage" class="relative overflow-hidden" style="height:100%;aspect-ratio:9/16;max-width:100%">${storyStageInner(st, {})}</div>`;
      const stage = document.getElementById('svStage'); storyFitWidth(stage);
      const vid = document.getElementById('svVid');
      if (vid && st.media && st.media.type === 'video') {
        const tr = st.media.trim || { start: 0, end: 60 };
        const go = (url) => { vid.src = url; vid.addEventListener('loadedmetadata', () => { try { vid.currentTime = tr.start || 0; } catch (e) {} vid.play().catch(() => {}); }, { once: true }); };
        if (st.media.src) go(st.media.src);
        else if (st.media.idb) yIdbGet(st.media.idb).then(b => { if (b) go(URL.createObjectURL(b)); else stage.insertAdjacentHTML('beforeend', '<div class="absolute inset-0 flex items-center justify-center text-white/80 text-sm p-6 text-center">วิดีโอนี้เก็บอยู่ในเครื่องของผู้โพสต์ ยังเปิดดูในเครื่องนี้ไม่ได้</div>'); }).catch(() => {});
        else stage.insertAdjacentHTML('beforeend', '<div class="absolute inset-0 flex items-center justify-center text-white/80 text-sm p-6 text-center">วิดีโอนี้เก็บอยู่ในเครื่องของผู้โพสต์ ยังเปิดดูในเครื่องนี้ไม่ได้</div>');
        vid.addEventListener('timeupdate', () => { if (vid.currentTime >= (tr.end || 60)) { vid.currentTime = tr.start || 0; vid.play().catch(() => {}); } });
      }
    }
    const SE = { media: null, file: null, dur: 0, start: 0, end: 60, ov: [], sel: -1, bg: 0, ci: 0 };
    function seStage() { return document.getElementById('seStage'); }
    function seRender() {
      const st = seStage(); if (!st) return;
      st.innerHTML = storyStageInner({ bg: SE.bg, media: SE.media, ov: SE.ov }, { edit: true, sel: SE.sel, videoId: 'seVid', muted: false });
      storyFitWidth(st);
      const v = document.getElementById('seVid');
      if (v && SE.media && SE.media.type === 'video') {
        v.src = SE.media.src; v.loop = false;
        v.addEventListener('loadedmetadata', () => { try { v.currentTime = SE.start; } catch (e) {} }, { once: true });
        v.addEventListener('timeupdate', () => { if (v.currentTime >= SE.end) { v.currentTime = SE.start; } });
        v.muted = true; v.play().catch(() => {});
      }
      st.querySelectorAll('[data-ov]').forEach(el => {
        el.addEventListener('pointerdown', (e) => {
          e.preventDefault(); e.stopPropagation();
          const i = Number(el.dataset.ov); const was = SE.sel; SE.sel = i;
          const rect = st.getBoundingClientRect(); const o = SE.ov[i];
          const sx = e.clientX, sy = e.clientY, ox = o.x, oy = o.y; let moved = false;
          el.setPointerCapture && el.setPointerCapture(e.pointerId);
          const mv = (ev) => { moved = true; o.x = Math.max(3, Math.min(97, ox + (ev.clientX - sx) / rect.width * 100)); o.y = Math.max(3, Math.min(97, oy + (ev.clientY - sy) / rect.height * 100)); el.style.left = o.x + '%'; el.style.top = o.y + '%'; };
          const up = () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); if (was !== i || !moved) seRender(); };
          el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
        });
      });
      st.onpointerdown = (e) => { if (!e.target.closest('[data-ov]') && SE.sel !== -1) { SE.sel = -1; seRender(); } };
    }
    function seTrimUi() {
      const box = document.getElementById('seTrim'); if (!box) return;
      const isV = SE.media && SE.media.type === 'video';
      box.classList.toggle('hidden', !isV); if (!isV) return;
      const a = document.getElementById('seStart'), b = document.getElementById('seEnd');
      a.max = b.max = String(SE.dur || 60); a.value = SE.start; b.value = SE.end;
      document.getElementById('seTrimLabel').textContent = `${SE.start.toFixed(1)}–${SE.end.toFixed(1)} วิ (${(SE.end - SE.start).toFixed(1)} วิ)`;
    }
    function openStoryEditor(autoPick) {
      Object.assign(SE, { media: null, file: null, dur: 0, start: 0, end: 60, ov: [], sel: -1, bg: 0, ci: 0 });
      document.getElementById('seTextRow')?.classList.add('hidden'); document.getElementById('seStickerRow')?.classList.add('hidden');
      seTrimUi(); seRender();
      document.getElementById('storyEditorModal')?.classList.remove('hidden');
      if (autoPick !== false) setTimeout(() => document.getElementById('seFile')?.click(), 150);
    }
    function closeStoryEditor() { document.getElementById('storyEditorModal')?.classList.add('hidden'); const v = document.getElementById('seVid'); if (v) { try { v.pause(); } catch (e) {} } }
    (function initStoryEditor() {
      const $ = (id) => document.getElementById(id);
      const sr = $('seStickerRow'); if (sr) sr.innerHTML = STORY_STICKERS.map(e => `<button type="button" data-se-stk="${e}" class="shrink-0">${e}</button>`).join('');
      sr?.addEventListener('click', (e) => { const b = e.target.closest('[data-se-stk]'); if (!b) return; SE.ov.push({ t: 'sticker', v: b.dataset.seStk, x: 50, y: 50, s: 0.22, c: '#fff' }); SE.sel = SE.ov.length - 1; seRender(); });
      $('seClose')?.addEventListener('click', closeStoryEditor);
      $('seBtnPick')?.addEventListener('click', () => $('seFile')?.click());
      $('seBtnText')?.addEventListener('click', () => { const r = $('seTextRow'); r.classList.toggle('hidden'); $('seStickerRow')?.classList.add('hidden'); if (!r.classList.contains('hidden')) $('seTextInput')?.focus(); });
      $('seBtnSticker')?.addEventListener('click', () => { $('seStickerRow').classList.toggle('hidden'); $('seTextRow')?.classList.add('hidden'); });
      $('seTextAdd')?.addEventListener('click', () => { const t = ($('seTextInput').value || '').trim(); if (!t) return; SE.ov.push({ t: 'text', v: t, x: 50, y: 50, s: 0.08, c: STORY_COLORS[SE.ci % STORY_COLORS.length] }); SE.sel = SE.ov.length - 1; $('seTextInput').value = ''; $('seTextRow').classList.add('hidden'); seRender(); });
      $('seBtnColor')?.addEventListener('click', () => { SE.ci++; const o = SE.ov[SE.sel]; if (o && o.t === 'text') { o.c = STORY_COLORS[SE.ci % STORY_COLORS.length]; seRender(); } });
      $('seBtnBigger')?.addEventListener('click', () => { const o = SE.ov[SE.sel]; if (o) { o.s = Math.min(0.6, o.s * 1.2); seRender(); } });
      $('seBtnSmaller')?.addEventListener('click', () => { const o = SE.ov[SE.sel]; if (o) { o.s = Math.max(0.03, o.s / 1.2); seRender(); } });
      $('seBtnDel')?.addEventListener('click', () => { if (SE.sel >= 0) { SE.ov.splice(SE.sel, 1); SE.sel = -1; seRender(); } });
      $('seBtnBg')?.addEventListener('click', () => { SE.bg = (SE.bg + 1) % STORY_BGS.length; seRender(); });
      $('seFile')?.addEventListener('change', async (e) => {
        const f = e.target.files && e.target.files[0]; if (!f) return;
        if (f.type.startsWith('image/')) {
          try { const c = await compressImageToMedia(f, 1080, 0.74); SE.media = { type: 'image', src: c.dataUrl }; SE.file = null; seTrimUi(); seRender(); } catch (err) { showToast('อ่านรูปไม่สำเร็จค่ะ', 'warn'); }
        } else if (f.type.startsWith('video/')) {
          const url = URL.createObjectURL(f); const probe = document.createElement('video'); probe.preload = 'metadata'; probe.src = url;
          probe.onloadedmetadata = () => { SE.dur = Math.max(1, probe.duration || 60); SE.start = 0; SE.end = Math.min(SE.dur, 60); SE.media = { type: 'video', src: url }; SE.file = f; if (probe.duration > 60) showToast('วิดีโอยาวเกิน 60 วินาที — เลื่อนแถบเพื่อเลือกช่วงที่ต้องการ (สูงสุด 60 วิ)', 'info'); seTrimUi(); seRender(); };
          probe.onerror = () => showToast('เปิดวิดีโอนี้ไม่ได้ค่ะ', 'warn');
        }
        try { e.target.value = ''; } catch (err) {}
      });
      const clampTrim = (who) => {
        let a = Number($('seStart').value), b = Number($('seEnd').value);
        if (who === 'start') { if (b - a > 60) b = a + 60; if (b <= a) b = Math.min(SE.dur, a + 1); if (b > SE.dur) { b = SE.dur; a = Math.max(0, b - 1); } }
        else { if (b - a > 60) a = b - 60; if (b <= a) a = Math.max(0, b - 1); }
        SE.start = Math.max(0, a); SE.end = Math.min(SE.dur, b); seTrimUi();
        const v = document.getElementById('seVid'); if (v) { try { v.currentTime = who === 'start' ? SE.start : Math.max(SE.start, SE.end - 1); } catch (e) {} }
      };
      $('seStart')?.addEventListener('input', () => clampTrim('start'));
      $('seEnd')?.addEventListener('input', () => clampTrim('end'));
      $('sePublish')?.addEventListener('click', async () => {
        ensureSocialExtras();
        if (!SE.media && !SE.ov.length) { showToast('เลือกรูป/วิดีโอ หรือพิมพ์ข้อความก่อนนะคะ', 'info'); return; }
        const cu = (state.users || []).find(x => x.id === state.currentUserId);
        const hrs = Number($('seDuration')?.value || 24); const id = 'st_' + Date.now();
        let media = null;
        if (SE.media && SE.media.type === 'image') media = { type: 'image', src: SE.media.src };
        else if (SE.media && SE.media.type === 'video') {
          try { await yIdbPut('story_' + id, SE.file); } catch (e) { showToast('เก็บวิดีโอในเครื่องไม่สำเร็จค่ะ (พื้นที่เต็มหรือเบราว์เซอร์ไม่รองรับ)', 'warn'); return; }
          media = { type: 'video', idb: 'story_' + id, trim: { start: Number(SE.start.toFixed(1)), end: Number(SE.end.toFixed(1)) } };
        }
        state.stories.unshift({ id, v: 2, authorId: cu ? cu.id : 'guest', authorName: cu ? (cu.displayName || cu.username) : 'ผู้มาเยือน', authorAvatar: cu ? (cu.avatar || (state.settings && state.settings.userAvatar) || '') : '', text: SE.ov.filter(o => o.t === 'text').map(o => o.v).join(' '), media, ov: SE.ov.map(o => ({ ...o })), bg: SE.bg, durationHours: hrs, createdAt: Date.now(), expiresAt: Date.now() + hrs * 3600000 });
        closeStoryEditor(); saveState(); renderStoriesAndNotes();
        showToast(media && media.type === 'video' ? 'โพสต์ Story แล้วค่ะ (วิดีโอเห็นเฉพาะในเครื่องนี้ก่อน)' : 'โพสต์ Story แล้วค่ะ! 🎉', 'success');
      });
    })();

    // Story & Note Modal bindings""")
rep("""    document.getElementById('btnOpenCreateStory')?.addEventListener('click', () => document.getElementById('createStoryModal')?.classList.remove('hidden'));""",
    """    document.getElementById('btnOpenCreateStory')?.addEventListener('click', () => openStoryEditor());""")
rep("""      document.getElementById('snAddStoryCard')?.addEventListener('click', () => document.getElementById('createStoryModal')?.classList.remove('hidden'));""",
    """      document.getElementById('snAddStoryCard')?.addEventListener('click', () => openStoryEditor());""")
# ตัวดู
rep("""      if (body) {
        if (s.media && s.media.type === 'image' && s.media.src) {
          body.innerHTML = `<img src="${s.media.src}" class="absolute inset-0 w-full h-full object-cover opacity-60\"""",
"""      if (body) {
        if (s.v === 2) { storyV2Render(body, s); }
        else if (s.media && s.media.type === 'image' && s.media.src) {
          body.innerHTML = `<img src="${s.media.src}" class="absolute inset-0 w-full h-full object-cover opacity-60\"""")

# ---------- Cloud: stories ----------
rep("""      // ===== v2.91.1 โพสต์บน Cloud:""",
"""      // ===== v2.94.0 Story บน Cloud: stories/{uid_storyId} (viewers = เพื่อน) — รูป/ข้อความเท่านั้น วิดีโอรอ Storage =====
      let storySubs = [];
      C.mirrorStories = async function () {
        const uid = myUid(); const cu = me(); if (!uid || !cu || !C.db || C.__mirrStories) return;
        C.__mirrStories = true;
        try {
          const friendUids = (cu.friends || []).map(id => { const u = (state.users || []).find(x => x.id === id); return u && u.cloudUid; }).filter(Boolean).slice(0, 400);
          const now = Date.now();
          const mine = (state.stories || []).filter(x => x && x.authorId === cu.id && !x.cloud && (x.expiresAt || 0) > now && (!x.media || (x.media.type === 'image' && x.media.src && String(x.media.src).length < 450000))).slice(0, 20);
          const prev = Array.isArray(state.cloudStoryIds) ? state.cloudStoryIds : [];
          const want = []; let wrote = 0;
          for (const st of mine) {
            const docId = uid + '_' + st.id; want.push(docId);
            const sig = [friendUids.length, st.text, st.bg, JSON.stringify(st.ov || []).length, st.media ? st.media.src.length : 0, st.expiresAt].join('|');
            if (st._cs === sig && prev.includes(docId)) continue;
            const body = { authorUid: uid, createdAt: st.createdAt || now, day: dayOf(st.createdAt || now), expiresAt: st.expiresAt, durationHours: st.durationHours || 24, viewers: friendUids, v: st.v || 1, bg: Number(st.bg) || 0, text: String(st.text || '').slice(0, 500), ov: JSON.stringify(st.ov || []).slice(0, 4000), mtype: st.media ? 'image' : '', msrc: st.media ? st.media.src : '' };
            try { await C.db.collection('stories').doc(docId).set(body); st._cs = sig; wrote++; } catch (e) { fsErr(e); }
          }
          for (const id of prev) if (!want.includes(id)) { try { await C.db.collection('stories').doc(id).delete(); wrote++; } catch (e) {} }
          if (wrote || prev.length !== want.length) { state.cloudStoryIds = want; try { saveState(); } catch (e) {} }
        } finally { C.__mirrStories = false; }
      };
      async function importStoryDoc(d) {
        const m = d.data() || {}; const uid = myUid();
        if (!uid || !m.authorUid || m.authorUid === uid || Number(m.expiresAt || 0) <= Date.now()) return false;
        let u = (state.users || []).find(x => x.cloudUid === m.authorUid);
        if (!u) { try { u = await localUserForUid(m.authorUid, false); } catch (e) { return false; } }
        if (!u) return false;
        if (!Array.isArray(state.stories)) state.stories = [];
        if (state.stories.some(x => x.id === d.id)) return false;
        let ov = []; try { ov = JSON.parse(m.ov || '[]'); } catch (e) {}
        state.stories.push({ id: d.id, cloud: true, v: m.v === 2 ? 2 : undefined, authorId: u.id, authorName: u.displayName || u.username, authorAvatar: u.avatar || '', text: m.text || '', media: m.msrc ? { type: 'image', src: m.msrc } : null, ov, bg: m.bg || 0, durationHours: m.durationHours || 24, createdAt: m.createdAt || Date.now(), expiresAt: m.expiresAt });
        return true;
      }
      C.startStorySync = function () {
        const uid = myUid(); if (!uid || !C.db) return;
        C.stopStorySync();
        const days = lastDays(8);
        storySubs = [C.db.collection('stories').where('viewers', 'array-contains', uid).where('day', 'in', days).onSnapshot(snap => {
          (async () => {
            let ch = false;
            for (const c of snap.docChanges()) {
              if (c.type === 'removed') { const n = (state.stories || []).length; state.stories = (state.stories || []).filter(x => !(x.id === c.doc.id && x.cloud)); if (state.stories.length !== n) ch = true; }
              else if (await importStoryDoc(c.doc)) ch = true;
            }
            if (ch) { try { saveState(); } catch (e) {} try { renderStoriesAndNotes(); } catch (e) {} }
          })().catch(fsErr);
        }, fsErr)];
        setTimeout(() => { try { C.mirrorStories(); } catch (e) {} }, 3500);
      };
      C.stopStorySync = function () { storySubs.forEach(f => { try { f(); } catch (e) {} }); storySubs = []; };

      // ===== v2.91.1 โพสต์บน Cloud:""")
rep("""          try { if (C.mirrorPosts) C.mirrorPosts(); } catch (e) {} // v2.91.1""", """          try { if (C.mirrorPosts) C.mirrorPosts(); } catch (e) {} // v2.91.1
          try { if (C.mirrorStories) C.mirrorStories(); } catch (e) {} // v2.94.0""")
rep("""        try { C.stopPostSync(); } catch (e) {}
        if (CALL.incomingListen)""", """        try { C.stopPostSync(); } catch (e) {}
        try { C.stopStorySync(); } catch (e) {}
        if (CALL.incomingListen)""")
rep("""        try { C.startPostSync(); } catch (e) {} // v2.91.1
""", """        try { C.startPostSync(); } catch (e) {} // v2.91.1
        try { C.startStorySync(); } catch (e) {} // v2.94.0
""")
rep("""        if (changed) { try { C.startPostSync(); } catch (e) {} } // v2.91.1""", """        if (changed) { try { C.startPostSync(); C.startStorySync(); } catch (e) {} } // v2.91.1""")
open(path, 'w', encoding='utf-8').write(s)

r = open('firestore.rules', encoding='utf-8').read()
old = "    match /adminLog/{id} {"
assert r.count(old) == 1
r = r.replace(old, """    // v2.94.0 Story: เพื่อนในรายชื่อผู้ชมอ่านได้ / เจ้าของเขียน-ลบ
    match /stories/{id} {
      allow read: if signedIn() && (request.auth.uid in resource.data.viewers || resource.data.authorUid == request.auth.uid);
      allow create, update: if signedIn() && inc().authorUid == request.auth.uid && id.split('_')[0] == request.auth.uid && inc().viewers.size() <= 400;
      allow delete: if signedIn() && resource.data.authorUid == request.auth.uid;
    }
    match /adminLog/{id} {""")
open('firestore.rules', 'w', encoding='utf-8').write(r)
print('ok')
