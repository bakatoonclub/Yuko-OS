p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
mod = r"""    // ===== v2.218 โปรไฟล์: โพสต์ล่าสุดอยู่บนสุด + ปักหมุดโพสต์ได้ (ปักได้ 1 โพสต์ ขึ้นบนสุดของโปรไฟล์ ทุกคนเห็น) =====
    window.rwPinSort = function (arr) {
      return (arr || []).slice().sort((a, b) => ((b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)) || ((b.pinned && a.pinned) ? ((b.pinnedAt || 0) - (a.pinnedAt || 0)) : 0) || ((b.ts || 0) - (a.ts || 0)));
    };
    document.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('[data-pin-post]'); if (!b) return;
      const cu = (state.users || []).find(x => x.id === state.currentUserId); const p = (state.feedPosts || []).find(x => x.id === b.dataset.pinPost);
      if (!cu || !p || p.authorId !== cu.id) return;
      const on = !p.pinned;
      state.feedPosts.forEach(x => { if (x.authorId === cu.id && x.pinned) { x.pinned = false; delete x.pinnedAt; } });
      if (on) { p.pinned = true; p.pinnedAt = Date.now(); }
      saveState(); try { if (window.YukoCloud && YukoCloud.mirrorPosts) YukoCloud.mirrorPosts(); } catch (er) {}
      try { renderFeedPosts(); renderMyTimelinePosts(); } catch (er) {}
      showToast(on ? 'ปักหมุดแล้ว 📌 โพสต์นี้ขึ้นบนสุดของโปรไฟล์' : 'เลิกปักหมุดแล้วค่ะ', 'success');
    });
"""
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]
rep("opt.mine ? filteredPosts.slice().sort((a, b) => (b.ts || 0) - (a.ts || 0)) :","opt.mine ? window.rwPinSort(filteredPosts) :")
rep('<div class="text-[10px] text-slate-500">${timeStr} • ','<div class="text-[10px] text-slate-500">${p.pinned ? \'<span class="text-amber-300 font-bold">📌 ปักหมุด</span> • \' : \'\'}${timeStr} • ')
rep('              ${canDel ? `<button type="button" data-del-post=','              ${(cu && p.authorId === cu.id) ? `<button type="button" data-pin-post="${p.id}" class="p-1.5 rounded-lg hover:bg-slate-800 text-xs ${p.pinned ? \'text-amber-300\' : \'text-slate-500\'}" title="${p.pinned ? \'เลิกปักหมุด\' : \'ปักหมุดโพสต์นี้บนโปรไฟล์\'}">📌</button>` : \'\'}\n              ${canDel ? `<button type="button" data-del-post=')
rep("posts.slice(0, 10).map(p => `","window.rwPinSort(posts).slice(0, 10).map(p => `")
rep('<div class="text-[10px] text-slate-500 flex items-center gap-1.5"><span>${new Date(p.ts','<div class="text-[10px] text-slate-500 flex items-center gap-1.5">${p.pinned ? \'<span class="text-amber-300 font-bold">📌 ปักหมุด</span>\' : \'\'}<span>${new Date(p.ts')
# cloud mirror/import
rep("const sig = [priv, p.adult ? 1 : 0, p.official ? 1 : 0,","const sig = [priv, p.adult ? 1 : 0, p.official ? 1 : 0, p.pinned ? (p.pinnedAt || 1) : 0,")
rep("...(p.official ? { official: true } : {}),","...(p.official ? { official: true } : {}), ...(p.pinned ? { pinned: true, pinnedAt: Number(p.pinnedAt) || 0 } : {}),")
rep("official: m.official === true,","official: m.official === true, pinned: m.pinned === true, pinnedAt: Number(m.pinnedAt) || 0,")
rep("const before = [p.text, p.privacy, p.location, p.media && p.media.src ? 1 : 0].join('|');","const before = [p.text, p.privacy, p.location, p.media && p.media.src ? 1 : 0, p.pinned ? 1 : 0].join('|');")
rep("p.text = m.text || ''; p.privacy = m.privacy || 'public'; p.location = m.location || ''; p.authorName = u.displayName || u.username;","p.text = m.text || ''; p.privacy = m.privacy || 'public'; p.location = m.location || ''; p.authorName = u.displayName || u.username; p.pinned = m.pinned === true; p.pinnedAt = Number(m.pinnedAt) || 0;")
rep("return before !== [p.text, p.privacy, p.location, p.media && p.media.src ? 1 : 0].join('|');","return before !== [p.text, p.privacy, p.location, p.media && p.media.src ? 1 : 0, p.pinned ? 1 : 0].join('|');")
rep("const APP_VERSION = '2.217.0';","const APP_VERSION = '2.218.0';")
rep("      { v: '2.217.0',","      { v: '2.218.0', date: '2026-12-20', how: ['เข้าดูโปรไฟล์คนอื่น: โพสต์ล่าสุดอยู่บนสุดเสมอ (เดิมเรียงตามลำดับในเครื่อง)', 'ปักหมุดโพสต์ของตัวเองได้ 1 โพสต์: กดปุ่ม 📌 บนโพสต์ → ขึ้นบนสุดของโปรไฟล์ ทุกคนเห็นป้าย 📌 ปักหมุด (กดอีกครั้งเพื่อเลิกปัก)'], pub: ['โปรไฟล์เรียงโพสต์ล่าสุดก่อน และปักหมุดโพสต์ได้'], items: ['rwPinSort', 'data-pin-post', 'cloud post pinned/pinnedAt'] },\n      { v: '2.217.0',")
open(p,'w',encoding='utf-8').write(s)
