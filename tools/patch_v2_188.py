import re
p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# --- PDPA email (v2.187.4)
s,n=re.subn(r"authorEmail: (?:OWNER_EMAIL|cu \? \(cu\.email \|\| ''\) : ''|cu\.email \|\| ''),","authorEmail: '',",s); assert n==5,n
rep("${escapeHtml(u.email)}</div>` : '';","${escapeHtml(String(u.email).replace(/^(.{2}).*(@.*)$/, '$1•••$2'))}</div>` : '';")
rep("    function compactStateForStorage() {\n      const posts = Array.isArray(state.feedPosts) ? state.feedPosts : [];","    function compactStateForStorage() {\n      const posts = Array.isArray(state.feedPosts) ? state.feedPosts : [];\n      posts.forEach(p => { if (p && p.authorEmail) p.authorEmail = ''; }); // v2.187.4 PDPA: ไม่เก็บอีเมลในโพสต์")
# --- UI
rep("""      <div class="flex items-center justify-between gap-1.5 pb-2">
        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <button type="button" data-sv-rx="❤️\"""","""      <div id="svReplyWrap" class="hidden flex items-center gap-2 pb-1">
        <input id="svReplyInput" type="text" maxlength="300" autocomplete="off" placeholder="ตอบกลับ Story..." class="flex-1 min-w-0 h-10 px-4 rounded-full bg-white/15 border border-white/25 text-white text-sm placeholder-white/60 outline-none focus:bg-white/20 focus:border-white/50 backdrop-blur-md" />
        <button type="button" id="svReplySend" class="h-10 px-4 rounded-full bg-[#0866FF] hover:bg-[#0956d6] active:scale-95 text-white text-sm font-bold transition">ส่ง</button>
      </div>
      <div class="flex items-center justify-between gap-1.5 pb-2">
        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <button type="button" data-sv-rx="❤️\"""")
