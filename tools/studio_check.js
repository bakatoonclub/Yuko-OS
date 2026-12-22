/* ตรวจสตูดิโอ RealWorld ครบวงจร (รันก่อนปล่อยทุกครั้งที่แตะสตูดิโอ):  NODE_PATH=$(npm root -g) node tools/studio_check.js [phone|ipad|desk]
   1) ทุกยศเห็นปุ่มตรงสิทธิ์ และทุกปุ่มเปิดหน้าต่างจริง  2) ส่งงาน → อนุมัติ → ใช้งานได้ → คนส่งได้รับแจ้ง
   เพิ่มปุ่มใหม่ในสตูดิโอ: เติม EXPECT (ใครเห็น) + OPENS (เปิดหน้าต่างไหน) ถ้าลืม เทสต์จะตกเอง */
const { chromium } = require('playwright'); const http = require('http'); const fs = require('fs');
const EVERY = ['market', 'pet', 'soon'];
const EXPECT = { owner: ['review', 'appr', 'actors', 'grant', 'musman', 'new', 'mine', 'song', 'meme', ...EVERY], admin: ['meme', ...EVERY], moderator: ['meme', ...EVERY], creator: ['new', 'mine', 'song', 'meme', ...EVERY], voicerole: ['new', 'mine', ...EVERY], voice: ['new', 'mine', ...EVERY], music: ['song', ...EVERY], member: null };
const OPENS = { review: '#rwVo', actors: '#rwVo', new: '#rwVo', mine: '#rwVo', appr: '[data-ap]', grant: '#rwSongEd', musman: '#rwMuMan', song: '#rwSongEd', meme: '#rwStk,[id^=rwSt]:not(#rwStd):not(style)', market: '#rwMk', pet: '#rwPh', soon: null };
let pass = 0, fail = 0; const ok = (n, c, x) => { c ? pass++ : fail++; if (!c) console.log('✗ ' + n, x === undefined ? '' : JSON.stringify(x)); };
(async () => {
  const srv = http.createServer(require('./test_http')()).listen(0), url = 'http://localhost:' + srv.address().port + '/index.html';
  const b = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || '/usr/bin/chromium' }); const cat = /\/\*CAT_BEGIN\*\/const CATALOG = (\{.*?\});?\/\*CAT_END\*\//s.exec(fs.readFileSync(__dirname + '/worker/delete-video.js', 'utf8'));
  const V = { phone: { width: 390, height: 844 }, ipad: { width: 820, height: 1180 }, desk: { width: 1440, height: 860 } }; for (const vp of process.argv[2] ? [V[process.argv[2]]] : Object.values(V)) {
    const p = await b.newPage({ viewport: vp }); const errs = []; p.on('pageerror', e => errs.push(e.message.slice(0, 160)));
    await p.route(/^https?:\/\/(?!localhost)/, r => {
      const u = r.request().url(), H = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
      if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: H });
      if (/yuko-media-app/.test(u) && cat) { let op = ''; try { op = JSON.parse(r.request().postData()).op; } catch (e) {} if (op === 'catalog') return r.fulfill({ headers: H, contentType: 'application/json', body: JSON.stringify({ ok: true, ...JSON.parse(cat[1]) }) }); }
      if (/api\.cloudinary\.com/.test(u)) return r.fulfill({ headers: H, contentType: 'application/json', body: '{"public_id":"yuko/voice/t/abc123","duration":2,"secure_url":"https://res.cloudinary.com/v2kacv7m/image/upload/yuko/x.png"}' });
      return r.abort();
    });
    await p.goto(url, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(3000);
    await p.evaluate(() => {
      const FV = { increment: n => n, arrayUnion: (...a) => a, arrayRemove: () => [], delete: () => null, serverTimestamp: () => Date.now() }; window.firebase = window.firebase || { firestore: { FieldValue: FV } };
      const D = window.__D = {}, subs = []; let n = 0; const col = c => D[c] || (D[c] = {}), snap = (c, id) => ({ id, exists: !!col(c)[id], data: () => col(c)[id] && JSON.parse(JSON.stringify(col(c)[id])), ref: null, metadata: {} });
      const query = (c, f, lim) => { const run = () => { const docs = Object.keys(col(c)).map(i => snap(c, i)).filter(d => f.every(w => { const v = d.data()[w[0]]; return w[1] === 'in' ? w[2].includes(v) : w[1] === 'array-contains' ? (v || []).includes(w[2]) : w[1] === '==' ? v === w[2] : true; })).slice(0, lim); return { docs, size: docs.length, empty: !docs.length, metadata: {}, forEach: g => docs.forEach(g), docChanges: () => docs.map(doc => ({ type: 'added', doc })) }; };
        return { where: (a, o, v) => query(c, f.concat([[a, o, v]]), lim), orderBy: () => query(c, f, lim), limit: l => query(c, f, l), get: async () => run(), count: () => ({ get: async () => ({ data: () => ({ count: run().size }) }) }), onSnapshot: h => { let last; const s = () => { const r = run(), k = JSON.stringify(r.docs.map(d => [d.id, d.data()])); if (k === last) return; last = k; h(r); }; subs.push(s); setTimeout(s, 0); return () => subs.splice(subs.indexOf(s), 1); }, doc: id => doc(c, id || 'auto' + ++n), add: async d => { const id = 'auto' + ++n; col(c)[id] = JSON.parse(JSON.stringify(d)); ping(); return doc(c, id); } }; };
      const ping = () => setTimeout(() => subs.slice().forEach(s => s()), 0);
      const doc = (c, id) => ({ id, collection: k => query(c + '/' + id + '/' + k, [], 999), get: async () => snap(c, id), set: async (d, o) => { col(c)[id] = Object.assign(o && o.merge ? col(c)[id] || {} : {}, JSON.parse(JSON.stringify(d))); ping(); }, update: async d => { if (!col(c)[id]) throw { code: 'not-found' }; Object.assign(col(c)[id], d); ping(); }, delete: async () => { delete col(c)[id]; ping(); }, onSnapshot: h => { let last; const s = () => { const d = snap(c, id), k = JSON.stringify([d.exists, d.data()]); if (k === last) return; last = k; h(d); }; subs.push(s); setTimeout(s, 0); return () => subs.splice(subs.indexOf(s), 1); } });
      state.users = [{ id: 'me', username: 'me', displayName: 'ฉัน', friends: [] }, { id: 'x', username: 'bee', displayName: 'บี', cloudUid: 'BEE', friends: [] }]; state.currentUserId = 'me'; state.loggedOut = false; window.__sent = [];
      window.yukoInboxSend = (u, t, x) => window.__sent.push([u, t, x]);
      window.__as = (uid, role, g) => { ['termsModal', 'authModal', 'rwNpSheet', 'rwEvPop', 'rwGp', 'rwStd', 'rwVo', 'rwSongEd', 'rwMk', 'rwPh'].forEach(i => document.getElementById(i)?.remove()); state.users[0].cloudUid = uid; window.YukoCloud.myRole = role; window.rwCreatorSet('voice', (g || {}).voice); window.rwCreatorSet('music', (g || {}).music); if ((g || {}).voice) col('voiceActors')[uid] = { by: 'O' }; if ((g || {}).music) col('musicEditors')[uid] = { by: 'O' }; localStorage.setItem('rw_pet_v1_me', localStorage.getItem('rw_pet_v1_me') || JSON.stringify({ v: 1, name: 'โมจิ', born: Date.now(), food: 80, mood: 70, health: 100, bond: 0, ts: Date.now(), lastAct: Date.now(), coins: 900, inv: { food_basic: 3 }, owned: ['bed_basic', 'home_small'], wear: {}, deco: [], eq: {}, inbox: [] })); Object.assign(window.YukoCloud, { ready: true, user: { uid, getIdToken: async () => 't' }, myRole: role, confirmedRoleUid: uid, db: { collection: c => query(c, [], 999) } }); };
    });
    const T = vp.width + ' ', t0 = Date.now(), log = m => console.log('  ' + T + m + ' ' + Math.round((Date.now() - t0) / 1000) + 'วิ'), wait = ms => p.waitForTimeout(ms), as = (...a) => p.evaluate(x => window.__as(...x), a);
    const WHO = { owner: ['O', 'owner'], admin: ['AD', 'admin'], moderator: ['MD', 'moderator'], creator: ['CR', 'creator'], voicerole: ['VR', 'voice'], voice: ['VO', 'member', { voice: 1 }], music: ['MU', 'member', { music: 1 }], member: ['ZZ', 'member'] };
    for (const w of (process.env.STUDIO_VOICE_ONLY ? [] : Object.keys(EXPECT))) {
      await as(...WHO[w]); await wait(3400); await p.evaluate(() => window.rwStudio()); await wait(150);
      const got = await p.evaluate(() => document.getElementById('rwStd') ? [...document.querySelectorAll('#rwStd [data-k]')].map(e => e.dataset.k).sort() : null);
      const exp = EXPECT[w] && [...new Set(EXPECT[w])].sort();
      ok(T + 'ปุ่มของ ' + w, JSON.stringify(got) === JSON.stringify(exp), { got, exp });
      log('ยศ ' + w);
      for (const k of got || []) {
        ok(T + 'ปุ่มใหม่ ' + k + ' ต้องลงทะเบียนใน OPENS', k in OPENS); if (!OPENS[k]) continue;
        await as(...WHO[w]); await p.evaluate(() => window.rwStudio()); await p.evaluate(x => document.querySelector('#rwStd [data-k="' + x + '"]').click(), k); 
        await p.waitForFunction(s => [...document.querySelectorAll(s)].some(n => n.getBoundingClientRect().height > 0), OPENS[k], { timeout: 6000 }).catch(() => {}); await wait(120);
        const r = await p.evaluate(s => { const e = [...document.querySelectorAll(s)].find(n => n.getBoundingClientRect().height > 40 || n.closest('div')?.getBoundingClientRect().height > 40); if (!e) return null; const q = (e.querySelector('.sh,.mkc') || e).getBoundingClientRect(); return { over: q.right > innerWidth + 1 || q.left < -1, id: e.id }; }, OPENS[k]);
        ok(T + w + ' กด ' + k + ' แล้วเปิดจริงและไม่ล้นจอ', r && !r.over, r);
        await p.evaluate(s => document.querySelectorAll(s).forEach(e => { let x = e; while (x.parentElement && x.parentElement !== document.body) x = x.parentElement; if (x.id && /^rw/.test(x.id)) x.remove(); }), OPENS[k]);
      }
    }
    log('ปุ่มครบทุกยศ');
    /* เส้นทางเสียง: นักพากย์อัปไฟล์ → รออนุมัติ → เจ้าของอนุมัติ → ใช้งานได้ + แจ้งคนส่ง */
    const wav = (() => { const n = 16000, x = Buffer.alloc(44 + n * 2); x.write('RIFF', 0); x.writeUInt32LE(36 + n * 2, 4); x.write('WAVEfmt ', 8); x.writeUInt32LE(16, 16); x.writeUInt16LE(1, 20); x.writeUInt16LE(1, 22); x.writeUInt32LE(8000, 24); x.writeUInt32LE(16000, 28); x.writeUInt16LE(2, 32); x.writeUInt16LE(16, 34); x.write('data', 36); x.writeUInt32LE(n * 2, 40); for (let i = 0; i < n; i++) x.writeInt16LE(Math.round(Math.sin(i / 6) * 12000), 44 + i * 2); return x; })();
    await as('VO', 'member', { voice: 1 }); await p.evaluate(() => window.rwVoiceStudio('new', 'menu_market')); await wait(300);
    await p.evaluate(() => { const i = document.querySelector('#rwVo [data-t]'); i.value = 'สวัสดีจ้า'; i.dispatchEvent(new Event('input', { bubbles: true })); });
    await p.setInputFiles('#rwVo input[type=file]', { name: 'a.wav', mimeType: 'audio/wav', buffer: wav }); await wait(900);
    await p.evaluate(() => document.querySelector('#rwVo [data-v=sex][data-id=f]').click()); await p.waitForFunction(() => !document.querySelector('#rwVo [data-v=send]')?.disabled, { timeout: 15000 }); await p.evaluate(() => document.querySelector('#rwVo [data-v=send]').click()); await p.waitForFunction(() => Object.keys(window.__D.petVoice || {}).length > 0, { timeout: 15000 });
    let v = await p.evaluate(() => Object.values(window.__D.petVoice || {})[0]); ok(T + 'เสียง: ส่งแล้วรออนุมัติ + ผูกเมนู', v && v.status === 'pending' && v.tg === 'menu_market' && v.by === 'VO', v);
    ok(T + 'เสียง: ยังไม่อนุมัติ ต้องยังไม่ถูกใช้', !(await p.evaluate(async () => { await window.rwVoiceRefresh(); return window.rwVoiceHas('menu_market'); })));
    await as('O', 'owner'); await p.evaluate(() => window.rwVoiceStudio('review')); await wait(500); await p.evaluate(() => document.querySelector('#rwVo [data-v=ok]')?.click()); await wait(500);
    ok(T + 'เสียง: อนุมัติแล้วน้องใช้ได้', await p.evaluate(async () => { await window.rwVoiceRefresh(); return window.rwVoiceHas('menu_market'); }));
    ok(T + 'เสียง: คนส่งได้รับแจ้ง', await p.evaluate(() => window.__sent.some(s => s[0] === 'VO' && /ผ่านแล้ว/.test(s[2]))));
    { const Q = s => p.evaluate(s), tap2 = sel => Q('(()=>{const b=[...document.querySelectorAll("#rwVo ' + sel.replace(/"/g, '') + '")].find(x=>x.textContent.includes("สวัสดีจ้า"));b.click();b.click();})()');
      await as('O', 'owner'); await Q(() => window.rwVoiceStudio('new')); await wait(700);
      ok(T + 'พากย์แล้ว: ประโยคที่มีเสียงไม่อยู่ในรายการยังไม่มีเสียง', await Q(() => ![...document.querySelectorAll('#rwVo .lines .ln span')].some(s => s.textContent === 'สวัสดีจ้า')));
      await Q(() => document.querySelector('#rwVo [data-v=lf][data-id=done]').click()); await wait(200); await tap2('[data-v=vd]'); await wait(200);
      ok(T + 'แตะสองครั้ง: ป๊อปอัปมีอารมณ์ อัด อัปโหลด ส่ง', await Q(() => { const d = document.querySelector('#rwVo [data-qs]'); return !!d && ['rec', 'file', 'send', 'old'].every(k => d.querySelector('[data-q1=' + k + ']')) && d.querySelectorAll('[data-q1=mood]').length === 9 && d.querySelector('[data-qt]').value === 'สวัสดีจ้า'; }), await Q(() => document.querySelector('#rwVo [data-qs]')?.textContent));
      const old = await Q(() => Object.keys(window.__D.petVoice)[0]);
      await Q(() => document.querySelector('#rwVo [data-qs] [data-id=sad]').click()); await p.setInputFiles('#rwVo input[type=file]', { name: 'b.wav', mimeType: 'audio/wav', buffer: wav }); await wait(900);
      await p.screenshot({ path: '/tmp/claude-0/s/182934767545/scratchpad/vo-pop-' + T.trim() + '.png' });
      await Q(() => document.querySelector('#rwVo [data-qs] [data-q1=send]').click()); await wait(900);
      ok(T + 'ป๊อปอัป: อัปเดตแทนของเดิม พร้อมอารมณ์ แล้วปิดเอง', await p.evaluate(o => { const v = Object.entries(window.__D.petVoice); return v.length === 1 && v[0][0] !== o && v[0][1].moods.includes('sad') && v[0][1].tg === 'menu_market' && !document.querySelector('#rwVo [data-qs]'); }, old), await Q(() => window.__D.petVoice));
      await Q(() => { const i = document.querySelector('#rwVo [data-t]'); i.value = 'ประโยคใหม่ของเรา'; i.dispatchEvent(new Event('input', { bubbles: true })); document.querySelector('#rwVo [data-v=make]').click(); }); await wait(300);
      await Q(() => { document.querySelector('#rwVo [data-qs] [data-id=sleep]').click(); document.querySelector('#rwVo [data-qs] [data-q1=keep]').click(); }); await wait(500);
      ok(T + 'สร้างประโยค: เลือกอารมณ์แล้วเก็บเข้ารายการ', await Q(() => Object.values(window.__D.voiceLines || {}).some(x => x.text === 'ประโยคใหม่ของเรา' && x.mood === 'sleep') && /ประโยคใหม่ของเรา/.test(document.querySelector('#rwVo .lines .ln')?.textContent || '') && !document.querySelector('#rwVo [data-qs]')), await Q(() => window.__D.voiceLines));
      await Q(() => document.querySelector('#rwVo [data-v=lf][data-id=m]').click()); await wait(200);
      ok(T + 'ขาดเสียงชาย: ประโยคที่มีแค่เสียงหญิงยังอยู่ในรายการ', await Q(() => { const b = [...document.querySelectorAll('#rwVo .lines .ln')].find(x => x.querySelector('span').textContent === 'สวัสดีจ้า'); return !!b && /มี ♀ แล้ว/.test(b.textContent); }), await Q(() => document.querySelector('#rwVo .lines').textContent.slice(0, 150)));
      await Q(() => [...document.querySelectorAll('#rwVo .lines .ln')].find(x => x.querySelector('span').textContent === 'สวัสดีจ้า').click()); ok(T + 'ขาดเสียงชาย: แตะแล้วตั้งเพศเสียงให้', await Q(() => !!document.querySelector('#rwVo [data-v=sex][data-id=m].a')));
      await wait(700); await Q(() => { const b = document.querySelector('#rwVo .lines .ln:last-child'); b.click(); b.click(); }); await wait(200); ok(T + 'ขาดเสียงชาย: ป๊อปอัปตั้งเป็นเสียงชาย', await Q(() => !!document.querySelector('#rwVo [data-qs] [data-q1=sex][data-id=m].a')));
      await Q(() => document.getElementById('rwVo').remove()); }
    /* ให้/ถอนสิทธิ์พากย์ */
    await as('O', 'owner'); await p.evaluate(() => window.rwVoiceStudio('actors')); await wait(400); await p.evaluate(() => document.querySelector('#rwVo [data-v=actor][data-id=BEE]')?.click()); await wait(200);
    ok(T + 'ให้สิทธิ์พากย์: บันทึกจริง', await p.evaluate(() => !!(window.__D.voiceActors || {}).BEE));
    await as('ZZ', 'member'); await wait(3400); await p.evaluate(() => window.rwVoiceStudio('new')); await wait(200); ok(T + 'ไม่มีสิทธิ์/ถูกถอน เปิดห้องพากย์ไม่ได้', await p.evaluate(() => !document.getElementById('rwVo')));
    log('เสียงพากย์');
    /* เส้นทางเพลง: ทีมส่ง → เจ้าของอนุมัติ → เข้าคลังพร้อมเครดิต */
    await p.evaluate(() => window.YukoCloud.db.collection('approvals').add({ type: 'song', status: 'pending', by: 'MU', byName: 'ทีมเพลง', ts: 1, reason: '', data: { title: 'เพลงใหม่', artist: 'เอ', url: 'https://res.cloudinary.com/v2kacv7m/video/upload/f_mp3/a.mp3', pid: 'a', license: 'own', credits: { sing: 'เอ' } } }));
    await as('O', 'owner'); await wait(4600); await p.evaluate(() => window.rwApprovals()); await wait(300); await p.evaluate(() => document.querySelector('[data-ap=yes]')?.click()); await wait(500);
    ok(T + 'เพลง: อนุมัติแล้วเข้าคลังพร้อมเครดิต', await p.evaluate(() => Object.values(window.__D.musicLib || {}).some(x => x.title === 'เพลงใหม่' && x.credits.sing === 'เอ')));
    ok(T + 'เพลง: คนส่งได้รับแจ้ง', await p.evaluate(() => window.__sent.some(s => s[0] === 'MU' && /อนุมัติแล้ว/.test(s[2]))));
    log('เพลง');
    /* ป้าย Creator ต้องไม่ซ้ำเมื่อยศมาทีหลัง */
    ok(T + 'ป้าย Creator ไม่ซ้ำ', await p.evaluate(async () => { window.YUKO_VERIFIED.BEE = { label: 'x' }; const d = document.createElement('div'); d.innerHTML = '<span data-view-member="x">บี<span class="rwCr8">Creator</span></span>'; document.body.appendChild(d); await new Promise(r => setTimeout(r, 2000)); return !!d.querySelector('.yuko-vbadge') && d.querySelectorAll('.rwCr8').length <= 1; }));
    /* มีม */
    await p.evaluate(() => { window.__D.memes = { m1: { url: 'https://res.cloudinary.com/v2kacv7m/image/upload/yuko/cmt/a.png', keys: ['ฮา'], by: 'MD', ts: 1, status: 'pending' } }; });
    await as('O', 'owner'); await p.evaluate(() => window.rwStickers.open(null, 'sys')); await wait(700); await p.evaluate(() => document.querySelector('[data-ok]')?.click()); await wait(400);
    ok(T + 'มีม: อนุมัติแล้วเผยแพร่', await p.evaluate(() => window.__D.memes.m1.status === 'live')); ok(T + 'มีม: คนส่งได้รับแจ้ง', await p.evaluate(() => window.__sent.some(s => s[0] === 'MD')));
    ok(T + 'ไม่มีข้อผิดพลาดในหน้า', !errs.length, errs.slice(0, 5)); await p.close();
  }
  await b.close(); srv.close(); console.log(`\nสตูดิโอ: ${pass} ผ่าน / ${fail} ไม่ผ่าน`); process.exit(fail ? 1 : 0);
})().catch(e => { console.error('CRASH', e.message.slice(0, 500)); process.exit(2); });
