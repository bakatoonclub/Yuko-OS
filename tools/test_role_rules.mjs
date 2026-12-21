// Runs only against the local Firestore emulator, with disposable demo data.
import assert from 'node:assert/strict';
const project = 'demo-realworld';
const base = `http://127.0.0.1:18080/v1/projects/${project}/databases/(default)/documents`;
const owner = 'tetsuyatabasa@gmail.com';
function token(uid, email = `${uid}@example.com`, verified = true) {
  const encode = x => Buffer.from(JSON.stringify(x)).toString('base64url');
  return `${encode({alg:'none',typ:'JWT'})}.${encode({sub:uid,user_id:uid,aud:project,iss:`https://securetoken.google.com/${project}`,iat:Math.floor(Date.now()/1000),exp:Math.floor(Date.now()/1000)+3600,email,email_verified:verified,firebase:{sign_in_provider:'password'}})}.`;
}
async function put(uid, role, auth, perms) {
  const fields = {role:{stringValue:role},updatedBy:{stringValue:auth.uid}};
  if (perms) fields.perms = {mapValue:{fields:{viewReports:{booleanValue:true}}}};
  return fetch(`${base}/roles/${uid}`, {method:'PATCH',headers:{Authorization:`Bearer ${auth.admin ? 'owner' : token(auth.uid, auth.email, auth.verified)}`,'Content-Type':'application/json'},body:JSON.stringify({fields})});
}
const member = {uid:'member'};
const bank = {uid:'bank',email:owner};
let count = 0;
async function check(name, response, allowed) {
  assert.equal(response.ok, allowed, `${name}: ${response.status} ${await response.text()}`);
  console.log(`PASS ${name}`); count++;
}
await check('member cannot grant self admin', await put('member','admin',member),false);
await check('member cannot assign another role', await put('other','member',member),false);
await check('unverified owner email cannot grant roles', await put('other','admin',{...bank,verified:false}),false);
await check('verified owner can appoint admin', await put('staff','admin',bank),true);
await check('owner can retain own owner role', await put('bank','owner',bank),true);
await check('owner cannot accidentally demote self', await put('bank','member',bank),false);
await check('owner cannot assign another owner', await put('other','owner',bank),false);
await check('owner can demote staff and clear overrides', await put('staff','member',bank),true);
await put('legacy','owner',{uid:'seed',admin:true});
await check('stored owner label cannot appoint admin', await put('other','admin',{uid:'legacy'}),false);
await check('verified owner can demote stale owner label', await put('legacy','member',bank),true);
await check('member cannot grant own overrides', await put('member','member',member,true),false);
console.log(`${count} role rules checks passed`);
