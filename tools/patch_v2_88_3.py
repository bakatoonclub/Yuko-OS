"""v2.88.3 — เจ้าของสั่ง "ขอให้เปลี่ยนชื่อ/ยูสเซอร์เนม/รูป" รายคน + กันชื่อเลียนแบบเจ้าของ — python3 tools/patch_v2_88_3.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

# ---------- HTML: หน้าบังคับเปลี่ยนโปรไฟล์ ----------
rep("""  <div id="cloudAdminModal" """, """  <div id="forceRenameModal" class="hidden fixed inset-0 z-[9500] bg-black/80 flex items-end sm:items-center justify-center sm:p-4">
    <div class="w-full sm:max-w-md max-h-[94vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-slate-900 border border-amber-400/40 shadow-2xl p-5 space-y-3" style="padding-bottom: calc(env(safe-area-inset-bottom, 0px) + 20px)">
      <h3 class="text-lg font-bold text-white">🔁 กรุณาตั้งชื่อและรูปโปรไฟล์ใหม่</h3>
      <p class="text-[13px] text-slate-300">ผู้ดูแลระบบขอให้บัญชีนี้เปลี่ยน <b>ชื่อ</b>, <b>ชื่อผู้ใช้ (@username)</b> และ <b>รูปโปรไฟล์</b> เพื่อไม่ให้ซ้ำหรือสับสนกับบัญชีอื่น ข้อมูลอื่นของคุณยังอยู่ครบ</p>
      <label class="block text-xs text-slate-300">ชื่อที่แสดง<input id="frName" type="text" maxlength="40" autocomplete="off" class="mt-1 w-full h-11 px-3 rounded-xl bg-slate-800 border border-slate-600 text-base text-white outline-none focus:border-sky-400"></label>
      <label class="block text-xs text-slate-300">ชื่อผู้ใช้ (ภาษาอังกฤษตัวเล็ก ตัวเลข . _ 3–20 ตัว)<input id="frUsername" type="text" maxlength="20" autocomplete="off" autocapitalize="none" class="mt-1 w-full h-11 px-3 rounded-xl bg-slate-800 border border-slate-600 text-base text-white outline-none focus:border-sky-400"></label>
      <div class="flex items-center gap-3">
        <img id="frAvatarPreview" src="" alt="" class="w-16 h-16 rounded-full object-cover bg-slate-800 border border-slate-600">
        <label class="flex-1 h-11 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-sm text-white flex items-center justify-center cursor-pointer">📷 เลือกรูปโปรไฟล์ใหม่<input id="frAvatarFile" type="file" accept="image/*" class="hidden"></label>
      </div>
      <p id="frMsg" class="text-[12px] text-amber-300 min-h-[1em]"></p>
      <button type="button" id="btnFrSave" class="w-full h-12 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold">บันทึกโปรไฟล์ใหม่</button>
    </div>
  </div>
  <div id="cloudAdminModal" """)

# ---------- โปรไฟล์: renamedAt ----------
rep("""          bioUpdatedAt: Number(u.bioUpdatedAt || 0),""", """          bioUpdatedAt: Number(u.bioUpdatedAt || 0),
          renamedAt: Number(u.renamedAt || 0), // v2.88.3""")

# ---------- Admin: ปุ่มขอให้เปลี่ยน + ป้ายเตือน ----------
rep("""          roster.push({ uid: d.id, username: p.username || '', displayName: p.displayName || p.username || '(ไม่มีชื่อ)', avatar: p.avatar || '', role, perms: { ...defaultCloudPerms(role), ...(r.perms || {}) }, updatedAt: Number(p.updatedAt || 0) });""",
    """          roster.push({ uid: d.id, username: p.username || '', displayName: p.displayName || p.username || '(ไม่มีชื่อ)', avatar: p.avatar || '', role, perms: { ...defaultCloudPerms(role), ...(r.perms || {}) }, updatedAt: Number(p.updatedAt || 0), mustRenameAt: Number(r.mustRenameAt || 0), renamedAt: Number(p.renamedAt || 0) });""")
