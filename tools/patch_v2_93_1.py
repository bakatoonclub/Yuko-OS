"""v2.93.1 — ซ่อนเมนูภายใน (สมองความจำ/งาน/ผู้ใช้&สิทธิ์/โครงสร้าง/ระดับความรู้จัก/Google Drive/โหมดสมอง) จากผู้ใช้ทั่วไป — python3 tools/patch_v2_93_1.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.93.0';", "const APP_VERSION = '2.93.1';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.93.1', date: '2026-12-20', items: ['ซ่อนเมนูภายในจากผู้ใช้ทั่วไป: ปุ่มเชื่อมต่อ Google Drive, ระดับความรู้จัก, สมองความจำ, งาน & กิจวัตร, ผู้ใช้ & สิทธิ์, โครงสร้าง & ทดสอบสมอง, ป้ายโหมดสมอง — เห็นเฉพาะเจ้าของ/แอดมิน/ผู้ดูแล'] },\n")
rep('<button data-tab="memory" class="nav-btn w-full', '<button data-tab="memory" class="admin-only nav-btn w-full')
rep('<button data-tab="tasks" class="nav-btn w-full', '<button data-tab="tasks" class="admin-only nav-btn w-full')
rep('<button data-tab="users" class="nav-btn w-full', '<button data-tab="users" class="admin-only nav-btn w-full')
rep('<button data-tab="architecture" class="nav-btn w-full', '<button data-tab="architecture" class="admin-only nav-btn w-full')
rep('<button data-tab="memory" class="glass rounded-2xl p-3.5 text-left hover:border-sky-400/40 transition">', '<button data-tab="memory" class="admin-only glass rounded-2xl p-3.5 text-left hover:border-sky-400/40 transition">')
rep('<button data-tab="tasks" class="glass rounded-2xl p-3.5 text-left hover:border-violet-400/40 transition">', '<button data-tab="tasks" class="admin-only glass rounded-2xl p-3.5 text-left hover:border-violet-400/40 transition">')
rep('<div class="glass-accent rounded-2xl p-3.5 mt-4 space-y-2">\n        <div class="flex items-center justify-between text-xs">\n          <span class="text-slate-400">ระดับความรู้จัก', '<div class="admin-only glass-accent rounded-2xl p-3.5 mt-4 space-y-2">\n        <div class="flex items-center justify-between text-xs">\n          <span class="text-slate-400">ระดับความรู้จัก')
rep('<p class="text-xs text-sky-300/90 truncate" id="sidebarModeLabel">', '<p class="admin-only text-xs text-sky-300/90 truncate" id="sidebarModeLabel">')
rep("body:not(.ai-on) .ai-feature{display:none!important}</style>", "body:not(.ai-on) .ai-feature{display:none!important} body:not(.is-staff) .admin-only{display:none!important}</style>")
rep("""      const isAdmin = isOwnerOrAdminUser();
      const connected = typeof driveAccessToken !== 'undefined' && Boolean(driveAccessToken);
""", """      const isAdmin = isOwnerOrAdminUser();
      try { const cr = window.YukoCloud && window.YukoCloud.myRole; const cuu = window.YukoCloud && window.YukoCloud.user; const ownerMail = Boolean(cuu && String(cuu.email || '').toLowerCase() === OWNER_EMAIL && cuu.emailVerified); document.body.classList.toggle('is-staff', Boolean(ownerMail || ['owner', 'admin', 'moderator'].includes(cr))); } catch (e) {} // v2.93.1
      const connected = typeof driveAccessToken !== 'undefined' && Boolean(driveAccessToken);
""")
rep("window.addEventListener('yukocloud:role', () => { if (getCurrentTabName", "window.addEventListener('yukocloud:role', () => { try { updateFeedDriveBadge(); } catch (e) {} if (getCurrentTabName")
open(path, 'w', encoding='utf-8').write(s); print('ok')
