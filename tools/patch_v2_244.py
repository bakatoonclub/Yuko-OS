p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
# worker
w=open('tools/worker/delete-video.js',encoding='utf-8').read()
wa="    if (op === 'usage') {"
assert w.count(wa)==1
w=w.replace(wa,"""    if (op === 'sign') { /* v2.244 ลงลายเซ็นอัปโหลด Cloudinary (ไม่พึ่ง unsigned preset) */
      if (!env.CLD_KEY || !env.CLD_SECRET) return J({ error: 'nokey' }, 501);
      if (!rl(uid)) return J({ error: 'rate' }, 429);
      const kind = String(body.kind || 'video'); const rt = body.rt === 'image' ? 'image' : 'video';
      if (!['video', 'story', 'chat', 'cmt', 'market', 'audio', 'cos'].includes(kind)) return J({ error: 'kind' }, 400);
      const params = { folder: 'yuko/' + kind + '/' + uid, timestamp: String(Math.floor(Date.now() / 1000)) };
      if (rt === 'video' && kind !== 'audio') { params.eager = 'vc_h264,ac_aac,q_auto:good,w_720,c_limit,f_mp4'; params.eager_async = 'true'; }
      const sigStr = Object.keys(params).sort().map(k => k + '=' + params[k]).join('&') + env.CLD_SECRET;
      return J({ ok: true, fields: { ...params, api_key: env.CLD_KEY, signature: await sha1(sigStr) } });
    }

"""+wa)
open('tools/worker/delete-video.js','w',encoding='utf-8').write(w)
# client helpers
helper = r"""    /* v2.244 อัปโหลดแบบลงลายเซ็นผ่าน Worker (ไม่พึ่ง unsigned preset) + รอ Cloud แปลงไฟล์เสร็จก่อนโชว์ */
    const __cldSig = {};
    async function cldSign(kind, rt) {
      const k = kind + ':' + rt; const c = __cldSig[k]; if (c && Date.now() - c.at < 40 * 60000) return c.f;
      if (window.__cldSignOff && Date.now() < window.__cldSignOff) return null;
      try { const r = await cldWorker({ op: 'sign', kind: kind, rt: rt }); if (r.ok && r.j && r.j.fields) { __cldSig[k] = { at: Date.now(), f: r.j.fields }; return r.j.fields; } window.__cldSignOff = Date.now() + 120000; } catch (e) { window.__cldSignOff = Date.now() + 120000; }
      return null;
    }
    function cldKindOfFolder(folder) { const m = String(folder || '').split('/'); return m[0] === 'yuko' && m[1] ? m[1] : ''; }
    async function cldAuthFields(fd, folder, rt) {
      const kind = cldKindOfFolder(folder) || 'video'; const f = await cldSign(kind, rt);
      if (f) { Object.keys(f).forEach(function (n) { fd.append(n, f[n]); }); return true; }
      fd.append('upload_preset', CLD_PRESET); if (folder) fd.append('folder', folder); return false;
    }
    async function cldReady(url, tries, gap) {
      for (let i = 0; i < tries; i++) { try { const r = await fetch(url, { headers: { Range: 'bytes=0-1' } }); if (r.status === 200 || r.status === 206) return true; } catch (e) {} if (i < tries - 1) await new Promise(function (r) { setTimeout(r, gap); }); }
      return false;
    }
    function rwProcQ() { try { return JSON.parse(localStorage.getItem('rw_proc_v1') || '[]'); } catch (e) { return []; } }
    function rwProcAdd(k, id, url) { const q = rwProcQ().filter(function (x) { return !(x.k === k && x.id === id); }); q.push({ k: k, id: id, url: url, ts: Date.now() }); try { localStorage.setItem('rw_proc_v1', JSON.stringify(q.slice(-30))); } catch (e) {} }
    let __procBusy = false;
    async function rwProcRun() {
      if (__procBusy) return; const q = rwProcQ(); if (!q.length) return; __procBusy = true;
      try {
        const keep = [];
        for (const it of q) {
          if (Date.now() - it.ts > 3 * 3600000) continue;
          const tgt = it.k === 's' ? (state.stories || []).find(function (x) { return x.id === it.id; }) : (state.feedPosts || []).find(function (x) { return x.id === it.id; });
          if (!tgt || !tgt.media || tgt.media.vurl) continue;
          if (await cldReady(it.url, 1, 0)) { tgt.media.vurl = it.url; if (it.k === 'p') { tgt.media.src = it.url; tgt.media.up = 'ok'; tgt.media.upMsg = ''; } tgt.media.upErr = ''; saveState(); try { const C = window.YukoCloud; if (it.k === 's') C.mirrorStories(); else C.mirrorPosts(); } catch (e) {} try { renderFeedPosts(); renderProfileFacebookExtras(); } catch (e) {} showToast('คลิปประมวลผลเสร็จแล้ว เพื่อนดูได้แล้วค่ะ ✅', 'success'); }
          else keep.push(it);
        }
        try { localStorage.setItem('rw_proc_v1', JSON.stringify(keep)); } catch (e) {}
      } finally { __procBusy = false; }
    }
    window.rwProcRun = rwProcRun; setInterval(function () { try { rwProcRun(); } catch (e) {} }, 20000); setTimeout(function () { try { rwProcRun(); } catch (e) {} }, 9000);
"""
rep("    function cldUrl(publicId) {", helper+"    function cldUrl(publicId) {")
# cldUploadRaw -> signed
rep("""      return new Promise((resolve, reject) => {
        const fd = new FormData(); fd.append('file', blob, 'f'); fd.append('upload_preset', CLD_PRESET);
        if (folder) fd.append('folder', folder); if (tags) fd.append('tags', tags);
        const x = new XMLHttpRequest();""","""      return new Promise(async (resolve, reject) => {
        const fd = new FormData(); fd.append('file', blob, 'f');
        const __sg = await cldAuthFields(fd, folder, rtype === 'image' ? 'image' : 'video'); if (!__sg && tags) fd.append('tags', tags);
        const x = new XMLHttpRequest();""")