rep("      viewingStoryId = s.id;\n","      viewingStoryId = s.id;\n      try { rwSvReplyInit(s); } catch (e) {}\n")
rep("box.querySelectorAll('[data-open-dm]').forEach(el => el.addEventListener('click', () => openPrivateChat(el.dataset.openDm)));","box.querySelectorAll('[data-open-dm]').forEach(el => el.addEventListener('click', () => rwNoteReply(el.dataset.openDm)));")
rep("const INBOX_T = { like:","const INBOX_T = { sreply: ['ขอส่งข้อความถึงคุณ (ตอบ Story/โน้ต)', 'chat'], like:")
rep("      let inboxUid = '', inboxUn = null;","      let inboxUid = '', inboxUn = null;\n      window.__rwInboxBeep = (t) => { try { if (t === 'sreply' && typeof playNotifBeep === 'function') playNotifBeep(); } catch (e) {} };")
rep("              try { ch.doc.ref.delete(); } catch (e) {}\n            });\n          }, () => {});","              try { window.__rwInboxBeep(x.t); } catch (e) {}\n              try { ch.doc.ref.delete(); } catch (e) {}\n            });\n          }, () => {});")
js=r'''    // v2.188 ตอบ Story / ตอบโน้ต: เพื่อน → เข้าแชตส่วนตัวทันที, ยังไม่เป็นเพื่อน → ส่งเป็นคำขอ (แจ้งเตือน+เสียง)
    function rwSendReply(peerId, quote, text) {
      const cu = (state.users || []).find(x => x.id === state.currentUserId); const peer = (state.users || []).find(x => x.id === peerId);
      text = String(text || '').trim(); if (!cu || !peer || !text) return false;
      if (getFriendStatus(cu, peerId) === 'friends') {
        const key = dmRoomKey(cu.id, peerId); if (!state.directChats || typeof state.directChats !== 'object') state.directChats = {}; if (!Array.isArray(state.directChats[key])) state.directChats[key] = [];
        const msg = { from: cu.id, to: peerId, text: '↩️ ' + quote + '\n' + text, ts: Date.now() };
        try { if (window.YukoCloud && window.YukoCloud.dmSend) window.YukoCloud.dmSend(peerId, msg); } catch (e) {}
        state.directChats[key].push(msg); saveState();
        try { if (typeof renderFriendsChatTab === 'function') renderFriendsChatTab(); } catch (e) {}
        showToast('ส่งเข้าแชตของ ' + (peer.displayName || peer.username) + ' แล้ว 💬', 'success'); return true;
      }
      if (peer.cloudUid && window.yukoInboxSend) {
        window.yukoInboxSend(peer.cloudUid, 'sreply', (quote + ': ' + text).slice(0, 140));
        showToast('ส่งเป็นคำขอข้อความแล้ว — เมื่อเป็นเพื่อนกันจะแชตต่อได้ 🔔', 'success'); return true;
      }
      showToast('ส่งไม่ได้ในตอนนี้ (ยังไม่เชื่อม Cloud)', 'warn'); return false;
    }
    function rwSvReplyInit(st) {
      const w = document.getElementById('svReplyWrap'); if (!w) return;
      const mine = st.authorId === state.currentUserId; w.classList.toggle('hidden', mine);
      const inp = document.getElementById('svReplyInput'); if (inp) { inp.value = ''; inp.dataset.peer = st.authorId; inp.dataset.q = 'ตอบ Story'; }
      const cu = (state.users || []).find(x => x.id === state.currentUserId);
      if (inp && !mine) inp.placeholder = (cu && getFriendStatus(cu, st.authorId) === 'friends') ? 'ตอบกลับ Story... (ส่งเข้าแชต)' : 'ตอบกลับ Story... (ส่งเป็นคำขอ)';
    }
    (function () {
      const go = () => { const i = document.getElementById('svReplyInput'); if (!i || !i.value.trim()) return; if (rwSendReply(i.dataset.peer, i.dataset.q || 'ตอบ Story', i.value)) { i.value = ''; i.blur(); } };
      document.getElementById('svReplySend')?.addEventListener('click', go);
      document.getElementById('svReplyInput')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    })();
    function rwNoteReply(peerId) {
      const peer = (state.users || []).find(x => x.id === peerId); const note = peer && state.notes && state.notes[peerId]; if (!peer) return;
      document.getElementById('rwNoteRp')?.remove();
      const cu = (state.users || []).find(x => x.id === state.currentUserId); const fr = cu && getFriendStatus(cu, peerId) === 'friends';
      const nt = note ? String(note.text).slice(0, 40) : '';
      const d = document.createElement('div'); d.id = 'rwNoteRp'; d.className = 'fixed inset-0 z-[9400] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center';
      d.innerHTML = `<div class="w-full max-w-md bg-[#242526] border border-white/10 rounded-t-3xl sm:rounded-3xl p-4 pb-6 shadow-2xl">
        <div class="flex items-center gap-3 mb-3"><img src="${escapeHtml(peer.avatar || (typeof AVATAR_URL !== 'undefined' ? AVATAR_URL : ''))}" class="w-11 h-11 rounded-full object-cover border border-white/20" />
        <div class="min-w-0 flex-1"><div class="text-sm font-bold text-white truncate">${escapeHtml(peer.displayName || peer.username)}</div><div class="text-[11px] text-slate-400">${fr ? 'ส่งเข้าแชตส่วนตัวทันที' : 'ยังไม่เป็นเพื่อน — ส่งเป็นคำขอข้อความก่อน'}</div></div>
        <button type="button" id="rwNrX" class="w-8 h-8 rounded-full bg-white/10 text-white font-bold">✕</button></div>
        ${note ? `<div class="mb-3 px-3 py-2 rounded-2xl bg-sky-500/15 border border-sky-400/30 text-sky-100 text-sm">💭 ${escapeHtml(note.text)}</div>` : ''}
        <div class="flex items-center gap-2"><input id="rwNrIn" maxlength="300" placeholder="ตอบกลับโน้ต..." class="flex-1 min-w-0 h-11 px-4 rounded-full bg-slate-900 border border-white/15 text-white text-sm outline-none focus:border-sky-400" /><button type="button" id="rwNrSend" class="h-11 px-5 rounded-full bg-[#0866FF] text-white text-sm font-bold active:scale-95">ส่ง</button></div>
        ${fr ? `<button type="button" id="rwNrChat" class="mt-3 w-full text-center text-[12px] text-sky-300">เปิดแชตเต็ม →</button>` : ''}</div>`;
      document.body.appendChild(d);
      const close = () => d.remove(); d.addEventListener('click', (e) => { if (e.target === d) close(); });
      d.querySelector('#rwNrX').onclick = close;
      const go = () => { if (rwSendReply(peerId, 'ตอบโน้ต: ' + nt, d.querySelector('#rwNrIn').value)) close(); };
      d.querySelector('#rwNrSend').onclick = go; d.querySelector('#rwNrIn').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
      d.querySelector('#rwNrChat')?.addEventListener('click', () => { close(); openPrivateChat(peerId); });
      setTimeout(() => d.querySelector('#rwNrIn').focus(), 120);
    }
'''
k=s.index("    function openStoryViewer(storyId, dir) {")
s=s[:k]+js+s[k:]
rep("const APP_VERSION = '2.187.3';","const APP_VERSION = '2.188.0';")
rep("      { v: '2.187.3',","      { v: '2.188.0', date: '2026-12-20', how: ['ตอบ Story: พิมพ์ในช่องด้านล่างตอนดู Story', 'ตอบโน้ต: แตะโน้ตของเพื่อนบนแถบ Story แล้วพิมพ์ตอบ', 'ตั้งใครเห็นอีเมลได้ที่ แก้โปรไฟล์ > ความเป็นส่วนตัว (ค่าเริ่มต้น: เฉพาะฉัน)'], pub: ['ตอบกลับ Story และโน้ตได้ ถ้าเป็นเพื่อนกันเข้าแชตส่วนตัวทันที ถ้ายังไม่เป็นเพื่อนจะส่งเป็นคำขอข้อความ พร้อมแจ้งเตือนและเสียง', 'อีเมลเป็นส่วนตัวโดยค่าเริ่มต้น: ไม่แนบอีเมลไปกับโพสต์ และผลค้นหาด้วยอีเมลแสดงแบบปิดบังบางส่วน (PDPA)'], items: ['rwSendReply/rwSvReplyInit/rwNoteReply; inbox t=sreply (ต้องวาง Rules ใหม่), เพื่อน → directChats + dmSend', 'authorEmail ในโพสต์ว่างทุกจุด + scrub ใน compactStateForStorage; emailMatched mask'] },\n      { v: '2.187.3',")
open(p,'w',encoding='utf-8').write(s)
r=open('firestore.rules',encoding='utf-8').read()
a="inc().t in ['like', 'comment', 'reply', 'react', 'mention']"; assert r.count(a)==1
open('firestore.rules','w',encoding='utf-8').write(r.replace(a,"inc().t in ['like', 'comment', 'reply', 'react', 'mention', 'sreply']"))
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.187.2**","**v2.188.0**",1).rstrip('\n')+"\n- v2.187.4: PDPA อีเมล: ไม่ฝังใน authorEmail ของโพสต์, ค้นหา mask อีเมล\n- v2.188: ตอบ Story/โน้ต — เพื่อน→แชตทันที, ไม่ใช่เพื่อน→คำขอ (inbox sreply + เสียง) ต้องวาง Rules ใหม่\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
