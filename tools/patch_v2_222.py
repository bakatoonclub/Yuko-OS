p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep('          <button type="button" id="btnDeleteStory" class="hidden','          <button type="button" id="btnStoryToFeed" class="hidden px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold">📤 ลงฟีด</button>\n          <button type="button" id="btnDeleteStory" class="hidden')
rep("""<div class="text-[10px] text-slate-500">${p.pinned ? '<span class="text-amber-300 font-bold">📌 ปักหมุด</span> • ' : ''}""","""<div class="text-[10px] text-slate-500">${p.pinned ? '<span class="text-amber-300 font-bold">📌 ปักหมุด</span> • ' : ''}${p.tag === 'จาก Story' ? '<span class="px-1.5 py-0.5 rounded-full font-bold text-white" style="background:linear-gradient(135deg,#f472b6,#a78bfa)">📖 จาก Story</span> • ' : ''}""")
mod = r"""    // ===== v2.222 แชร์ Story ลงฟีด + ป้าย "📖 จาก Story" (tag = 'จาก Story' ซิงก์ผ่านฟิลด์ tag เดิม) =====
    (function () {
      const btn = document.getElementById('btnStoryToFeed'); if (!btn) return;
      const _o = window.openStoryViewer || (typeof openStoryViewer === 'function' ? openStoryViewer : null);
      document.addEventListener('click', (e) => {
        if (!e.target.closest('#btnStoryToFeed')) return;
        const sid = typeof viewingStoryId !== 'undefined' ? viewingStoryId : null; const st = (state.stories || []).find(x => x.id === sid); const cu = (state.users || []).find(x => x.id === state.currentUserId);
        if (!st || !cu || st.authorId !== cu.id) return;
        const m = st.media; let media = null;
        if (m && m.type === 'image' && m.src && String(m.src).startsWith('data:')) media = { type: 'image', src: m.src };
        else if (m && m.type === 'video' && m.vurl) media = { type: 'video', src: m.vurl, vurl: m.vurl };
        else if (m && m.type === 'video') { showToast('วิดีโอ Story ยังอัปโหลดขึ้น Cloud ไม่เสร็จ รอสักครู่แล้วลองใหม่นะคะ', 'warn'); return; }
        else if (!m) { showToast('Story ที่เป็นข้อความล้วนยังแชร์ลงฟีดไม่ได้ค่ะ', 'info'); return; }
        if (st.sharedToFeed && (state.feedPosts || []).some(x => x.id === st.sharedToFeed)) { showToast('แชร์ Story นี้ลงฟีดไปแล้วค่ะ', 'info'); return; }
        const id = 'post_' + Date.now();
        state.feedPosts.unshift({ id, authorId: cu.id, authorName: cu.displayName || cu.username, authorAvatar: cu.avatar || (state.settings && state.settings.userAvatar) || '', authorHandle: cu.username, authorEmail: '', tag: 'จาก Story', privacy: 'public', text: st.text || '', media, ts: Date.now(), reactions: {}, comments: [] });
        st.sharedToFeed = id; saveState();
        try { renderFeedPosts(); if (typeof renderProfileTimeline === 'function') renderProfileTimeline(); } catch (er) {}
        try { if (window.YukoCloud && YukoCloud.mirrorPosts) YukoCloud.mirrorPosts(); } catch (er) {}
        showToast('ลง Story นี้ในฟีดแล้วค่ะ 📖 (ติดป้าย จาก Story)', 'success');
      });
      if (typeof _o === 'function') window.__rwSvToFeedWrap = 1;
      const mo = new MutationObserver(() => {
        const sid = typeof viewingStoryId !== 'undefined' ? viewingStoryId : null; const st = (state.stories || []).find(x => x.id === sid); const cu = (state.users || []).find(x => x.id === state.currentUserId);
        btn.classList.toggle('hidden', !(st && cu && st.authorId === cu.id && st.media));
      });
      const mod = document.getElementById('storyViewerModal'); if (mod) mo.observe(mod, { attributes: true, attributeFilter: ['class'] });
      const svb = document.getElementById('svBody'); if (svb) mo.observe(svb, { childList: true });
    })();
"""
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]
rep("const APP_VERSION = '2.221.0';","const APP_VERSION = '2.222.0';")
rep("      { v: '2.221.0',","      { v: '2.222.0', date: '2026-12-20', how: ['ตอนดู Story ของตัวเอง มีปุ่ม 📤 ลงฟีด (รูป หรือวิดีโอที่ขึ้น Cloud แล้ว)', 'โพสต์ที่มาจาก Story ติดป้าย 📖 จาก Story ในฟีด ไทม์ไลน์ และโปรไฟล์ — เพื่อนก็เห็นป้ายเช่นกัน', 'กันแชร์ซ้ำ Story เดิม'], pub: ['ลง Story ในฟีดได้ พร้อมป้ายบอกว่ามาจาก Story'], items: ['btnStoryToFeed', 'tag จาก Story'] },\n      { v: '2.221.0',")
open(p,'w',encoding='utf-8').write(s)
