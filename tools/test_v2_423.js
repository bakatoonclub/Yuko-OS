const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const app = fs.readFileSync(require('node:path').join(__dirname, '..', 'index.html'), 'utf8');
function source(start, end) {
  const offset = app.indexOf(start);
  assert.notEqual(offset, -1, start);
  const stop = app.indexOf(end, offset + start.length);
  assert.notEqual(stop, -1, end);
  return app.slice(offset, stop);
}

async function verifyResume() {
  const storage = new Map();
  const ranges = [];
  const ids = [];
  let loseConnection = true;
  const blob = new Blob([new Uint8Array(24 * 1024 * 1024)], { type: 'video/mp4' });
  const midpoint = blob.size / 2;
  const progress = [];
  class Upload {
    constructor() {
      this.upload = {};
      this.headers = {};
    }
    open() {}
    setRequestHeader(key, value) { this.headers[key] = value; }
    send() {
      const range = this.headers['Content-Range'];
      const [, start, end] = /bytes (\d+)-(\d+)/.exec(range);
      ranges.push(Number(start));
      ids.push(this.headers['X-Unique-Upload-Id']);
      if (loseConnection && Number(start) >= midpoint) {
        this.onerror();
        return;
      }
      this.status = 200;
      this.responseText = JSON.stringify(Number(end) === blob.size - 1 ? { public_id: 'yuko/story/test/ready' } : { done: false });
      this.onload();
    }
  }
  const imports = {
    window: { YukoCloud: { user: { uid: 'same-user' } } },
    localStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value), removeItem: key => storage.delete(key) },
    cldSign: async kind => { assert.equal(kind, 'story'); return {}; },
    XMLHttpRequest: Upload,
    FormData: class { append() {} },
    CLD_CLOUD: 'demo',
    setTimeout: callback => callback(),
  };
  const createContext = () => {
    const context = vm.createContext({ ...imports });
    vm.runInContext(source('    async function vidUploadChunked(', '    async function vidUploadOnce('), context);
    return context;
  };
  await assert.rejects(createContext().vidUploadChunked(blob, () => {}, 'story_test'));
  const checkpoint = JSON.parse(storage.get('rw_upst_story_test'));
  assert.equal(checkpoint.pos, midpoint);
  assert.equal(checkpoint.uid, 'same-user');
  const requestedBeforeRestart = ranges.length;
  loseConnection = false;
  const result = await createContext().vidUploadChunked(blob, value => progress.push(value), 'story_test');
  assert.equal(ranges[requestedBeforeRestart], midpoint);
  assert.equal(ids[requestedBeforeRestart], checkpoint.id);
  assert.equal(progress[0], 50);
  assert.equal(result, 'yuko/story/test/ready');
  const requestedAfterCompletion = ranges.length;
  await createContext().vidUploadChunked(blob, () => {}, 'story_test');
  assert.equal(ranges.length, requestedAfterCompletion);
  console.log('PASS: resumed at 50% after four failed retries, recovered final result without reupload');
}

function verifyRolesAndArtwork() {
  const context = vm.createContext({ escapeHtml: value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;') });
  vm.runInContext(source('      function resetRoleFor(', '      function resetStatus('), context);
  assert.equal(context.resetRoleFor('admin'), 'member');
  assert.equal(context.resetRoleFor('manager'), 'member');
  assert.equal(context.resetRoleFor('banned'), 'banned');
  assert.equal(context.resetRoleFor('suspended'), 'suspended');
  vm.runInContext(source('      function petItemArtwork(', '      function dPos('), context);
  assert.equal(context.petItemArtwork({ img: 'https://example.test/x.png', ic: '🎨' }), '🎨');
  assert.match(context.petItemArtwork({ img: 'https://res.cloudinary.com/v2kacv7m/image/upload/art.png', ic: '🎨' }), /<img[^>]+art\.png/);
  console.log('PASS: moderation states preserved and only supported artwork origins rendered');
}

function verifyRedaction() {
  const context = vm.createContext({});
  vm.runInContext(source('    function redactBugReport(', '    function escapeHtml('), context);
  const clean = context.redactBugReport('ปัญหาที่ index.html:889 token=abc123 user@example.test https://example.test/?auth=abc เบอร์ 081-234-5678');
  for (const sensitive of ['abc123', 'user@example.test', 'https://example.test', '081-234-5678']) {
    assert(!clean.includes(sensitive));
  }
  assert(clean.includes('index.html:889'));
  console.log('PASS: diagnostic preserves local code location and redacts common sensitive fields');
}

function verifyWidgetFallback() {
  const widget = {
    offsetWidth: 250, offsetHeight: 350, dataset: { wk: 'clock' },
    style: { left: '20px', top: '20px' },
    classList: { contains: value => value === 'fr' },
  };
  const coveringWidget = {
    classList: { contains: () => false },
    getBoundingClientRect: () => ({ left: 0, top: 0, right: 300, bottom: 400, width: 300, height: 400 }),
  };
  let docked = false;
  const saved = { clock: {} };
  const context = vm.createContext({
    innerWidth: 300, innerHeight: 400,
    document: { querySelectorAll: () => [widget, coveringWidget] },
    goHome: () => { docked = true; },
    st: saved, save: () => {},
  });
  vm.runInContext(source('  const GAP = 12;', '  let lastBump = 0;'), context);
  assert.equal(context.freeSpot(widget, 20, 20), null);
  context.settle(widget, false);
  assert.equal(docked, true);
  assert.equal(Object.hasOwn(saved, 'clock'), false);
  console.log('PASS: when no position fits, the widget docks and drops its overlapping saved position');
}

verifyResume().then(() => {
  verifyRolesAndArtwork();
  verifyRedaction();
  verifyWidgetFallback();
}).catch(error => { console.error(error); process.exitCode = 1; });
