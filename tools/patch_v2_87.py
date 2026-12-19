"""v2.87.0 — จัดการผู้ใช้ทั้งระบบ (บทบาท/สิทธิ์บน Cloud) + อัปเดตไม่ทำให้แคปชัน/ไลฟ์หาย — python3 tools/patch_v2_87.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

# ---------- HTML: ปุ่มในหน้าตั้งค่า + หน้าต่างจัดการผู้ใช้ ----------
rep("""☁️ Cloud: ยังไม่ได้ตั้งค่า (ใช้งานในเครื่อง)</p>""", """☁️ Cloud: ยังไม่ได้ตั้งค่า (ใช้งานในเครื่อง)</p>
          <div id="cloudAdminBox" class="hidden mb-3 flex flex-wrap gap-2">
            <button type="button" id="btnOpenCloudAdmin" class="hidden h-10 px-4 rounded-xl bg-amber-500/90 hover:bg-amber-400 text-slate-900 text-sm font-bold">👑 จัดการผู้ใช้ทั้งระบบ</button>
            <button type="button" id="btnVerifyOwnerEmail" class="hidden h-10 px-4 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold">✉️ ยืนยันอีเมลเจ้าของ</button>
          </div>""")
rep("""  <div id="toast" """, """  <div id="cloudAdminModal" class="hidden fixed inset-0 z-[9000] bg-black/70 flex items-end sm:items-center justify-center sm:p-4">
    <div class="w-full sm:max-w-2xl max-h-[92vh] flex flex-col rounded-t-2xl sm:rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl" style="padding-bottom: env(safe-area-inset-bottom, 0px)">
      <div class="flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-700">
        <div class="min-w-0"><h3 class="text-base font-bold text-white">👑 จัดการผู้ใช้ทั้งระบบ</h3><p id="cloudAdminMyRole" class="text-[11px] text-slate-400 truncate"></p></div>
        <button type="button" id="btnCloseCloudAdmin" class="shrink-0 w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-lg">✕</button>
      </div>
      <div class="px-4 py-2 border-b border-slate-800 flex gap-2">
        <input id="cloudAdminSearch" type="search" autocomplete="off" placeholder="ค้นหาชื่อ หรือ @username" class="flex-1 min-w-0 h-10 px-3 rounded-xl bg-slate-800 border border-slate-700 text-base text-white outline-none focus:border-sky-400">
        <button type="button" id="btnCloudAdminReload" class="shrink-0 h-10 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm">↻ โหลดใหม่</button>
      </div>
      <div id="cloudAdminList" class="flex-1 overflow-y-auto px-3 py-2 space-y-2"></div>
      <details class="px-4 py-2 border-t border-slate-800"><summary class="text-xs text-slate-300 cursor-pointer py-1">📜 บันทึกการแต่งตั้ง (ใคร ทำอะไร เมื่อไหร่)</summary><div id="cloudAdminLog" class="mt-2 max-h-40 overflow-y-auto text-[11px] text-slate-400 space-y-1"></div></details>
    </div>
  </div>
  <div id="toast" """)

# ---------- JS: โมดูล Admin ----------
rep("""        return C.mirrorFriendAction('add', target);
      };
    })();
