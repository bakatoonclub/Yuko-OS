/* v2.454 แชตกลุ่ม + ปฏิทินแผนงาน + แชตเพื่อนเลื่อนลงล่าสุดเอง — ฝังใน index.html ก่อน </body>
   groupChats/{gid} + /messages + /events • ปฏิทินส่วนตัว users/{uid}/private/cal_<id> */
(function () {
  if (window.__rwGrp) return; window.__rwGrp = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var uid = function () { var C = CU(); return C ? C.user.uid : ''; };
  var myName = function () { var u = (state.users || []).find(function (x) { return x.id === state.currentUserId; }) || {}; return String(u.displayName || u.username || 'ผู้ใช้').slice(0, 40); };
  var me = function () { return (state.users || []).find(function (x) { return x.id === state.currentUserId; }) || {}; };
  var userOf = function (id) { return (state.users || []).find(function (u) { return u && u.cloudUid === id; }); };
  var two = function (n) { return (n < 10 ? '0' : '') + n; };
  var ymd = function (d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); };
  var OK = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/(image|video)\/upload\//;
  var denied = function (e) { showToast(e && e.code === 'permission-denied' ? 'ทำไม่ได้: ต้องวางกฎ Firestore ชุดใหม่ก่อน หรือไม่มีสิทธิ์' : 'ทำรายการไม่สำเร็จ ลองใหม่อีกครั้งค่ะ', 'warn'); };
  var FV = function () { return window.firebase && firebase.firestore && firebase.firestore.FieldValue; };

  /* ---------- เลื่อนลงข้อความล่าสุด ---------- */
  function sticky(box) {
    if (!box || box.__st) return; box.__st = 1; var until = 0, near = true;
    var down = function () { box.scrollTop = box.scrollHeight; };
    box.__bottom = function () { until = Date.now() + 2500; near = true; down(); requestAnimationFrame(down); [120, 400, 900, 1800].forEach(function (t) { setTimeout(function () { if (Date.now() < until + 300) down(); }, t); }); };
    box.addEventListener('scroll', function () { near = box.scrollHeight - box.scrollTop - box.clientHeight < 120; });
    box.addEventListener('touchstart', function () { until = 0; }, { passive: true });
    ['load', 'loadedmetadata'].forEach(function (k) { box.addEventListener(k, function () { if (near || Date.now() < until) down(); }, true); });
  }
  var dml = $('dmMessagesList'); sticky(dml);
  if (typeof openPrivateChat === 'function') { var op = openPrivateChat; openPrivateChat = function () { var r = op.apply(this, arguments); if (dml) dml.__bottom(); return r; }; }

  var css = document.createElement('style'); css.id = 'rwGrpCss'; css.textContent =
    '#rwGrpBox{border-radius:22px;padding:14px;background:radial-gradient(300px 120px at 100% 0,rgba(167,139,250,.28),transparent 70%),#171a2a;border:1px solid rgba(167,139,250,.3);color:#fff}#rwGrpBox .hd{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}' +
    '.gbt{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:38px;padding:0 14px;border-radius:99px;font-size:12px;font-weight:800;color:#fff;background:rgba(255,255,255,.1);cursor:pointer}.gbt.pri{background:linear-gradient(135deg,#6366f1,#a855f7)}.gbt.bad{background:#7f1d1d}' +
    '.grow{display:flex;gap:10px;align-items:center;width:100%;text-align:left;margin-top:8px;padding:9px;border-radius:16px;background:rgba(255,255,255,.05)}.grow .ic{flex:none;width:44px;height:44px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:23px;background:linear-gradient(135deg,rgba(99,102,241,.6),rgba(236,72,153,.5))}.grow .tx{flex:1;min-width:0}.grow b{display:block;font-size:13px}.grow small{display:block;font-size:11px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.gfull{position:fixed;inset:0;z-index:9400;background:#0d0f18;color:#fff;display:flex;flex-direction:column}.gfull .top{display:flex;gap:8px;align-items:center;padding:max(env(safe-area-inset-top),10px) 12px 10px;border-bottom:1px solid rgba(255,255,255,.1)}.gfull .body{flex:1;overflow-y:auto;padding:10px 12px;width:100%;max-width:760px;margin:0 auto}.gfull .ft{display:flex;gap:6px;align-items:center;padding:8px 10px max(env(safe-area-inset-bottom),8px);width:100%;max-width:760px;margin:0 auto}' +
    '.gfull .ft input[type=text]{flex:1;min-width:0;height:42px;border-radius:99px;padding:0 14px;background:rgba(255,255,255,.1);color:#fff;font-size:16px;border:0}.gm{margin-top:8px;max-width:84%}.gm.me{margin-left:auto;text-align:right}.gm .nm{font-size:10.5px;color:#c7d2fe;margin:0 4px 2px}.gm .bb{display:inline-block;text-align:left;padding:8px 12px;border-radius:17px;background:rgba(255,255,255,.1);font-size:14px;white-space:pre-wrap;word-break:break-word}.gm.me .bb{background:linear-gradient(135deg,#6366f1,#8b5cf6)}.gm small{display:block;font-size:9.5px;color:#64748b;margin:2px 4px 0}' +
    '.gsh{position:fixed;inset:0;z-index:9500;background:rgba(2,6,23,.75);display:flex;align-items:flex-end;justify-content:center}@media(min-width:640px){.gsh{align-items:center}}.gsh .sh{width:100%;max-width:500px;max-height:90dvh;overflow-y:auto;background:#1b1c26;color:#fff;border-radius:24px 24px 0 0;padding:14px 14px max(env(safe-area-inset-bottom),18px)}@media(min-width:640px){.gsh .sh{border-radius:24px}}' +
    '.gsh input[type=text],.gsh input[type=date],.gsh input[type=time],.gsh textarea{width:100%;background:#111320;border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:9px 12px;font-size:16px;color:#fff;margin-top:8px;color-scheme:dark}' +
    '.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:8px;text-align:center}.cal i{font-style:normal;font-size:10px;color:#94a3b8;font-weight:800}.cal button{aspect-ratio:1;border-radius:12px;font-size:12.5px;font-weight:700;background:rgba(255,255,255,.04);position:relative;color:#fff}.cal button.td{border:1px solid #38bdf8}.cal button.on{background:linear-gradient(135deg,#6366f1,#a855f7)}.cal button.ev:after{content:"";position:absolute;left:50%;bottom:4px;width:6px;height:6px;margin-left:-3px;border-radius:99px;background:#fbbf24}.cev{margin-top:8px;padding:10px 12px;border-radius:16px;background:rgba(255,255,255,.06);border-left:4px solid #a78bfa;font-size:12.5px}';
  document.head.appendChild(css);


  /* เพื่อนอ่านแล้ว → เสียง "ปิ๊ง" + ป้าย (รวมหลายข้อความเป็นครั้งเดียว) */
  var lastPing = 0, AC = null;
  window.rwReadPing = function (peer, msg) {
    if (document.hidden || Date.now() - (msg.ts || 0) > 86400000 || Date.now() - lastPing < 4000) return; lastPing = Date.now();
    try {
      if (!window.__rwMute) { var A = window.AudioContext || window.webkitAudioContext; if (A) { AC = AC || new A(); if (AC.state === 'suspended') AC.resume(); var t = AC.currentTime + 0.01; [1175, 1568].forEach(function (f, i) { var o = AC.createOscillator(), g = AC.createGain(), at = t + i * 0.09; o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.07, at + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.22); o.connect(g); g.connect(AC.destination); o.start(at); o.stop(at + 0.25); }); } }
      var n = (peer && (peer.displayName || peer.username)) || 'เพื่อน';
      var el = document.createElement('div'); el.textContent = '👀 ' + n + ' อ่านแล้ว';
      el.style.cssText = 'position:fixed;z-index:9850;left:50%;top:calc(env(safe-area-inset-top,0px) + 64px);translate:-50% 0;padding:7px 14px;border-radius:99px;background:rgba(56,189,248,.95);color:#04121f;font-size:12.5px;font-weight:900;box-shadow:0 8px 20px rgba(0,0,0,.4);pointer-events:none';
      document.body.appendChild(el); if (el.animate) el.animate([{ opacity: 0, scale: '.6' }, { opacity: 1, scale: '1.06', offset: 0.12 }, { opacity: 1, scale: '1', offset: 0.85 }, { opacity: 0, scale: '.9' }], { duration: 2200 }); setTimeout(function () { el.remove(); }, 2200);
    } catch (e) {}
  };

  var groups = [], unG = null, unUid = '';
  function listen() {
    var C = CU(); if (!C || unUid === C.user.uid) return; unUid = C.user.uid; if (unG) { try { unG(); } catch (e) {} }
    unG = C.db.collection('groupChats').where('mem', 'array-contains', C.user.uid).onSnapshot(function (s) {
      var seen = {}; try { seen = JSON.parse(localStorage.getItem('rw_gc_seen') || '{}'); } catch (e) {}
      groups = s.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }).sort(function (a, b) { return (b.lastTs || b.ts) - (a.lastTs || a.ts); });
      groups.forEach(function (g) { if (g.lastTs && g.lastFrom !== uid() && g.lastTs > (seen[g.id] || 0) && Date.now() - g.lastTs < 120000 && (!open || open.id !== g.id) && !muted(g.id) && window.rwUiNotice) window.rwUiNotice({ key: 'gc' + g.id + g.lastTs, kind: 'tag', title: g.ic + ' ' + g.name, body: g.lastText || 'ข้อความใหม่', action: function () { openGroup(g.id); } }); });
      drawBox();
    }, function () { unUid = ''; });
  }
  function drawBox() {
    var tab = $('tab-friends-chat'); if (!tab) return; var box = $('rwGrpBox');
    if (!box) { box = document.createElement('div'); box.id = 'rwGrpBox'; tab.insertBefore(box, tab.children[1] || null); box.addEventListener('click', function (e) { var b = e.target.closest('[data-g]'); if (!b) return; if (b.dataset.g === 'new') create(); else if (b.dataset.g === 'cal') calendar(null); else openGroup(b.dataset.g); }); }
    var h = '<div class="hd"><b style="font-size:15px">👥 กลุ่มแชต</b><span style="display:flex;gap:6px"><button type="button" class="gbt" data-g="cal">📅 ปฏิทิน</button><button type="button" class="gbt pri" data-g="new">＋ สร้างกลุ่ม</button></span></div>' +
      (groups.length ? groups.map(function (g) { return '<button type="button" class="grow" data-g="' + E(g.id) + '"><span class="ic">' + E(g.ic) + '</span><span class="tx"><b>' + E(g.name) + '</b><small>' + E(g.lastText || g.mem.length + ' คน') + '</small></span></button>'; }).join('') : '<p style="font-size:11.5px;color:#94a3b8;margin-top:8px">ยังไม่มีกลุ่ม สร้างกลุ่มแล้วชวนเพื่อนมาคุยและวางแผนด้วยกัน</p>');
    if (box.__h !== h) { box.innerHTML = h; box.__h = h; }
  }

  function sheet(html, onClick) {
    var old = $('rwGSheet'); if (old) old.remove();
    var b = document.createElement('div'); b.className = 'gsh'; b.id = 'rwGSheet'; b.innerHTML = '<div class="sh">' + html + '</div>';
    b.addEventListener('click', function (e) { if (e.target === b || e.target.closest('[data-x]')) return b.remove(); if (onClick) onClick(e, b); });
    document.body.appendChild(b); return b;
  }
  function friends() { return (me().friends || []).map(function (id) { return (state.users || []).find(function (u) { return u.id === id; }); }).filter(function (u) { return u && u.cloudUid; }); }
  var avOf = function (u, name) { return (u && u.avatar) || makeInitialsAvatar(name || (u && (u.displayName || u.username)) || 'สมาชิก'); };
  function pickRows(list) { return list.length ? '<input type="text" data-find placeholder="🔎 ค้นหาเพื่อน"><div class="gpick">' + list.map(function (u) { var n = u.displayName || u.username; return '<label class="gp"><input type="checkbox" value="' + E(u.cloudUid) + '"><img src="' + E(avOf(u)) + '" alt=""><span>' + E(n) + '</span></label>'; }).join('') + '</div><div class="gcount" data-count>ยังไม่ได้เลือกใคร</div>' : '<p style="font-size:12px;color:#94a3b8;margin-top:10px">ยังไม่มีเพื่อนที่เชื่อม Cloud ให้เชิญ</p>'; }
  function wirePick(el) {
    el.addEventListener('input', function (e) { if (!e.target.hasAttribute('data-find')) return; var k = e.target.value.trim().toLowerCase(); el.querySelectorAll('.gp').forEach(function (r) { r.hidden = !!k && r.textContent.toLowerCase().indexOf(k) < 0; }); });
    el.addEventListener('change', function () { var n = el.querySelectorAll('.gp input:checked').length, c = el.querySelector('[data-count]'); if (c) c.textContent = n ? 'เลือกแล้ว ' + n + ' คน' : 'ยังไม่ได้เลือกใคร'; });
  }
  async function invite(gid, ids) { var fail = 0; for (var i = 0; i < ids.length; i++) { try { await CU().db.collection('groupChats').doc(gid).update({ mem: FV().arrayUnion(ids[i]) }); } catch (e) { fail++; } } if (fail) showToast('เชิญไม่ได้ ' + fail + ' คน (ต้องเป็นเพื่อนกันบน Cloud)', 'warn'); }
  function create() {
    if (!CU()) return showToast('เข้าสู่ระบบ Cloud ก่อนค่ะ', 'warn');
    var ic = '💜';
    var el = sheet('<b style="font-size:16px">＋ สร้างกลุ่มแชต</b><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">' + ['💜', '🔥', '🎮', '🎵', '🍜', '📚', '✈️', '🐾'].map(function (x) { return '<button type="button" class="gbt' + (x === ic ? ' pri' : '') + '" data-ic="' + x + '">' + x + '</button>'; }).join('') + '</div><input type="text" maxlength="30" placeholder="ชื่อกลุ่ม"><div style="font-size:12px;font-weight:800;margin-top:10px">เชิญเพื่อน</div>' + pickRows(friends()) + '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button type="button" class="gbt" data-x>ยกเลิก</button><button type="button" class="gbt pri" data-ok>สร้างกลุ่ม</button></div>', async function (e) {
      var i = e.target.closest('[data-ic]'); if (i) { ic = i.dataset.ic; el.querySelectorAll('[data-ic]').forEach(function (b) { b.classList.toggle('pri', b === i); }); return; }
      var ok = e.target.closest('[data-ok]'); if (!ok) return; var name = el.querySelector('input[type=text]').value.trim(); if (name.length < 2) return showToast('ตั้งชื่อกลุ่มอย่างน้อย 2 ตัวอักษรค่ะ', 'warn'); ok.disabled = true;
      var ids = Array.from(el.querySelectorAll('.gp input:checked')).map(function (c) { return c.value; }).slice(0, 29);
      try { var ref = CU().db.collection('groupChats').doc(); await ref.set({ name: name, ic: ic, owner: uid(), mem: [uid()], ts: Date.now() }); await invite(ref.id, ids); el.remove(); openGroup(ref.id, { id: ref.id, name: name, ic: ic, owner: uid(), mem: [uid()].concat(ids) }); }
      catch (err) { ok.disabled = false; denied(err); }
    });
    wirePick(el);
  }

  var open = null;
  var STK = ['😂', '🥰', '😎', '😭', '😡', '👍', '🙏', '🎉', '🔥', '💜', '🐱', '🍜'], RXS = ['❤️', '👍', '😂', '😮', '😢', '🔥'];
  var muted = function (id) { try { return !!JSON.parse(localStorage.getItem('rw_gc_mute') || '{}')[id]; } catch (e) { return false; } };
  var setMute = function (id, v) { try { var m = JSON.parse(localStorage.getItem('rw_gc_mute') || '{}'); if (v) m[id] = 1; else delete m[id]; localStorage.setItem('rw_gc_mute', JSON.stringify(m)); } catch (e) {} };
  var preview = function (m) { return m.st ? 'สติกเกอร์ ' + m.text : m.text || (m.mkind === 'audio' ? '🎤 ข้อความเสียง' : m.mkind === 'video' ? '🎬 วิดีโอ' : '📷 รูปภาพ'); };
  var gname = function (m) { var u = userOf(m.from); return m.from === uid() ? myName() : (u && u.displayName) || m.fn || 'สมาชิก'; };
  function closeGroup() { if (!open) return; try { open.un && open.un(); open.unG && open.unG(); } catch (e) {} open.el.remove(); open = null; }
  function msgHtml(x) {
    var m = x.m, mine = m.from === uid(), body = '';
    if (m.ref) body += '<div class="gq"><b>' + E(m.ref.n) + '</b>' + E(m.ref.t) + '</div>';
    body += m.st ? '<span class="gstk">' + E(m.text) + '</span>' : E(m.text || '').replace(/https?:\/\/[^\s<]+/g, function (u) { return '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + u + '</a>'; });
    if (m.murl && OK.test(m.murl)) body += m.mkind === 'audio' ? ((window.rwAudio && window.rwAudio.bubble(m.murl, m.dur, m.peaks)) || '') : m.mkind === 'video' ? '<video class="wcm-img" src="' + E(m.murl) + '" controls playsinline preload="metadata"></video>' : '<img class="wcm-img" src="' + E(m.murl) + '" data-wcimg="' + E(m.murl) + '" alt="">';
    var cnt = {}; Object.keys(m.rx || {}).forEach(function (k) { cnt[m.rx[k]] = (cnt[m.rx[k]] || 0) + 1; });
    var rx = Object.keys(cnt).map(function (k) { return '<span>' + E(k) + (cnt[k] > 1 ? ' ' + cnt[k] : '') + '</span>'; }).join('');
    return '<div class="gm' + (mine ? ' me' : '') + '" data-mid="' + E(x.id) + '">' + (mine ? '' : '<div class="nm"><img src="' + E(avOf(userOf(m.from), gname(m))) + '" alt="">' + E(gname(m)) + '</div>') + '<div class="bb' + (m.st ? ' st' : '') + '">' + body + '</div>' + (rx ? '<div class="grx">' + rx + '</div>' : '') + '<small>' + new Date(m.ts).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', hour12: false }) + (m.edited ? ' • แก้แล้ว' : '') + '</small></div>';
  }
  function draw() {
    if (!open) return; var list = open.el.querySelector('[data-list]'), rows = open.rows, k = open.find.toLowerCase();
    if (k) rows = rows.filter(function (x) { return String(x.m.text || '').toLowerCase().indexOf(k) >= 0; });
    var read = (open.g.read || {}), last = open.rows[open.rows.length - 1], seen = last && last.m.from === uid() ? Object.keys(read).filter(function (id) { return id !== uid() && read[id] >= last.m.ts; }).length : 0;
    var h = rows.length ? rows.map(msgHtml).join('') + (seen && !k ? '<div class="gseen">อ่านแล้ว ' + seen + ' คน</div>' : '') : '<p style="text-align:center;color:#94a3b8;font-size:12px;margin-top:30px">' + (k ? 'ไม่พบข้อความ' : 'ทักทายกลุ่มกันเลย 👋') + '</p>';
    if (list.__h === h) return; list.innerHTML = h; list.__h = h; list.__bottom();
  }
  function markRead() {
    if (!open || document.hidden) return; var last = open.rows[open.rows.length - 1]; if (!last) return;
    try { var seen = JSON.parse(localStorage.getItem('rw_gc_seen') || '{}'); seen[open.id] = Date.now(); localStorage.setItem('rw_gc_seen', JSON.stringify(seen)); } catch (e) {}
    if (last.m.from === uid() || ((open.g.read || {})[uid()] || 0) >= last.m.ts) return;
    var p = {}; p['read.' + uid()] = Date.now(); open.g.read = Object.assign({}, open.g.read); open.g.read[uid()] = Date.now();
    CU().db.collection('groupChats').doc(open.id).update(p).catch(function () {});
  }
  function openGroup(gid, g0) {
    var g = groups.find(function (x) { return x.id === gid; }) || g0; if (!g || !CU()) return; closeGroup();
    var el = document.createElement('div'); el.className = 'gfull';
    el.innerHTML = '<div class="top"><button type="button" class="gbt" data-a="back">‹</button><button type="button" data-a="info" style="flex:1;min-width:0;text-align:left;color:#fff"><b data-title style="display:block;font-size:15px">' + E(g.ic) + ' ' + E(g.name) + '</b><small style="color:#94a3b8">' + g.mem.length + ' คน • แตะดูเมนูกลุ่ม</small></button><button type="button" class="gbt" data-a="cal">📅</button><button type="button" class="gbt" data-a="info">☰</button></div>' +
      '<div class="body" data-list><p style="text-align:center;color:#94a3b8;font-size:12px;margin-top:30px">กำลังโหลด…</p></div><div class="gbar" data-reply hidden></div><div class="gstks" hidden>' + STK.map(function (x) { return '<button type="button" data-a="stk">' + x + '</button>'; }).join('') + '</div>' +
      '<div class="ft"><button type="button" class="gbt" data-a="img" aria-label="แนบรูป วิดีโอ หรือเสียง">📎</button><button type="button" class="gbt" data-a="stks" aria-label="สติกเกอร์">😊</button><input type="file" accept="image/*,video/*,audio/*" hidden><input type="text" maxlength="1000" placeholder="พิมพ์ข้อความ…" enterkeyhint="send"><button type="button" class="gbt" data-a="mic" aria-label="อัดเสียง">🎤</button><button type="button" class="gbt pri" data-a="send">ส่ง</button></div>';
    document.body.appendChild(el); var list = el.querySelector('[data-list]'); sticky(list); list.__bottom();
    open = { id: gid, el: el, g: g, rows: [], find: '', reply: null, edit: null, un: null, unG: null };
    var col = CU().db.collection('groupChats').doc(gid);
    open.un = col.collection('messages').orderBy('ts', 'desc').limit(120).onSnapshot(function (s) {
      if (!open || open.id !== gid) return;
      open.rows = s.docs.map(function (d) { return { id: d.id, m: d.data() }; }).reverse(); draw(); markRead();
    }, function (e) { list.innerHTML = '<p style="text-align:center;color:#fca5a5;font-size:12px">โหลดไม่ได้</p>'; denied(e); });
    try { open.unG = col.onSnapshot(function (d) { if (!open || open.id !== gid || !d.exists) return; open.g = Object.assign({ id: gid }, d.data()); el.querySelector('[data-title]').textContent = open.g.ic + ' ' + open.g.name; draw(); }, function () {}); } catch (e) {}
    var inp = el.querySelector('.ft input[type=text]'), file = el.querySelector('input[type=file]'), bar = el.querySelector('[data-reply]');
    var clearBar = function () { open.reply = null; open.edit = null; bar.hidden = true; };
    async function send(extra, text) {
      var body = Object.assign({ from: uid(), fn: myName(), text: String(text || '').slice(0, 1000), ts: Date.now() }, extra || {});
      if (open && open.reply) { body.ref = open.reply; clearBar(); }
      await col.collection('messages').add(body);
      col.update({ lastTs: body.ts, lastFrom: body.from, lastText: (body.fn + ': ' + preview(body)).slice(0, 80) }).catch(function () {});
    }
    function sendText() {
      var t = inp.value.trim(); if (!t) return; inp.value = '';
      var back = function (e) { inp.value = t; denied(e); };
      if (open.edit) { var id = open.edit; clearBar(); return col.collection('messages').doc(id).update({ text: t.slice(0, 1000), edited: true }).catch(back); }
      send(null, t).catch(back);
    }
    async function sendFile(kind, blob, dur, peaks) {
      try {
        if (blob.size > 50 * 1048576) return showToast('ไฟล์เกิน 50MB', 'warn');
        showToast('กำลังส่ง…', 'info'); var rt = kind === 'image' ? 'image' : 'video', pid = await cldUploadRaw(blob, rt, 'yuko/chat/' + uid(), 'chat,u_' + uid()), base = 'https://res.cloudinary.com/' + CLD_CLOUD + '/' + rt + '/upload/';
        var x = { murl: kind === 'image' ? base + 'q_auto,f_auto,w_1280,c_limit/' + pid : kind === 'video' ? base + 'q_auto,w_720,c_limit/' + pid + '.mp4' : base + 'f_mp3,br_160k/' + pid + '.mp3', mkind: kind }; if (kind === 'audio') { x.dur = Math.round(dur || 0); x.peaks = peaks || ''; } await send(x, '');
      } catch (e) { denied(e); }
    }
    function msgMenu(x) {
      var m = x.m, mine = m.from === uid();
      var sh = sheet('<div style="display:flex;justify-content:space-between">' + RXS.map(function (r) { return '<button type="button" class="gbt" style="font-size:20px" data-rx="' + r + '">' + r + '</button>'; }).join('') + '</div><button type="button" class="grow" data-m="reply">↩️ ตอบกลับ</button>' + (m.text && !m.st ? '<button type="button" class="grow" data-m="copy">📋 คัดลอก</button>' : '') + (mine && m.text && !m.st ? '<button type="button" class="grow" data-m="edit">✏️ แก้ไข</button>' : '') + (mine ? '<button type="button" class="grow" data-m="del" style="color:#fca5a5">🗑️ ลบข้อความ</button>' : ''), function (e) {
        var r = e.target.closest('[data-rx]'); if (r) { react(x, r.dataset.rx); return sh.remove(); }
        var b = e.target.closest('[data-m]'); if (!b) return; var k = b.dataset.m;
        if (k === 'reply') { open.edit = null; open.reply = { n: String(gname(m)).slice(0, 40), t: String(preview(m)).slice(0, 80) }; bar.hidden = false; bar.innerHTML = '<span>↩️ <b>' + E(open.reply.n) + '</b> ' + E(open.reply.t) + '</span><button type="button" data-a="cancel">✕</button>'; inp.focus(); }
        else if (k === 'edit') { open.reply = null; open.edit = x.id; inp.value = m.text; bar.hidden = false; bar.innerHTML = '<span>✏️ กำลังแก้ข้อความ</span><button type="button" data-a="cancel">✕</button>'; inp.focus(); }
        else if (k === 'copy') { try { navigator.clipboard.writeText(m.text); showToast('คัดลอกแล้ว', 'success'); } catch (er) {} }
        else if (k === 'del') col.collection('messages').doc(x.id).delete().catch(denied);
        sh.remove();
      });
    }
    function react(x, r) {
      var p = {}; p['rx.' + uid()] = (x.m.rx || {})[uid()] === r ? FV().delete() : r;
      col.collection('messages').doc(x.id).update(p).catch(denied);
    }
    var tapAt = 0, tapId = '', tapT = 0;
    list.addEventListener('click', function (e) {
      if (e.target.closest('a,video,audio,[data-wcimg],button,canvas')) return;
      var box = e.target.closest('.bb'); if (!box) return; var id = box.parentNode.dataset.mid, x = open.rows.find(function (y) { return y.id === id; }); if (!x) return;
      if (tapId === id && Date.now() - tapAt < 320) { clearTimeout(tapT); tapId = ''; return react(x, '❤️'); }
      tapId = id; tapAt = Date.now(); tapT = setTimeout(function () { msgMenu(x); }, 330);
    });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) sendText(); });
    file.addEventListener('change', async function () {
      var f = file.files && file.files[0]; file.value = ''; if (!f) return;
      if (/^video\//.test(f.type)) return sendFile('video', f); if (/^audio\//.test(f.type)) return sendFile('audio', f);
      try { var c = await compressImageToMedia(f, 1280, 0.8); sendFile('image', await (await fetch(c.dataUrl)).blob()); } catch (e) { showToast('อ่านรูปไม่สำเร็จค่ะ', 'warn'); }
    });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a;
      if (a === 'back') closeGroup(); else if (a === 'send') sendText(); else if (a === 'img') file.click();
      else if (a === 'stks') el.querySelector('.gstks').hidden = !el.querySelector('.gstks').hidden;
      else if (a === 'stk') { el.querySelector('.gstks').hidden = true; send({ st: true }, b.textContent).catch(denied); }
      else if (a === 'cancel') { if (open.edit) inp.value = ''; clearBar(); }
      else if (a === 'mic') { if (window.rwAudio) window.rwAudio.record(el.querySelector('.ft'), function (blob, peaks, dur) { sendFile('audio', blob, dur, peaks); }); }
      else if (a === 'cal') calendar(open.g); else if (a === 'info') info();
    });
  }
  function info() {
    var g = open.g, own = g.owner === uid(), id0 = open.id;
    var rows = g.mem.map(function (id) { var u = userOf(id), n = id === uid() ? myName() + ' (คุณ)' : (u && u.displayName) || 'สมาชิก'; return '<div class="grow"><img class="gav" src="' + E(avOf(u, n)) + '" alt=""><span class="tx"><b>' + E(n) + (id === g.owner ? ' 👑' : '') + '</b></span>' + (own && id !== uid() ? '<button type="button" class="gbt bad" data-rm="' + E(id) + '">เอาออก</button>' : '') + '</div>'; }).join('');
    var add = own ? friends().filter(function (u) { return g.mem.indexOf(u.cloudUid) < 0; }) : [];
    var tile = function (k, i, t) { return '<button type="button" class="gtile" data-t="' + k + '"><i>' + i + '</i>' + t + '</button>'; };
    var el = sheet('<div style="text-align:center"><div style="font-size:40px">' + E(g.ic) + '</div><b style="font-size:17px">' + E(g.name) + '</b><div style="font-size:11.5px;color:#94a3b8">สมาชิก ' + g.mem.length + ' คน</div></div>' +
      '<div class="gtiles">' + tile('cal', '📅', 'แผนงาน') + tile('media', '🖼️', 'รูปและคลิป') + tile('find', '🔎', 'ค้นหา') + tile('mute', muted(g.id) ? '🔕' : '🔔', muted(g.id) ? 'ปิดเสียงอยู่' : 'แจ้งเตือน') + (own ? tile('edit', '✏️', 'ชื่อกลุ่ม') : '') + '</div><div data-pane></div>' +
      '<div style="font-size:12px;font-weight:800;margin-top:12px">สมาชิก</div>' + rows + (add.length ? '<div style="font-size:12px;font-weight:800;margin-top:12px">เชิญเพิ่ม</div>' + pickRows(add) + '<button type="button" class="gbt pri" data-add style="width:100%;margin-top:8px">เชิญ</button>' : '') + '<div style="display:flex;gap:8px;margin-top:12px"><button type="button" class="gbt bad" data-leave style="flex:1">' + (own ? 'ลบกลุ่ม' : 'ออกจากกลุ่ม') + '</button><button type="button" class="gbt" data-x style="flex:1">ปิด</button></div>', async function (e) {
      try {
        var ref = CU().db.collection('groupChats').doc(id0), rm = e.target.closest('[data-rm]'), pane = el.querySelector('[data-pane]'), t = e.target.closest('[data-t]');
        if (t) {
          var k = t.dataset.t;
          if (k === 'cal') { el.remove(); calendar(g); }
          else if (k === 'mute') { setMute(id0, !muted(id0)); el.remove(); info(); }
          else if (k === 'media') { var ms = open.rows.filter(function (x) { return x.m.murl && OK.test(x.m.murl) && x.m.mkind !== 'audio'; }).reverse(); pane.innerHTML = ms.length ? '<div class="ggal">' + ms.map(function (x) { return x.m.mkind === 'video' ? '<video src="' + E(x.m.murl) + '" controls playsinline preload="metadata"></video>' : '<img src="' + E(x.m.murl) + '" data-wcimg="' + E(x.m.murl) + '" alt="" loading="lazy">'; }).join('') + '</div>' : '<p style="font-size:12px;color:#94a3b8;margin-top:8px">ยังไม่มีรูปหรือคลิป</p>'; }
          else if (k === 'find') { pane.innerHTML = '<input type="text" data-q placeholder="พิมพ์คำที่ต้องการหา"><button type="button" class="gbt pri" data-go style="margin-top:6px">ค้นหาในแชต</button>'; }
          else if (k === 'edit') { pane.innerHTML = '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">' + ['💜', '🔥', '🎮', '🎵', '🍜', '📚', '✈️', '🐾'].map(function (x) { return '<button type="button" class="gbt' + (x === g.ic ? ' pri' : '') + '" data-ic="' + x + '">' + x + '</button>'; }).join('') + '</div><input type="text" data-nm maxlength="30" value="' + E(g.name) + '"><button type="button" class="gbt pri" data-save style="margin-top:6px">บันทึก</button>'; }
          return;
        }
        var ic = e.target.closest('[data-ic]'); if (ic) { el.querySelectorAll('[data-ic]').forEach(function (b) { b.classList.toggle('pri', b === ic); }); return; }
        if (e.target.closest('[data-go]')) { open.find = el.querySelector('[data-q]').value.trim(); el.remove(); draw(); if (open.find) { var bar = open.el.querySelector('[data-reply]'); bar.hidden = false; bar.innerHTML = '<span>🔎 ผลค้นหา “' + E(open.find) + '”</span><button type="button" data-a="cancel">✕</button>'; bar.querySelector('button').addEventListener('click', function () { open.find = ''; draw(); }); } return; }
        if (e.target.closest('[data-save]')) { var nm = el.querySelector('[data-nm]').value.trim(), on = el.querySelector('[data-ic].pri'); if (nm.length < 2) return showToast('ชื่อกลุ่มอย่างน้อย 2 ตัวอักษรค่ะ', 'warn'); await ref.update({ name: nm, ic: on ? on.dataset.ic : g.ic }); el.remove(); return; }
        if (rm) { await ref.update({ mem: FV().arrayRemove(rm.dataset.rm) }); el.remove(); return; }
        if (e.target.closest('[data-add]')) { await invite(id0, Array.from(el.querySelectorAll('.gp input:checked')).map(function (c) { return c.value; })); el.remove(); return; }
        if (e.target.closest('[data-leave]')) { if (!(await yukoConfirm(own ? 'ลบกลุ่มนี้สำหรับทุกคนใช่ไหมคะ?' : 'ออกจากกลุ่มนี้ใช่ไหมคะ?', own ? 'ลบกลุ่ม' : 'ออก'))) return; if (own) await ref.delete(); else await ref.update({ mem: FV().arrayRemove(uid()) }); el.remove(); closeGroup(); }
      } catch (err) { denied(err); }
    });
    wirePick(el);
  }

  var gcss = document.createElement('style'); gcss.id = 'rwGc2Css';
  gcss.textContent = '.gp{display:flex;align-items:center;gap:10px;padding:7px 9px;margin-top:5px;border-radius:14px;background:rgba(255,255,255,.05);cursor:pointer}.gp[hidden]{display:none}.gp:has(input:checked){background:rgba(139,92,246,.3)}.gp input{width:20px;height:20px;flex:none}.gp img,.gav{width:34px;height:34px;border-radius:99px;object-fit:cover;flex:none}.gp span{font-weight:700;font-size:13px}.gpick{max-height:36dvh;overflow-y:auto}.gcount{font-size:11.5px;color:#c4b5fd;margin-top:6px}' +
    '.gm .nm img{width:18px;height:18px;border-radius:99px;object-fit:cover;display:inline-block;vertical-align:-4px;margin-right:4px}.gm .bb.st{background:transparent!important}.gstk{font-size:46px;line-height:1.1}.gm a{color:#7dd3fc;text-decoration:underline;word-break:break-all}.gq{font-size:11px;opacity:.9;border-radius:12px;background:rgba(167,139,250,.18);padding:5px 10px;margin-bottom:4px}.gq b{display:block}.grx{display:flex;gap:4px;margin-top:-3px}.gm.me .grx{justify-content:flex-end}.grx span{font-size:11px;padding:1px 7px;border-radius:99px;background:#272a3a}.gseen{text-align:right;font-size:10.5px;color:#94a3b8;margin-top:4px}.gm video{max-width:100%;border-radius:14px}' +
    '.gbar{display:flex;gap:8px;align-items:center;padding:6px 14px;background:#1b1d2a;font-size:12px}.gbar[hidden],.gstks[hidden]{display:none}.gbar span{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.gstks{display:grid;grid-template-columns:repeat(6,1fr);padding:6px 10px;background:#1b1d2a}.gstks button{font-size:28px;padding:4px}.gfull .ft{gap:5px}.gfull .ft .gbt{padding:0 9px;min-width:38px}' +
    '.gtiles{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin-top:12px}.gtile{display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 2px;border-radius:14px;background:rgba(255,255,255,.07);color:#fff;font-size:10.5px;font-weight:700}.gtile i{font-style:normal;font-size:20px}.ggal{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:8px}.ggal>*{width:100%;aspect-ratio:1;object-fit:cover;border-radius:10px}';
  document.head.appendChild(gcss);

  /* ---------- ปฏิทิน ---------- */
  async function loadEvents(g) {
    var C = CU(); if (!C) return [];
    if (g) { var s = await C.db.collection('groupChats').doc(g.id).collection('events').limit(200).get(); return s.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }); }
    var p = await C.db.collection('users').doc(C.user.uid).collection('private').get();
    return p.docs.filter(function (d) { return d.id.indexOf('cal_') === 0; }).map(function (d) { return Object.assign({ id: d.id }, d.data()); });
  }
  function evRef(g, id) { var C = CU(); if (g) { var c = C.db.collection('groupChats').doc(g.id).collection('events'); return id ? c.doc(id) : c.doc(); } var p = C.db.collection('users').doc(C.user.uid).collection('private'); return p.doc(id || 'cal_' + Date.now()); }
  async function calendar(g) {
    if (!CU()) return showToast('เข้าสู่ระบบ Cloud ก่อนค่ะ', 'warn');
    var events = []; try { events = await loadEvents(g); } catch (e) { return denied(e); }
    var today = new Date(), view = new Date(today.getFullYear(), today.getMonth(), 1), sel = ymd(today), adding = false;
    var el = sheet('', async function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.dataset.m) { view = new Date(view.getFullYear(), view.getMonth() + Number(t.dataset.m), 1); draw(); }
      else if (t.dataset.d) { sel = t.dataset.d; adding = false; draw(); }
      else if (t.hasAttribute('data-new')) { adding = true; draw(); }
      else if (t.hasAttribute('data-save')) {
        var v = function (k) { return el.querySelector('[data-f="' + k + '"]').value.trim(); };
        if (!v('title')) return showToast('ใส่ชื่อแผนงานก่อนค่ะ', 'warn'); t.disabled = true;
        var d = { title: v('title').slice(0, 80), date: v('date') || sel, time: v('time'), note: v('note').slice(0, 300), by: uid(), byName: myName(), ts: Date.now() }; if (g) d.going = {};
        try { var ref = evRef(g); await ref.set(d); events.push(Object.assign({ id: ref.id }, d)); sel = d.date; view = new Date(Number(sel.slice(0, 4)), Number(sel.slice(5, 7)) - 1, 1); adding = false; draw(); showToast('เพิ่มแผนงานแล้ว', 'success'); } catch (err) { t.disabled = false; denied(err); }
      } else if (t.dataset.del) { try { await evRef(g, t.dataset.del).delete(); events = events.filter(function (x) { return x.id !== t.dataset.del; }); draw(); } catch (err) { denied(err); } }
      else if (t.dataset.go) { var x = events.find(function (q) { return q.id === t.dataset.id; }); if (!x) return; var yes = t.dataset.go === '1', patch = {}; patch['going.' + uid()] = yes; try { await evRef(g, x.id).update(patch); x.going = x.going || {}; x.going[uid()] = yes; draw(); } catch (err) { denied(err); } }
    });
    function draw() {
      var y = view.getFullYear(), m = view.getMonth(), first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate(), has = {}; events.forEach(function (x) { has[x.date] = 1; });
      var grid = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'].map(function (d) { return '<i>' + d + '</i>'; }).join(''); for (var i = 0; i < first; i++) grid += '<span></span>';
      for (var d = 1; d <= days; d++) { var k = y + '-' + two(m + 1) + '-' + two(d); grid += '<button type="button" data-d="' + k + '" class="' + (k === sel ? 'on ' : '') + (k === ymd(today) ? 'td ' : '') + (has[k] ? 'ev' : '') + '">' + d + '</button>'; }
      var list = events.filter(function (x) { return x.date === sel; }).sort(function (a, b) { return String(a.time).localeCompare(String(b.time)); });
      el.querySelector('.sh').innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:16px">📅 ' + (g ? 'แผนงาน ' + E(g.name) : 'ปฏิทินของฉัน') + '</b><button type="button" class="gbt" data-x>✕</button></div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px"><button type="button" class="gbt" data-m="-1">‹</button><b>' + ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'][m] + ' ' + (y + 543) + '</b><button type="button" class="gbt" data-m="1">›</button></div><div class="cal">' + grid + '</div>' +
        (list.length ? list.map(function (x) { var go = x.going || {}, yes = Object.keys(go).filter(function (k) { return go[k]; }).length, mine = x.by === uid() || (g && g.owner === uid()); return '<div class="cev"><b>' + (x.time ? E(x.time) + ' • ' : '') + E(x.title) + '</b>' + (x.note ? '<div style="color:#cbd5e1;margin-top:2px;white-space:pre-wrap">' + E(x.note) + '</div>' : '') + (g ? '<div style="margin-top:6px;display:flex;gap:6px;align-items:center;flex-wrap:wrap"><button type="button" class="gbt' + (go[uid()] === true ? ' pri' : '') + '" data-go="1" data-id="' + E(x.id) + '">ไป</button><button type="button" class="gbt' + (go[uid()] === false ? ' bad' : '') + '" data-go="0" data-id="' + E(x.id) + '">ไม่ไป</button><small style="color:#94a3b8">ไป ' + yes + ' คน • โดย ' + E(x.byName) + '</small></div>' : '') + (mine ? '<button type="button" class="gbt" data-del="' + E(x.id) + '" style="margin-top:6px">🗑️ ลบ</button>' : '') + '</div>'; }).join('') : '<p style="text-align:center;color:#94a3b8;font-size:12px;margin-top:12px">วันนี้ยังไม่มีแผนงาน</p>') +
        (adding ? '<input type="text" data-f="title" maxlength="80" placeholder="ชื่อแผนงาน"><div style="display:flex;gap:8px"><input type="date" data-f="date" value="' + sel + '"><input type="time" data-f="time"></div><textarea data-f="note" rows="2" maxlength="300" placeholder="รายละเอียด"></textarea><button type="button" class="gbt pri" data-save style="width:100%;margin-top:8px">บันทึกแผนงาน</button>' : '<button type="button" class="gbt pri" data-new style="width:100%;margin-top:12px">＋ เพิ่มแผนงานวันนี้</button>');
    }
    draw();
  }
  window.rwCalendar = function () { calendar(null); };

  /* เตือนแผนงานของฉัน/กลุ่ม ภายใน 1 ชั่วโมง (ขณะเปิดแอป ครั้งเดียวต่อรายการ) */
  var lastRem = 0;
  async function remind() {
    if (!CU() || document.hidden || Date.now() - lastRem < 10 * 60000) return; lastRem = Date.now();
    try {
      var all = await loadEvents(null); for (var i = 0; i < Math.min(groups.length, 8); i++) { try { (await loadEvents(groups[i])).forEach(function (x) { if (!x.going || x.going[uid()] !== false) all.push(x); }); } catch (e) {} }
      var now = Date.now(); all.forEach(function (x) { if (!x.time) return; var at = new Date(x.date + 'T' + x.time + ':00').getTime(); if (at > now && at - now < 3600000 && window.rwSeen) window.rwSeen.once('cal:' + x.id, function () { window.rwUiNotice && window.rwUiNotice({ key: 'cal' + x.id, kind: 'tag', title: '⏰ อีก ' + Math.max(1, Math.round((at - now) / 60000)) + ' นาที: ' + x.title, body: x.time + (x.note ? ' • ' + x.note : ''), hold: 8000 }); }); });
    } catch (e) {}
  }
  setInterval(function () { try { listen(); drawBox(); remind(); } catch (e) {} }, 4000); setTimeout(drawBox, 800);
})();
