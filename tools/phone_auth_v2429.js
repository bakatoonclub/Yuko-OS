    // Firebase handles SMS delivery, verification, quotas, and reCAPTCHA.
    // This is phone sign-in/linking, not a replacement for Firebase MFA.
    (function phoneAccounts() {
      const P={mode:'login',uid:'',result:null,user:null,verifier:null,sentAt:0,nextSend:0,busy:false,generation:0};
      const $=id=>document.getElementById(id);
      const message=t=>{if($('rwPhoneMessage')) $('rwPhoneMessage').textContent=t;};
      function setBusy(value){P.busy=value;document.querySelectorAll('#rwPhoneAuth [data-phone-action]').forEach(b=>b.disabled=value);}
      function clearCaptcha(){if(P.verifier){try{P.verifier.clear();}catch(e){}P.verifier=null;}}
      function close(){P.generation++;clearCaptcha();P.result=null;P.user=null;$('rwPhoneAuth')?.remove();}
      function open(mode){
        if(P.busy)return;
        close();P.mode=mode==='link'?'link':'login';P.uid=window.YukoCloud?.auth?.currentUser?.uid || '';
        const modal=document.createElement('div');modal.id='rwPhoneAuth';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');modal.setAttribute('aria-label','ยืนยันเบอร์โทร');
        modal.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#000b;display:grid;place-items:center;padding:16px';
        modal.innerHTML=`<div style="background:#181e2c;color:#f8fafc;border:1px solid #ffffff22;border-radius:24px;padding:22px;width:100%;max-width:420px;max-height:90dvh;overflow:auto">
          <button type="button" data-phone-action="close" style="float:right;padding:6px" aria-label="ปิด">✕</button><h2 style="font-size:20px;font-weight:800">${P.mode==='link'?'ผูกเบอร์โทรกับบัญชีนี้':'เข้าสู่ระบบด้วยเบอร์โทร'}</h2>
          <p style="font-size:12px;color:#94a3b8;margin:8px 0">กรอกเบอร์พร้อมรหัสประเทศ เช่น +66812345678 คุณอาจได้รับ SMS สำหรับยืนยันตัวตน</p>
          <label for="rwPhoneNumber">เบอร์โทร</label><input id="rwPhoneNumber" type="tel" autocomplete="tel" placeholder="+66812345678" style="width:100%;padding:12px;margin:8px 0;background:#0c1220;border:1px solid #64748b;border-radius:12px">
          <div id="rwPhoneCaptcha"></div><button type="button" data-phone-action="send" style="width:100%;padding:12px;background:#4f46e5;border-radius:12px;margin:8px 0">ส่งรหัส OTP / ส่งใหม่</button>
          <label for="rwPhoneCode">รหัส OTP จาก SMS</label><input id="rwPhoneCode" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" style="width:100%;padding:12px;margin:8px 0;background:#0c1220;border:1px solid #64748b;border-radius:12px">
          <div id="rwPhoneNewProfile" hidden style="font-size:12px;padding:10px 0"><p>สมาชิกใหม่ กรุณากรอกข้อมูลต่อไปนี้ แล้วกดยืนยันอีกครั้ง</p>
          <label for="rwPhoneName">ชื่อแสดงผล</label><input id="rwPhoneName" maxlength="60" style="width:100%;padding:10px;background:#0c1220;border-radius:10px;margin:5px 0">
          <label for="rwPhoneUsername">Username</label><input id="rwPhoneUsername" maxlength="30" autocomplete="username" style="width:100%;padding:10px;background:#0c1220;border-radius:10px;margin:5px 0">
          <label for="rwPhoneBirthday">วันเกิด</label><input id="rwPhoneBirthday" type="date" style="width:100%;padding:10px;background:#0c1220;border-radius:10px;margin:5px 0">
          <label><input id="rwPhoneTerms" type="checkbox"> ฉันอายุ 13 ปีขึ้นไป และยอมรับ <button type="button" data-phone-action="terms" style="text-decoration:underline">ข้อกำหนดและนโยบายความเป็นส่วนตัว</button></label></div>
          <button type="button" data-phone-action="confirm" style="width:100%;padding:12px;background:#0ea5e9;border-radius:12px;margin-top:12px">ยืนยันและดำเนินการต่อ</button>
          <p id="rwPhoneMessage" role="status" aria-live="polite" style="font-size:12px;line-height:1.6;margin-top:12px;color:#cbd5e1"></p></div>`;
        document.body.appendChild(modal);$('rwPhoneBirthday').max=new Date().toISOString().slice(0,10);
        modal.addEventListener('click',e=>{const b=e.target.closest('[data-phone-action]');if(!b)return;const action=b.dataset.phoneAction;if(action==='close'&&!P.busy)close();if(action==='send')send();if(action==='confirm')confirm();if(action==='terms'){openTermsModal();document.getElementById('termsModal').style.zIndex='2147483001';}});
        $('rwPhoneNumber').focus();
      }
      async function send(){
        if(P.busy)return;
        const phone=String($('rwPhoneNumber')?.value || '').replace(/[\s()-]/g,'');
        if(!/^\+[1-9][0-9]{7,14}$/.test(phone)){message('กรอกเบอร์โทรในรูปแบบสากล เช่น +66812345678');return;}
        if(Date.now()<P.nextSend){message('กรุณารอ '+Math.ceil((P.nextSend-Date.now())/1000)+' วินาทีก่อนส่งอีกครั้ง');return;}
        setBusy(true);P.result=null;P.user=null;const generation=P.generation;
        try{
          const C=await rwAuthReady();
          if(P.mode==='link'){
            const me=(state.users || []).find(u=>u.id===state.currentUserId);
            if(!me || C.auth.currentUser?.uid!==me.cloudUid || me.cloudUid!==P.uid)throw Object.assign(new Error('Session changed'),{code:'auth/requires-recent-login'});
          }
          clearCaptcha();P.verifier=new window.firebase.auth.RecaptchaVerifier('rwPhoneCaptcha',{size:'normal','expired-callback':()=>message('การยืนยันหมดอายุ กรุณากดส่งรหัสใหม่')});
          const result=P.mode==='link'?await C.auth.currentUser.linkWithPhoneNumber(phone,P.verifier):await C.auth.signInWithPhoneNumber(phone,P.verifier);
          if(generation!==P.generation)return;
          P.result=result;P.sentAt=Date.now();P.nextSend=P.sentAt+60000;message('ส่งรหัสแล้ว กรุณาตรวจ SMS และกรอกรหัส 6 หลัก');$('rwPhoneCode').focus();
        }catch(e){message(rwAuthMessage(e));clearCaptcha();}finally{setBusy(false);}
      }
      async function adopt(user){
        const C=await rwAuthReady();
        if(C.auth.currentUser?.uid!==user.uid)throw Object.assign(new Error('Session changed'),{code:'auth/requires-recent-login'});
        const profile=await C.db.collection('users').doc(user.uid).get();
        let u=(state.users || []).find(x=>x.cloudUid===user.uid);
        const needsProfile=!u&&!profile.exists;
        let details=null;
        if(needsProfile){
          $('rwPhoneNewProfile').hidden=false;
          const name=$('rwPhoneName').value.trim(),username=$('rwPhoneUsername').value.trim().toLowerCase(),birthday=$('rwPhoneBirthday').value,age=yukoAgeFromBirthday(birthday);
          if(!name || !/^[a-z0-9._-]{3,30}$/.test(username) || /^(admin|owner|nakanochan|realworld|yuko)$/.test(username) || age<13 || age>120 || !$('rwPhoneTerms').checked){message('กรุณากรอกชื่อ Username วันเกิดที่ถูกต้อง และยอมรับข้อตกลง');return false;}
          const ref=C.db.collection('usernames').doc(username);
          await C.db.runTransaction(async tx=>{const doc=await tx.get(ref);if(doc.exists&&doc.data().uid!==user.uid)throw Object.assign(new Error('Taken'),{code:'auth/username-in-use'});if(!doc.exists)tx.set(ref,{uid:user.uid,ts:Date.now()});});
          details={displayName:name,username,birthday,age};
        }
        const data=profile.exists?profile.data():{};
        if(!u){u={id:'u_c_'+user.uid,cloudUid:user.uid,username:details?details.username:data.username || 'member_'+user.uid.slice(0,8),displayName:details?details.displayName:data.displayName || 'สมาชิก',email:user.email || '',emailVerified:!!user.emailVerified,verified:!!user.emailVerified,role:'member',perms:defaultPermsForRole('member'),createdAt:Date.now(),friends:[],avatar:data.avatar || ''};state.users.push(u);}
        C.user=user;state.loggedOut=false;switchActiveWorkspace(u.id);
        if(details){u.about=Object.assign({},u.about,{birthday:details.birthday});state.settings.dobSignup=details.birthday;state.settings.userAge=String(details.age);localStorage.setItem(TERMS_KEY,String(Date.now()));localStorage.setItem('yuko_terms_ver',TERMS_VERSION);}
        await C.adoptFirebaseUser(u,user);saveState();renderUsersTab();document.getElementById('authModal')?.classList.add('hidden');return true;
      }
      async function confirm(){
        if(P.busy)return;
        if(!P.user && (!P.result || Date.now()-P.sentAt>600000)){message('กรุณาส่งรหัสใหม่ รหัสเดิมอาจหมดอายุแล้ว');return;}
        const code=String($('rwPhoneCode')?.value || '').trim();
        if(!P.user && !/^[0-9]{6}$/.test(code)){message('กรอกรหัส OTP 6 หลัก');return;}
        setBusy(true);
        try{
          const C=await rwAuthReady();
          if(P.mode==='link' && C.auth.currentUser?.uid!==P.uid)throw Object.assign(new Error('Session changed'),{code:'auth/requires-recent-login'});
          if(!P.user){const result=await P.result.confirm(code);P.user=result.user;$('rwPhoneCode').value='';P.result=null;}
          if(P.mode==='link'){
            if(P.user.uid!==P.uid)throw Object.assign(new Error('Account mismatch'),{code:'auth/requires-recent-login'});
            C.user=P.user;setBusy(false);close();showToast('ผูกเบอร์โทรกับบัญชีนี้แล้ว','success');return;
          }
          if(await adopt(P.user)){setBusy(false);close();showToast('เข้าสู่ระบบด้วยเบอร์โทรแล้ว','success');}
        }catch(e){message(rwAuthMessage(e));if(['auth/code-expired','auth/session-expired'].includes(e.code)){P.result=null;clearCaptcha();}}finally{setBusy(false);}
      }
      document.getElementById('btnAuthPhone')?.addEventListener('click',()=>open('login'));
      document.getElementById('btnLinkPhone')?.addEventListener('click',()=>open('link'));
      document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!P.busy)close();});
      window.rwPhoneAuth={open,close,send,confirm};
    })();