""", r"""        return C.mirrorFriendAction('add', target);
      };
    })();

    // v2.87.0 YukoCloud Admin — บทบาท/สิทธิ์ทั้งระบบ: roles/{uid} {role, perms?, updatedBy, updatedAt} • adminLog/{id}
    // เจ้าของ = บัญชีอีเมล OWNER_EMAIL ที่ "ยืนยันอีเมลแล้ว" (กฎ Firestore ตรวจเอง ปลอมจากแอปไม่ได้)
    (function () {
      const C = window.YukoCloud;
      if (!C) return;
      const ROLES = { owner: '👑 เจ้าของ', admin: '🛡️ แอดมิน', moderator: '🧹 ผู้ดูแล', member: '👤 สมาชิก', suspended: '⛔ ถูกระงับ' };
      const PERMS = [['post', 'โพสต์ฟีด'], ['comment', 'คอมเมนต์'], ['chat', 'แชท'], ['media', 'ส่งรูป/ไฟล์เสียง'], ['call', 'โทร'], ['live', 'ไลฟ์สด'], ['ai', 'ใช้ยูโกะ AI'], ['manageUsers', 'จัดการผู้ใช้'], ['deleteOthersPosts', 'ลบโพสต์คนอื่น'], ['viewReports', 'ดูรายงาน']];
      const BLOCKED_WHEN_SUSPENDED = ['post', 'comment', 'chat', 'media', 'call', 'live', 'manageUsers', 'deleteOthersPosts', 'viewReports'];
      C.ROLE_LABELS = ROLES;
      C.PERM_LIST = PERMS;
      function defaultCloudPerms(role) {
        const all = {};
        PERMS.forEach(([k]) => { all[k] = true; });
        if (role === 'owner' || role === 'admin') return all;
        const base = { ...all, manageUsers: false, deleteOthersPosts: false, viewReports: false };
        if (role === 'moderator') return { ...base, manageUsers: true, deleteOthersPosts: true, viewReports: true };
        if (role === 'suspended') { BLOCKED_WHEN_SUSPENDED.forEach(k => { base[k] = false; }); }
        return base;
      }
      C.defaultCloudPerms = defaultCloudPerms;
      const me = () => (state.users || []).find(x => x.id === state.currentUserId) || null;
      const myUid = () => { const u = me(); return (C.ready && C.user && u && u.cloudUid === C.user.uid) ? C.user.uid : ''; };
      C.isOwnerAccount = () => Boolean(C.user && String(C.user.email || '').toLowerCase() === OWNER_EMAIL && C.user.emailVerified);
      C.myRole = 'member';
      C.myPerms = defaultCloudPerms('member');
      let roleUnsub = null, roleUid = '', lastRole = '';

      function updateAdminButtons() {
        const box = document.getElementById('cloudAdminBox');
        const bAdm = document.getElementById('btnOpenCloudAdmin');
        const bVer = document.getElementById('btnVerifyOwnerEmail');
        if (!box || !bAdm || !bVer) return;
        const linked = Boolean(myUid());
        const canAdmin = linked && ['owner', 'admin', 'moderator'].includes(C.myRole);
        const needVerify = linked && C.user && String(C.user.email || '').toLowerCase() === OWNER_EMAIL && !C.user.emailVerified;
        bAdm.classList.toggle('hidden', !canAdmin);
        bVer.classList.toggle('hidden', !needVerify);
        box.classList.toggle('hidden', !(canAdmin || needVerify));
      }

      function applyMyRole(data) {
        const owner = C.isOwnerAccount();
        const role = owner ? 'owner' : ((data && ROLES[data.role] && data.role !== 'owner') ? data.role : 'member');
        C.myRole = role;
        const perms = { ...defaultCloudPerms(role), ...((!owner && data && data.perms && typeof data.perms === 'object') ? data.perms : {}) };
        if (role === 'suspended') BLOCKED_WHEN_SUSPENDED.forEach(k => { perms[k] = false; });
        C.myPerms = perms;
        const uid = myUid();
        if (owner && uid && (!data || data.role !== 'owner')) {
          const u = me();
          C.db.collection('roles').doc(uid).set({ role: 'owner', username: (u && u.username) || '', displayName: (u && u.displayName) || '', updatedBy: uid, updatedAt: Date.now() }).catch(() => {});
        }
        if (lastRole && lastRole !== role) {
          if (role === 'suspended') showToast('บัญชีของคุณถูกระงับชั่วคราว — โพสต์ แชท และไลฟ์ไม่ได้ ติดต่อผู้ดูแลระบบค่ะ', 'warn');
          else showToast(`บทบาทของคุณเปลี่ยนเป็น ${ROLES[role]} แล้วค่ะ`, 'info');
        }
        lastRole = role;
        updateAdminButtons();
        try { window.dispatchEvent(new CustomEvent('yukocloud:role', { detail: { role, perms } })); } catch (e) {}
      }

      C.stopRoleSync = function () { if (roleUnsub) { try { roleUnsub(); } catch (e) {} } roleUnsub = null; roleUid = ''; lastRole = ''; applyMyRole(null); };
      C.startRoleSync = async function () {
        const uid = myUid();
        if (!uid) { updateAdminButtons(); return; }
        if (roleUid === uid) return;
        if (roleUnsub) { try { roleUnsub(); } catch (e) {} }
        roleUid = uid;
        try { if (C.user && !C.user.emailVerified) { await C.user.reload(); C.user = C.auth.currentUser || C.user; if (C.user.emailVerified) await C.user.getIdToken(true); } } catch (e) {}
        if (roleUid !== uid) return;
        roleUnsub = C.db.collection('roles').doc(uid).onSnapshot(sn => applyMyRole(sn.exists ? sn.data() : null), () => applyMyRole(null));
      };
      window.addEventListener('yukocloud:linked', () => { C.startRoleSync(); });
      window.addEventListener('yukocloud:auth', () => { if (C.user) C.startRoleSync(); else C.stopRoleSync(); });
      const __signOut2 = C.signOut;
      C.signOut = async function () { C.stopRoleSync(); return __signOut2.apply(this, arguments); };

      // ใช้ทั่วแอป: yukoCan('post') — ไม่ได้ล็อกอิน Cloud = ใช้งานในเครื่องได้ตามเดิม
      window.yukoCan = function (perm) {
        if (!C.ready || !C.user || !myUid()) return true;
        return C.myPerms[perm] !== false;
      };
      const GUARDS = [
        ['#btnPublishFeedPost', 'post', 'โพสต์'],
        ['[data-add-cmt],[data-send-sticker]', 'comment', 'คอมเมนต์'],
        ['#btnOpenLiveStream,#btnOpenVdoPush', 'live', 'ไลฟ์สด']
      ];
      function denyToast(label) {
        showToast(C.myRole === 'suspended' ? 'บัญชีของคุณถูกระงับชั่วคราว ทำรายการนี้ไม่ได้ค่ะ' : `บัญชีนี้ยังไม่มีสิทธิ์${label}ค่ะ (ติดต่อผู้ดูแลระบบ)`, 'warn');
      }
      document.addEventListener('click', (ev) => {
        const t = ev.target;
        if (!t || !t.closest) return;
        for (const [sel, perm, label] of GUARDS) {
          if (t.closest(sel) && !window.yukoCan(perm)) { ev.preventDefault(); ev.stopImmediatePropagation(); denyToast(label); return; }
        }
      }, true);
      document.addEventListener('submit', (ev) => {
        if (ev.target && ev.target.id === 'chatForm' && !window.yukoCan('ai')) { ev.preventDefault(); ev.stopImmediatePropagation(); denyToast('ใช้ยูโกะ AI'); }
      }, true);

      // ---------- ยืนยันอีเมลเจ้าของ ----------
      document.getElementById('btnVerifyOwnerEmail')?.addEventListener('click', async () => {
        if (!C.user) return;
        try {
          await C.user.reload();
          C.user = C.auth.currentUser || C.user;
          if (C.user.emailVerified) {
            await C.user.getIdToken(true);
            roleUid = '';
            await C.startRoleSync();
            showToast('ยืนยันอีเมลเจ้าของแล้ว 👑 เปิด "จัดการผู้ใช้ทั้งระบบ" ได้เลยค่ะ', 'success');
            return;
          }
          await C.user.sendEmailVerification();
          showToast('ส่งลิงก์ยืนยันไปที่อีเมลแล้ว — เปิดอีเมล กดลิงก์ แล้วกลับมากดปุ่มนี้อีกครั้งค่ะ', 'success');
        } catch (e) {
          showToast('ส่งอีเมลยืนยันไม่สำเร็จ: ' + ((e && (e.code || e.message)) || 'ลองใหม่อีกครั้ง'), 'warn');
        }
      });

      // ---------- หน้าต่างจัดการผู้ใช้ ----------
      let roster = [];
      function canSetRole(targetRole, newRole, targetUid) {
        if (targetUid === myUid()) return false;
        if (targetRole === 'owner' || newRole === 'owner') return false;
        if (C.myRole === 'owner') return true;
        if (C.myRole === 'admin') return ['moderator', 'member', 'suspended'].includes(targetRole) && ['moderator', 'member', 'suspended'].includes(newRole);
        if (C.myRole === 'moderator') return ['member', 'suspended'].includes(targetRole) && ['member', 'suspended'].includes(newRole);
        return false;
      }
      const canEditPerms = (targetRole, targetUid) => targetUid !== myUid() && targetRole !== 'owner' && (C.myRole === 'owner' || (C.myRole === 'admin' && targetRole !== 'admin'));

      async function loadRoster() {
        const list = document.getElementById('cloudAdminList');
        if (list) list.innerHTML = '<p class="text-center text-xs text-slate-400 py-6">กำลังโหลดสมาชิกทั้งระบบ...</p>';
        const [us, rs] = await Promise.all([C.db.collection('users').limit(1000).get(), C.db.collection('roles').get()]);
        const roles = {};
        rs.forEach(d => { roles[d.id] = d.data(); });
        roster = [];
        us.forEach(d => {
          const p = d.data() || {};
          const r = roles[d.id] || {};
          const role = ROLES[r.role] ? r.role : 'member';
          roster.push({ uid: d.id, username: p.username || '', displayName: p.displayName || p.username || '(ไม่มีชื่อ)', avatar: p.avatar || '', role, perms: { ...defaultCloudPerms(role), ...(r.perms || {}) }, updatedAt: Number(p.updatedAt || 0) });
        });
        const order = { owner: 0, admin: 1, moderator: 2, member: 3, suspended: 4 };
        roster.sort((a, b) => (order[a.role] - order[b.role]) || String(a.displayName).localeCompare(String(b.displayName), 'th'));
        renderRoster();
        loadAdminLog();
      }

      function renderRoster() {
        const list = document.getElementById('cloudAdminList');
        if (!list) return;
        const q = String(document.getElementById('cloudAdminSearch')?.value || '').trim().toLowerCase().replace(/^@/, '');
        const rows = roster.filter(r => !q || r.displayName.toLowerCase().includes(q) || r.username.toLowerCase().includes(q));
        const mine = myUid();
        document.getElementById('cloudAdminMyRole').textContent = `คุณคือ ${ROLES[C.myRole]} • สมาชิกทั้งหมด ${roster.length} คน`;
        if (!rows.length) { list.innerHTML = '<p class="text-center text-xs text-slate-400 py-6">ไม่พบสมาชิก</p>'; return; }
        list.innerHTML = rows.map(r => {
          const av = r.avatar || makeInitialsAvatar(r.displayName);
          const opts = Object.keys(ROLES).filter(k => k === r.role || canSetRole(r.role, k, r.uid));
          const roleCtl = opts.length > 1
            ? `<select data-adm-role="${escapeHtml(r.uid)}" class="shrink-0 h-10 max-w-[44%] rounded-lg bg-slate-900 border border-slate-600 text-sm text-white px-2">${opts.map(k => `<option value="${k}" ${k === r.role ? 'selected' : ''}>${ROLES[k]}</option>`).join('')}</select>`
            : `<span class="shrink-0 text-xs text-slate-300 px-2">${ROLES[r.role]}${r.uid === mine ? ' (คุณ)' : ''}</span>`;
          const permBox = canEditPerms(r.role, r.uid)
            ? `<details class="mt-2"><summary class="text-[12px] text-sky-300 cursor-pointer py-1">⚙️ สิทธิ์รายคน</summary><div class="grid grid-cols-2 gap-1.5 mt-1">${PERMS.map(([k, lbl]) => `<label class="flex items-center gap-2 text-[12px] text-slate-200 bg-slate-900/70 rounded-lg px-2 py-2"><input type="checkbox" class="w-4 h-4" data-adm-perm="${escapeHtml(r.uid)}" data-perm-key="${k}" ${r.perms[k] !== false ? 'checked' : ''}>${lbl}</label>`).join('')}</div></details>`
            : '';
          return `<div class="rounded-xl bg-slate-800/70 border border-slate-700 p-3"><div class="flex items-center gap-3"><img src="${escapeHtml(av)}" alt="" class="w-10 h-10 rounded-full object-cover shrink-0"><div class="flex-1 min-w-0"><div class="text-sm font-semibold text-white truncate">${escapeHtml(r.displayName)}</div><div class="text-[11px] text-slate-400 truncate">@${escapeHtml(r.username)}</div></div>${roleCtl}</div>${permBox}</div>`;
        }).join('');
      }

      async function saveRole(uid, role, perms) {
        const r = roster.find(x => x.uid === uid);
        if (!r) return;
        const doc = { role, username: r.username, displayName: r.displayName, updatedBy: myUid(), updatedAt: Date.now() };
        if (perms && C.myRole !== 'moderator') doc.perms = perms;
        try {
          await C.db.collection('roles').doc(uid).set(doc);
          const by = me();
          await C.db.collection('adminLog').add({ by: myUid(), byName: (by && by.displayName) || '', target: uid, targetName: r.displayName, role, perms: doc.perms || null, ts: Date.now() }).catch(() => {});
          r.role = role;
          r.perms = { ...defaultCloudPerms(role), ...(doc.perms || {}) };
          showToast(`บันทึกแล้ว: ${r.displayName} → ${ROLES[role]}`, 'success');
        } catch (e) {
          showToast('บันทึกไม่สำเร็จ: ไม่มีสิทธิ์ หรือเน็ตหลุดค่ะ', 'warn');
        }
        renderRoster();
        loadAdminLog();
      }

      async function loadAdminLog() {
        const box = document.getElementById('cloudAdminLog');
        if (!box) return;
        if (!['owner', 'admin'].includes(C.myRole)) { box.innerHTML = '<p>ดูได้เฉพาะเจ้าของและแอดมิน</p>'; return; }
        try {
          const s = await C.db.collection('adminLog').orderBy('ts', 'desc').limit(50).get();
          const rows = [];
          s.forEach(d => { const x = d.data(); rows.push(`<div>${new Date(x.ts).toLocaleString('th-TH')} • <b class="text-slate-200">${escapeHtml(x.byName || '')}</b> ตั้ง <b class="text-slate-200">${escapeHtml(x.targetName || '')}</b> เป็น ${ROLES[x.role] || escapeHtml(x.role)}${x.perms ? ' (ปรับสิทธิ์)' : ''}</div>`); });
          box.innerHTML = rows.join('') || '<p>ยังไม่มีรายการ</p>';
        } catch (e) { box.innerHTML = '<p>โหลดบันทึกไม่ได้</p>'; }
      }

      C.openAdminPanel = async function () {
        if (!myUid() || !['owner', 'admin', 'moderator'].includes(C.myRole)) { showToast('เฉพาะเจ้าของ แอดมิน และผู้ดูแลค่ะ', 'warn'); return; }
        document.getElementById('cloudAdminModal')?.classList.remove('hidden');
        try { await loadRoster(); } catch (e) { const l = document.getElementById('cloudAdminList'); if (l) l.innerHTML = '<p class="text-center text-xs text-amber-300 py-6">โหลดไม่สำเร็จ — ตรวจเน็ต หรือกฎ Firestore ยังไม่ได้อัปเดต</p>'; }
      };
      document.getElementById('btnOpenCloudAdmin')?.addEventListener('click', () => C.openAdminPanel());
      document.getElementById('btnCloseCloudAdmin')?.addEventListener('click', () => document.getElementById('cloudAdminModal')?.classList.add('hidden'));
      document.getElementById('btnCloudAdminReload')?.addEventListener('click', () => loadRoster().catch(() => {}));
      document.getElementById('cloudAdminSearch')?.addEventListener('input', renderRoster);
      document.getElementById('cloudAdminList')?.addEventListener('change', (ev) => {
        const t = ev.target;
        if (!t) return;
        if (t.dataset.admRole) {
          const r = roster.find(x => x.uid === t.dataset.admRole);
          if (!r || t.value === r.role) return;
          if (!canSetRole(r.role, t.value, r.uid)) { t.value = r.role; return; }
          if (!window.confirm(`ตั้ง ${r.displayName} เป็น ${ROLES[t.value]} ใช่ไหมคะ?`)) { t.value = r.role; return; }
          saveRole(r.uid, t.value, C.myRole === 'moderator' ? null : defaultCloudPerms(t.value));
        } else if (t.dataset.admPerm) {
          const r = roster.find(x => x.uid === t.dataset.admPerm);
          if (!r || !canEditPerms(r.role, r.uid)) return;
          saveRole(r.uid, r.role, { ...r.perms, [t.dataset.permKey]: t.checked });
        }
      });
    })();
