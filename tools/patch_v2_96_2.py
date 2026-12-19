"""v2.96.2 — กดรูป/ชื่อใครก็เปิดโปรไฟล์ได้ทุกจุด — python3 tools/patch_v2_96_2.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.96.1';", "const APP_VERSION = '2.96.2';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.96.2', date: '2026-12-20', items: ['กดรูปโปรไฟล์หรือชื่อของใครก็ได้ในทุกจุด (ฟีด คอมเมนต์ แจ้งเตือน รายชื่อผู้ชม Story หัวแชต หัว Story สมาชิกทั้งหมด การ์ดแนะนำเพื่อน) เพื่อเปิดโปรไฟล์คนนั้นเต็มจอได้ทันที'] },\n")
# ตัวจับกลาง: กดที่ [data-view-member] / [data-open-profile] ที่ไหนก็เปิดโปรไฟล์
rep("""    // v2.95.0 แตะพื้นที่ว่างรอบหน้าต่างเพื่อปิด""", """    // v2.96.2 ตัวจับกลาง: รูป/ชื่อที่มี data-view-member เปิดโปรไฟล์ได้ทุกที่
    document.addEventListener('click', (e) => {
      const el = e.target && e.target.closest ? e.target.closest('[data-view-member],[data-open-profile]') : null;
      if (!el) return;
      const id = el.getAttribute('data-view-member') || el.getAttribute('data-open-profile');
      if (!id || id === 'guest' || !(state.users || []).some(u => u.id === id)) return;
      e.stopPropagation(); e.preventDefault();
      const sv = document.getElementById('storyViewerModal'); if (sv && el.closest('#storyViewerModal')) sv.classList.add('hidden');
      openMemberProfile(id);
    }, true);

    // v2.95.0 แตะพื้นที่ว่างรอบหน้าต่างเพื่อปิด""")
rep('id="memberProfileModal" class="hidden fixed inset-0 z-[95]', 'id="memberProfileModal" class="hidden fixed inset-0 z-[9100]')
# แจ้งเตือน
rep("""              <img src="${escapeHtml(av)}" class="w-14 h-14 rounded-full object-cover bg-slate-900" />
              <span class="absolute -bottom-0.5""", """              <img src="${escapeHtml(av)}" ${n.fromId ? `data-view-member="${n.fromId}"` : ''} class="w-14 h-14 rounded-full object-cover bg-slate-900" />
              <span class="absolute -bottom-0.5""")
# ผู้ชม Story
rep("""              <img src="${av}" class="w-9 h-9 rounded-full object-cover bg-slate-800 shrink-0" />
              <div class="min-w-0">
                <div class="text-xs font-bold text-white truncate">${escapeHtml(v.displayName || v.username || 'สมาชิก')}</div>""", """              <img src="${av}" data-view-member="${escapeHtml(v.userId || '')}" class="w-9 h-9 rounded-full object-cover bg-slate-800 shrink-0 cursor-pointer" />
              <div class="min-w-0">
                <div data-view-member="${escapeHtml(v.userId || '')}" class="text-xs font-bold text-white truncate cursor-pointer">${escapeHtml(v.displayName || v.username || 'สมาชิก')}</div>""")
# หัว Story viewer
rep("""      document.getElementById('svAuthorName').textContent = (u && u.displayName) || s.authorName || 'เพื่อน';""", """      document.getElementById('svAuthorName').textContent = (u && u.displayName) || s.authorName || 'เพื่อน';
      ['svAvatar', 'svAuthorName'].forEach(id => { const el = document.getElementById(id); if (el) { el.setAttribute('data-view-member', s.authorId || ''); el.classList.add('cursor-pointer'); } });""")
# หัวแชต
rep("""      document.getElementById('dmPeerName').textContent = peer.displayName || peer.username;""", """      document.getElementById('dmPeerName').textContent = peer.displayName || peer.username;
      ['dmPeerAvatar', 'dmPeerName'].forEach(id => { const el = document.getElementById(id); if (el) { el.setAttribute('data-view-member', peer.id); el.classList.add('cursor-pointer'); } });""")
# สมาชิกทั้งหมด + การ์ดแนะนำเพื่อน
rep("""            <img src="${escapeHtml(avatar)}" alt="${escapeHtml(u.displayName || u.username)}" class="w-11 h-11 rounded-full object-cover bg-slate-900 shrink-0" />""", """            <img src="${escapeHtml(avatar)}" data-view-member="${u.id}" alt="${escapeHtml(u.displayName || u.username)}" class="w-11 h-11 rounded-full object-cover bg-slate-900 shrink-0 cursor-pointer" />""")
rep("""            <img src="${escapeHtml(avatar)}" alt="${escapeHtml(u.displayName || u.username)}" class="w-full h-64 object-cover bg-slate-950 hover:opacity-95 transition" />""", """            <img src="${escapeHtml(avatar)}" data-view-member="${u.id}" alt="${escapeHtml(u.displayName || u.username)}" class="w-full h-64 object-cover bg-slate-950 hover:opacity-95 transition" />""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
