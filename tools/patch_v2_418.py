from pathlib import Path

app = Path('index.html')
text = app.read_text()


def replace(old, new):
    global text
    assert text.count(old) == 1, old
    text = text.replace(old, new)


replace("const APP_VERSION = '2.417.0';", "const APP_VERSION = '2.418.0';")
replace('const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      { v: '2.418.0', date: '2026-12-22', pub: ['ซ่อนทางเข้าแผงจัดการจากสมาชิกทั่วไป และจัดยศกับสิทธิ์เป็นหมวด'], dev: ['แยกการแสดงแผงตามสิทธิ์ Firebase และคืนสิทธิ์รายบัญชีตามยศได้โดยเก็บข้อมูลบทบาทอื่นไว้'], items: [] },""")
replace('#menuCardGrid{gap:8px!important}', """#menuCardGrid{gap:8px!important}
body:not(.rw-can-open-legacy-admin) [data-tab="users"],
body:not(.rw-can-open-legacy-admin) #btnProfileGoAdmin{display:none!important}
""")
replace("    function isOwnerOrAdminUser() {\n      return hasPerm('isAdmin');\n    }", """    function isOwnerOrAdminUser() {
      return hasPerm('isAdmin');
    }

    function canShowAdminEntry() {
      return window.YukoCloud?.canOpenAdminPanel?.() === true;
    }""")
replace("const isAdmin = isOwnerOrAdminUser() || Boolean(cu?.cloudUid && cu.cloudUid === C?.user?.uid && C.confirmedRoleUid === cu.cloudUid && C.myRole === 'moderator');", "const isAdmin = canShowAdminEntry();")
replace("    function renderAdminDashboard() {", "    function renderAdminDashboard() {\n      if (!isOwnerOrAdminUser()) return;")
replace("return Object.entries(d.f).filter(([k]) => FEAT[k]).map", "return Object.entries(d.f).filter(([k]) => FEAT[k] && (k !== 'admin' || canShowAdminEntry())).map")
replace("function runFeat(k, said) { const f = FEAT[k]; if (!f) return;", "function runFeat(k, said) { const f = FEAT[k]; if (!f || (k === 'admin' && !canShowAdminEntry())) return;")
replace("Object.entries(FEAT).forEach(([k, f]) => f.kw.forEach", "Object.entries(FEAT).filter(([k]) => k !== 'admin' || canShowAdminEntry()).forEach(([k, f]) => f.kw.forEach")
replace("Object.entries(FEAT).filter(([k, f]) => has(f.l) || f.kw.some(w => has(w)))", "Object.entries(FEAT).filter(([k, f]) => (k !== 'admin' || canShowAdminEntry()) && (has(f.l) || f.kw.some(w => has(w))))")

start = text.index('      const ROLES = { owner:')
end = text.index('      const BLOCKED_WHEN_SUSPENDED', start)
replace(text[start:end], """      const ROLES = {
        owner: '👑 พี่แบงค์ · เจ้าของ RealWorld',
        admin: '🛡️ ผู้ดูแลระบบ',
        moderator: '⚖️ ผู้ดูแลชุมชน',
        manager: '📦 ผู้จัดการไอเท็ม',
        streamer: '🎥 ครีเอเตอร์ไลฟ์',
        vtuber: '🎭 ครีเอเตอร์ VTuber',
        member: '👤 สมาชิก',
        suspended: '⛔ ถูกระงับ',
        banned: '🚫 ถูกแบน'
      };
      const PERMISSION_GROUPS = [
        ['ชุมชนและสื่อ', [['post', 'โพสต์ฟีด'], ['comment', 'คอมเมนต์'], ['chat', 'แชต'], ['media', 'ส่งรูปและเสียง'], ['call', 'โทร'], ['createGroup', 'สร้างกลุ่ม'], ['createPage', 'สร้างเพจ']]],
        ['ครีเอเตอร์และไอเท็ม', [['live', 'ไลฟ์สด'], ['ai', 'ใช้ยูโกะ AI'], ['editCatalog', 'จัดการไอเท็มและสัตว์']]],
        ['ดูแลระบบ', [['manageUsers', 'จัดการสมาชิก'], ['deleteOthersPosts', 'ลบโพสต์คนอื่น'], ['viewReports', 'ดูรายงาน'], ['announce', 'โพสต์ประกาศทางการ']]]
      ];
      const PERMS = PERMISSION_GROUPS.flatMap(([, permissions]) => permissions);
""")
replace("      function closeAdminPanel() {", "      C.canOpenAdminPanel = canOpenAdminPanel;\n\n      function closeAdminPanel() {")
replace("        const canAdmin = canOpenAdminPanel();", """        const canAdmin = canOpenAdminPanel();
        document.body.classList.toggle('rw-can-open-legacy-admin', isOwnerOrAdminUser());
        document.querySelector('#tab-menu [data-menu-go="admin"]')?.classList.toggle('hidden', !canAdmin);""")

start = text.index('          const permBox = canEditPerms(r.role, r.uid)')
end = text.index('          const pending =', start)
replace(text[start:end], """          const editable = canEditPerms(r.role, r.uid);
          const permissionGroups = PERMISSION_GROUPS.map(([name, permissions]) => {
            const controls = permissions.map(([key, label]) => {
              const state = r.perms[key] === true;
              const control = editable
                ? `<input type="checkbox" data-adm-perm="${escapeHtml(r.uid)}" data-perm-key="${key}" ${state ? 'checked' : ''}>`
                : `<span aria-hidden="true">${state ? '✓' : '—'}</span><span class="sr-only">${state ? 'อนุญาต' : 'ปิด'}</span>`;
              return `<label class="flex items-center gap-2 rounded-lg bg-slate-900/60 p-2 text-xs text-slate-200">${control}<span>${label}</span></label>`;
            }).join('');
            return `<fieldset class="mt-3"><legend class="mb-1 text-xs font-semibold text-slate-300">${name}</legend><div class="grid gap-1.5 sm:grid-cols-2">${controls}</div></fieldset>`;
          }).join('');
          const reset = editable ? `<button type="button" data-adm-permreset="${escapeHtml(r.uid)}" class="mt-3 rounded-lg px-2 py-2 text-xs text-sky-200">คืนค่าเริ่มต้นตามยศ</button>` : '';
          const permBox = `<details class="mt-2"><summary class="cursor-pointer text-xs font-semibold text-sky-200">สิทธิ์ตามยศและสิทธิ์รายบุคคล${editable ? '' : ' · อ่านอย่างเดียว'}</summary>${permissionGroups}${reset}</details>`;
""")
replace("      if (cloud.myRole === 'owner') return cloud.user.emailVerified && String(cloud.user.email || '').toLowerCase() === OWNER_EMAIL;", """      if (cloud.user.emailVerified && String(cloud.user.email || '').toLowerCase() === OWNER_EMAIL) return true;
      if (cloud.myRole === 'owner') return false;""")
replace("      async function saveRole(uid, role, perms) {", "      async function saveRole(uid, role, overrides) {")
start = text.index('        if (perms && C.myRole', text.index('      async function saveRole('))
end = text.index('          const by = me();', start)
replace(text[start:end], """        const defaults = defaultCloudPerms(role);
        const perms = Object.fromEntries(PERMS
          .filter(([key]) => typeof overrides?.[key] === 'boolean' && overrides[key] !== defaults[key])
          .map(([key]) => [key, overrides[key]]));
        try {
          const ref = C.db.collection('roles').doc(uid);
          if (Object.keys(perms).length && C.myRole !== 'moderator') {
            await ref.set({ ...doc, perms }, { mergeFields: [...Object.keys(doc), 'perms'] });
          } else {
            await ref.set({ ...doc, perms: firebase.firestore.FieldValue.delete() }, { merge: true });
          }
""")
save_start = text.index('      async function saveRole')
save_end = text.index('      async function loadAdminLog', save_start)
old = text[save_start:save_end]
new = old.replace('perms: doc.perms || null', 'perms').replace('{ ...defaultCloudPerms(role), ...(doc.perms || {}) }', '{ ...defaults, ...perms }')
replace(old, new)
replace("saveRole(r0.uid, r0.role, defaultCloudPerms(r0.role))", "saveRole(r0.uid, r0.role, null)")
replace("saveRole(r.uid, t.value, C.myRole === 'moderator' ? null : defaultCloudPerms(t.value));", "saveRole(r.uid, t.value, null);")
app.write_text(text)
