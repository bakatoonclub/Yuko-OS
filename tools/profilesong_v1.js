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
    if (window.rwGfx) return; /* v2.568 ระดับกราฟิกกลางคุมแทน */ var p = prefs(), on = p.lite || (p.autolite && weak()), h = document.documentElement;
    if (on) { h.classList.add('rw-lite', 'rw-lite-user'); forced = true; }
    else if (forced) { h.classList.remove('rw-lite', 'rw-lite-user'); forced = false; }
  }
  setInterval(applyLite, 3000); applyLite();

  var held = false, ducked = false, au = null, AC = null, gn = null, cur = '', offT = 0, muted = false, want = false, direct = false, anl = null, zero = 0, seek = 0;
  /* v2.509 เคารพการตั้งค่า: ปิดเสียงแอป หรือปิดเล่นเพลงโปรไฟล์ = ไม่ดังเอง */
  function appMuted() { try { return !!window.__rwMute || localStorage.getItem('rw_fx_sound') === '0'; } catch (e) { return !!window.__rwMute; } }
  function node() {
    if (au) return au;
    au = new Audio(); au.__rwK = 'bg'; if (!direct) au.crossOrigin = 'anonymous'; au.loop = true; au.addEventListener('error', function () { var a = this; if (a !== au || !cur || !want || a.__fb) return; a.__fb = 1; a.src = cur; if (!held) { var g = a.play(); if (g && g.catch) g.catch(function () {}); } }); /* ไฟล์คุณภาพสูงโหลดไม่ได้ = ใช้ไฟล์ปกติ */
    if (!direct) try { var A = window.AudioContext || window.webkitAudioContext; if (A) { AC = new A(); gn = AC.createGain(); AC.createMediaElementSource(au).connect(gn); anl = AC.createAnalyser(); anl.fftSize = 256; gn.connect(anl); gn.connect((window.rwMix ? window.rwMix.bus(AC, 'music') : AC.destination)); au.__mxB = 1; } } catch (e) { gn = null; }
    ['play', 'pause'].forEach(function (k) { au.addEventListener(k, function () { paintDisc(); }); });
    return au;
  }
  function ramp(to, sec) {
    if (!au) return;
    if (gn) { var g = gn.gain, t = AC.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(to, t + (prefs().fade ? sec : 0.02)); }
    else { var k = window.rwMix ? window.rwMix.lv('music') : 1; try { au.volume = Math.max(0, Math.min(1, to * (au.__mxB ? k : 1))); } catch (e) {} }
  }
  window.addEventListener('rwaudioreset', function () { if (!au || !gn) return; rebuild(); });
  /* v2.650 สร้างตัวเล่นใหม่โดยไม่ลืมเพลง: เดิมถ้าลำโพงเปลี่ยนตอนเพลงกำลังหลบเสียงอื่นหรือรอนิ้วแตะ เพลงถูกลืมแล้วเงียบตลอด */
  function rebuild() { var o = au, t = o.currentTime || seek, u = cur; au = null; gn = null; anl = null; zero = 0; o.pause(); cur = ''; if (!u || !want) return; if (held) { cur = u; seek = t; var b = node(); b.src = window.rwHQ(u); at(b, t); return; } start(u); at(au, t); }
  function at(a, t) { if (t > 1) a.addEventListener('loadedmetadata', function () { try { a.currentTime = t; } catch (e) {} }, { once: true }); }
  /* เพลงเดินแต่ลำโพงไม่มีเสียงออกเลย 4 วิ (มือถือบางรุ่นหลังสลับแอป) = เลิกผ่านเครื่องผสม เล่นตรงแทน */
  setInterval(function () { if (!au || !gn || !anl || au.paused || held || !want || au.muted || document.hidden || au.readyState < 3 || (window.rwMix && window.rwMix.lv('music') === 0) || !prefs().vol) { zero = 0; return; } var ok = false; if (AC.state === 'running') { var b = new Float32Array(256); anl.getFloatTimeDomainData(b); for (var i = 0; i < 256; i++) if (b[i] !== 0) { ok = true; break; } } if (ok) { zero = 0; return; } if (++zero >= 8) { direct = true; window.__rwPsDirect = 1; rebuild(); } }, 500);
  function start(url) {
    var a = node(); want = true; clearTimeout(offT); if (AC && AC.state !== 'running') AC.resume().catch(function () {});
    if (cur !== url) { cur = url; a.src = window.rwHQ(url); if (gn) gn.gain.value = 0; }
    if (held) { paintDisc(); return; } /* v2.545 มีเสียงอื่นอยู่ รอให้เงียบก่อน */
    var go = a.play(); if (go && go.catch) go.catch(function () { paintDisc(); });
    ramp(prefs().vol / 100, /du[_]/.test(url) ? 0.12 : 1.2); paintDisc();
  }
  /* v2.557 กดปิดเอง (now) = เงียบทันที • ออกจากโปรไฟล์ = เฟดลงเหมือนเดิม */
  function stop(now) { want = false; clearTimeout(offT); if (!au || au.paused) return paintDisc(); if (now) { if (gn) { gn.gain.cancelScheduledValues(AC.currentTime); gn.gain.value = 0; } au.pause(); return paintDisc(); } ramp(0, 0.9); offT = setTimeout(function () { au.pause(); paintDisc(); }, prefs().fade ? 950 : 40); }
  function quiet() { muted = true; setOff(true); stop(true); }
  /* v2.545 ผู้คุมเสียงกลาง (soundfocus_v1) สั่งให้หลบ/กลับมา: เล่นต่อจากจุดเดิม */
  window.rwPsong = { use: useMine,
    playing: function () { return !!(au && !au.paused); }, /* นับช่วงที่กำลังเฟดออกด้วย ตัวใหม่จะได้รอ */
    hold: function () { if (held) return; held = true; if (au && !au.paused) { ramp(0, 0.32); clearTimeout(offT); offT = setTimeout(function () { au.pause(); paintDisc(); }, prefs().fade ? 350 : 30); } },
    release: function () { if (!held) return; held = false; if (!want || !cur || !song || muted || document.hidden) return; clearTimeout(offT); if (gn) { gn.gain.cancelScheduledValues(AC.currentTime); gn.gain.value = 0; } start(cur); },
    duck: function (on) { if (on === ducked) return; ducked = on; if (au && !au.paused && !held && want) ramp(prefs().vol / 100 * (on ? .2 : 1), .3); }
  };
  function force() { held = false; if (window.rwFocus) window.rwFocus.clear(); }
  /* iPhone ไม่ให้เว็บเริ่มเสียงเองจนกว่าจะแตะ: การแตะครั้งแรกจะปลดล็อกและเล่นเพลงที่รออยู่ */
  ['pointerup', 'touchend'].forEach(function (k) {
    document.addEventListener(k, function () {
      if (!au && !song) return; var a = node(); if (AC && AC.state !== 'running') { if (want && cur) { try { a.currentTime = 0; } catch (e) {} } AC.resume().catch(function () {}); } /* ช่วงที่เดินแบบไร้เสียง ให้เริ่มใหม่ตั้งแต่ต้น */
      if (want && a.paused && cur && !held) { var go = a.play(); if (go && go.catch) go.catch(function () {}); }
    }, true);
  });
  var song = null, forUid = '', info = null, owner = null;
  /* v2.514 จำการปิดเสียงของผู้ใช้ และเคารพการตั้งค่าปิดเสียงของแอป */
  function isOff() { try { return sessionStorage.getItem('rw_ps_off') === '1'; } catch (e) { return false; } } /* v2.553 จำแค่จนปิดเบราว์เซอร์ • ปิดถาวรอยู่ที่ตั้งค่าเสียง */
  try { localStorage.removeItem('rw_ps_off'); } catch (e) {}
  function setOff(v) { try { if (v) sessionStorage.setItem('rw_ps_off', '1'); else sessionStorage.removeItem('rw_ps_off'); } catch (e) {} }
  function autoOk() { var clipOff = false; try { clipOff = localStorage.getItem('yuko_feed_sound') === 'x'; } catch (e) {} return prefs().auto && !appMuted() && !isOff() && !clipOff; }
  var lib = null, libAt = 0;
  async function lookup(url) {
    try {
      if (!lib || Date.now() - libAt > 120000) { lib = (await window.rwMusicDocs(CU().db)).map(function (d) { return Object.assign({ id: d.id }, d.data()); }); libAt = Date.now(); }
      return lib.find(function (x) { return x.url === url || (x.pid && url.indexOf(x.pid) >= 0); }) || null;
    } catch (e) { return null; }
  }
  var picOf = function () { var c = info && window.rwSongCover && window.rwSongCover(info); return c || (owner && owner.avatar) || ''; };
  /* ตำแหน่งบ้านของแผ่นเสียง = ปุ่มผู้ช่วยกลางแถบล่าง (จอใหญ่ที่ไม่มีแถบ: กลางล่าง) */
  function home() {
    var o = $('yukoOrb'), r = o && o.getBoundingClientRect();
    if (r && r.width) return { x: r.left + r.width / 2 - 34, y: r.top + r.height / 2 - 40 };
    return { x: innerWidth / 2 - 34, y: innerHeight - 100 };
  }
  function saved() { try { return JSON.parse(localStorage.getItem('rw_ps_pos2') || 'null'); } catch (e) { return null; } }
  function place(d) {
    var pos = saved(), h = home(), x = pos ? pos.x * innerWidth : h.x, y = pos ? pos.y * innerHeight : h.y;
    d.style.left = Math.max(4, Math.min(innerWidth - 72, x)) + 'px'; d.style.top = Math.max(50, Math.min(innerHeight - 72, y)) + 'px';
    document.body.classList.toggle('rwPsHome', !pos);
  }
  var dragging = false;
  function tapDisc() { if (window.rwMix && window.rwMix.wake('music')) { paintDisc(); if (au && !au.paused) return; } if (au && !au.paused && cur === (song && song.url)) return sheet(); if (!song) return; setOff(false); muted = false; if (au) au.muted = false; force(); start(song.url); }
  function disc() {
    var d = $('rwPsDisc'); if (d) return d;
    d = document.createElement('button'); d.type = 'button'; d.id = 'rwPsDisc'; d.setAttribute('aria-label', 'เพลงของโปรไฟล์');
    d.innerHTML = '<span class="au"></span><span class="wv"></span><span class="wv w2"></span><span class="pl"><i></i></span><b></b><span class="nt" aria-hidden="true"><u>♪</u><u>♫</u><u>♪</u></span><span class="spk" role="button" aria-label="ปิดหรือเปิดเสียงเพลง">🔊</span>'; d.classList.add('rw-nofx');
    d.querySelector('.spk').addEventListener('pointerdown', function (e) { e.stopPropagation(); e.preventDefault(); var on = want && au && !au.paused && !au.muted && !(window.rwMix && window.rwMix.wake('music')); if (on) quiet(); else if (song) { muted = false; setOff(false); if (au) au.muted = false; force(); start(song.url); } setTimeout(paintDisc, 60); });
    var g = null;
    d.addEventListener('pointerdown', function (e) { e.stopPropagation(); var r = d.getBoundingClientRect(); g = { x: e.clientX, y: e.clientY, l: r.left, t: r.top, moved: false }; try { d.setPointerCapture(e.pointerId); } catch (er) {} });
    d.addEventListener('pointermove', function (e) {
      if (!g) return; var dx = e.clientX - g.x, dy = e.clientY - g.y; if (!g.moved && Math.hypot(dx, dy) < 8) return; g.moved = true; dragging = true;
      d.style.left = Math.max(4, Math.min(innerWidth - 72, g.l + dx)) + 'px'; d.style.top = Math.max(50, Math.min(innerHeight - 72, g.t + dy)) + 'px'; document.body.classList.remove('rwPsHome');
    });
    d.addEventListener('pointerup', function () {
      if (!g) return; var moved = g.moved; g = null; dragging = false; if (!moved) return tapDisc();
      var h = home(), x = parseFloat(d.style.left), y = parseFloat(d.style.top);
      try { if (Math.hypot(x - h.x, y - h.y) < 60) localStorage.removeItem('rw_ps_pos2'); else localStorage.setItem('rw_ps_pos2', JSON.stringify({ x: x / innerWidth, y: y / innerHeight })); } catch (e) {}
      place(d);
    });
    d.addEventListener('pointercancel', function () { g = null; dragging = false; });
    d.addEventListener('click', function (e) { e.stopPropagation(); if (e.detail === 0) tapDisc(); });
    document.body.appendChild(d); place(d); return d;
  }
  window.addEventListener('resize', function () { var d = $('rwPsDisc'); if (d) place(d); });
  function paintDisc() {
    var d = $('rwPsDisc'), on = !!(want && au && !au.paused && !au.muted && song && cur === song.url && !(window.rwMix && window.rwMix.lv('music') < .02));
    if (d) { var k0 = d.querySelector('.spk'); if (k0) k0.textContent = on ? '🔊' : '🔇'; d.classList.toggle('on', on); d.setAttribute('aria-label', on ? 'เปิดเครื่องเล่นเพลง' : 'แตะเพื่อเปิดเสียงเพลง'); var pic = picOf(), i = d.querySelector('i'); if (i.dataset.p !== pic) { i.dataset.p = pic; i.style.backgroundImage = pic ? 'url("' + pic + '")' : ''; } d.querySelector('b').textContent = on ? '♫' : held && want ? '⏸' : '🔇'; if (!dragging) place(d); }
    var sh = $('rwPsSheet'); if (sh) { sh.querySelector('.ds').classList.toggle('on', on); sh.querySelector('[data-a="pp"]').textContent = on ? '⏸' : '▶'; sh.querySelector('[data-a="mu"]').textContent = au && au.muted ? '🔇' : '🔊'; }
  }
  var fmt = function (t, d) { t = Math.max(0, t || 0); var mi = Math.floor(t / 60), r = t - mi * 60; return mi + ':' + (r < 10 ? '0' : '') + (d ? r.toFixed(1) : Math.floor(r)); };
  function sheet() {
    if (!song) return; var old = $('rwPsSheet'); if (old) old.remove();
    var mine = owner && owner.id === state.currentUserId, pic = picOf(), title = (info && info.title) || song.title || 'เพลง', artist = (info && info.artist) || '';
    var el = document.createElement('div'); el.id = 'rwPsSheet'; el.dataset.url = song.url || ''; el.dataset.title = title;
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
      else if (a === 'pp') { if (want && au && !au.paused) quiet(); else { muted = false; setOff(false); if (au) au.muted = false; force(); start(song.url); } }
      else if (a === 'back' || a === 'fwd') { if (dur()) au.currentTime = Math.max(0, Math.min(dur(), au.currentTime + (a === 'fwd' ? 5 : -5))); }
      else if (a === 'mu') { node().muted = !au.muted; setOff(au.muted); paintDisc(); }
      else if (a === 'mine') useMine({ url: song.url, title: title });
      else if (a === 'change') { el.remove(); choose(); }
      else if (a === 'chat') friends(el);
      else if (a === 'post') { el.remove(); pauseForAction(); if (window.rwSetPostMusic) window.rwSetPostMusic(track); }
      else if (a === 'story') { el.remove(); pauseForAction(); openStoryEditor(); SE.music = { url: track.url, title: track.title.slice(0, 80) }; var mb = $('seBtnMusic'); if (mb) mb.textContent = '🎵 ' + track.title.slice(0, 14); showToast('ใส่เพลงใน Story แล้ว เลือกรูปหรือพิมพ์ข้อความต่อได้เลย', 'success'); }
    });
    tick2(); paintDisc();
  }
  function pauseForAction() { muted = true; stop(); /* หยุดชั่วคราว ไม่ถือว่าผู้ใช้ปิดเสียง */ var m = $('memberProfileModal'); if (m && !m.classList.contains('hidden')) m.classList.add('hidden'); }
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
  function hide() { document.body.classList.remove('rwPsHome'); var p = $('rwPsDisc'); if (p) p.remove(); var sh = $('rwPsSheet'); if (sh) sh.remove(); song = null; info = null; owner = null; forUid = ''; muted = false; stop(); }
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
    song = s; info = x; owner = u; disc(); if (au && cur === s.url) { try { au.currentTime = 0; } catch (e) {} } if (autoOk()) start(s.url); paintDisc();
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

  /* v2.597 ตัวอย่างเสียงในหน้าตั้งค่า: เลื่อนระดับแล้วได้ยินทันที + แถบวัดเสียงจริง • ใช้เพลงโปรไฟล์ของเรา ไม่มีก็เพลงในคลัง ไม่มีอีกใช้ทำนองในเครื่อง */
  var PV = null, pvc = document.createElement('style'); pvc.id = 'rwPvCss'; pvc.textContent = '#rwAvSet .pvb{padding:13px 2px 15px;border-bottom:1px solid rgba(255,255,255,.1)}#rwAvSet .pvh{display:flex;align-items:center;justify-content:space-between;font-size:15px}#rwAvSet .pvh output{font-size:15px;font-weight:600;font-variant-numeric:tabular-nums;color:#c9b8ff}#rwAvSet .pvr{display:flex;align-items:center;gap:13px;margin:9px 0 8px}#rwAvSet .pvr input{flex:1;min-width:0;height:30px;margin:0;accent-color:#b69cff}#rwAvSet [data-pv]{flex:none;display:grid;place-items:center;width:48px;height:48px;padding:0;border-radius:50%!important;color:#fff;background:linear-gradient(180deg,var(--rwA1,#2f7bf0),var(--rwA2,#1a5fdb));box-shadow:inset 0 1px 0 rgba(255,255,255,.35)}#rwAvSet [data-pv] svg{width:22px;height:22px}#rwAvSet [data-pv] .b,#rwAvSet [data-pv].on .a{display:none}#rwAvSet [data-pv].on .b{display:block}#rwAvSet .pvm{display:grid;grid-template-columns:repeat(24,1fr);gap:4px;height:14px}#rwAvSet .pvm i{border-radius:9px;background:rgba(255,255,255,.13);transition:background .08s}#rwAvSet .pvm i.on{background:#4fc8a4}#rwAvSet .pvm i.on:nth-child(n+17){background:#f4bb4e}#rwAvSet .pvm i.on:nth-child(n+22){background:#ff6b93}#rwAvSet .pvb small{display:block;margin-top:9px;font-size:13px;color:#b9bfca}'; document.head.appendChild(pvc);
  async function pvSong() { var u = me(); if (u && u.psong && u.psong.url) return u.psong; var C = window.YukoCloud; if (!C || !C.ready || !C.user || !window.rwPack) return null; try { var s = await Promise.race([window.rwPack.get('music', function () { return C.db.collection('musicLib').orderBy('ts', 'desc').limit(100); }), new Promise(function (r) { setTimeout(r, 1500); })]); var L = s ? s.docs.map(function (d) { return d.data(); }).filter(function (x) { return x.url && !x.hidden; }) : []; return L[0] || null; } catch (e) { return null; } }
  function pvStop(fast) { var v = PV; if (!v) return; PV = null; clearTimeout(v.t); cancelAnimationFrame(v.raf); var n = v.ac.currentTime, d = fast ? .05 : prefs().fade ? .8 : .05; v.g.gain.cancelScheduledValues(n); v.g.gain.setValueAtTime(v.g.gain.value, n); v.g.gain.linearRampToValueAtTime(0, n + d); setTimeout(function () { try { if (v.a) { v.a.pause(); v.a.removeAttribute('src'); } clearInterval(v.i); v.ac.close(); } catch (e) {} }, d * 1000 + 80); v.ui(false); }
  function pvSet(sec) { var v = PV; if (!v) return; var n = v.ac.currentTime; v.g.gain.cancelScheduledValues(n); v.g.gain.setValueAtTime(v.g.gain.value, n); v.g.gain.linearRampToValueAtTime(prefs().vol / 100, n + sec); }
  function pvTouch(ms) { if (!PV) return; clearTimeout(PV.t); PV.t = setTimeout(function () { pvStop(); }, ms || 5000); }
  async function pvPlay(el, ms) {
    if (PV) { pvSet(.08); return pvTouch(ms); } var A = window.AudioContext || window.webkitAudioContext; if (!A) return; var ac = new A(), g = ac.createGain(), an = ac.createAnalyser(), bars = el.querySelectorAll('.pvm i'), b = el.querySelector('[data-pv]'); g.gain.value = 0; g.connect(an); an.connect(window.rwMix ? window.rwMix.bus(ac, 'music') : ac.destination); an.fftSize = 512; ac.resume().catch(function () {});
    var v = PV = { ac: ac, g: g, ui: function (on) { b.classList.toggle('on', on); b.setAttribute('aria-label', on ? 'หยุดตัวอย่าง' : 'ฟังตัวอย่าง'); if (!on) bars.forEach(function (x) { x.classList.remove('on'); }); } }; v.ui(true); if (window.rwFocus) window.rwFocus.clear(); pvSet(prefs().fade ? 1.1 : .02); pvTouch(ms);
    var D = new Uint8Array(512), pk = 0; (function f() { if (PV !== v) return; v.raf = requestAnimationFrame(f); an.getByteTimeDomainData(D); var m = 0; for (var i = 0; i < 512; i++) m = Math.max(m, Math.abs(D[i] - 128) / 128); pk = Math.max(m, pk * .93); var n = pk < .004 ? 0 : Math.max(1, Math.round((1 + Math.log10(Math.min(1, pk)) / 1.7) * bars.length)); bars.forEach(function (x, j) { x.classList.toggle('on', j < n); }); })();
    var s = await pvSong(); if (PV !== v) return; var tune = function () { if (PV !== v || v.i) return; var k = 0, N = [0, 4, 7, 12, 11, 7, 4, 7], hit = function () { if (PV !== v || ac.state === 'closed') return; var t = ac.currentTime, f = function (h, d, a) { var o = ac.createOscillator(), e = ac.createGain(); window.rwPetSnd && window.rwPetSnd(); o.type = 'triangle'; o.frequency.value = 261.6 * Math.pow(2, h / 12); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(a, t + .015); e.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(e); e.connect(g); o.start(t); o.stop(t + d); }; f(N[k % 8], .7, .42); if (k % 4 === 0) f(-12, 1.6, .34); k++; }; hit(); v.i = setInterval(hit, 260); };
    if (!s) return tune(); var a = v.a = new Audio(); a.__rwK = 'fx'; a.__mxB = 1; a.crossOrigin = 'anonymous'; a.src = window.rwHQ ? window.rwHQ(s.url) : s.url; try { ac.createMediaElementSource(a).connect(g); } catch (e) { return tune(); } var h = s.hl && s.hl[0] && +s.hl[0].a; if (h > 0) a.addEventListener('loadedmetadata', function () { try { a.currentTime = h; } catch (e) {} }, { once: true }); a.addEventListener('error', tune, { once: true }); a.play().catch(tune);
  }
  /* ตั้งค่าเสียงและเอฟเฟกต์ (เฉพาะเครื่องนี้) */
  function settings() {
    var old = $('rwAvSet'); if (old) old.remove();
    var p = prefs(), el = document.createElement('div'); el.id = 'rwAvSet';
    var row = function (k, t, d) { return '<label><span><b>' + t + '</b><small>' + d + '</small></span><input type="checkbox" data-k="' + k + '"' + (p[k] ? ' checked' : '') + '></label>'; };
    el.innerHTML = '<div class="sh"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:16px">🎚️ เสียงและเอฟเฟกต์</b><button type="button" data-x>✕</button></div>' +
      row('auto', 'เล่นเพลงเมื่อเข้าโปรไฟล์', 'เพลงของเจ้าของโปรไฟล์ดังเอง') + row('fade', 'เฟดเสียงนุ่มๆ', 'ค่อยๆ ดังขึ้นและเบาลง') +
      '<div class="pvb"><div class="pvh"><b>ความดังเพลงโปรไฟล์</b><output>' + p.vol + '%</output></div><div class="pvr"><button type="button" data-pv aria-label="ฟังตัวอย่าง"><svg class="a" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.500z"/></svg><svg class="b" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2.500"/></svg></button><input type="range" min="0" max="100" value="' + p.vol + '" data-k="vol" aria-label="ความดังเพลงโปรไฟล์"></div><div class="pvm" aria-hidden="true">' + new Array(25).join('<i></i>') + '</div><small>เลื่อนแล้วได้ยินตัวอย่างทันที</small></div>' +
      '<button type="button" class="more" data-gfx>⚡ กราฟิกและความลื่น ›</button>' +
      (window.rwSounds ? '<button type="button" class="more" data-snd>🔔 เสียงเรียกเข้าและแจ้งเตือน ›</button>' : '') + '</div>';
    el.addEventListener('input', function (e) { var k = e.target.dataset.k; if (!k) return; setPref(k, e.target.type === 'checkbox' ? e.target.checked : Number(e.target.value)); if (k === 'vol') { el.querySelector('output').textContent = e.target.value + '%'; if (au && !au.paused && !PV) ramp(prefs().vol / 100, 0.1); else pvPlay(el); } if (k === 'fade') { pvStop(true); setTimeout(function () { if (el.isConnected) pvPlay(el, 2600); }, 160); } });
    new MutationObserver(function (m, ob) { if (!el.isConnected) { pvStop(true); ob.disconnect(); } }).observe(document.body, { childList: true });
    el.addEventListener('click', function (e) { if (e.target === el || e.target.closest('[data-x]')) return el.remove(); if (e.target.closest('[data-pv]')) { if (PV) pvStop(); else pvPlay(el, 9000); return; } if (e.target.closest('[data-gfx]')) { el.remove(); return window.rwGfx && window.rwGfx.open(); } if (e.target.closest('[data-snd]')) { el.remove(); window.rwSounds.open(); } });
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
    'body.rwPsHome #yukoOrb{visibility:hidden}#rwPsDisc{position:fixed;z-index:9350;width:68px;height:68px;padding:0;border-radius:50%;background:transparent;touch-action:none;user-select:none;-webkit-user-select:none;animation:rwPsIn .5s cubic-bezier(.2,1.6,.4,1)}@keyframes rwPsIn{from{transform:scale(0) rotate(-180deg)}}' +
    'html.uiPsd body #rwPsDisc{visibility:hidden}' +
    '#rwPsDisc .au{position:absolute;inset:-5px;border-radius:50%;background:conic-gradient(#22d3ee,#a78bfa,#f472b6,#fbbf24,#22d3ee);filter:blur(7px);opacity:.55;animation:rwPsSpin 4s linear infinite}#rwPsDisc.on .au{opacity:1;animation-duration:2.2s}#rwPsDisc .pl{position:absolute;inset:0;border-radius:50%;background:repeating-radial-gradient(circle,#0b0a12 0 2px,#2b2540 2px 4px);border:2px solid rgba(255,255,255,.35);animation:rwPsSpin 12s linear infinite}#rwPsDisc.on .pl{animation-duration:3.6s}' +
    '#rwPsDisc i{position:absolute;inset:11px;border-radius:50%;background:linear-gradient(135deg,#8b5cf6,#ec4899) center/cover;border:2px solid #c4b5fd}#rwPsDisc i::after{content:"";position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px;border-radius:50%;background:#0b0a12;border:1px solid #fff}#rwPsDisc b{position:absolute;right:-6px;bottom:-4px;width:27px;height:27px;border-radius:50%;background:linear-gradient(135deg,#8b5cf6,#ec4899);border:2px solid #fff;color:#fff;font-size:13px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,.45)}#rwPsDisc:not(.on) b{background:#1f2937}' +
    '#rwPsDisc .wv{position:absolute;inset:0;border-radius:50%;border:2px solid #a78bfa;opacity:0;pointer-events:none}#rwPsDisc.on .wv{animation:rwPsWave 2s ease-out infinite}#rwPsDisc.on .w2{animation-delay:1s;border-color:#f472b6}@keyframes rwPsWave{from{transform:scale(1);opacity:.8}to{transform:scale(1.7);opacity:0}}#rwPsDisc .nt{position:absolute;inset:0;pointer-events:none}#rwPsDisc .nt u{position:absolute;left:24px;top:0;text-decoration:none;color:#f9a8d4;font-size:15px;opacity:0;text-shadow:0 0 8px #ec4899}#rwPsDisc.on .nt u{animation:rwPsNote 2.7s ease-out infinite}#rwPsDisc.on .nt u:nth-child(2){animation-delay:.9s;color:#a5f3fc}#rwPsDisc.on .nt u:nth-child(3){animation-delay:1.8s;color:#fde68a}@keyframes rwPsNote{0%{transform:translate(0,0) scale(.6);opacity:0}25%{opacity:1}100%{transform:translate(26px,-58px) rotate(30deg) scale(1.1);opacity:0}}@keyframes rwPsSpin{to{rotate:360deg}}' +
    'html.rw-lite #rwPsDisc .wv,html.rw-lite #rwPsDisc .nt{display:none}@media(prefers-reduced-motion:reduce){#rwPsDisc,#rwPsDisc *{animation:none!important}}' +
    '#rwPsSheet{position:fixed;inset:0;z-index:9734;background:rgba(2,6,23,.72);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);display:flex;align-items:flex-end;justify-content:center;color:#fff}@media(min-width:640px){#rwPsSheet{align-items:center}}#rwPsSheet .sh{position:relative;width:100%;max-width:420px;max-height:92dvh;overflow-y:auto;text-align:center;padding:22px 18px max(env(safe-area-inset-bottom),18px);border-radius:30px 30px 0 0;background:radial-gradient(360px 220px at 50% 0,rgba(167,139,250,.38),transparent 70%),#14101f}@media(min-width:640px){#rwPsSheet .sh{border-radius:30px}}' +
    '#rwPsSheet .x{position:absolute;right:14px;top:14px;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.12)}#rwPsSheet .ds{width:168px;height:168px;margin:6px auto 14px;border-radius:50%;padding:22px;background:repeating-radial-gradient(circle,#0b0a12 0 2px,#2b2540 2px 4px);box-shadow:0 14px 40px rgba(0,0,0,.6),0 0 40px rgba(167,139,250,.45)}#rwPsSheet .ds i{display:block;width:100%;height:100%;border-radius:50%;background:#4c3f7a center/cover}#rwPsSheet .ds.on{animation:rwPsSpin 6s linear infinite}#rwPsSheet .t{display:block;font-size:18px}#rwPsSheet small{display:block;font-size:12.5px;color:#c4b5fd}' +
    '#rwPsSheet .sk{position:relative;height:34px;margin-top:14px;touch-action:none;cursor:pointer}#rwPsSheet .sk::before,#rwPsSheet .sk u{content:"";position:absolute;left:0;top:14px;height:6px;border-radius:99px}#rwPsSheet .sk::before{width:100%;background:rgba(255,255,255,.18)}#rwPsSheet .sk u{width:0;background:linear-gradient(90deg,#8b5cf6,#ec4899)}#rwPsSheet .sk u::after{content:"";position:absolute;right:-8px;top:-5px;width:16px;height:16px;border-radius:50%;background:#fff}#rwPsSheet .bb{position:absolute;bottom:30px;translate:-50% 0;padding:3px 9px;border-radius:99px;background:#fff;color:#14101f;font-size:12px;font-weight:900}#rwPsSheet .tm{display:flex;justify-content:space-between;font-size:11px;color:#94a3b8}' +
    '#rwPsSheet .ctl{display:flex;justify-content:center;align-items:center;gap:16px;margin-top:6px}#rwPsSheet .ctl button{width:50px;height:50px;border-radius:18px;background:linear-gradient(160deg,rgba(255,255,255,.16),rgba(255,255,255,.05));border:1px solid rgba(255,255,255,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 8px 18px -8px rgba(0,0,0,.8);font-size:14px;font-weight:800;transition:transform .12s}#rwPsSheet .ctl button:active{transform:scale(.9)}#rwPsSheet .ctl .pp{width:68px;height:68px;border-radius:50%;border:0;background:linear-gradient(135deg,#8b5cf6,#ec4899);color:#fff;font-size:24px;box-shadow:0 0 26px rgba(236,72,153,.65)}#rwPsSheet .act{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px}#rwPsSheet .act button{min-height:48px;border-radius:18px;background:linear-gradient(160deg,rgba(139,92,246,.28),rgba(236,72,153,.14));border:1px solid rgba(196,181,253,.3);box-shadow:inset 0 1px 0 rgba(255,255,255,.12);font-size:12.5px;font-weight:800;transition:transform .12s}#rwPsSheet .act button:active{transform:scale(.95)}#rwPsSheet .fr{max-height:190px;overflow-y:auto;margin-top:8px}#rwPsSheet .fr button{display:flex;align-items:center;gap:10px;width:100%;padding:8px;border-radius:14px;background:rgba(255,255,255,.06);margin-top:5px;text-align:left;font-size:13px}#rwPsSheet .fr img{width:32px;height:32px;border-radius:50%;object-fit:cover}#rwPsSheet .fr span{flex:1}#rwPsSheet .fr b{color:#7dd3fc;font-size:12px}' +
    '#rwAvSet{position:fixed;inset:0;z-index:9735;background:rgba(2,6,23,.78);display:flex;align-items:flex-end;justify-content:center;color:#fff}@media(min-width:640px){#rwAvSet{align-items:center}}#rwAvSet .sh{width:100%;max-width:440px;max-height:90dvh;overflow-y:auto;padding:14px 14px max(env(safe-area-inset-bottom),18px);border-radius:24px 24px 0 0;background:#171420}' +
    '#rwAvSet label{display:flex;gap:12px;align-items:center;justify-content:space-between;padding:10px 2px;border-bottom:1px solid rgba(255,255,255,.07)}#rwAvSet label span{display:flex;flex-direction:column}#rwAvSet b{font-size:13px}#rwAvSet small{font-size:11px;color:#94a3b8}#rwAvSet input[type=checkbox]{flex:none;width:22px;height:22px}#rwAvSet input[type=range]{-webkit-appearance:auto!important;appearance:auto!important;accent-color:#a78bfa;width:150px}#rwAvSet .more{width:100%;margin-top:10px;min-height:40px;border-radius:99px;background:rgba(255,255,255,.1);font-size:12px;font-weight:800}' +
    'html.rw-lite-user *,html.rw-lite-user *::before,html.rw-lite-user *::after{animation-duration:.01s!important;animation-iteration-count:1!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}';
  document.head.appendChild(css);
})();