# single
rep("""      return new Promise((resolve, reject) => {
        const fd = new FormData(); fd.append('file', blob, 'v'); fd.append('upload_preset', CLD_PRESET);
        try { const __u = window.YukoCloud && YukoCloud.user && YukoCloud.user.uid; if (__u) fd.append('folder', 'yuko/video/' + __u); } catch (e) {}
""","""      return new Promise(async (resolve, reject) => {
        const fd = new FormData(); fd.append('file', blob, 'v'); let __fo = ''; try { const __u = window.YukoCloud && YukoCloud.user && YukoCloud.user.uid; if (__u) __fo = 'yuko/video/' + __u; } catch (e) {}
        await cldAuthFields(fd, __fo, 'video');
""")
# chunked: build fields once
rep("""      while (pos < total) {
        const end = Math.min(pos + CH, total), part = blob.slice(pos, end); let ok = false, err = null;""","""      const __sgf = await cldSign('video', 'video');
      while (pos < total) {
        const end = Math.min(pos + CH, total), part = blob.slice(pos, end); let ok = false, err = null;""")
rep("""const fd = new FormData(); fd.append('file', part, 'v'); fd.append('upload_preset', CLD_PRESET); if (folder) fd.append('folder', folder);""","""const fd = new FormData(); fd.append('file', part, 'v'); if (__sgf) { Object.keys(__sgf).forEach(function (n) { fd.append(n, __sgf[n]); }); } else { fd.append('upload_preset', CLD_PRESET); if (folder) fd.append('folder', folder); }""")
# post publish: wait ready, else pending
rep("""        let ok = false;
        for (let i = 0; i < 30 && !ok; i++) { try { const r = await fetch(url, { headers: { Range: 'bytes=0-1' } }); if (r.status === 200 || r.status === 206) ok = true; } catch (e) {} if (!ok) await new Promise(r => setTimeout(r, 3000)); }
        const p = (state.feedPosts || []).find(x => x.id === postId);
        if (p && p.media) { p.media.vurl = url; p.media.src = url; p.media.up = 'ok'; p.media.upMsg = ''; saveState(); try { renderFeedPosts(); renderMyTimelinePosts(); } catch (e) {} }
        try { if (C.mirrorPosts) C.mirrorPosts(); } catch (e) {}
        cldPill(''); if (ok) rwUpDone(); else showToast('วิดีโอกำลังประมวลผล อีกสักครู่เพื่อนจะเห็นค่ะ', 'info');""","""        const ok = await cldReady(url, 40, 3000);
        const p = (state.feedPosts || []).find(x => x.id === postId);
        if (ok) { if (p && p.media) { p.media.vurl = url; p.media.src = url; p.media.up = 'ok'; p.media.upMsg = ''; saveState(); try { renderFeedPosts(); renderMyTimelinePosts(); } catch (e) {} } try { if (C.mirrorPosts) C.mirrorPosts(); } catch (e) {} }
        else { rwProcAdd('p', postId, url); if (p && p.media) { p.media.upMsg = 'Cloud กำลังแปลงไฟล์ — เพื่อนจะเห็นเมื่อเสร็จ'; saveState(); } }
        cldPill(''); if (ok) rwUpDone(); else showToast('Cloud กำลังแปลงไฟล์วิดีโอ เพื่อนจะเห็นเมื่อเสร็จค่ะ (ไม่ต้องทำอะไร)', 'info');""")
