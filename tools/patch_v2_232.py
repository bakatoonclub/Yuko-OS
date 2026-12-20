p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("    const FB_LOGIN_ENABLED = false;\n","""    const FB_APP_ID = ''; /* ใส่ App ID ของ Meta App (ตัวเลข ไม่ใช่ความลับ) แล้วระบบเปิดล็อกอิน Facebook ให้เอง — App Secret ห้ามใส่ในโค้ด ให้ใส่ที่ Firebase Console เท่านั้น */
    const FB_LOGIN_ENABLED = !!FB_APP_ID;
""")
rep("""      window.startFacebookLogin = async function () {""","""      let __fbSdk = null;
      function loadFbSdk() {
        if (__fbSdk) return __fbSdk;
        __fbSdk = new Promise((res, rej) => {
          const init = () => { try { window.FB.init({ appId: FB_APP_ID, cookie: false, xfbml: false, version: 'v19.0' }); res(window.FB); } catch (e) { rej(e); } };
          if (window.FB) return init();
          window.fbAsyncInit = init;
          const sc = document.createElement('script'); sc.async = true; sc.src = 'https://connect.facebook.net/th_TH/sdk.js'; sc.onerror = () => { __fbSdk = null; rej(new Error('fb sdk blocked')); }; document.head.appendChild(sc);
          setTimeout(() => { if (!window.FB) { __fbSdk = null; rej(new Error('fb sdk timeout')); } }, 12000);
        });
        return __fbSdk;
      }
      if (FB_LOGIN_ENABLED) { try { setTimeout(() => loadFbSdk().catch(() => {}), 2500); } catch (e) {} }
      /* ล็อกอินผ่าน Facebook SDK แล้วส่ง token ให้ Firebase — ไม่พึ่ง popup/storage ข้ามโดเมนของ Firebase จึงใช้ได้ทั้ง Chrome/Edge/Brave/Firefox/มือถือ */
      async function fbSdkLogin() {
        const C = window.YukoCloud; if (!(C.ready && C.auth)) { await C.init(); if (!C.ready) return null; }
        const FB = await loadFbSdk();
        const r = await new Promise(res => FB.login(x => res(x), { scope: 'email,public_profile' }));
        if (!r || !r.authResponse || !r.authResponse.accessToken) { const e = new Error('cancel'); e.code = 'auth/popup-closed-by-user'; throw e; }
        const cred = window.firebase.auth.FacebookAuthProvider.credential(r.authResponse.accessToken);
        const out = await C.auth.signInWithCredential(cred);
        C.user = out.user; try { out.user.__fbToken = r.authResponse.accessToken; } catch (e) {}
        return out.user;
      }
      window.startFacebookLogin = async function () {""")
rep("try { u = await window.YukoCloud.signInWithFacebookPopup(); }","try { u = FB_APP_ID ? await fbSdkLogin() : await window.YukoCloud.signInWithFacebookPopup(); }")
rep("const APP_VERSION = '2.231.4';","const APP_VERSION = '2.232.0';")
rep("      { v: '2.231.4',","      { v: '2.232.0', date: '2026-12-20', how: ['เตรียมล็อกอินด้วย Facebook ให้พร้อม: ใช้ Facebook SDK แล้วส่ง token ให้ Firebase (ไม่พึ่ง popup ของ Firebase ที่ถูกบล็อกในหลายเบราว์เซอร์) เปิดใช้ได้ทันทีเมื่อใส่ FB_APP_ID'], pub: ['เตรียมระบบล็อกอิน Facebook'], items: ['fbSdkLogin', 'FB_APP_ID'] },\n      { v: '2.231.4',")
open(p,'w',encoding='utf-8').write(s)
