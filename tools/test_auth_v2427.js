const {chromium}=require('playwright');const http=require('http');const fs=require('fs');const assert=require('assert/strict');const vm=require('vm');
(async()=>{
 const html=fs.readFileSync('index.html','utf8');
 const api=html.slice(html.indexOf('      C.registerEmail = async function'),html.indexOf('      // เครื่องใหม่ที่ยังไม่มีบัญชีในเครื่อง'));
 let deleted=0,created=0;const user={uid:'new',delete:async()=>deleted++};let taken=false;
 const C={init:async()=>{},ready:true,auth:{createUserWithEmailAndPassword:async()=>{created++;return {user};}},db:{collection:()=>({doc:()=>({})}),runTransaction:async fn=>fn({get:async()=>({exists:taken,data:()=>({uid:'other'})}),set:()=>{}})}};
 vm.runInNewContext(api,{C,Date,Error,Object});
 assert.equal((await C.registerEmail('test@example.com','password','tester')).uid,'new');
 taken=true;await assert.rejects(C.registerEmail('test@example.com','password','taken'),e=>e.code==='auth/username-in-use');assert.equal(deleted,1);
 C.auth.createUserWithEmailAndPassword=async()=>{throw Object.assign(new Error(),{code:'auth/email-already-in-use'})};await assert.rejects(C.registerEmail('test@example.com','password','taken'));assert.equal(deleted,1);
 console.log('PASS real signup API: username reservation, rollback only for new failed account, existing accounts preserved');
 const server=http.createServer(require('./test_http')());await new Promise(r=>server.listen(0,r));
 const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE||'/usr/bin/chromium'});
 try{
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.route(/^(?!http:\/\/localhost)/,r=>r.abort());await page.goto(`http://localhost:${server.address().port}`);await page.waitForTimeout(1200);
 await page.evaluate(()=>{
  const C=window.YukoCloud;C.init=async()=>{C.ready=true;return C};C.ready=true;C.auth={currentUser:null,sendPasswordResetEmail:async()=>{}};
  C.registerEmail=async()=>{throw Object.assign(new Error('blocked'),{code:'auth/operation-not-allowed'})};
  openAuthModal();document.getElementById('authTabRegister').click();
  const vals={regDisplayName:'Account Test',regEmail:'test@example.com',regUsername:'accounttest',regPassword:'password123',regBirthday:'1995-05-05',regGender:'ไม่ระบุ',regLocation:'กรุงเทพฯ'};
  for(const [id,v] of Object.entries(vals)) document.getElementById(id).value=v;
  document.getElementById('regAcceptTerms').checked=true;
  document.getElementById('registerForm').requestSubmit();
 });await page.waitForTimeout(500);
 assert.equal(await page.evaluate(()=>state.users.some(u=>u.username==='accounttest')),false);
 assert((await page.locator('#authInlineFeedback').textContent()).includes('ยังไม่เปิด'));
 assert.equal(await page.locator('#registerForm [type="submit"]').isDisabled(),false);
 await page.evaluate(()=>{
  const C=window.YukoCloud;
  C.registerEmail=async(email)=>{const u={uid:'auth-test',email,emailVerified:false,sendEmailVerification:async()=>{}};C.user=u;C.auth.currentUser=u;return u;};
  C.adoptFirebaseUser=async u=>u;
  document.getElementById('registerForm').requestSubmit();document.getElementById('registerForm').requestSubmit();
 });await page.waitForTimeout(1000);
 const reg=await page.evaluate(()=>({matches:state.users.filter(u=>u.username==='accounttest').length,u:state.users.find(u=>u.username==='accounttest'),current:state.currentUserId}));assert.equal(reg.matches,1);assert.equal(reg.u.emailVerified,false);assert.equal(reg.u.role,'member');assert.equal(reg.u.cloudUid,'auth-test');
 await page.evaluate(async()=>{
  const u=state.users.find(u=>u.username==='accounttest');u.pwHash=await hashPassword('password123');state.currentUserId=null;
  const C=window.YukoCloud;C.signInAndAdopt=async()=>{throw Object.assign(new Error(),{code:'auth/invalid-credential'})};
  openAuthModal();document.getElementById('authTabLogin').click();document.getElementById('loginUsername').value='test@example.com';document.getElementById('loginPassword').value='password123';document.getElementById('loginForm').requestSubmit();
 });await page.waitForTimeout(500);assert.equal(await page.evaluate(()=>state.currentUserId),null);
 assert((await page.locator('#authInlineFeedback').textContent()).includes('ไม่ถูกต้อง'));
 await page.evaluate(()=>{window.YukoCloud.auth.sendPasswordResetEmail=async()=>{throw Object.assign(new Error(),{code:'auth/user-not-found'})};document.getElementById('btnAuthResetPassword').click();});await page.waitForTimeout(200);
 assert((await page.locator('#authInlineFeedback').textContent()).includes('หากอีเมลนี้มีบัญชี'));
 await page.evaluate(()=>{window.YukoCloud.canOpenAdminPanel=()=>false;window.__clAsUser=false;openChangelogModal();});
 const pub=await page.locator('#changelogList').textContent();assert(!pub.includes('Firebase'));assert(!pub.includes('รายละเอียดเทคนิค'));assert(!await page.locator('#changelogList [data-cl-as]').count());
 await page.evaluate(()=>{window.YukoCloud.canOpenAdminPanel=()=>true;window.__clAsUser=false;renderChangelogModal();});assert((await page.locator('#changelogList').textContent()).includes('Firebase'));assert(await page.locator('#changelogList [data-cl-as]').count());
 await page.evaluate(()=>document.querySelector('[data-cl-as]').click());assert(!(await page.locator('#changelogList').textContent()).includes('Firebase'));
 assert.deepEqual(errors,[]);console.log('PASS browser: failed signup, genuine member signup, duplicate submit guard, no local-password fallback, neutral password reset, public/admin changelog separation');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