# story resume
rep("""            st.media.vurl = cldUrl(pid); st.media.upFails = 0; st.media.upErr = ''; saveState(); cldPill(''); try { renderProfileFacebookExtras(); } catch (x) {}
            try { C.mirrorStories(); } catch (e) {}
            showToast('Story วิดีโอขึ้น Cloud แล้ว เพื่อนดูได้แล้วค่ะ ✅', 'success');""","""            const __u = cldUrl(pid); st.media.upFails = 0; st.media.upErr = ''; cldPill('⚙️ Cloud กำลังแปลงไฟล์…');
            if (await cldReady(__u, 30, 3000)) { st.media.vurl = __u; saveState(); cldPill(''); try { renderProfileFacebookExtras(); } catch (x) {} try { C.mirrorStories(); } catch (e) {} showToast('Story วิดีโอขึ้น Cloud แล้ว เพื่อนดูได้แล้วค่ะ ✅', 'success'); }
            else { rwProcAdd('s', st.id, __u); st.media.upErr = 'Cloud กำลังแปลงไฟล์ — เพื่อนจะเห็นเมื่อเสร็จ'; saveState(); cldPill(''); showToast('Cloud กำลังแปลงไฟล์ เพื่อนจะเห็นเมื่อเสร็จค่ะ', 'info'); }""")
# story first upload
rep("""cldUploadRaw(_f, 'video', 'yuko/story/' + _C.user.uid, 'story,u_' + _C.user.uid, (p) => cldPill('⬆️ Story วิดีโอขึ้น Cloud ' + p + '%')).then(pid => { cldPill(''); if (_st && _st.media) { _st.media.vurl = cldUrl(pid); saveState(); try { _C.mirrorStories(); } catch (e) {} } })""","""cldUploadRaw(_f, 'video', 'yuko/story/' + _C.user.uid, 'story,u_' + _C.user.uid, (p) => cldPill('⬆️ Story วิดีโอขึ้น Cloud ' + p + '%')).then(async pid => { cldPill('⚙️ Cloud กำลังแปลงไฟล์…'); const __u = cldUrl(pid); if (await cldReady(__u, 30, 3000)) { cldPill(''); if (_st && _st.media) { _st.media.vurl = __u; saveState(); try { _C.mirrorStories(); } catch (e) {} } } else { cldPill(''); if (_st) { rwProcAdd('s', _st.id, __u); if (_st.media) { _st.media.upErr = 'Cloud กำลังแปลงไฟล์ — เพื่อนจะเห็นเมื่อเสร็จ'; saveState(); } } } })""")
rep("const APP_VERSION = '2.243.0';","const APP_VERSION = '2.244.0';")
rep("      { v: '2.243.0',","      { v: '2.244.0', date: '2026-12-20', how: ['อัปโหลดคลิป/รูปขึ้น Cloud แบบลงลายเซ็นผ่านระบบหลังบ้าน ไม่พึ่งค่า preset ที่อาจตั้งผิด (ถ้าลายเซ็นใช้ไม่ได้จะถอยไปแบบเดิมอัตโนมัติ)', 'ถ้า Cloud ยังแปลง/บีบอัดไฟล์ไม่เสร็จ จะยังไม่โชว์คลิปให้เพื่อน รอเสร็จแล้วค่อยขึ้นเอง (ตรวจให้ทุก 20 วินาที ไม่ต้องเปิดค้าง)', 'ลดอาการ Story/โพสต์ขึ้นว่าวิดีโอยังอัปโหลดไม่เสร็จ'], pub: ['คลิปขึ้น Cloud เสถียรขึ้น และโชว์เมื่อพร้อมใช้งานเท่านั้น'], items: ['คลิปขึ้น Cloud เสถียรขึ้น และจะโชว์ให้เพื่อนเมื่อ Cloud แปลงไฟล์เสร็จแล้วเท่านั้น'] },\n      { v: '2.243.0',")
open(p,'w',encoding='utf-8').write(s)