""")

# ---------- อัปเดตเวอร์ชันใหม่: ไม่เด้งทับตอนไลฟ์/โทร และนับแคปชันโพสต์เป็นงานค้าง ----------
rep("""      const liveModal = document.getElementById('liveVoiceModal');
      if (liveModal && !liveModal.classList.contains('hidden')) {
        items.push('สายคุยสดที่เปิดอยู่');
      }""", """      const liveModal = document.getElementById('liveVoiceModal');
      if (liveModal && !liveModal.classList.contains('hidden')) {
        items.push('สายคุยสดที่เปิดอยู่');
      }
      // v2.87.0 แคปชันโพสต์ / คอมเมนต์ / ไลฟ์สด ก็นับเป็นงานค้าง
      const feedVal = (document.getElementById('feedComposerInput')?.value || '').trim();
      if (feedVal) items.push('แคปชันโพสต์ที่พิมพ์ค้าง');
      if (Array.from(document.querySelectorAll('[id^="cmt_in_"]')).some(el => String(el.value || '').trim())) items.push('คอมเมนต์ที่พิมพ์ค้าง');
      const lsm = document.getElementById('liveStreamModal');
      if (lsm && !lsm.classList.contains('hidden')) items.push('ไลฟ์สดที่กำลังออกอากาศ');""")
rep("""      if (forcePopup || dismissedPopupVersion !== latest) {
        document.getElementById('updatePopupModal').classList.remove('hidden');""", """      const __lsm = document.getElementById('liveStreamModal'); // v2.87.0 กำลังไลฟ์/คุยสด → แสดงแค่แถบเล็ก ไม่เด้งทับ
      const __lvm = document.getElementById('liveVoiceModal');
      const __onAir = (__lsm && !__lsm.classList.contains('hidden')) || (__lvm && !__lvm.classList.contains('hidden'));
      if (!__onAir && (forcePopup || dismissedPopupVersion !== latest)) {
        document.getElementById('updatePopupModal').classList.remove('hidden');""")
rep("""          taskTitleInput: document.getElementById('taskTitleInput')?.value || '',""", """          taskTitleInput: document.getElementById('taskTitleInput')?.value || '',
          feedComposerInput: document.getElementById('feedComposerInput')?.value || '', // v2.87.0""")
rep("""        const hasDraft = payload.chatInput.trim() || payload.taskTitleInput.trim() ||""", """        const hasDraft = payload.chatInput.trim() || payload.taskTitleInput.trim() || payload.feedComposerInput.trim() ||""")
rep("""        if (d.taskTitleInput && document.getElementById('taskTitleInput')) {""", """        if (d.feedComposerInput && document.getElementById('feedComposerInput') && !document.getElementById('feedComposerInput').value) { // v2.87.0
          document.getElementById('feedComposerInput').value = d.feedComposerInput;
          restoredAny = true;
        }
        if (d.taskTitleInput && document.getElementById('taskTitleInput')) {""")

rep("""    const APP_VERSION = '2.86.0';""", """    const APP_VERSION = '2.87.0';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.87.0', date: '2026-12-19', items: ['เจ้าของจัดการผู้ใช้ได้ทั้งระบบ: หน้าตั้งค่า → 👑 จัดการผู้ใช้ทั้งระบบ เห็นสมาชิกทุกคน ค้นหาได้', 'แต่งตั้งบทบาท: แอดมิน / ผู้ดูแล / สมาชิก / ระงับ และเปิด-ปิดสิทธิ์รายคน (โพสต์ คอมเมนต์ แชท ส่งไฟล์ โทร ไลฟ์ ยูโกะ AI จัดการผู้ใช้ ลบโพสต์ ดูรายงาน) มีผลกับเครื่องของคนนั้นทันที', 'บันทึกการแต่งตั้งทุกครั้ง • แอดมินแต่งตั้งได้เฉพาะตำแหน่งที่ต่ำกว่า ไม่มีใครถอดเจ้าของได้', 'อัปเดตเวอร์ชันใหม่: ไม่เด้งหน้าต่างทับตอนไลฟ์สด และเก็บแคปชันโพสต์ที่พิมพ์ค้างไว้ให้หลังอัปเดต'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.87.0')
