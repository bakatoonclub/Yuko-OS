"""v2.147.0 จัดการผู้ใช้: เจ้าของ/แอดมินที่ Cloud ยืนยันแล้วปรับสิทธิ์ได้เสมอ + บัญชีอีเมลเจ้าของได้แอดมินในเครื่องอัตโนมัติ"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.146.0';", "const APP_VERSION = '2.147.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.147.0', date: '2026-12-20', pub: ['แก้หน้าจัดการผู้ใช้ให้เจ้าของระบบปรับบทบาทและให้สิทธิ์ได้'], items: ['hasPerm: เจ้าของ (Cloud ยืนยันอีเมล) ได้ทุกสิทธิ์, แอดมิน Cloud ได้ isAdmin', 'ensureAuthState: บัญชีที่ใช้อีเมลเจ้าของ (verified) ได้ role admin + isSuperAdmin + adminGrantedBy อัตโนมัติ', 'ปุ่มสลับสิทธิ์/ระงับ/ลบ ใช้ hasPerm ตัวใหม่ (ทำงานทั้งแท็บจัดการผู้ใช้ในเครื่อง และแผงแอดมิน Cloud)'] },\n")
rep("""    function hasPerm(permKey) {
      const u = getCurrentUser();
      return Boolean(u && (u.perms?.isAdmin || u.perms?.[permKey]));""", """    function hasPerm(permKey) {
      const u = getCurrentUser();
      try {
        const C = window.YukoCloud;
        if (u && C && C.ready && C.user && u.cloudUid === C.user.uid) {
          if (C.myRole === 'owner') return true; // เจ้าของที่ Cloud ยืนยันอีเมลแล้ว
          if (C.myRole === 'admin' && (permKey === 'isAdmin' || u.perms?.[permKey])) return true;
        }
      } catch (e) {}
      return Boolean(u && (u.perms?.isAdmin || u.perms?.[permKey]));""")
rep("""          const owner = u.isSuperAdmin && (u.id === 'u_nakanochan' || u.id === 'u_bank') || u.id === 'u_nakanochan' || u.id === 'u_bank' || String(u.email || '').toLowerCase() === OWNER_EMAIL;
          if (owner) return;""", """          const ownerMail = String(u.email || '').toLowerCase() === OWNER_EMAIL;
          const owner = u.id === 'u_nakanochan' || u.id === 'u_bank' || ownerMail;
          if (ownerMail && (u.emailVerified || u.verified) && (u.role !== 'admin' || !u.isSuperAdmin || !(u.perms && u.perms.isAdmin))) {
            u.role = 'admin'; u.isSuperAdmin = true; u.perms = defaultPermsForRole('admin'); u.adminGrantedBy = 'owner';
          }
          if (owner) return;""")
open(path, 'w', encoding='utf-8').write(s)
