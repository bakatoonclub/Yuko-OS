// Runs only against the local Firestore emulator, with disposable demo data.
import assert from 'node:assert/strict';
const project = 'demo-realworld';
const base = `http://127.0.0.1:18080/v1/projects/${project}/databases/(default)/documents`;
const owner = 'tetsuyatabasa@gmail.com';
function token(uid, email = `${uid}@example.com`, verified = true) {
  const encode = x => Buffer.from(JSON.stringify(x)).toString('base64url');
  return `${encode({alg:'none',typ:'JWT'})}.${encode({sub:uid,user_id:uid,aud:project,iss:`https://securetoken.google.com/${project}`,iat:Math.floor(Date.now()/1000),exp:Math.floor(Date.now()/1000)+3600,email,email_verified:verified,firebase:{sign_in_provider:'password'}})}.`;
}
async function put(uid, role, auth, perms, titles) {
  const fields = {role:{stringValue:role},updatedBy:{stringValue:auth.uid}};
  if (titles) fields.titles = { arrayValue: { values: titles.map(value => ({ stringValue: value })) } };
  if (perms) fields.perms = {mapValue:{fields:Object.fromEntries(Object.entries(perms).map(([key, value]) => [key, {booleanValue:value}]))}};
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
await check('member cannot grant own overrides', await put('member','member',member,{viewReports:true}),false);
async function voice(uid) {
  const fields = {
    text: { stringValue: 'Test voice' }, norm: { stringValue: 'test voice' }, moods: { arrayValue: { values: [] } },
    persona: { stringValue: '' }, url: { stringValue: 'https://res.cloudinary.com/v2kacv7m/video/upload/test-voice.mp3' },
    status: { stringValue: 'pending' }, by: { stringValue: uid }, byName: { stringValue: 'Demo' },
    ts: { integerValue: String(Date.now()) }
  };
  return fetch(base + '/petVoice', { method:'POST', headers:{ Authorization:'Bearer ' + token(uid), 'Content-Type':'application/json' }, body:JSON.stringify({fields}) });
}
await check('ordinary member has no voice upload permission', await voice('voice-member'), false);
await check('owner grants only studio permission to a manager', await put('voice-manager','manager',bank,{voiceStudio:true}), true);
await check('granted manager can submit voice for approval', await voice('voice-manager'), true);
await check('manager cannot give the permission to someone else', await put('voice-member','member',{uid:'voice-manager'},{voiceStudio:true}), false);
await check('owner can withdraw a manual grant', await put('voice-manager','manager',bank), true);
await check('withdrawn grant immediately blocks new submissions', await voice('voice-manager'), false);
await check('voice role can submit by default', await put('voice-role','voice',bank), true);
await check('voice role can submit pending recording', await voice('voice-role'), true);
await check('owner disables studio override on voice role', await put('voice-role','voice',bank,{voiceStudio:false}), true);
await check('override blocks default voice role access', await voice('voice-role'), false);
await check('owner sets banned test member with old grant', await put('voice-banned','banned',bank,{voiceStudio:true}), true);
await check('ban overrides studio permission', await voice('voice-banned'), false);
await check('owner can set welcoming role and additional titles', await put('welcome-user','welcomer',bank,{welcomeMembers:true},['voice','manager']),true);
await check('cannot assign founder as a decorative title', await put('welcome-user','welcomer',bank,{},['owner']),false);
await check('cannot duplicate a title or the primary role', await put('welcome-user','welcomer',bank,{},['welcomer','voice','voice']),false);
await check('members cannot change their own titles', await put('welcome-user','member',{uid:'welcome-user'}, {}, ['admin']),false);
await check('owner can give voice title without voice permission', await put('title-user','member',bank,{},['voice']),true);
await check('voice title does not grant submission', await voice('title-user'),false);

async function post(uid, fields) {
  return fetch(base + '/posts/' + uid + '_' + Date.now(), { method: 'PATCH',
    headers: { Authorization: 'Bearer ' + token(uid), 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: { authorUid: { stringValue: uid }, privacy: { stringValue: 'public' },
      viewers: { arrayValue: { values: [] } }, text: { stringValue: 'Test feed' }, ...fields } }) });
}
await check('owner can turn off posts for an admin', await put('no-post','admin',bank,{post:false}),true);
await check('post permission is enforced for admin', await post('no-post',{}),false);
await check('owner can turn off attachments', await put('no-media','member',bank,{media:false}),true);
await check('plain post still works without media permission', await post('no-media',{}),true);
await check('attachments require media permission', await post('no-media',{msrc:{stringValue:'sample-image'}}),false);
console.log(`${count} role rules checks passed`);
