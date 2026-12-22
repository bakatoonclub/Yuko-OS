/* v2.466 เครื่องเล่นคลังเพลง OFFICIAL: การ์ดเล่นเพลง สเปกตรัม เลือกคุณภาพ • เจ้าของอัปโหลด/แก้ไขได้ — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwMplay) return; window.__rwMplay = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var OK = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/[A-Za-z0-9_,:.\/-]+$/;
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var owner = function () { var C = CU(); return !!(C && C.myRole === 'owner'); };
  /* MP3 สูงสุดจริง 320 kbps • "ต้นฉบับ" = ไฟล์ที่อัปโหลด (WAV/FLAC ไม่ลดคุณภาพ) */
  var Q = [['orig', 'ต้นฉบับ'], ['320', '320 kbps'], ['192', '192 kbps'], ['128', '128 kbps'], ['64', '64 ประหยัดเน็ต']];
  var quality = function () { try { return localStorage.getItem('rw_pl_q') || '320'; } catch (e) { return '320'; } };
  var lib = [], err = '', cur = null, au = null, AC = null, an = null, raf = 0, noCors = false, artist = '', gn = null, swapT = 0;

  function srcFor(t, q) {
    var m = /^(https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/)(?:[^\/]*\/)*?(yuko\/.+?)(\.[a-z0-9]+)?$/.exec(t.url);
    if (!m) return t.url;
    var cut = /\/(so_\d+,du_\d+)\//.exec(t.url), head = m[1] + (cut ? cut[1] + '/' : '');
    return q === 'orig' ? (cut ? t.url : m[1] + m[2]) : head + 'br_' + q + 'k/' + m[2] + '.mp3';
  }
  function el() {
    if (au) return au;
    au = new Audio(); if (!noCors) au.crossOrigin = 'anonymous'; au.preload = 'metadata';
    au.addEventListener('timeupdate', time); au.addEventListener('loadedmetadata', time);
    au.addEventListener('play', sync); au.addEventListener('pause', sync); au.addEventListener('ended', function () { step(1); });
    au.addEventListener('error', function () {
      if (!cur) return;
      if (au.src !== cur.url) { au.src = cur.url; au.play().catch(function () {}); note('คุณภาพนี้เล่นไม่ได้ เล่นไฟล์มาตรฐานแทน'); }
    });
    return au;
  }
  function graph() {
    if (an || noCors) return;
    try {
      var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      AC = AC || new A(); var s = AC.createMediaElementSource(el()); gn = AC.createGain(); an = AC.createAnalyser(); an.fftSize = 128; an.smoothingTimeConstant = 0.78; s.connect(an); an.connect(gn); gn.connect(AC.destination); /* เบาเสียงด้วย gain เพราะ iOS ไม่ให้ปรับ volume */
    } catch (e) { an = null; }
  }
  function fade(to, sec) {
    if (gn && AC) { var g = gn.gain, now = AC.currentTime; g.cancelScheduledValues(now); g.setValueAtTime(g.value, now); g.linearRampToValueAtTime(to, now + sec); return; }
    if (au) au.volume = to;
  }
  /* เปลี่ยนแผ่น: แผ่นเก่าหมุนออก แผ่นใหม่กลิ้งเข้า ประกายโน้ตกระจาย */
  function swapFx(dir) {
    var disc = document.querySelector('#rwMplay .disc'), card = document.querySelector('#rwMplay .card');
    if (!disc || !disc.animate || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    disc.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(' + (-90 * dir) + 'px) rotate(' + (-220 * dir) + 'deg) scale(.5)', opacity: 0, offset: .45 }, { transform: 'translateX(' + (90 * dir) + 'px) rotate(' + (220 * dir) + 'deg) scale(.5)', opacity: 0, offset: .46 }, { transform: 'none', opacity: 1 }], { duration: 620, easing: 'cubic-bezier(.3,.9,.3,1)' });
    card.animate([{ filter: 'brightness(1)' }, { filter: 'brightness(1.6) saturate(1.5)', offset: .45 }, { filter: 'brightness(1)' }], { duration: 620 });
    var r = disc.getBoundingClientRect();
    ['🎵', '✨', '🎶', '💜', '✨', '🎵', '⭐', '🎶'].forEach(function (ic, i) {
      var p = document.createElement('span'); p.textContent = ic; p.style.cssText = 'position:fixed;z-index:9760;pointer-events:none;font-size:18px;left:' + (r.left + r.width / 2) + 'px;top:' + (r.top + r.height / 2) + 'px';
      document.body.appendChild(p); var a = i / 8 * Math.PI * 2;
      p.animate([{ transform: 'translate(0,0) scale(.4)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * 90 + 'px,' + Math.sin(a) * 70 + 'px) scale(1.2)', opacity: 0 }], { duration: 700, delay: 180, fill: 'both' }).onfinish = function () { p.remove(); };
    });
  }
  function play(t, at) {
    clearTimeout(swapT);
    if (au && !au.paused && cur && cur.url !== t.url && at == null) {
      var l = list(), dir = l.findIndex(function (x) { return x.url === t.url; }) >= l.findIndex(function (x) { return x.url === cur.url; }) ? 1 : -1;
      swapFx(dir); fade(0, .28); swapT = setTimeout(function () { start(t); }, 300); return;
    }
    start(t, at);
  }
  function start(t, at) {
    var a = el(); graph(); if (AC && AC.state === 'suspended') AC.resume();
    var same = cur && cur.url === t.url; cur = t;
    if (!same || at != null) { a.src = srcFor(t, quality()); if (at) a.addEventListener('loadedmetadata', function () { try { a.currentTime = at; } catch (e) {} }, { once: true }); }
    if (gn && AC) { gn.gain.cancelScheduledValues(AC.currentTime); gn.gain.setValueAtTime(same ? 1 : 0.001, AC.currentTime); } else a.volume = 1;
    a.play().catch(function () {}); if (!same) fade(1, .45); draw();
  }
  function toggle(t) { if (cur && t && cur.url === t.url && au && !au.paused) au.pause(); else if (t) play(t); }
  function list() { return lib.filter(function (x) { return owner() || (!x.hidden && x.license); }); }
  function step(d) { var l = list(); if (!l.length || !cur) return; var i = l.findIndex(function (x) { return x.url === cur.url; }); play(l[(i + d + l.length) % l.length]); }
  var mm = function (s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
  function note(m) { var n = document.querySelector('#rwMplay [data-note]'); if (n) n.textContent = m; }
  function time() {
    var s = $('rwMplay'); if (!s || !au) return; var d = au.duration || 0, r = s.querySelector('[data-seek]');
    if (r && !r.dataset.drag) r.value = d ? Math.round(au.currentTime / d * 1000) : 0;
    s.querySelector('[data-t]').textContent = mm(au.currentTime); s.querySelector('[data-d]').textContent = mm(d);
  }
  function sync() {
    var s = $('rwMplay'); if (!s) return; var on = !!(au && !au.paused);
    var b = s.querySelector('[data-a="pp"]'); if (b) b.textContent = on ? '❚❚' : '▶';
    var disc = s.querySelector('.disc'); if (disc) disc.classList.toggle('spin', on);
    s.querySelectorAll('.tr').forEach(function (r) { var me = cur && r.dataset.u === cur.url; r.classList.toggle('on', !!me); r.querySelector('.go').textContent = me && on ? '❚❚' : '▶'; });
    if (on && !raf) frame();
  }
  function frame() {
    var cv = document.querySelector('#rwMplay canvas'); if (!cv) { raf = 0; return; }
    var g = cv.getContext('2d'), W = cv.width, H = cv.height, n = 48, data = an ? new Uint8Array(an.frequencyBinCount) : null, on = au && !au.paused, t = Date.now() / 180;
    if (data) an.getByteFrequencyData(data);
    g.clearRect(0, 0, W, H);
    var grad = g.createLinearGradient(0, 0, W, 0); grad.addColorStop(0, '#22d3ee'); grad.addColorStop(0.5, '#a78bfa'); grad.addColorStop(1, '#f472b6'); g.fillStyle = grad;
    for (var i = 0; i < n; i++) {
      var v = data ? data[i] / 255 : on ? 0.25 + 0.35 * Math.abs(Math.sin(t + i * 0.55) * Math.cos(t * 0.6 + i * 0.2)) : 0;
      var h = Math.max(3, v * H * 0.92), x = i * W / n;
      g.fillRect(x + 1.5, (H - h) / 2, W / n - 3, h);
    }
    raf = on ? requestAnimationFrame(frame) : 0;
  }
  var cover = function (x) { return window.rwSongCover ? window.rwSongCover(x) : ''; };
  function draw() {
    var s = $('rwMplay'); if (!s) return; var t = cur, c = t && cover(t);
    s.querySelector('.disc').style.backgroundImage = c ? 'url("' + c + '")' : '';
    s.querySelector('.disc').textContent = c ? '' : '🎵';
    s.querySelector('[data-title]').textContent = t ? t.title : 'แตะเพลงเพื่อเริ่มฟัง';
    s.querySelector('[data-artist]').textContent = t ? [t.artist, t.album, t.year].filter(Boolean).join(' • ') : 'คลังเพลง OFFICIAL';
    note(t && t.copyright ? t.copyright : '');
    var ly = s.querySelector('[data-ly]'); ly.hidden = !(t && t.lyrics); ly.querySelector('div').textContent = (t && t.lyrics) || '';
    var k = s.querySelector('[data-k]').value.trim().toLowerCase(), rows = list().filter(function (x) { return (!artist || same(x.artist, artist)) && (!k || [x.title, x.artist, x.album, x.mood].join(' ').toLowerCase().indexOf(k) >= 0); });
    var sh = s.querySelector('.sh'); sh.classList.toggle('art', !!artist);
    s.querySelector('[data-hd]').textContent = artist ? '🎤 ' + artist + ' • ' + rows.length + ' เพลง' : '🎧 RealWorld Music';
    s.querySelector('[data-back]').hidden = !artist;
    if (artist && !(t && same(t.artist, artist))) { var f = rows[0], fc = f && cover(f); s.querySelector('.disc').style.backgroundImage = fc ? 'url("' + fc + '")' : ''; s.querySelector('.disc').textContent = fc ? '' : '🎤'; s.querySelector('[data-title]').textContent = artist; s.querySelector('[data-artist]').textContent = 'ศิลปินในคลัง OFFICIAL'; }
    s.querySelector('.ls').innerHTML = err ? '<p class="em">' + E(err) + '</p>' : rows.length ? rows.map(function (x) {
      var cv = cover(x);
      return '<div class="tr" data-u="' + E(x.url) + '"><button type="button" class="go" data-a="tr">▶</button><span class="cv"' + (cv ? ' style="background-image:url(&quot;' + E(cv) + '&quot;)"' : '') + '>' + (cv ? '' : '🎵') + '</span><span class="n"><b>' + E(x.title) + '</b><small>' + E((x.artist || '') + (x.hidden ? ' • ซ่อนอยู่' : '') + (x.license ? '' : ' • ⚠️ ยังไม่ระบุสิทธิ์')) + '</small></span>' + (x.id ? '<button type="button" class="mi" data-a="use" title="ใช้ในโพสต์">✍️</button>' : '') + (owner() && x.id ? '<button type="button" class="mi" data-a="ed" title="แก้ไข">✏️</button>' : '') + '</div>';
    }).join('') : '<p class="em">ยังไม่มีเพลงในคลัง</p>';
    sync(); time();
  }
  async function load() {
    var C = CU(); err = '';
    if (!C) { err = 'เข้าสู่ระบบ Cloud เพื่อฟังคลังเพลงค่ะ'; return; }
    try { var s = await C.db.collection('musicLib').orderBy('ts', 'desc').limit(100).get(); lib = s.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }).filter(function (x) { return OK.test(x.url || ''); }); }
    catch (e) { err = 'โหลดคลังเพลงไม่สำเร็จ ลองใหม่อีกครั้งค่ะ'; }
  }
  function close() { clearTimeout(swapT); if (au) au.pause(); cancelAnimationFrame(raf); raf = 0; var s = $('rwMplay'); if (s) s.remove(); }
  function open(url, title) {
    if (!$('rwMplay')) {
      var s = document.createElement('div'); s.id = 'rwMplay';
      s.innerHTML = '<div class="sh"><div class="hd"><button type="button" class="pill" data-a="back" data-back hidden>‹</button><b data-hd>🎧 RealWorld Music</b><span style="flex:1"></span>' + (owner() || window.rwMusicEditor ? '<button type="button" class="pill pri" data-a="up">➕ ลงเพลง</button>' : '') + '<button type="button" class="pill" data-a="x" aria-label="ปิด">✕</button></div>' +
        '<div class="card"><div class="top"><div class="disc">🎵</div><div class="meta"><b data-title></b><small data-artist data-a="artist"></small></div></div><canvas width="600" height="90"></canvas>' +
        '<input type="range" data-seek min="0" max="1000" value="0" aria-label="กรอเพลง"><div class="tm"><span data-t>0:00</span><span data-d>0:00</span></div>' +
        '<div class="ctl"><button type="button" data-a="prev" aria-label="เพลงก่อนหน้า">⏮</button><button type="button" data-a="pp" class="pp" aria-label="เล่นหรือหยุด">▶</button><button type="button" data-a="next" aria-label="เพลงถัดไป">⏭</button></div>' +
        '<div class="ql">' + Q.map(function (q) { return '<button type="button" data-a="q" data-q="' + q[0] + '"' + (quality() === q[0] ? ' class="on"' : '') + '>' + q[1] + '</button>'; }).join('') + '</div><small data-note class="cr"></small><details data-ly hidden><summary>📝 เนื้อเพลง</summary><div></div></details><button type="button" class="rep" data-a="rep">⚖️ แจ้งเพลงละเมิดลิขสิทธิ์</button></div>' +
        '<input type="text" data-k placeholder="ค้นหาเพลง ศิลปิน อัลบั้ม"><div class="ls"></div></div>';
      s.addEventListener('input', function (e) {
        if (e.target.hasAttribute('data-k')) return draw();
        if (e.target.hasAttribute('data-seek')) e.target.dataset.drag = 1;
      });
      s.addEventListener('change', function (e) { if (e.target.hasAttribute('data-seek')) { delete e.target.dataset.drag; if (au && au.duration) au.currentTime = e.target.value / 1000 * au.duration; } });
      s.addEventListener('click', function (e) {
        if (e.target === s) return close();
        var b = e.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a, row = b.closest('.tr'), x = row && lib.concat(cur ? [cur] : []).find(function (m) { return m.url === row.dataset.u; });
        if (a === 'x') close();
        else if (a === 'back') { artist = ''; draw(); }
        else if (a === 'rep') { if (!cur || !cur.id) return note('เลือกเพลงที่ต้องการแจ้งก่อนค่ะ'); if (au) au.pause(); window.openReport({ type: 'song', id: cur.id, uid: '', label: 'เพลง “' + cur.title + '” — ' + (cur.artist || '') }); var d = document.getElementById('repDlg'); if (d) { d.style.zIndex = '9800'; var w = d.querySelector('#repWhy'); [].forEach.call(w.options, function (o) { if (o.text.indexOf('ลิขสิทธิ์') >= 0) o.selected = true; }); } }
        else if (a === 'artist') { if (cur && cur.artist) { artist = cur.artist; s.querySelector('[data-k]').value = ''; draw(); } }
        else if (a === 'tr') toggle(x);
        else if (a === 'pp') { if (cur) toggle(cur); else if (list()[0]) play(list()[0]); }
        else if (a === 'prev') step(-1); else if (a === 'next') step(1);
        else if (a === 'q') { try { localStorage.setItem('rw_pl_q', b.dataset.q); } catch (er) {} s.querySelectorAll('.ql button').forEach(function (y) { y.classList.toggle('on', y === b); }); if (cur) { var at = au.currentTime, was = !au.paused; play(cur, at); if (!was) au.pause(); } }
        else if (a === 'use' && x && window.rwSetPostMusic) { if (au) au.pause(); window.rwPickSegment(x).then(function (v) { if (!v) return; close(); window.rwSetPostMusic(v); showToast('ใส่เพลงในโพสต์แล้ว', 'success'); }); }
        else if (a === 'up' || (a === 'ed' && x)) { if (au) au.pause(); window.rwSongEditor(a === 'up' ? null : x, function () { load().then(draw); }); }
      });
      document.body.appendChild(s);
    }
    var pick = function () { if (!url) return; var t = lib.find(function (x) { return x.url === url; }) || { url: url, title: title || 'เพลง' }; play(t); };
    draw(); if (url) { cur = null; pick(); }
    load().then(function () { if (url && cur) cur = lib.find(function (x) { return x.url === url; }) || cur; draw(); });
  }
  function same(a, b) { var f = function (v) { return String(v || '').trim().toLowerCase(); }; return !!f(a) && f(a) === f(b); }
  function openArtist(name) { artist = name; open(); draw(); }
  window.rwPlayer = { open: function (u, t) { artist = ''; open(u, t); }, close: close, artist: openArtist };

  /* เพลงที่ถูกใช้: แผ่นดิสก์ + ศิลปิน + เครดิตที่มา ตามข้อมูลที่ลงไว้ในคลัง */
  var loadedAt = 0;
  var find = function (url) { return lib.find(function (x) { return x.pid && String(url || '').indexOf(x.pid) >= 0; }); };
  var LIC = { own: 'เพลงของ RealWorld', permission: 'ใช้โดยได้รับอนุญาต', free: 'ปลอดค่าลิขสิทธิ์', cc: 'Creative Commons' };
  function creditHtml(x) {
    var cv = cover(x), link = /^https:\/\/[^\s"<>]+$/.test(x.link || '') ? x.link : '';
    var src = [x.copyright, LIC[x.license]].filter(Boolean).join(' • ') || 'ยังไม่ได้ระบุที่มา';
    return '<span class="d"' + (cv ? ' style="background-image:url(&quot;' + E(cv) + '&quot;)"' : '') + '></span><span class="c"><button type="button" data-art="' + E(x.artist) + '">🎤 ' + E(x.artist || 'ไม่ระบุศิลปิน') + ' ›</button><small>' + E(src) + (link ? ' • <a href="' + E(link) + '" target="_blank" rel="noopener noreferrer">ที่มา</a>' : '') + '</small></span>';
  }
  function decorate() {
    var chips = document.querySelectorAll('.rwMc[data-mc]'), tag = $('svMusic');
    if (!chips.length && !tag) return;
    if (!lib.length) { if (CU() && Date.now() - loadedAt > 60000) { loadedAt = Date.now(); load(); } return; }
    chips.forEach(function (c) {
      var nx = c.nextElementSibling, x = find(c.getAttribute('data-mc'));
      if (!x || (nx && nx.classList.contains('rwCr'))) { if (nx && nx.classList.contains('rwCr')) nx.classList.toggle('pl', /❚/.test(c.textContent)); return; }
      var d = document.createElement('div'); d.className = 'rwCr'; d.innerHTML = creditHtml(x); c.insertAdjacentElement('afterend', d);
    });
    var old = $('svCredit');
    if (!tag) { if (old) old.remove(); return; }
    var title = tag.dataset.t || '', y = lib.find(function (m) { return title.indexOf(m.title) === 0; });
    if (!y) { if (old) old.remove(); return; }
    if (old && old.dataset.t === title) return; if (old) old.remove();
    var e = document.createElement('div'); e.id = 'svCredit'; e.className = 'rwCr pl'; e.dataset.t = title; e.innerHTML = creditHtml(y); tag.parentNode.appendChild(e);
  }
  setInterval(function () { if (!document.hidden) try { decorate(); } catch (er) {} }, 1500);
  window.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.rwCr [data-art]'); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation(); var c = $('btnCloseStoryViewer') || $('svClose'); if (b.closest('#svCredit') && c) c.click(); openArtist(b.dataset.art);
  }, true);
  /* ทุกป้ายเพลงในโพสต์/โน้ต เปิดเครื่องเล่นพร้อมสเปกตรัม */
  window.addEventListener('click', function (e) {
    var c = e.target && e.target.closest && e.target.closest('.rwMc[data-mc]'); if (!c) return;
    e.preventDefault(); e.stopImmediatePropagation(); open(c.getAttribute('data-mc'), c.textContent.replace(/^[▶❚\s]*🎵\s*/, ''));
  }, true);

  var css = document.createElement('style'); css.id = 'rwMplayCss';
  css.textContent = '#rwMplay{position:fixed;inset:0;z-index:9710;background:rgba(2,6,23,.82);display:flex;align-items:flex-end;justify-content:center;color:#fff}@media(min-width:640px){#rwMplay{align-items:center}}' +
    '#rwMplay .sh{width:100%;max-width:480px;height:94dvh;display:flex;flex-direction:column;gap:10px;padding:12px 12px max(env(safe-area-inset-bottom),12px);border-radius:26px 26px 0 0;background:linear-gradient(175deg,#1d1736,#0b0a14 55%);border:1px solid rgba(167,139,250,.28)}@media(min-width:640px){#rwMplay .sh{border-radius:26px;height:min(90dvh,760px)}}' +
    '#rwMplay .hd{display:flex;align-items:center;gap:8px;font-size:15px}#rwMplay .pill{min-height:36px;padding:0 13px;border-radius:99px;background:rgba(255,255,255,.1);font-size:12px;font-weight:800}#rwMplay .pill.pri{background:linear-gradient(135deg,#8b5cf6,#ec4899)}' +
    '#rwMplay .card{flex:none;padding:12px;border-radius:22px;background:linear-gradient(145deg,rgba(139,92,246,.22),rgba(14,165,233,.12),rgba(236,72,153,.18));border:1px solid rgba(255,255,255,.12);box-shadow:0 10px 34px rgba(124,58,237,.25)}' +
    '#rwMplay details{margin-top:6px;font-size:12px}#rwMplay details div{max-height:22dvh;overflow-y:auto;white-space:pre-wrap;color:#e2e8f0;line-height:1.6;margin-top:4px}' +
    '#rwMplay .sh.art .top{flex-direction:column;text-align:center}#rwMplay .sh.art .disc{width:128px;height:128px;font-size:46px;box-shadow:0 0 34px rgba(167,139,250,.55)}#rwMplay .sh.art .meta{align-items:center;max-width:100%}#rwMplay .sh.art .meta b{font-size:19px}#rwMplay [data-artist]{cursor:pointer}#rwMplay [hidden]{display:none}' +
    '.rwCr{display:flex;align-items:center;gap:8px;margin-top:5px;max-width:100%}.rwCr .d{flex:none;width:30px;height:30px;border-radius:99px;background:repeating-radial-gradient(circle,#171427 0 1.5px,#3b3361 1.5px 3px) center/cover;border:2px solid #a78bfa}.rwCr.pl .d{animation:rwMplaySpin 4s linear infinite}.rwCr .c{min-width:0;display:flex;flex-direction:column;align-items:flex-start}.rwCr button{font-size:12px;font-weight:800;color:#c4b5fd;min-height:0!important;padding:0!important;background:transparent!important;border:0!important}.rwCr small{font-size:10px;color:#94a3b8;line-height:1.35}.rwCr a{color:#7dd3fc;text-decoration:underline}#svCredit{position:absolute;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom) + 108px);z-index:20;text-shadow:0 1px 3px #000}' +
    '#rwMplay .rep{display:block;margin-top:6px;font-size:10.5px;color:#94a3b8;text-decoration:underline;min-height:0!important;padding:0!important;background:transparent!important;border:0!important}' +
    '#rwMplay .top{display:flex;gap:12px;align-items:center}#rwMplay .disc{flex:none;width:68px;height:68px;border-radius:99px;display:flex;align-items:center;justify-content:center;font-size:26px;background:repeating-radial-gradient(circle,#171427 0 2px,#2b2546 2px 4px) center/cover;border:3px solid rgba(196,181,253,.7)}#rwMplay .disc.spin{animation:rwMplaySpin 6s linear infinite}@keyframes rwMplaySpin{to{rotate:360deg}}' +
    '#rwMplay .meta{min-width:0;display:flex;flex-direction:column}#rwMplay .meta b,#rwMplay .meta small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rwMplay .meta b{font-size:16px}#rwMplay .meta small{color:#c4b5fd;font-size:12px}' +
    '#rwMplay canvas{width:100%;height:54px;display:block;margin-top:8px}#rwMplay input[type=range]{width:100%;accent-color:#a78bfa;margin-top:4px;-webkit-appearance:auto!important;appearance:auto!important}#rwMplay .tm{display:flex;justify-content:space-between;font-size:10.5px;color:#94a3b8}' +
    '#rwMplay .ctl{display:flex;justify-content:center;align-items:center;gap:22px}#rwMplay .ctl button{width:42px;height:42px;border-radius:99px;font-size:17px}#rwMplay .ctl .pp{width:54px;height:54px;font-size:20px;background:linear-gradient(135deg,#8b5cf6,#ec4899);box-shadow:0 0 22px rgba(236,72,153,.5)}' +
    '#rwMplay .ql{display:flex;gap:5px;overflow-x:auto;margin-top:8px}#rwMplay .ql button{flex:none;padding:5px 10px;border-radius:99px;font-size:10.5px;font-weight:800;background:rgba(255,255,255,.08);color:#cbd5e1}#rwMplay .ql button.on{background:#22d3ee;color:#04222b}#rwMplay .cr{display:block;font-size:10px;color:#94a3b8;margin-top:5px}' +
    '#rwMplay input[type=text]{flex:none;background:#0f0d18;border:1px solid rgba(255,255,255,.14);border-radius:99px;padding:8px 15px;color:#fff}#rwMplay .ls{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain}' +
    '#rwMplay .tr{display:flex;align-items:center;gap:9px;padding:7px;border-radius:15px}#rwMplay .tr.on{background:rgba(139,92,246,.24)}#rwMplay .go{flex:none;width:34px;height:34px;border-radius:99px;background:rgba(255,255,255,.12);font-size:12px}#rwMplay .cv{flex:none;width:40px;height:40px;border-radius:11px;background:#2b2540 center/cover;display:flex;align-items:center;justify-content:center}#rwMplay .n{flex:1;min-width:0}#rwMplay .n b,#rwMplay .n small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rwMplay .n b{font-size:13px}#rwMplay .n small{font-size:11px;color:#94a3b8}#rwMplay .mi{flex:none;width:34px;height:34px;border-radius:99px;background:rgba(255,255,255,.08)}#rwMplay .em{text-align:center;color:#94a3b8;font-size:12px;padding:26px 0}';
  document.head.appendChild(css);
})();
