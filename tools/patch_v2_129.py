"""v2.129.0 โปรไฟล์ตัวเองสไตล์ Facebook: ภาพรวมเพิ่ม (บ้านเกิด/โซเชียล), เครื่องหมาย, เพื่อน (ดูทั้งหมด), เมนูแก้ไข/ลบโน้ตบนรูป"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.128.0';", "const APP_VERSION = '2.129.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.129.0', date: '2026-12-20', pub: ['หน้าโปรไฟล์ตัวเองใหม่: ภาพรวม (บ้านเกิด/ลิงก์โซเชียล), เครื่องหมาย, เพื่อน พร้อมปุ่มดูทั้งหมด, แตะโน้ตบนรูปเพื่อแก้ไข/ลบ'], items: ['โปรไฟล์ตัวเอง: ฟอร์มข้อมูลเพิ่ม hometown/instagram/tiktok/facebook/website (about.*) • การ์ด เครื่องหมาย (#pfBadgesRow) • การ์ด เพื่อน (#pfFriendsRow, ดูทั้งหมด → openAllMembersModal) • ชีตแก้ไข/ลบโน้ตเมื่อแตะบับเบิล'] },\n")
# ฟอร์ม about
rep("""                <div class="text-[10px] text-slate-400 mb-1">งาน / อาชีพ</div>""", """                <div class="text-[10px] text-slate-400 mb-1">งาน / อาชีพ</div>""")
rep("""              <select id="pfPrivWork" class="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-[11px] text-slate-200 outline-none">""", """              <select id="pfPrivWork" class="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-[11px] text-slate-200 outline-none">""")
# เพิ่มช่องใหม่ก่อนช่องงาน: ใช้ container ใหม่แทรกก่อน 'pfAboutWork' block ผ่าน JS ตอนโหลด (ไม่แตะ HTML เดิม)
rep("      setV('pfAboutWork', about.work || '');", """      setV('pfAboutWork', about.work || '');
      pfEnsureExtraAboutFields(); ['hometown', 'instagram', 'tiktok', 'facebook', 'website'].forEach(k => setV('pfAbout_' + k, about[k] || ''));""")
rep("""        work: (document.getElementById('pfAboutWork')?.value || '').trim(),
        bio: (document.getElementById('pfAboutBio')?.value || '').trim()
      };""", """        work: (document.getElementById('pfAboutWork')?.value || '').trim(),
        bio: (document.getElementById('pfAboutBio')?.value || '').trim()
      };
      ['hometown', 'instagram', 'tiktok', 'facebook', 'website'].forEach(k => { const el = document.getElementById('pfAbout_' + k); if (el) about[k] = el.value.trim().slice(0, 120); });""")
rep("    function populatePfAboutForm() {", """    function pfEnsureExtraAboutFields() {
      if (document.getElementById('pfAbout_hometown')) return;
      const w = document.getElementById('pfAboutWork'); const host = w && w.closest('.grid'); if (!host) return;
      const div = document.createElement('div'); div.className = 'rounded-xl bg-slate-900/75 border border-slate-800 p-2.5 space-y-1.5';
      const f = (k, lbl, ph) => `<div><div class="text-[10px] text-slate-400 mb-1">${lbl}</div><input id="pfAbout_${k}" type="text" maxlength="120" placeholder="${ph}" class="w-full bg-slate-950/70 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white outline-none" /></div>`;
      div.innerHTML = f('hometown', '🏠 บ้านเกิด', 'เช่น Taito-ku, Tokyo, Japan') + f('instagram', '📷 Instagram', 'ชื่อผู้ใช้ เช่น nakano.tempest') + f('tiktok', '🎵 TikTok', 'ชื่อผู้ใช้') + f('facebook', '📘 Facebook', 'ชื่อหรือลิงก์') + f('website', '🔗 เว็บไซต์', 'https://...');
      host.parentNode.insertBefore(div, host.nextSibling);
    }
    function populatePfAboutForm() {""")
# การ์ดใหม่ใน HTML
rep("""        <!-- Highlights Row (Facebook "ไฮไลท์") -->""", """        <!-- Badges + Friends (v2.129.0) -->
        <div class="px-4 py-3 bg-[#242526] border-y border-white/5 space-y-2">
          <h3 class="text-sm font-bold text-white">เครื่องหมาย</h3>
          <div id="pfBadgesRow" class="space-y-2"></div>
        </div>
        <div class="px-4 py-3 bg-[#242526] border-y border-white/5 space-y-2">
          <div class="flex items-center justify-between"><h3 class="text-sm font-bold text-white">เพื่อน</h3><button type="button" id="btnPfFriendsAll" class="text-xs text-[#66b2ff] font-semibold hover:underline">ดูทั้งหมด</button></div>
          <div id="pfFriendsRow" class="grid grid-cols-4 gap-2"></div>
        </div>

        <!-- Highlights Row (Facebook "ไฮไลท์") -->""")
rep("    document.getElementById('btnPfNoteBubble')?.addEventListener('click', () => document.getElementById('btnOpenCreateNote')?.click());", r"""    function renderProfileMore() {
      const cu = (state.users || []).find(x => x.id === state.currentUserId);
      const ov = document.getElementById('pfOverviewRows');
      if (ov && cu) {
        const a = cu.about || {}; const rows = [];
        const ico = (e, t) => `<div class="flex gap-2 items-start"><span>${e}</span><span class="min-w-0 break-words">${t}</span></div>`;
        if (a.location) rows.push(ico('📍', `อาศัยอยู่ที่ <b>${escapeHtml(a.location)}</b>`));
        if (a.hometown) rows.push(ico('🏠', `จาก <b>${escapeHtml(a.hometown)}</b>`));
        if (a.birthday) rows.push(ico('🎂', `เกิด ${escapeHtml(String(a.birthday).slice(0, 4))}`));
        if (a.work) rows.push(ico('💼', escapeHtml(a.work)));
        if (a.instagram) rows.push(ico('📷', escapeHtml(a.instagram)));
        if (a.tiktok) rows.push(ico('🎵', escapeHtml(a.tiktok)));
        if (a.facebook) rows.push(ico('📘', escapeHtml(a.facebook)));
        if (a.website && /^https?:\/\//i.test(a.website)) rows.push(ico('🔗', `<a href="${escapeHtml(a.website)}" target="_blank" rel="noopener noreferrer" class="text-[#66b2ff]">${escapeHtml(a.website.replace(/^https?:\/\//i, ''))}</a>`));
        if (a.bio) rows.push(ico('✨', escapeHtml(a.bio)));
        if (rows.length) ov.innerHTML = rows.join('');
      }
      const bd = document.getElementById('pfBadgesRow');
      if (bd && cu) {
        const list = []; const C0 = window.YukoCloud;
        if (cu.cloudUid && (window.YUKO_VERIFIED || {})[cu.cloudUid]) list.push(['✔️', 'บัญชีทางการที่ยืนยันแล้ว', 'from-sky-500 to-blue-600']);
        if (C0 && C0.myRole === 'owner') list.push(['👑', 'เจ้าของระบบ Yuko OS', 'from-amber-400 to-orange-500']);
        else if (C0 && C0.myRole === 'admin') list.push(['🛡️', 'แอดมิน Yuko OS', 'from-violet-500 to-fuchsia-500']);
        const np = (state.feedPosts || []).filter(p => p.authorId === cu.id).length; const nf = (cu.friends || []).length;
        if (np >= 5) list.push(['⭐', 'ครีเอเตอร์ที่โพสต์อย่างสม่ำเสมอ', 'from-orange-400 to-pink-500']);
        if (nf >= 10) list.push(['🤝', 'มีเพื่อนมากกว่า 10 คน', 'from-emerald-400 to-teal-500']);
        if (cu.emailVerified || cu.verified) list.push(['✉️', 'ยืนยันอีเมลแล้ว', 'from-sky-400 to-cyan-500']);
        bd.innerHTML = list.length ? list.map(([e, t, g]) => `<div class="flex items-center gap-3"><span class="w-11 h-11 rounded-full bg-gradient-to-br ${g} flex items-center justify-center text-lg shrink-0">${e}</span><span class="text-sm text-white font-semibold">${escapeHtml(t)}</span></div>`).join('') : '<div class="text-xs text-slate-400">ยังไม่มีเครื่องหมาย — โพสต์สม่ำเสมอและชวนเพื่อนเพื่อปลดล็อก</div>';
      }
      const fr = document.getElementById('pfFriendsRow');
      if (fr && cu) {
        const fl = (cu.friends || []).map(id => (state.users || []).find(u => u.id === id)).filter(Boolean);
        fl.sort((a, b) => (isUserOnline(b) ? 1 : 0) - (isUserOnline(a) ? 1 : 0));
        const stActive = (typeof getActiveStoriesList === 'function') ? getActiveStoriesList() : [];
        fr.innerHTML = fl.length ? fl.slice(0, 8).map(u => { const on = isUserOnline(u); const hasSt = stActive.some(x => x.authorId === u.id); const n = state.notes && state.notes[u.id];
          return `<div class="flex flex-col items-center gap-1 min-w-0" data-view-member-wrap><div class="relative p-0.5 rounded-full ${hasSt ? 'bg-gradient-to-tr from-sky-400 via-violet-400 to-rose-400' : ''}"><img src="${escapeHtml(u.avatar || (typeof AVATAR_URL !== 'undefined' ? AVATAR_URL : ''))}" data-view-member="${u.id}" class="w-16 h-16 rounded-full object-cover bg-slate-900 border-2 border-[#242526] cursor-pointer" />${on ? '<span class="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#242526]"></span>' : ''}</div><div class="text-[11px] text-white text-center leading-tight line-clamp-2 w-full">${escapeHtml(u.displayName || u.username)}</div>${n ? `<div class="text-[9px] text-sky-300 truncate w-full text-center">💭 ${escapeHtml(n.text)}</div>` : ''}</div>`; }).join('')
          : '<div class="col-span-4 text-xs text-slate-400 py-2">ยังไม่มีเพื่อน — กด "ชวนเพื่อน" หรือสแกน QR เพื่อเพิ่มเพื่อน</div>';
      }
    }
    const _rpfe0 = renderProfileFacebookExtras; renderProfileFacebookExtras = function () { _rpfe0(); try { renderProfileMore(); } catch (e) {} };
    document.getElementById('btnPfFriendsAll')?.addEventListener('click', () => openAllMembersModal('all'));
    document.getElementById('btnPfNoteBubble')?.addEventListener('click', () => {
      const cu = (state.users || []).find(x => x.id === state.currentUserId); const n = cu && state.notes && state.notes[cu.id];
      if (!n) { document.getElementById('btnOpenCreateNote')?.click(); return; }
      let sh = document.getElementById('pfNoteSheet'); if (sh) sh.remove();
      sh = document.createElement('div'); sh.id = 'pfNoteSheet'; sh.className = 'fixed inset-0 z-[9300] bg-black/60 flex items-end justify-center y-sheet'; sh.dataset.sheet = '1';
      sh.innerHTML = `<div class="w-full max-w-md rounded-t-2xl bg-[#242526] p-4 pb-[max(1rem,env(safe-area-inset-bottom))] space-y-1"><div class="mx-auto w-10 h-1 rounded-full bg-white/30 mb-3"></div>
        <button type="button" data-ns="edit" class="w-full flex items-center gap-4 py-3 text-white text-base"><span class="w-11 h-11 rounded-full bg-[#3a3b3c] flex items-center justify-center">✏️</span>แก้ไขคำอธิบายตัวเอง</button>
        <button type="button" data-ns="del" class="w-full flex items-center gap-4 py-3 text-white text-base"><span class="w-11 h-11 rounded-full bg-[#3a3b3c] flex items-center justify-center">🗑️</span>ลบออก</button></div>`;
      document.body.appendChild(sh);
      sh.addEventListener('click', (e) => { const b = e.target.closest('[data-ns]'); if (!b && e.target !== sh) return; sh.remove(); if (!b) return; if (b.dataset.ns === 'edit') document.getElementById('btnOpenCreateNote')?.click(); else document.getElementById('btnClearMyNote')?.click(); });
    });""")
open(path, 'w', encoding='utf-8').write(s)
