/* v2.557 เพลงของโน้ต: เปิดโน้ตแล้วเล่นเลย มีแผ่นดิสก์หมุน กดปิด/เปิดเสียงได้ • ปิดหน้าต่างแล้วเสียงค่อยๆ เบาลง
   ใช้ GainNode เพราะ iPhone ปรับ volume ของ <audio> ไม่ได้ */
(function () {
  if (window.rwNoteSong) return;
  var OK = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/[A-Za-z0-9_,:.\/-]+$/, E = function (t) { return escapeHtml(String(t == null ? '' : t)); };
  var AC = null, now = null, off = function () { try { return sessionStorage.getItem('rw_ns_off') === '1'; } catch (e) { return false; } }, setOff = function (v) { try { sessionStorage.setItem('rw_ns_off', v ? '1' : '0'); } catch (e) {} };
  var appMute = function () { try { return !!window.__rwMute || localStorage.getItem('rw_fx_sound') === '0'; } catch (e) { return false; } };
  function make(url) {
    var a = new Audio(), g = null; a.crossOrigin = 'anonymous'; a.loop = true; a.preload = 'auto';
    try { var A = window.AudioContext || window.webkitAudioContext; if (A) { AC = AC || new A(); g = AC.createGain(); g.gain.value = 0; AC.createMediaElementSource(a).connect(g); g.connect((window.rwMix ? window.rwMix.bus(AC, 'music') : AC.destination)); a.__mxB = 1; } } catch (e) { g = null; }
    a.src = url; return { a: a, g: g, t: 0 };
  }
  window.addEventListener('rwaudioreset', function () { var p = now; if (!p || !p.g) return; try { var o = p.a, on = !o.paused, t = o.currentTime; o.pause(); if (p.re) p.re(on, t); } catch (e) {} });
  function ramp(p, to, sec) { if (p.g) { var g = p.g.gain, t = AC.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(to, t + sec); } else { try { p.a.volume = to; } catch (e) {} } }
  function fade(p) { if (!p) return; clearTimeout(p.t); ramp(p, 0, 1.6); setTimeout(function () { p.a.pause(); p.a.src = ''; }, 1700); }
  /* โน้ตเก่าที่ไม่มีลิงก์เพลงติดมา: หาจากชื่อในคลัง */
  async function find(text) {
    var n = String(text || '').replace(/^🎵\s*/, '').replace(/…$/, '').trim().toLowerCase(); if (n.length < 2) return null;
    try { var L = (await window.rwMusicDocs(window.YukoCloud.db)).map(function (d) { return d.data(); }).filter(function (x) { return OK.test(x.url || '') && !x.hidden; }), full = function (x) { return (x.title + (x.artist ? ' — ' + x.artist : '')).toLowerCase(); }; var x = L.find(function (y) { return full(y) === n || String(y.title).toLowerCase() === n; }) || (n.length > 5 && L.find(function (y) { return full(y).indexOf(n) === 0; })); return x ? { url: x.url, title: x.title + (x.artist ? ' — ' + x.artist : '') } : null; } catch (e) { return null; }
  }
  function mount(box, song) {
    if (!box || !song || !OK.test(song.url || '')) return; if (now) { fade(now); now = null; }
    var p = now = make(song.url), want = !off() && !appMute(); box.className = 'rwNs';
    box.innerHTML = '<button type="button" class="ds" data-n="sp" aria-label="เล่นหรือปิดเสียงเพลง"><i>🎵</i></button><span class="tx"><b>' + E(String(song.title || 'เพลง').replace(/^🎵\s*/, '')) + '</b><small></small></span><button type="button" class="sp" data-n="sp"></button><button type="button" class="full" data-n="full" aria-label="ฟังเต็มเพลง">⤢</button>';
    var paint = function () { var on = want && !p.a.paused; box.classList.toggle('on', on); var b = box.querySelector('.sp'), t = on ? '🔊' : '🔇', s = on ? 'กำลังเล่น แตะเพื่อปิดเสียง' : 'แตะเพื่อเปิดเสียง'; if (b.textContent !== t) b.textContent = t; b.setAttribute('aria-label', on ? 'ปิดเสียงเพลง' : 'เปิดเสียงเพลง'); var m = box.querySelector('small'); if (m.textContent !== s) m.textContent = s; };
    var play = function () { if (AC && AC.state !== 'running') AC.resume().catch(function () {}); var r = p.a.play(); ramp(p, .85, .5); if (r && r.catch) r.catch(function () { paint(); }); };
    p.a.addEventListener('play', paint); p.a.addEventListener('pause', paint);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('[data-n]'); if (!b) return; e.preventDefault(); e.stopPropagation();
      if (b.dataset.n === 'full') { want = false; p.a.pause(); if (window.rwPlayer) window.rwPlayer.open(song.url, song.title); return; }
      if (want && !p.a.paused) { want = false; setOff(true); if (p.g) { p.g.gain.cancelScheduledValues(AC.currentTime); p.g.gain.value = 0; } p.a.pause(); } else { want = true; setOff(false); play(); } paint();
    });
    p.re = function (on, t) { var q = make(song.url); p.a = q.a; p.g = q.g; p.a.addEventListener('play', paint); p.a.addEventListener('pause', paint); p.a.addEventListener('loadedmetadata', function () { try { p.a.currentTime = t; } catch (e) {} }, { once: true }); if (on && want) play(); };
    if (want) play(); paint();
    var iv = setInterval(function () { if (box.isConnected) return; clearInterval(iv); if (now === p) now = null; fade(p); }, 120);
  }
  window.rwNoteSong = { mount: mount, find: find };
  var c = document.createElement('style'); c.id = 'rwNsCss'; c.textContent = '.rwNs{display:flex;align-items:center;gap:12px;margin-bottom:12px;padding:10px 12px;border-radius:20px;color:#fff;background:linear-gradient(120deg,#3b1a4a,#1d1740);border:1px solid rgba(244,114,182,.45)}.rwNs .ds{flex:none;width:60px;height:60px;padding:0;border-radius:50%;background:repeating-radial-gradient(circle,#111 0 2px,#2a2540 2px 4px);border:2px solid #f0abfc;display:flex;align-items:center;justify-content:center}.rwNs .ds i{display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;font-style:normal;font-size:14px;background:linear-gradient(135deg,#f472b6,#8b5cf6)}.rwNs.on .ds{animation:rwNsR 5s linear infinite;box-shadow:0 0 18px -2px #f472b6}@keyframes rwNsR{to{transform:rotate(360deg)}}.rwNs .tx{flex:1;min-width:0}.rwNs .tx b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14.5px}.rwNs .tx small{font-size:12px;color:#e9d5ff}.rwNs .sp,.rwNs .full{flex:none;width:44px;height:44px;border-radius:50%;font-size:18px;color:#fff;background:rgba(255,255,255,.14)}@media(prefers-reduced-motion:reduce){.rwNs.on .ds{animation:none}}'; document.head.appendChild(c);
})();
