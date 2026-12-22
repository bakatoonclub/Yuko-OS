/* v2.477 เพลงหน้าโปรไฟล์ (เฟดเข้า/ออก ปิดได้) + ตั้งค่าเสียงและเอฟเฟกต์ของเครื่องนี้ — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwPsong) return; window.__rwPsong = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var OK = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/[A-Za-z0-9_,:.\/-]+$/;
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var me = function () { return (state.users || []).find(function (u) { return u.id === state.currentUserId; }) || null; };
  var DEF = { auto: true, fade: true, vol: 70, lite: false, autolite: true };
  function prefs() { try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem('rw_av') || '{}')); } catch (e) { return Object.assign({}, DEF); } }
  function setPref(k, v) { var p = prefs(); p[k] = v; try { localStorage.setItem('rw_av', JSON.stringify(p)); } catch (e) {} applyLite(); }
  function weak() { return !!((window.rwDev && window.rwDev.tier === 'low') || (navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2)); }
  var forced = false;
  function applyLite() {
    var p = prefs(), on = p.lite || (p.autolite && weak()), h = document.documentElement;
    if (on) { h.classList.add('rw-lite', 'rw-lite-user'); forced = true; }
    else if (forced) { h.classList.remove('rw-lite', 'rw-lite-user'); forced = false; }
  }
  setInterval(applyLite, 3000); applyLite();

  var au = null, AC = null, gn = null, cur = '', offT = 0, muted = false;
  function node() {
    if (au) return au;
    au = new Audio(); au.crossOrigin = 'anonymous'; au.loop = true;
    try { var A = window.AudioContext || window.webkitAudioContext; if (A) { AC = new A(); gn = AC.createGain(); AC.createMediaElementSource(au).connect(gn); gn.connect(AC.destination); } } catch (e) { gn = null; }
    return au;
  }
  function ramp(to, sec) {
    if (!au) return;
    if (gn) { var g = gn.gain, t = AC.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(to, t + (prefs().fade ? sec : 0.02)); }
    else au.volume = to;
  }
  function start(url) {
    var a = node(); clearTimeout(offT); if (AC && AC.state === 'suspended') AC.resume();
    if (cur !== url) { cur = url; a.src = url; if (gn) gn.gain.value = 0; }
    var go = a.play(); if (go && go.catch) go.catch(function () { paintPill(); });
    ramp(prefs().vol / 100, 1.6); paintPill();
  }
  function stop() { if (!au || au.paused) return; ramp(0, 0.9); clearTimeout(offT); offT = setTimeout(function () { au.pause(); paintPill(); }, prefs().fade ? 950 : 40); }
  var song = null, forUid = '';
  function pill() {
    var p = $('rwPsPill'); if (p) return p;
    p = document.createElement('button'); p.type = 'button'; p.id = 'rwPsPill';
    p.addEventListener('click', function (e) { e.stopPropagation(); if (!song) return; if (au && !au.paused) { muted = true; stop(); setTimeout(paintPill, 1000); } else { muted = false; start(song.url); } });
    document.body.appendChild(p); return p;
  }
  function paintPill() {
    var p = $('rwPsPill'); if (!p || !song) return; var on = au && !au.paused && cur === song.url && !muted;
    p.className = on ? 'on' : ''; p.innerHTML = '<i></i><span>' + E(song.title || 'เพลงของโปรไฟล์') + '</span><b>' + (on ? '🔊 ปิด' : '🔇 ฟัง') + '</b>';
  }
  function hide() { var p = $('rwPsPill'); if (p) p.remove(); song = null; forUid = ''; muted = false; stop(); }
  var cache = {};
  async function songOf(uid) {
    var c = cache[uid]; if (c && Date.now() - c.at < 60000) return c.s;
    var s = null; try { var d = await CU().db.collection('users').doc(uid).get(); var v = d.exists && d.data().psong; if (v && OK.test(v.url || '')) s = v; } catch (e) { return null; }
    cache[uid] = { at: Date.now(), s: s }; return s;
  }
  /* เปิดโปรไฟล์คนอื่น/ของเรา → แสดงปุ่มเพลง • ออก → เฟดเสียงลง */
  var busy = false;
  async function tick() {
    if (busy || !CU()) return;
    var m = $('memberProfileModal'), tab = $('tab-profile'), u = null, visit = false;
    if (m && !m.classList.contains('hidden')) { u = (state.users || []).find(function (x) { return x.id === activeMemberProfileId; }); visit = true; }
    else if (tab && !tab.classList.contains('hidden') && tab.offsetParent) u = me();
    if (!u || !u.cloudUid) { if (forUid) hide(); return; }
    var key = (visit ? 'v:' : 'me:') + u.cloudUid; if (forUid === key) return;
    hide(); forUid = key; busy = true; var s = await songOf(u.cloudUid); busy = false;
    if (forUid !== key || !s) return;
    song = s; pill(); paintPill(); if (visit && prefs().auto && !window.__rwMute) start(s.url);
  }
  setInterval(tick, 700);
  document.addEventListener('visibilitychange', function () { if (document.hidden && au) au.pause(); });

  /* ปุ่มตั้งเพลงบนโปรไฟล์ตัวเอง */
  async function choose() {
    var C = CU(), u = me(); if (!C || !u || u.cloudUid !== C.user.uid) return showToast('เข้าสู่ระบบ Cloud ก่อนค่ะ', 'warn');
    var old = await songOf(C.user.uid), v = await window.rwPickMusic(old); if (v === undefined) return;
    var FV = window.firebase && window.firebase.firestore && window.firebase.firestore.FieldValue;
    try {
      await C.db.collection('users').doc(C.user.uid).update({ psong: v ? { url: v.url, title: String(v.title || '').slice(0, 80) } : FV.delete() });
      delete cache[C.user.uid]; forUid = ''; showToast(v ? 'ตั้งเพลงหน้าโปรไฟล์แล้ว' : 'เอาเพลงออกจากโปรไฟล์แล้ว', 'success');
    } catch (e) { showToast('บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง', 'warn'); }
  }
  function addBtn() {
    var h = $('pfTimelineHandle'); if (!h || $('btnPsong')) return;
    var b = document.createElement('button'); b.type = 'button'; b.id = 'btnPsong'; b.textContent = '🎵 เพลงหน้าโปรไฟล์'; b.addEventListener('click', choose); h.insertAdjacentElement('afterend', b);
  }
  addBtn();

  /* ตั้งค่าเสียงและเอฟเฟกต์ (เฉพาะเครื่องนี้) */
  function settings() {
    var old = $('rwAvSet'); if (old) old.remove();
    var p = prefs(), el = document.createElement('div'); el.id = 'rwAvSet';
    var row = function (k, t, d) { return '<label><span><b>' + t + '</b><small>' + d + '</small></span><input type="checkbox" data-k="' + k + '"' + (p[k] ? ' checked' : '') + '></label>'; };
    el.innerHTML = '<div class="sh"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:16px">🎚️ เสียงและเอฟเฟกต์</b><button type="button" data-x>✕</button></div>' +
      row('auto', 'เล่นเพลงเมื่อเข้าโปรไฟล์', 'เพลงของเจ้าของโปรไฟล์ดังเอง') + row('fade', 'เฟดเสียงนุ่มๆ', 'ค่อยๆ ดังขึ้นและเบาลง') +
      '<label><span><b>ความดังเพลงโปรไฟล์</b></span><input type="range" min="0" max="100" value="' + p.vol + '" data-k="vol"></label>' +
      row('lite', 'ลดเอฟเฟกต์', 'ปิดแสงวิบวับและแอนิเมชันหนักๆ เครื่องลื่นขึ้น ประหยัดแบต') + row('autolite', 'ลดเองเมื่อเครื่องไม่ไหว', weak() ? 'เครื่องนี้: ระบบกำลังลดเอฟเฟกต์ให้' : 'เครื่องนี้สเปกพอ ยังไม่ต้องลด') +
      (window.rwSounds ? '<button type="button" class="more" data-snd>🔔 เสียงเรียกเข้าและแจ้งเตือน ›</button>' : '') + '</div>';
    el.addEventListener('input', function (e) { var k = e.target.dataset.k; if (!k) return; setPref(k, e.target.type === 'checkbox' ? e.target.checked : Number(e.target.value)); if (k === 'vol' && au && !au.paused) ramp(prefs().vol / 100, 0.1); });
    el.addEventListener('click', function (e) { if (e.target === el || e.target.closest('[data-x]')) return el.remove(); if (e.target.closest('[data-snd]')) { el.remove(); window.rwSounds.open(); } });
    document.body.appendChild(el);
  }
  window.rwAvSettings = settings;
  function drawerRow() {
    var box = $('ldAccApp'); if (!box || $('ldAvSet')) return;
    var b = document.createElement('button'); b.type = 'button'; b.id = 'ldAvSet'; b.className = 'w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-200'; b.textContent = '🎚️ เสียงและเอฟเฟกต์ (เครื่องนี้)';
    b.addEventListener('click', function () { var x = $('btnCloseLeftDrawer'); if (x) x.click(); settings(); }); box.insertBefore(b, box.firstChild);
  }
  drawerRow();

  var css = document.createElement('style'); css.id = 'rwPsongCss';
  css.textContent = '#btnPsong{display:block;margin:8px auto 0;padding:6px 14px;border-radius:99px;font-size:12px;font-weight:800;color:#fff;background:linear-gradient(135deg,rgba(139,92,246,.45),rgba(236,72,153,.4));border:1px solid rgba(196,181,253,.45)}' +
    '#rwPsPill{position:fixed;z-index:9350;left:50%;translate:-50% 0;top:calc(env(safe-area-inset-top,0px) + 10px);max-width:min(78vw,340px);display:flex;align-items:center;gap:8px;padding:6px 6px 6px 8px;border-radius:99px;background:rgba(15,12,28,.94);border:1px solid rgba(196,181,253,.45);color:#fff;font-size:12px;font-weight:800;box-shadow:0 8px 24px rgba(0,0,0,.5)}' +
    '#rwPsPill i{flex:none;width:24px;height:24px;border-radius:99px;background:repeating-radial-gradient(circle,#111 0 1.5px,#4c3f7a 1.5px 3px);border:2px solid #a78bfa}#rwPsPill.on i{animation:rwPsSpin 3s linear infinite}@keyframes rwPsSpin{to{transform:rotate(360deg)}}#rwPsPill span{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#rwPsPill b{flex:none;padding:4px 9px;border-radius:99px;background:rgba(255,255,255,.14);font-size:11px}' +
    '#rwAvSet{position:fixed;inset:0;z-index:9735;background:rgba(2,6,23,.78);display:flex;align-items:flex-end;justify-content:center;color:#fff}@media(min-width:640px){#rwAvSet{align-items:center}}#rwAvSet .sh{width:100%;max-width:440px;max-height:90dvh;overflow-y:auto;padding:14px 14px max(env(safe-area-inset-bottom),18px);border-radius:24px 24px 0 0;background:#171420}' +
    '#rwAvSet label{display:flex;gap:12px;align-items:center;justify-content:space-between;padding:10px 2px;border-bottom:1px solid rgba(255,255,255,.07)}#rwAvSet label span{display:flex;flex-direction:column}#rwAvSet b{font-size:13px}#rwAvSet small{font-size:11px;color:#94a3b8}#rwAvSet input[type=checkbox]{flex:none;width:22px;height:22px}#rwAvSet input[type=range]{-webkit-appearance:auto!important;appearance:auto!important;accent-color:#a78bfa;width:150px}#rwAvSet .more{width:100%;margin-top:10px;min-height:40px;border-radius:99px;background:rgba(255,255,255,.1);font-size:12px;font-weight:800}' +
    'html.rw-lite-user *,html.rw-lite-user *::before,html.rw-lite-user *::after{animation-duration:.01s!important;animation-iteration-count:1!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}';
  document.head.appendChild(css);
})();
