"""v2.164.0 คลิป: อัปโหลดขึ้น Cloud ลองซ้ำอัตโนมัติ/กู้จาก IndexedDB/แสดงสถานะ+ปุ่มลองใหม่ + เปิดเสียงคลิปในฟีดอัตโนมัติ (ปิดได้)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.163.0';", "const APP_VERSION = '2.164.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.164.0', date: '2026-12-20', pub: ['แก้คลิปที่ผู้โพสต์เห็นแต่คนอื่นไม่เห็น: อัปโหลดขึ้น Cloud ลองซ้ำเอง 3 ครั้ง และถ้าไม่สำเร็จจะลองต่อให้อัตโนมัติเมื่อมีเน็ต/ล็อกอิน Cloud + มีป้ายสถานะและปุ่ม ลองอัปโหลดใหม่', 'คลิปในฟีดเปิดเสียงอัตโนมัติ มีปุ่มลอยปิด/เปิดเสียงตอนเลื่อนฟีด'], items: ['cldPublishVideo: retry 3 ครั้ง, สถานะ media.up = uploading|wait|big|fail|ok, mirrorPosts ทันทีหลังได้ vurl', 'resumeVideoUploads: กู้ blob จาก IndexedDB (idbKey) ทุก 90 วินาที/เมื่อ online/เมื่อ auth เปลี่ยน', 'ป้ายสถานะบนโพสต์คลิปของตัวเอง + ปุ่ม data-vretry', 'เสียง: yuko_feed_sound (ค่าเริ่มต้นเปิด) ถ้าเบราว์เซอร์บล็อกเสียงจะเล่นแบบปิดเสียงและขึ้นปุ่ม แตะเพื่อเปิดเสียง'] },\n")
# 1 upload function
i0 = s.index("    async function cldPublishVideo(postId, blob) {")
i1 = s.index("    // v2.119.0 วิดีโอเล่นอัตโนมัติตอนเลื่อน")
new_fn = r"""    const __vidUp = new Set();
    function vidSetStatus(postId, st, msg) {
      const p = (state.feedPosts || []).find(x => x.id === postId); if (!p || !p.media) return;
      if (p.media.up === st && (p.media.upMsg || '') === (msg || '')) return;
      p.media.up = st; p.media.upMsg = msg || ''; try { saveState(); } catch (e) {}
      try { renderFeedPosts(); renderMyTimelinePosts(); } catch (e) {}
    }
    function vidUpBadge(p) {
      try {
        if (!p || !p.media || p.media.type !== 'video' || p.media.vurl || p.authorId !== state.currentUserId || !p.media.idbKey) return '';
        const st = p.media.up || 'wait'; const base = 'class="mt-1.5 rounded-xl px-3 py-2 text-[11px] leading-relaxed flex items-center justify-between gap-2 ';
        if (st === 'uploading') return `<div ${base}bg-sky-500/15 border border-sky-400/40 text-sky-100">⬆️ กำลังอัปโหลดคลิปขึ้น Cloud... เพื่อนจะเห็นเมื่อเสร็จ</div>`;
        if (st === 'big') return `<div ${base}bg-amber-500/15 border border-amber-400/40 text-amber-100">⚠️ คลิปใหญ่เกิน 50 MB เพื่อนจึงยังไม่เห็น — ลบแล้วโพสต์คลิปที่สั้นลง</div>`;
        return `<div ${base}bg-amber-500/15 border border-amber-400/40 text-amber-100"><span>⚠️ คลิปนี้ยังไม่ขึ้น Cloud เพื่อนจึงยังไม่เห็น${p.media.upMsg ? ' (' + escapeHtml(String(p.media.upMsg).slice(0, 60)) + ')' : ''}</span><button type="button" data-vretry="${escapeHtml(p.id)}" class="shrink-0 px-2.5 py-1 rounded-lg bg-amber-400 text-slate-900 font-bold">ลองอัปโหลดใหม่</button></div>`;
      } catch (e) { return ''; }
    }
    function vidUploadOnce(blob, onp) {
      return new Promise((resolve, reject) => {
        const fd = new FormData(); fd.append('file', blob, 'v'); fd.append('upload_preset', CLD_PRESET);
        const x = new XMLHttpRequest(); x.open('POST', `https://api.cloudinary.com/v1_1/${CLD_CLOUD}/video/upload`); x.timeout = 10 * 60 * 1000;
        x.upload.onprogress = (e) => { if (e.lengthComputable) onp(Math.round(e.loaded / e.total * 100)); };
        x.onload = () => { try { const j = JSON.parse(x.responseText); if (x.status >= 200 && x.status < 300 && j.public_id) resolve(j.public_id); else { const er = new Error((j.error && j.error.message) || ('HTTP ' + x.status)); er.fatal = x.status >= 400 && x.status < 500; reject(er); } } catch (e) { reject(e); } };
        x.onerror = () => reject(new Error('เครือข่ายขัดข้อง')); x.ontimeout = () => reject(new Error('อัปโหลดนานเกินไป')); x.send(fd);
      });
    }
    async function cldPublishVideo(postId, blob) {
      if (__vidUp.has(postId)) return;
      const C = window.YukoCloud;
      if (!(C && C.ready && C.user)) { vidSetStatus(postId, 'wait', 'ยังไม่ได้เข้าสู่ระบบ Cloud'); return; }
      if (blob.size > CLD_MAX) { vidSetStatus(postId, 'big', ''); showToast('วิดีโอใหญ่กว่า 50 MB — เพื่อนจะไม่เห็น ลองตัดคลิปให้สั้นลงค่ะ', 'warn'); return; }
      __vidUp.add(postId); vidSetStatus(postId, 'uploading', '');
      try {
        let pid = null, lastErr = null;
        for (let a = 1; a <= 3 && !pid; a++) {
          try { cldPill('⬆️ กำลังอัปโหลดวิดีโอ 0%' + (a > 1 ? ' (ครั้งที่ ' + a + ')' : '')); pid = await vidUploadOnce(blob, (pc) => cldPill('⬆️ กำลังอัปโหลดวิดีโอ ' + pc + '%' + (a > 1 ? ' (ครั้งที่ ' + a + ')' : ''))); }
          catch (e) { lastErr = e; if (e && e.fatal) break; await new Promise(r => setTimeout(r, 2500 * a)); }
        }
        if (!pid) { const eL = lastErr || new Error('อัปโหลดไม่สำเร็จ'); throw eL; }
        const url = cldUrl(pid);
        cldPill('⚙️ กำลังบีบอัดวิดีโอ...');
        let ok = false;
        for (let i = 0; i < 30 && !ok; i++) { try { const r = await fetch(url, { headers: { Range: 'bytes=0-1' } }); if (r.status === 200 || r.status === 206) ok = true; } catch (e) {} if (!ok) await new Promise(r => setTimeout(r, 3000)); }
        const p = (state.feedPosts || []).find(x => x.id === postId);
        if (p && p.media) { p.media.vurl = url; p.media.src = url; p.media.up = 'ok'; p.media.upMsg = ''; saveState(); try { renderFeedPosts(); renderMyTimelinePosts(); } catch (e) {} }
        try { if (C.mirrorPosts) C.mirrorPosts(); } catch (e) {}
        cldPill(''); showToast(ok ? 'วิดีโอขึ้น Cloud แล้ว เพื่อนดูได้แล้วค่ะ ✅' : 'วิดีโอกำลังประมวลผล อีกสักครู่เพื่อนจะเห็นค่ะ', ok ? 'success' : 'info');
      } catch (e) { cldPill(''); vidSetStatus(postId, 'fail', (e && e.message) || ''); showToast('คลิปยังไม่ขึ้น Cloud (' + ((e && e.message) || '') + ') — ระบบจะลองใหม่ให้เอง หรือกด ลองอัปโหลดใหม่ ใต้โพสต์ค่ะ', 'warn'); }
      finally { __vidUp.delete(postId); }
    }
    // v2.164 กู้การอัปโหลดคลิปที่ค้าง (ไฟล์อยู่ใน IndexedDB)
    let __resuming = false;
    async function resumeVideoUploads(force) {
      if (__resuming) return; const C = window.YukoCloud; if (!(C && C.ready && C.user)) return;
      const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu || cu.cloudUid !== C.user.uid) return;
      __resuming = true;
      try {
        for (const p of (state.feedPosts || [])) {
          if (!p || p.authorId !== cu.id || !p.media || p.media.type !== 'video' || p.media.vurl || !p.media.idbKey || __vidUp.has(p.id)) continue;
          if (p.media.up === 'big' && !force) continue;
          const b = await vidGet(p.media.idbKey); if (!b) { if (force) showToast('ไม่พบไฟล์คลิปในเครื่องนี้แล้วค่ะ กรุณาโพสต์คลิปใหม่', 'warn'); continue; }
          await cldPublishVideo(p.id, b);
          if (!force) break;
        }
      } finally { __resuming = false; }
    }
    window.resumeVideoUploads = resumeVideoUploads;
    setTimeout(() => resumeVideoUploads(), 9000); setInterval(() => resumeVideoUploads(), 90000);
    window.addEventListener('online', () => setTimeout(() => resumeVideoUploads(), 1500));
    window.addEventListener('yukocloud:auth', () => setTimeout(() => resumeVideoUploads(), 2500));
    document.addEventListener('click', (e) => {
      const b = e.target && e.target.closest && e.target.closest('[data-vretry]'); if (!b) return; e.preventDefault(); e.stopPropagation();
      const id = b.dataset.vretry; const p = (state.feedPosts || []).find(x => x.id === id); if (!p || !p.media || !p.media.idbKey) return;
      vidGet(p.media.idbKey).then(bl => { if (!bl) { showToast('ไม่พบไฟล์คลิปในเครื่องนี้แล้วค่ะ กรุณาโพสต์คลิปใหม่', 'warn'); return; } p.media.up = 'wait'; cldPublishVideo(id, bl); });
    }, true);
