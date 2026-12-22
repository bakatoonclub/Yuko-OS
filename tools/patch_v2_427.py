from pathlib import Path
p=Path('index.html');s=p.read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,(a[:90],s.count(a))
 s=s.replace(a,b)
def block(a,b,new):
 global s
 assert s.count(a)==s.count(b)==1
 i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
rep("const APP_VERSION = '2.426.0';", "const APP_VERSION = '2.427.0';")
rep('const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      { v:'2.427.0', date:'2026-12-22', pub:['ปรับการสมัครและเข้าสู่ระบบด้วยอีเมลให้ใช้บัญชีเดียวกันข้ามเครื่อง', 'เพิ่มลิงก์ตั้งรหัสผ่านใหม่ และตรวจสถานะยืนยันอีเมล', 'ผูกช่องทางเข้าสู่ระบบเพิ่มได้จากหน้าตั้งค่าบัญชี เมื่อช่องทางนั้นพร้อมให้บริการ'], dev:['Firebase-first login/signup; no local hash authorization fallback; emailVerified derives from Firebase; transactional username claim and failed signup rollback; real Firebase popup/link adapters for Facebook, X and configured LINE OIDC; provider enablement remains external'], items:[] },""")
rep('<p class="text-[11px] text-slate-400 text-center">เข้าสู่ระบบได้ด้วย Username หรืออีเมล (รหัสผ่านเข้ารหัส SHA-256)</p>', '''<button type="button" id="btnAuthResetPassword" class="w-full py-2 text-sky-300 text-xs">ลืมรหัสผ่าน / ตั้งรหัสผ่านใหม่</button><p class="text-[11px] text-slate-400 text-center">เข้าเครื่องใหม่ด้วยอีเมลที่ใช้สมัคร หรือเลือกช่องทางเดิม</p>''')
rep('Google ใช้งานได้ทันที • Facebook / X / LINE รอผูก Developer App ID','เลือกช่องทางที่เคยใช้สมัคร หากยังไม่พร้อมใช้งาน กรุณาใช้ Google หรืออีเมล')
rep('รหัสเชิญ 6 หลัก (ถ้ามี — ไม่ต้องกรอกก็ได้) อีเมล)', 'รหัสเชิญ 6 หลัก (ถ้ามี)')
rep('    const loginGuard = { fails: 0, lockUntil: 0 };',Path('tools/auth_v2427_helpers.js').read_text()+'\n    const loginGuard = { fails: 0, lockUntil: 0 };')
# Login credentials are always verified by Firebase; a local password hash is not authentication.
block('      let __localOk = Boolean(u && u.pwHash', '      if (!__localOk) {', '''      let __localOk = false;
      const cloudEmail = un.includes('@') ? un : ((u && u.email) || '');
      if (!cloudEmail) { showAuthFeedback('เข้าเครื่องใหม่ด้วยอีเมลที่ใช้สมัคร แทน Username','warn'); return; }
      try {
        const C = await rwAuthReady();
        showAuthFeedback('กำลังเข้าสู่ระบบ…','ok');
        const account = await C.signInAndAdopt(cloudEmail,pw,h);
        if (account) {u=account;__localOk=true;}
      } catch(err) { showAuthFeedback(rwAuthMessage(err),'error'); return; }
''')
rep("if (window.YukoCloud && window.YukoCloud.afterLocalLogin) window.YukoCloud.afterLocalLogin(u, pw); // v2.85.0 เบื้องหลัง", "// Authentication was completed before activating this workspace.")
# A draft invite or browser-generated code must never mark an email verified.
block('      let otpVerified = false;', '      const newUser = {', '''      if (!document.getElementById('regAcceptTerms')?.checked) { showAuthFeedback('กรุณาอ่านและยอมรับข้อตกลงก่อนสมัคร','warn'); return; }
      const C = await rwAuthReady();
      showAuthFeedback('กำลังสร้างบัญชี…','ok');
      const firebaseUser = await C.registerEmail(email,password,username);
      const emailVerified = !!firebaseUser.emailVerified;
''')
rep("        id: 'u_' + Date.now(),\n        username,\n        displayName,", "        id: 'u_' + Date.now(),\n        cloudUid: firebaseUser.uid,\n        username,\n        displayName,")
rep("        role: safeRole,", "        role: 'member',")
rep("perms: defaultPermsForRole(safeRole)", "perms: defaultPermsForRole('member')")
rep("if (window.YukoCloud && window.YukoCloud.afterLocalLogin) window.YukoCloud.afterLocalLogin(newUser, password); // v2.85.0 เบื้องหลัง", "await C.adoptFirebaseUser(newUser,firebaseUser);\n      try { await firebaseUser.sendEmailVerification(); showToast('ส่งลิงก์ยืนยันอีเมลแล้ว กรุณาตรวจกล่องจดหมายและสแปม','info'); } catch(err) { showToast('สร้างบัญชีแล้ว แต่ยังส่งอีเมลยืนยันไม่ได้ ลองส่งอีกครั้งที่ตั้งค่า','warn'); }")
# Prevent duplicate submissions and restore form controls on all exits.
for form,end in [('loginForm','    function yukoAgeFromBirthday'),('registerForm','    // ---- Voice Input')]:
 a=s.index("    document.getElementById('"+form+"').addEventListener('submit', async e => {")
 b=s.index(end,a);h=s[a:b];assert h.count('      e.preventDefault();')==1
 h=h.replace('      e.preventDefault();', "      e.preventDefault();\n      if(rwAuthPending) return; rwAuthPending=true;\n      const submit=e.currentTarget.querySelector('[type=submit]'); if(submit) submit.disabled=true;\n      try {")
 pos=h.rfind('    });');assert pos>=0
 h=h[:pos]+"      } catch(err) { showAuthFeedback(rwAuthMessage(err),'error'); } finally { rwAuthPending=false; if(submit) submit.disabled=false; }\n"+h[pos:]
 s=s[:a]+h+s[b:]
# Require real email verification from the provider. Local account labels cannot verify identity.
rep('        u.emailVerified = true;\n        u.verified = true;\n        const [pSnap', '        u.emailVerified = !!fbUser.emailVerified;\n        u.verified = !!fbUser.emailVerified;\n        if(fbUser.email) u.email=fbUser.email;\n        const [pSnap')
rep("if (!C.ready) return null;\n        let cred;\n        try { cred = await C.auth.signInWithEmailAndPassword(String(email).toLowerCase(), password); }\n        catch (e) { return null; }", "if (!C.ready) throw Object.assign(new Error('Unavailable'),{code:'auth/cloud-not-ready'});\n        const cred = await C.auth.signInWithEmailAndPassword(String(email).toLowerCase(), password);")
# Match only the cloud email-account construction block, never by an unverified email's owner label.
a=s.index('      C.signInAndAdopt = async function');b=s.index('      // Google ผ่าน Firebase',a)
h=s[a:b].replace('const isOwner = em === OWNER_EMAIL;', 'const isOwner = false;').replace('emailVerified: true,','emailVerified: !!cred.user.emailVerified,').replace('verified: true,','verified: !!cred.user.emailVerified,')
s=s[:a]+h+s[b:]
rep('      // เครื่องใหม่ที่ยังไม่มีบัญชีในเครื่อง', '''      C.registerEmail = async function(email,password,username) {
        await C.init();
        if(!C.ready || !C.auth || !C.db) throw Object.assign(new Error('Unavailable'),{code:'auth/cloud-not-ready'});
        const cred = await C.auth.createUserWithEmailAndPassword(email,password);
        try {
          const ref=C.db.collection('usernames').doc(username);
          await C.db.runTransaction(async tx=>{
            const snap=await tx.get(ref);
            if(snap.exists && snap.data().uid!==cred.user.uid) throw Object.assign(new Error('Username taken'),{code:'auth/username-in-use'});
            if(!snap.exists) tx.set(ref,{uid:cred.user.uid,ts:Date.now()});
          });
          C.user=cred.user; return cred.user;
        } catch(err) {
          try {await cred.user.delete();}catch(rollback){C.lastLinkError='signup-rollback-failed';}
          throw err;
        }
      };

      // เครื่องใหม่ที่ยังไม่มีบัญชีในเครื่อง''')
# Provider buttons now invoke real Firebase adapters rather than informational placeholders.
block("    document.getElementById('btnAuthFacebook')?.addEventListener('click', () => {", "    document.getElementById('btnGuestOpenRegister')", """    document.getElementById('btnAuthFacebook')?.addEventListener('click',()=>rwSocialLogin('facebook.com',false));
    document.getElementById('btnAuthX')?.addEventListener('click',()=>rwSocialLogin('twitter.com',false));
    document.getElementById('btnAuthLine')?.addEventListener('click',()=>rwSocialLogin('oidc.line',false));
""")
# Replace the local-only email change with Firebase's verified email change.
block("    document.getElementById('btnSecSaveEmail')?.addEventListener('click', () => {", "    document.getElementById('btnSecConnectGoogleEmail')", """    document.getElementById('btnSecSaveEmail')?.addEventListener('click',async()=>{
      const u=(state.users || []).find(x=>x.id===state.currentUserId);
      const email=String(document.getElementById('secNewEmail').value || '').trim().toLowerCase();
      if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)){showToast('กรุณากรอกอีเมลให้ถูกต้อง','warn');return;}
      try{
        const C=await rwAuthReady();
        if(!u || !C.auth.currentUser || C.auth.currentUser.uid!==u.cloudUid) throw Object.assign(new Error('Sign in'),{code:'auth/requires-recent-login'});
        await C.auth.currentUser.verifyBeforeUpdateEmail(email);
        document.getElementById('secNewEmail').value='';showToast('ส่งลิงก์ยืนยันอีเมลใหม่แล้ว เปิดลิงก์แล้วเข้าสู่ระบบอีกครั้ง','info');
      }catch(e){showToast(rwAuthMessage(e),'warn');}
    });

""")
# Verification always uses Firebase, never a self-generated mailto code.
block('    async function sendEmailVerificationLink(emailAddr) {', "    document.getElementById('btnSendEmailVerifyFromAbout')", """    async function sendEmailVerificationLink(emailAddr) {
      try{
        const C=await rwAuthReady(),user=C.auth.currentUser;
        if(!user || String(user.email || '').toLowerCase()!==String(emailAddr || '').trim().toLowerCase()) throw Object.assign(new Error('Sign in'),{code:'auth/requires-recent-login'});
        await user.reload();
        if(user.emailVerified){showToast('อีเมลนี้ยืนยันแล้ว','success');return;}
        await user.sendEmailVerification();showToast('ส่งลิงก์ยืนยันแล้ว กรุณาตรวจอีเมลและสแปม','info');
      }catch(e){showToast(rwAuthMessage(e),'warn');}
    }

""")
rep('            <button type="button" id="btnSecConnectGoogleEmail"', '''            <div class="flex flex-wrap gap-2 text-xs">
              <button type="button" id="btnAccountResetPassword" class="py-2 px-3 rounded-xl bg-slate-800">ตั้ง / เปลี่ยนรหัสผ่านทางอีเมล</button>
              <button type="button" id="btnAuthRefreshVerification" class="py-2 px-3 rounded-xl bg-slate-800">ตรวจสถานะยืนยันอีเมล</button>
              <button type="button" data-provider-link="facebook.com" class="py-2 px-3 rounded-xl bg-slate-800">ผูก Facebook</button>
              <button type="button" data-provider-link="twitter.com" class="py-2 px-3 rounded-xl bg-slate-800">ผูก X</button>
              <button type="button" data-provider-link="oidc.line" class="py-2 px-3 rounded-xl bg-slate-800">ผูก LINE</button>
            </div>
            <button type="button" id="btnSecConnectGoogleEmail"''')

for provider_id in ['btnAuthFacebook','btnAuthX','btnAuthLine']:
    rep('id="'+provider_id+'" class="', 'id="'+provider_id+'" hidden class="hidden ')
for provider in ['facebook.com','twitter.com','oidc.line']:
    rep('data-provider-link="'+provider+'" class="', 'data-provider-link="'+provider+'" hidden class="hidden ')
block('    // Auto-verify email when user taps ?verify_email=...&code=...','    // ---- Profile Overview, Highlights',"    // Old browser-generated verification links cannot verify a Firebase account.\n    (function handleEmailVerifyQuery() {\n      const q=new URLSearchParams(location.search);\n      if(q.has('verify_email')) {\n        sessionStorage.removeItem('yuko_email_verify_v1');\n        setTimeout(()=>showToast('กรุณาส่งลิงก์ยืนยันใหม่จากหน้าตั้งค่าบัญชี','info'),500);\n      }\n    })();\n\n")
p.write_text(s)
