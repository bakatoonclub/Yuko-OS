import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.179.0';","const APP_VERSION = '2.180.0';")
# --- worker client + queue
old_start="    async function cldDeleteVideo(p) {"
i=s.index(old_start); j=s.index("    function cldUrl(publicId)")
new='''    // v2.180 ลบไฟล์บน Cloud: ลบโพสต์ได้เสมอ (ไม่ถูกบล็อก) ไฟล์ที่ลบไม่สำเร็จเข้าคิว ลองใหม่เบื้องหลังจนสำเร็จ
    async function cldWorker(body) {
      const C = window.YukoCloud; if (!(CLD_WORKER && C && C.ready && C.user)) return { ok: false, status: 0, j: { error: 'ยังไม่ได้เชื่อม Cloud' } };
      try {
        const tok = await C.user.getIdToken();
        const r = await fetch(CLD_WORKER, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify(body) });
        let j = {}; try { j = await r.json(); } catch (e) {}
        return { ok: r.ok, status: r.status, j };
      } catch (e) { return { ok: false, status: 0, j: { error: 'เครือข่าย' } }; }
    }
    const CLD_PID_RX = /(yuko\\/(?:chat|market|story|audio|cos|video)\\/[A-Za-z0-9]+\\/[A-Za-z0-9_-]+)/;
    function cldPidOf(url) { const m = CLD_PID_RX.exec(String(url || '')); return m ? m[1] : ''; }
    function cldTargetsOfPost(p) {
      const out = [];
      try {
        const C = window.YukoCloud; const u = C && C.user ? C.user.uid : '';
        if (p && p.media && p.media.vurl) { const pid = cldPidOf(p.media.vurl); out.push(pid ? { pid, rt: 'video' } : { docId: p.cloud ? p.id : (u + '_' + p.id) }); }
        if (p && p.audio && p.audio.pid) out.push({ pid: p.audio.pid, rt: 'video' });
      } catch (e) {}
      return out;
    }
    function cldQ() { try { return JSON.parse(localStorage.getItem('yuko_cld_delq_v1') || '[]'); } catch (e) { return []; } }
    function cldQSave(a) { try { localStorage.setItem('yuko_cld_delq_v1', JSON.stringify(a.slice(-100))); } catch (e) {} }
    async function cldDeleteOne(t) {
      const body = t.pid ? { op: 'pid', pid: t.pid, rt: t.rt || 'video' } : { docId: t.docId };
      const r = await cldWorker(body);
      if (r.ok) return true;
      window.__cldDelErr = `${r.status || ''} ${(r.j && (r.j.error || '')) || ''} ${(r.j && r.j.detail) || ''}`.trim();
      return false;
    }
    // ใช้ตอนลบโพสต์/ผลงาน: ลองลบทันที ถ้าไม่สำเร็จเข้าคิว — คืน true เสมอเพื่อให้ลบรายการในแอปได้
    async function cldDeleteTargets(targets) {
      let failed = 0;
      for (const t of targets) { if (!(await cldDeleteOne(t))) { const q = cldQ(); q.push(Object.assign({ tries: 1, at: Date.now() }, t)); cldQSave(q); failed++; } }
      return failed;
    }
    async function cldDeleteVideo(p) { const f = await cldDeleteTargets(cldTargetsOfPost(p)); return f === 0; }
    let __cldQBusy = false;
    async function cldQueueRun() {
      if (__cldQBusy) return; const q = cldQ(); if (!q.length) return; __cldQBusy = true;
      try {
        const keep = [];
        for (const t of q) { if (await cldDeleteOne(t)) continue; t.tries = (t.tries || 1) + 1; if (t.tries <= 12) keep.push(t); }
        cldQSave(keep);
      } finally { __cldQBusy = false; }
    }
    window.cldDeleteTargets = cldDeleteTargets; window.cldPidOf = cldPidOf;
    setInterval(() => { if (document.visibilityState === 'visible') cldQueueRun(); }, 120000);
    setTimeout(cldQueueRun, 15000); window.addEventListener('online', () => setTimeout(cldQueueRun, 2000));
'''
s=s[:i]+new+s[j:]
# --- delete post flow: never blocked
rep("if (__dp && __dp.media && __dp.media.vurl && !(await cldDeleteVideo(__dp))) { showToast('ลบไฟล์วิดีโอที่ Cloud ไม่สำเร็จ ลองใหม่อีกครั้งค่ะ', 'warn'); return; }","if (__dp && ((__dp.media && __dp.media.vurl) || (__dp.audio && __dp.audio.pid))) { const __f = await cldDeleteVideo(__dp); if (!__f) showToast('ลบโพสต์แล้ว — ไฟล์บน Cloud ระบบจะลบให้เบื้องหลังจนเสร็จ' + (window.__cldDelErr ? ' (' + window.__cldDelErr + ')' : ''), 'info'); }")
# --- upload folder for videos
rep("function vidUploadOnce(blob, onp) {\n      return new Promise((resolve, reject) => {\n        const fd = new FormData(); fd.append('file', blob, 'v'); fd.append('upload_preset', CLD_PRESET);","function vidUploadOnce(blob, onp) {\n      return new Promise((resolve, reject) => {\n        const fd = new FormData(); fd.append('file', blob, 'v'); fd.append('upload_preset', CLD_PRESET);\n        try { const __u = window.YukoCloud && YukoCloud.user && YukoCloud.user.uid; if (__u) fd.append('folder', 'yuko/video/' + __u); } catch (e) {}")
# --- cosworks delete
rep("try { await C().db.collection('cosworks').doc(id).delete(); if (w.authorUid","try { await C().db.collection('cosworks').doc(id).delete(); try { const __t = (w.urls || []).map((u0, i0) => { const pid0 = cldPidOf(u0); return pid0 ? { pid: pid0, rt: (w.kinds && w.kinds[i0] === 'video') ? 'video' : 'image' } : null; }).filter(Boolean); if (w.poster) { const pp = cldPidOf(w.poster); if (pp) __t.push({ pid: pp, rt: 'video' }); } if (__t.length) cldDeleteTargets(__t); } catch (e9) {} if (w.authorUid")
a="    const APP_CHANGELOG = [\n"
s=s.replace(a,a+"      { v: '2.180.0', date: '2026-12-20', pub: ['ลบโพสต์/คลิปของตัวเองได้เสมอ ไม่ติดข้อความ ลบวิดีโอบน Cloud ไม่สำเร็จ อีกต่อไป', 'ไฟล์บน Cloud ที่ลบไม่ทัน ระบบลบให้เบื้องหลังจนเสร็จ (รวมเพลงและผลงานคอสเพลย์) คลิปใหม่เก็บเป็นโฟลเดอร์ของเจ้าของเพื่อลบได้แม้โพสต์หายไปแล้ว'], items: ['cldWorker/cldDeleteTargets/คิว yuko_cld_delq_v1','Worker op pid (ต้อง deploy ใหม่)','อัปโหลดคลิปเข้า yuko/video/<uid>'] },\n")
open(p,'w',encoding='utf-8').write(s)
