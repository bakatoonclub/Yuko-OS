"""v2.103.0 — ห้ามผู้ใช้ทั่วไปลบโพสต์คนอื่น: ลบได้เฉพาะโพสต์ตัวเอง หรือทีมงานที่ได้สิทธิ์ deleteOthersPosts (ตรวจทั้งแอปและ Rules) — python3 tools/patch_v2_103.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.102.0';", "const APP_VERSION = '2.103.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.103.0', date: '2026-12-20', items: ['ห้ามผู้ใช้ทั่วไปลบโพสต์คนอื่นเด็ดขาด: ลบได้เฉพาะโพสต์ตัวเอง หรือทีมงาน (เจ้าของ/แอดมิน/ผู้ดูแลที่ติ๊กสิทธิ์ \"ลบโพสต์คนอื่น\") — ตรวจซ้ำตอนกดลบ และบังคับที่ Firestore Rules ด้วย (ฝั่งแอปปลอมสถานะแอดมินในเครื่องไม่ได้ผลอีก)', 'ต้องอัปเดต Firestore Rules'] },\n")
rep("    function getCurrentUser() {", """    // v2.103.0 สิทธิ์ลบโพสต์: ของตัวเอง หรือทีมงานที่ Cloud ยืนยันบทบาทและมีสิทธิ์ deleteOthersPosts เท่านั้น
    function isCloudStaff() { try { const C = window.YukoCloud; return Boolean(C && C.ready && C.user && ['owner', 'admin', 'moderator'].includes(C.myRole) && C.myPerms && C.myPerms.deleteOthersPosts !== false); } catch (e) { return false; } }
    function canDeletePost(p, cu) { return Boolean(p && cu && (p.authorId === cu.id || isCloudStaff())); }
    function getCurrentUser() {""")
rep("        const canDel = isAdmin || (cu && p.authorId === cu.id);", "        const canDel = canDeletePost(p, cu);")
rep("""          state.feedPosts = state.feedPosts.filter(x => x.id !== btn.dataset.delPost);""", """          const __dp = state.feedPosts.find(x => x.id === btn.dataset.delPost);
          const __cu = (state.users || []).find(x => x.id === state.currentUserId);
          if (!canDeletePost(__dp, __cu)) { showToast('ลบโพสต์ของคนอื่นไม่ได้ค่ะ — เฉพาะเจ้าของโพสต์หรือทีมงานเท่านั้น', 'warn'); return; }
          if (__dp && __dp.authorId !== __cu.id && __dp.cloud && window.YukoCloud && YukoCloud.db) { try { await YukoCloud.db.collection('posts').doc(__dp.id).delete(); } catch (e) { showToast('ลบโพสต์บน Cloud ไม่สำเร็จ (สิทธิ์ไม่พอ)', 'warn'); return; } }
          state.feedPosts = state.feedPosts.filter(x => x.id !== btn.dataset.delPost);""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
