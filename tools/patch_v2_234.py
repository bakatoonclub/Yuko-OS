p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
# 1) chunked upload: resumable from last confirmed chunk
rep("async function vidUploadChunked(blob, onp) {\n      const CH = 6 * 1024 * 1024, total = blob.size, id = 'rw' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); let pos = 0, last = null;",
"async function vidUploadChunked(blob, onp, key) {\n      const CH = 6 * 1024 * 1024, total = blob.size; let id = 'rw' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); let pos = 0, last = null;\n      const sk = key ? 'rw_upst_' + key : ''; let resumed = false;\n      if (sk) { try { const o = JSON.parse(localStorage.getItem(sk) || 'null'); if (o && o.total === total && o.id && o.pos > 0 && o.pos < total && Date.now() - o.ts < 20 * 3600000) { id = o.id; pos = o.pos; resumed = true; } } catch (e) {} }")
rep("        if (!ok) { if (err) err.firstChunk = (pos === 0); throw err || new Error('อัปโหลดไม่สำเร็จ'); }\n        pos = end;\n      }",
"        if (!ok) { if (sk && resumed) { try { localStorage.removeItem(sk); } catch (e) {} } if (err) err.firstChunk = (pos === 0); throw err || new Error('อัปโหลดไม่สำเร็จ'); }\n        pos = end; window.__rwUpBeat = Date.now();\n        if (sk) { try { localStorage.setItem(sk, JSON.stringify({ id, pos, total, ts: Date.now() })); } catch (e) {} }\n      }\n      if (sk) { try { localStorage.removeItem(sk); } catch (e) {} }")
# 2) vidUploadOnce accepts key + heartbeat
rep("    async function vidUploadOnce(blob, onp) {\n      try { window.__rwLastUp","    async function vidUploadOnce(blob, onp, key) {\n      const __o = onp; onp = (pc) => { window.__rwUpBeat = Date.now(); __o(pc); };\n      try { window.__rwLastUp")
rep("      try { return await vidUploadChunked(blob, onp); }","      try { return await vidUploadChunked(blob, onp, key); }")
rep("pid = await vidUploadOnce(blob, (pc) => cldPill('⬆️ กำลังอัปโหลดวิดีโอ ' + pc + '%' + (a > 1 ? ' (ครั้งที่ ' + a + ')' : '')));","pid = await vidUploadOnce(blob, (pc) => cldPill('⬆️ กำลังอัปโหลดวิดีโอ ' + pc + '%' + (a > 1 ? ' (ครั้งที่ ' + a + ')' : '')), 'post_' + postId);")
rep("const pid = await vidUploadOnce(b, (pc) => cldPill('⬆️ Story วิดีโอขึ้น Cloud ' + pc + '%'));","const pid = await vidUploadOnce(b, (pc) => cldPill('⬆️ Story วิดีโอขึ้น Cloud ' + pc + '%'), 'story_' + st.id);")
# 3) supervisor module
mod = """    // ===== v2.234 ตัวคุมการอัปโหลดคลิป: กลับเข้าแอป/เปิดจอ/ต่อเน็ต → อัปโหลดต่อจากชิ้นที่ค้าง + กันจอดับ + กันค้างเงียบ =====
    (function () {
      let wl = null, lastKick = 0, notified = 0;
      function pendingCount() {
        const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu) return 0; let n = 0;
        (state.feedPosts || []).forEach(p => { if (p && p.authorId === cu.id && p.media && p.media.type === 'video' && !p.media.vurl && p.media.idbKey && p.media.up !== 'big') n++; });
        (state.stories || []).forEach(st => { if (st && !st.cloud && st.authorId === cu.id && st.media && st.media.type === 'video' && !st.media.vurl && st.media.idb && (st.expiresAt || 0) > Date.now() && Number(st.media.upFails || 0) < 6) n++; });
        return n;
      }
      window.rwPendingUploads = pendingCount;
      function busy() { return Date.now() - (window.__rwUpBeat || 0) < 20000; }
      async function lock() { try { if (!wl && navigator.wakeLock && document.visibilityState === 'visible') { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); } } catch (e) { wl = null; } }
      function unlock() { try { if (wl) { wl.release(); } } catch (e) {} wl = null; }
      async function kick(reason) {
        const now = Date.now(); if (now - lastKick < 4000) return; lastKick = now;
        try {
          const C = window.YukoCloud; if (!(C && C.ready && C.user)) return;
          const n = pendingCount(); if (!n) return;
          /* กันค้างเงียบ: ถ้าระบบถูกแช่แข็งตอนจอดับ แล้วไม่มีความคืบหน้านาน → ปลดล็อกให้เริ่มใหม่ (ต่อจากชิ้นที่ค้าง) */
          if (!busy()) { try { __vidUp.clear(); } catch (e) {} try { __resuming = false; } catch (e) {} try { __stResuming = false; } catch (e) {} }
          if (reason !== 'timer' && now - notified > 60000) { notified = now; showToast('มีคลิป ' + n + ' รายการที่ยังไม่ขึ้น Cloud กำลังอัปโหลดต่อให้ค่ะ ⬆️ (เปิดหน้าจอค้างไว้)', 'info'); }
          for (let i = 0; i < n + 1 && pendingCount() > 0; i++) {
            await lock();
            await resumeVideoUploads(); await resumeStoryUploads();
            if (!busy() && i > 0) break;
          }
        } catch (e) {} finally { if (!busy()) unlock(); }
      }
      window.rwKickUploads = kick;
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') setTimeout(() => kick('visible'), 600); else if (!busy()) unlock(); });
      window.addEventListener('pageshow', () => setTimeout(() => kick('pageshow'), 800));
      window.addEventListener('focus', () => setTimeout(() => kick('focus'), 800));
      window.addEventListener('online', () => setTimeout(() => kick('online'), 1200));
      window.addEventListener('yukocloud:auth', () => setTimeout(() => kick('auth'), 3000));
      setInterval(() => kick('timer'), 30000);
      window.addEventListener('beforeunload', (e) => { if (busy()) { e.preventDefault(); e.returnValue = ''; } });
    })();
"""
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", mod+"    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
rep("const APP_VERSION = '2.233.1';","const APP_VERSION = '2.234.0';")
rep("      { v: '2.233.1',","      { v: '2.234.0', date: '2026-12-20', how: ['ระบบอัปโหลดคลิป (โพสต์+Story) ทนต่อการปิดจอ/ปัดแอปทิ้ง: จำตำแหน่งชิ้นที่อัปโหลดสำเร็จล่าสุด พอกลับเข้าแอปจะอัปโหลดต่อจากจุดเดิม (ไม่เริ่มใหม่)', 'ตรวจจับการกลับเข้าแอป (เปิดจอ/สลับแอปกลับมา/ต่ออินเทอร์เน็ต/ล็อกอินเสร็จ) แล้วเริ่มอัปโหลดคลิปที่ค้างอัตโนมัติ พร้อมแจ้งจำนวนที่ค้าง', 'ขอให้จอไม่ดับระหว่างอัปโหลด (Wake Lock) และเตือนก่อนปิดหน้าเว็บถ้ากำลังอัปโหลดอยู่', 'กันอัปโหลดค้างเงียบหลังเครื่องหลับ: ถ้าไม่มีความคืบหน้านานจะปลดล็อกแล้วเริ่มต่อให้เอง'], pub: ['อัปโหลดคลิปต่อเองเมื่อกลับเข้าแอป'], items: ['rwKickUploads', 'vidUploadChunked resume'] },\n      { v: '2.233.1',")
open(p,'w',encoding='utf-8').write(s)
