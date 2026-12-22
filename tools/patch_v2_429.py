from pathlib import Path
p=Path('index.html');s=p.read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,(a[:90],s.count(a))
 s=s.replace(a,b)
rep("const APP_VERSION = '2.428.0';", "const APP_VERSION = '2.429.0';")
rep('const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      {v:'2.429.0',date:'2026-12-22',pub:['ปรับความปลอดภัยการเข้าสู่ระบบและการจัดการรหัสผ่านบัญชี'],dev:['Firebase is the credential authority; new email signup/login do not persist password hashes; delete legacy cached hash on reconciliation', 'Prepared Firebase Phone Auth sign-in/link with normal reCAPTCHA, E.164 input, six-digit OTP, resend cooldown, expiry handling, UID guard for linking, and consented profile setup for first login. Phone remains hidden until Firebase provider, SMS billing/regions and auth-providers.json are configured. No real SMS delivery has been tested'],items:[]},""")
rep("      '2.428.0':['ประวัติอัปเดต", "      '2.429.0':['ปรับความปลอดภัยของบัญชี และให้ระบบบัญชีตรวจสอบรหัสผ่านโดยตรง'],\n      '2.428.0':['ประวัติอัปเดต")
rep("      const h = await hashPassword(pw);", "      const h = undefined; // Password is sent only to Firebase, never retained for local authorization.")
rep("        pwHash: await hashPassword(password),\n", '')
rep("        u.emailVerified = !!fbUser.emailVerified;", "        delete u.pwHash;\n        u.emailVerified = !!fbUser.emailVerified;")
a=s.index('      C.signInAndAdopt = async function');b=s.index('      // Google ผ่าน Firebase',a);part=s[a:b];part=part.replace('            pwHash,\n','').replace('          u.pwHash = pwHash;','          delete u.pwHash;');s=s[:a]+part+s[b:]
rep("        'auth/operation-not-allowed':", """        'auth/invalid-phone-number':'กรุณากรอกเบอร์โทรพร้อมรหัสประเทศให้ถูกต้อง',
        'auth/invalid-verification-code':'รหัส OTP ไม่ถูกต้อง กรุณาตรวจ SMS',
        'auth/code-expired':'รหัสหมดอายุ กรุณาส่งรหัสใหม่',
        'auth/session-expired':'รหัสหมดอายุ กรุณาส่งรหัสใหม่',
        'auth/captcha-check-failed':'ยืนยัน reCAPTCHA ไม่สำเร็จ กรุณาลองส่งใหม่',
        'auth/quota-exceeded':'ส่ง SMS ถึงขีดจำกัดแล้ว กรุณาลองภายหลังหรือติดต่อผู้ดูแล',
        'auth/billing-not-enabled':'ช่องทาง SMS ยังไม่พร้อม กรุณาใช้ Google หรืออีเมล',
        'auth/operation-not-allowed':""")
rep('<button type="button" id="btnAuthResetPassword"', '<button type="button" id="btnAuthPhone" hidden class="hidden w-full py-2 text-sky-300 text-xs">เข้าสู่ระบบ / สมัครด้วยเบอร์โทร</button><button type="button" id="btnAuthResetPassword"')
rep('<button type="button" id="btnAccountResetPassword"', '<button type="button" id="btnLinkPhone" hidden class="hidden py-2 px-3 rounded-xl bg-slate-800">ผูกเบอร์โทร</button><button type="button" id="btnAccountResetPassword"')
rep("let enabled=['google.com','password'];", "let enabled=['google.com','password'];")
rep("['google.com','password','facebook.com','twitter.com','oidc.line'].includes(x)", "['google.com','password','phone','facebook.com','twitter.com','oidc.line'].includes(x)")
rep("const ids={'facebook.com':'btnAuthFacebook'", "const ids={'phone':'btnAuthPhone','facebook.com':'btnAuthFacebook'")
rep("      document.querySelectorAll('[data-provider-link]').forEach(b=>{b.hidden", "      const phoneLink=document.getElementById('btnLinkPhone');if(phoneLink){phoneLink.hidden=!enabled.includes('phone');phoneLink.classList.toggle('hidden',phoneLink.hidden);}\n      document.querySelectorAll('[data-provider-link]').forEach(b=>{b.hidden")
rep('    let rwAuthPending = false;',Path('tools/phone_auth_v2429.js').read_text()+'\n    let rwAuthPending = false;')

def block(a,b,new):
    global s
    assert s.count(a)==s.count(b)==1
    start=s.index(a);end=s.index(b,start);s=s[:start]+new+s[end:]
block("    document.getElementById('btnSecChangePw')?.addEventListener('click', async () => {","    document.getElementById('btnSecSaveEmail')","    document.getElementById('btnSecChangePw')?.addEventListener('click',async()=>{\n      const u=(state.users || []).find(x=>x.id===state.currentUserId);\n      const oldPw=document.getElementById('secOldPw').value,newPw=document.getElementById('secNewPw').value,confirmPw=document.getElementById('secConfirmPw').value;\n      if(!newPw || newPw.length<8 || newPw!==confirmPw){showToast('รหัสผ่านใหม่ต้องยาวอย่างน้อย 8 ตัว และตรงกับช่องยืนยัน','warn');return;}\n      const button=document.getElementById('btnSecChangePw');button.disabled=true;\n      try{\n        const C=await rwAuthReady(),fb=C.auth.currentUser;\n        if(!u || !fb || fb.uid!==u.cloudUid)throw Object.assign(new Error('Sign in'),{code:'auth/requires-recent-login'});\n        if(!fb.email || !(fb.providerData || []).some(p=>p.providerId==='password')){showToast('บัญชีนี้ยังไม่มีรหัสผ่าน กรุณาใช้ปุ่มตั้งรหัสผ่านทางอีเมลก่อน','info');return;}\n        const credential=window.firebase.auth.EmailAuthProvider.credential(fb.email,oldPw);\n        await fb.reauthenticateWithCredential(credential);await fb.updatePassword(newPw);\n        delete u.pwHash;saveState();showToast('เปลี่ยนรหัสผ่านบัญชีแล้ว','success');\n      }catch(e){showToast(rwAuthMessage(e),'warn');}\n      finally{button.disabled=false;['secOldPw','secNewPw','secConfirmPw'].forEach(id=>document.getElementById(id).value='');}\n    });\n\n")
rep('    function saveState() {','    function saveState() {\n      (state.users || []).forEach(u=>{if(u)delete u.pwHash;}); // Firebase exclusively verifies account credentials.')
rep('minlength="4" placeholder="รหัสผ่านใหม่ (4+ ตัว)"','minlength="8" placeholder="รหัสผ่านใหม่ (อย่างน้อย 8 ตัว)"')
rep('minlength="6" placeholder="ตั้งรหัสผ่าน (อย่างน้อย 6 ตัว)"','minlength="8" placeholder="ตั้งรหัสผ่าน (อย่างน้อย 8 ตัว)"')
rep('password.length < 6','password.length < 8')
rep('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษรค่ะ (ระบบ Cloud บังคับ ไม่งั้นเพื่อนจะไม่เห็นโพสต์ของคุณ)','กรุณาตั้งรหัสผ่านอย่างน้อย 8 ตัวอักษร')
rep('try { u.pwHash = await hashPassword(pw); } catch (e) {}','delete u.pwHash;')
rep('cu.pwHash = await hashPassword(pw);','delete cu.pwHash;')

a=s.index('          <!-- 5. Two-Factor OTP (2FA) -->');b=s.index('          <!-- 6. Passkey',a);part=s[a:b];assert part.count('<div class="glass rounded-2xl p-5 space-y-3">')==1;part=part.replace('<div class="glass rounded-2xl p-5 space-y-3">','<div hidden class="hidden glass rounded-2xl p-5 space-y-3">');s=s[:a]+part+s[b:]
rep("      const NAKANO_HASH = '40d2de9d6958285bf6c9b8d0c51015016c96a9b5f97d4680583d9c7082f3920c';",'      // Owner privileges are granted only by the verified Firebase identity.')
rep("        hashPassword('x' + Math.random().toString(36) + Date.now()).then(h => { state.users[0].pwHash = h; saveState(); }); // v2.137: ไม่มีรหัสเริ่มต้นที่เดาได้",'      // Local placeholders have no login credentials.')
rep('          pwHash: NAKANO_HASH,\n','')
rep('        nakanoUser.pwHash = NAKANO_HASH;','        delete nakanoUser.pwHash;')
rep("          pwHash: u.pwHash || '',\n",'')
rep('      applyPermanentNameCacheToUsers();\n      // v2.137:','      applyPermanentNameCacheToUsers();\n      (state.users || []).forEach(u=>{if(u)delete u.pwHash;});\n      // v2.137:')
p.write_text(s)
