/* v2.444 เสียงเรียกเข้า/แจ้งเตือนเลือกเองได้ + คลังเพลง OFFICIAL (musicLib) — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwSnd) return; window.__rwSnd = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var canEdit = function () { var C = CU(); return !!(C && C.myRole === 'owner'); };
  var OKURL = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/[A-Za-z0-9_,:.\/-]+$/;

  /* [ชื่อ, ชนิดคลื่น, [ความถี่,...], ระยะห่าง, ความยาวโน้ต] */
  var TONES = {
    ring: { classic: ['📞 คลาสสิก', 'sine', [880, 1108, 880, 1108, 0, 880, 1108, 880, 1108], 0.12, 0.11], marimba: ['🪘 มาริมบา', 'triangle', [659, 784, 988, 1319, 988, 784], 0.15, 0.3], sakura: ['🌸 ซากุระ', 'sine', [587, 740, 880, 1175, 880, 740], 0.19, 0.4], arcade: ['🕹️ อาร์เคด', 'square', [523, 659, 784, 1047, 784, 1047], 0.09, 0.08], bell: ['🔔 กระดิ่ง', 'sine', [1568, 1319, 1568, 1319], 0.3, 0.6], dream: ['🌙 ฝันหวาน', 'sine', [392, 494, 587, 784, 988], 0.24, 0.7] },
    note: { pop: ['🫧 ป๊อบ', 'sine', [700, 1400], 0.07, 0.12], chime: ['✨ ระฆังใส', 'triangle', [1047, 1319, 1568], 0.09, 0.35], cat: ['🐱 เหมียว', 'triangle', [784, 1175, 988], 0.1, 0.16], coin: ['🪙 เหรียญ', 'square', [988, 1319], 0.08, 0.18], drop: ['💧 หยดน้ำ', 'sine', [1200, 800], 0.1, 0.14], soft: ['🍃 นุ่มนวล', 'sine', [523, 659], 0.14, 0.4] }
  };
  var AC = null, player = null, loopT = 0;
  function ac() { var A = window.AudioContext || window.webkitAudioContext; if (!A) return null; AC = AC || new A(); if (AC.state === 'suspended') AC.resume(); return AC; }
  document.addEventListener('pointerdown', function once() { try { ac(); } catch (e) {} document.removeEventListener('pointerdown', once, true); }, true);
  function synth(t) {
    var c = ac(); if (!c) return 0; var t0 = c.currentTime + 0.02;
    t[2].forEach(function (f, i) { if (!f) return; var o = c.createOscillator(), g = c.createGain(), at = t0 + i * t[3]; o.type = t[1]; o.frequency.value = f; var v = t[1] === 'square' ? 0.04 : 0.11; g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(v, at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, at + t[4]); o.connect(g); g.connect(c.destination); o.start(at); o.stop(at + t[4] + 0.03); });
    return (t[2].length * t[3] + t[4]) * 1000;
  }
  var sel = function (kind) { return (state.settings && state.settings[kind === 'ring' ? 'ringtone' : 'notifTone']) || (kind === 'ring' ? 'classic' : 'chime'); };
  function stopAll() { clearInterval(loopT); loopT = 0; if (player) { try { player.pause(); } catch (e) {} player = null; } }
  function play(kind, id, loop) {
    stopAll(); if (window.__rwMute) return;
    try {
      if (id.indexOf('url:') === 0) {
        var url = id.slice(4); if (!OKURL.test(url)) return play(kind, kind === 'ring' ? 'classic' : 'chime', loop);
        player = new Audio(url); player.loop = !!loop; player.play().catch(function () { if (loop) { player = null; synthLoop(TONES.ring.classic); } });
        if (!loop) setTimeout(stopAll, kind === 'note' ? 3000 : 12000);
        return;
      }
      var t = TONES[kind][id] || TONES[kind][kind === 'ring' ? 'classic' : 'chime'];
      if (loop) synthLoop(t); else synth(t);
    } catch (e) {}
  }
  function synthLoop(t) { var d = synth(t) || 1500; loopT = setInterval(function () { synth(t); }, d + 900); }
  window.rwRing = { start: function () { play('ring', sel('ring'), true); }, stop: stopAll };
  if (typeof playFriendReqChime === 'function') playFriendReqChime = function () { play('note', sel('note'), false); };

  /* ---------- คลังเพลง OFFICIAL ---------- */
  var LIB = null;
  async function loadLib(force) {
    var C = CU(); if (!C) { LIB = null; return; } if (LIB && !force) return;
    try { var s = await C.db.collection('musicLib').orderBy('ts', 'desc').limit(100).get(); LIB = s.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }).filter(function (x) { return OKURL.test(x.url || ''); }); }
    catch (e) { LIB = { err: e && e.code === 'permission-denied' ? 'ต้องวางกฎ Firestore ชุดใหม่ก่อน (musicLib)' : 'โหลดคลังเพลงไม่สำเร็จ ลองใหม่อีกครั้ง' }; }
  }

  var css = document.createElement('style'); css.id = 'rwSndCss'; css.textContent =
    '#callOverlay{z-index:9900!important}#rwSndSheet{position:fixed;inset:0;z-index:9695;background:rgba(2,6,23,.74);display:flex;align-items:flex-end;justify-content:center}@media(min-width:640px){#rwSndSheet{align-items:center}}' +
    '#rwSndSheet .sh{width:100%;max-width:520px;max-height:88dvh;overflow-y:auto;background:#1b1c22;color:#fff;border-radius:24px 24px 0 0;padding:14px 14px max(env(safe-area-inset-bottom),18px)}@media(min-width:640px){#rwSndSheet .sh{border-radius:24px}}' +
    '#rwSndSheet .tabs{display:flex;gap:6px;margin:10px 0}#rwSndSheet .tabs button{flex:1;min-height:38px;border-radius:99px;background:#33343b;font-size:12px;font-weight:800}#rwSndSheet .tabs button.on{background:#0866FF}' +
    '#rwSndSheet .r{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:14px;background:rgba(255,255,255,.05);margin-top:6px}#rwSndSheet .r.on{outline:2px solid #38bdf8}#rwSndSheet .r .n{flex:1;min-width:0;font-size:13px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rwSndSheet .r small{display:block;font-size:10.5px;color:#94a3b8;font-weight:500}' +
    '#rwSndSheet .b{flex:none;min-width:38px;min-height:36px;padding:0 10px;border-radius:99px;background:#33343b;font-size:12px;font-weight:800;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}#rwSndSheet .b.pri{background:#0866FF}' +
    '#rwSndSheet input[type=text]{width:100%;background:#121318;border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:9px 12px;font-size:14px;color:#fff;margin-top:6px}';
  document.head.appendChild(css);

  var tab = 'ring', delArm = '';
  function setSel(kind, v, label) { if (!state.settings) state.settings = {}; state.settings[kind === 'ring' ? 'ringtone' : 'notifTone'] = v; state.settings[kind === 'ring' ? 'ringtoneName' : 'notifToneName'] = label || ''; try { saveState(); } catch (e) {} showToast(kind === 'ring' ? 'ตั้งเสียงเรียกเข้าแล้ว' : 'ตั้งเสียงแจ้งเตือนแล้ว', 'success'); draw(); }
  function toneRows(kind) {
    var cur = sel(kind);
    var h = Object.keys(TONES[kind]).map(function (k) { return '<div class="r' + (cur === k ? ' on' : '') + '"><span class="n">' + TONES[kind][k][0] + '</span><button type="button" class="b" data-s="try" data-k="' + kind + '" data-id="' + k + '">▶</button><button type="button" class="b pri" data-s="set" data-k="' + kind + '" data-id="' + k + '">' + (cur === k ? '✓' : 'ใช้') + '</button></div>'; }).join('');
    if (cur.indexOf('url:') === 0) h = '<div class="r on"><span class="n">🎵 ' + E((state.settings || {})[kind === 'ring' ? 'ringtoneName' : 'notifToneName'] || 'เพลงจากคลัง') + '<small>จากคลัง OFFICIAL</small></span><button type="button" class="b" data-s="try" data-k="' + kind + '" data-id="' + E(cur) + '">▶</button></div>' + h;
    var perm = typeof Notification === 'undefined' ? 'none' : Notification.permission;
    return h + (perm === 'default' ? '<button type="button" class="b pri" data-s="perm" style="width:100%;margin-top:10px">🔔 อนุญาตให้แจ้งเตือนตอนอยู่เบื้องหลัง</button>' : perm === 'denied' ? '<p style="font-size:11px;color:#fde68a;margin-top:8px">การแจ้งเตือนถูกปิดอยู่ เปิดได้ที่ตั้งค่าของเครื่อง/เบราว์เซอร์</p>' : '');
  }
  function libRows() {
    if (!CU()) return '<p style="font-size:12px;color:#94a3b8;padding:20px 0;text-align:center">เข้าสู่ระบบ Cloud เพื่อฟังคลังเพลงค่ะ</p>';
    var h = canEdit() ? '<div class="r" style="display:block"><div style="font-size:12px;font-weight:800">➕ เพิ่มเพลงเข้าคลัง (ทีมงาน)</div><input type="text" data-f="title" maxlength="80" placeholder="ชื่อเพลง"><input type="text" data-f="artist" maxlength="60" placeholder="ศิลปิน / ที่มา"><label style="display:flex;gap:8px;align-items:center;font-size:11.5px;color:#cbd5e1;margin-top:8px"><input type="checkbox" data-f="ok"> เป็นเพลงของเราหรือได้รับอนุญาตให้ใช้</label><label class="b pri" style="margin-top:8px;width:100%">🎵 เลือกไฟล์เสียง (ไม่เกิน 100MB)<input type="file" data-f="file" accept="audio/*,.mp3,.wav,.flac,.m4a,.aac,.ogg,.opus" style="display:none"></label><div data-f="st" style="font-size:12px;color:#fde68a;margin-top:6px"></div></div>' : '';
    if (!LIB) return h + '<p style="font-size:12px;color:#94a3b8;padding:16px 0;text-align:center">กำลังโหลด…</p>';
    if (LIB.err) return h + '<p style="font-size:12px;color:#fca5a5;padding:12px 0">' + E(LIB.err) + '</p>';
    if (!LIB.length) return h + '<p style="font-size:12px;color:#94a3b8;padding:20px 0;text-align:center">ยังไม่มีเพลงในคลัง</p>';
    return h + LIB.map(function (x) { return '<div class="r" style="flex-wrap:wrap"><span class="n" style="flex-basis:100%">🎵 ' + E(x.title) + '<small>' + E(x.artist || '') + '</small></span><button type="button" class="b" data-s="try" data-k="ring" data-id="url:' + E(x.url) + '">▶ ฟัง</button><button type="button" class="b" data-s="stop">⏹</button><button type="button" class="b" data-s="useRing" data-id="' + E(x.id) + '">📞 เรียกเข้า</button><button type="button" class="b pri" data-s="post" data-id="' + E(x.id) + '">✍️ ใช้ในโพสต์</button>' + (canEdit() ? '<button type="button" class="b" data-s="del" data-id="' + E(x.id) + '">' + (delArm === x.id ? 'ยืนยันลบ' : '🗑️') + '</button>' : '') + '</div>'; }).join('');
  }
  function draw() {
    var s = $('rwSndSheet'); if (!s) return; var sh = s.querySelector('.sh'), y = sh.scrollTop;
    var t = function (k, l) { return '<button type="button" data-s="tab" data-id="' + k + '" class="' + (tab === k ? 'on' : '') + '">' + l + '</button>'; };
    sh.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center"><div style="font-size:16px;font-weight:900">🎵 เพลงและเสียง</div><button type="button" class="b" data-s="close">✕</button></div><div class="tabs">' + t('ring', '📞 เรียกเข้า') + t('note', '🔔 แจ้งเตือน') + t('lib', '🎼 คลังเพลง') + '</div>' + (tab === 'lib' ? libRows() : toneRows(tab));
    sh.scrollTop = y;
  }
  function close() { stopAll(); var s = $('rwSndSheet'); if (s) s.remove(); }
  async function upload(inp) {
    var s = $('rwSndSheet'), q = function (f) { return s.querySelector('[data-f="' + f + '"]'); }, st = function (m) { if (q('st')) q('st').textContent = m; };
    var f = inp.files && inp.files[0]; inp.value = ''; if (!f) return;
    var title = q('title').value.trim() || f.name.replace(/\.[^.]+$/, ''), artist = q('artist').value.trim();
    if (!q('ok').checked) return st('ติ๊กยืนยันสิทธิ์ใช้เพลงก่อนค่ะ');
    if (f.size > 100 * 1024 * 1024) return st('ไฟล์เกิน 100MB');
    var C = CU(); if (!C) return st('ยังไม่ได้เชื่อม Cloud');
    try {
      st('กำลังอัปโหลด 0%');
      var uid = C.user.uid, pid = await cldUploadRaw(f, 'video', 'yuko/audio/' + uid, 'audio,musiclib,u_' + uid, function (p) { st('กำลังอัปโหลด ' + p + '%'); });
      await C.db.collection('musicLib').add({ title: title.slice(0, 80), artist: artist.slice(0, 60), url: 'https://res.cloudinary.com/' + CLD_CLOUD + '/video/upload/f_mp3/' + pid + '.mp3', pid: String(pid), by: uid, ts: Date.now() });
      await loadLib(true); draw(); showToast('เพิ่มเพลงเข้าคลังแล้ว', 'success');
    } catch (e) { st('ไม่สำเร็จ: ' + (e && (e.code === 'permission-denied' ? 'ต้องวางกฎ Firestore ชุดใหม่ก่อน' : e.message) || 'ลองใหม่')); }
  }
  async function useInPost(x) {
    if (window.rwSetPostMusic) { close(); window.rwSetPostMusic(x); return showToast('ใส่เพลงในโพสต์แล้ว พิมพ์หรือแนบรูปแล้วกดโพสต์ได้เลย', 'success'); }
    showToast('กำลังแนบเพลง…', 'info');
    try {
      var blob = await (await fetch(x.url)).blob(), dt = new DataTransfer(); dt.items.add(new File([blob], x.title + '.mp3', { type: 'audio/mpeg' }));
      var inp = $('feedAudioInput'); inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true }));
      close(); switchTab('home'); setTimeout(function () { var c = $('feedComposerInput'); if (c) c.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 200);
    } catch (e) { showToast('แนบเพลงไม่สำเร็จ ลองใหม่อีกครั้ง', 'warn'); }
  }
  function open(start) {
    tab = start || 'ring'; delArm = '';
    if (!$('rwSndSheet')) {
      var s = document.createElement('div'); s.id = 'rwSndSheet'; s.innerHTML = '<div class="sh"></div>';
      s.addEventListener('change', function (e) { if (e.target.getAttribute('data-f') === 'file') upload(e.target); });
      s.addEventListener('click', function (e) {
        if (e.target === s) return close();
        var b = e.target.closest('[data-s]'); if (!b) return; var k = b.dataset.s, id = b.dataset.id, x = Array.isArray(LIB) ? LIB.find(function (m) { return m.id === id; }) : null;
        if (k === 'close') close();
        else if (k === 'tab') { tab = id; stopAll(); draw(); if (id === 'lib') loadLib().then(draw); }
        else if (k === 'try') play(b.dataset.k, id, false);
        else if (k === 'stop') stopAll();
        else if (k === 'set') { play(b.dataset.k, id, false); setSel(b.dataset.k, id); }
        else if (k === 'useRing' && x) setSel('ring', 'url:' + x.url, x.title);
        else if (k === 'post' && x) useInPost(x);
        else if (k === 'del' && x) { if (delArm !== id) { delArm = id; draw(); return; } delArm = ''; CU().db.collection('musicLib').doc(id).delete().then(function () { return loadLib(true); }).then(draw).catch(function () { showToast('ลบไม่สำเร็จ', 'warn'); }); }
        else if (k === 'perm') Notification.requestPermission().then(draw);
      });
      document.body.appendChild(s);
    }
    draw(); if (tab === 'lib') loadLib(true).then(draw);
  }
  window.rwSounds = { open: open };

  function addCard() {
    var ref = document.querySelector('button[data-menu-go="invite"]'); if (!ref || $('rwSndCard')) return;
    var c = document.createElement('button'); c.type = 'button'; c.id = 'rwSndCard'; c.className = ref.className;
    c.innerHTML = '<span style="font-size:22px">🎵</span><span class="block"><span class="block text-sm font-semibold text-white leading-tight">เพลงและเสียง</span><span class="block text-[11px] text-slate-400 leading-tight mt-0.5">เสียงเรียกเข้า • คลังเพลง</span></span>';
    c.addEventListener('click', function () { open(); }); ref.parentNode.appendChild(c);
  }
  addCard(); var rm = renderMenuHub; renderMenuHub = function () { rm.apply(this, arguments); try { addCard(); } catch (e) {} };
  setTimeout(addCard, 1500);
})();
