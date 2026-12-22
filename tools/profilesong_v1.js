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

  var au = null, AC = null, gn = null, cur = '', offT = 0, muted = false, want = false;
  /* v2.509 เคารพการตั้งค่า: ปิดเสียงแอป หรือปิดเล่นเพลงโปรไฟล์ = ไม่ดังเอง */
  function appMuted() { try { return !!window.__rwMute || localStorage.getItem('rw_fx_sound') === '0'; } catch (e) { return !!window.__rwMute; } }
  function node() {
    if (au) return au;
    au = new Audio(); au.crossOrigin = 'anonymous'; au.loop = true;
    try { var A = window.AudioContext || window.webkitAudioContext; if (A) { AC = new A(); gn = AC.createGain(); AC.createMediaElementSource(au).connect(gn); gn.connect(AC.destination); } } catch (e) { gn = null; }
    ['play', 'pause'].forEach(function (k) { au.addEventListener(k, function () { paintDisc(); }); });
    return au;
  }
  function ramp(to, sec) {
    if (!au) return;
    if (gn) { var g = gn.gain, t = AC.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(to, t + (prefs().fade ? sec : 0.02)); }
    else au.volume = to;
  }
  function start(url) {
    var a = node(); want = true; clearTimeout(offT); if (AC && AC.state !== 'running') AC.resume().catch(function () {});
    if (cur !== url) { cur = url; a.src = url; if (gn) gn.gain.value = 0; }
    var go = a.play(); if (go && go.catch) go.catch(function () { paintDisc(); });
    ramp(prefs().vol / 100, /du[_]/.test(url) ? 0.12 : 1.2); paintDisc();
  }
  function stop() { want = false; if (!au || au.paused) return; ramp(0, 0.9); clearTimeout(offT); offT = setTimeout(function () { au.pause(); paintDisc(); }, prefs().fade ? 950 : 40); }
  /* iPhone ไม่ให้เว็บเริ่มเสียงเองจนกว่าจะแตะ: การแตะครั้งแรกจะปลดล็อกและเล่นเพลงที่รออยู่ */
  ['pointerup', 'touchend'].forEach(function (k) {
    document.addEventListener(k, function () {
      if (!au && !song) return; var a = node(); if (AC && AC.state !== 'running') { if (want && cur) { try { a.currentTime = 0; } catch (e) {} } AC.resume().catch(function () {}); } /* ช่วงที่เดินแบบไร้เสียง ให้เริ่มใหม่ตั้งแต่ต้น */
      if (want && a.paused && cur) { var go = a.play(); if (go && go.catch) go.catch(function () {}); }
    }, true);
  });
  var song = null, forUid = '', info = null, owner = null;
  var lib = null, libAt = 0;
  async function lookup(url) {
    try {
      if (!lib || Date.now() - libAt > 120000) { lib = (await window.rwMusicDocs(CU().db)).map(function (d) { return Object.assign({ id: d.id }, d.data()); }); libAt = Date.now(); }
      return lib.find(function (x) { return x.url === url || (x.pid && url.indexOf(x.pid) >= 0); }) || null;
    } catch (e) { return null; }
  }
  var picOf = function () { var c = info && window.rwSongCover && window.rwSongCover(info); return c || (owner && owner.avatar) || ''; };
  function place(d) {
    var pos = null; try { pos = JSON.parse(localStorage.getItem('rw_ps_pos') || 'null'); } catch (e) {}
    var w = innerWidth, h = innerHeight, x = pos ? pos.x * w : w - 84, y = pos ? pos.y * h : h * 0.2;
    d.style.left = Math.max(6, Math.min(w - 70, x)) + 'px'; d.style.top = Math.max(60, Math.min(h - 150, y)) + 'px';
  }
  function disc() {
    var d = $('rwPsDisc'); if (d) return d;
    d = document.createElement('button'); d.type = 'button'; d.id = 'rwPsDisc'; d.setAttribute('aria-label', 'เพลงของโปรไฟล์'); d.innerHTML = '<i></i><b>♪</b>';
    var g = null;
    d.addEventListener('pointerdown', function (e) { e.stopPropagation(); var r = d.getBoundingClientRect(); g = { x: e.clientX, y: e.clientY, l: r.left, t: r.top, moved: false }; try { d.setPointerCapture(e.pointerId); } catch (er) {} });
    d.addEventListener('pointermove', function (e) {
      if (!g) return; var dx = e.clientX - g.x, dy = e.clientY - g.y; if (!g.moved && Math.hypot(dx, dy) < 8) return; g.moved = true;
      d.style.left = Math.max(6, Math.min(innerWidth - 70, g.l + dx)) + 'px'; d.style.top = Math.max(60, Math.min(innerHeight - 90, g.t + dy)) + 'px';
    });
    d.addEventListener('pointerup', function () { if (!g) return; var moved = g.moved; g = null; if (moved) { try { localStorage.setItem('rw_ps_pos', JSON.stringify({ x: parseFloat(d.style.left) / innerWidth, y: parseFloat(d.style.top) / innerHeight })); } catch (e) {} } else sheet(); });
    d.addEventListener('pointercancel', function () { g = null; });
    d.addEventListener('click', function (e) { e.stopPropagation(); if (e.detail === 0) sheet(); });
    document.body.appendChild(d); place(d); return d;
  }
  function paintDisc() {
    var d = $('rwPsDisc'), on = !!(au && !au.paused && song && cur === song.url);
    if (d) { d.classList.toggle('on', on); var pic = picOf(), i = d.querySelector('i'); if (i.dataset.p !== pic) { i.dataset.p = pic; i.style.backgroundImage = pic ? 'url("' + pic + '")' : ''; } d.querySelector('b').textContent = on ? '♪' : '🔇'; }
    var sh = $('rwPsSheet'); if (sh) { sh.querySelector('.ds').classList.toggle('on', on); sh.querySelector('[data-a="pp"]').textContent = on ? '⏸' : '▶'; sh.querySelector('[data-a="mu"]').textContent = au && au.muted ? '🔇' : '🔊'; }
  }
  var fmt = function (t, d) { t = Math.max(0, t || 0); var mi = Math.floor(t / 60), r = t - mi * 60; return mi + ':' + (r < 10 ? '0' : '') + (d ? r.toFixed(1) : Math.floor(r)); };
  function sheet() {
    if (!song) return; var old = $('rwPsSheet'); if (old) old.remove();
    var mine = owner && owner.id === state.currentUserId, pic = picOf(), title = (info && info.title) || song.title || 'เพลง', artist = (info && info.artist) || '';
    var el = document.createElement('div'); el.id = 'rwPsSheet';
    el.innerHTML = '<div class="sh"><button type="button" class="x" data-a="x" aria-label="ปิด">✕</button>' +
      '<div class="ds"><i' + (pic ? ' style="background-image:url(&quot;' + E(pic) + '&quot;)"' : '') + '></i></div><b class="t">' + E(title) + '</b><small>' + E(artist || ('เพลงของ ' + ((owner && (owner.displayName || owner.username)) || ''))) + '</small>' +
      '<div class="sk" role="slider" aria-label="กรอเพลง"><span class="bb" hidden></span><u></u></div><div class="tm"><span data-t>0:00</span><span data-d>0:00</span></div>' +
      '<div class="ctl"><button type="button" data-a="back">⟲5</button><button type="button" class="pp" data-a="pp">▶</button><button type="button" data-a="fwd">5⟳</button><button type="button" data-a="mu">🔊</button></div>' +
      '<div class="act">' + (mine ? '<button type="button" data-a="change">🎵 เปลี่ยนเพลงโปรไฟล์</button>' : '<button type="button" data-a="mine">⭐ ใช้บนโปรไฟล์ฉัน</button>') + '<button type="button" data-a="chat">💬 ส่งให้เพื่อนฟัง</button><button type="button" data-a="story">📸 ใส่ใน Story</button><button type="button" data-a="post">✍️ สร้างโพสต์</button></div><div class="fr" hidden></div></div>';
    document.body.appendChild(el);
    var sk = el.querySelector('.sk'), fill = sk.querySelector('u'), bb = sk.querySelector('.bb'), drag = null;
    var dur = function () { return au && isFinite(au.duration) ? au.duration : 0; };
    var tick2 = function () { if (!el.isConnected) return; var d = dur(), t = drag != null ? drag : (au ? au.currentTime : 0); fill.style.width = (d ? t / d * 100 : 0) + '%'; el.querySelector('[data-t]').textContent = fmt(t); el.querySelector('[data-d]').textContent = fmt(d); requestAnimationFrame(tick2); };
    var at = function (e) { var r = sk.getBoundingClientRect(), k = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); drag = k * dur(); bb.hidden = false; bb.textContent = fmt(drag, true); bb.style.left = k * 100 + '%'; };
    sk.addEventListener('pointerdown', function (e) { if (!dur()) return; e.preventDefault(); try { sk.setPointerCapture(e.pointerId); } catch (er) {} at(e); });
    sk.addEventListener('pointermove', function (e) { if (drag != null) at(e); });
    var up = function () { if (drag == null) return; try { au.currentTime = drag; } catch (er) {} drag = null; bb.hidden = true; };
    sk.addEventListener('pointerup', up); sk.addEventListener('pointercancel', up);
    el.addEventListener('click', function (e) {
      e.stopPropagation(); if (e.target === el) return el.remove();
      var f = e.target.closest('[data-f]'); if (f) { send(f.dataset.f, title); el.remove(); return; }
      var btn = e.target.closest('[data-a]'); if (!btn) return; var a = btn.dataset.a, track = { url: song.url, title: title, artist: artist, id: info && info.id };
      if (a === 'x') el.remove();
      else if (a === 'pp') { if (au && !au.paused) { muted = true; stop(); } else { muted = false; start(song.url); } }
      else if (a === 'back' || a === 'fwd') { if (dur()) au.currentTime = Math.max(0, Math.min(dur(), au.currentTime + (a === 'fwd' ? 5 : -5))); }
      else if (a === 'mu') { node().muted = !au.muted; paintDisc(); }
      else if (a === 'mine') useMine({ url: song.url, title: title });
      else if (a === 'change') { el.remove(); choose(); }
      else if (a === 'chat') friends(el);
      else if (a === 'post') { el.remove(); pauseForAction(); if (window.rwSetPostMusic) window.rwSetPostMusic(track); }
      else if (a === 'story') { el.remove(); pauseForAction(); openStoryEditor(); SE.music = { url: track.url, title: track.title.slice(0, 80) }; var mb = $('seBtnMusic'); if (mb) mb.textContent = '🎵 ' + track.title.slice(0, 14); showToast('ใส่เพลงใน Story แล้ว เลือกรูปหรือพิมพ์ข้อความต่อได้เลย', 'success'); }
    });
    tick2(); paintDisc();
  }
  function pauseForAction() { muted = true; stop(); var m = $('memberProfileModal'); if (m && !m.classList.contains('hidden')) m.classList.add('hidden'); }
  function friends(el) {
    var u = me(), box = el.querySelector('.fr'), list = ((u && u.friends) || []).map(function (id) { return (state.users || []).find(function (x) { return x.id === id; }); }).filter(Boolean);
    box.hidden = !box.hidden;
    box.innerHTML = list.length ? list.map(function (f) { return '<button type="button" data-f="' + E(f.id) + '"><img src="' + E(f.avatar || makeInitialsAvatar(f.displayName || f.username)) + '" alt=""><span>' + E(f.displayName || f.username) + '</span><b>ส่ง</b></button>'; }).join('') : '<p>ยังไม่มีเพื่อนให้ส่ง</p>';
  }
  function send(fid, title) {
    var u = me(); if (!u || !song) return; var key = dmRoomKey(u.id, fid);
    var msg = { from: u.id, to: fid, text: '🎵 ' + title, murl: song.url, mkind: 'audio', mpid: (info && info.pid) || '', mdur: Math.round((au && isFinite(au.duration) && au.duration) || 0), ts: Date.now() };
    if (!state.directChats || typeof state.directChats !== 'object') state.directChats = {}; if (!Array.isArray(state.directChats[key])) state.directChats[key] = [];
    try { if (window.YukoCloud && window.YukoCloud.dmSend) window.YukoCloud.dmSend(fid, msg); } catch (e) {}
    state.directChats[key].push(msg); try { saveState(); } catch (e) {}
    showToast('ส่งเพลงให้เพื่อนในแชตแล้ว 💬', 'success');
  }
  async function useMine(v) {
    var C = CU(), u = me(); if (!C || !u || u.cloudUid !== C.user.uid) return showToast('เข้าสู่ระบบ Cloud ก่อนค่ะ', 'warn');
    try { await C.db.collection('users').doc(C.user.uid).update({ psong: { url: v.url, title: String(v.title || '').slice(0, 80) } }); delete cache[C.user.uid]; showToast('ตั้งเพลงนี้บนโปรไฟล์ของคุณแล้ว', 'success'); }
    catch (e) { showToast('บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง', 'warn'); }
  }
  function hide() { var p = $('rwPsDisc'); if (p) p.remove(); var sh = $('rwPsSheet'); if (sh) sh.remove(); song = null; info = null; owner = null; forUid = ''; muted = false; stop(); }
  var cache = {};
  async function songOf(uid) {
    var c = cache[uid]; if (c && Date.now() - c.at < 60000) return c.s;
    var s = null; try { var d = await CU().db.collection('users').doc(uid).get(); var v = d.exists && d.data().psong; if (v && OK.test(v.url || '')) s = v; } catch (e) { return null; }
    cache[uid] = { at: Date.now(), s: s }; return s;
  }
  /* เปิดโปรไฟล์คนอื่น/ของเรา → แผ่นเสียงลอย + เล่นตามการตั้งค่า • ออก → เฟดเสียงลง */
  var busy = false;
  async function tick() {
    if (busy || !CU()) return;
    var m = $('memberProfileModal'), tab = $('tab-profile'), u = null, visit = false;
    if (m && !m.classList.contains('hidden')) { u = (state.users || []).find(function (x) { return x.id === activeMemberProfileId; }); visit = true; }
    else if (tab && !tab.classList.contains('hidden') && tab.offsetParent) u = me();
    if (!u || !u.cloudUid) { if (forUid) hide(); return; }
    var key = (visit ? 'v:' : 'me:') + u.cloudUid; if (forUid === key) return;
    hide(); forUid = key; busy = true; var s = await songOf(u.cloudUid); var x = s ? await lookup(s.url) : null; busy = false;
    if (forUid !== key || !s) return;
    song = s; info = x; owner = u; disc(); if (au && cur === s.url) { try { au.currentTime = 0; } catch (e) {} } if (prefs().auto && !appMuted()) start(s.url); paintDisc();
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
    '#rwPsDisc{position:fixed;z-index:9350;width:64px;height:64px;border-radius:50%;touch-action:none;user-select:none;-webkit-user-select:none;background:repeating-radial-gradient(circle,#0b0a12 0 2px,#2b2540 2px 4px);box-shadow:0 8px 24px rgba(0,0,0,.6),0 0 18px rgba(167,139,250,.55)}#rwPsDisc i{position:absolute;inset:9px;border-radius:50%;background:#4c3f7a center/cover;border:2px solid #a78bfa}#rwPsDisc i::after{content:"";position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px;border-radius:50%;background:#0b0a12;border:1px solid #c4b5fd}#rwPsDisc.on{animation:rwPsSpin 4s linear infinite}#rwPsDisc b{position:absolute;right:-4px;bottom:-4px;min-width:22px;height:22px;border-radius:99px;background:#7c3aed;color:#fff;font-size:12px;display:flex;align-items:center;justify-content:center}@keyframes rwPsSpin{to{transform:rotate(360deg)}}' +
    '#rwPsSheet{position:fixed;inset:0;z-index:9734;background:rgba(2,6,23,.72);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);display:flex;align-items:flex-end;justify-content:center;color:#fff}@media(min-width:640px){#rwPsSheet{align-items:center}}#rwPsSheet .sh{position:relative;width:100%;max-width:420px;max-height:92dvh;overflow-y:auto;text-align:center;padding:22px 18px max(env(safe-area-inset-bottom),18px);border-radius:30px 30px 0 0;background:radial-gradient(360px 220px at 50% 0,rgba(167,139,250,.38),transparent 70%),#14101f}@media(min-width:640px){#rwPsSheet .sh{border-radius:30px}}' +
    '#rwPsSheet .x{position:absolute;right:14px;top:14px;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.12)}#rwPsSheet .ds{width:168px;height:168px;margin:6px auto 14px;border-radius:50%;padding:22px;background:repeating-radial-gradient(circle,#0b0a12 0 2px,#2b2540 2px 4px);box-shadow:0 14px 40px rgba(0,0,0,.6),0 0 40px rgba(167,139,250,.45)}#rwPsSheet .ds i{display:block;width:100%;height:100%;border-radius:50%;background:#4c3f7a center/cover}#rwPsSheet .ds.on{animation:rwPsSpin 6s linear infinite}#rwPsSheet .t{display:block;font-size:18px}#rwPsSheet small{display:block;font-size:12.5px;color:#c4b5fd}' +
    '#rwPsSheet .sk{position:relative;height:34px;margin-top:14px;touch-action:none;cursor:pointer}#rwPsSheet .sk::before,#rwPsSheet .sk u{content:"";position:absolute;left:0;top:14px;height:6px;border-radius:99px}#rwPsSheet .sk::before{width:100%;background:rgba(255,255,255,.18)}#rwPsSheet .sk u{width:0;background:linear-gradient(90deg,#8b5cf6,#ec4899)}#rwPsSheet .sk u::after{content:"";position:absolute;right:-8px;top:-5px;width:16px;height:16px;border-radius:50%;background:#fff}#rwPsSheet .bb{position:absolute;bottom:30px;translate:-50% 0;padding:3px 9px;border-radius:99px;background:#fff;color:#14101f;font-size:12px;font-weight:900}#rwPsSheet .tm{display:flex;justify-content:space-between;font-size:11px;color:#94a3b8}' +
    '#rwPsSheet .ctl{display:flex;justify-content:center;align-items:center;gap:16px;margin-top:6px}#rwPsSheet .ctl button{width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.1);font-size:14px;font-weight:800}#rwPsSheet .ctl .pp{width:64px;height:64px;background:#fff;color:#14101f;font-size:22px}#rwPsSheet .act{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px}#rwPsSheet .act button{min-height:42px;border-radius:14px;background:rgba(255,255,255,.09);font-size:12.5px;font-weight:800}#rwPsSheet .fr{max-height:190px;overflow-y:auto;margin-top:8px}#rwPsSheet .fr button{display:flex;align-items:center;gap:10px;width:100%;padding:8px;border-radius:14px;background:rgba(255,255,255,.06);margin-top:5px;text-align:left;font-size:13px}#rwPsSheet .fr img{width:32px;height:32px;border-radius:50%;object-fit:cover}#rwPsSheet .fr span{flex:1}#rwPsSheet .fr b{color:#7dd3fc;font-size:12px}' +
    '#rwAvSet{position:fixed;inset:0;z-index:9735;background:rgba(2,6,23,.78);display:flex;align-items:flex-end;justify-content:center;color:#fff}@media(min-width:640px){#rwAvSet{align-items:center}}#rwAvSet .sh{width:100%;max-width:440px;max-height:90dvh;overflow-y:auto;padding:14px 14px max(env(safe-area-inset-bottom),18px);border-radius:24px 24px 0 0;background:#171420}' +
    '#rwAvSet label{display:flex;gap:12px;align-items:center;justify-content:space-between;padding:10px 2px;border-bottom:1px solid rgba(255,255,255,.07)}#rwAvSet label span{display:flex;flex-direction:column}#rwAvSet b{font-size:13px}#rwAvSet small{font-size:11px;color:#94a3b8}#rwAvSet input[type=checkbox]{flex:none;width:22px;height:22px}#rwAvSet input[type=range]{-webkit-appearance:auto!important;appearance:auto!important;accent-color:#a78bfa;width:150px}#rwAvSet .more{width:100%;margin-top:10px;min-height:40px;border-radius:99px;background:rgba(255,255,255,.1);font-size:12px;font-weight:800}' +
    'html.rw-lite-user *,html.rw-lite-user *::before,html.rw-lite-user *::after{animation-duration:.01s!important;animation-iteration-count:1!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}';
  document.head.appendChild(css);
})();
