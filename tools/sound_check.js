/* ตรวจว่าเสียงไม่ดังทับกัน:  NODE_PATH=$(npm root -g) node tools/sound_check.js   (รันเมื่อแตะระบบเสียง/เพลง/Story/วิดีโอ) */
const { chromium } = require('playwright'); const http = require('http');
const wav = (() => { const sr = 8000, n = sr * 40, b = Buffer.alloc(44 + n); b.write('RIFF', 0); b.writeUInt32LE(36 + n, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr, 28); b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write('data', 36); b.writeUInt32LE(n, 40); for (let i = 0; i < n; i++) b[44 + i] = 128 + Math.round(40 * Math.sin(i / 5)); return b; })();
let pass = 0, fail = 0; const ok = (n, c, x) => { c ? pass++ : fail++; console.log((c ? '✓ ' : '✗ ') + n, c || x === undefined ? '' : JSON.stringify(x)); };
(async () => {
  const srv = http.createServer(require('./test_http')()).listen(0), b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage({ viewport: { width: 390, height: 844 } }), errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 160)));
  await p.addInitScript(() => {
    window.__els = new Set(); const o = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { window.__els.add(this); return o.apply(this, arguments); };
    const A = AudioContext.prototype, cm = A.createMediaElementSource; A.createMediaElementSource = function (el) { const n = cm.call(this, el), c = n.connect; n.connect = function (d) { if (d && d.gain) el.__g = d.gain; return c.apply(n, arguments); }; return n; };
    window.__log = []; setInterval(() => { const r = {}; window.__els.forEach(e => { if (e.paused || e.muted || (e.src || '').startsWith('data:')) return; const l = e.volume * (e.__g ? e.__g.value : 1); if (l > .04) r[(e.__rwK || '') + ':' + (e.id || (e.src || '').split('/').pop())] = +l.toFixed(2); }); window.__log.push(r); }, 40);
  });
  await p.route(/^https?:\/\/(?!localhost)/, r => r.abort()); await p.route(/res\.cloudinary/, r => r.fulfill({ body: wav, contentType: 'audio/wav', headers: { 'access-control-allow-origin': '*', 'accept-ranges': 'bytes' } }));
  await p.goto('http://localhost:' + srv.address().port + '/index.html', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(3000);
  await p.evaluate(() => {
    window.firebase = window.firebase || { firestore: { FieldValue: { increment: n => n, arrayUnion: (...x) => x, delete: () => null } } };
    const U = n => 'https://res.cloudinary.com/v2kacv7m/video/upload/f_mp3/yuko/audio/o/' + n + '.mp3'; window.__U = U;
    const q = { where: () => q, limit: () => q, orderBy: () => q, get: async () => ({ size: 0, docs: [], empty: true, metadata: {}, forEach() {} }), onSnapshot: () => () => {}, add: async () => {}, doc: id => ({ get: async () => ({ exists: id === 'BEE', data: () => ({ psong: { url: U('profile'), title: 'เพลงโปรไฟล์' } }) }), set: async () => {}, update: async () => {}, onSnapshot: () => () => {}, collection: () => q }) };
    state.users = [{ id: 'me', username: 'me', displayName: 'ฉัน', cloudUid: 'ME', friends: ['x'] }, { id: 'x', username: 'bee', displayName: 'บี', cloudUid: 'BEE', friends: ['me'] }]; state.currentUserId = 'me'; state.loggedOut = false; window.rwTermsAccepted = () => true;
    Object.assign(window.YukoCloud, { ready: true, user: { uid: 'ME', getIdToken: async () => 't' }, myRole: 'member', db: { collection: () => q } });
    state.stories = [1, 2].map(n => ({ id: 'BEE_s' + n, cloud: true, authorId: 'x', authorName: 'บี', text: 'story ' + n, views: [], reactions: [], createdAt: Date.now() - 9e4 + n, expiresAt: Date.now() + 8e7, durationHours: 24, bg: 0, ov: [], music: n === 1 ? { url: U('story1'), title: 'ก' } : undefined }));
    ['termsModal', 'authModal', 'rwNpSheet', 'rwEvPop'].forEach(i => document.getElementById(i)?.remove());
  });
  await p.evaluate(() => setInterval(() => { const e = document.elementFromPoint(innerWidth / 2, innerHeight / 2); let x = e; while (x && x.parentElement && x.parentElement !== document.body) x = x.parentElement; if (x && !/^(storyViewerModal|memberProfileModal|rwMplay|rwPsDisc)$/.test(x.id) && getComputedStyle(x).position === 'fixed') x.remove(); }, 100)); /* ปิดป๊อปอัปต้อนรับที่บังจอเทสต์ */
  p.on('crash', () => console.log('PAGE CRASH')); const wait = ms => p.waitForTimeout(ms), reset = () => p.evaluate(() => { window.__log = []; }), log = () => p.evaluate(() => window.__log), last = async () => Object.keys((await log()).slice(-1)[0] || {});
  const over = L => L.filter(r => Object.keys(r).filter(k => !k.startsWith('fx')).length > 1).length;
  await p.evaluate(() => openMemberProfile('x')); await wait(3500); ok('เข้าโปรไฟล์: เพลงโปรไฟล์ดัง', (await last()).join().includes('profile'), await last());
  await reset(); await p.evaluate(() => openStoryViewer('BEE_s1')); await wait(2500); let L = await log();
  ok('เปิด Story มีเพลง: เหลือเพลง Story อย่างเดียว', (await last()).join() === ':story1.mp3', await last()); ok('ไม่มีช่วงดังทับกัน', over(L) === 0, L.filter(r => Object.keys(r).length > 1).slice(0, 6));
  const pr = L.map(r => r['bg:profile.mp3']).filter(Boolean); ok('เพลงโปรไฟล์เบาลงทีละนิด (เฟด)', new Set(pr).size >= 3, pr); const si = L.map(r => r[':story1.mp3']).filter(Boolean); ok('เพลง Story ค่อย ๆ ดังขึ้น', new Set(si).size >= 4 && si.slice(-1)[0] > .9, si.slice(0, 14));
  await reset(); await p.evaluate(() => openStoryViewer('BEE_s2')); await wait(1800); ok('Story ถัดไปไม่มีเพลง: เพลงโปรไฟล์ยังไม่แทรก', !(await log()).some(r => r['bg:profile.mp3']));
  await reset(); await p.evaluate(() => document.getElementById('btnCloseStoryViewer').click()); await wait(4200); L = await log(); ok('ปิด Story: เพลงโปรไฟล์เฟดกลับมา', (await last()).join() === 'bg:profile.mp3', await last()); ok('ช่วงกลับไม่ทับกัน', over(L) === 0);
  await reset(); await p.evaluate(() => { const v = document.createElement('video'); v.id = 'clip'; v.src = window.__U('clip'); document.getElementById('memberProfileModal').firstElementChild.appendChild(v); }); await wait(900); await p.evaluate(() => document.getElementById('clip').play()); await wait(2000); ok('เล่นคลิปในโปรไฟล์: เหลือคลิป', (await last()).join() === ':clip', await last()); ok('คลิปไม่ทับเพลง', over(await log()) === 0);
  await reset(); await p.evaluate(() => window.rwPlayer.open(window.__U('song9'), 'เพลง')); await wait(2500); ok('เปิดเครื่องเล่นเพลง: คลิปหลบ', (await last()).join() === ':song9.mp3', await last()); ok('เครื่องเล่นไม่ทับคลิป', over(await log()) === 0, (await log()).filter(r => Object.keys(r).length > 1).slice(0, 5));
  await reset(); await p.evaluate(() => window.rwPlayer.close()); await wait(4000); ok('ปิดเครื่องเล่น: เพลงโปรไฟล์กลับ', (await last()).join() === 'bg:profile.mp3', await last());
  await reset(); await p.evaluate(() => { const v = document.getElementById('clip'); v.muted = true; v.play(); }); await wait(900); ok('คลิปปิดเสียงไม่ไล่เพลง', (await last()).join() === 'bg:profile.mp3', await last());
  await p.evaluate(() => { document.getElementById('clip').muted = false; }); await wait(1500); ok('เปิดเสียงคลิปทีหลัง: เพลงหลบ', (await last()).join() === ':clip', await last());
  await p.evaluate(() => document.getElementById('rwPsDisc').click()); await wait(1800); ok('แตะแผ่นเพลงเอง: คลิปหยุด เพลงกลับ', (await last()).join() === 'bg:profile.mp3', await last());
  await reset(); await p.evaluate(() => { const a = new Audio(window.__U('voice')); a.__rwK = 'fx'; a.play(); window.__fx = a; }); await wait(900); const d = (await log()).slice(-1)[0]; ok('เสียงพากย์น้อง: เพลงเบาลงแต่ไม่หยุด', d['bg:profile.mp3'] > .04 && d['bg:profile.mp3'] < .3, d); await p.evaluate(() => window.__fx.pause());
  const osc = () => p.evaluate(async () => { const c = new AudioContext(), an = c.createAnalyser(), o = c.createOscillator(); if (c.state !== 'running') await c.resume(); o.connect(an); o.start(); await new Promise(r => setTimeout(r, 250)); const b = new Uint8Array(an.fftSize); an.getByteTimeDomainData(b); o.stop(); return Math.max(...b) > 140; });
  await wait(1500); ok('มีเพลงเล่น: เสียงเอฟเฟกต์เงียบ', !(await osc()));
  ok('เสียงน้องดังได้แม้มีเพลง', await p.evaluate(async () => { const c = new AudioContext(), an = c.createAnalyser(), o = c.createOscillator(); if (c.state !== 'running') await c.resume(); o.connect(an); window.rwPetSnd(); o.start(); await new Promise(r => setTimeout(r, 250)); const b = new Uint8Array(an.fftSize); an.getByteTimeDomainData(b); o.stop(); return Math.max(...b) > 140; }));
  await p.evaluate(() => window.rwRing.start()); await wait(900); ok('สายเข้า: เพลงหลบ เสียงเรียกเข้ายังดัง', !(await last()).join().includes('profile') && await osc(), await last()); await p.evaluate(() => window.rwRing.stop());
  await wait(2500);
  await p.evaluate(() => { document.getElementById('memberProfileModal').classList.add('hidden'); }); await wait(2500); ok('ออกจากโปรไฟล์: เงียบ', (await last()).length === 0, await last()); ok('ไม่มีเพลง: เสียงเอฟเฟกต์กลับมา', await osc());
  ok('ไม่มีข้อผิดพลาด', !errs.length, errs.slice(0, 4));
  await b.close(); srv.close(); console.log(`\nเสียง: ${pass} ผ่าน / ${fail} ไม่ผ่าน`); process.exit(fail ? 1 : 0);
})().catch(e => { console.error('CRASH', e.message.slice(0, 500)); process.exit(2); });