rep("""          return `<div class="rounded-xl bg-slate-800/70 border border-slate-700 p-3"><div class="flex items-center gap-3"><img src="${escapeHtml(av)}" alt="" class="w-10 h-10 rounded-full object-cover shrink-0"><div class="flex-1 min-w-0"><div class="text-sm font-semibold text-white truncate">${escapeHtml(r.displayName)}</div><div class="text-[11px] text-slate-400 truncate">@${escapeHtml(r.username)}</div></div>${roleCtl}</div>${permBox}</div>`;""",
    """          const pending = r.mustRenameAt && r.mustRenameAt > r.renamedAt;
          const lookalike = r.role !== 'owner' && C.isReservedName(r.displayName, r.username);
          const tags = (lookalike ? '<span class="inline-block mt-1 mr-1 px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-200 text-[10px]">⚠️ ชื่อคล้ายเจ้าของ</span>' : '') + (pending ? '<span class="inline-block mt-1 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-200 text-[10px]">⏳ รอเจ้าของบัญชีเปลี่ยนชื่อ/รูป</span>' : '');
          const renameBtn = (r.uid !== mine && r.role !== 'owner' && (C.myRole === 'owner' || (C.myRole === 'admin' && r.role !== 'admin')))
            ? `<button type="button" data-adm-rename="${escapeHtml(r.uid)}" class="mt-2 w-full h-9 rounded-lg bg-slate-900 hover:bg-slate-700 border border-slate-600 text-[12px] text-amber-200">🔁 ขอให้เปลี่ยนชื่อ / ยูสเซอร์เนม / รูปโปรไฟล์</button>` : '';
          return `<div class="rounded-xl bg-slate-800/70 border ${lookalike ? 'border-rose-500/60' : 'border-slate-700'} p-3"><div class="flex items-center gap-3"><img src="${escapeHtml(av)}" alt="" class="w-10 h-10 rounded-full object-cover shrink-0"><div class="flex-1 min-w-0"><div class="text-sm font-semibold text-white truncate">${escapeHtml(r.displayName)}</div><div class="text-[11px] text-slate-400 truncate">@${escapeHtml(r.username)}</div>${tags}</div>${roleCtl}</div>${permBox}${renameBtn}</div>`;""")
rep("""      document.getElementById('cloudAdminList')?.addEventListener('change', (ev) => {""", """      document.getElementById('cloudAdminList')?.addEventListener('click', async (ev) => {
        const b = ev.target && ev.target.closest ? ev.target.closest('[data-adm-rename]') : null;
        if (!b) return;
        const r = roster.find(x => x.uid === b.dataset.admRename);
        if (!r || !window.confirm(`ขอให้ ${r.displayName} (@${r.username}) เปลี่ยนชื่อ ยูสเซอร์เนม และรูปโปรไฟล์ใหม่?\\nเครื่องของเขาจะขึ้นหน้าให้ตั้งใหม่ทันทีที่เปิดแอป`)) return;
        try {
          const now = Date.now();
          await C.db.collection('roles').doc(r.uid).set({ role: r.role, username: r.username, displayName: r.displayName, mustRenameAt: now, updatedBy: myUid(), updatedAt: now }, { merge: true });
          const by = me();
          await C.db.collection('adminLog').add({ by: myUid(), byName: (by && by.displayName) || '', target: r.uid, targetName: r.displayName, role: r.role, action: 'rename', perms: null, ts: now }).catch(() => {});
          r.mustRenameAt = now;
          showToast(`ส่งคำขอให้ ${r.displayName} เปลี่ยนชื่อและรูปแล้ว`, 'success');
        } catch (e) { showToast('ส่งคำขอไม่สำเร็จ: ไม่มีสิทธิ์ หรือเน็ตหลุดค่ะ', 'warn'); }
        renderRoster(); loadAdminLog();
      });
      document.getElementById('cloudAdminList')?.addEventListener('change', (ev) => {""")
