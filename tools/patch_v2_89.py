"""v2.89.0 — หน้าแจ้งเตือนแบบกลุ่ม (ใหม่/วันนี้/ก่อนหน้านี้) + เมนู ••• + ขอสิทธิ์แจ้งเตือนตอนเริ่มใช้ + คำทักทายแชทใช้ชื่อปัจจุบัน — python3 tools/patch_v2_89.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

# 1) grouped notification list
start_anchor = "      const filtered = items.filter(n => _nfActiveFilter === 'all' || n.type === _nfActiveFilter);\n"
end_anchor = "\n      if (!parts.length) {\n        listEl.innerHTML = `<div class=\"rounded-2xl bg-[#242526] border border-white/10 py-12 px-4 text-center space-y-2\">"
assert s.count(start_anchor) == 1 and s.count(end_anchor) == 1
a = s.index(start_anchor); b = s.index(end_anchor)
assert a < b and b - a < 3000
new_block = r"""      const filtered = items.filter(n => _nfActiveFilter === 'all' || n.type === _nfActiveFilter);
      // v2.89.0 จัดกลุ่ม ใหม่ / วันนี้ / ก่อนหน้านี้ + ป้ายประเภทบนรูป + เวลาแบบสั้น + เมนู •••
      const badgeMap = {
        friend: ['👥', 'bg-[#0866FF]'], tag: ['🏷️', 'bg-amber-500'], comment: ['💬', 'bg-emerald-500'],
        system: ['🚀', 'bg-violet-500'], like: ['👍', 'bg-[#0866FF]'], love: ['❤️', 'bg-rose-500'],
        live: ['🔴', 'bg-red-600'], chat: ['✉️', 'bg-sky-500'], call: ['📞', 'bg-emerald-600']
      };
      const nowTs = Date.now();
      const dayStart = new Date(); dayStart.setHours(0, 0, 0, 0);
      const groups = { neu: [], today: [], older: [] };
      filtered.forEach(n => {
        const ts = Number(n.ts || 0);
        if (!n.read && nowTs - ts < 6 * 3600 * 1000) groups.neu.push(n);
        else if (ts >= dayStart.getTime()) groups.today.push(n);
        else groups.older.push(n);
      });
      const renderNf = (n) => {
        const av = n.fromAvatar || (typeof makeInitialsAvatar === 'function' ? makeInitialsAvatar(n.fromName || 'Y') : '');
        const bd = badgeMap[n.reaction] || badgeMap[n.type] || ['🔔', 'bg-slate-500'];
        const tStr = typeof nfRelTime === 'function' ? nfRelTime(n.ts) : '';
        const nm = String(n.fromName || '').trim();
        const title = String(n.title || '');
        const titleHtml = nm && title.startsWith(nm) ? `<b class="text-white">${escapeHtml(nm)}</b>${escapeHtml(title.slice(nm.length))}` : `<span class="font-semibold text-white">${escapeHtml(title)}</span>`;
        return `
          <div data-nf-read="${n.id}" data-nf-type="${n.type}" data-nf-from="${n.fromId || ''}" class="nf-item relative flex items-start gap-3 px-3 py-2.5 rounded-2xl cursor-pointer transition ${n.read ? 'hover:bg-white/5' : 'bg-[#263951]/45 hover:bg-[#263951]/60'}">
            <div class="relative shrink-0">
              <img src="${escapeHtml(av)}" class="w-14 h-14 rounded-full object-cover bg-slate-900" />
              <span class="absolute -bottom-0.5 -right-0.5 w-6 h-6 rounded-full ${bd[1]} border-2 border-[#18191a] flex items-center justify-center text-[11px] leading-none">${bd[0]}</span>
            </div>
            <div class="min-w-0 flex-1 pt-0.5">
              <div class="text-[13px] text-slate-200 leading-snug">${titleHtml}${n.body ? ` <span class="text-slate-300">${escapeHtml(n.body)}</span>` : ''}</div>
              <div class="text-[11px] mt-1 ${n.read ? 'text-slate-400' : 'text-[#66b2ff] font-semibold'}">${tStr}</div>
            </div>
            <div class="flex flex-col items-center gap-2 shrink-0">
              <button type="button" data-nf-more="${n.id}" class="w-8 h-8 rounded-full hover:bg-white/10 text-slate-300 text-base leading-none" aria-label="ตัวเลือก">•••</button>
              ${!n.read ? '<span class="w-2.5 h-2.5 rounded-full bg-[#0866FF]"></span>' : ''}
            </div>
            <div data-nf-menu="${n.id}" class="hidden absolute right-3 top-11 z-20 w-48 rounded-xl bg-[#242526] border border-white/10 shadow-2xl p-1 text-[12px]">
              <button type="button" data-nf-act="${n.read ? 'unread' : 'read'}:${n.id}" class="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 text-slate-100">${n.read ? '✉️ ทำเครื่องหมายว่ายังไม่อ่าน' : '✓ ทำเครื่องหมายว่าอ่านแล้ว'}</button>
              <button type="button" data-nf-act="del:${n.id}" class="w-full text-left px-3 py-2 rounded-lg hover:bg-white/10 text-rose-300">🗑️ ลบการแจ้งเตือนนี้</button>
            </div>
          </div>`;
      };
      [['neu', 'ใหม่'], ['today', 'วันนี้'], ['older', 'ก่อนหน้านี้']].forEach(([k, label]) => {
        if (!groups[k].length) return;
        parts.push(`<div class="nf-group-h text-[15px] font-bold text-white px-1 pt-2">${label}</div>`);
        groups[k].forEach(n => parts.push(renderNf(n)));
      });
