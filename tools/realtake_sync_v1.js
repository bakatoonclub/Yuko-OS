/* Private RealTake project bundles and automatic cross-device sync. */
(function () {
  'use strict';
  const magic = 'RTK1';
  const maxHeader = 1024 * 1024;
  const maxBytes = 512 * 1024 * 1024;
  const identifier = value => typeof value === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(value);
  const newId = () => crypto.randomUUID();
  const withoutSync = p => {
    const { at, revision, cloud, ...document } = p;
    return document;
  };
  const sameEdit = (previous, current) => !!previous && JSON.stringify(withoutSync(previous)) === JSON.stringify(withoutSync(current));
  const buffers = project => [...new Set(project.T.flatMap(track => track.C.map(clip => clip.b)))];
  const assetPath = (uid, revision) => 'realtake/' + uid + '/' + revision + '.rtake';

  function validateProject(p) {
    if (!p || p.v !== 0 || !identifier(p.id) || typeof p.n !== 'string' || p.n.length > 120 ||
        !Array.isArray(p.T) || p.T.length < 1 || p.T.length > 10 || !Array.isArray(p.U) || p.U.length > 4) throw new Error('project');
    const channels = [...p.T, ...p.U];
    const ids = new Set(channels.map(t => t?.id));
    if (ids.size !== channels.length) throw new Error('tracks');
    channels.forEach((t, index) => {
      if (!t || !identifier(t.id) || typeof t.n !== 'string' || t.n.length > 120 ||
          !/^#[0-9a-f]{6}$/i.test(t.c) || !Number.isFinite(t.v) || !Number.isFinite(t.p)) throw new Error('tracks');
      if (t.out && !ids.has(t.out)) throw new Error('routing');
      if (t.S && (typeof t.S !== 'object' || Array.isArray(t.S) ||
          Object.entries(t.S).some(([key, value]) => !ids.has(key) || !Number.isFinite(value)))) throw new Error('routing');
      if (index < p.T.length && (!Array.isArray(t.C) || t.C.length > 10000 || t.C.some(z =>
          !z || !identifier(z.id) || !identifier(z.b) || ![z.t, z.d, z.o].every(Number.isFinite) ||
          z.t < 0 || z.d <= 0 || z.o < 0))) throw new Error('clips');
    });
    const visited = new Set();
    const pending = new Set();
    function visit(t) {
      if (pending.has(t.id)) throw new Error('routing');
      if (visited.has(t.id)) return;
      pending.add(t.id);
      for (const key of [t.out, ...Object.keys(t.S || {})]) if (key) visit(channels.find(c => c.id === key));
      pending.delete(t.id);
      visited.add(t.id);
    }
    channels.forEach(visit);
  }

  async function pack(project, audio) {
    const file = withoutSync(project);
    validateProject(file);
    const pieces = [], tracks = [];
    let bytes = 0;
    for (const key of buffers(file)) {
      const clip = await audio(key);
      const data = clip?.x || clip?.file;
      const size = data instanceof ArrayBuffer ? data.byteLength : data instanceof Blob ? data.size : 0;
      if (!size || size % 4 !== 0 || !Number.isInteger(clip.sr) || clip.sr < 8000 || clip.sr > 384000) throw new Error('missing-audio');
      pieces.push(data instanceof Blob ? data : new Blob([data]));
      tracks.push({ key, sr: clip.sr, size });
      bytes += size;
      if (bytes > maxBytes) throw new Error('too-large');
    }
    const header = new TextEncoder().encode(JSON.stringify({ file, tracks }));
    if (header.length > maxHeader || 8 + header.length + bytes > maxBytes) throw new Error('too-large');
    const prefix = new Uint8Array(8);
    prefix.set(new TextEncoder().encode(magic));
    new DataView(prefix.buffer).setUint32(4, header.length, true);
    return new Blob([prefix, header, ...pieces], { type: 'application/octet-stream' });
  }

  async function read(blob) {
    if (!(blob instanceof Blob) || blob.size < 8 || blob.size > maxBytes) throw new Error('size');
    const prefix = await blob.slice(0, 8).arrayBuffer();
    const dec = new TextDecoder('utf-8', { fatal: true });
    const size = new DataView(prefix).getUint32(4, true);
    if (dec.decode(prefix.slice(0, 4)) !== magic || size < 2 || size > maxHeader || size > blob.size - 8) throw new Error('format');
    const { file, tracks } = JSON.parse(dec.decode(await blob.slice(8, 8 + size).arrayBuffer()));
    validateProject(file);
    const expected = buffers(file);
    if (!Array.isArray(tracks) || tracks.length !== expected.length) throw new Error('audio');
    let offset = size + 8;
    const audio = new Map();
    for (const [index, clip] of tracks.entries()) {
      if (clip?.key !== expected[index] || !Number.isInteger(clip.size) || clip.size <= 0 || clip.size % 4 !== 0 ||
          !Number.isInteger(clip.sr) || clip.sr < 8000 || clip.sr > 384000 || offset + clip.size > blob.size) throw new Error('audio');
      audio.set(clip.key, { sr: clip.sr, file: blob.slice(offset, offset + clip.size) });
      offset += clip.size;
    }
    if (offset !== blob.size) throw new Error('audio');
    for (const track of file.T) for (const clip of track.C) {
      const asset = audio.get(clip.b);
      if (!asset || clip.o + clip.d > asset.file.size / 4 / asset.sr + 0.02) throw new Error('clip-range');
    }
    return { file, audio };
  }

  let sdk;
  function loadStorage() {
    if (typeof firebase === 'undefined' || !firebase.SDK_VERSION) return Promise.reject(new Error('storage-sdk'));
    if (typeof firebase.storage === 'function') return Promise.resolve();
    if (!sdk) sdk = new Promise((resolve, reject) => {
      const tag = document.createElement('script');
      tag.src = 'https://www.gstatic.com/firebasejs/' + firebase.SDK_VERSION + '/firebase-storage-compat.js';
      tag.onload = resolve;
      tag.onerror = () => { tag.remove(); sdk = null; reject(new Error('storage-sdk')); };
      tag.async = true;
      document.head.append(tag);
    });
    return sdk;
  }

  function cloudTransport(C, uid) {
    const collection = C.db.collection('realTakeSync').doc(uid).collection('projects');
    async function upload(revision, blob, progress, started) {
      await loadStorage();
      if (C.user?.uid !== uid) throw new Error('account');
      const ref = C.app.storage().ref(assetPath(uid, revision));
      const exists = await ref.getMetadata().then(() => true, e => {
        if (e.code === 'storage/object-not-found') return false;
        throw e;
      });
      if (exists) return;
      if (C.user?.uid !== uid) throw new Error('account');
      const task = ref.put(blob, { contentType: blob.type });
      started(task);
      await new Promise((resolve, reject) => task.on('state_changed', s => progress(s.bytesTransferred / s.totalBytes), reject, resolve));
    }
    return {
      listen: (next, error) => collection.onSnapshot(s => {
        if (!s.metadata?.fromCache) next(s.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      }, error),
      upload,
      async publish(id, expected, item) {
        const original = collection.doc(id);
        const copy = collection.doc('copy_' + item.revision);
        const serverTime = firebase.firestore.FieldValue.serverTimestamp();
        const result = await C.db.runTransaction(async tx => {
          if (C.user?.uid !== uid) throw new Error('account');
          const current = await tx.get(original);
          const rev = current.exists ? current.data().revision : null;
          if (rev === item.revision) return { id: original.id };
          if (rev !== expected) {
            const existing = await tx.get(copy);
            if (!existing.exists) tx.set(copy, { ...item, name: item.name.slice(0, 95) + ' (อีกฉบับ)', updated: serverTime });
            return { id: copy.id, conflict: true };
          }
          tx.set(original, { ...item, previous: rev || '', updated: serverTime });
          return { id: original.id, obsolete: current.data()?.previous };
        });
        if (identifier(result.obsolete) && C.user?.uid === uid) {
          await C.app.storage().ref(assetPath(uid, result.obsolete)).delete().catch(() => {});
        }
        return result;
      },
      async download(item, signal) {
        const user = C.user;
        if (user?.uid !== uid || !identifier(item.revision) || item.bytes < 8 || item.bytes > maxBytes) throw new Error('account');
        const token = await user.getIdToken();
        if (C.user?.uid !== uid) throw new Error('account');
        const bucket = C.app.options.storageBucket;
        const url = 'https://firebasestorage.googleapis.com/v0/b/' + encodeURIComponent(bucket) + '/o/' +
          encodeURIComponent(assetPath(uid, item.revision)) + '?alt=media';
        const res = await fetch(url, { headers: { Authorization: 'Firebase ' + token }, signal });
        if (!res.ok) throw new Error('download');
        const data = await res.blob();
        if (data.size !== item.bytes) throw new Error('download-size');
        return data;
      },
    };
  }

  // Local edits are queued in IndexedDB. The only writes made here are completed snapshots.
  function start({ uid, enabled, local, source, mark, state, transport, idle = () => true }) {
    const invalid = new Set();
    let timer, stopped = false, running = false, connected = false, retry = 15000, unlisten, upload, abort, remote = [];
    const available = () => !stopped && enabled() && navigator.onLine !== false && !document.hidden;
    const view = (mode, percent = 0) => { if (!stopped) state({ mode, percent, remote }); };
    const schedule = (ms = 8000) => {
      clearTimeout(timer);
      if (enabled() && !stopped) timer = setTimeout(flush, ms);
    };
    function watch() {
      if (unlisten || !available()) return;
      unlisten = transport.listen(items => {
        connected = true;
        remote = items.filter(x => identifier(x.id) && identifier(x.revision) &&
          typeof x.name === 'string' && Number.isInteger(x.bytes) && x.bytes >= 8 && x.bytes <= maxBytes);
        view(running ? 'uploading' : 'ready');
        schedule(1200);
      }, () => { unlisten?.(); unlisten = undefined; connected = false; view('error'); schedule(retry); });
    }
    async function flush() {
      if (running || !available()) { if (!running && enabled()) view('pending'); return; }
      if (!idle()) { schedule(4000); return; }
      watch();
      running = true;
      let next = 0, p;
      try {
        const list = await local();
        p = list.find(x => x.revision && x.revision !== x.cloud?.revision && !invalid.has(x.revision));
        if (!p) { view(invalid.size ? 'file-error' : connected ? 'ready' : 'pending'); return; }
        const blob = await pack(p, key => source(p.id, key));
        if (!available()) { view('pending'); return; }
        view('uploading');
        await transport.upload(p.revision, blob, progress => view('uploading', progress), task => {
          upload = task;
          if (stopped || !enabled()) task.cancel();
        });
        if (stopped || !enabled()) return;
        const result = await transport.publish(p.cloud?.id || p.id, p.cloud?.revision || null, {
          name: p.n.slice(0, 115), bytes: blob.size, revision: p.revision, at: p.at
        });
        if (!stopped) await mark(p, { id: result.id, revision: p.revision });
        if (result.conflict) view('conflict');
        else view('ready');
        retry = 15000;
        next = 1500;
      } catch (e) {
        if (!stopped && enabled()) {
          if (p && ['too-large', 'missing-audio', 'project', 'tracks', 'clips', 'routing'].includes(e.message)) {
            invalid.add(p.revision); view('file-error'); next = 1500;
          } else { view('error'); next = retry; retry = Math.min(retry * 2, 120000); }
        }
      } finally {
        upload = null;
        running = false;
        if (next) schedule(next);
      }
    }
    function wake() {
      if (!enabled()) {
        upload?.cancel(); abort?.abort(); clearTimeout(timer); unlisten?.();
        unlisten = undefined; connected = false; remote = []; view('off');
        return;
      }
      if (!available()) { view('pending'); return; }
      watch();
      schedule(500);
    }
    window.addEventListener('online', wake);
    window.addEventListener('offline', wake);
    document.addEventListener('visibilitychange', wake);
    wake();
    return {
      refresh: wake, changed: schedule,
      async pull(item) {
        if (!available()) throw new Error('offline');
        abort?.abort();
        abort = new AbortController();
        view('downloading');
        try {
          const data = await read(await transport.download(item, abort.signal));
          if (stopped || !enabled()) throw new Error('disabled');
          return data;
        } finally {
          abort = null;
          view('ready');
        }
      },
      stop() {
        stopped = true;
        clearTimeout(timer); upload?.cancel(); abort?.abort(); unlisten?.();
        window.removeEventListener('online', wake);
        window.removeEventListener('offline', wake);
        document.removeEventListener('visibilitychange', wake);
      },
    };
  }
  window.rwRealTakeSync = { newId, sameEdit, pack, read, cloudTransport, start };
})();
