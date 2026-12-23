// Run with node tools/realtake_sync_check.js. The transport is isolated from production.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const events = new EventTarget();
const document = new EventTarget();
const navigator = { onLine: false };
let interval;
const window = new EventTarget();
vm.runInNewContext(fs.readFileSync(__dirname + '/realtake_sync_v1.js', 'utf8'), {
  window, document, navigator, setTimeout: fn => { interval = fn; }, clearTimeout: () => { interval = null; },
  Blob, TextEncoder, TextDecoder, ArrayBuffer, DataView, Uint8Array, AbortController, crypto
});
const sync = window.rwRealTakeSync;

async function test() {
  const samples = new Float32Array([0, .125, -.125, .375]).buffer;
  const track = { id: 't1', n: 'Voice', c: '#79b6ff', v: 0, p: 0, C: [{ id: 'c1', b: 'b1', t: 0, d: 4 / 48000, o: 0 }] };
  const p = { v: 0, id: 'project', n: 'Adventure', at: 1, T: [track], U: [], revision: 'v1' };
  const packed = await sync.pack(p, async () => ({ sr: 48000, x: samples }));
  const result = await sync.read(packed);
  assert.equal(result.file.n, p.n);
  assert.equal(Object.hasOwn(result.file, 'cloud'), false);
  assert.equal(result.audio.get('b1').sr, 48000);
  assert.deepEqual(new Float32Array(await result.audio.get('b1').file.arrayBuffer()), new Float32Array(samples));
  const roundtrip = await sync.pack(result.file, key => result.audio.get(key));
  assert.deepEqual(new Uint8Array(await packed.arrayBuffer()), new Uint8Array(await roundtrip.arrayBuffer()));
  await assert.rejects(sync.read(packed.slice(0, packed.size - 2)), /audio/);
  await assert.rejects(sync.pack({ ...p, T: [{ ...track, out: 't1' }] }, async () => ({ sr: 48000, x: samples })), /routing/);
  assert.equal(sync.sameEdit(p, { ...p, at: 3, cloud: { id: 'project', revision: 'v1' } }), true);

  let cloud, uploads = 0, pending, mode, enabled = true, edits = [p];
  const transport = {
    listen: next => { pending = next; return () => { pending = null; }; },
    upload: async (revision, blob, progress) => {
      assert.ok(blob.size > samples.byteLength);
      uploads++;
      progress(.75);
    },
    publish: async (id, expected, item) => {
      if (cloud && cloud.revision !== expected) return { id: 'conflict', conflict: true };
      cloud = { id, ...item };
      return { id };
    },
    download: async () => packed,
  };
  const service = sync.start({ uid: 'demo', enabled: () => enabled, transport,
    local: async () => edits, source: async () => ({ sr: 48000, x: samples }),
    mark: async (snapshot, next) => { edits = [{ ...edits[0], cloud: next }]; },
    state: e => { mode = e.mode; },
  });
  assert.equal(uploads, 0);
  assert.equal(mode, 'pending');
  navigator.onLine = true;
  window.dispatchEvent(new Event('online'));
  await interval();
  assert.equal(uploads, 1);
  assert.equal(mode, 'ready');
  pending([cloud]);
  const second = await service.pull(cloud);
  assert.equal(second.file.n, p.n);
  assert.deepEqual(new Float32Array(await second.audio.get('b1').file.arrayBuffer()), new Float32Array(samples));
  await interval();
  assert.equal(uploads, 1, 'clean revision must not upload again');

  cloud = { ...cloud, revision: 'remote-edit' };
  edits = [{ ...edits[0], n: 'Local edit', revision: 'local-edit' }];
  service.changed();
  await interval();
  assert.equal(mode, 'conflict');
  assert.equal(edits[0].cloud.id, 'conflict');
  assert.equal(cloud.revision, 'remote-edit');

  enabled = false;
  service.refresh();
  assert.equal(pending, null);
  assert.equal(mode, 'off');
  service.stop();
  console.log('PASS lossless bundle, offline queue, pull, conflict copy, opt-out');
}
test().catch(error => { console.error(error); process.exitCode = 1; });
