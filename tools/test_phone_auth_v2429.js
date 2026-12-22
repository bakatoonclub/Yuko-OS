const {chromium}=require('playwright');const http=require('http');const fs=require('fs');const assert=require('assert/strict');
(async()=>{
 const server=http.createServer(require('./test_http')());await new Promise(r=>server.listen(0,r));const browser=await chromium.launch({executablePath:'/usr/bin/chromium'});
 try{
 const p=await browser.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route(/^(?!http:\/\/localhost)/,r=>r.abort());await p.goto(`http://localhost:${server.address().port}`,{waitUntil:'domcontentloaded'});await p.waitForTimeout(1200);
 await p.evaluate(()=>{
  window.__phoneCalls=0;window.__pwCalls=[];window.__emailCredentialCalls=0;
  const fb={uid:'phone-uid',phoneNumber:'+66812345678',email:'phone@example.com',emailVerified:true,providerData:[{providerId:'phone'},{providerId:'password'}],reauthenticateWithCredential:async c=>{window.__pwCalls.push('reauth');if(c.password!=='old-password')throw Object.assign(new Error(),{code:'auth/wrong-password'})},updatePassword:async()=>{window.__pwCalls.push('update')}};
  window.firebase={auth:{RecaptchaVerifier:class {clear(){}},EmailAuthProvider:{credential:(email,password)=>({email,password})}}};
  const C=window.YukoCloud;C.init=async()=>{C.ready=true;return C;};C.ready=true;C.auth={currentUser:null,signInWithPhoneNumber:async()=>{window.__phoneCalls++;return {confirm:async code=>{if(code!=='123456')throw Object.assign(new Error(),{code:'auth/invalid-verification-code'});C.auth.currentUser=fb;return {user:fb};}}}};
  const ref={doc:()=>ref,collection:()=>ref,where:()=>ref,limit:()=>ref,orderBy:()=>ref,onSnapshot:()=>()=>{},set:async()=>{},get:async()=>({exists:true,docs:[],data:()=>({username:'phonetest',displayName:'Phone Test'})})};C.db={collection:()=>ref};C.scheduleSync=()=>{};C.adoptFirebaseUser=async u=>u;
  window.rwPhoneAuth.open('login');
 });
 await p.evaluate(async()=>{document.getElementById('rwPhoneNumber').value='0812345678';await rwPhoneAuth.send()});assert.equal(await p.evaluate(()=>window.__phoneCalls),0);
 await p.evaluate(async()=>{document.getElementById('rwPhoneNumber').value='+66812345678';await rwPhoneAuth.send();await rwPhoneAuth.send()});assert.equal(await p.evaluate(()=>window.__phoneCalls),1);assert((await p.locator('#rwPhoneMessage').textContent()).includes('กรุณารอ'));
 await p.evaluate(async()=>{document.getElementById('rwPhoneCode').value='000000';await rwPhoneAuth.confirm()});assert((await p.locator('#rwPhoneMessage').textContent()).includes('ไม่ถูกต้อง'));
 assert.equal(await p.evaluate(()=>state.users.some(u=>u.cloudUid==='phone-uid')),false);
 await p.evaluate(async()=>{document.getElementById('rwPhoneCode').value='123456';await rwPhoneAuth.confirm()});
 const result=await p.evaluate(()=>({u:state.users.find(u=>u.id===state.currentUserId),passwords:state.users.filter(u=>u.pwHash).length}));assert.equal(result.u.cloudUid,'phone-uid');assert.equal(result.u.role,'member');assert.equal(result.passwords,0);
 await p.evaluate(async()=>{rwPhoneAuth.open('link');window.YukoCloud.auth.currentUser={uid:'different'};document.getElementById('rwPhoneNumber').value='+66912345678';const before=Date.now;Date.now=()=>before()+61000;await rwPhoneAuth.send();Date.now=before;});assert.equal(await p.evaluate(()=>window.__phoneCalls),1);assert((await p.locator('#rwPhoneMessage').textContent()).includes('เข้าสู่ระบบอีกครั้ง'));
 await p.evaluate(()=>{rwPhoneAuth.close();window.YukoCloud.auth.currentUser={uid:'phone-uid',email:'phone@example.com',providerData:[{providerId:'password'}],reauthenticateWithCredential:async c=>{window.__pwCalls.push('reauth');if(c.password!=='old-password')throw Object.assign(new Error(),{code:'auth/wrong-password'})},updatePassword:async()=>window.__pwCalls.push('update')};document.getElementById('secOldPw').value='wrong';document.getElementById('secNewPw').value='new-password';document.getElementById('secConfirmPw').value='new-password';document.getElementById('btnSecChangePw').click()});await p.waitForTimeout(200);assert.deepEqual(await p.evaluate(()=>window.__pwCalls),['reauth']);
 await p.evaluate(()=>{document.getElementById('secOldPw').value='old-password';document.getElementById('secNewPw').value='new-password';document.getElementById('secConfirmPw').value='new-password';document.getElementById('btnSecChangePw').click()});await p.waitForTimeout(200);assert.deepEqual(await p.evaluate(()=>window.__pwCalls),['reauth','reauth','update']);
 assert.equal(await p.locator('#secNewPw').inputValue(),'');assert.deepEqual(errors,[]);
 console.log('PASS mocked SMS flow: E.164, send cooldown, bad OTP rejected, verified UID adoption, cross-account link blocked, Firebase reauthentication before password update, no password cache');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
