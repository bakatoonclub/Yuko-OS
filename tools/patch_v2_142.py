"""v2.142.0 Google login บน iOS: เลิก redirect (หน้า firebaseapp.com 'requested action is invalid') → ใช้ Google Identity Services (ID token) + signInWithCredential"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.141.0';", "const APP_VERSION = '2.142.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.142.0', date: '2026-12-20', pub: ['แก้การเข้าสู่ระบบด้วย Google บน iPad/iPhone ที่ขึ้นหน้า \"The requested action is invalid\"'], items: ['เลิกใช้ signInWithRedirect (Safari ตัด storage ข้ามโดเมนทำให้หน้า firebaseapp.com ใช้ไม่ได้)', 'ใช้ Google Identity Services: แสดงแผ่นปุ่ม Google (#gisSheet) → ได้ ID token → firebase signInWithCredential ไม่ผ่านหน้า handler', 'ถ้า popup ปกติใช้ได้ยังใช้ popup เหมือนเดิม'] },\n")
# replace redirect branch with GIS sheet
rep("""            try { localStorage.setItem('yuko_g_redirect', '1'); showToast('กำลังพาไปล็อกอินด้วย Google...', 'info'); await window.YukoCloud.signInWithGoogleRedirect(); return; } catch (e2) { err = e2; }""",
"""            try {
              const gu = await window.YukoCloud.signInWithGoogleGis();
              if (gu) { __fbUser = gu; err = null; }
            } catch (e2) { err = e2; }
            if (__fbUser) { /* สำเร็จด้วย GIS → ไปต่อด้านล่าง */ } else if (err && err.__cancel) { return; }""")
# the catch continues to error toast after this; guard it
rep("          const __c2 = (err && err.code) || __code || 'unknown';", "          if (__fbUser) { /* ok */ } else {\n          const __c2 = (err && err.code) || (err && err.message) || __code || 'unknown';")
rep("""          try { showAuthFeedback(`Google: ${__c2} — ${__hint}`, 'error'); } catch (e3) {}
          return;
        }""", """          try { showAuthFeedback(`Google: ${__c2} — ${__hint}`, 'error'); } catch (e3) {}
          return;
          }
        }""")
# GIS function
rep("""      C.signInWithGoogleRedirect = async function () {
        await C.init();
        if (!C.ready) throw new Error('cloud not ready');
        const provider = new window.firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        await C.auth.signInWithRedirect(provider);
      };""", """      C.signInWithGoogleGis = function () {
        return new Promise(async (resolve, reject) => {
          try {
            await C.init(); if (!C.ready) return reject(new Error('cloud not ready'));
            const cid = ((state.drive && state.drive.clientId) || '137988400234-j2806mc91n5l28la6ltak1h8c4hbhj8h.apps.googleusercontent.com').trim();
            for (let i = 0; i < 30 && !(window.google && window.google.accounts && window.google.accounts.id); i++) await new Promise(r => setTimeout(r, 200));
            if (!(window.google && window.google.accounts && window.google.accounts.id)) return reject(new Error('gis not loaded'));
            document.getElementById('gisSheet')?.remove();
            const sh = document.createElement('div'); sh.id = 'gisSheet';
            sh.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:20px';
            sh.innerHTML = '<div style="background:#18191a;border:1px solid rgba(255,255,255,.15);border-radius:20px;padding:20px;max-width:340px;width:100%;text-align:center;color:#fff"><div style="font-weight:800;font-size:16px">เข้าสู่ระบบด้วย Google</div><div style="font-size:12px;color:#94a3b8;margin:6px 0 14px">แตะปุ่มด้านล่างแล้วเลือกบัญชี Google</div><div id="gisBtnBox" style="display:flex;justify-content:center;min-height:44px"></div><button id="gisCancel" style="margin-top:14px;font-size:12px;color:#94a3b8;text-decoration:underline">ยกเลิก</button></div>';
            document.body.appendChild(sh);
            const done = (fn, v) => { sh.remove(); fn(v); };
            sh.querySelector('#gisCancel').onclick = () => { const e = new Error('cancel'); e.__cancel = true; done(reject, e); };
            window.google.accounts.id.initialize({
              client_id: cid, use_fedcm_for_prompt: true, auto_select: false,
              callback: async (resp) => {
                try {
                  if (!resp || !resp.credential) throw new Error('no credential');
                  const cred = window.firebase.auth.GoogleAuthProvider.credential(resp.credential);
                  const r = await C.auth.signInWithCredential(cred);
                  C.user = r.user; done(resolve, r.user);
                } catch (e) { done(reject, e); }
              }
            });
            window.google.accounts.id.renderButton(sh.querySelector('#gisBtnBox'), { theme: 'filled_blue', size: 'large', shape: 'pill', text: 'continue_with', width: 280 });
          } catch (e) { reject(e); }
        });
      };""")
# remove the redirect-result block
import re
a = s.index("      // กลับมาจาก redirect → จบการล็อกอินต่อ")
b = s.index("      C.adoptFirebaseUser = async function (u, fbUser)")
assert b > a and b - a < 2500
s = s[:a] + s[b:]
open(path, 'w', encoding='utf-8').write(s)
