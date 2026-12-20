"""v2.123.1 — ซ่อน UI Google Drive ทั้งหมด (ใช้ Cloudinary/Firebase แทน) — โค้ดเดิมไม่ลบ เปิดคืนได้ด้วยลบกฎ CSS"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.123.0';", "const APP_VERSION = '2.123.1';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.123.1', date: '2026-12-20', items: ['ซ่อนปุ่ม/การ์ด Google Drive ทุกจุด (ใช้ Cloud ของเราแทน) — โค้ดเดิมยังอยู่ เปิดคืนได้โดยลบกฎ CSS \"v2.123.1 ซ่อน Drive\"'] },\n")
rep("    /* v2.122.0 เมนูซ้ายลื่น + เด้งตอบสนอง */\n", """    /* v2.123.1 ซ่อน Drive — ลบบล็อกนี้เพื่อเปิดคืน */
    #btnSidebarDriveSync, #btnFeedDriveQuick, #btnPfDriveBackup, #btnHomeStatDriveAuth, #btnHomeQuickDriveAuth, #ldDriveAdminRow, #btnQuickDriveSync2, #btnConnectAllGoogle, #driveSyncCard { display: none !important; }
    /* v2.122.0 เมนูซ้ายลื่น + เด้งตอบสนอง */
""")
rep("""        <!-- Google Drive Database Sync Card -->
        <div class="glass-accent rounded-2xl p-5 space-y-3 border border-sky-400/35">""", """        <!-- Google Drive Database Sync Card -->
        <div id="driveSyncCard" class="glass-accent rounded-2xl p-5 space-y-3 border border-sky-400/35">""")
open(path, 'w', encoding='utf-8').write(s)
