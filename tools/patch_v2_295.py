import re
p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("""      if (__stResuming) return; const C = window.YukoCloud; if (!(C && C.ready && C.user)) return;
      const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu || cu.cloudUid !== C.user.uid) return;""",
"""      if (__stResuming) { if (force && Date.now() - (window.__rwUpBeat || 0) > 15000) __stResuming = false; else { if (force) showToast('Story กำลังอัปโหลดอยู่ รอสักครู่นะ ⏳', 'info'); return; } }
      const C = window.YukoCloud; if (!(C && C.ready && C.user)) { if (force) showToast('ยังไม่ได้เชื่อมต่อ Cloud — เช็กเน็ตหรือล็อกอินใหม่ แล้วแตะอีกครั้ง', 'error'); return; }
      const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu || cu.cloudUid !== C.user.uid) { if (force) showToast('บัญชีนี้ยังไม่ผูกกับ Cloud — ล็อกอินใหม่แล้วลองอีกครั้ง', 'error'); return; }""")
rep("""          const b = await yIdbGet(st.media.idb).catch(() => null); if (!b) continue;
          if (b.size > CLD_MAX) { st.media.upFails = 99; continue; }""",
"""          let b = await yIdbGet(st.media.idb).catch(() => null);
          if (!b && st.media.src && /^(blob:|data:)/.test(st.media.src)) { try { b = await (await fetch(st.media.src)).blob(); } catch (e) { b = null; } }
          if (!b) { st.media.upErr = 'ไฟล์วิดีโอหายจากเครื่อง'; try { saveState(); } catch (e) {} if (force) showToast('ไฟล์วิดีโอของ Story นี้หายจากเครื่องแล้ว — ลบแล้วลงใหม่อีกครั้งนะ 🙏', 'error'); continue; }
          if (b.size > CLD_MAX) { st.media.upFails = 99; st.media.upErr = 'ไฟล์ใหญ่เกินไป'; try { saveState(); } catch (e) {} if (force) showToast('วิดีโอใหญ่เกินกำหนด — ลบแล้วลงใหม่แบบคลิปสั้นลง', 'error'); continue; }""")
rep("""if (sx && sx.media) sx.media.upFails = 0; window.resumeStoryUploads && window.resumeStoryUploads(true);""",
"""if (sx && sx.media) { sx.media.upFails = 0; sx.media.upErr = ''; } try { window.__rwUpBeat = 0; } catch (e) {} window.resumeStoryUploads && window.resumeStoryUploads(true);""")
rep("const APP_VERSION = '2.294.0';","const APP_VERSION = '2.295.0';")
open(p,'w',encoding='utf8').write(s)