rep("""rows.push(`<div>${new Date(x.ts).toLocaleString('th-TH')} • <b class="text-slate-200">${escapeHtml(x.byName || '')}</b> ตั้ง <b class="text-slate-200">${escapeHtml(x.targetName || '')}</b> เป็น ${ROLES[x.role] || escapeHtml(x.role)}${x.perms ? ' (ปรับสิทธิ์)' : ''}</div>`);""",
    """rows.push(x.action === 'rename'
            ? `<div>${new Date(x.ts).toLocaleString('th-TH')} • <b class="text-slate-200">${escapeHtml(x.byName || '')}</b> ขอให้ <b class="text-slate-200">${escapeHtml(x.targetName || '')}</b> เปลี่ยนชื่อ/รูป</div>`
            : `<div>${new Date(x.ts).toLocaleString('th-TH')} • <b class="text-slate-200">${escapeHtml(x.byName || '')}</b> ตั้ง <b class="text-slate-200">${escapeHtml(x.targetName || '')}</b> เป็น ${ROLES[x.role] || escapeHtml(x.role)}${x.perms ? ' (ปรับสิทธิ์)' : ''}</div>`);""")

# ---------- ชื่อสงวน + หน้าบังคับเปลี่ยน (ฝั่งผู้ใช้) ----------
rep("""      C.isOwnerAccount = () =>""", """      // v2.88.3 ชื่อ/ยูสเซอร์เนมที่สงวนไว้ให้เจ้าของแพลตฟอร์ม
      const RESERVED_NAME_PARTS = ['พี่แบงค์', 'แบงค์', 'nakano', 'tabasa', 'แอดมิน', 'เจ้าของ', 'yuko os'];
      const RESERVED_USERNAMES = ['bank', 'nakanochan', 'admin', 'owner', 'yuko', 'yukoos', 'root', 'support'];
      C.isReservedName = function (displayName, username) {
        const dn = String(displayName || '').toLowerCase().replace(/\\s+/g, ' ').trim();
        const un = String(username || '').toLowerCase().trim();
        return RESERVED_NAME_PARTS.some(w => dn.includes(w)) || RESERVED_USERNAMES.includes(un) || /^nakano/.test(un);
      };
      const isOwnerLocal = (u) => Boolean(u && String(u.email || '').toLowerCase() === OWNER_EMAIL);
      let frAvatar = '';
      function openForceRename() {
        const u = me();
        const m = document.getElementById('forceRenameModal');
        if (!u || !m || !m.classList.contains('hidden')) return;
        document.getElementById('frName').value = C.isReservedName(u.displayName, '') ? '' : (u.displayName || '');
        document.getElementById('frUsername').value = C.isReservedName('', u.username) ? '' : (u.username || '');
        frAvatar = '';
        document.getElementById('frAvatarPreview').src = makeInitialsAvatar(u.displayName || '?');
        document.getElementById('frMsg').textContent = '';
        m.classList.remove('hidden');
      }
      C.openForceRename = openForceRename;
      document.getElementById('frAvatarFile')?.addEventListener('change', async (ev) => {
        const f = ev.target.files && ev.target.files[0];
        if (!f) return;
        try { frAvatar = await compressImageFile(f, 320, 0.82); document.getElementById('frAvatarPreview').src = frAvatar; }
        catch (e) { document.getElementById('frMsg').textContent = 'อ่านรูปไม่สำเร็จ ลองรูปอื่นค่ะ'; }
      });
      document.getElementById('btnFrSave')?.addEventListener('click', async () => {
        const u = me();
        const msgEl = document.getElementById('frMsg');
        const name = String(document.getElementById('frName').value || '').trim();
        const un = String(document.getElementById('frUsername').value || '').trim().toLowerCase().replace(/^@/, '');
        if (name.length < 2) { msgEl.textContent = 'กรอกชื่อที่แสดง (อย่างน้อย 2 ตัวอักษร)'; return; }
        if (!/^[a-z0-9._]{3,20}$/.test(un)) { msgEl.textContent = 'ชื่อผู้ใช้ใช้ได้เฉพาะ a-z 0-9 . _ ยาว 3–20 ตัว'; return; }
        if (C.isReservedName(name, un)) { msgEl.textContent = 'ชื่อหรือชื่อผู้ใช้นี้สงวนไว้ให้ผู้ดูแลระบบ กรุณาตั้งชื่ออื่น'; return; }
        if (!frAvatar) { msgEl.textContent = 'กรุณาเลือกรูปโปรไฟล์ใหม่'; return; }
        if (!u) return;
        msgEl.textContent = 'กำลังบันทึก...';
        const uid = myUid();
        const oldUn = String(u.username || '').toLowerCase();
        if (un !== oldUn) {
          if ((state.users || []).some(x => x.id !== u.id && String(x.username || '').toLowerCase() === un && x.cloudUid !== uid)) { msgEl.textContent = `@${un} มีคนใช้แล้ว`; return; }
          if (uid) {
            try {
              const ref = C.db.collection('usernames').doc(un);
              const sn = await ref.get();
              if (sn.exists && sn.data().uid !== uid) { msgEl.textContent = `@${un} มีคนใช้แล้ว`; return; }
              if (!sn.exists) await ref.set({ uid, ts: Date.now() });
              if (oldUn) await C.db.collection('usernames').doc(oldUn).delete().catch(() => {});
            } catch (e) { msgEl.textContent = 'ตรวจชื่อผู้ใช้ไม่สำเร็จ ลองใหม่อีกครั้ง'; return; }
          }
          u.username = un;
        }
        applyPermanentDisplayName(name, name, u);
        u.avatar = frAvatar;
        if (state.settings) state.settings.userAvatar = frAvatar;
        u.renamedAt = Date.now();
        try { saveState(); } catch (e) {}
        if (typeof saveMemberRegistry === 'function') saveMemberRegistry();
        try { if (C.pushNow) await C.pushNow(); } catch (e) {}
        document.getElementById('forceRenameModal').classList.add('hidden');
        ['renderAvatars', 'renderProfileTimeline', 'renderMenuHub', 'syncSettingsForm', 'renderFeedPosts'].forEach(fn => { try { if (typeof window[fn] === 'function') window[fn](); } catch (e) {} });
        showToast('บันทึกโปรไฟล์ใหม่แล้ว ขอบคุณค่ะ 🙏', 'success');
      });
      // กันสมัครด้วยชื่อเลียนแบบเจ้าของ (ยกเว้นอีเมลเจ้าของ)
      document.addEventListener('submit', (ev) => {
        if (!ev.target || ev.target.id !== 'registerForm') return;
        const em = String(document.getElementById('regEmail')?.value || '').trim().toLowerCase();
        const dn = document.getElementById('regDisplayName')?.value || '';
        const un = document.getElementById('regUsername')?.value || '';
        if (em !== OWNER_EMAIL && C.isReservedName(dn, un)) {
          ev.preventDefault(); ev.stopImmediatePropagation();
          if (typeof showAuthFeedback === 'function') showAuthFeedback('ชื่อหรือชื่อผู้ใช้นี้สงวนไว้ให้ผู้ดูแลระบบ กรุณาตั้งชื่ออื่นค่ะ', 'warn');
          showToast('ชื่อนี้สงวนไว้ให้ผู้ดูแลระบบ กรุณาตั้งชื่ออื่นค่ะ', 'warn');
        }
      }, true);
      C.isOwnerAccount = () =>""")
rep("""        if (lastRole && lastRole !== role) {""", """        const __u = me();
        if (!owner && !isOwnerLocal(__u) && __u && data && Number(data.mustRenameAt || 0) > Number(__u.renamedAt || 0)) setTimeout(openForceRename, 300); // v2.88.3
        if (lastRole && lastRole !== role) {""")

rep("""    const APP_VERSION = '2.88.2';""", """    const APP_VERSION = '2.88.3';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.88.3', date: '2026-12-19', items: ['หน้า "จัดการผู้ใช้ทั้งระบบ": ปุ่ม 🔁 ขอให้เปลี่ยนชื่อ / ยูสเซอร์เนม / รูปโปรไฟล์ รายคน — เครื่องของคนนั้นขึ้นหน้าให้ตั้งใหม่ทันที (ข้อมูลอื่นไม่หาย)', 'ป้ายเตือน ⚠️ ชื่อคล้ายเจ้าของ และ ⏳ รอเปลี่ยนชื่อ ในรายชื่อสมาชิก', 'สงวนชื่อ "พี่แบงค์" / Nakano / แอดมิน และ @nakanochan @bank @admin ไว้ให้เจ้าของ คนอื่นสมัครหรือตั้งชื่อนี้ไม่ได้'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.88.3')
