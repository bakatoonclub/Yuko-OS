p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("""        const provider = new window.firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        const cred = await C.auth.signInWithPopup(provider);
        C.user = cred.user;
        return cred.user;
      };""","""        if (navigator.brave) return C.signInWithGoogleGis(); /* v2.231.2 Brave บล็อก popup ของ Firebase → ขึ้น The requested action is invalid */
        const provider = new window.firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        let cred;
        try { cred = await C.auth.signInWithPopup(provider); }
        catch (e) {
          const cd = String((e && e.code) || '');
          if (cd === 'auth/popup-closed-by-user' || cd === 'auth/popup-blocked' || cd === 'auth/internal-error' || cd === 'auth/web-storage-unsupported' || cd === 'auth/invalid-action-code') return C.signInWithGoogleGis();
          throw e;
        }
        C.user = cred.user;
        return cred.user;
      };""")
rep("const APP_VERSION = '2.231.1';","const APP_VERSION = '2.231.2';")
rep("      { v: '2.231.1',","      { v: '2.231.2', date: '2026-12-20', how: ['แก้ล็อกอิน Google บนคอมที่ขึ้นหน้าต่าง The requested action is invalid (พบใน Brave): Brave ใช้ตัวเลือกบัญชี Google แบบเดียวกับมือถือ และเบราว์เซอร์อื่นถ้า popup พังจะสลับมาใช้วิธีนี้อัตโนมัติ'], pub: ['แก้เข้าสู่ระบบด้วย Google ไม่ได้บนคอม/Brave'], items: ['signInWithGooglePopup'] },\n      { v: '2.231.1',")
open(p,'w',encoding='utf-8').write(s)
