// Run with the Firestore and Storage emulators. Uses test identities only.
const fs = require('node:fs');
const path = require('node:path');
const { initializeTestEnvironment, assertFails, assertSucceeds } = require('@firebase/rules-unit-testing');
const { doc, setDoc, getDoc, serverTimestamp } = require('firebase/firestore');
const { ref, uploadBytes, getMetadata, listAll, deleteObject } = require('firebase/storage');

(async () => {
  const project = 'demo-realworld';
  const rules = name => fs.readFileSync(path.join(__dirname, '..', name), 'utf8');
  const env = await initializeTestEnvironment({
    projectId: project,
    firestore: { rules: rules('firestore.rules') },
    storage: { rules: rules('storage.rules') },
  });
  try {
    const user = (uid) => env.authenticatedContext(uid, { email: uid + '@example.test', email_verified: true });
    const first = user('voice01'), second = user('voice02'), member = user('member01');
    await env.withSecurityRulesDisabled(async ctx => {
      await setDoc(doc(ctx.firestore(), 'roles/voice01'), { role: 'voice' });
      await setDoc(doc(ctx.firestore(), 'roles/voice02'), { role: 'voice' });
      await setDoc(doc(ctx.firestore(), 'roles/member01'), { role: 'member' });
    });
    const bundle = Uint8Array.from([82, 84, 75, 49, 1, 0, 0, 0, 0]);
    const filename = 'revision01.rtake';
    const item = ctx => ref(ctx.storage('gs://' + project + '.appspot.com'), 'realtake/voice01/' + filename);
    const otherItem = ref(member.storage('gs://' + project + '.appspot.com'), 'realtake/member01/' + filename);
    const details = { contentType: 'application/octet-stream' };
    await assertSucceeds(uploadBytes(item(first), bundle, details));
    await assertSucceeds(getMetadata(item(first)));
    await assertFails(uploadBytes(item(first), bundle, details));
    await assertFails(getMetadata(item(second)));
    await assertFails(deleteObject(item(second)));
    await assertFails(listAll(ref(first.storage('gs://' + project + '.appspot.com'), 'realtake/voice01')));
    await assertFails(uploadBytes(otherItem, bundle, details));
    const manifest = { name: 'Sample project', bytes: 9, revision: 'revision01', at: 1, updated: serverTimestamp() };
    const at = ctx => doc(ctx.firestore(), 'realTakeSync/voice01/projects/project01');
    await assertSucceeds(setDoc(at(first), manifest));
    await assertSucceeds(getDoc(at(first)));
    await assertFails(getDoc(at(second)));
    await assertFails(setDoc(at(second), manifest));
    await env.withSecurityRulesDisabled(ctx => setDoc(doc(ctx.firestore(), 'roles/voice01'),
      { role: 'voice', perms: { voiceStudio: false } }));
    await assertFails(getMetadata(item(first)));
    await assertFails(getDoc(at(first)));
    console.log('PASS 13 Firestore and Storage access checks');
  } finally { await env.cleanup(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
