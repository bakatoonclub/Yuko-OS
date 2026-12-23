// Yuko OS smoke test — จำลอง 2 เครื่อง (A, B) ด้วย Playwright
// รัน: node tools/smoke_test.js [path/to/index.html]   (ต้องมี playwright + chromium)
// ทุกเครื่องเป็น browser context แยก = localStorage แยก เหมือนมือถือคนละเครื่อง
const { chromium } = require('playwright');
const http = require('http');
const fs = require('fs');
const path = require('path');

const FILE = path.resolve(process.argv[2] || path.join(__dirname, '..', 'index.html'));
const results = [];
const ok = (name, cond, info = '') => { results.push({ name, pass: Boolean(cond), info }); };

function serve() {
  return new Promise(res => {
    const srv = http.createServer(require('./test_http')(FILE));
    srv.listen(0, () => res(srv));
  });
}

(async () => {
  const srv = await serve();
  const base = `http://localhost:${srv.address().port}/index.html`;
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined });
  const pageErrors = [];

  async function device(name) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const p = await ctx.newPage();
    p.on('pageerror', e => pageErrors.push(`${name}: ${e.message}`));
    p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|navigator.vibrate/.test(m.text())) pageErrors.push(`${name} console: ${m.text().slice(0, 200)}`); });
    await p.route(/^(?!http:\/\/localhost)/, r => r.abort()); // ตัดเน็ตภายนอก (CDN/Google) ให้ผลคงที่
    await p.goto(base,{waitUntil:'domcontentloaded'}); await p.waitForTimeout(1500);
    // UI smoke fixtures replace only Firebase operations; auth-specific tests exercise failures separately.
    await p.evaluate(() => {
      const C=window.YukoCloud; C.init=async()=>{C.ready=true;return C;}; C.auth={currentUser:null};
      C.registerEmail=async email=>{ const fb={uid:'smoke-'+email.split('@')[0],email,emailVerified:false,sendEmailVerification:async()=>{}};C.user=fb;C.auth.currentUser=fb;return fb;};
      C.adoptFirebaseUser=async(u,fb)=>{u.cloudUid=fb.uid;C.user=fb;C.auth.currentUser=fb;C.ready=false;return u;};
    });
    return p;
  }
  async function register(p, displayName, username) {
    await p.evaluate(([dn, un]) => {
      openAuthModal(); document.getElementById('authTabRegister').click();
      const s = (id, v) => { document.getElementById(id).value = v; };
      s('regDisplayName', dn); s('regEmail', un + '@example.com'); s('regUsername', un); s('regPassword', 'pass1234'); s('regBirthday', '1995-05-05'); s('regGender', 'ไม่ระบุ'); s('regLocation', 'กรุงเทพฯ');
      const t = document.getElementById('regAcceptTerms'); if (t) t.checked = true;
      document.getElementById('registerForm').requestSubmit();
    }, [displayName, username]);
    await p.waitForTimeout(1500);
  }
  async function pickImage(p, inputId) {
    await p.evaluate(async id => {
      const cv = document.createElement('canvas'); cv.width = 2400; cv.height = 1800;
      const x = cv.getContext('2d'); for (let i = 0; i < 200; i++) { x.fillStyle = `hsl(${i * 7},80%,50%)`; x.fillRect(Math.random() * 2400, Math.random() * 1800, 200, 200); }
      const blob = await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.9));
      const dt = new DataTransfer(); dt.items.add(new File([blob], 'photo.jpg', { type: 'image/jpeg' }));
      const inp = document.getElementById(id); inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true }));
    }, inputId);
    await p.waitForTimeout(500);
    await p.evaluate(() => document.querySelector('#imgCropModal [data-crop="ok"]')?.click()); // v2.90 หน้าจัดตำแหน่งรูป
    await p.waitForTimeout(1500);
  }
  const visibleText = (p, sel) => p.evaluate(s => { const el = document.querySelector(s); return el ? el.innerText.replace(/\u200b/g, '') : ''; }, sel);

  // ---------- เครื่อง B: ผู้ใช้ใหม่ ----------
  const B = await device('B');
  ok('ผู้เยี่ยมชมไม่เห็นความจำส่วนตัวของเจ้าของ', !/แบงค์|Nakano/.test(await B.evaluate(() => { renderMemories(); return document.getElementById('memoryGrid').innerText; })));
  await register(B, 'มิ้นท์', 'mint01');
  const qrB = await B.evaluate(() => { openQrFriendModal('myqr'); const r = { name: document.getElementById('qrMyName').textContent, url: document.getElementById('qrMyLinkInput').value }; stopQrScanner(); document.getElementById('qrFriendModal').classList.add('hidden'); return r; });
  ok('QR ของ B แสดงชื่อ B', qrB.name === 'มิ้นท์', qrB.name);
  ok('QR ของ B มี addfriend=mint01', /addfriend=mint01/.test(qrB.url));
  await B.evaluate(() => { switchTab('home'); renderPeopleYouMayKnow(); renderFeedPosts(); }); await B.waitForTimeout(600);
  const pymkB = await visibleText(B, '#homeSocialFeed');
  ok('"คนที่คุณอาจรู้จัก" ของ B ไม่มีพี่แบงค์ปลอม', !/พี่แบงค์|@nakanochan/.test(pymkB));

  // โพสต์รูปลงฟีด
  await pickImage(B, 'feedMediaInput');
  await B.evaluate(() => { document.getElementById('feedComposerInput').value = 'ทดสอบโพสต์รูป'; document.getElementById('btnPublishFeedPost').click(); });
  await B.waitForTimeout(1200);
  const feedB = await visibleText(B, '#feedPostsList');
  ok('โพสต์รูปแล้วขึ้นในฟีด', /ทดสอบโพสต์รูป/.test(feedB));
  ok('รูปในโพสต์ถูกบีบอัดและเก็บไว้', await B.evaluate(() => { const p = (state.feedPosts || [])[0]; return Boolean(p && p.media && /^data:image/.test(p.media.src) && p.media.src.length < 400000); }));

  // รูปโปรไฟล์ / ปก
  await pickImage(B, 'pfAvatarInput');
  ok('เปลี่ยนรูปโปรไฟล์ได้', await B.evaluate(() => (state.users.find(u => u.id === state.currentUserId).avatar || '').startsWith('data:image')));
  await pickImage(B, 'pfCoverInput');
  // Story
  await pickImage(B, 'storyMediaInput');
  await B.evaluate(() => document.getElementById('btnPublishStory').click()); await B.waitForTimeout(600);
  ok('เผยแพร่ Story รูปได้', await B.evaluate(() => (state.stories || []).some(s => s.media && s.media.type === 'image')));
  // Album
  await pickImage(B, 'albumFilesInput');
  await B.evaluate(() => { document.getElementById('albumTitleInput').value = 'อัลบั้มทดสอบ'; document.getElementById('btnSaveAlbum').click(); }); await B.waitForTimeout(800);
  ok('สร้างอัลบั้มแล้วขึ้นฟีด', /อัลบั้มทดสอบ/.test(await visibleText(B, '#feedPostsList')));
  // ไลฟ์: แชร์ลิงก์ลงฟีด
  await B.evaluate(() => document.getElementById('btnShareLiveToFeed')?.click()); await B.waitForTimeout(600);
  ok('แชร์ลิงก์ไลฟ์ลงฟีดได้ (ในเครื่อง)', /vdo\.ninja\/\?view=/.test(await visibleText(B, '#feedPostsList')));

  // ---------- เครื่อง A: สแกน QR ของ B ----------
  const A = await device('A');
  await register(A, 'อาร์ต', 'art01');
  await A.goto(qrB.url.replace(/^https?:\/\/[^/]+\/[^?]*/, base),{waitUntil:'domcontentloaded'}); await A.waitForTimeout(2500);
  const aState = await A.evaluate(() => { const me = state.users.find(u => u.id === state.currentUserId); const f = state.users.find(u => u.username === 'mint01'); return { me: me && me.username, friend: f && f.displayName, isFriend: Boolean(me && f && me.friends.includes(f.id)) }; });
  ok('A ยังล็อกอินเป็นตัวเองหลังสแกน', aState.me === 'art01', aState.me);
  ok('A เห็นเพื่อนชื่อ มิ้นท์ (ไม่ใช่พี่แบงค์)', aState.friend === 'มิ้นท์', aState.friend);
  ok('A เป็นเพื่อนกับ B แล้ว', aState.isFriend);

  // B เปลี่ยนชื่อ → A สแกนใหม่ต้องได้ชื่อใหม่
  await B.evaluate(() => { applyPermanentDisplayName('มิ้นท์ใหม่'); saveState(); });
  const qrB2 = await B.evaluate(() => buildMyFriendQrUrl());
  await A.goto(qrB2.replace(/^https?:\/\/[^/]+\/[^?]*/, base),{waitUntil:'domcontentloaded'}); await A.waitForTimeout(2500);
  ok('สแกนซ้ำแล้วชื่อเพื่อนอัปเดตเป็นชื่อล่าสุด', await A.evaluate(() => state.users.find(u => u.username === 'mint01').displayName) === 'มิ้นท์ใหม่');

  // Google login ขณะล็อกอินบัญชีอื่นค้าง → ต้องไม่ผูกเข้าบัญชีที่ค้าง
  const g = await A.evaluate(() => { const r = linkOrLoginExternalAccount({ provider: 'google', providerId: 'g123', email: 'friend.other@gmail.com', name: 'เพื่อนใหม่', avatar: '' }); const me = state.users.find(u => u.id === state.currentUserId); const art = state.users.find(u => u.username === 'art01'); return { mode: r.mode, me: me.displayName, artLinked: Boolean(art.linkedProviders && art.linkedProviders.google) }; });
  ok('Google ของคนอื่นไม่ผูกเข้าบัญชีที่ล็อกอินค้าง', g.mode === 'created' && g.me === 'เพื่อนใหม่' && !g.artLinked, JSON.stringify(g));

  // v2.88.0 หน้าเมนูรวม
  await B.evaluate(() => document.getElementById('yukoOrb').click());
  await B.evaluate(() => [...document.querySelectorAll('#rwFanM button')].find(b => b.textContent.includes('ทางลัดทั้งหมด')).click());
  await B.waitForTimeout(400);
  const menu = await B.evaluate(() => ({ visible: !document.getElementById('tab-menu').classList.contains('hidden'), name: document.getElementById('menuProfileName').textContent, cards: document.querySelectorAll('#menuHighlightsGrid .menu-card:not(.hidden)').length, directoryClosed: !document.getElementById('menuDirectory').open, activityGrouped: !!document.querySelector('#menuActivityGrid #rwCdCard') && !!document.querySelector('#menuActivityGrid #rwQsCard') }));
  ok('ผู้ช่วยบนแถบล่างเปิดทางลัดทั้งหมด พร้อมชื่อผู้ใช้', menu.visible && menu.name === 'มิ้นท์ใหม่' && menu.cards === 6 && menu.directoryClosed && menu.activityGrouped, JSON.stringify(menu));
  await B.evaluate(() => { const i = document.getElementById('menuSearch'); i.value = 'ไลฟ์'; i.dispatchEvent(new Event('input')); });
  ok('ค้นหาเมนู "ไลฟ์" เหลือการ์ดไลฟ์', await B.evaluate(() => { const v = [...document.querySelectorAll('#tab-menu .menu-card')].filter(e => !e.classList.contains('hidden') && !e.hasAttribute('data-menu-filtered')).map(e => e.dataset.menuGo); return document.getElementById('menuDirectory').open && v.length === 1 && v[0] === 'live'; }));
  await B.evaluate(() => { const i = document.getElementById('menuSearch'); i.value = ''; i.dispatchEvent(new Event('input')); document.querySelector('[data-menu-go="memory"]').click(); });
  ok('หน้าความจำเดิมเลิกใช้ พาไปยูโกะนำทางแทน', await B.evaluate(() => { const y = !!document.getElementById('rwYk'); if (y) rwYuko.shut(); return y; }));
  await B.evaluate(() => { switchTab('menu'); document.querySelector('[data-menu-go="qr"]').click(); });
  ok('การ์ด "QR เพิ่มเพื่อน" เปิดหน้าต่าง QR', await B.evaluate(() => !document.getElementById('qrFriendModal').classList.contains('hidden')));
  await B.evaluate(() => { if (typeof stopQrScanner === 'function') stopQrScanner(); document.getElementById('qrFriendModal').classList.add('hidden'); });
  // v2.89.0 แจ้งเตือนแบบกลุ่ม + เมนู ••• / คอมเมนต์มีรูป+เวลา / ฟีดใหม่อยู่บน / ข้อความคอมเมนต์ค้างไม่หาย
  const nf = await B.evaluate(async () => {
    myNotifArr().length = 0;
    pushSystemNotification({ type: 'comment', fromName: 'อาร์ต', title: 'อาร์ต แสดงความคิดเห็นในโพสต์ของคุณ', playSound: false });
    myNotifArr().push({ id: 'an_old', type: 'friend', fromName: 'บี', title: 'บี ตอบรับคำขอ', read: true, ts: Date.now() - 3 * 86400000 });
    switchTab('notifications'); renderNotificationsTab();
    const heads = [...document.querySelectorAll('#notifCenterList .nf-group-h')].map(e => e.textContent);
    const id = myNotifArr()[0].id;
    document.querySelector(`[data-nf-more="${id}"]`).click();
    const menuOpen = !document.querySelector(`[data-nf-menu="${id}"]`).classList.contains('hidden');
    document.querySelector(`[data-nf-act="del:${id}"]`).click();
    return { heads, menuOpen, left: myNotifArr().length, time: nfRelTime(Date.now() - 5 * 60000) };
  });
  ok('แจ้งเตือนแบ่งกลุ่มตามหมวด + ••• ลบได้', nf.heads.length === 2 && /คำขอ/.test(nf.heads[0]) && /แท็ก/.test(nf.heads[1]) && nf.menuOpen && nf.left === 1 && nf.time === '5 นาที', JSON.stringify(nf));
  const fd = await B.evaluate(async () => {
    switchTab('home');
    const now = Date.now();
    state.feedPosts.unshift({ id: 'p_old_t', authorId: state.currentUserId, authorName: 'x', text: 'โพสต์เก่ามาก', ts: now - 9 * 86400000, comments: [] });
    state.feedPosts.push({ id: 'p_new_t', authorId: state.currentUserId, authorName: 'y', text: 'โพสต์ใหม่ล่าสุด', ts: now + 1000, comments: [{ author: 'อาร์ต', text: 'เยี่ยม', ts: now - 2 * 3600000 }] });
    activeFeedFilter = 'all'; window.__feedVisible = 50; renderFeedPosts(); for (let i = 0; i < 30 && !document.getElementById('cmt_in_p_new_t'); i++) await new Promise(r => setTimeout(r, 100));
    const first = document.querySelector('#feedPostsList article')?.textContent || '';
    const inp = document.getElementById('cmt_in_p_new_t'); inp.value = 'กำลังพิมพ์อยู่'; inp.focus();
    const before = document.querySelector('#feedPostsList article'); renderFeedPosts(); for (let i = 0; i < 30 && document.querySelector('#feedPostsList article') === before; i++) await new Promise(r => setTimeout(r, 100));
    const kept = document.getElementById('cmt_in_p_new_t').value;
    const art = document.querySelector('#feedPostsList article');
    return { newestTop: first.replace(/\u200b/g, '').includes('โพสต์ใหม่ล่าสุด'), cmtAvatar: Boolean(art.querySelector('.yc-row img.rounded-full')), cmtTime: art.textContent.includes('2 ชม.'), kept };
  });
  ok('ฟีดใหม่ล่าสุดอยู่บนสุด + คอมเมนต์มีรูปและเวลา', fd.newestTop && fd.cmtAvatar && fd.cmtTime, JSON.stringify(fd));
  ok('ฟีดรีเฟรชแล้วข้อความคอมเมนต์ที่พิมพ์ค้างไม่หาย', fd.kept === 'กำลังพิมพ์อยู่', JSON.stringify(fd));
  // v2.90.0 จัดตำแหน่ง/ซูมรูปปกและรูปโปรไฟล์
  const crop = await B.evaluate(async () => {
    const mk = (w, h) => new Promise(r => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = '#e11'; g.fillRect(0, 0, w, h); g.fillStyle = '#11e'; g.fillRect(w / 2, 0, w / 2, h); c.toBlob(b => r(new File([b], 't.png', { type: 'image/png' })), 'image/png'); });
    const res = {};
    for (const [id, w, h] of [['pfCoverInput', 1200, 900], ['pfAvatarInput', 600, 1000]]) {
      const inp = document.getElementById(id); const dt = new DataTransfer(); dt.items.add(await mk(w, h)); inp.files = dt.files;
      inp.dispatchEvent(new Event('change', { bubbles: true }));
      async function waitUntil(predicate) {
        const deadline = performance.now() + 5000;
        while (!predicate() && performance.now() < deadline) await new Promise(requestAnimationFrame);
        return predicate();
      }
      await waitUntil(() => document.querySelector('#imgCropModal [data-crop="ok"]:enabled'));
      const modal = document.getElementById('imgCropModal');
      res[id + '_modal'] = Boolean(modal);
      if (!modal) continue;
      document.getElementById('cropZoom').value = '2'; document.getElementById('cropZoom').dispatchEvent(new Event('input'));
      modal.querySelector('[data-crop="ok"]').click();
      await waitUntil(() => !modal.isConnected);
    }
    const dim = (src) => new Promise(r => { const i = new Image(); i.onload = () => r(i.naturalWidth / i.naturalHeight); i.onerror = () => r(0); i.src = src || ''; });
    res.coverRatio = Math.round((await dim(state.settings.userCover)) * 10) / 10;
    res.avatarRatio = Math.round((await dim(state.settings.userAvatar)) * 10) / 10;
    res.closed = !document.getElementById('imgCropModal');
    return res;
  });
  ok('เลือกรูปปก/โปรไฟล์ → เปิดหน้าจัดตำแหน่ง แล้วได้รูปตามกรอบ', crop.pfCoverInput_modal && crop.pfAvatarInput_modal && crop.coverRatio === 2.5 && crop.avatarRatio === 1 && crop.closed, JSON.stringify(crop));
  // v2.90.3 กดเพิ่มเพื่อนแล้วเครื่องผู้ส่งต้องไม่มีเสียง/ป๊อปอัปแจ้งเตือนของผู้รับ
  const snd = await B.evaluate(() => {
    let rings = 0; const orig = window.playFriendReqChime; window.playFriendReqChime = () => { rings++; };
    const cu = state.users.find(u => u.id === state.currentUserId);
    const t = { id: 'u_ring_t', username: 'ringt', displayName: 'ทดสอบเสียง', friends: [], friendRequestsSent: [], friendRequestsReceived: [] };
    state.users.push(t);
    performFriendAction('add', t.id);
    const mine = pushSystemNotification({ type: 'system', title: 'ของฉัน', playSound: true });
    window.playFriendReqChime = orig;
    return { rings, sent: cu.friendRequestsSent.includes(t.id) };
  });
  ok('เพิ่มเพื่อนแล้วเสียงไม่ดังที่เครื่องผู้ส่ง (ดังเฉพาะแจ้งเตือนของตัวเอง)', snd.rings === 1 && snd.sent, JSON.stringify(snd));
  const christmasPaused = await B.evaluate(() => {
    for (const key of ['xmas', 'snow', 'man']) window.rwFx.set(key, true);
    const active = document.documentElement.classList.contains('rw-xmas') || document.querySelector('#rwMan, #rwXmasCss');
    const visibleOptions = window.rwFxRows.some(([key]) => ['xmas', 'snow', 'man'].includes(key));
    return !active && !visibleOptions && !window.rwXmas;
  });
  ok('พักธีมคริสต์มาสแม้การตั้งค่าเดิมเปิดไว้', christmasPaused);
  // v2.278 ปุ่มภารกิจลอย: ไม่ error, ปิดจากแผงลูกเล่นแล้วหาย
  const qo = await B.evaluate(() => { const r = { api: !!(window.rwQuestOrb && window.rwQuest) }; try { window.rwFx.set('qorb', true); window.rwQuestOrb.sync(); r.s1 = window.rwQuestOrb.state(); window.rwFx.set('qorb', false); window.rwQuestOrb.sync(); r.s2 = window.rwQuestOrb.state(); window.rwFx.set('qorb', true); } catch (e) { r.err = String(e); } return r; });
  ok('ปุ่มภารกิจลอย: ทำงานไม่พัง และปิดแล้วหายจากหน้าจอ', qo.api && !qo.err && qo.s2 && qo.s2.on === false && (qo.s1.on === true || qo.s1.on === false), JSON.stringify(qo));
  // v2.279 Rank: คำนวณสิทธิ์ RW + ยศ + เปิดแผงไม่พัง
  const ly = await B.evaluate(() => { const r = { api: !!window.rwLoyalty }; try { const L = window.rwLoyalty; r.ent = L._ent({ lp: 600, refRw: 100, welcome: true }); r.rk = [L._idx(0), L._idx(500), L._idx(6000), L._idx(99999)]; } catch (e) { r.err = String(e); } return r; });
  ok('Rank: สูตรสิทธิ์ RW (lp/10 + โบนัสยศ + ชวน + ต้อนรับ) และยศถูกต้อง', ly.api && !ly.err && ly.ent === 60 + 100 + 100 + 50 && ly.rk.join() === '0,1,3,4', JSON.stringify(ly));
  await B.waitForTimeout(2500);
  ok('น้องเลี้ยงมีตัวให้เห็น (SVG มีรูปร่าง ไม่ใช่แค่ defs)', await B.evaluate(() => { const sv = document.querySelector('#rwPet svg'); return !!sv && sv.querySelectorAll('path').length >= 3; }));
  ok('ไม่มี JavaScript error ระหว่างทดสอบ', pageErrors.length === 0, pageErrors.slice(0, 5).join(' | '));

  await browser.close(); srv.close();
  let fail = 0;
  for (const r of results) { console.log(`${r.pass ? 'PASS' : 'FAIL'}  ${r.name}${r.info && !r.pass ? '  → ' + r.info : ''}`); if (!r.pass) fail++; }
  console.log(`\n${results.length - fail}/${results.length} passed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
