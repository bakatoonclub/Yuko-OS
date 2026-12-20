"""v2.148.0 กันผู้ใช้ทั่วไปลบโพสต์/Story คนอื่น: ฝั่งแอปเข้มขึ้น (ทีมงานต้องยืนยันที่ Cloud เท่านั้น)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.147.0';", "const APP_VERSION = '2.148.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.148.0', date: '2026-12-20', pub: ['เข้มงวดสิทธิ์ลบโพสต์: ลบได้เฉพาะโพสต์ของตัวเองหรือทีมงานที่ได้รับสิทธิ์'], items: ['isCloudStaff: ต้องมี deleteOthersPosts === true (เดิม !== false)', 'Story: ลบ/จัดการของคนอื่นได้เฉพาะทีมงานที่ Cloud ยืนยัน (เดิมเช็คแค่ role ในเครื่อง) และ handler ลบเช็คสิทธิ์ซ้ำ', 'ฝั่ง Cloud Rules ถูกบังคับอยู่แล้ว (posts: เจ้าของโพสต์ หรือ canModerate เท่านั้น)'] },\n")
rep("C.myPerms && C.myPerms.deleteOthersPosts !== false);", "C.myPerms && C.myPerms.deleteOthersPosts === true);")
rep("const canManage = Boolean(cu && (cu.id === s.authorId || isOwnerOrAdminUser(cu)));", "const canManage = Boolean(cu && (cu.id === s.authorId || isCloudStaff()));")
rep("""      if (!viewingStoryId) return;
      if (!(await yukoConfirm('ยืนยันลบ Story นี้ใช่ไหมคะ?', 'ลบ Story'))) return;""", """      if (!viewingStoryId) return;
      { const __st = (state.stories || []).find(x => x.id === viewingStoryId); const __c = getCurrentUser();
        if (__st && !(__c && (__st.authorId === __c.id || isCloudStaff()))) { showToast('ลบ Story ของคนอื่นไม่ได้ค่ะ', 'warn'); return; } }
      if (!(await yukoConfirm('ยืนยันลบ Story นี้ใช่ไหมคะ?', 'ลบ Story'))) return;""")
open(path, 'w', encoding='utf-8').write(s)
