/* v2.443 ศูนย์กิจกรรม: การ์ดย่อใบเดียว → แผ่นรายละเอียด (ของขวัญ + อีเวนต์ภารกิจ) • ป๊อปอัพ → ฟองมุมขวาจนกว่าจะเปิด/หมดเวลา
   ฝังใน index.html ก่อน </body> — แก้ที่ไฟล์นี้แล้วซิงค์เข้า index.html */
(function () {
  if (window.__rwEv) return; window.__rwEv = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var two = function (n) { return (n < 10 ? '0' : '') + n; };
  var when = function (t) { var d = new Date(t); return two(d.getHours()) + ':' + two(d.getMinutes()) + ' • ' + d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); };
  var left = function (to) { if (!to) return 'ไม่มีวันหมดเขต'; var s = Math.max(0, Math.floor((to - Date.now()) / 1000)), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60); return 'เหลือ ' + (d ? d + ' วัน ' + h + ' ชม.' : h ? h + ' ชม. ' + m + ' นาที' : Math.max(1, m) + ' นาที'); };
  var uidNow = function () { var C = window.YukoCloud; return C && C.user ? C.user.uid : ''; };
  var userOf = function (uid) { return (state.users || []).find(function (u) { return u && u.cloudUid === uid; }) || null; };

  function activities() {
    var out = [];
    ((window.rwEvGifts && window.rwEvGifts()) || []).forEach(function (g) {
      out.push({ id: 'gift_' + g.code, kind: 'gift', ic: '🎁', title: 'ของขวัญจาก ' + g.ev, to: g.to, done: g.me, g: g });
    });
    try {
      var q = window.rwQuest && window.rwQuest.event && window.rwQuest.event();
      if (q) { var end = new Date(); end.setHours(23, 59, 59, 0); out.push({ id: 'qev_' + end.toDateString().replace(/\s/g, ''), kind: 'quest', ic: q.ic, title: q.n, desc: q.d, to: end.getTime(), done: false }); }
    } catch (e) {}
    return out.filter(function (a) { return !a.to || a.to > Date.now(); });
  }

  /* เปิดดูแล้วหรือยัง (ต่อบัญชี) */
  var okey = function () { return 'rw_ev_open_' + (uidNow() || 'guest'); };
  var opened = function () { try { return JSON.parse(localStorage.getItem(okey()) || '{}'); } catch (e) { return {}; } };
  var markOpened = function (ids) { var o = opened(); ids.forEach(function (i) { o[i] = Date.now(); }); Object.keys(o).forEach(function (k) { if (Date.now() - o[k] > 90 * 86400000) delete o[k]; }); try { localStorage.setItem(okey(), JSON.stringify(o)); } catch (e) {} };
  var fresh = function () { var o = opened(); return activities().filter(function (a) { return !a.done && !o[a.id]; }); };

  var AC = null;
  function sound(kind) {
    try {
      if (window.__rwMute) return; var A = window.AudioContext || window.webkitAudioContext; if (!A) return; AC = AC || new A(); if (AC.state === 'suspended') AC.resume();
      var notes = kind === 'open' ? [523, 784, 1047] : [1047, 1319, 1568, 2093], t = AC.currentTime + 0.01;
      notes.forEach(function (f, i) { var o = AC.createOscillator(), g = AC.createGain(), at = t + i * 0.09; o.type = 'sine'; o.frequency.setValueAtTime(f * 0.92, at); o.frequency.exponentialRampToValueAtTime(f, at + 0.05); g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.08, at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.3); o.connect(g); g.connect(AC.destination); o.start(at); o.stop(at + 0.32); });
    } catch (e) {}
  }

  var css = document.createElement('style'); css.id = 'rwEvCss'; css.textContent =
    '#rwGiftBox{margin-bottom:10px}#rwGiftBox:empty{display:none}' +
    '.rwEvCard{position:relative;display:block;width:100%;text-align:left;color:#fff;border-radius:20px;padding:12px 14px;border:1px solid rgba(253,224,71,.45);background:radial-gradient(320px 120px at 0% 0%,rgba(236,72,153,.35),transparent 60%),radial-gradient(300px 120px at 100% 100%,rgba(251,191,36,.28),transparent 60%),#1a1326;box-shadow:0 0 18px rgba(251,191,36,.22)}' +
    '.rwEvCard.new{animation:rwEvGlow 1.8s ease-in-out infinite}@keyframes rwEvGlow{50%{box-shadow:0 0 28px rgba(251,191,36,.6)}}' +
    '.rwEvCard .hd{display:flex;align-items:center;justify-content:space-between;font-size:13px;font-weight:900}.rwEvCard .hd i{font-style:normal;font-size:11px;color:#fde68a}' +
    '.rwEvRow{display:flex;align-items:center;gap:10px;margin-top:8px}.rwEvRow .ic{flex:none;width:36px;height:36px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:21px;background:rgba(255,255,255,.1)}.rwEvRow .tx{flex:1;min-width:0}.rwEvRow b{display:block;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rwEvRow small{font-size:10.5px;color:#cbd5e1}' +
    '.rwEvTag{flex:none;font-size:10px;font-weight:900;padding:4px 9px;border-radius:99px;background:rgba(255,255,255,.12)}.rwEvTag.go{background:linear-gradient(90deg,#fde047,#fb923c);color:#1c1004}.rwEvTag.ok{background:rgba(34,197,94,.22);color:#86efac}' +
    '#rwEvSheet{position:fixed;inset:0;z-index:9690;background:rgba(2,6,23,.74);display:flex;align-items:flex-end;justify-content:center;animation:rwEvFade .2s}@media(min-width:640px){#rwEvSheet{align-items:center}}@keyframes rwEvFade{from{opacity:0}}' +
    '#rwEvSheet .sh{width:100%;max-width:540px;max-height:88dvh;overflow-y:auto;overscroll-behavior:contain;color:#fff;background:#17111f;border:1px solid rgba(253,224,71,.3);border-radius:24px 24px 0 0;padding:14px 14px max(env(safe-area-inset-bottom),18px);animation:rwEvUp .45s cubic-bezier(.2,1.25,.4,1)}@media(min-width:640px){#rwEvSheet .sh{border-radius:24px}}@keyframes rwEvUp{from{transform:translateY(60px) scale(.94);opacity:0}}' +
    '#rwEvSheet .box{margin-top:10px;padding:12px;border-radius:18px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);animation:rwEvUp .5s both}' +
    '#rwEvSheet .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#rwEvSheet .chips span{padding:4px 10px;border-radius:99px;font-size:11.5px;font-weight:700;background:rgba(255,255,255,.1)}' +
    '#rwEvSheet .go{width:100%;margin-top:10px;min-height:44px;border-radius:14px;font-weight:900;font-size:14px;color:#1c1004;background:linear-gradient(90deg,#fde047,#fb923c)}#rwEvSheet .done{margin-top:10px;padding:10px;border-radius:14px;text-align:center;font-weight:800;font-size:13px;background:rgba(34,197,94,.18);color:#86efac}' +
    '.rwEvP{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:7px 4px;border-bottom:1px solid rgba(255,255,255,.06)}.rwEvP:active{background:rgba(255,255,255,.08)}.rwEvP .av{flex:none;width:36px;height:36px;border-radius:99px;object-fit:cover;background:#312e81;display:flex;align-items:center;justify-content:center;font-weight:900;border:2px solid var(--rk,rgba(255,255,255,.2))}.rwEvP .nm{flex:1;min-width:0}.rwEvP b{display:block;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rwEvP small{font-size:10px;color:#94a3b8}.rwEvP em{flex:none;font-style:normal;font-size:9px;font-weight:800;padding:3px 7px;border-radius:99px;white-space:nowrap}' +
    '#rwEvPop{position:fixed;z-index:9680;left:50%;top:calc(env(safe-area-inset-top,0px) + 76px);transform:translateX(-50%);width:min(92vw,360px);color:#fff;border-radius:22px;padding:13px;border:1px solid rgba(253,224,71,.6);background:linear-gradient(135deg,#4c1d95,#831843);box-shadow:0 14px 40px rgba(0,0,0,.55),0 0 30px rgba(251,191,36,.5);animation:rwEvBounce .7s cubic-bezier(.2,1.5,.4,1)}@keyframes rwEvBounce{from{transform:translate(-50%,-40px) scale(.6);opacity:0}}#rwEvPop.bye{transition:transform .45s ease-in,opacity .45s;transform:translate(20vw,30vh) scale(.15);opacity:0}' +
    '#rwEvPop .btns{display:flex;gap:8px;margin-top:10px}#rwEvPop .btns button{min-height:40px;border-radius:12px;font-size:13px;font-weight:900;padding:0 14px;background:rgba(255,255,255,.14)}#rwEvPop .btns .y{flex:1;color:#1c1004;background:linear-gradient(90deg,#fde047,#fb923c)}' +
    '#rwEvBub{position:fixed;z-index:9600;right:10px;width:54px;height:54px;border-radius:99px;display:flex;align-items:center;justify-content:center;font-size:26px;border:2px solid rgba(253,224,71,.85);background:linear-gradient(135deg,#7c3aed,#db2777);box-shadow:0 8px 22px rgba(0,0,0,.45),0 0 18px rgba(251,191,36,.6);animation:rwEvHop 2.2s ease-in-out infinite}@keyframes rwEvHop{0%,60%,100%{transform:translateY(0)}70%{transform:translateY(-12px) rotate(-8deg)}80%{transform:translateY(0)}88%{transform:translateY(-6px) rotate(6deg)}}#rwEvBub i{position:absolute;top:-4px;right:-4px;min-width:19px;height:19px;border-radius:99px;background:#ef4444;font-style:normal;font-size:11px;font-weight:900;display:flex;align-items:center;justify-content:center;color:#fff}' +
    '@media(prefers-reduced-motion:reduce){.rwEvCard.new,#rwEvSheet .sh,#rwEvSheet .box,#rwEvPop,#rwEvBub{animation:none}}';
  document.head.appendChild(css);

  var tag = function (a) { return a.done ? '<span class="rwEvTag ok">✅ รับแล้ว</span>' : a.kind === 'gift' ? '<span class="rwEvTag go">กดรับได้</span>' : '<span class="rwEvTag">ลุยเลย</span>'; };
  var row = function (a) { return '<div class="rwEvRow"><span class="ic">' + a.ic + '</span><span class="tx"><b>' + E(a.title) + '</b><small>⏳ ' + left(a.to) + '</small></span>' + tag(a) + '</div>'; };

  /* ---------- การ์ดย่อ ---------- */
  function card() {
    var list = $('feedPostsList'); if (!list || !list.parentNode) return;
    var box = $('rwGiftBox'); if (!box) { box = document.createElement('div'); box.id = 'rwGiftBox'; list.parentNode.insertBefore(box, list); }
    var all = activities(), isNew = fresh().length;
    var html = all.length ? '<button type="button" class="rwEvCard' + (isNew ? ' new' : '') + '" data-ev="open"><div class="hd"><span>🎪 กิจกรรมตอนนี้ (' + all.length + ')</span><i>ดูทั้งหมด ›</i></div>' + all.slice(0, 2).map(row).join('') + (all.length > 2 ? '<small style="display:block;margin-top:6px;font-size:10.5px;color:#fde68a">และอีก ' + (all.length - 2) + ' กิจกรรม</small>' : '') + '</button>' : '';
    if (box.__h !== html) { box.innerHTML = html; box.__h = html; }
  }

  /* ---------- แผ่นรายละเอียด ---------- */
  var showAll = {};
  function person(x) {
    var u = userOf(x.uid), name = (u && u.displayName) || x.n || 'ผู้ใช้';
    var r = window.rwRankOf ? window.rwRankOf(x.uid) : '', d = r && window.RW_RANK_UI && window.RW_RANK_UI[r];
    var solid = d ? (String(d[1]).match(/#[0-9a-f]{6}/i) || ['#e2e8f0'])[0] : '';
    var av = u && u.avatar ? '<img class="av" src="' + E(u.avatar) + '" alt="" loading="lazy">' : '<span class="av">' + E(name.slice(0, 1)) + '</span>';
    return '<button type="button" class="rwEvP" data-ev="who" data-uid="' + E(x.uid) + '"' + (solid ? ' style="--rk:' + solid + '"' : '') + '>' + av + '<span class="nm"><b' + (solid ? ' style="color:' + solid + '"' : '') + '>' + E(name) + (x.uid === uidNow() ? ' (คุณ)' : '') + '</b><small>' + when(x.ts) + '</small></span>' + (d ? '<em style="background:' + d[1] + ';color:' + d[2] + '">' + E(d[0]) + '</em>' : '') + '</button>';
  }
  function detail(a) {
    var h = '<div class="box"><div class="rwEvRow" style="margin-top:0"><span class="ic">' + a.ic + '</span><span class="tx"><b style="white-space:normal">' + E(a.title) + '</b><small>⏳ ' + (a.to ? left(a.to) + ' • หมดเขต ' + when(a.to) : 'ไม่มีวันหมดเขต') + '</small></span></div>';
    if (a.kind === 'quest') return h + '<div style="font-size:12px;color:#e2e8f0;margin-top:8px">' + E(a.desc) + '</div><button type="button" class="go" data-ev="quest">🎯 ไปทำภารกิจ</button></div>';
    var g = a.g, n = g.list.length;
    h += '<div class="chips">' + g.rewards.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' + (g.msg ? '<div style="font-size:12px;color:#e2e8f0;margin-top:8px">“' + E(g.msg) + '”</div>' : '') + (g.max ? '<div style="font-size:11px;color:#fde68a;margin-top:6px">เหลือ ' + g.left + ' จาก ' + g.max + ' สิทธิ์</div>' : '');
    h += g.me ? '<div class="done">✅ คุณรับแล้ว</div>' : '<button type="button" class="go" data-gfclaim="' + E(g.code) + '">🎁 กดรับเลย</button>';
    h += '<div style="margin-top:10px;font-size:12px;font-weight:800">👥 ' + (n >= 60 ? '60+' : n) + ' คนรับแล้ว</div>' + g.list.slice(0, showAll[g.code] ? 60 : 5).map(person).join('');
    if (n > 5 && !showAll[g.code]) h += '<button type="button" data-ev="more" data-code="' + E(g.code) + '" style="width:100%;min-height:38px;font-size:12px;font-weight:800;color:#93c5fd">ดูรายชื่อทั้งหมด</button>';
    return h + '</div>';
  }
  var loading = {};
  function loadPeople(all) { /* ดึงรูป/ชื่อของคนที่รับ (ครั้งเดียวต่อคน) */
    var C = window.YukoCloud; if (!C || !C.userByUid) return;
    var need = []; all.forEach(function (a) { if (a.g) a.g.list.slice(0, showAll[a.g.code] ? 60 : 5).forEach(function (x) { var u = userOf(x.uid); if ((!u || !u.avatar) && !loading[x.uid]) { loading[x.uid] = 1; need.push(x.uid); } }); });
    if (need.length) Promise.all(need.map(function (id) { return C.userByUid(id).catch(function () {}); })).then(function () { sheetDraw(true); });
  }
  function sheetDraw(force) {
    var s = $('rwEvSheet'); if (!s) return; var all = activities();
    var sig = all.map(function (a) { return a.id + a.done + (a.g ? a.g.list.length + '.' + a.g.left : ''); }).join('|'); if (!force && s.__sig === sig) return; s.__sig = sig;
    var sh = s.querySelector('.sh'), y = sh.scrollTop;
    sh.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between"><div style="font-size:16px;font-weight:900">🎪 กิจกรรมทั้งหมด</div><button type="button" data-ev="close" aria-label="ปิด" style="width:36px;height:36px;border-radius:99px;background:rgba(255,255,255,.12);font-weight:900">✕</button></div>' + (all.length ? all.map(detail).join('') : '<p style="text-align:center;color:#94a3b8;font-size:12px;padding:30px 0">ตอนนี้ยังไม่มีกิจกรรม</p>');
    sh.scrollTop = y; loadPeople(all);
  }
  function openSheet() {
    hidePop(); markOpened(activities().map(function (a) { return a.id; })); bubble();
    if (!$('rwEvSheet')) { var s = document.createElement('div'); s.id = 'rwEvSheet'; s.innerHTML = '<div class="sh"></div>'; s.addEventListener('click', function (e) { if (e.target === s) s.remove(); }); document.body.appendChild(s); }
    sound('open'); sheetDraw(true); card();
  }

  /* ---------- ป๊อปอัพ + ฟองมุมขวา ---------- */
  var popT = 0, popping = 0;
  function hidePop(toBubble) {
    var p = $('rwEvPop'); if (!p) return; clearTimeout(popT);
    if (toBubble) { p.classList.add('bye'); setTimeout(function () { p.remove(); bubble(); }, 460); } else p.remove();
  }
  function showPop(items) {
    if ($('rwEvPop') || $('rwEvSheet')) return;
    var p = document.createElement('div'); p.id = 'rwEvPop'; p.setAttribute('role', 'status');
    p.innerHTML = '<div style="font-size:14px;font-weight:900">🎉 มีกิจกรรมรอคุณอยู่!</div>' + items.slice(0, 2).map(row).join('') + '<div class="btns"><button type="button" class="y" data-ev="open">ดูเลย</button><button type="button" data-ev="later">ไว้ก่อน</button></div>';
    document.body.appendChild(p); var b = $('rwEvBub'); if (b) b.remove(); sound('pop'); try { navigator.vibrate && navigator.vibrate([12, 60, 12]); } catch (e) {}
    popT = setTimeout(function () { hidePop(true); }, 9000);
  }
  function busyAt(x, y, self) { /* มีวิดเจ็ตลอยอื่นอยู่ตรงนี้ไหม */
    return document.elementsFromPoint(x, y).some(function (el) {
      for (var n = el; n && n !== document.body; n = n.parentElement) { if (n === self) return false; if (getComputedStyle(n).position === 'fixed') return n.offsetHeight < innerHeight * 0.5; }
      return false;
    });
  }
  function bubble() {
    var f = fresh(), b = $('rwEvBub');
    if (!f.length || $('rwEvPop') || $('rwEvSheet')) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'rwEvBub'; b.setAttribute('data-ev', 'open'); b.setAttribute('aria-label', 'กิจกรรมใหม่'); document.body.appendChild(b); }
    var h = f[0].ic + '<i>' + f.length + '</i>'; if (b.__h !== h) { b.innerHTML = h; b.__h = h; }
    var spots = [0.2, 0.32, 0.62, 0.72, 0.44], x = innerWidth - 37, top = spots[0];
    for (var i = 0; i < spots.length; i++) { var y = innerHeight * spots[i]; if (!busyAt(x, y + 4, b) && !busyAt(x, y + 27, b) && !busyAt(x, y + 50, b)) { top = spots[i]; break; } }
    b.style.top = Math.round(innerHeight * top) + 'px';
  }
  function announce() {
    var f = fresh(); if (!f.length || popping || $('rwEvPop') || $('rwEvSheet') || document.hidden) return;
    var o = 'ev_' + f.map(function (a) { return a.id; }).sort().join(',');
    popping = 1;
    setTimeout(function () {
      popping = 0; var cur = fresh(); if (!cur.length) return;
      if ($('rwNpSheet')) { last = ''; return; } /* รอให้หน้าต่างขอแจ้งเตือนปิดก่อน ไม่ซ้อนกัน */
      if (window.rwSeen && window.rwSeen.once) window.rwSeen.once(o.slice(0, 200), function () { showPop(cur); });
      else showPop(cur);
    }, 3500);
  }

  var last = '';
  function tick() {
    try {
      card(); sheetDraw(); bubble();
      var key = fresh().map(function (a) { return a.id; }).join(','); if (key !== last) { if (key) announce(); last = popping || !key ? key : last; }
    } catch (e) {}
  }
  window.rwEvRender = tick; window.rwEvOpen = openSheet;
  setInterval(function () { if (!document.hidden) tick(); }, 4000);
  setTimeout(tick, 800);

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest && e.target.closest('[data-ev]'); if (!t) return; var k = t.getAttribute('data-ev');
    if (k === 'open') openSheet();
    else if (k === 'later') hidePop(true);
    else if (k === 'close') { $('rwEvSheet').remove(); }
    else if (k === 'more') { showAll[t.getAttribute('data-code')] = 1; sheetDraw(true); }
    else if (k === 'quest') { $('rwEvSheet').remove(); if (window.rwQuest) window.rwQuest.openAdv(); }
    else if (k === 'who') {
      var uid = t.getAttribute('data-uid'), C = window.YukoCloud;
      Promise.resolve(userOf(uid) || (C && C.userByUid && C.userByUid(uid))).then(function (u) { if (!u) return showToast('ยังเปิดโปรไฟล์ไม่ได้ค่ะ', 'warn'); var s = $('rwEvSheet'); if (s) s.remove(); openMemberProfile(u.id); });
    }
  });
})();