"""
s = s[:i0] + new_fn + s[i1:]
# 2 badge in post card
rep("""        const reactionsHtml = FEED_REACTIONS.map(r => {""", """        try { if (p.media && p.media.type === 'video') mediaHtml += vidUpBadge(p); } catch (e) {}
        const reactionsHtml = FEED_REACTIONS.map(r => {""")
# 3 sound
rep("""      window.yukoAutoplayOn = () => { let v = '1'; try { v = localStorage.getItem('yuko_autoplay') || '1'; } catch (e) {} return v !== '0' && !reduced() && !saver(); };""", """      window.yukoAutoplayOn = () => { let v = '1'; try { v = localStorage.getItem('yuko_autoplay') || '1'; } catch (e) {} return v !== '0' && !reduced() && !saver(); };
      // v2.164 เปิดเสียงคลิปในฟีดอัตโนมัติ (ค่าเริ่มต้นเปิด) ผู้ใช้ปิดได้ด้วยปุ่มลอย
      const soundOn = () => { try { return localStorage.getItem('yuko_feed_sound') !== '0'; } catch (e) { return true; } };
      let blocked = false;
      const sbtn = (() => { const b = document.createElement('button'); b.id = 'feedSoundBtn'; b.type = 'button'; b.style.cssText = 'position:fixed;right:12px;bottom:calc(88px + env(safe-area-inset-bottom));z-index:60;padding:8px 12px;border-radius:999px;background:rgba(15,23,42,.88);border:1px solid rgba(255,255,255,.25);color:#fff;font-size:12px;font-weight:700;display:none;backdrop-filter:blur(6px)'; document.addEventListener('DOMContentLoaded', () => document.body.appendChild(b)); if (document.body) document.body.appendChild(b); return b; })();
      function setMuted(v, m) { v.__prog = true; v.muted = m; setTimeout(() => { v.__prog = false; }, 50); }
      function updBtn() {
        const playing = [...vids].some(v => !v.paused && document.contains(v)); if (!sbtn.isConnected && document.body) document.body.appendChild(sbtn);
        sbtn.style.display = playing ? 'block' : 'none';
        sbtn.textContent = (soundOn() && !blocked) ? '🔊 ปิดเสียง' : (soundOn() && blocked ? '🔇 แตะเพื่อเปิดเสียง' : '🔇 เปิดเสียง');
      }
      sbtn.addEventListener('click', () => {
        if (soundOn() && !blocked) { try { localStorage.setItem('yuko_feed_sound', '0'); } catch (e) {} vids.forEach(v => setMuted(v, true)); }
        else { try { localStorage.setItem('yuko_feed_sound', '1'); } catch (e) {} blocked = false; vids.forEach(v => { if (!v.paused) { setMuted(v, false); v.play().catch(() => {}); } }); }
        updBtn();
      });""")
rep("""            if (!v.dataset.unm) v.muted = true;
            v.setAttribute('playsinline', ''); v.playsInline = true;
            vids.forEach(o => { if (o !== v && !o.paused) o.pause(); });
            v.play().catch(() => {});""", """            setMuted(v, !soundOn());
            v.setAttribute('playsinline', ''); v.playsInline = true;
            vids.forEach(o => { if (o !== v && !o.paused) o.pause(); });
            v.play().then(updBtn).catch(() => { if (!v.muted) { blocked = true; setMuted(v, true); v.play().then(updBtn).catch(() => {}); } });""")
rep("""          v.addEventListener('volumechange', () => { if (!v.muted) v.dataset.unm = '1'; });
          v.addEventListener('play', () => { if (!v.muted) v.dataset.userplay = '1'; });""", """          v.addEventListener('volumechange', () => { if (v.__prog) return; try { localStorage.setItem('yuko_feed_sound', v.muted ? '0' : '1'); } catch (e) {} if (!v.muted) blocked = false; updBtn(); });
          v.addEventListener('play', () => { if (!v.muted) v.dataset.userplay = '1'; updBtn(); });
          v.addEventListener('pause', () => setTimeout(updBtn, 60));""")

# 4 กันคลิปเด้งเมื่อฟีดถูกวาดใหม่: จำตำแหน่ง/เสียงแล้วเล่นต่อที่เดิม ไม่ให้คลิปอื่นแทรก
rep("""            setMuted(v, !soundOn());
            v.setAttribute('playsinline', ''); v.playsInline = true;""", """            if (Date.now() < resumeUntil && resumeEl && resumeEl !== v) return; // กำลังเล่นต่อคลิปเดิมหลังฟีดวาดใหม่ ห้ามคลิปอื่นแทรก
            setMuted(v, !soundOn());
            v.setAttribute('playsinline', ''); v.playsInline = true;""")
rep("""      let blocked = false;
      const sbtn""", """      let blocked = false, lastPlay = null, resumeUntil = 0, resumeEl = null;
      document.addEventListener('timeupdate', (e) => { const v = e.target; if (v && v.tagName === 'VIDEO' && v.dataset && v.dataset.ap && !v.paused) lastPlay = { src: v.currentSrc || v.src, t: v.currentTime, at: Date.now(), el: v }; }, true);
      const sbtn""")
rep("""          if (v.dataset.ap) return; v.dataset.ap = '1'; vids.add(v); v.loop = true;""", """          if (v.dataset.ap) return; v.dataset.ap = '1'; vids.add(v); v.loop = true;
          if (lastPlay && Date.now() - lastPlay.at < 3000 && !document.contains(lastPlay.el) && (v.currentSrc || v.src) === lastPlay.src) {
            const t0 = lastPlay.t; resumeEl = v; resumeUntil = Date.now() + 2500;
            const go = () => { try { v.currentTime = t0; } catch (er) {} };
            if (v.readyState >= 1) go(); else v.addEventListener('loadedmetadata', go, { once: true });
          }""")
open(path, 'w', encoding='utf-8').write(s)
