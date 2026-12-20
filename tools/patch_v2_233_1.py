p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
mod = """    // ===== v2.233.1 กู้อัปโหลดวิดีโอ Story ที่ค้าง (ไฟล์อยู่ใน IndexedDB) — เดิมอัปครั้งเดียวแล้วเงียบ ถ้าหลุด/ปิดแอปกลางทาง เพื่อนจะดูไม่ได้ตลอด =====
    let __stResuming = false;
    async function resumeStoryUploads(force) {
      if (__stResuming) return; const C = window.YukoCloud; if (!(C && C.ready && C.user)) return;
      const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu || cu.cloudUid !== C.user.uid) return;
      __stResuming = true;
      try {
        for (const st of (state.stories || [])) {
          if (!st || st.cloud || st.authorId !== cu.id || !st.media || st.media.type !== 'video' || st.media.vurl || !st.media.idb || (st.expiresAt || 0) < Date.now()) continue;
          const fails = Number(st.media.upFails || 0); if (fails >= 6 && !force) continue;
          const b = await yIdbGet(st.media.idb).catch(() => null); if (!b) continue;
          if (b.size > CLD_MAX) { st.media.upFails = 99; continue; }
          try {
            cldPill('⬆️ Story วิดีโอขึ้น Cloud 0%');
            const pid = await vidUploadOnce(b, (pc) => cldPill('⬆️ Story วิดีโอขึ้น Cloud ' + pc + '%'));
            st.media.vurl = cldUrl(pid); st.media.upFails = 0; saveState(); cldPill('');
            try { C.mirrorStories(); } catch (e) {}
            showToast('Story วิดีโอขึ้น Cloud แล้ว เพื่อนดูได้แล้วค่ะ ✅', 'success');
          } catch (e) { cldPill(''); st.media.upFails = fails + 1; try { saveState(); } catch (x) {} if (force) showToast('Story วิดีโอยังไม่ขึ้น Cloud (' + ((e && e.message) || '') + ')', 'warn'); }
          if (!force) break;
        }
      } finally { __stResuming = false; }
    }
    window.resumeStoryUploads = resumeStoryUploads;
    setTimeout(() => resumeStoryUploads(), 7000); setInterval(() => resumeStoryUploads(), 75000);
    window.addEventListener('online', () => setTimeout(() => resumeStoryUploads(true), 1500));
    window.addEventListener('yukocloud:auth', () => setTimeout(() => resumeStoryUploads(), 2500));
"""
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", mod+"    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
# one-shot upload: report failure instead of swallowing, and let resume take over
rep(".catch(() => { cldPill(''); }); } } catch (e) {}\n",".catch(() => { cldPill(''); setTimeout(() => { try { resumeStoryUploads(true); } catch (e) {} }, 2000); }); } } catch (e) {}\n")
# viewer text
old="วิดีโอนี้เก็บอยู่ในเครื่องของผู้โพสต์ ยังเปิดดูในเครื่องนี้ไม่ได้"
assert s.count(old)==2
s=s.replace(old,"🎬 วิดีโอนี้ผู้โพสต์ยังอัปโหลดขึ้น Cloud ไม่เสร็จ<br><span style=&quot;opacity:.7;font-size:12px&quot;>ให้ผู้โพสต์เปิดแอปค้างไว้สักครู่ แล้วลองเปิดดูใหม่อีกที</span>")
rep("const APP_VERSION = '2.233.0';","const APP_VERSION = '2.233.1';")
rep("      { v: '2.233.0',","      { v: '2.233.1', date: '2026-12-20', how: ['แก้ Story วิดีโอที่เพื่อนดูไม่ได้ (ขึ้น วิดีโอนี้เก็บอยู่ในเครื่องของผู้โพสต์): สาเหตุคืออัปโหลดขึ้น Cloud ครั้งเดียวแล้วเงียบ ถ้าสัญญาณหลุด/ปิดแอปกลางทางก็ไม่ลองใหม่ ตอนนี้มีระบบอัปโหลดต่อให้เองทุก 75 วินาที (แบ่งชิ้น+ลองซ้ำ) และข้อความฝั่งผู้ดูบอกสถานะชัดขึ้น'], pub: ['แก้ Story วิดีโอที่เพื่อนบางคนดูไม่ได้'], items: ['resumeStoryUploads'] },\n      { v: '2.233.0',")
open(p,'w',encoding='utf-8').write(s)
