"""v2.116.0 — แชร์โพสต์แบบครบ: แชร์ไปไทม์ไลน์ตัวเอง / ส่งให้เพื่อนในแชท / แชร์นอกแอป / คัดลอก (ใช้ร่วมฟีด ไทม์ไลน์ตัวเอง โปรไฟล์คนอื่น)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.115.1';", "const APP_VERSION = '2.116.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.116.0', date: '2026-12-20', items: ['แก้การแชร์โพสต์: กด 📤 แชร์ จะเปิดแผงเลือก — 🔁 แชร์ไปไทม์ไลน์ของฉัน (ใส่ข้อความเพิ่มได้ เลือกสาธารณะ/เฉพาะเพื่อน), 💬 ส่งให้เพื่อนในแชท, 📲 แชร์ออกนอกแอป, 📋 คัดลอก • ใช้ได้ทั้งฟีด ไทม์ไลน์ตัวเอง และโปรไฟล์คนอื่น'] },\n")
rep("""          const shareText = `${post.authorName || 'Yuko OS'}: ${post.text || '(รูป/วิดีโอ)'}
https://bakatoonclub.github.io/Yuko-OS/index.html`;
          if (navigator.share) {
            try { await navigator.share({ title: 'Yuko OS Feed', text: shareText }); return; } catch (e) {}
          }
          copyText(shareText, 'คัดลอกโพสต์สำหรับแชร์แล้วค่ะ!');
