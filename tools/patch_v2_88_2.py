"""v2.88.2 — Google ทุกทางต้องเข้าบัญชี Cloud เดียวกัน + ชื่อตั้งต้น "พี่แบงค์" ไม่ชนะชื่อจริง — python3 tools/patch_v2_88_2.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

# ---------- helpers ใน Link module ----------
rep("""      C.isLinked = linked;""", """      C.isLinked = linked;
      // ชื่อตั้งต้นที่ระบบใส่ให้ (พี่แบงค์/คุณ) → ใช้ชื่อจาก Google แทน แต่ไม่ให้ชนะชื่อที่ตั้งเองบน Cloud (เวลา = 0)
      C.fixPlaceholderName = function (u, googleName) {
        const nm = String(googleName || '').trim();
        if (!u || !nm) return;
        if (!['', 'พี่แบงค์', 'คุณ'].includes(String(u.displayName || '').trim())) return;
        u.displayName = nm; u.userCall = nm; u.nameUpdatedAt = 0; u.lastNameChangeTs = 0;
        if (typeof savePermanentNameEntry === 'function') savePermanentNameEntry(u.id, nm, nm, 1);
        if (u.id === state.currentUserId && state.settings) { state.settings.userName = nm; state.settings.userCall = nm; state.settings.nameUpdatedAt = 0; state.settings.lastNameChangeTs = 0; }
      };
      // ทางสำรองของปุ่ม Google (Google Identity Services) → เข้า Firebase ด้วยโทเคนเดียวกัน ได้บัญชี Cloud เดียวกับเครื่องอื่น
      C.signInWithGoogleToken = async function (tok) {
        await C.init();
        if (!C.ready || !tok) return null;
        const cred = window.firebase.auth.GoogleAuthProvider.credential(tok.idToken || null, tok.accessToken || null);
        const r = await C.auth.signInWithCredential(cred);
        C.user = r.user;
        return r.user;
      };
      C.linkCurrentWithGoogleToken = async function (tok, googleName) {
        const u = me();
        if (!u) return false;
        C.fixPlaceholderName(u, googleName);
        try {
          const fbUser = await C.signInWithGoogleToken(tok);
          if (!fbUser) return false;
          if (u.email && String(fbUser.email || '').toLowerCase() !== String(u.email).toLowerCase()) return false;
          await C.adoptFirebaseUser(u, fbUser);
          C.refreshLinkUi();
          return true;
        } catch (e) {
          C.lastSyncError = (e && (e.code || e.message)) || String(e);
          C.refreshLinkUi();
          return false;
        }
      };""")

# ---------- ปุ่ม Google ทาง Firebase popup: แก้ชื่อตั้งต้นก่อนผูก ----------
rep("""            if (typeof rememberCurrentDeviceForUser === 'function') rememberCurrentDeviceForUser(__gu);
            await window.YukoCloud.adoptFirebaseUser(__gu, __fbUser).catch(() => null);""", """            if (typeof rememberCurrentDeviceForUser === 'function') rememberCurrentDeviceForUser(__gu);
            if (window.YukoCloud.fixPlaceholderName) window.YukoCloud.fixPlaceholderName(__gu, __fbUser.displayName || ''); // v2.88.2
            await window.YukoCloud.adoptFirebaseUser(__gu, __fbUser).catch(() => null);""")

# ---------- ปุ่ม Google ทางสำรอง: เดิมไม่เข้า Cloud เลย ----------
rep("""              state.loggedOut = false;
              if (typeof rememberCurrentDeviceForUser === 'function') {
                const _gu = (state.users || []).find(x => x.id === state.currentUserId);
                if (_gu) rememberCurrentDeviceForUser(_gu);
              }
              saveState();
              document.getElementById('authModal').classList.add('hidden');""", """              state.loggedOut = false;
              if (typeof rememberCurrentDeviceForUser === 'function') {
                const _gu = (state.users || []).find(x => x.id === state.currentUserId);
                if (_gu) rememberCurrentDeviceForUser(_gu);
              }
              // v2.88.2 เดิมทางนี้ไม่เข้า Cloud → คนละเครื่องได้ชื่อ/ข้อมูลไม่ตรงกัน
              if (window.YukoCloud && window.YukoCloud.linkCurrentWithGoogleToken) {
                const __ok = await window.YukoCloud.linkCurrentWithGoogleToken({ accessToken: resp.access_token }, String(prof.name || '').trim());
                if (!__ok) showToast('เข้าสู่ระบบแล้ว แต่ยังซิงก์ข้ามเครื่องไม่ได้ — ไปที่ เมนู → แถบเหลือง → ซิงก์ด้วย Google ค่ะ', 'warn');
              }
              saveState();
              document.getElementById('authModal').classList.add('hidden');""")

rep("""    const APP_VERSION = '2.88.1';""", """    const APP_VERSION = '2.88.2';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.88.2', date: '2026-12-19', items: ['แก้บั๊ก: ล็อกอินด้วย Google ทั้ง iPhone และ iPad แต่ชื่อไม่ตรงกัน (เครื่องหนึ่งขึ้น "พี่แบงค์") — ปุ่ม Google ทางสำรอง (ตอนหน้าต่าง Google ของ Cloud เปิดไม่ได้ เช่นเปิดจากไอคอนหน้าโฮม) เดิมไม่เข้าบัญชี Cloud ตอนนี้เข้าบัญชีเดียวกันทุกครั้ง', 'ชื่อตั้งต้น "พี่แบงค์" / "คุณ" ถูกแทนด้วยชื่อจากบัญชี Google และไม่ทับชื่อที่ตั้งเองไว้บน Cloud'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.88.2')
