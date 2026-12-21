from pathlib import Path


def patch(text):
    def replace(old, new):
        nonlocal text
        assert text.count(old) == 1, old
        text = text.replace(old, new)

    replace("const APP_VERSION = '2.414.0';", "const APP_VERSION = '2.415.0';")
    replace('const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      { v: '2.415.0', date: '2026-12-22', pub: ['ปิดแผงแอดมินเมื่อบัญชีเปลี่ยนหรือสิทธิ์หมด และกันข้อมูลจากบัญชีก่อนหน้ากลับมาแสดง'], dev: ['ตรวจสิทธิ์แผงจาก Firebase UID และบทบาท Cloud ก่อนเปิด โหลดข้อมูล หรือจัดการสมาชิก'], items: [] },""")
    replace("      let roleUnsub = null, roleUid = '', lastRole = '';", """      let roleUnsub = null, roleUid = '', lastRole = '';
      let adminPanelUid = '';
      let roster = [];

      function canOpenAdminPanel() {
        const uid = myUid();
        return Boolean(uid && (isOwnerOrAdminUser() || (
          C.confirmedRoleUid === uid && C.myRole === 'moderator'
        )));
      }

      function closeAdminPanel() {
        adminPanelUid = '';
        roster = [];
        window.__admSg = {};
        window.__admDev = {};
        window.__admFocusUid = '';
        document.getElementById('cloudAdminModal')?.classList.add('hidden');
        document.getElementById('modDlg')?.remove();
        for (const id of ['cloudAdminList', 'cloudAdminLog', 'cloudAdminMyRole', 'cloudStatusBox']) {
          const element = document.getElementById(id);
          if (element) element.replaceChildren();
        }
      }

      function canUseAdminPanel(uid = adminPanelUid) {
        return Boolean(uid && uid === adminPanelUid && uid === myUid() && canOpenAdminPanel());
      }""")
    # Remove the old roster declaration, leaving the one alongside the session state.
    old_roster = text.index('      let roster = [];', text.index('      function canUseAdminPanel('))
    text = text[:old_roster] + text[old_roster:].replace('      let roster = [];\n', '', 1)
    replace("        const canAdmin = linked && ['owner', 'admin', 'moderator'].includes(C.myRole);", """        const canAdmin = canOpenAdminPanel();
        if (adminPanelUid && !canUseAdminPanel()) closeAdminPanel();
        if (!hasPerm('isAdmin') && !document.getElementById('tab-users')?.classList.contains('hidden')) switchTab('home');""")
    replace("        C.confirmedRoleUid = '';\n        try { if (C.user", "        C.confirmedRoleUid = '';\n        updateAdminButtons();\n        try { if (C.user")
    replace("      async function loadRoster() {", """      async function loadRoster() {
        const uid = adminPanelUid;
        if (!canUseAdminPanel(uid)) return;""")
    replace("        const devCount = {}; Object.values(sg)", "        if (!canUseAdminPanel(uid)) return;\n        const devCount = {}; Object.values(sg)")
    replace("      function renderRoster() {", "      function renderRoster() {\n        if (!canUseAdminPanel()) return;")
    replace("      function openModDlg(r) {", "      function openModDlg(r) {\n        if (!canUseAdminPanel()) return;")
    replace("      async function loadAdminLog() {", """      async function loadAdminLog() {
        const uid = adminPanelUid;
        if (!canUseAdminPanel(uid)) return;""")
    replace("          const s = await C.db.collection('adminLog').orderBy('ts', 'desc').limit(100).get();", "          const s = await C.db.collection('adminLog').orderBy('ts', 'desc').limit(100).get();\n          if (!canUseAdminPanel(uid) || !hasPerm('isAdmin')) return;")
    start = text.index('      C.openAdminPanel = async function () {')
    end = text.index("      document.getElementById('btnCloudAdminReload')", start)
    replace(text[start:end], """      C.openAdminPanel = async function () {
        if (!canOpenAdminPanel()) { showToast('เฉพาะเจ้าของ แอดมิน และผู้ดูแลค่ะ', 'warn'); return; }
        const uid = myUid();
        adminPanelUid = uid;
        document.getElementById('cloudAdminModal')?.classList.remove('hidden');
        try { await loadRoster(); } catch (e) {
          if (!canUseAdminPanel(uid)) return;
          const list = document.getElementById('cloudAdminList');
          if (list) list.textContent = 'โหลดสมาชิกไม่สำเร็จ กรุณาตรวจการเชื่อมต่อแล้วลองอีกครั้ง';
        }
      };
      document.getElementById('btnOpenCloudAdmin')?.addEventListener('click', () => C.openAdminPanel());
      document.getElementById('btnCloseCloudAdmin')?.addEventListener('click', closeAdminPanel);
""")
    for ev in ("'click', async (ev)", "'change', (ev)"):
        anchor = "      document.getElementById('cloudAdminList')?.addEventListener(" + ev + " => {"
        replace(anchor, anchor + "\n        if (!canUseAdminPanel()) return;")
    old = next(line for line in text.splitlines() if line.strip().startswith('function isCloudStaff()'))
    replace(old, "    function isCloudStaff() { return hasPerm('isAdmin') || hasPerm('deleteOthersPosts'); }")
    replace('      async function renderCloudStatus() {', '      async function renderCloudStatus() {\n        const uid = adminPanelUid;\n        if (!canUseAdminPanel(uid)) return;')
    replace('        box.innerHTML = out.join(\'\') + \'<button type="button" id="btnCloudStatusRefresh"', '        if (!canUseAdminPanel(uid)) return;\n        box.innerHTML = out.join(\'\') + \'<button type="button" id="btnCloudStatusRefresh"')
    replace('      async function saveModeration(uid, role, until, reason) {', '      async function saveModeration(uid, role, until, reason) {\n        if (!canUseAdminPanel()) return;')
    replace('      async function saveRole(uid, role, perms) {', '      async function saveRole(uid, role, perms) {\n        if (!canUseAdminPanel()) return;')
    return text


if __name__ == '__main__':
    app = Path('index.html')
    app.write_text(patch(app.read_text()))