""", "          openShareSheet(post.id);\n")
rep("const t = `${p.authorName || 'Yuko OS'}: ${p.text || '(รูป/วิดีโอ)'}\\nhttps://bakatoonclub.github.io/Yuko-OS/index.html`; if (navigator.share) { try { await navigator.share({ title: 'Yuko OS', text: t }); return; } catch (er) {} } copyText(t, 'คัดลอกโพสต์สำหรับแชร์แล้วค่ะ!'); }",
    "openShareSheet(p.id); }")
rep("    function mpActionsHtml(p, cu) {", r"""    // v2.116.0 แผงแชร์โพสต์
    function openShareSheet(postId) {
      const p = (state.feedPosts || []).find(x => x.id === postId); if (!p) { showToast('ไม่พบโพสต์นี้แล้วค่ะ', 'warn'); return; }
      const cu = (state.users || []).find(x => x.id === state.currentUserId);
      document.getElementById('shareSheetEl')?.remove();
      const URLAPP = 'https://bakatoonclub.github.io/Yuko-OS/index.html';
      const preview = `${p.authorName || 'Yuko OS'}: ${p.text || '(รูป/วิดีโอ)'}`;
      const el = document.createElement('div'); el.id = 'shareSheetEl';
      el.className = 'fixed inset-0 z-[9400] bg-black/70 flex items-end sm:items-center justify-center sm:p-4';
      const friends = ((cu && cu.friends) || []).map(id => (state.users || []).find(u => u.id === id)).filter(Boolean);
      el.innerHTML = `<div class="bg-[#242526] w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-4 space-y-3 max-h-[88vh] overflow-y-auto" style="padding-bottom:max(16px,env(safe-area-inset-bottom))">
        <div class="flex items-center justify-between"><div class="text-white font-bold">แชร์โพสต์</div><button type="button" data-sh="close" class="w-8 h-8 rounded-full bg-[#3a3b3c] text-white">✕</button></div>
        <div class="rounded-xl bg-[#18191a] border border-white/10 p-2.5 text-[12px] text-slate-300 line-clamp-3 whitespace-pre-wrap">${escapeHtml(preview.slice(0, 160))}</div>
        <textarea id="shNote" rows="2" maxlength="500" placeholder="พูดอะไรสักหน่อยก่อนแชร์... (ไม่บังคับ)" class="w-full rounded-xl bg-[#18191a] border border-white/10 px-3 py-2 text-sm text-white"></textarea>
        <div class="flex items-center gap-2"><button type="button" data-sh="repost" class="flex-1 py-2.5 rounded-xl bg-[#0866FF] text-white text-sm font-bold">🔁 แชร์ไปไทม์ไลน์ของฉัน</button>
          <select id="shPriv" class="rounded-xl bg-[#18191a] border border-white/10 px-2 py-2.5 text-xs text-white"><option value="public">🌍 สาธารณะ</option><option value="friends">👥 เพื่อน</option></select></div>
        <button type="button" data-sh="dm" class="w-full py-2.5 rounded-xl bg-[#3a3b3c] text-white text-sm font-semibold">💬 ส่งให้เพื่อนในแชท</button>
        <div id="shFriends" class="hidden space-y-1.5 max-h-48 overflow-y-auto">${friends.length ? friends.map(f => `<button type="button" data-sh-friend="${f.id}" class="w-full flex items-center gap-2 p-2 rounded-xl bg-[#18191a] border border-white/10 text-left"><img src="${escapeHtml(f.avatar || (typeof makeInitialsAvatar === 'function' ? makeInitialsAvatar(f.displayName || f.username) : ''))}" class="w-8 h-8 rounded-full object-cover"/><span class="text-sm text-white truncate">${escapeHtml(f.displayName || f.username)}</span><span class="ml-auto text-[11px] text-sky-300">ส่ง</span></button>`).join('') : '<div class="text-xs text-slate-400 text-center py-2">ยังไม่มีเพื่อนให้ส่งค่ะ</div>'}</div>
        <div class="grid grid-cols-2 gap-2"><button type="button" data-sh="ext" class="py-2.5 rounded-xl bg-[#3a3b3c] text-white text-sm font-semibold">📲 แชร์ออกนอกแอป</button><button type="button" data-sh="copy" class="py-2.5 rounded-xl bg-[#3a3b3c] text-white text-sm font-semibold">📋 คัดลอก</button></div></div>`;
      document.body.appendChild(el);
      const note = () => (el.querySelector('#shNote').value || '').trim();
      const shareText = () => `${note() ? note() + '\n\n' : ''}${preview}\n${URLAPP}`;
      el.addEventListener('click', async (e) => {
        const t = e.target;
        if (t === el || t.closest('[data-sh="close"]')) { el.remove(); return; }
        if (t.closest('[data-sh="copy"]')) { copyText(shareText(), 'คัดลอกโพสต์สำหรับแชร์แล้วค่ะ!'); return; }
        if (t.closest('[data-sh="ext"]')) { if (navigator.share) { try { await navigator.share({ title: 'Yuko OS', text: shareText() }); el.remove(); return; } catch (er) { if (er && er.name === 'AbortError') return; } } copyText(shareText(), 'คัดลอกโพสต์สำหรับแชร์แล้วค่ะ!'); return; }
        if (t.closest('[data-sh="dm"]')) { el.querySelector('#shFriends').classList.toggle('hidden'); return; }
        const fb = t.closest('[data-sh-friend]');
        if (fb) {
          const fid = fb.dataset.shFriend; const inp = document.getElementById('dmChatInput'); const prev = typeof activeDmPeerId !== 'undefined' ? activeDmPeerId : null;
          if (!inp) { copyText(shareText(), 'คัดลอกแล้ว วางในแชทได้เลยค่ะ'); return; }
          try { activeDmPeerId = fid; inp.value = shareText().replace(/\s*\n+\s*/g, ' • ').slice(0, 1900); await sendPrivateMessage(); showToast('ส่งให้เพื่อนแล้วค่ะ ✅', 'success'); el.remove(); } catch (er) { showToast('ส่งไม่สำเร็จ ลองใหม่อีกครั้งค่ะ', 'warn'); }
          finally { activeDmPeerId = prev; inp.value = ''; }
          return;
        }
        if (t.closest('[data-sh="repost"]')) {
          if (!cu) { showToast('กรุณาเข้าสู่ระบบก่อนค่ะ', 'warn'); return; }
          const orig = p.text || '';
          const media = (p.media && p.media.src && String(p.media.src).length < 400000) ? JSON.parse(JSON.stringify(p.media)) : null;
          const txt = `${note() ? note() + '\n\n' : ''}🔁 แชร์จาก ${p.authorName || 'ผู้ใช้'}${orig ? '\n' + orig : ''}`.slice(0, 2900);
          state.feedPosts.unshift({ id: 'post_' + Date.now(), authorId: cu.id, authorName: cu.displayName || cu.username, authorAvatar: cu.avatar || (state.settings && state.settings.userAvatar) || '', authorHandle: cu.username, authorEmail: cu.email || '', tag: 'แชร์', privacy: el.querySelector('#shPriv').value || 'public', text: txt, location: '', taggedUsers: [], media, sharedFrom: { id: p.id, authorName: p.authorName || '' }, ts: Date.now(), reactions: {}, comments: [] });
          saveState(); renderFeedPosts(); if (typeof renderProfileTimeline === 'function') renderProfileTimeline();
          showToast('แชร์ไปไทม์ไลน์ของคุณแล้วค่ะ 🔁', 'success'); el.remove();
        }
      });
    }
    function mpActionsHtml(p, cu) {""")
open(path, 'w', encoding='utf-8').write(s)
