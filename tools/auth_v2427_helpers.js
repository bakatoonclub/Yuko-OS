    let rwAuthPending = false;
    function rwAuthMessage(error) {
      const code = String(error && error.code || '');
      const messages = {
        'auth/operation-not-allowed':'ช่องทางนี้ยังไม่เปิดใช้งาน กรุณาใช้ Google หรือติดต่อผู้ดูแล',
        'auth/invalid-credential':'อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาตรวจสอบหรือตั้งรหัสผ่านใหม่',
        'auth/wrong-password':'อีเมลหรือรหัสผ่านไม่ถูกต้อง',
        'auth/invalid-login-credentials':'อีเมลหรือรหัสผ่านไม่ถูกต้อง',
        'auth/user-not-found':'อีเมลหรือรหัสผ่านไม่ถูกต้อง',
        'auth/invalid-email':'กรุณากรอกอีเมลให้ถูกต้อง',
        'auth/email-already-in-use':'อีเมลนี้มีบัญชีแล้ว กรุณาเข้าสู่ระบบด้วยวิธีเดิม หรือตั้งรหัสผ่านใหม่',
        'auth/weak-password':'กรุณาตั้งรหัสผ่านอย่างน้อย 6 ตัว และหลีกเลี่ยงรหัสที่เดาง่าย',
        'auth/too-many-requests':'ลองหลายครั้งเกินไป กรุณารอสักครู่แล้วลองใหม่',
        'auth/network-request-failed':'เชื่อมต่อไม่ได้ กรุณาตรวจอินเทอร์เน็ตแล้วลองใหม่',
        'auth/cloud-not-ready':'ระบบบัญชียังเชื่อมต่อไม่ได้ กรุณาลองใหม่เมื่อออนไลน์',
        'auth/username-in-use':'Username นี้มีผู้ใช้แล้ว กรุณาเลือกชื่ออื่น',
        'auth/requires-recent-login':'กรุณาออกจากระบบแล้วเข้าสู่ระบบอีกครั้ง ก่อนเปลี่ยนข้อมูลบัญชี',
        'auth/account-exists-with-different-credential':'อีเมลนี้ใช้วิธีเข้าสู่ระบบอื่นอยู่ ให้เข้าด้วยวิธีเดิม แล้วผูกบัญชีเพิ่มที่ตั้งค่า',
        'auth/credential-already-in-use':'บัญชีผู้ให้บริการนี้ผูกกับบัญชีอื่นแล้ว',
        'auth/provider-already-linked':'ผูกช่องทางนี้ไว้แล้ว',
        'auth/unauthorized-domain':'ยังใช้งานช่องทางนี้บนเว็บนี้ไม่ได้ กรุณาติดต่อผู้ดูแล',
        'auth/popup-blocked':'กรุณาอนุญาตหน้าต่างเข้าสู่ระบบ หรือเปิดด้วย Chrome/Safari',
        'auth/popup-closed-by-user':'ยกเลิกการเข้าสู่ระบบแล้ว',
        'auth/cancelled-popup-request':'ยกเลิกการเข้าสู่ระบบแล้ว'
      };
      return messages[code] || 'ทำรายการบัญชีไม่สำเร็จ กรุณาลองใหม่ หรือติดต่อผู้ดูแล';
    }
    async function rwAuthReady() {
      const C = window.YukoCloud;
      if (C) await C.init();
      if (!C || !C.ready || !C.auth) throw Object.assign(new Error('Cloud unavailable'),{code:'auth/cloud-not-ready'});
      return C;
    }
    async function rwResetPassword(event) {
      if (rwAuthPending) return;
      const u = (state.users || []).find(x=>x.id===state.currentUserId);
      const input = document.getElementById('loginUsername');
      const accountAction = event && event.currentTarget && event.currentTarget.id==='btnAccountResetPassword';
      const email = String(accountAction ? (u && u.email) || '' : input && input.value.includes('@') ? input.value : '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showAuthFeedback('กรอกอีเมลในช่องเข้าสู่ระบบก่อนกดลืมรหัสผ่าน', 'warn'); return; }
      rwAuthPending = true;
      try { const C = await rwAuthReady(); await C.auth.sendPasswordResetEmail(email); showAuthFeedback('หากอีเมลนี้มีบัญชีที่รองรับ จะได้รับลิงก์ตั้งรหัสผ่าน กรุณาตรวจกล่องจดหมายและสแปม','ok'); showToast('กรุณาตรวจอีเมลสำหรับตั้งรหัสผ่าน','info'); }
      catch(e) { if (e.code==='auth/user-not-found') showAuthFeedback('หากอีเมลนี้มีบัญชีที่รองรับ จะได้รับลิงก์ตั้งรหัสผ่าน','ok'); else showAuthFeedback(rwAuthMessage(e),'error'); }
      finally { rwAuthPending=false; }
    }
    function rwAuthProvider(id) {
      if (id==='facebook.com') return new window.firebase.auth.FacebookAuthProvider();
      if (id==='twitter.com') return new window.firebase.auth.TwitterAuthProvider();
      if (id==='oidc.line') return new window.firebase.auth.OAuthProvider('oidc.line');
      throw new Error('Unsupported provider');
    }
    async function rwSocialLogin(id, link) {
      if (rwAuthPending) return;
      if (typeof yukoIsInAppBrowser==='function' && yukoIsInAppBrowser()) { yukoShowOpenExternal(); return; }
      rwAuthPending=true;
      try {
        const C = await rwAuthReady(), provider = rwAuthProvider(id);
        if (link) {
          const u = (state.users || []).find(x=>x.id===state.currentUserId);
          if (!u || !C.auth.currentUser || C.auth.currentUser.uid!==u.cloudUid) throw Object.assign(new Error('Sign in first'),{code:'auth/requires-recent-login'});
          await C.auth.currentUser.linkWithPopup(provider); showToast('ผูกช่องทางเข้าสู่ระบบแล้ว','success');
        } else {
          const result = await C.auth.signInWithPopup(provider);
          C.user = result.user;
          if (!C.user.email) { await C.auth.signOut(); throw Object.assign(new Error('Email required'),{code:'auth/invalid-email'}); }
          C.user.__rwProv=id; await startGoogleAccountLogin(false,C.user);
        }
      } catch(e) { showAuthFeedback(rwAuthMessage(e),'error'); showToast(rwAuthMessage(e),'warn'); }
      finally { rwAuthPending=false; }
    }
    document.getElementById('btnAuthResetPassword')?.addEventListener('click',rwResetPassword);
    document.getElementById('btnAccountResetPassword')?.addEventListener('click',rwResetPassword);
    document.querySelectorAll('[data-provider-link]').forEach(b=>b.addEventListener('click',()=>rwSocialLogin(b.dataset.providerLink,true)));
    document.getElementById('btnAuthRefreshVerification')?.addEventListener('click',async()=>{
      try {
        const C=await rwAuthReady(); if (!C.auth.currentUser) throw Object.assign(new Error('Sign in'),{code:'auth/requires-recent-login'});
        await C.auth.currentUser.reload(); await C.auth.currentUser.getIdToken(true); C.user=C.auth.currentUser;
        const u=(state.users || []).find(x=>x.id===state.currentUserId && x.cloudUid===C.user.uid);
        if(u){u.emailVerified=!!C.user.emailVerified;u.verified=!!C.user.emailVerified;u.email=C.user.email || u.email;saveState();refreshAccountSecurityPanel();}
        showToast(C.user.emailVerified?'ยืนยันอีเมลแล้ว':'ยังไม่ได้ยืนยัน กรุณาเปิดลิงก์ในอีเมล','info');
      }catch(e){showToast(rwAuthMessage(e),'warn');}
    });

    async function rwLoadAuthProviders() {
      let enabled=['google.com','password'];
      try { const r=await fetch('auth-providers.json',{cache:'no-cache'}); if(r.ok){ const config=await r.json(); if(Array.isArray(config.enabled)) enabled=config.enabled.filter(x=>['google.com','password','facebook.com','twitter.com','oidc.line'].includes(x)); } }catch(e){}
      const ids={'facebook.com':'btnAuthFacebook','twitter.com':'btnAuthX','oidc.line':'btnAuthLine'};
      Object.entries(ids).forEach(([provider,id])=>{const b=document.getElementById(id);if(b){b.hidden=!enabled.includes(provider);b.classList.toggle('hidden',!enabled.includes(provider));}});
      document.querySelectorAll('[data-provider-link]').forEach(b=>{b.hidden=!enabled.includes(b.dataset.providerLink);b.classList.toggle('hidden',b.hidden);});
    }
    rwLoadAuthProviders();
