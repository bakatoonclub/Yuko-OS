from pathlib import Path

app = Path('index.html')
text = app.read_text()


def replace(old, new):
    global text
    assert text.count(old) == 1, old
    text = text.replace(old, new)


replace("const APP_VERSION = '2.419.0';", "const APP_VERSION = '2.420.0';")
replace('const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      { v: '2.420.0', date: '2026-12-22', pub: ['วิดีโอฟีดและ Story ทำงานต่อจากส่วนที่ส่งสำเร็จเมื่อเปิดแอปใหม่ และใช้วิดีโอแบบบีบอัดเมื่อพร้อมเล่น'], dev: ['เก็บไฟล์ก่อนเริ่มคิว รักษาตำแหน่งหลังเน็ตหลุด และบันทึกคิวประมวลผลทันทีหลังส่งสำเร็จ'], items: [] },""")
replace("const CLD_CLOUD = 'v2kacv7m', CLD_PRESET = 'yuko_unsigned', CLD_MAX = 50 * 1048576;", """const CLD_CLOUD = 'v2kacv7m', CLD_PRESET = 'yuko_unsigned', CLD_MAX = 50 * 1048576;
    const RESUMABLE_VIDEO_MAX = 100 * 1024 * 1024;""")
replace("if (file.size > 100 * 1048576) showToast(`วิดีโอใหญ่ ${(file.size / 1048576).toFixed(0)} MB — โพสต์ได้เลย แต่เก็บในเครื่อง/Drive เท่านั้น (ยังไม่ขึ้น Cloud จนกว่าจะเปิด Storage)`, 'info');", "if (file.size > RESUMABLE_VIDEO_MAX) { URL.revokeObjectURL(objUrl); showToast('วิดีโอเกิน 100 MB กรุณาลดขนาดไฟล์ก่อนโพสต์', 'warn'); return; }")
replace("MB • จะอัปโหลดขึ้น Google Drive อัตโนมัติเมื่อเชื่อมต่อ", "MB • เปิดแอปใหม่เพื่อส่งต่อได้เมื่อใช้บัญชีและเครื่องเดิม")
replace("      const postId = 'post_' + Date.now();\n      const mediaPayload", """      const postId = 'post_' + Date.now();
      if (mediaSnap?.type === 'video' && mediaSnap.blob) {
        if (mediaSnap.blob.size > RESUMABLE_VIDEO_MAX) { showToast('วิดีโอเกิน 100 MB', 'warn'); return; }
        const publishButton = document.getElementById('btnPublishFeedPost');
        publishButton.disabled = true;
        try { await vidSave(postId, mediaSnap.blob); }
        catch (e) { showToast('เก็บวิดีโอในเครื่องไม่ได้ ตรวจพื้นที่ว่างแล้วลองใหม่', 'warn'); return; }
        finally { publishButton.disabled = false; }
        if (getCurrentUser()?.id !== cu?.id) return;
      }
      const mediaPayload""")
replace("state.feedPosts[0].media.idbKey = postId; vidSave(postId, mediaSnap.blob); cldPublishVideo(postId, mediaSnap.blob);", "state.feedPosts[0].media.idbKey = postId;")
replace("      renderFeedPosts();\n      if (typeof renderProfileTimeline === 'function') renderProfileTimeline();\n      showToast('โพสต์ขึ้นฟีดเรียบร้อยค่ะ!', 'success');", """      renderFeedPosts();
      if (typeof renderProfileTimeline === 'function') renderProfileTimeline();
      if (mediaSnap?.type === 'video' && mediaSnap.blob) resumeVideoUploads();
      showToast(mediaSnap?.type === 'video' ? 'เก็บคลิปไว้ในคิวแล้ว เพื่อนจะเห็นเมื่อวิดีโอพร้อม' : 'โพสต์ขึ้นฟีดเรียบร้อยค่ะ!', 'success');""")
replace("คลิปใหญ่เกิน 50 MB เพื่อนจึงยังไม่เห็น", "คลิปใหญ่เกิน 100 MB เพื่อนจึงยังไม่เห็น")
replace("if (blob.size > CLD_MAX) { vidSetStatus(postId, 'big', ''); showToast('วิดีโอใหญ่กว่า 50 MB", "if (blob.size > RESUMABLE_VIDEO_MAX) { vidSetStatus(postId, 'big', ''); showToast('วิดีโอใหญ่กว่า 100 MB")
replace("          if (p.media.up === 'big' && !force) continue;", "          if (rwProcQ().some(job => job.k === 'p' && job.id === p.id)) continue;")
replace("if (b.size > CLD_MAX) { st.media.upFails", "if (b.size > RESUMABLE_VIDEO_MAX) { st.media.upFails")
replace("          const fails = Number(st.media.upFails", "          if (rwProcQ().some(job => job.k === 's' && job.id === st.id)) continue;\n          const fails = Number(st.media.upFails")
replace("        closeStoryEditor(); saveState(); renderStoriesAndNotes();", "        closeStoryEditor(); saveState(); renderStoriesAndNotes();")
start = text.index("        try { const _C = window.YukoCloud; if (_C && _C.mirrorStories) _C.mirrorStories(); if (media && media.type === 'video'")
end = text.index("        showToast(media && media.type === 'video'", start)
replace(text[start:end], """        if (media?.type === 'video') resumeStoryUploads();
        else window.YukoCloud?.mirrorStories?.();
""")
replace("        else if (SE.media && SE.media.type === 'video') {\n          try { await yIdbPut", """        else if (SE.media && SE.media.type === 'video') {
          if (!SE.file || SE.file.size > RESUMABLE_VIDEO_MAX) { showToast('กรุณาเลือกวิดีโอขนาดไม่เกิน 100 MB', 'warn'); return; }
          try { await yIdbPut""")
replace("document.getElementById('btnPublishStory')?.addEventListener('click', () => {", "document.getElementById('btnPublishStory')?.addEventListener('click', async () => {")
replace("      const storyId = 'st_' + Date.now();\n      const mediaPayload = mediaSnap ? { type: mediaSnap.type, src: mediaSnap.src, driveFileId: null } : null;", """      const storyId = 'st_' + Date.now();
      const mediaPayload = mediaSnap ? { type: mediaSnap.type, src: mediaSnap.src, driveFileId: null } : null;
      if (mediaSnap?.type === 'video') {
        if (mediaSnap.blob.size > RESUMABLE_VIDEO_MAX) { showToast('กรุณาเลือกวิดีโอขนาดไม่เกิน 100 MB', 'warn'); return; }
        const publishButton = document.getElementById('btnPublishStory');
        publishButton.disabled = true;
        try { await yIdbPut('story_' + storyId, mediaSnap.blob); }
        catch (e) { showToast('เก็บวิดีโอในเครื่องไม่ได้ ตรวจพื้นที่ว่างแล้วลองใหม่', 'warn'); return; }
        finally { publishButton.disabled = false; }
        if (getCurrentUser()?.id !== cu?.id) return;
        mediaPayload.idb = 'story_' + storyId;
      }""")
replace("      showToast(`เผยแพร่ Story แล้วค่ะ! (แสดงนาน", "      if (mediaPayload?.type === 'video') resumeStoryUploads();\n      else window.YukoCloud?.mirrorStories?.();\n      showToast(`เผยแพร่ Story แล้วค่ะ! (แสดงนาน")
replace("      const sk = key ? 'rw_upst_' + key : ''; let resumed = false;", "      const sk = key ? 'rw_upst_' + key : '';")
start = text.index("      if (sk) { try { const o = JSON.parse(localStorage.getItem(sk)")
end = text.index('      while (pos < total)', start)
replace(text[start:end], """      const cloudUid = window.YukoCloud?.user?.uid;
      if (sk) {
        try {
          const saved = JSON.parse(localStorage.getItem(sk) || 'null');
          if (saved?.uid === cloudUid && saved.total === total && Date.now() - saved.ts < 20 * 3600000) {
            if (saved.result) { onp(100); return saved.result; }
            if (saved.id && saved.pos > 0 && saved.pos < total) { id = saved.id; pos = saved.pos; }
          }
        } catch (error) {}
      }
      const kind = key?.startsWith('story_') ? 'story' : 'video';
      const folder = cloudUid ? 'yuko/' + kind + '/' + cloudUid : '';
      const fields = await cldSign(kind, 'video');
      if (pos) onp(Math.floor(pos / total * 100));
""")
replace("if (__sgf) { Object.keys(__sgf).forEach(function (n) { fd.append(n, __sgf[n]); }); }", "if (fields) { Object.keys(fields).forEach(function (n) { fd.append(n, fields[n]); }); }")
replace("        const end = Math.min(pos + CH, total), part = blob.slice(pos, end);", "        if (window.YukoCloud?.user?.uid !== cloudUid) throw new Error('บัญชีเปลี่ยนระหว่างอัปโหลด');\n        const end = Math.min(pos + CH, total), part = blob.slice(pos, end, blob.type);")
replace("        if (!ok) { if (sk && resumed) { try { localStorage.removeItem(sk); } catch (e) {} } if (err) err.firstChunk = (pos === 0); throw err || new Error('อัปโหลดไม่สำเร็จ'); }", """        if (!ok) {
          if (sk && pos && /(?:upload[ ](?:id|session).*(?:expired|not found)|invalid content.range|invalid byte range)/i.test(err?.message || '')) {
            try { localStorage.removeItem(sk); } catch (e) {}
          }
          throw err || new Error('อัปโหลดไม่สำเร็จ');
        }""")
replace("JSON.stringify({ id, pos, total, ts: Date.now() })", "JSON.stringify({ id, pos, total, uid: cloudUid, result: pos === total ? last?.public_id : undefined, ts: Date.now() })")
replace("      if (sk) { try { localStorage.removeItem(sk); } catch (e) {} }\n      if (!last", "      if (!last")
replace("      try { return await vidUploadChunked(blob, onp, key); }\n      catch (e) { if (e && e.firstChunk) return vidUploadSingle(blob, onp); throw e; }", "      return vidUploadChunked(blob, onp, key);")
replace("        const url = cldUrl(pid);\n        cldPill('⚙️ กำลังบีบอัดวิดีโอ...');", """        const url = cldUrl(pid);
        rwProcAdd('p', postId, url);
        cldPill('⚙️ กำลังบีบอัดวิดีโอ...');""")
replace("const __u = cldUrl(pid); st.media.upFails = 0;", "const __u = cldUrl(pid); rwProcAdd('s', st.id, __u); st.media.upFails = 0;")
replace("vc_h264,ac_aac,q_auto:good,w_720,c_limit/${publicId}.mp4", "vc_h264,ac_aac,q_auto:good,w_720,c_limit,f_mp4/${publicId}.mp4")
app.write_text(text)
