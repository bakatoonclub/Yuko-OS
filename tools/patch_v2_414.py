from pathlib import Path


def replace_once(text, old, new):
    assert text.count(old) == 1, old
    return text.replace(old, new)


def patch_app(text):
    old = text[text.index('    function hasPerm('):text.index('    function requirePerm(')]
    text = replace_once(text, old, """    function hasPerm(permKey) {
      const u = getCurrentUser();
      const cloud = window.YukoCloud;
      if (!u || !cloud?.ready || !cloud.user || u.cloudUid !== cloud.user.uid) return false;
      if (cloud.myRole === 'owner') return true;
      if (permKey === 'isAdmin' || permKey === 'canSyncDrive') return cloud.myRole === 'admin';
      const cloudKey = permKey === 'canLive' ? 'live' : permKey;
      return !['banned', 'suspended'].includes(cloud.myRole) && cloud.myPerms?.[cloudKey] === true;
    }

""")
    start = text.index("      list.querySelectorAll('[data-switch-user]')")
    end = text.index("      list.querySelectorAll('[data-suspend-user]')", start)
    text = replace_once(text, text[start:end], '')
    lines = [line for line in text.splitlines(keepends=True) if 'data-switch-user=' in line]
    assert len(lines) == 1
    text = replace_once(text, lines[0], '')
    start = text.index('    function isOwnerOrAdminUser(')
    end = text.index('    function updateFeedDriveBadge(', start)
    text = replace_once(text, text[start:end], """    function isOwnerOrAdminUser() {
      return hasPerm('isAdmin');
    }

""")
    for name in ('suspend', 'del', 'toggle-perm'):
        attr = 'data-' + (name + '-user' if name != 'toggle-perm' else name)
        anchor = f"      list.querySelectorAll('[{attr}]').forEach(btn => {{\n        btn.addEventListener('click', () => {{"
        text = replace_once(text, anchor, anchor + "\n          if (!hasPerm('isAdmin')) return;")
    text = replace_once(text, 'if (state.currentUserId === target.id) state.currentUserId = state.users[0].id;', "if (state.currentUserId === target.id) { state.currentUserId = null; state.loggedOut = true; }")
    text = replace_once(text, "    function switchTab(tabName) {", """    function switchTab(tabName) {
      if (tabName === 'users' && !hasPerm('isAdmin')) return;""")
    text = replace_once(text, "if (cu.isSuperAdmin || cu.role === 'admin' || String(cu.email || '').toLowerCase() === OWNER_EMAIL) {", "if (isOwnerOrAdminUser()) {")
    text = replace_once(text, "      if (cloud.myRole === 'owner') return true;", """      if (cloud.myRole === 'owner') return cloud.user.emailVerified && String(cloud.user.email || '').toLowerCase() === OWNER_EMAIL;
      if (cloud.confirmedRoleUid !== cloud.user.uid) return false;""")
    text = replace_once(text, "        roleUid = uid;", "        roleUid = uid;\n        C.confirmedRoleUid = '';")
    text = replace_once(text, "roleUnsub = C.db.collection('roles').doc(uid).onSnapshot(sn => applyMyRole(sn.exists ? sn.data() : null), () => applyMyRole(null));", """roleUnsub = C.db.collection('roles').doc(uid).onSnapshot(sn => {
          if (roleUid !== uid || myUid() !== uid) return;
          C.confirmedRoleUid = uid;
          applyMyRole(sn.exists ? sn.data() : null);
        }, () => {
          if (roleUid !== uid || myUid() !== uid) return;
          C.confirmedRoleUid = '';
          applyMyRole(null);
        });""")
    text = replace_once(text, "roleUnsub = null; roleUid = ''; lastRole = ''; applyMyRole(null);", "roleUnsub = null; roleUid = ''; C.confirmedRoleUid = ''; lastRole = ''; applyMyRole(null);")
    text = replace_once(text, "if (!myUid() || !['owner', 'admin', 'moderator'].includes(C.myRole)) { showToast('เฉพาะเจ้าของ แอดมิน และผู้ดูแลค่ะ'", "if (!isOwnerOrAdminUser() && !(myUid() && C.confirmedRoleUid === myUid() && C.myRole === 'moderator')) { showToast('เฉพาะเจ้าของ แอดมิน และผู้ดูแลค่ะ'")
    text = replace_once(text, """      document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
      const target = document.getElementById(`tab-${tabName}`);
      if (target) target.classList.remove('hidden');""", """      const target = document.getElementById(`tab-${tabName}`);
      if (!target) return;
      document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.toggle('hidden', panel !== target));""")
    text = replace_once(text, "Boolean(cu && ((cu.perms && cu.perms.isAdmin) || cu.role === 'admin' || (C && ['owner', 'admin', 'moderator'].includes(C.myRole))))", "isOwnerOrAdminUser() || Boolean(cu?.cloudUid && cu.cloudUid === C?.user?.uid && C.confirmedRoleUid === cu.cloudUid && C.myRole === 'moderator')")
    text = replace_once(text, "switchTab('feed');", "switchTab('home');")
    text = replace_once(text, "if (on && fx('snow') && !reduced()) { if (cv && flakes.length !== count()) snowOff(); snowOn(); } else snowOff();", 'snowOff();')
    text = replace_once(text, "const APP_VERSION = '2.413.0';", "const APP_VERSION = '2.414.0';")
    text = replace_once(text, 'const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      { v: '2.414.0', date: '2026-12-22', pub: ['ปิดการสลับสมาชิกโดยไม่เข้าสู่ระบบ และตรวจสิทธิ์แอดมินจาก Cloud', 'พักหิมะ แก้ปุ่มกลับฟีด และเพิ่มลิงก์กดได้พร้อมพรีวิวในแชตโลก'], dev: ['ผูกสิทธิ์กับ Firebase UID และใช้ตัวพรีวิวเดิมกับข้อความแชตโลก'], items: [] },""")
    text = replace_once(text, "#mpPostsList article[data-pid]').forEach(function (a)", "#mpPostsList article[data-pid], #rwWc .m').forEach(function (a)")
    text = replace_once(text, '      if (!rankedPosts.length) {\n        box.innerHTML = opt.mine ? \'<div class="glass rounded-2xl p-4 text-xs text-slate-400 text-center">ยังไม่มีโพสต์บนไทม์ไลน์ของคุณ — ลองพิมพ์โพสต์ด้านบนได้เลยค่ะ</div>\' : \'<div class="glass rounded-2xl p-6 text-center text-xs text-slate-400">ยังไม่มีโพสต์ในหมวดนี้ค่ะ</div>\';\n        return;\n      }\n\n', '      if (!rankedPosts.length) {\n        const emptyHtml = opt.mine ? \'<div class="glass rounded-2xl p-4 text-xs text-slate-400 text-center">ยังไม่มีโพสต์บนไทม์ไลน์ของคุณ — ลองพิมพ์โพสต์ด้านบนได้เลยค่ะ</div>\' : \'<div class="glass rounded-2xl p-6 text-center text-xs text-slate-400">ยังไม่มีโพสต์ในหมวดนี้ค่ะ</div>\';\n        if (box.__rwH !== emptyHtml || !box.firstElementChild) {\n          box.innerHTML = emptyHtml;\n          box.__rwH = emptyHtml;\n        }\n        return;\n      }\n\n')
    text = replace_once(text, 'type="button" data-crop="ok" class=', 'type="button" data-crop="ok" disabled class=')
    text = replace_once(text, '        let nw = 0, nh = 0, base = 1, zoom = 1, x = 0, y = 0;', '        const saveCrop = wrap.querySelector(\'[data-crop="ok"]\');\n        let nw = 0, nh = 0, base = 1, zoom = 1, x = 0, y = 0;')
    text = replace_once(text, 'base = Math.max(fw() / nw, fh() / nh); center(); };', 'base = Math.max(fw() / nw, fh() / nh); center(); saveCrop.disabled = false; };')
    text = replace_once(text, '        wrap.querySelector(\'[data-crop="ok"]\').addEventListener(\'click\', () => {\n          if (!nw) return; // รูปยังโหลดไม่เสร็จ', "        saveCrop.addEventListener('click', () => {\n          if (!nw || done || saveCrop.disabled) return;\n          saveCrop.disabled = true;")
    return replace_once(text, "a.querySelector('p.whitespace-pre-wrap')", "a.querySelector('p.whitespace-pre-wrap, .wcText')")


def patch_chat(text):
    anchor = '  function list() {\n    const me = CU() && CU().user.uid;'
    text = replace_once(text, anchor, """  function linkedText(value) {
    const parts = String(value || '').split(/(https?:\\/\\/[^\\s<>"']+)/gi);
    return parts.map(function (part, index) {
      if (index % 2 === 0) return esc(part);
      const url = part.replace(/[),.!?\\]]+$/, '');
      try {
        const parsed = new URL(url);
        if (!['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password) return esc(part);
        return '<a style="text-decoration:underline" target="_blank" rel="noopener noreferrer" href="' + esc(parsed.href) + '">' + esc(url) + '</a>' + esc(part.slice(url.length));
      } catch (e) { return esc(part); }
    }).join('');
  }
""" + anchor)
    text = replace_once(text, """<div class="bb">' + esc(m.text) + '</div>""", """<div class="bb"><div class="wcText">' + linkedText(m.text) + '</div></div>""")
    return replace_once(text, 'l.innerHTML = list();', "const html = list(); if (l.__wcHtml === html) return; l.innerHTML = html; l.__wcHtml = html; if (window.rwLinkPreview) window.rwLinkPreview.scan();")


if __name__ == '__main__':
    app = Path('index.html')
    chat = Path('tools/worldchat_v1.js')
    app_text = patch_chat(patch_app(app.read_text()))
    chat_text = patch_chat(chat.read_text())
    app.write_text(app_text)
    chat.write_text(chat_text)
