"""v2.163.0 Cosplay Hub: ผลงาน/Photobook ลงรูปเดี่ยว อัลบั้ม และคลิปสั้น (คลิปเป็นปกได้)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.162.0';", "const APP_VERSION = '2.163.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.163.0', date: '2026-12-20', pub: ['คอมมูนิตี้คอสเพลย์ลงผลงานได้แล้ว: รูปเดี่ยว อัลบั้ม (Photobook) และคลิปสั้น — เลือกรูปหรือคลิปเป็นปกอัลบั้มได้ คลิปปกเล่นวนอัตโนมัติ', 'กดชื่อคอสเพลย์เยอร์เพื่อดูผลงานทั้งหมดของเขา'], items: ['Firestore cosworks/{uid_ts}: urls[] kinds[] coverIdx poster — ลิงก์ต้องเป็น Cloudinary ของเรา, สูงสุด 12 ไฟล์, ลบได้โดยเจ้าของผลงาน/ทีมงาน (เจ้าของระบบถูกคุ้มครอง)', 'คลิป ≤ 50MB และ ≤ 90 วินาที, อัปโหลดขึ้น Cloudinary โฟลเดอร์ yuko/cos/<uid>', 'ผลงานรายงานได้ (type cosw) เจ้าของกด ดำเนินการ แล้วลบผลงานได้'] },\n")
# tabs
rep("""const t = [['gallery', '📸 แกลเลอรี'], ['market', '🛍️ ตลาด'], ['sell', '➕ ลงขาย']];""", """const t = [['gallery', '📸 แกลเลอรี'], ['post', '🎬 ลงผลงาน'], ['market', '🛍️ ตลาด'], ['sell', '➕ ลงขาย']];""")
rep("""const CP = { tab: 'gallery', cat: 'all', q: '', sort: 'new', items: [], unsub: null, imgs: [], busy: false };""", """const CP = { tab: 'gallery', cat: 'all', q: '', sort: 'new', items: [], unsub: null, imgs: [], busy: false, works: [], wunsub: null, author: '', files: [], cover: -1, wbusy: false };""")
rep("""      function close() { stopSub(); $('cosplayModal').classList.add('hidden'); }""", """      function close() { stopSub(); if (CP.wunsub) { try { CP.wunsub(); } catch (e) {} CP.wunsub = null; } $('cosplayModal').classList.add('hidden'); }""")
rep("""        if (CP.tab === 'gallery') { stopSub(); drawGallery(); } else if (CP.tab === 'market') { startMarket(); drawMarket(); } else { stopSub(); drawSell(); }""", """        if (CP.tab === 'gallery') { stopSub(); startWorks(); drawGallery(); } else if (CP.tab === 'post') { stopSub(); drawPost(); } else if (CP.tab === 'market') { startMarket(); drawMarket(); } else { stopSub(); drawSell(); }""")
# gallery
rep("""        const bar = `<div class="flex gap-1.5 mb-3"><button type="button" data-cpsort="new" class="cp-chip ${CP.sort === 'new' ? 'on' : ''}">🕒 ล่าสุด</button><button type="button" data-cpsort="hot" class="cp-chip ${CP.sort === 'hot' ? 'on' : ''}">🔥 ยอดนิยม</button></div>`;""", """        const bar = `<div class="flex gap-1.5 mb-3 flex-wrap"><button type="button" data-cpsort="new" class="cp-chip ${CP.sort === 'new' ? 'on' : ''}">🕒 ล่าสุด</button><button type="button" data-cpsort="hot" class="cp-chip ${CP.sort === 'hot' ? 'on' : ''}">🔥 ยอดนิยม</button>${CP.author ? `<button type="button" data-cpauthor="" class="cp-chip on">ผลงานของ ${escapeHtml(authorNameOf(CP.author))} ✕</button>` : ''}</div>`;""")
rep("""        $('cpBody').innerHTML = hero + bar + (cards ? `<div class="cp-mas">${cards}</div>` : '<div class="text-center text-fuchsia-100/70 text-sm py-12">ยังไม่มีรูปคอสเพลย์ — กด "📸 ลงรูป" เป็นคนแรกเลย!</div>');
      }""", """        const wl = CP.works.filter(w => !CP.author || w.authorUid === CP.author).slice(); if (CP.sort === 'hot') wl.sort((a, b) => (b.n || 0) - (a.n || 0) || (b.ts || 0) - (a.ts || 0));
        const wcards = wl.map(workCard).join('');
        const all = wcards + (CP.author ? '' : cards);
        $('cpBody').innerHTML = hero + bar + (all ? `<div class="cp-mas">${all}</div>` : '<div class="text-center text-fuchsia-100/70 text-sm py-12">ยังไม่มีผลงาน — กด "🎬 ลงผลงาน" เป็นคนแรกเลย!</div>');
        observeVids();
      }
      // v2.163 ผลงาน/Photobook
      const okCld = (u) => /^https:\\/\\/res\\.cloudinary\\.com\\/v2kacv7m\\/(image|video)\\/upload\\//.test(String(u || ''));
      function authorNameOf(u) { const w = CP.works.find(x => x.authorUid === u); return (w && w.authorName) || 'สมาชิก'; }
      function startWorks() {
        if (CP.wunsub) return; const c = C(); if (!uid() || !c.db) { CP.works = []; return; }
        try { CP.wunsub = c.db.collection('cosworks').orderBy('ts', 'desc').limit(60).onSnapshot(sn => { CP.works = sn.docs.map(d => ({ id: d.id, ...d.data() })).filter(w => Array.isArray(w.urls) && w.urls.length && w.urls.every(okCld)); if (CP.tab === 'gallery' && !$('cosplayModal').classList.contains('hidden')) drawGallery(); }, () => {}); } catch (e) {}
      }
      function coverOf(w) { const n = w.urls.length; const ci = Math.min(Math.max(Number(w.coverIdx) || 0, 0), n - 1); return { ci, vid: (w.kinds || [])[ci] === 'video', url: w.urls[ci] }; }
      function workCard(w) {
        const n = w.urls.length; const vids = (w.kinds || []).filter(k => k === 'video').length; const imgs = n - vids; const cv = coverOf(w);
        const cover = cv.vid ? `<video src="${escapeHtml(cv.url)}" ${okCld(w.poster) ? `poster="${escapeHtml(w.poster)}"` : ''} muted loop playsinline preload="none" data-cpvid class="w-full block bg-black" style="min-height:120px"></video>` : `<img src="${escapeHtml(cv.url)}" loading="lazy" class="w-full block" style="-webkit-touch-callout:none">`;
        const badge = (w.kind === 'album' ? '📚 ' : '') + [imgs ? imgs + ' รูป' : '', vids ? vids + ' คลิป' : ''].filter(Boolean).join(' • ');
        return `<div class="cp-card" data-cpwork="${escapeHtml(w.id)}"><div class="relative">${cover}<span class="absolute left-1.5 top-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/55 text-white">${escapeHtml(badge)}</span>${cv.vid ? '<span class="absolute right-1.5 top-1.5 w-6 h-6 rounded-full bg-black/55 text-white text-[11px] flex items-center justify-center">▶</span>' : ''}</div>
          <div class="p-2.5"><div class="text-[12px] text-white font-semibold line-clamp-2">${escapeHtml(w.title || '')}</div>${w.character ? `<div class="text-[10px] text-fuchsia-200 truncate">🎭 ${escapeHtml(w.character)}</div>` : ''}<div class="mt-1.5 text-[10px] text-fuchsia-100/80 truncate"><span data-cpauthor="${escapeHtml(w.authorUid || '')}" class="underline">${escapeHtml(w.authorName || 'สมาชิก')}</span></div></div></div>`;
      }
      let cpIO = null;
      function observeVids() {
        const vs = document.querySelectorAll('#cpBody video[data-cpvid]'); if (!vs.length) return;
        if (!('IntersectionObserver' in window)) return;
        if (cpIO) { try { cpIO.disconnect(); } catch (e) {} }
        cpIO = new IntersectionObserver(es => es.forEach(en => { const v = en.target; if (en.isIntersecting && en.intersectionRatio >= .5) { if (!(window.yukoAutoplayOn ? window.yukoAutoplayOn() : true)) return; v.preload = 'auto'; const pr = v.play(); if (pr && pr.catch) pr.catch(() => {}); } else { try { v.pause(); } catch (e) {} } }), { threshold: [0, .5, 1] });
        vs.forEach(v => cpIO.observe(v));
      }
      function openWork(id) {
        const w = CP.works.find(x => x.id === id); if (!w) return; const me = uid(); const mine = w.authorUid === me; const staff = (typeof isCloudStaff === 'function') && isCloudStaff();
        let d = $('cpWorkDlg'); if (d) d.remove(); d = document.createElement('div'); d.id = 'cpWorkDlg'; d.className = 'fixed inset-0 z-[9300] bg-black/80 flex items-end sm:items-center justify-center';
        const media = w.urls.map((u, i) => (w.kinds || [])[i] === 'video' ? `<video src="${escapeHtml(u)}" controls playsinline preload="metadata" class="h-72 rounded-2xl snap-center shrink-0 bg-black"></video>` : `<img src="${escapeHtml(u)}" data-cpimg="${escapeHtml(u)}" class="h-72 rounded-2xl snap-center object-cover shrink-0" style="-webkit-touch-callout:none">`).join('');
        d.innerHTML = `<div class="w-full max-w-md max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#17102a] border border-white/15 p-3 space-y-2.5" style="padding-bottom:max(.75rem,env(safe-area-inset-bottom))">
          <div class="flex gap-2 overflow-x-auto snap-x">${media}</div>
          ${w.urls.length > 1 ? `<div class="text-[11px] text-fuchsia-100/70 text-center">เลื่อนดูทั้งหมด ${w.urls.length} ไฟล์ →</div>` : ''}
          <div class="text-white font-extrabold text-lg leading-tight">${escapeHtml(w.title || '')}</div>
          ${w.character ? `<div class="text-xs text-fuchsia-200">🎭 ${escapeHtml(w.character)}</div>` : ''}
          <div class="text-sm text-slate-200 whitespace-pre-wrap">${escapeHtml(w.text || '')}</div>
          <div class="text-[11px] text-fuchsia-100/70">โดย <b class="text-white">${escapeHtml(w.authorName || '')}</b> • ${new Date(w.ts || 0).toLocaleDateString('th-TH')}</div>
          <div class="grid grid-cols-2 gap-2"><button data-cpwauthor="${escapeHtml(w.authorUid || '')}" class="h-10 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-bold">📚 ผลงานทั้งหมดของเขา</button>
            ${(mine || staff) ? `<button data-cpwdel="${escapeHtml(w.id)}" class="h-10 rounded-xl bg-rose-500/25 border border-rose-400/40 text-rose-100 text-xs font-bold">🗑️ ลบผลงาน</button>` : `<button data-report="cosw|${escapeHtml(w.id)}|${escapeHtml(w.authorUid || '')}" class="h-10 rounded-xl bg-rose-500/25 border border-rose-400/40 text-rose-100 text-xs font-bold">🚩 รายงาน</button>`}</div>
          <button data-cpwclose class="w-full h-10 rounded-xl bg-white/10 text-white text-xs">ปิด</button></div>`;
        document.body.appendChild(d);
      }
      function drawPost() {
        if (!uid()) { $('cpBody').innerHTML = '<div class="text-center text-fuchsia-100/80 text-sm py-12">ต้องเข้าสู่ระบบ Cloud ก่อนจึงจะลงผลงานได้ค่ะ</div>'; return; }
        const inp = 'w-full rounded-xl bg-white/10 border border-white/15 px-3 py-2 text-sm text-white outline-none';
        $('cpBody').innerHTML = `<div class="space-y-2.5 max-w-md mx-auto"><div class="text-white font-extrabold">🎬 ลงผลงานคอสเพลย์</div>
          <div class="rounded-2xl bg-fuchsia-500/10 border border-fuchsia-400/30 text-fuchsia-100 text-[11px] p-2.5 leading-relaxed">เลือก <b>1 ไฟล์</b> = รูปเดี่ยว/คลิปเดี่ยว • เลือก <b>หลายไฟล์</b> = อัลบั้ม (Photobook) สูงสุด 12 ไฟล์ • แตะ ⭐ เพื่อเลือกรูปหรือคลิปที่จะเป็น <b>หน้าปก</b> (คลิปจะเล่นวนเป็นปก)</div>
          <input id="cpWTitle" maxlength="80" placeholder="ชื่อผลงาน/อัลบั้ม เช่น Mikasa Ackerman Photoshoot" class="${inp}">
          <input id="cpWChar" maxlength="60" placeholder="ตัวละคร / เรื่อง (ไม่บังคับ)" class="${inp}">
          <textarea id="cpWText" rows="3" maxlength="1000" placeholder="เล่าเกี่ยวกับผลงาน ช่างภาพ สถานที่ เครดิต" class="${inp}"></textarea>
          <div><div id="cpWThumbs" class="grid grid-cols-3 gap-2 mb-2"></div><label class="inline-block px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-bold cursor-pointer">📎 เลือกรูป/คลิป<input id="cpWFile" type="file" accept="image/*,video/*" multiple class="hidden"></label><span class="text-[10px] text-fuchsia-100/60 ml-2">คลิป ≤ 90 วินาที / 50 MB</span></div>
          <button type="button" id="cpWSubmit" class="w-full h-11 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white font-extrabold shadow-lg">เผยแพร่ผลงาน</button>
          <div id="cpWMsg" class="text-[11px] text-fuchsia-100/80 min-h-[16px]"></div>
          <div class="text-[10px] text-fuchsia-100/60 leading-relaxed">ลงเฉพาะผลงานของตัวเองหรือได้รับอนุญาต ห้ามเนื้อหาผิดกฎหมาย/อนาจาร/ละเมิดผู้อื่น ผู้ดูแลลบผลงานและระงับบัญชีได้</div></div>`;
        wThumbs();
      }
      function wThumbs() {
        const t = $('cpWThumbs'); if (!t) return; if (CP.cover < 0 || CP.cover >= CP.files.length) CP.cover = Math.max(0, CP.files.findIndex(f => f.kind === 'video'));
        t.innerHTML = CP.files.map((f, i) => `<div class="relative rounded-xl overflow-hidden ${CP.cover === i ? 'ring-2 ring-amber-300' : ''}">${f.kind === 'video' ? `<video src="${f.thumb}#t=0.1" muted playsinline preload="metadata" class="w-full h-24 object-cover bg-black"></video><span class="absolute left-1 bottom-1 px-1.5 rounded bg-black/60 text-white text-[10px]">▶ ${Math.round(f.dur)}s</span>` : `<img src="${f.thumb}" class="w-full h-24 object-cover">`}
          <button type="button" data-cpwcover="${i}" class="absolute left-1 top-1 w-6 h-6 rounded-full ${CP.cover === i ? 'bg-amber-400 text-slate-900' : 'bg-black/55 text-white'} text-[12px]">⭐</button><button type="button" data-cpwrm="${i}" class="absolute right-1 top-1 w-6 h-6 rounded-full bg-black/60 text-white text-[12px]">✕</button></div>`).join('');
      }
      function videoMeta(file) { return new Promise((res, rej) => { const u = URL.createObjectURL(file); const v = document.createElement('video'); v.preload = 'metadata'; v.onloadedmetadata = () => res({ url: u, dur: v.duration || 0 }); v.onerror = () => rej(new Error('อ่านคลิปไม่ได้')); v.src = u; }); }
      async function submitWork() {
        if (CP.wbusy) return; const c = C(); const u = uid(); if (!u) return;
        const title = ($('cpWTitle').value || '').trim(), character = ($('cpWChar').value || '').trim().slice(0, 60), text = ($('cpWText').value || '').trim().slice(0, 1000);
        if (title.length < 2) { showToast('ตั้งชื่อผลงานอย่างน้อย 2 ตัวอักษรค่ะ', 'warn'); return; }
        if (!CP.files.length) { showToast('เลือกรูปหรือคลิปอย่างน้อย 1 ไฟล์ค่ะ', 'warn'); return; }
        CP.wbusy = true; const btn = $('cpWSubmit'); const msg = (t) => { const m = $('cpWMsg'); if (m) m.textContent = t; };
        try {
          const urls = [], kinds = [], pids = []; let n = 0;
          for (const f of CP.files) {
            n++; btn.textContent = `กำลังอัปโหลด ${n}/${CP.files.length}...`;
            const pid = await cldUploadRaw(f.blob, f.kind === 'video' ? 'video' : 'image', 'yuko/cos/' + u, 'cos,u_' + u, (pc) => msg(`ไฟล์ ${n}/${CP.files.length}: ${pc}%`));
            pids.push(pid); kinds.push(f.kind);
            urls.push(f.kind === 'video' ? cldUrl(pid) : `https://res.cloudinary.com/${CLD_CLOUD}/image/upload/q_auto,f_auto,w_1400,c_limit/${pid}`);
          }
          const ci = Math.min(Math.max(CP.cover, 0), urls.length - 1);
          for (let i = 0; i < urls.length; i++) { if (kinds[i] !== 'video') continue; msg('กำลังเตรียมคลิป...'); let ok = false; for (let k = 0; k < 20 && !ok; k++) { try { const r = await fetch(urls[i], { headers: { Range: 'bytes=0-1' } }); if (r.status === 200 || r.status === 206) ok = true; } catch (e) {} if (!ok) await new Promise(r => setTimeout(r, 2000)); } }
          const poster = kinds[ci] === 'video' ? `https://res.cloudinary.com/${CLD_CLOUD}/video/upload/so_0,w_700,c_limit,q_auto,f_jpg/${pids[ci]}.jpg` : '';
          const me = (state.users || []).find(x => x.id === state.currentUserId) || {}; const id = u + '_' + Date.now().toString(36);
          await c.db.collection('cosworks').doc(id).set({ authorUid: u, authorName: String(me.displayName || me.username || '').slice(0, 60), ts: Date.now(), title, character, text, kind: urls.length > 1 ? 'album' : 'single', urls, kinds, coverIdx: ci, poster, n: urls.length });
          CP.files.forEach(f => { try { if (f.kind === 'video') URL.revokeObjectURL(f.thumb); } catch (e) {} }); CP.files = []; CP.cover = -1;
          showToast('เผยแพร่ผลงานแล้วค่ะ 🎉', 'success'); CP.tab = 'gallery'; CP.author = ''; draw();
        } catch (e) { showToast('ลงผลงานไม่สำเร็จ: ' + ((e && (e.code || e.message)) || ''), 'warn'); const b2 = $('cpWSubmit'); if (b2) b2.textContent = 'เผยแพร่ผลงาน'; msg(''); }
        finally { CP.wbusy = false; }
      }""")
# post button -> post tab
rep("""        if (t.closest('#cpPost')) {""", """        if (t.closest('#cpPost')) { CP.tab = 'post'; draw(); return; }
        if (false) {""")
# click handlers
rep("""        b = t.closest('[data-cpimg]'); if (b) { openPhotoLightbox(b.dataset.cpimg); return; }
      });""", """        b = t.closest('[data-cpauthor]'); if (b) { e.stopPropagation(); CP.author = b.dataset.cpauthor || ''; $('cpWorkDlg')?.remove(); if (CP.tab !== 'gallery') CP.tab = 'gallery'; draw(); return; }
        b = t.closest('[data-cpwork]'); if (b) { openWork(b.dataset.cpwork); return; }
        b = t.closest('[data-cpimg]'); if (b) { openPhotoLightbox(b.dataset.cpimg); return; }
        b = t.closest('[data-cpwcover]'); if (b) { CP.cover = Number(b.dataset.cpwcover); wThumbs(); return; }
        b = t.closest('[data-cpwrm]'); if (b) { const i = Number(b.dataset.cpwrm); const f = CP.files[i]; if (f && f.kind === 'video') { try { URL.revokeObjectURL(f.thumb); } catch (er) {} } CP.files.splice(i, 1); if (CP.cover === i) CP.cover = -1; else if (CP.cover > i) CP.cover--; wThumbs(); return; }
        if (t.closest('#cpWSubmit')) { submitWork(); return; }
      });
      // ปุ่มในหน้าต่างผลงาน (อยู่นอก #cosplayModal)
      document.addEventListener('click', async (e) => {
        const t = e.target; if (!t.closest) return; const dlg = t.closest('#cpWorkDlg'); if (!dlg) return;
        if (t === dlg || t.closest('[data-cpwclose]')) { dlg.remove(); return; }
        const au = t.closest('[data-cpwauthor]'); if (au) { CP.author = au.dataset.cpwauthor || ''; CP.tab = 'gallery'; dlg.remove(); draw(); return; }
        const dl = t.closest('[data-cpwdel]'); if (dl) {
          const id = dl.dataset.cpwdel; const w = CP.works.find(x => x.id === id); if (!w) return;
          if (!await yukoConfirm('ลบผลงานนี้?', 'ลบ', true)) return;
          try { await C().db.collection('cosworks').doc(id).delete(); if (w.authorUid !== uid() && window.yukoAdminLog) window.yukoAdminLog('delcosw', 'ลบผลงาน: ' + String(w.title || '').slice(0, 60), w.authorUid || '', w.authorName || ''); CP.works = CP.works.filter(x => x.id !== id); dlg.remove(); showToast('ลบผลงานแล้วค่ะ', 'success'); if (CP.tab === 'gallery') drawGallery(); } catch (er) { showToast('ลบไม่สำเร็จ: ' + ((er && er.code) || ''), 'warn'); }
        }
      });""")
# file input
rep("""        if (!e.target || e.target.id !== 'cpFile') return;""", """        if (e.target && e.target.id === 'cpWFile') {
          for (const f of [...e.target.files]) {
            if (CP.files.length >= 12) { showToast('ลงได้สูงสุด 12 ไฟล์ต่อผลงานค่ะ', 'warn'); break; }
            try {
              if (/^video\\//.test(f.type)) {
                if (f.size > CLD_MAX) { showToast('คลิปใหญ่เกิน 50 MB ค่ะ', 'warn'); continue; }
                const m = await videoMeta(f); if (m.dur > 90) { URL.revokeObjectURL(m.url); showToast('คลิปต้องไม่เกิน 90 วินาทีค่ะ', 'warn'); continue; }
                CP.files.push({ kind: 'video', blob: f, thumb: m.url, dur: m.dur });
              } else if (/^image\\//.test(f.type)) { const c = await compressImageToMedia(f, 1280, 0.8); CP.files.push({ kind: 'image', blob: c.blob, thumb: c.dataUrl, dur: 0 }); }
              else showToast('รองรับเฉพาะรูปและคลิปค่ะ', 'warn');
            } catch (er) { showToast('อ่านไฟล์ไม่สำเร็จค่ะ', 'warn'); }
          }
          e.target.value = ''; wThumbs(); return;
        }
        if (!e.target || e.target.id !== 'cpFile') return;""")
# adminLog render + report delete of cosw
rep("""['delpost', 'delcmt', 'delmarket'].includes(x.action)""", """['delpost', 'delcmt', 'delmarket', 'delcosw'].includes(x.action)""")
rep("""          ${it.targetType === 'post' ? '<label class="flex items-center gap-2 text-xs text-slate-200"><input id="raDelPost" type="checkbox"> ลบโพสต์ที่ถูกรายงานด้วย</label>' : ''}""", """          ${(it.targetType === 'post' || it.targetType === 'cosw') ? `<label class="flex items-center gap-2 text-xs text-slate-200"><input id="raDelPost" type="checkbox"> ${it.targetType === 'cosw' ? 'ลบผลงานที่ถูกรายงานด้วย' : 'ลบโพสต์ที่ถูกรายงานด้วย'}</label>` : ''}""")
rep("""              const tid = String(it.targetId); const dd = C.db.collection('posts');
              await Promise.all([dd.doc(tid).delete().catch(() => {}), dd.doc(it.targetUid + '_' + tid).delete().catch(() => {})]);
              what += ' + ลบโพสต์';""", """              const tid = String(it.targetId);
              if (it.targetType === 'cosw') { await C.db.collection('cosworks').doc(tid).delete().catch(() => {}); what += ' + ลบผลงาน'; }
              else { const dd = C.db.collection('posts'); await Promise.all([dd.doc(tid).delete().catch(() => {}), dd.doc(it.targetUid + '_' + tid).delete().catch(() => {})]); what += ' + ลบโพสต์'; }""")
open(path, 'w', encoding='utf-8').write(s)
