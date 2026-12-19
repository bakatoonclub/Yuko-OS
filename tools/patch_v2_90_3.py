"""v2.90.3 — ค้นหาเพื่อนข้ามเครื่องด้วย @username จาก Cloud + แจ้งผลการเพิ่มเพื่อนชัดเจน — python3 tools/patch_v2_90_3.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

# 1) error feedback (once per session per code)
rep("""      const fsErr = (e) => { C.lastFriendError = (e && (e.code || e.message)) || String(e); };""",
"""      const fsErr = (e) => {
        C.lastFriendError = (e && (e.code || e.message)) || String(e);
        // v2.90.3 แจ้งให้รู้ ไม่เงียบ
        const code = String((e && e.code) || '');
        if (C.__frErrShown === code) return; C.__frErrShown = code;
        if (code.includes('permission-denied')) showToast('ระบบเพื่อนบน Cloud ถูกปฏิเสธสิทธิ์ — ผู้ดูแลต้องอัปเดตกฎ Firestore (Rules) ก่อนค่ะ', 'warn');
        else if (code.includes('unavailable')) showToast('เชื่อมต่อ Cloud ไม่ได้ชั่วคราว จะลองใหม่อัตโนมัติค่ะ', 'info');
      };""")

# 2) expose user lookup by uid + search by username
rep("""      C.mirrorFriendAction = async function (action, target) {""",
"""      C.userForUid = (uid) => localUserForUid(uid, true); // v2.90.3
      C.findByUsername = async function (un) {
        const q = String(un || '').trim().toLowerCase().replace(/^@/, '');
        if (!/^[a-z0-9._]{3,20}$/.test(q) || !myUid()) return null;
        const f = await C.lookupUsername(q);
        if (!f || f === myUid()) return null;
        return localUserForUid(f, true);
      };
      C.mirrorFriendAction = async function (action, target) {""")

# 3) give feedback after add
rep("""      try { if (window.YukoCloud && window.YukoCloud.mirrorFriendAction) window.YukoCloud.mirrorFriendAction(action, target); } catch (e) {} // v2.86.0""",
"""      try {
        if (window.YukoCloud && window.YukoCloud.mirrorFriendAction) {
          const __p = window.YukoCloud.mirrorFriendAction(action, target); // v2.86.0
          if (action === 'add' && __p && __p.then && window.YukoCloud.isLinked && window.YukoCloud.isLinked()) {
            __p.then(okc => { if (!okc && !target.cloudUid) showToast('คำขอยังอยู่แค่ในเครื่องนี้ — เพื่อนคนนี้ยังไม่ได้เชื่อมบัญชี Cloud ให้เพื่อนเข้าระบบในแอปเวอร์ชันล่าสุด หรือสแกน QR กันค่ะ', 'warn'); });
          }
        }
      } catch (e) {}""")

# 4) PYMK search: look up @username on cloud (debounced)
rep("""    document.getElementById('pymkSearchInput')?.addEventListener('input', () => {
      if (typeof renderPeopleYouMayKnow === 'function') renderPeopleYouMayKnow();
    });""", """    let __pymkCloudT = 0; // v2.90.3 ค้นหา @username บน Cloud (เพื่อนที่อยู่คนละเครื่อง)
    document.getElementById('pymkSearchInput')?.addEventListener('input', () => {
      if (typeof renderPeopleYouMayKnow === 'function') renderPeopleYouMayKnow();
      clearTimeout(__pymkCloudT);
      const q = String(document.getElementById('pymkSearchInput')?.value || '').trim().toLowerCase().replace(/^@/, '');
      if (!/^[a-z0-9._]{3,20}$/.test(q) || !window.YukoCloud || !window.YukoCloud.findByUsername) return;
      __pymkCloudT = setTimeout(async () => {
        try {
          const before = (state.users || []).length;
          const u = await window.YukoCloud.findByUsername(q);
          const cur = String(document.getElementById('pymkSearchInput')?.value || '').trim().toLowerCase().replace(/^@/, '');
          if (u && cur === q) {
            if ((state.users || []).length !== before) { try { saveState(); } catch (e) {} }
            if (typeof renderPeopleYouMayKnow === 'function') renderPeopleYouMayKnow();
          }
        } catch (e) {}
      }, 600);
    });""")

# 5) alerts only on the recipient's own device/session
rep("""      if (opts.playSound !== false) {
        if (typeof playFriendReqChime === 'function') playFriendReqChime();""", """      const __forMe = !item.toUserId || item.toUserId === state.currentUserId; // v2.90.3 แจ้งเตือนของคนอื่น ห้ามเด้ง/มีเสียงที่เครื่องผู้ส่ง
      if (__forMe && opts.playSound !== false) {
        if (typeof playFriendReqChime === 'function') playFriendReqChime();""")
rep("""      if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        try { new Notification(item.title, { body: item.body, icon: item.fromAvatar || undefined }); } catch (e) {}
      }
      const tab = document.getElementById('tab-notifications');""", """      if (__forMe && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        try { new Notification(item.title, { body: item.body, icon: item.fromAvatar || undefined }); } catch (e) {}
      }
      const tab = document.getElementById('tab-notifications');""")

rep("""    const APP_VERSION = '2.90.2';""", """    const APP_VERSION = '2.90.3';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.90.3', date: '2026-12-20', items: ['เพิ่มเพื่อนข้ามเครื่องได้ง่ายขึ้น: พิมพ์ @username ของเพื่อนในช่องค้นหาเพื่อน ระบบจะค้นจาก Cloud ให้ แม้เพื่อนจะอยู่คนละเครื่อง แล้วกดเพิ่มเพื่อนได้ทันที (อีกฝั่งได้แจ้งเตือน + เสียง)', 'แก้บั๊ก: กดเพิ่มเพื่อนแล้วแจ้งเตือน "…แอดเพิ่มเพื่อนคุณ" ไปเด้งที่เครื่องของคนกดเอง — ตอนนี้เสียง/ป๊อปอัปขึ้นเฉพาะเครื่องของผู้รับเท่านั้น', 'แจ้งเตือนให้รู้ชัดเมื่อส่งคำขอไม่สำเร็จ (เพื่อนยังไม่ได้เชื่อม Cloud / กฎ Firestore ยังไม่อัปเดต) แทนการเงียบหาย'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.90.3')
