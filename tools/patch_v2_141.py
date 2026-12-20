"""v2.141.0 แก้ล็อกอิน Google: แสดงรหัส error จริง, popup ถูกบล็อก (iOS แอปหน้าจอโฮม) → redirect, รับผล redirect หลังกลับมา"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.140.0';", "const APP_VERSION = '2.141.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.141.0', date: '2026-12-20', pub: ['แก้ปัญหาเข้าสู่ระบบด้วย Google ไม่ได้บนมือถือ และแสดงสาเหตุให้ชัดเจนเมื่อผิดพลาด'], items: ['startGoogleAccountLogin: เมื่อ popup ถูกบล็อก/ไม่รองรับ (iOS โหมดแอป) → signInWithRedirect แล้วรับผลด้วย getRedirectResult หลังกลับมา', 'error อื่น (unauthorized-domain, network, internal) แสดงรหัสจริง + วิธีแก้ แทนที่จะตกไปหน้า Google Error 400 ของ OAuth เดิม', 'ปุ่มเชื่อม Google ใน Cloud ก็แสดงรหัส error'] },\n")
rep("async function startGoogleAccountLogin(linkCurrentOpt) {", "async function startGoogleAccountLogin(linkCurrentOpt, preFbUser) {")
rep("""        try { __fbUser = await window.YukoCloud.signInWithGooglePopup(); }
        catch (err) {
          if (err && (err.code === 'auth/popup-closed-by-user' || err.code === 'auth/cancelled-popup-request')) { showToast('ยกเลิกการเข้าสู่ระบบด้วย Google ค่ะ', 'info'); return; }
          __fbUser = null; // popup ถูกบล็อก/เน็ตมีปัญหา → ใช้วิธีเดิมด้านล่าง
        }""",
"""        try { __fbUser = preFbUser || await window.YukoCloud.signInWithGooglePopup(); }
        catch (err) {
          const __code = (err && err.code) || '';
          if (__code === 'auth/popup-closed-by-user' || __code === 'auth/cancelled-popup-request') { showToast('ยกเลิกการเข้าสู่ระบบด้วย Google ค่ะ', 'info'); return; }
          if (__code === 'auth/popup-blocked' || __code === 'auth/operation-not-supported-in-this-environment' || __code === 'auth/web-storage-unsupported') {
            try { localStorage.setItem('yuko_g_redirect', '1'); showToast('กำลังพาไปล็อกอินด้วย Google...', 'info'); await window.YukoCloud.signInWithGoogleRedirect(); return; } catch (e2) { err = e2; }
          }
          const __c2 = (err && err.code) || __code || 'unknown';
          const __hint = __c2 === 'auth/unauthorized-domain' ? 'โดเมนนี้ยังไม่ได้อนุญาตใน Firebase (Authentication > Settings > Authorized domains > เพิ่ม bakatoonclub.github.io)'
            : __c2 === 'auth/network-request-failed' ? 'เน็ตมีปัญหา ลองใหม่อีกครั้ง'
            : __c2 === 'auth/operation-not-allowed' ? 'ยังไม่ได้เปิด Google ใน Firebase (Authentication > Sign-in method)'
            : __c2 === 'auth/internal-error' || __c2 === 'auth/invalid-api-key' ? 'Firebase ตอบผิดพลาด ลองใหม่หรือเปิดใน Safari/Chrome ปกติ'
            : 'ลองใหม่หรือเปิดลิงก์ใน Safari/Chrome ปกติ';
          showToast(`ล็อกอิน Google ไม่สำเร็จ [${__c2}] — ${__hint}`, 'error');
          try { showAuthFeedback(`Google: ${__c2} — ${__hint}`, 'error'); } catch (e3) {}
          return;
        }""")
rep("      C.adoptFirebaseUser = async function (u, fbUser) { return reconcile(u, fbUser); };",
"""      C.signInWithGoogleRedirect = async function () {
        await C.init();
        if (!C.ready) throw new Error('cloud not ready');
        const provider = new window.firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        await C.auth.signInWithRedirect(provider);
      };
      // กลับมาจาก redirect → จบการล็อกอินต่อ
      setTimeout(async () => {
        try {
          if (localStorage.getItem('yuko_g_redirect') !== '1') return;
          localStorage.removeItem('yuko_g_redirect');
          await C.init(); if (!C.ready) return;
          const r = await C.auth.getRedirectResult();
          if (r && r.user) { C.user = r.user; if (typeof startGoogleAccountLogin === 'function') startGoogleAccountLogin(false, r.user); }
        } catch (e) { try { showToast('ล็อกอิน Google ไม่สำเร็จ [' + ((e && e.code) || 'redirect') + ']', 'error'); } catch (e2) {} }
      }, 2500);
      C.adoptFirebaseUser = async function (u, fbUser) { return reconcile(u, fbUser); };""")
rep("""        try {
          const fbUser = await C.signInWithGooglePopup();
          if (!fbUser) { msg('เชื่อมต่อ Cloud ไม่ได้'); return; }""", """        try {
          const fbUser = await C.signInWithGooglePopup();
          if (!fbUser) { msg('เชื่อมต่อ Cloud ไม่ได้'); return; }""")
open(path, 'w', encoding='utf-8').write(s)
