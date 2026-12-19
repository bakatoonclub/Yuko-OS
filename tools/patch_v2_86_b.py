"""v2.86.0 (ส่วน B) — ชื่อบัญชีเดียวกันทุกเครื่อง: Cloud ชนะชื่อเริ่มต้น "พี่แบงค์" + ซิงก์ชื่อ realtime — python3 tools/patch_v2_86_b.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

# 1) ชื่อจาก Cloud: ใช้เมื่อใหม่กว่าหรือเท่ากัน หรือเมื่อชื่อในเครื่องเป็นชื่อเริ่มต้น (พี่แบงค์/คุณ)
rep("""        const rTs = Number(p.nameUpdatedAt || 0);
        const lTs = Number(u.nameUpdatedAt || u.lastNameChangeTs || 0);
        if (p.displayName && rTs > lTs) {""", """        const rTs = Number(p.nameUpdatedAt || 0);
        const lTs = Number(u.nameUpdatedAt || u.lastNameChangeTs || 0);
        const PH = ['', 'พี่แบงค์', 'คุณ']; // v2.86.0 ชื่อเริ่มต้นที่ระบบใส่ให้ ห้ามชนะชื่อจริงบน Cloud
        const isPh = (n) => PH.includes(String(n || '').trim());
        if (p.displayName && p.displayName !== u.displayName && (rTs >= lTs || (isPh(u.displayName) && !isPh(p.displayName)))) {""")
rep("""        if (p.bio && !u.bio) u.bio = p.bio;
      }""", """        if (p.bio && !u.bio) u.bio = p.bio;
        if (u.id === state.currentUserId) {
          try { if (typeof syncSettingsForm === 'function') syncSettingsForm(); } catch (e) {}
          try { if (typeof renderProfileTimeline === 'function') renderProfileTimeline(); } catch (e) {}
        }
      }""")

# 2) profile ส่งเวลาเปลี่ยนชื่อที่ใหม่สุด (รวมจาก settings)
rep("""          nameUpdatedAt: Number(u.nameUpdatedAt || u.lastNameChangeTs || 0),
          createdAt: Number(u.createdAt || Date.now()),""", """          nameUpdatedAt: Math.max(Number(u.nameUpdatedAt || u.lastNameChangeTs || 0), (u.id === state.currentUserId && state.settings && state.settings.userName === u.displayName) ? Number(state.settings.nameUpdatedAt || 0) : 0),
          createdAt: Number(u.createdAt || Date.now()),""")

# 3) reconcile: ใช้ workspace ก่อน แล้วค่อยใช้โปรไฟล์ (โปรไฟล์คือความจริงของชื่อ ไม่ให้ settings เก่าทับ)
rep("""        if (pSnap.exists) applyRemoteProfile(u, pSnap.data());
        if (wSnap.exists) {""", """        if (wSnap.exists) {""")
rep("""          u.cloudWsTs = Number(remote.updatedAt || 0);
        }
        u.cloudLinkedAt = u.cloudLinkedAt || Date.now();""", """          u.cloudWsTs = Number(remote.updatedAt || 0);
        }
        if (pSnap.exists) applyRemoteProfile(u, pSnap.data()); // v2.86.0 หลัง workspace
        u.cloudLinkedAt = u.cloudLinkedAt || Date.now();""")

# 4) เปิดแอปทุกครั้ง: ดึงของล่าสุด + ฟังโปรไฟล์ตัวเองแบบ realtime (เปลี่ยนชื่อที่ iPhone → iPad เปลี่ยนตาม)
rep("""      C.adoptFirebaseUser = async function (u, fbUser) { return reconcile(u, fbUser); };
""", """      C.adoptFirebaseUser = async function (u, fbUser) { return reconcile(u, fbUser); };

      // v2.86.0 ชื่อ/โปรไฟล์ตรงกันทุกเครื่อง: เปิดแอปแล้วดึงของล่าสุด + ฟังการเปลี่ยนแปลงโปรไฟล์ตัวเองแบบ realtime
      let profUnsub = null, profUid = '', pulledUid = '';
      C.stopProfileSync = function () { if (profUnsub) { try { profUnsub(); } catch (e) {} } profUnsub = null; profUid = ''; };
      C.startProfileSync = function () {
        const u = currentLocalUser();
        if (!C.ready || !C.user || !u || u.cloudUid !== C.user.uid) return;
        const uid = C.user.uid;
        if (pulledUid !== uid) { pulledUid = uid; reconcile(u, C.user).catch(() => {}); }
        if (profUid === uid) return;
        C.stopProfileSync();
        profUid = uid;
        profUnsub = C.db.collection('users').doc(uid).onSnapshot(snap => {
          const cu = currentLocalUser();
          if (!snap.exists || !cu || cu.cloudUid !== uid) return;
          const before = cu.displayName + '|' + (cu.userCall || '');
          applyRemoteProfile(cu, snap.data());
          if (before !== cu.displayName + '|' + (cu.userCall || '')) {
            try { saveState(); } catch (e) {}
            if (typeof saveMemberRegistry === 'function') saveMemberRegistry();
            try { if (typeof renderFeedPosts === 'function') renderFeedPosts(); } catch (e) {}
          }
        }, () => {});
      };
      window.addEventListener('yukocloud:linked', () => { pulledUid = C.user ? C.user.uid : ''; C.startProfileSync(); });
      window.addEventListener('yukocloud:auth', () => { if (C.user) C.startProfileSync(); else { C.stopProfileSync(); pulledUid = ''; } });
""")
rep("""      C.signOut = async function () {
        clearTimeout(syncTimer);""", """      C.signOut = async function () {
        if (C.stopProfileSync) C.stopProfileSync();
        clearTimeout(syncTimer);""")

rep("""'QR มีรหัสลับประจำบัญชี กันคนอื่นปลอมเป็นเพื่อนโดยไม่ได้สแกนจริง'] },""", """'QR มีรหัสลับประจำบัญชี กันคนอื่นปลอมเป็นเพื่อนโดยไม่ได้สแกนจริง', 'แก้บั๊ก: ล็อกอินอีเมลเดียวกันบนอีกเครื่อง (เช่น iPad) แล้วชื่อกลายเป็น "พี่แบงค์" — ตอนนี้ใช้ชื่อจริงจาก Cloud เสมอ และเปลี่ยนชื่อที่เครื่องหนึ่ง อีกเครื่องเปลี่ยนตามทันที'] },""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.86.0 B')
