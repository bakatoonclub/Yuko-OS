/* v2.487 หน้าเข้าสู่ระบบใหม่ • ไม่ล็อกอินดูเนื้อหาไม่ได้ • ลืม/ตั้ง/เปลี่ยนรหัสผ่านผ่าน Firebase Auth — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwLogin) return; window.__rwLogin = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  async function auth() { var C = window.YukoCloud; if (!C) throw new Error('nocloud'); if (C.init) await C.init(); if (!C.auth) throw new Error('nocloud'); return C.auth; }
  var strong = function (p) { return p.length >= 8 && /[A-Za-zก-๙]/.test(p) && /\d/.test(p); };
  var why = function (e) {
    var c = (e && e.code) || '';
    if (/wrong-password|invalid-credential|invalid-login/.test(c)) return 'รหัสผ่านเดิมไม่ถูกต้อง';
    if (/too-many-requests/.test(c)) return 'ลองหลายครั้งเกินไป รอสักครู่แล้วลองใหม่';
    if (/weak-password/.test(c)) return 'รหัสผ่านใหม่เดาง่ายเกินไป';
    if (/network/.test(c)) return 'เครือข่ายขัดข้อง';
    if (/requires-recent-login/.test(c)) return 'ออกจากระบบแล้วเข้าใหม่ก่อน แล้วค่อยเปลี่ยนรหัส';
    return 'ทำรายการไม่สำเร็จ ลองใหม่อีกครั้ง';
  };
  function sheet(title, inner) {
    var old = $('rwPwDlg'); if (old) old.remove();
    var el = document.createElement('div'); el.id = 'rwPwDlg';
    el.innerHTML = '<form class="sh" novalidate><div class="hd"><b>' + title + '</b><button type="button" data-x aria-label="ปิด">✕</button></div>' + inner + '<p data-m role="status"></p></form>';
    el.addEventListener('click', function (e) { if (e.target === el || e.target.closest('[data-x]')) el.remove(); var eye = e.target.closest('[data-eye]'); if (eye) { var i = eye.previousElementSibling; i.type = i.type === 'password' ? 'text' : 'password'; } });
    document.body.appendChild(el); return el;
  }
  var say = function (el, t, ok) { var m = el.querySelector('[data-m]'); m.textContent = t; m.className = ok ? 'ok' : ''; };
  var pw = function (name, label, ac) { return '<label>' + label + '<span class="pw"><input type="password" name="' + name + '" autocomplete="' + ac + '" maxlength="128"><button type="button" data-eye aria-label="แสดงหรือซ่อนรหัส">👁</button></span></label>'; };
  var lastReset = 0;
  async function sendReset(el, email) {
    if (Date.now() - lastReset < 60000) return say(el, 'เพิ่งส่งไป รอ 1 นาทีก่อนส่งอีกครั้ง');
    var a = await auth(); a.languageCode = 'th';
    try { await a.sendPasswordResetEmail(email); } catch (e) { if (!/user-not-found/.test(e && e.code)) throw e; }
    lastReset = Date.now();
    /* ข้อความเดียวกันเสมอ ไม่บอกว่าอีเมลไหนมีบัญชี */
    say(el, 'ถ้าอีเมลนี้มีบัญชี เราส่งลิงก์ตั้งรหัสใหม่ไปแล้ว เปิดอีเมล (ดูโฟลเดอร์สแปมด้วย) แล้วกดลิงก์', true);
  }
  function forgot(preset) {
    var el = sheet('🔑 ลืมรหัสผ่าน', '<small>ใส่อีเมลที่ใช้สมัคร เราจะส่งลิงก์ยืนยันไปที่อีเมลนั้น</small><label>อีเมล<input type="email" name="em" autocomplete="username" inputmode="email" value="' + E(preset || '') + '"></label><button type="submit">ส่งลิงก์ตั้งรหัสใหม่</button>');
    el.querySelector('form').addEventListener('submit', async function (e) {
      e.preventDefault(); var em = el.querySelector('[name=em]').value.trim().toLowerCase(); if (!EMAIL.test(em)) return say(el, 'ใส่อีเมลให้ถูกต้องค่ะ');
      var b = e.submitter || el.querySelector('[type=submit]'); b.disabled = true; try { await sendReset(el, em); } catch (er) { say(el, why(er)); } b.disabled = false;
    });
  }
  async function change() {
    var a; try { a = await auth(); } catch (e) { return showToast('ยังเชื่อมต่อระบบบัญชีไม่ได้', 'warn'); }
    var u = a.currentUser; if (!u) return showToast('เข้าสู่ระบบก่อนค่ะ', 'warn');
    var has = (u.providerData || []).some(function (p) { return p.providerId === 'password'; });
    if (!has) {
      if (!u.email) return showToast('บัญชีนี้ไม่มีอีเมล ตั้งรหัสผ่านไม่ได้', 'warn');
      var g = sheet('🔐 ตั้งรหัสผ่าน', '<small>บัญชีนี้เข้าด้วย Google หรือวิธีอื่น เราจะส่งลิงก์ไปที่ <b>' + E(u.email) + '</b> เพื่อตั้งรหัสผ่านของตัวเอง</small><button type="submit">ส่งลิงก์ตั้งรหัสผ่าน</button>');
      g.querySelector('form').addEventListener('submit', async function (e) { e.preventDefault(); try { await sendReset(g, u.email); } catch (er) { say(g, why(er)); } });
      return;
    }
    var el = sheet('🔐 เปลี่ยนรหัสผ่าน', '<input type="email" name="user" autocomplete="username" value="' + E(u.email || '') + '" hidden>' + pw('old', 'รหัสผ่านเดิม', 'current-password') + pw('nw', 'รหัสผ่านใหม่ (8 ตัวขึ้นไป มีตัวอักษรและตัวเลข)', 'new-password') + pw('nw2', 'พิมพ์รหัสใหม่อีกครั้ง', 'new-password') + '<button type="submit">บันทึกรหัสใหม่</button><button type="button" class="link" data-f>ลืมรหัสเดิม?</button>');
    el.querySelector('[data-f]').addEventListener('click', function () { forgot(u.email); });
    el.querySelector('form').addEventListener('submit', async function (e) {
      e.preventDefault(); var v = function (n) { return el.querySelector('[name=' + n + ']').value; };
      if (!v('old')) return say(el, 'ใส่รหัสผ่านเดิมค่ะ'); if (!strong(v('nw'))) return say(el, 'รหัสใหม่ต้องยาว 8 ตัวขึ้นไป มีทั้งตัวอักษรและตัวเลข'); if (v('nw') !== v('nw2')) return say(el, 'รหัสใหม่สองช่องไม่ตรงกัน'); if (v('nw') === v('old')) return say(el, 'รหัสใหม่ต้องไม่ซ้ำรหัสเดิม');
      var b = el.querySelector('[type=submit]'); b.disabled = true;
      try { await u.reauthenticateWithCredential(window.firebase.auth.EmailAuthProvider.credential(u.email, v('old'))); await u.updatePassword(v('nw')); el.remove(); showToast('เปลี่ยนรหัสผ่านแล้ว', 'success'); }
      catch (er) { say(el, why(er)); b.disabled = false; }
    });
  }
  window.rwPassword = { forgot: forgot, change: change };

  /* ให้เครื่องจำรหัส/เติมให้ได้ (iCloud Keychain, Google) */
  [['loginUsername', 'username'], ['loginPassword', 'current-password'], ['regEmail', 'email'], ['regPassword', 'new-password'], ['regPasswordConfirm', 'new-password']].forEach(function (x) { var i = $(x[0]); if (i) { i.setAttribute('autocomplete', x[1]); if (!i.name) i.name = x[1]; } });
  function addLinks() {
    var box = $('ldAccSettings');
    if (box && !$('ldPw')) { var c = document.createElement('button'); c.type = 'button'; c.id = 'ldPw'; c.className = 'w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-200'; c.textContent = '🔐 ตั้ง/เปลี่ยนรหัสผ่าน'; c.addEventListener('click', function () { var x = $('btnCloseLeftDrawer'); if (x) x.click(); change(); }); box.insertBefore(c, box.firstChild); }
  }
  /* หน้าต้อนรับโฉมใหม่ (ปุ่มเดิมทำงานเหมือนเดิม) */
  function gate() {
    var g = $('welcomeGate'); if (!g || g.__rw) return; g.__rw = 1;
    var card = g.firstElementChild; if (!card) return; card.classList.add('wgc'); card.removeAttribute('style');
    var aur = document.createElement('div'); aur.className = 'wga'; aur.setAttribute('aria-hidden', 'true'); aur.innerHTML = '<i></i><i></i><i></i>'; g.insertBefore(aur, card);
    var reg = $('wgRegister'), login = $('wgLogin'), gg = $('wgGoogle');
    if (gg) { gg.innerHTML = '<svg viewBox="0 0 48 48" width="19" height="19"><path fill="#4285F4" d="M45 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.8-2.1 5.1-4.4 6.700v5.500h7.100c4.200-3.800 6.500-9.500 6.500-16.200z"/><path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.500-5.300l-7.100-5.500c-2 1.300-4.500 2.100-7.400 2.100-5.7 0-10.500-3.8-12.300-9H4.400v5.700C8 41.100 15.400 46 24 46z"/><path fill="#FBBC05" d="M11.700 28.300c-.4-1.300-.7-2.8-.7-4.3s.3-2.9.7-4.300V14H4.400C2.900 17 2 20.4 2 24s.9 7 2.4 10z"/><path fill="#EA4335" d="M24 10.700c3.200 0 6.100 1.100 8.400 3.300l6.300-6.300C34.900 4.100 29.9 2 24 2 15.400 2 8 6.900 4.400 14l7.300 5.700c1.8-5.3 6.600-9 12.300-9z"/></svg> ดำเนินการต่อด้วย Google'; reg.parentNode.insertBefore(gg, reg); }
    var lost = document.createElement('button'); lost.type = 'button'; lost.className = 'wgf'; lost.textContent = 'ลืมรหัสผ่าน?'; lost.addEventListener('click', function () { forgot(''); }); if (login) login.insertAdjacentElement('afterend', lost);
  }
  /* ปุ่ม Facebook / เบอร์โทร บนหน้าต้อนรับ: โผล่เองเมื่อเปิดใช้ใน auth-providers.json */
  function extra() {
    var g = $('wgGoogle'); if (!g) return;
    [['btnAuthFacebook', 'wgFb', '📘 ดำเนินการต่อด้วย Facebook', '#1877F2'], ['btnAuthPhone', 'wgPhone', '📱 เข้าด้วยเบอร์โทร (รหัส OTP)', 'rgba(255,255,255,.1)']].forEach(function (x) {
      var src = $(x[0]), on = !!(src && !src.hidden), b = $(x[1]);
      if (on && !b) { b = document.createElement('button'); b.type = 'button'; b.id = x[1]; b.textContent = x[2]; b.style.cssText = 'width:100%;margin-top:10px;padding:13px;border-radius:16px;color:#fff;font-weight:800;font-size:14px;background:' + x[3]; b.addEventListener('click', function () { if (typeof openAuthModal === 'function') openAuthModal(); $(x[0]).click(); }); g.insertAdjacentElement('afterend', b); }
      else if (!on && b) b.remove();
    });
  }
  setInterval(function () { gate(); addLinks(); extra(); }, 1000); gate(); addLinks();
  var css = document.createElement('style'); css.id = 'rwLoginCss';
  css.textContent =
    /* ยังไม่ล็อกอิน: ซ่อนเนื้อหาแอปทั้งหมดไว้หลังหน้าต้อนรับ (ข้อมูลบน Cloud ล็อกด้วยกฎอยู่แล้ว) */
    'body:has(#welcomeGate:not(.hidden)) :is(main,aside,nav,header,#rwPet,#rwPetBub,#rwQOrb,#rwWcOrb,#rwEvBub,#rwFcBtn,#fbLeftDrawer){visibility:hidden!important}' +
    '#welcomeGate{background:#0a0820!important;overflow:hidden auto}#welcomeGate .wga{position:fixed;inset:0;pointer-events:none;overflow:hidden}#welcomeGate .wga i{position:absolute;width:70vmax;height:70vmax;border-radius:50%;filter:blur(60px);opacity:.5;animation:rwWg 13s ease-in-out infinite alternate}#welcomeGate .wga i:nth-child(1){background:#6d28d9;top:-30vmax;left:-20vmax}#welcomeGate .wga i:nth-child(2){background:#db2777;bottom:-35vmax;right:-25vmax;animation-delay:-4s}#welcomeGate .wga i:nth-child(3){background:#0891b2;top:30%;left:40%;width:36vmax;height:36vmax;animation-delay:-8s}@keyframes rwWg{to{transform:translate(8vmax,6vmax) scale(1.15)}}' +
    '#welcomeGate .wgc{position:relative;width:100%;max-width:380px;margin:auto;text-align:center;color:#fff;padding:26px 20px 18px;border-radius:30px;background:rgba(17,13,40,.66);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 30px 80px rgba(0,0,0,.55);animation:rwWgIn .7s cubic-bezier(.2,1.2,.4,1)}@keyframes rwWgIn{from{transform:translateY(30px) scale(.95);opacity:0}}' +
    '#welcomeGate .wg-logo{animation:rwWgFloat 3.4s ease-in-out infinite}@keyframes rwWgFloat{50%{transform:translateY(-8px)}}#welcomeGate .wgc button{transition:scale .15s,filter .2s}#welcomeGate .wgc button:active{scale:.97}#welcomeGate #wgGoogle{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:22px!important;font-size:15px!important}#welcomeGate #wgRegister{margin-top:12px!important;background:linear-gradient(135deg,#8b5cf6,#ec4899)!important;color:#fff!important}#welcomeGate #wgLogin{background:rgba(255,255,255,.1)!important;border:1px solid rgba(255,255,255,.2)}#welcomeGate .wgf{margin-top:12px;font-size:12.5px;color:#c4b5fd;text-decoration:underline}' +
    '.rw-google-only #welcomeGate :is(#wgLogin,#wgRegister,.wgf){display:none}' +
    /* Passkey เดิมทำงานแค่ในเครื่อง ไม่ใช่การยืนยันกับเซิร์ฟเวอร์ → ซ่อนจากหน้าเข้าระบบ */
    '#authModal :is(#btnAuthPasskeyLogin,#btnAuthPasskeyQR){display:none!important}#authModal>div{border-radius:30px 30px 0 0!important;background:linear-gradient(170deg,#1e1442,#0d0b1c 60%)!important;border:1px solid rgba(167,139,250,.35)!important}#authModal #loginForm [type=submit]{background:linear-gradient(135deg,#8b5cf6,#ec4899)!important;color:#fff!important;border-radius:99px!important}@media(min-width:640px){#authModal>div{border-radius:30px!important}}' +
    '#rwPwDlg{position:fixed;inset:0;z-index:9960;background:rgba(2,6,23,.84);display:flex;align-items:center;justify-content:center;padding:16px;color:#fff}#rwPwDlg .sh{width:100%;max-width:370px;max-height:90dvh;overflow-y:auto;padding:16px;border-radius:24px;background:#17122b;border:1px solid rgba(167,139,250,.4)}#rwPwDlg .hd{display:flex;justify-content:space-between;align-items:center}#rwPwDlg small{display:block;font-size:12px;color:#a5b4fc;margin-top:6px;line-height:1.5}#rwPwDlg label{display:block;font-size:12px;font-weight:800;color:#c4b5fd;margin-top:10px}#rwPwDlg input:not([hidden]){width:100%;margin-top:4px;padding:11px 13px;border-radius:13px;background:#0f0c1d;border:1px solid rgba(255,255,255,.15);color:#fff}#rwPwDlg .pw{display:flex;gap:6px;align-items:center}#rwPwDlg .pw button{flex:none;width:40px;height:40px;margin-top:4px;border-radius:12px;background:rgba(255,255,255,.08)}#rwPwDlg [type=submit]{width:100%;margin-top:14px;min-height:44px;border-radius:99px;font-weight:900;background:linear-gradient(135deg,#8b5cf6,#ec4899)}#rwPwDlg [type=submit]:disabled{opacity:.5}#rwPwDlg .link{width:100%;margin-top:8px;font-size:12px;color:#7dd3fc}#rwPwDlg [data-m]{font-size:12.5px;color:#fda4af;margin-top:8px;line-height:1.5}#rwPwDlg [data-m].ok{color:#86efac}';
  document.head.appendChild(css);
})();
