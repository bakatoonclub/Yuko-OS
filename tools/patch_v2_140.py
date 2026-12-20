"""v2.140.0 แนบเพลง/ไฟล์เสียง (MP3/WAV/FLAC/M4A/OGG) ลงฟีดและโปรไฟล์ ฟัง+ลากเลือกช่วงได้ แนบรูป/วิดีโอพร้อมกันได้"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.139.0';", "const APP_VERSION = '2.140.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.140.0', date: '2026-12-20', pub: ['โพสต์เพลงหรือไฟล์เสียง (MP3, WAV, FLAC, M4A, OGG) ลงฟีดและหน้าโปรไฟล์ได้ กดฟังและลากเลือกช่วงที่ต้องการได้ และแนบรูป/วิดีโอไปพร้อมกันได้'], items: ['ปุ่ม 🎵 เพลง ในช่องโพสต์ (#btnPickFeedAudio, #feedAudioInput) + พรีวิวเครื่องเล่น', 'โพสต์เก็บ audio {name,size,idbKey,url}: ไฟล์ใน IndexedDB (key aud_<postId>) + อัปโหลด Cloudinary โฟลเดอร์ yuko/audio/<uid> เมื่อเชื่อม Cloud (สูงสุด 50MB)', 'เครื่องเล่น .y-audio ใช้ <audio controls> มี seek bar เลือกตำแหน่งฟังได้', 'โพสต์ได้แม้ไม่มีข้อความ ถ้ามีเพลงแนบ'] },\n")
# input + buttons
rep("""            <input id="feedMediaInput" type="file" accept="image/*,video/*" multiple class="hidden" />""",
"""            <input id="feedMediaInput" type="file" accept="image/*,video/*" multiple class="hidden" />
            <input id="feedAudioInput" type="file" accept="audio/*,.mp3,.wav,.flac,.m4a,.aac,.ogg,.opus" class="hidden" />
            <div id="feedAudioPreview" class="hidden rounded-xl bg-[#18191a] border border-fuchsia-400/30 p-2.5">
              <div class="flex items-center justify-between gap-2 text-[11px] text-fuchsia-200 mb-1"><span id="feedAudioName" class="truncate font-bold">🎵</span><button type="button" id="btnClearFeedAudio" class="shrink-0 px-2 py-0.5 rounded-full bg-white/10 text-slate-200">✕ เอาออก</button></div>
              <audio id="feedAudioPlayer" controls preload="metadata" class="w-full"></audio>
            </div>""")
rep("""              <button type="button" data-pf-tool="media" class="h-9 px-3 rounded-xl bg-slate-800 border border-slate-600/70 text-emerald-300 text-[11px] font-semibold">🖼️ รูป/วิดีโอ</button>""",
"""              <button type="button" data-pf-tool="media" class="h-9 px-3 rounded-xl bg-slate-800 border border-slate-600/70 text-emerald-300 text-[11px] font-semibold">🖼️ รูป/วิดีโอ</button>
              <button type="button" data-pf-tool="audio" class="h-9 px-3 rounded-xl bg-slate-800 border border-slate-600/70 text-fuchsia-300 text-[11px] font-semibold">🎵 เพลง</button>""")
rep("        if (k === 'media') $('feedMediaInput')?.click();", "        if (k === 'media') $('feedMediaInput')?.click();\n        else if (k === 'audio') $('feedAudioInput')?.click();")
rep("""    document.getElementById('btnPickFeedMedia')?.addEventListener('click', () => {""",
"""    // v2.140: แนบเพลง/ไฟล์เสียง
    let pendingFeedAudio = null;
    function clearFeedAudio() {
      pendingFeedAudio = null;
      const pv = document.getElementById('feedAudioPreview'); if (pv) pv.classList.add('hidden');
      const pl = document.getElementById('feedAudioPlayer'); if (pl) { try { pl.pause(); } catch (e) {} pl.removeAttribute('src'); try { pl.load(); } catch (e) {} }
      const inp = document.getElementById('feedAudioInput'); if (inp) inp.value = '';
    }
    document.getElementById('feedAudioInput')?.addEventListener('change', (e) => {
      const f = (e.target.files || [])[0]; if (!f) return;
      const okExt = /\\.(mp3|wav|flac|m4a|aac|ogg|opus|wave)$/i.test(f.name || '');
      if (!(f.type && f.type.startsWith('audio/')) && !okExt) { showToast('เลือกไฟล์เสียง เช่น MP3, WAV, FLAC, M4A ค่ะ', 'warn'); e.target.value = ''; return; }
      if (f.size > 50 * 1048576) { showToast('ไฟล์เสียงใหญ่เกิน 50 MB ค่ะ', 'warn'); e.target.value = ''; return; }
      const url = URL.createObjectURL(f);
      pendingFeedAudio = { blob: f, name: f.name || 'เพลง', size: f.size, mime: f.type || 'audio/mpeg' };
      document.getElementById('feedAudioName').textContent = '🎵 ' + pendingFeedAudio.name + ' (' + (f.size / 1048576).toFixed(1) + ' MB)';
      document.getElementById('feedAudioPlayer').src = url;
      document.getElementById('feedAudioPreview').classList.remove('hidden');
    });
    document.getElementById('btnClearFeedAudio')?.addEventListener('click', clearFeedAudio);
    document.getElementById('btnPickFeedAudio')?.addEventListener('click', () => document.getElementById('feedAudioInput')?.click());
    function audioHtmlOf(p) {
      if (!p || !p.audio) return '';
      const a = p.audio; const src = a.src || a.url || '';
      const nm = String(a.name || 'เพลง').replace(/[<>&"]/g, '');
      return `<div class="y-audio mt-2 rounded-2xl p-3 border border-fuchsia-400/30" style="background:linear-gradient(135deg,rgba(168,85,247,.18),rgba(14,165,233,.12))"><div class="flex items-center gap-2 text-[12px] font-bold text-fuchsia-100 mb-1.5"><span class="text-lg">🎵</span><span class="truncate">${nm}</span></div>${src ? `<audio src="${src}" controls preload="none" class="w-full"></audio>` : `<div class="text-[11px] text-slate-400">ไฟล์เสียงนี้อยู่บนเครื่องอื่น/ยังไม่พร้อมเล่น</div>`}</div>`;
    }
    async function rehydrateAudio() {
      let n = 0;
      for (const p of (state.feedPosts || [])) {
        if (!p || !p.audio || !p.audio.idbKey) continue;
        if (p.audio.src && /^blob:/.test(p.audio.src) && p.audio.__ok) continue;
        const b = await vidGet(p.audio.idbKey);
        if (b) { p.audio.src = URL.createObjectURL(b); p.audio.__ok = true; n++; }
        else if (p.audio.url) p.audio.src = p.audio.url;
      }
      if (n) { try { renderFeedPosts(); renderMyTimelinePosts && renderMyTimelinePosts(); } catch (e) {} }
    }
    setTimeout(() => rehydrateAudio(), 1700); setTimeout(() => rehydrateAudio(), 5200);
    async function cldPublishAudio(postId, blob) {
      try {
        const C = window.YukoCloud; if (!(C && C.ready && C.user)) return;
        cldPill('⬆️ กำลังอัปโหลดเพลง 0%');
        const pid = await cldUploadRaw(blob, 'video', 'yuko/audio/' + C.user.uid, 'audio,u_' + C.user.uid, (pc) => cldPill('⬆️ กำลังอัปโหลดเพลง ' + pc + '%'));
        cldPill('');
        const p = (state.feedPosts || []).find(x => x.id === postId);
        if (p && p.audio) { p.audio.url = `https://res.cloudinary.com/${CLD_CLOUD}/video/upload/f_mp3/${pid}.mp3`; p.audio.pid = pid; saveState(); showToast('เพลงขึ้น Cloud แล้ว ✅', 'success'); }
      } catch (e) { cldPill(''); }
    }

    document.getElementById('btnPickFeedMedia')?.addEventListener('click', () => {""")
rep("      if (!txt && !pendingFeedMedia) { showToast('พิมพ์ข้อความหรือเลือกรูป/วิดีโอก่อนโพสต์นะคะ', 'info'); return; ",
    "      if (!txt && !pendingFeedMedia && !pendingFeedAudio) { showToast('พิมพ์ข้อความหรือเลือกรูป/วิดีโอ/เพลงก่อนโพสต์นะคะ', 'info'); return; ")
rep("      try { notifyMentions(txt, postId); } catch (e) {}\n      if (mediaSnap && mediaSnap.type === 'video'",
"""      try { notifyMentions(txt, postId); } catch (e) {}
      if (pendingFeedAudio && state.feedPosts[0] && state.feedPosts[0].id === postId) {
        const ab = pendingFeedAudio.blob; const key = 'aud_' + postId;
        state.feedPosts[0].audio = { name: pendingFeedAudio.name, size: pendingFeedAudio.size, mime: pendingFeedAudio.mime, idbKey: key, src: URL.createObjectURL(ab), __ok: true };
        vidSave(key, ab); cldPublishAudio(postId, ab); clearFeedAudio();
      }
      if (mediaSnap && mediaSnap.type === 'video'""")
rep("            ${mediaHtml}\n", "            ${mediaHtml}${audioHtmlOf(p)}\n")
rep("      if (typeof pendingFeedMedia !== 'undefined' && pendingFeedMedia) return true;", "      if (typeof pendingFeedMedia !== 'undefined' && pendingFeedMedia) return true;\n      if (typeof pendingFeedAudio !== 'undefined' && pendingFeedAudio) return true;")
open(path, 'w', encoding='utf-8').write(s)
