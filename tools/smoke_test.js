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
    const srv = http.createServer((req, rsp) => { rsp.setHeader('Content-Type', 'text/html; charset=utf-8'); rsp.end(fs.readFileSync(FILE)); });
    srv.listen(0, () => res(srv));
  });
}

(async () => {
  const srv = await serve();
  const base = `http://localhost:${srv.address().port}/index.html`;
  const browser = await chromium.launch();
  const pageErrors = [];

  async function device(name) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const p = await ctx.newPage();
    p.on('pageerror', e => pageErrors.push(`${name}: ${e.message}`));
    p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|navigator.vibrate/.test(m.text())) pageErrors.push(`${name} console: ${m.text().slice(0, 200)}`); });
    await p.route(/^(?!http:\/\/localhost)/, r => r.abort()); // ตัดเน็ตภายนอก (CDN/Google) ให้ผลคงที่
    await p.goto(base); await p.waitForTimeout(1500);
    return p;
  }
  async function register(p, displayName, username) {
    await p.evaluate(([dn, un]) => {
      openAuthModal(); document.getElementById('authTabRegister').click();
      const s = (id, v) => { document.getElementById(id).value = v; };
      s('regDisplayName', dn); s('regEmail', un + '@example.com'); s('regUsername', un); s('regPassword', 'pass1234');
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
    await p.waitForTimeout(1500);
  }
  const visibleText = (p, sel) => p.evaluate(s => { const el = document.querySelector(s); return el ? el.innerText : ''; }, sel);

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
  await A.goto(qrB.url.replace(/^https?:\/\/[^/]+\/[^?]*/, base)); await A.waitForTimeout(2500);
  const aState = await A.evaluate(() => { const me = state.users.find(u => u.id === state.currentUserId); const f = state.users.find(u => u.username === 'mint01'); return { me: me && me.username, friend: f && f.displayName, isFriend: Boolean(me && f && me.friends.includes(f.id)) }; });
  ok('A ยังล็อกอินเป็นตัวเองหลังสแกน', aState.me === 'art01', aState.me);
  ok('A เห็นเพื่อนชื่อ มิ้นท์ (ไม่ใช่พี่แบงค์)', aState.friend === 'มิ้นท์', aState.friend);
  ok('A เป็นเพื่อนกับ B แล้ว', aState.isFriend);

  // B เปลี่ยนชื่อ → A สแกนใหม่ต้องได้ชื่อใหม่
  await B.evaluate(() => { applyPermanentDisplayName('มิ้นท์ใหม่'); saveState(); });
  const qrB2 = await B.evaluate(() => buildMyFriendQrUrl());
  await A.goto(qrB2.replace(/^https?:\/\/[^/]+\/[^?]*/, base)); await A.waitForTimeout(2500);
  ok('สแกนซ้ำแล้วชื่อเพื่อนอัปเดตเป็นชื่อล่าสุด', await A.evaluate(() => state.users.find(u => u.username === 'mint01').displayName) === 'มิ้นท์ใหม่');

  // Google login ขณะล็อกอินบัญชีอื่นค้าง → ต้องไม่ผูกเข้าบัญชีที่ค้าง
  const g = await A.evaluate(() => { const r = linkOrLoginExternalAccount({ provider: 'google', providerId: 'g123', email: 'friend.other@gmail.com', name: 'เพื่อนใหม่', avatar: '' }); const me = state.users.find(u => u.id === state.currentUserId); const art = state.users.find(u => u.username === 'art01'); return { mode: r.mode, me: me.displayName, artLinked: Boolean(art.linkedProviders && art.linkedProviders.google) }; });
  ok('Google ของคนอื่นไม่ผูกเข้าบัญชีที่ล็อกอินค้าง', g.mode === 'created' && g.me === 'เพื่อนใหม่' && !g.artLinked, JSON.stringify(g));

  // v2.88.0 หน้าเมนูรวม
  await B.evaluate(() => document.querySelector('nav [data-tab="menu"]').click());
  const menu = await B.evaluate(() => ({ visible: !document.getElementById('tab-menu').classList.contains('hidden'), name: document.getElementById('menuProfileName').textContent, cards: document.querySelectorAll('#menuCardGrid .menu-card:not(.hidden)').length }));
  ok('แถบล่างกด ☰ แล้วเปิดหน้าเมนู พร้อมชื่อผู้ใช้', menu.visible && menu.name === 'มิ้นท์ใหม่' && menu.cards >= 11, JSON.stringify(menu));
  await B.evaluate(() => { const i = document.getElementById('menuSearch'); i.value = 'ไลฟ์'; i.dispatchEvent(new Event('input')); });
  ok('ค้นหาเมนู "ไลฟ์" เหลือการ์ดไลฟ์', await B.evaluate(() => { const v = [...document.querySelectorAll('#menuCardGrid .menu-card')].filter(e => !e.classList.contains('hidden')).map(e => e.dataset.menuGo); return v.length === 1 && v[0] === 'live'; }));
  await B.evaluate(() => { const i = document.getElementById('menuSearch'); i.value = ''; i.dispatchEvent(new Event('input')); document.querySelector('[data-menu-go="memory"]').click(); });
  ok('การ์ด "ความจำ" พาไปหน้าความจำ', await B.evaluate(() => !document.getElementById('tab-memory').classList.contains('hidden')));
  await B.evaluate(() => { switchTab('menu'); document.querySelector('[data-menu-go="qr"]').click(); });
  ok('การ์ด "QR เพิ่มเพื่อน" เปิดหน้าต่าง QR', await B.evaluate(() => !document.getElementById('qrFriendModal').classList.contains('hidden')));
  await B.evaluate(() => { if (typeof stopQrScanner === 'function') stopQrScanner(); document.getElementById('qrFriendModal').classList.add('hidden'); });
  ok('ไม่มี JavaScript error ระหว่างทดสอบ', pageErrors.length === 0, pageErrors.slice(0, 5).join(' | '));

  await browser.close(); srv.close();
  let fail = 0;
  for (const r of results) { console.log(`${r.pass ? 'PASS' : 'FAIL'}  ${r.name}${r.info && !r.pass ? '  → ' + r.info : ''}`); if (!r.pass) fail++; }
  console.log(`\n${results.length - fail}/${results.length} passed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
