"""v2.90.5 — @username ซิงก์ข้ามเครื่อง + "คนที่คุณอาจรู้จัก" ดึงสมาชิกจาก Cloud — python3 tools/patch_v2_90_5.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

rep("""      function applyRemoteProfile(u, p) {
        if (!u || !p) return;
        stampProfileChanges(u); // v2.88.1""", """      function applyRemoteProfile(u, p) {
        if (!u || !p) return;
        // v2.90.5 เปลี่ยน @username ที่เครื่องหนึ่ง → เครื่องอื่นของบัญชีเดียวกันรับตาม (ไม่ดันชื่อเก่ากลับขึ้น Cloud)
        if (p.username && p.username !== u.username && Number(p.renamedAt || 0) > Number(u.renamedAt || 0)) {
          u.username = String(p.username).toLowerCase(); u.renamedAt = Number(p.renamedAt);
        }
        stampProfileChanges(u); // v2.88.1""")
rep("""      function refreshFromProfile(u, p) {
        if (!u || !p) return;""", """      function refreshFromProfile(u, p) {
        if (!u || !p) return;
        if (p.username && u.cloudUid && u.id !== state.currentUserId) u.username = String(p.username).toLowerCase(); // v2.90.5""")

# PYMK suggestions from cloud
rep("""      C.findByUsername = async function (un) {""", """      // v2.90.5 "คนที่คุณอาจรู้จัก": ดึงสมาชิกล่าสุดจาก Cloud (ครั้งละ 15 คน, ไม่เกินทุก 5 นาที)
      C.loadSuggestions = async function (force) {
        const me = myUid();
        if (!me || !C.db) return 0;
        if (!force && C.__sugAt && Date.now() - C.__sugAt < 300000) return 0;
        C.__sugAt = Date.now();
        let n = 0;
        try {
          const snap = await C.db.collection('users').orderBy('updatedAt', 'desc').limit(15).get();
          snap.forEach(d => {
            if (d.id === me) return;
            const p = d.data() || {};
            if (!p.username) return;
            let u = (state.users || []).find(x => x.cloudUid === d.id);
            if (!u) {
              u = (state.users || []).find(x => !x.cloudUid && x.id !== state.currentUserId && String(x.username || '').toLowerCase() === String(p.username).toLowerCase());
              if (!u) { u = { id: 'u_c_' + d.id, username: String(p.username).toLowerCase(), displayName: p.displayName || p.username, userCall: p.userCall || '', bio: '', avatar: '', role: 'member', createdAt: Number(p.createdAt || Date.now()), friends: [], friendRequestsSent: [], friendRequestsReceived: [] }; state.users.push(u); n++; }
              u.cloudUid = d.id;
            }
            refreshFromProfile(u, p);
          });
          try { saveState(); } catch (e) {}
          if (typeof renderPeopleYouMayKnow === 'function') renderPeopleYouMayKnow();
        } catch (e) { fsErr(e); }
        return n;
      };
      C.findByUsername = async function (un) {""")
# trigger after friend sync starts
rep("""        unsub = C.db.collection('friendships').where('users', 'array-contains', uid).onSnapshot(""",
"""        setTimeout(() => { try { C.loadSuggestions(); } catch (e) {} }, 1500); // v2.90.5
        unsub = C.db.collection('friendships').where('users', 'array-contains', uid).onSnapshot(""")

rep("""    const APP_VERSION = '2.90.4';""", """    const APP_VERSION = '2.90.5';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.90.5', date: '2026-12-20', items: ['"คนที่คุณอาจรู้จัก" แสดงสมาชิกทุกคนในระบบจาก Cloud (ไม่ใช่แค่คนที่เคยเจอในเครื่องนี้) กดเพิ่มเพื่อนได้ทันที อีกฝั่งได้แจ้งเตือน', 'แก้บั๊ก: เปลี่ยน @username ที่เครื่องหนึ่งแล้ว อีกเครื่องของบัญชีเดียวกันดันชื่อผู้ใช้เก่ากลับขึ้น Cloud'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.90.5')
