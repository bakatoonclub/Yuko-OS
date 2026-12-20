"""v2.124–2.127: story จากรูปโปรไฟล์ทุกที่ • ไฟล์แชท (รูป/วิดีโอ/เสียง) ขึ้น Cloudinary + ลบตามกัน • Story วิดีโอ + Note ซิงก์ข้ามเครื่อง • ปุ่มจัดการผู้ใช้จากโปรไฟล์"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.123.1';", "const APP_VERSION = '2.127.0';")
rep("    const APP_CHANGELOG = [\n", """    const APP_CHANGELOG = [
      { v: '2.127.0', date: '2026-12-20', pub: ['เจ้าของ/แอดมินกดจัดการผู้ใช้ (ยศ สิทธิ์ ติ๊กถูก ลงโทษ) ได้จากหน้าโปรไฟล์สมาชิก'], items: ['ปุ่ม ⚙️ จัดการผู้ใช้นี้ ในหน้าโปรไฟล์สมาชิก (#mpManageBtn) → เปิดแผงแอดมินและกรองเฉพาะคนนั้น (window.yukoAdminFocus)'] },
      { v: '2.126.0', date: '2026-12-20', pub: ['Story วิดีโอและ Note ของเพื่อนขึ้นบนทุกเครื่องแล้ว', 'Note แสดงคู่กับ Story ได้'], items: ['Story วิดีโออัปขึ้น Cloudinary (vurl) แล้วซิงก์ให้เพื่อน • Note ซิงก์ผ่านคอลเลกชัน notes/{uid} • เรียก mirrorStories/mirrorNote ทันทีหลังลง • ป้าย Note แสดงบนไอคอน Story'] },
      { v: '2.125.0', date: '2026-12-20', pub: ['แชตส่งรูป วิดีโอ และไฟล์เสียงได้ เก็บบน Cloud และลบตามเมื่อลบข้อความ'], items: ['แชต: แนบรูป/วิดีโอ/เสียง → Cloudinary โฟลเดอร์ yuko/chat/<uid> (tags chat,u_<uid>) • ปุ่ม 🗑 ลบข้อความตัวเอง → Worker op=chat ลบไฟล์ + ลบเอกสาร • ลบบัญชี → Worker op=purge + ลบวิดีโอโพสต์ • Worker เพิ่ม op usage/purge/chat • Rules: okChatMedia'] },
      { v: '2.124.0', date: '2026-12-20', pub: ['แตะรูปโปรไฟล์ของคนที่มี Story ดู Story เต็มจอได้ทุกที่'], items: ['capture-click บน img[data-view-member]: ถ้าเจ้าของรูปมี Story ที่ยังไม่หมดอายุ → openStoryViewer (ยกเว้นในตัวดู Story เอง)'] },
""")

# ---------- 2.124 avatar -> story ----------
rep("    document.getElementById('mpAvatarImg')?.addEventListener('click', () => {", """    document.addEventListener('click', (e) => {
      const im = e.target && e.target.closest ? e.target.closest('img[data-view-member]') : null; if (!im) return;
      if (im.closest('#storyViewerModal, #svViewersSheet, #createStoryModal')) return;
      const uid = im.getAttribute('data-view-member'); if (!uid || typeof getActiveStoriesList !== 'function') return;
      const list = getActiveStoriesList().filter(x => x.authorId === uid).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
      if (!list.length) return;
      e.preventDefault(); e.stopPropagation(); openStoryViewer(list[0].id);
    }, true);
    document.getElementById('mpAvatarImg')?.addEventListener('click', () => {""")

# ---------- 2.125 chat media ----------
rep('<input id="dmImgInput" type="file" accept="image/*" class="hidden" />', '<input id="dmImgInput" type="file" accept="image/*,video/*,audio/*" class="hidden" />')
rep("    function cldPill(txt) {", r"""    function cldUploadRaw(blob, rtype, folder, tags, onp) {
      return new Promise((resolve, reject) => {
        const fd = new FormData(); fd.append('file', blob, 'f'); fd.append('upload_preset', CLD_PRESET);
        if (folder) fd.append('folder', folder); if (tags) fd.append('tags', tags);
        const x = new XMLHttpRequest(); x.open('POST', `https://api.cloudinary.com/v1_1/${CLD_CLOUD}/${rtype}/upload`);
        x.upload.onprogress = (e) => { if (e.lengthComputable && onp) onp(Math.round(e.loaded / e.total * 100)); };
        x.onload = () => { try { const j = JSON.parse(x.responseText); if (x.status >= 200 && x.status < 300 && j.public_id) resolve(j.public_id); else reject(new Error((j.error && j.error.message) || ('HTTP ' + x.status))); } catch (er) { reject(er); } };
        x.onerror = () => reject(new Error('เครือข่ายขัดข้อง')); x.send(fd);
      });
    }
    async function cldChatUpload(m) {
      const C = window.YukoCloud; if (!(C && C.ready && C.user && m && m.blob)) return null;
      const uid = C.user.uid; const kind = m.kind || 'image';
      try {
        const rt = kind === 'image' ? 'image' : 'video';
        cldPill('⬆️ กำลังอัปโหลดไฟล์แชต 0%');
        const pid = await cldUploadRaw(m.blob, rt, 'yuko/chat/' + uid, 'chat,u_' + uid, (p) => cldPill('⬆️ กำลังอัปโหลดไฟล์แชต ' + p + '%'));
        cldPill('');
        const base = `https://res.cloudinary.com/${CLD_CLOUD}/${rt}/upload/`;
        const url = kind === 'image' ? base + 'q_auto,f_auto,w_1280,c_limit/' + pid : kind === 'video' ? base + 'vc_h264,ac_aac,q_auto:good,w_720,c_limit/' + pid + '.mp4' : base + 'f_mp3/' + pid + '.mp3';
        return { url, kind, pid };
      } catch (e) { cldPill(''); return null; }
    }
    function cldPill(txt) {""")
rep("    function renderPrivateChat() {", r"""    function dmMediaHtml(m) {
      const u = m && m.murl; if (!u || !/^https:\/\/res\.cloudinary\.com\//.test(u)) return '';
      const e = escapeHtml(u);
      if (m.mkind === 'video') return `<video src="${e}" controls playsinline preload="metadata" class="rounded-xl max-h-56 w-full mt-1 bg-black"></video>`;
      if (m.mkind === 'audio') return `<audio src="${e}" controls preload="none" class="mt-1 w-full max-w-[240px]"></audio>`;
      return `<img src="${e}" data-lightbox-src="${e}" class="rounded-xl max-h-48 object-contain mt-1 border border-white/15 cursor-zoom-in" />`;
    }
    async function dmDeleteMsg(cid, ts) {
      if (!await yukoConfirm('ลบข้อความนี้ใช่ไหมคะ? (ไฟล์แนบจะถูกลบจาก Cloud ด้วย)', 'ลบ', true)) return;
      const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu || !activeDmPeerId) return;
      const arr = (state.directChats && state.directChats[dmRoomKey(cu.id, activeDmPeerId)]) || [];
      const m = arr.find(x => (cid && x.cid === cid) || (!cid && x.ts === ts && x.from === cu.id)); if (!m) return;
      const C = window.YukoCloud;
      if (cid && C && C.dmDelete) { const ok = await C.dmDelete(activeDmPeerId, cid, !!m.mpid); if (!ok) { showToast('ลบไม่สำเร็จ ลองใหม่อีกครั้งค่ะ', 'warn'); return; } }
      const i = arr.indexOf(m); if (i >= 0) arr.splice(i, 1); saveState(); renderPrivateChat();
    }
    function renderPrivateChat() {""")
rep("      box.innerHTML = msgs.map(m => {\n        const mine = m.from === cu.id;", "      box.innerHTML = msgs.map(m => {\n        const mine = m.from === cu.id;")
rep("""class="rounded-xl max-h-48 object-contain mt-1 border border-white/15 cursor-zoom-in" />` : ''}`;""", """class="rounded-xl max-h-48 object-contain mt-1 border border-white/15 cursor-zoom-in" />` : ''}${dmMediaHtml(m)}`;""")
rep("""<div class="text-[9px] opacity-70 mt-0.5 text-right">${new Date(m.ts || Date.now()).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}</div>""",
    """<div class="text-[9px] opacity-70 mt-0.5 text-right">${mine ? `<button type="button" data-dm-del data-dm-cid="${escapeHtml(m.cid || '')}" data-dm-ts="${m.ts || 0}" class="mr-2 opacity-80 hover:opacity-100" title="ลบข้อความ">🗑</button>` : ''}${new Date(m.ts || Date.now()).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}</div>""")
rep("""      box.querySelectorAll('[data-lightbox-src]').forEach(img => {
        img.addEventListener('click', () => openPhotoLightbox(img.dataset.lightboxSrc));
      });
      box.scrollTop = box.scrollHeight;""", """      box.querySelectorAll('[data-lightbox-src]').forEach(img => {
        img.addEventListener('click', () => openPhotoLightbox(img.dataset.lightboxSrc));
      });
      box.querySelectorAll('[data-dm-del]').forEach(b => b.addEventListener('click', () => dmDeleteMsg(b.dataset.dmCid, Number(b.dataset.dmTs))));
      box.scrollTop = box.scrollHeight;""")
rep("""      let driveFileId = null;
      if (pendingDmMedia && typeof driveAccessToken !== 'undefined' && driveAccessToken && pendingDmMedia.blob) {
        const up = await uploadMediaToGoogleDrive(pendingDmMedia.blob, pendingDmMedia.name, pendingDmMedia.mime, 'chats');
        if (up && up.id) driveFileId = up.id;
      }""", """      let driveFileId = null; let cup = null;
      if (pendingDmMedia && pendingDmMedia.blob) {
        cup = await cldChatUpload(pendingDmMedia);
        if (!cup && pendingDmMedia.kind && pendingDmMedia.kind !== 'image') { showToast('อัปโหลดไฟล์ขึ้น Cloud ไม่สำเร็จ ลองใหม่อีกครั้งค่ะ (ต้องเข้าสู่ระบบ Cloud และไฟล์ไม่เกินขนาดที่กำหนด)', 'warn'); return; }
      }""")
rep("""        image: pendingDmMedia ? pendingDmMedia.dataUrl : undefined,
        driveFileId: driveFileId || undefined,""", """        image: (pendingDmMedia && !cup && pendingDmMedia.dataUrl) ? pendingDmMedia.dataUrl : undefined,
        murl: cup ? cup.url : undefined, mkind: cup ? cup.kind : undefined, mpid: cup ? cup.pid : undefined,
        driveFileId: driveFileId || undefined,""")
rep("""          const c = await compressImageToMedia(file, 960, 0.78);
          pendingDmMedia = { dataUrl: c.dataUrl, blob: c.blob, mime: c.mime, name: `yuko_dm_${Date.now()}.${c.mime === 'image/webp' ? 'webp' : 'jpg'}` };
          const thumb = document.getElementById('dmImgPreviewThumb');
          if (thumb) thumb.src = c.dataUrl;""", """          const mt = String(file.type || ''); const thumb = document.getElementById('dmImgPreviewThumb');
          if (mt.startsWith('video/') || mt.startsWith('audio/')) {
            const isV = mt.startsWith('video/');
            if (file.size > (isV ? CLD_MAX : 20 * 1048576)) { showToast(isV ? 'วิดีโอใหญ่เกิน 50 MB ค่ะ' : 'ไฟล์เสียงใหญ่เกิน 20 MB ค่ะ', 'warn'); e.target.value = ''; return; }
            pendingDmMedia = { kind: isV ? 'video' : 'audio', blob: file, mime: mt, name: file.name || 'file', dataUrl: '' };
            if (thumb) thumb.src = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" rx="14" fill="#1e293b"/><text x="48" y="62" font-size="44" text-anchor="middle">' + (isV ? '🎬' : '🎵') + '</text></svg>');
          } else {
            const c = await compressImageToMedia(file, 960, 0.78);
            pendingDmMedia = { kind: 'image', dataUrl: c.dataUrl, blob: c.blob, mime: c.mime, name: `yuko_dm_${Date.now()}.${c.mime === 'image/webp' ? 'webp' : 'jpg'}` };
            if (thumb) thumb.src = c.dataUrl;
          }""")
# cloud module: dmSend / listener / dmDelete
rep("""        if (msg.image && String(msg.image).length < 600000) body.image = msg.image;
        ref.set(body)""", """        if (msg.image && String(msg.image).length < 600000) body.image = msg.image;
        if (msg.murl) { body.murl = String(msg.murl).slice(0, 590); body.mkind = msg.mkind; body.mpid = String(msg.mpid || '').slice(0, 190); }
        ref.set(body)""")
rep("""      function dmListen(uid, other) {""", """      C.dmDelete = async function (peerLocalId, cid, hasFile) {
        try {
          const uid = myUid(); const peer = (state.users || []).find(x => x.id === peerLocalId);
          if (!uid || !peer || !peer.cloudUid || !C.db) return false;
          const pid = pairId(uid, peer.cloudUid);
          if (hasFile && CLD_WORKER) {
            const tok = await C.user.getIdToken();
            const r = await fetch(CLD_WORKER, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ op: 'chat', pid, mid: cid }) });
            if (!r.ok) return false;
          }
          await C.db.collection('chats').doc(pid).collection('messages').doc(cid).delete(); return true;
        } catch (e) { return false; }
      };
      function dmListen(uid, other) {""")
rep("""            arr.push({ from: mine ? cu.id : peer.id, to: mine ? peer.id : cu.id, text: m.text || '', sticker: m.sticker || undefined, image: m.image || undefined, ts""", """            arr.push({ from: mine ? cu.id : peer.id, to: mine ? peer.id : cu.id, text: m.text || '', sticker: m.sticker || undefined, image: m.image || undefined, murl: m.murl || undefined, mkind: m.mkind || undefined, mpid: m.mpid || undefined, ts""")
rep("""          const seen = dmSeenGet(uid, pid);
          let added = 0, newIn = [], maxTs = seen;""", """          try { snap.docChanges().forEach(ch => { if (ch.type !== 'removed') return; const rid = ch.doc.id; if (!arr.some(x => x.cid === rid)) return;
            C.db.collection('chats').doc(pid).collection('messages').doc(rid).get().then(dd => { if (dd.exists) return; const i = arr.findIndex(x => x.cid === rid); if (i >= 0) { arr.splice(i, 1); try { saveState(); renderPrivateChat(); } catch (e) {} } }).catch(() => {}); }); } catch (e) {}
          const seen = dmSeenGet(uid, pid);
          let added = 0, newIn = [], maxTs = seen;""")
# deleteAccount purge
rep("          await delAll(db.collection('posts').where('authorUid', '==', uid));", """          try { if (CLD_WORKER) { const tk = await C.user.getIdToken(); const hd = { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk };
            const ps = await db.collection('posts').where('authorUid', '==', uid).get();
            for (const d of ps.docs) { if ((d.data() || {}).vurl) { try { await fetch(CLD_WORKER, { method: 'POST', headers: hd, body: JSON.stringify({ docId: d.id }) }); } catch (e) {} } }
            try { await fetch(CLD_WORKER, { method: 'POST', headers: hd, body: JSON.stringify({ op: 'purge' }) }); } catch (e) {}
          } } catch (e) {}
          try { await db.collection('notes').doc(uid).delete(); } catch (e) {}
          await delAll(db.collection('posts').where('authorUid', '==', uid));""")

# ---------- 2.126 story video + notes ----------
rep("(!x.media || (x.media.type === 'image' && x.media.src && String(x.media.src).length < 450000))", "(!x.media || (x.media.type === 'image' && x.media.src && String(x.media.src).length < 450000) || (x.media.type === 'video' && x.media.vurl))")
rep("st.media ? st.media.src.length : 0", "st.media ? String(st.media.vurl || st.media.src || '').length : 0")
rep("mtype: st.media ? 'image' : '', msrc: st.media ? st.media.src : '' };", "mtype: st.media ? st.media.type : '', msrc: (st.media && st.media.type === 'image') ? st.media.src : '', vurl: (st.media && st.media.type === 'video') ? String(st.media.vurl) : '', mtrim: (st.media && st.media.trim) ? JSON.stringify(st.media.trim) : '' };")
rep("media: safeSrc(m.msrc) ? { type: 'image', src: safeSrc(m.msrc) } : null, ov, bg:", "media: (m.mtype === 'video' && /^https:\\/\\/res\\.cloudinary\\.com\\/v2kacv7m\\/video\\/upload\\//.test(m.vurl || '')) ? { type: 'video', src: m.vurl, trim: (() => { try { return JSON.parse(m.mtrim || '{}'); } catch (e) { return undefined; } })() } : (safeSrc(m.msrc) ? { type: 'image', src: safeSrc(m.msrc) } : null), ov, bg:")
rep("""        setTimeout(() => { try { C.mirrorStories(); } catch (e) {} }, 3500);
      };
      C.stopStorySync = function () { storySubs.forEach(f => { try { f(); } catch (e) {} }); storySubs = []; };""", """        setTimeout(() => { try { C.mirrorStories(); C.mirrorNote(); } catch (e) {} }, 3500);
        try { storySubs.push(C.db.collection('notes').where('viewers', 'array-contains', uid).onSnapshot(snap => {
          (async () => {
            let ch = false; if (!state.notes || typeof state.notes !== 'object') state.notes = {};
            for (const c of snap.docChanges()) {
              const m = c.doc.data() || {}; const au = c.doc.id; if (au === uid) continue;
              let u = (state.users || []).find(x => x.cloudUid === au);
              if (c.type === 'removed') { if (u && state.notes[u.id] && state.notes[u.id].cloud) { delete state.notes[u.id]; ch = true; } continue; }
              if (Number(m.expiresAt || 0) <= Date.now()) continue;
              if (!u) { try { u = await localUserForUid(au, false); } catch (e) {} } if (!u) continue;
              const cur = state.notes[u.id]; if (cur && cur.ts === m.ts && cur.text === m.text) continue;
              state.notes[u.id] = { text: String(m.text || '').slice(0, 200), ts: m.ts || Date.now(), expiresAt: m.expiresAt, cloud: true }; ch = true;
            }
            if (ch) { try { saveState(); } catch (e) {} try { renderStoriesAndNotes(); renderFriendsChatTab(); } catch (e) {} }
          })().catch(fsErr);
        }, fsErr)); } catch (e) {}
      };
      C.mirrorNote = async function () {
        const uid = myUid(); const cu = me(); if (!uid || !cu || !C.db) return;
        try {
          const n = state.notes && state.notes[cu.id]; const ref = C.db.collection('notes').doc(uid);
          if (n && !n.cloud && (n.expiresAt || 0) > Date.now()) {
            const friendUids = (cu.friends || []).map(id => { const x = (state.users || []).find(y => y.id === id); return x && x.cloudUid; }).filter(Boolean).slice(0, 400);
            await ref.set({ authorUid: uid, text: String(n.text || '').slice(0, 200), ts: n.ts || Date.now(), expiresAt: n.expiresAt, viewers: friendUids }); state.cloudNoteOn = true;
          } else if (state.cloudNoteOn) { await ref.delete(); state.cloudNoteOn = false; }
        } catch (e) { fsErr(e); }
      };
      C.stopStorySync = function () { storySubs.forEach(f => { try { f(); } catch (e) {} }); storySubs = []; };""")
# mirror ทันทีหลังลง
rep("""        closeStoryEditor(); saveState(); renderStoriesAndNotes();""", """        closeStoryEditor(); saveState(); renderStoriesAndNotes();
        try { const _C = window.YukoCloud; if (_C && _C.mirrorStories) _C.mirrorStories(); if (media && media.type === 'video' && _C && _C.ready && _C.user && SE.file) { const _st = state.stories.find(x => x.id === id); const _f = SE.file; cldUploadRaw(_f, 'video', 'yuko/story/' + _C.user.uid, 'story,u_' + _C.user.uid, (p) => cldPill('⬆️ Story วิดีโอขึ้น Cloud ' + p + '%')).then(pid => { cldPill(''); if (_st && _st.media) { _st.media.vurl = cldUrl(pid); saveState(); try { _C.mirrorStories(); } catch (e) {} } }).catch(() => { cldPill(''); }); } } catch (e) {}""")
rep("""      state.notes[cu.id] = { text: txt, ts: Date.now(), expiresAt: Date.now() + 24 * 3600000 };
      document.getElementById('createNoteModal')?.classList.add('hidden');
      saveState();""", """      state.notes[cu.id] = { text: txt, ts: Date.now(), expiresAt: Date.now() + 24 * 3600000 };
      document.getElementById('createNoteModal')?.classList.add('hidden');
      saveState(); try { window.YukoCloud && window.YukoCloud.mirrorNote && window.YukoCloud.mirrorNote(); } catch (e) {}""")
rep("""      if (cu) delete state.notes[cu.id];
      document.getElementById('createNoteModal')?.classList.add('hidden');
      saveState();""", """      if (cu) delete state.notes[cu.id];
      document.getElementById('createNoteModal')?.classList.add('hidden');
      saveState(); try { window.YukoCloud && window.YukoCloud.mirrorNote && window.YukoCloud.mirrorNote(); } catch (e) {}""")
# ป้าย Note บนไอคอน Story
rep("""            <div class="relative mt-4 p-0.5 rounded-full bg-gradient-to-tr from-sky-400 via-violet-400 to-rose-400">""", """            <div class="relative mt-4 p-0.5 rounded-full bg-gradient-to-tr from-sky-400 via-violet-400 to-rose-400">
              ${state.notes[s.authorId] ? `<div class="absolute -top-6 left-1/2 -translate-x-1/2 max-w-[82px] truncate px-2 py-0.5 rounded-full bg-slate-800 border border-slate-600 text-[9px] text-slate-100 shadow z-10">${escapeHtml(state.notes[s.authorId].text)}</div>` : ''}""")

# ---------- 2.127 manage button ----------
rep("""<button type="button" id="mpVerifyBtn" """, """<button type="button" id="mpManageBtn" class="hidden float-right mr-1.5 text-[11px] px-2 py-1 rounded-lg bg-violet-500/20 border border-violet-400/40 text-violet-200">⚙️ จัดการผู้ใช้นี้</button><button type="button" id="mpVerifyBtn" """)
rep("{ const vb = document.getElementById('mpVerifyBtn'); if (vb) {", """{ const mb = document.getElementById('mpManageBtn'); if (mb) { const C1 = window.YukoCloud; const okm = !!(C1 && ['owner', 'admin', 'moderator'].includes(C1.myRole) && target.cloudUid && target.id !== state.currentUserId); mb.classList.toggle('hidden', !okm); if (okm) mb.dataset.name = target.username || target.displayName || ''; } }
      { const vb = document.getElementById('mpVerifyBtn'); if (vb) {""")
rep("""    document.addEventListener('click', async (e) => {
      const vb = e.target.closest && e.target.closest('#mpVerifyBtn'); if (!vb) return;""", """    document.addEventListener('click', (e) => {
      const mb = e.target.closest && e.target.closest('#mpManageBtn'); if (!mb) return;
      document.getElementById('memberProfileModal')?.classList.add('hidden');
      switchTab('users'); setTimeout(() => { try { window.yukoAdminFocus && window.yukoAdminFocus(mb.dataset.name || ''); } catch (er) {} }, 250);
    });
    document.addEventListener('click', async (e) => {
      const vb = e.target.closest && e.target.closest('#mpVerifyBtn'); if (!vb) return;""")
rep("      function renderRoster() {", """      window.yukoAdminFocus = async function (name) {
        try { if (!roster.length) await loadRoster(); const inp = document.getElementById('cloudAdminSearch'); if (inp) { inp.value = name; inp.dispatchEvent(new Event('input')); } const l = document.getElementById('cloudAdminList'); if (l) l.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (e) { fsErr(e); }
      };
      function renderRoster() {""")
open(path, 'w', encoding='utf-8').write(s)
