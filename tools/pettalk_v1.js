/* v2.547 น้องพูดแล้วขยับปาก: เล่นทีละเสียงจนจบ • ปากขยับตามความดังจริงของเสียงพากย์ • สีหน้าตามอารมณ์ของเสียงนั้น
   ไม่มีเสียงพากย์ = เสียงสังเคราะห์ภาษาน้องตามอารมณ์ • ทุกเสียงของน้องต้องผ่าน rwPetTalk.play/babble */
(function () {
  if (window.rwPetTalk) return;
  var au = null, on = false, rec = false, raf = 0, env = {}, moodNow = '', endT = 0;
  var NOTES = { joy: [620, 940, .075, 'triangle', .055], happy: [520, 760, .085, 'triangle', .05], ok: [440, 600, .095, 'sine', .055], eat: [480, 700, .09, 'triangle', .05], sad: [400, 250, .16, 'sine', .055], sulk: [330, 270, .11, 'triangle', .05], angry: [210, 330, .07, 'sawtooth', .032], sick: [300, 360, .15, 'sine', .045], sleep: [230, 190, .24, 'sine', .035] };
  var targets = function () { return Array.from(document.querySelectorAll('#rwPet,#rwPh .pv .rwpv,#rwPf .st .rwpv')); };
  function mouth(v) { targets().forEach(function (el) { el.style.setProperty('--mo', v.toFixed(2)); }); }
  function begin(mood, dur) {
    on = true; moodNow = mood || ''; window.__rwPetTalk = true; var c = window.rwPetCore; if (mood && c && c.S && c.S() && c.express) c.express(mood, Math.max(900, dur * 1000 + 250));
    targets().forEach(function (el) { el.classList.add('talk'); if (!el.querySelector(':scope>.tkw')) el.insertAdjacentHTML('beforeend', '<span class="tkw" aria-hidden="true"><i></i><i></i><i></i><i></i></span>'); });
  }
  function end() { on = false; rec = false; uncap(); moodNow = ''; window.__rwPetTalk = false; cancelAnimationFrame(raf); clearTimeout(endT); document.querySelectorAll('.talk').forEach(function (el) { el.classList.remove('talk'); el.style.removeProperty('--mo'); }); document.querySelectorAll('.tkw').forEach(function (x) { x.remove(); }); }
  /* ความดังทุก 50 มิลลิวินาที: อ่านแยกจากตัวเล่น เสียงจึงไม่มีทางหายเพราะการวัด */
  /* v2.610 ประหยัดทราฟฟิก: เสียงที่ฟังซ้ำเก็บไว้ในเครื่อง (ไม่เกิน 80 เสียง) ครั้งต่อไปไม่ดาวน์โหลดอีก • ครั้งแรกโหลดทางเดียว (เดิมโหลดสองรอบ: เล่น + วัดความดังทำปากขยับ) */
  var V = {}, CN = 'rw-voice-v1', MAXV = 80, seen = {}, saving = new Set(), generation = 0; try { seen = JSON.parse(localStorage.getItem('rw_vc_n') || '{}'); } catch (e) {}
  (async function () { try { var c = await caches.open(CN), K = await c.keys(); if (K.length > MAXV) { for (var j = 0; j < K.length - MAXV; j++) await c.delete(K[j]); K = K.slice(-MAXV); } for (var request of K.slice(-6)) { var version = generation, r = await c.match(request); if (!r) continue; var blob = await r.blob(); if (version === generation) V[request.url] = URL.createObjectURL(blob); } } catch (e) {} })();
  window.addEventListener('rwcacheclear', function () {
    generation++;
    Object.values(V).forEach(function (url) {
      if (au && au.src === url && !au.paused) {
        var release = function () { URL.revokeObjectURL(url); };
        au.addEventListener('ended', release, { once: true });
        au.addEventListener('pause', release, { once: true });
      } else URL.revokeObjectURL(url);
    });
    V = {}; seen = {};
  });
  async function store(url) {
    if (V[url] || !window.caches || saving.has(url)) return;
    saving.add(url);
    var version = generation;
    try {
      var cache = await caches.open(CN), hit = await cache.match(url);
      if (!hit) {
        seen[url] = (seen[url] || 0) + 1;
        var history = Object.keys(seen);
        if (history.length > 300) delete seen[history[0]];
        try { localStorage.setItem('rw_vc_n', JSON.stringify(seen)); } catch (e) {}
        if (seen[url] < 2 || thrifty() || document.hidden) return;
      }
      var response = hit || await fetch(url);
      if (!response.ok) return;
      var blob = await response.clone().blob();
      if (blob.size > 1500000 || version !== generation) return;
      V[url] = URL.createObjectURL(blob);
      if (!hit) {
        await cache.put(url, response);
        var keys = await cache.keys();
        await Promise.all(keys.slice(0, Math.max(0, keys.length - MAXV)).map(function (key) { return cache.delete(key); }));
      }
      var memory = Object.keys(V);
      while (memory.length > 12) {
        var first = memory.shift();
        if (au && au.src === V[first] && !au.paused) continue;
        URL.revokeObjectURL(V[first]); delete V[first];
      }
    } catch (e) {} finally { saving.delete(url); }
  }
  var thrifty = function () { return !!(window.rwSave || (navigator.connection && navigator.connection.saveData)); };
  async function envelope(url) {
    if (env[url]) return env[url]; try { var A = window.rwAudio && window.rwAudio(), b = await (await fetch(url)).arrayBuffer(), d = await A.decodeAudioData(b), ch = d.getChannelData(0), n = Math.floor(d.sampleRate * .05), o = [], mx = .01; for (var i = 0; i < ch.length; i += n) { var s = 0; for (var j = i; j < Math.min(ch.length, i + n); j += 8) s = Math.max(s, Math.abs(ch[j])); o.push(s); mx = Math.max(mx, s); } var ks = Object.keys(env); if (ks.length > 20) delete env[ks[0]]; return env[url] = o.map(function (v) { return v / mx; }); } catch (e) { return null; }
  }
  /* ปิดเสียงน้องทุกหน้าตามค่าที่ผู้ใช้เลือก และเคารพสวิตช์เสียงหลักของระบบ */
  var quiet = function () { try { return localStorage.getItem('rw_pet_quiet') === '1'; } catch (e) { return false; } };
  window.rwPetHush = function () { var voiceOff = false; try { voiceOff = localStorage.getItem('rw_pv_off') === '1'; } catch (e) {} return quiet() || voiceOff || !!window.__rwMute || !!(window.rwFx && !window.rwFx.on('petsnd', true)); };
  function qBtn() { var b = document.getElementById('rwPetQ'); if (!b) return; var q = quiet(); if (b.__q === q) return; b.__q = q; /* เดิมเขียนซ้ำทุก 0.4 วิ ทำให้ทั้งหน้าจัดใหม่ตลอดเวลา */ b.textContent = q ? '🔕 ปิดเสียงอยู่' : '🔊 เสียงน้อง'; b.setAttribute('aria-pressed', String(q)); b.title = q ? 'เสียงน้องบนฟีด: ปิดอยู่' : 'เสียงน้องบนฟีด: เปิดอยู่'; b.setAttribute('aria-label', b.title); b.classList.toggle('off', q); }
  document.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('#rwPetQ')) return; var q = !quiet(); try { localStorage.setItem('rw_pet_quiet', q ? '1' : '0'); } catch (er) {} if (q) window.rwPetTalk.stop(); qBtn(); showToast(q ? 'ปิดเสียงน้องแล้ว จนกว่าจะกดเปิดอีกครั้ง' : 'เปิดเสียงน้องแล้ว 🐾', 'info'); });
  function qMount() { if (document.getElementById('rwPetQ')) return; var r = document.getElementById('btnOpenCreateNote'); if (!r) return; var b = document.createElement('button'); b.type = 'button'; b.id = 'rwPetQ'; b.className = 'rw-nofx'; r.parentNode.insertBefore(b, r); qBtn(); }
  setInterval(qMount, 2500); setTimeout(qMount, 600); setInterval(function () { if (on && window.rwPetHush()) window.rwPetTalk.stop(); qBtn(); }, 400);
  /* ข้อความของเสียงที่กำลังพูด: ลอยเหนือน้องตัวที่เห็นอยู่ จนเสียงจบ (ใช้เมื่อเสียงไม่ได้มาจากบับเบิล) */
  function cap(t) {
    uncap(); if (!t) return; var L = targets().concat(Array.from(document.querySelectorAll('#rwPlay .me .in,#rwBag .doll .me'))).filter(function (e) { var r = e.getBoundingClientRect(); return r.width > 20 && r.bottom > 0 && r.top < innerHeight && getComputedStyle(e).visibility !== 'hidden'; }), e = L[L.length - 1]; if (!e) return; var b = document.getElementById('rwPetBub'); if (b && b.classList.contains('on')) b.className = '';
    var c = document.createElement('div'); c.id = 'rwPetCap'; c.setAttribute('role', 'status'); c.textContent = t; document.body.appendChild(c); var r = e.getBoundingClientRect(), w = c.offsetWidth, h = c.offsetHeight, y = r.top - h - 8; if (y < 54) y = Math.min(innerHeight - h - 12, r.bottom + 8); c.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + 'px'; c.style.top = y + 'px';
  }
  function uncap() { if (window.rwWorks) window.rwWorks.uncredit(); var c = document.getElementById('rwPetCap'); if (c) c.remove(); }
  function play(v, mood, own) {
    if (window.rwPetHush()) { if (on) window.rwPetTalk.stop(); return false; } if (on) return true; /* กำลังพูดอยู่ รอให้จบก่อน */ if (!au) { au = new Audio(); au.__rwK = 'fx'; au.__mxK = 'voice'; au.addEventListener('ended', end); au.addEventListener('pause', function () { if (on && !au.__syn) end(); }); au.addEventListener('error', function () { if (on) end(); }); }
    if (!V[v.u] && own && thrifty()) return false; /* โหมดประหยัด: น้องพูดเองใช้เฉพาะเสียงที่มีในเครื่อง ผู้ใช้กดเองยังฟังได้ทุกเสียง */
    var m = v.m && v.m.length ? (v.m.indexOf(mood) >= 0 ? mood : v.m[0]) : mood, E = null; on = true; rec = true; if (!own) cap(v.t); if (window.rwWorks) window.rwWorks.credit(v); var loc = V[v.u]; if (loc) envelope(loc).then(function (x) { E = x; }); au.src = loc || v.u; au.volume = .9; clearTimeout(endT); endT = setTimeout(end, 17000);
    au.play().then(function () { if (!loc) setTimeout(function () { store(v.u); }, 1500); begin(m, isFinite(au.duration) && au.duration ? au.duration : 3); (function tick() { if (!on) return; var t = au.currentTime, k = E ? E[Math.floor(t / .05)] || 0 : .35 + .65 * Math.abs(Math.sin(t * 13)) * Math.abs(Math.sin(t * 5.3)); mouth(Math.min(1, k)); raf = requestAnimationFrame(tick); })(); }).catch(end); return true;
  }
  function babble(text, mood) {
    if (on || window.rwPetHush()) return; try {
      if (window.__rwMute || document.hidden || (window.rwFx && !window.rwFx.on('petsnd', true)) || localStorage.getItem('rw_pv_off') === '1') return; var A = window.rwAudio && window.rwAudio(); if (!A || A.state !== 'running') return;
      var P = NOTES[mood] || NOTES.ok, n = Math.max(2, Math.min(12, Math.round(String(text).replace(/[^\u0E00-\u0E7Fa-z0-9]/gi, '').length / 3.2))), t0 = A.currentTime + .03, step = P[2] * 1.25, seq = []; if (window.rwPetSnd) window.rwPetSnd();
      for (var i = 0; i < n; i++) { var o = A.createOscillator(), g = A.createGain(), at = t0 + i * step + (i % 4 === 3 ? .05 : 0), f = P[0] + (P[1] - P[0]) * (mood === 'sad' || mood === 'sleep' ? i / n : Math.random()), vol = P[4] * (.7 + Math.random() * .3); o.type = P[3]; o.frequency.setValueAtTime(f, at); o.frequency.exponentialRampToValueAtTime(f * (mood === 'angry' ? .8 : mood === 'sad' ? .86 : 1.16), at + P[2]); g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + .012); g.gain.exponentialRampToValueAtTime(.0001, at + P[2]); o.connect(g); g.connect(A.destination); o.start(at); o.stop(at + P[2] + .02); seq.push([at, at + P[2]]); }
      var last = seq[n - 1][1]; begin('', last - t0); (function tick() { if (!on) return; var t = A.currentTime; if (t >= last) return end(); mouth(seq.some(function (s) { return t >= s[0] && t < s[1]; }) ? .55 + Math.random() * .4 : .1); raf = requestAnimationFrame(tick); })(); clearTimeout(endT); endT = setTimeout(end, (last - t0) * 1000 + 600);
    } catch (e) { end(); }
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden && on) { if (au) au.pause(); end(); } });
  var css = document.createElement('style'); css.id = 'rwTalkCss';
  css.textContent = '#rwPetCap{position:fixed;z-index:2147482600;width:max-content;max-width:min(270px,calc(100vw - 24px));padding:10px 16px;border-radius:22px;font-size:15px;line-height:1.5;text-align:center;color:#fff;background:#2b2e35;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2),0 14px 34px -12px #000;pointer-events:none;overflow-wrap:anywhere;animation:rwCapI .24s cubic-bezier(.2,1.4,.4,1)}@keyframes rwCapI{from{opacity:0;transform:translateY(10px) scale(.85)}}#rwPetQ{flex:none;min-width:42px;min-height:42px;height:42px;border-radius:99px;font-size:12px;line-height:1.2;text-align:center;padding:0 8px;background:rgba(139,92,246,.32);border:1px solid rgba(196,181,253,.5)}#rwPetQ.off{background:rgba(71,85,105,.5);border-color:rgba(148,163,184,.4)}.tkm{display:none}.talk .m{display:none!important}.talk .tkm{display:block!important;transform-box:fill-box;transform-origin:50% 30%;transform:scale(calc(.75 + var(--mo,0)*.35),calc(.18 + var(--mo,0)*1.05))}'
    + '.tkw{position:absolute;right:-2px;top:14%;z-index:6;display:flex;align-items:center;gap:2.5px;height:24px;padding:0 7px;border-radius:99px;background:rgba(15,23,42,.88);border:1px solid rgba(196,181,253,.6);box-shadow:0 0 14px rgba(167,139,250,.6);animation:rwTkIn .22s cubic-bezier(.2,1.5,.4,1)}@keyframes rwTkIn{from{transform:scale(.3);opacity:0}}.tkw i{width:3px;height:16px;border-radius:9px;background:linear-gradient(#67e8f9,#f0abfc);transform:scaleY(calc(.2 + var(--mo,0)*.8));transition:transform .06s linear}.tkw i:nth-child(2){transform:scaleY(calc(.3 + var(--mo,0)*.55))}.tkw i:nth-child(3){transform:scaleY(calc(.15 + var(--mo,0)*.85))}.tkw i:nth-child(4){transform:scaleY(calc(.25 + var(--mo,0)*.4))}';
  document.head.appendChild(css);
  window.rwPetTalk = { real: function () { return on && rec; }, play: play, babble: babble, on: function () { return on; }, mood: function () { return on ? moodNow : ''; }, stop: function () { if (au) au.pause(); end(); } };
})();