"""
s = s[:a] + new_block + s[b:]

# 2) menu handlers
rep("""      listEl.querySelectorAll('[data-nf-profile]').forEach(el => {
        el.addEventListener('click', () => {
          if (typeof openMemberProfile === 'function') openMemberProfile(el.dataset.nfProfile);""",
"""      listEl.querySelectorAll('[data-nf-more]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const id = btn.dataset.nfMore;
          listEl.querySelectorAll('[data-nf-menu]').forEach(m => { if (m.dataset.nfMenu !== id) m.classList.add('hidden'); });
          listEl.querySelector(`[data-nf-menu="${id}"]`)?.classList.toggle('hidden');
        });
      });
      listEl.querySelectorAll('[data-nf-menu]').forEach(m => m.addEventListener('click', e => e.stopPropagation()));
      listEl.querySelectorAll('[data-nf-act]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const [act, id] = btn.dataset.nfAct.split(':');
          const arr = Array.isArray(state.appNotifications) ? state.appNotifications : [];
          const i = arr.findIndex(x => x && x.id === id);
          if (i < 0) return;
          if (act === 'del') { arr.splice(i, 1); showToast('ลบการแจ้งเตือนแล้วค่ะ', 'success'); }
          else arr[i].read = act === 'read';
          saveState();
          updateNotifBadge();
          renderNotificationsTab();
        });
      });
      listEl.querySelectorAll('[data-nf-profile]').forEach(el => {
        el.addEventListener('click', () => {
          if (typeof openMemberProfile === 'function') openMemberProfile(el.dataset.nfProfile);""")

# 3) relative time + first-use permission prompt
rep("""    document.getElementById('btnNotifOpenSettings')?.addEventListener('click', () => switchTab('settings'));
    updateNotifBadge();
""", """    document.getElementById('btnNotifOpenSettings')?.addEventListener('click', () => switchTab('settings'));
    updateNotifBadge();

    // v2.89.0 เวลาแบบสั้น (เมื่อสักครู่ / 5 นาที / 2 ชม. / 3 วัน / วันที่)
    function nfRelTime(ts) {
      const t = Number(ts || 0); if (!t) return '';
      const d = Math.max(0, Date.now() - t), m = Math.floor(d / 60000);
      if (m < 1) return 'เมื่อสักครู่';
      if (m < 60) return m + ' นาที';
      const h = Math.floor(m / 60); if (h < 24) return h + ' ชม.';
      const dd = Math.floor(h / 24); if (dd < 7) return dd + ' วัน';
      if (dd < 35) return Math.floor(dd / 7) + ' สัปดาห์';
      return new Date(t).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: '2-digit' });
    }

    // v2.89.0 ขอสิทธิ์แจ้งเตือนเมื่อเริ่มใช้งาน (ต้องให้ผู้ใช้กดเอง — iOS บังคับ) ถามซ้ำได้สูงสุด 3 ครั้ง ห่างกัน 3 วัน
    function maybeAskNotifPermission() {
      try {
        if (typeof Notification === 'undefined' || Notification.permission !== 'default') return;
        if (!state || !state.currentUserId) return;
        if (document.getElementById('notifAskSheet')) return;
        const rec = JSON.parse(localStorage.getItem('yuko_notif_ask_v1') || '{}');
        if ((rec.n || 0) >= 3 || (rec.ts && Date.now() - rec.ts < 3 * 86400000)) return;
        const busy = ['liveStreamModal', 'liveVoiceModal', 'forceRenameModal'].some(id => { const el = document.getElementById(id); return el && !el.classList.contains('hidden'); });
        if (busy) return;
        const el = document.createElement('div');
        el.id = 'notifAskSheet';
        el.className = 'fixed inset-x-0 mx-auto z-[90] w-[min(420px,92vw)] rounded-2xl bg-[#242526] border border-white/10 shadow-2xl p-4 animate-in';
        el.style.bottom = 'calc(env(safe-area-inset-bottom, 0px) + 88px)';
        el.innerHTML = `<div class="flex items-start gap-3">
            <div class="w-11 h-11 rounded-full bg-[#0866FF]/20 flex items-center justify-center text-2xl shrink-0">🔔</div>
            <div class="min-w-0 flex-1">
              <div class="text-sm font-bold text-white">เปิดการแจ้งเตือนไหมคะ?</div>
              <div class="text-[12px] text-slate-300 mt-0.5 leading-snug">จะได้ไม่พลาดข้อความ สายเรียกเข้า คำขอเป็นเพื่อน และไลฟ์สดของเพื่อน</div>
            </div></div>
          <div class="flex gap-2 mt-3">
            <button type="button" id="btnNotifAskLater" class="flex-1 py-2 rounded-xl bg-[#3a3b3c] text-slate-200 text-[13px] font-semibold">ไว้ทีหลัง</button>
            <button type="button" id="btnNotifAskYes" class="flex-1 py-2 rounded-xl bg-[#0866FF] text-white text-[13px] font-bold">เปิดแจ้งเตือน</button>
          </div>`;
        document.body.appendChild(el);
        const done = () => { localStorage.setItem('yuko_notif_ask_v1', JSON.stringify({ n: (rec.n || 0) + 1, ts: Date.now() })); el.remove(); };
        el.querySelector('#btnNotifAskLater').addEventListener('click', done);
        el.querySelector('#btnNotifAskYes').addEventListener('click', () => { done(); if (typeof requestBackgroundPermission === 'function') requestBackgroundPermission(); });
      } catch (e) {}
    }
    setTimeout(maybeAskNotifPermission, 6000);
""")

# 4) welcome greeting uses current name
rep("""    function renderChat() {
      const box = document.getElementById('chatMessages');
      box.innerHTML = state.chat.map(m => {""", """    function renderChat() {
      const box = document.getElementById('chatMessages');
      const curNm = String((state.settings && state.settings.userName) || ((state.users || []).find(x => x.id === state.currentUserId) || {}).displayName || '').trim(); // v2.89.0
      box.innerHTML = state.chat.map(m0 => {
        const m = (m0 && String(m0.id || '').startsWith('m_init_') && curNm) ? Object.assign({}, m0, { text: String(m0.text || '').replace(/^สวัสดีค่ะ [^!]*!/, 'สวัสดีค่ะ ' + curNm + '!') }) : m0;""")

# 5) comments: avatar + relative time
rep("""          return `<div class="rounded-xl bg-slate-950/65 px-3 py-2 text-[11px] border border-slate-800/70"><span class="font-bold text-sky-300">${escapeHtml(c.author)}</span> ${c.sticker ? '' : ': '}${cBody}${cImg}</div>`;""",
"""          // v2.89.0 รูปโปรไฟล์คนคอมเมนต์ + เวลาแบบสั้น
          const cUser = (state.users || []).find(u => (c.authorId && u.id === c.authorId)) || (state.users || []).find(u => u.displayName === c.author);
          const cAv = (cUser && cUser.avatar) || (typeof makeInitialsAvatar === 'function' ? makeInitialsAvatar(c.author || '?') : '');
          const cT = c.ts && typeof nfRelTime === 'function' ? nfRelTime(c.ts) : '';
          return `<div class="flex items-start gap-2"><img src="${escapeHtml(cAv)}" ${cUser ? `data-view-member="${cUser.id}"` : ''} class="w-8 h-8 rounded-full object-cover bg-slate-900 shrink-0 cursor-pointer" alt="" /><div class="min-w-0"><div class="rounded-2xl bg-slate-950/65 px-3 py-2 text-[12px] border border-slate-800/70"><div class="font-bold text-sky-300 leading-tight">${escapeHtml(c.author)}</div>${cBody}${cImg}</div>${cT ? `<div class="text-[10px] text-slate-400 px-2 mt-0.5">${cT}</div>` : ''}</div></div>`;""")
rep("""          post.comments.push({ author: cu ? cu.displayName : 'ผู้มาเยือน', text: txt, image: img || undefined, ts: Date.now() });""",
    """          post.comments.push({ author: cu ? cu.displayName : 'ผู้มาเยือน', authorId: cu ? cu.id : '', text: txt, image: img || undefined, ts: Date.now() });""")

# 6) feed: newest first
rep("""        return { ...p, _rankScore: recencyScore + boost, _affinityReason: reason, _feedTier: isFriendOrMine ? 'friend' : 'discovery' };
      }).sort((a, b) => b._rankScore - a._rankScore);""",
"""        return { ...p, _rankScore: recencyScore + boost, _affinityReason: reason, _feedTier: isFriendOrMine ? 'friend' : 'discovery' };
      }).sort((a, b) => (Number(b.ts || 0) - Number(a.ts || 0)) || (b._rankScore - a._rankScore)); // v2.89.0 ข่าวใหม่อยู่บนสุดเสมอ""")

# 7) feed re-render keeps typed comments + auto refresh that never interrupts typing / live
rep("""        const y = window.scrollY;
        try { _renderFeedPostsImpl(); }""", """        const y = window.scrollY;
        // v2.89.0 เก็บข้อความคอมเมนต์ที่พิมพ์ค้าง + ตำแหน่งเคอร์เซอร์ ไม่ให้หายตอนฟีดรีเฟรช
        const __keep = {}; let __focus = null;
        document.querySelectorAll('#feedPostsList input[id^="cmt_in_"]').forEach(el => { if (el.value) __keep[el.id] = el.value; });
        const __ae = document.activeElement;
        if (__ae && __ae.id && __ae.id.startsWith('cmt_in_')) __focus = { id: __ae.id, s: __ae.selectionStart, e: __ae.selectionEnd };
        try { _renderFeedPostsImpl(); }"""); rep("""        if (Math.abs(window.scrollY - y) > 4) window.scrollTo(0, y);
      });
    }
    let activeFeedFilter = 'all';""", """        {
          Object.keys(__keep).forEach(id => { const el = document.getElementById(id); if (el && !el.value) el.value = __keep[id]; });
          if (__focus) { const el = document.getElementById(__focus.id); if (el) { try { el.focus({ preventScroll: true }); el.setSelectionRange(__focus.s, __focus.e); } catch (e) {} } }
        }
        if (Math.abs(window.scrollY - y) > 4) window.scrollTo(0, y);
      });
    }
    let activeFeedFilter = 'all';""")
rep("""    setTimeout(maybeAskNotifPermission, 6000);
""", """    setTimeout(maybeAskNotifPermission, 6000);

    // v2.89.0 ฟีดอัปเดตเวลา/ลำดับอัตโนมัติทุก 60 วิ — ข้ามถ้ากำลังพิมพ์ เปิดไลฟ์/คอล หรือแท็บไม่ได้แสดง
    function feedAutoRefreshTick() {
      try {
        if (document.hidden) return;
        const home = document.getElementById('tab-home');
        if (!home || home.classList.contains('hidden')) return;
        const ae = document.activeElement;
        if (ae && (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.isContentEditable)) return;
        const busy = ['liveStreamModal', 'liveVoiceModal'].some(id => { const el = document.getElementById(id); return el && !el.classList.contains('hidden'); });
        if (busy) return;
        if (document.querySelector('#feedPostsList input[id^="cmt_in_"]') && Array.from(document.querySelectorAll('#feedPostsList input[id^="cmt_in_"]')).some(el => el.value)) return;
        if (typeof renderFeedPosts === 'function') renderFeedPosts();
        const nt = document.getElementById('tab-notifications');
        if (nt && !nt.classList.contains('hidden') && typeof renderNotificationsTab === 'function') renderNotificationsTab();
      } catch (e) {}
    }
    setInterval(feedAutoRefreshTick, 60000);
""")

rep("""    const APP_VERSION = '2.88.4';""", """    const APP_VERSION = '2.89.0';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.89.0', date: '2026-12-20', items: ['หน้าแจ้งเตือนโฉมใหม่: แบ่งกลุ่ม "ใหม่ / วันนี้ / ก่อนหน้านี้", รูปใหญ่พร้อมป้ายประเภทสีบนรูป, ชื่อตัวหนา, เวลาแบบสั้น (5 นาที, 2 ชม.), ปุ่ม ••• ทำเครื่องหมายอ่านแล้ว/ยังไม่อ่าน/ลบ', 'ขอสิทธิ์แจ้งเตือนเมื่อเริ่มใช้งาน (กล่องถามด้านล่าง — กด "เปิดแจ้งเตือน" เพื่ออนุญาต)', 'แก้คำทักทายในแชทยูโกะให้ใช้ชื่อปัจจุบันของผู้ใช้เสมอ', 'คอมเมนต์มีรูปโปรไฟล์คนคอมเมนต์ + เวลาแบบ 5 นาที/2 ชม./3 วัน', 'ฟีดเรียงข่าวใหม่ล่าสุดไว้บนสุดเสมอ และรีเฟรชเองทุก 60 วิ โดยไม่รีเฟรชขณะพิมพ์ ไลฟ์สด หรือคุยสาย (ข้อความคอมเมนต์ที่พิมพ์ค้างไม่หาย)'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.89.0')
