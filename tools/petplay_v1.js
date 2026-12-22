/* v2.524 ลานเล่นกับน้อง: ช่องน้อง 5 ตัว (หลัก+สำรอง) • ลูบ อาบน้ำ เล่นบอล ฝึกท่า งีบ ออกสำรวจ ไดอารี่ • ปฏิกิริยาเวลาจิ้ม
   ใช้ข้อมูลน้องชุดเดียวกับระบบหลักผ่าน window.rwPetCore (S.team / S.play ซิงก์ไปกับน้อง) */
(function () {
  if (window.__rwPlay) return; window.__rwPlay = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var core = function () { return window.rwPetCore; };
  var calm = function () { return matchMedia('(prefers-reduced-motion:reduce)').matches; };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };

  var css = document.createElement('style'); css.id = 'rwPlayCss';
  css.textContent = '#rwPlay{position:fixed;inset:0;z-index:9800;background:rgba(2,6,23,.82);display:flex;align-items:flex-end;justify-content:center;color:#fff}@media(min-width:640px){#rwPlay{align-items:center}}'
    + '#rwPlay .sh{width:100%;max-width:470px;max-height:92dvh;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:12px 12px max(env(safe-area-inset-bottom),14px);border-radius:30px 30px 0 0;background:linear-gradient(#171334,#0d0b1c);border:1px solid rgba(196,181,253,.4);animation:rwPlUp .36s cubic-bezier(.2,1.2,.4,1)}@media(min-width:640px){#rwPlay .sh{border-radius:30px}}@keyframes rwPlUp{from{transform:translateY(40px);opacity:0}}'
    + '#rwPlay .hd{display:flex;align-items:center;gap:8px}#rwPlay .hd b{flex:1;min-width:0;font-size:16px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#rwPlay .hd button{width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.12)}'
    + '#rwPlay .team{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:8px}#rwPlay .sl{position:relative;height:74px;border-radius:18px;background:rgba(255,255,255,.06);border:2px dashed rgba(196,181,253,.35);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;overflow:hidden;font-size:10px;font-weight:800}#rwPlay .sl .mi{position:absolute;left:50%;top:-20px;translate:-50% 0;scale:.5;pointer-events:none}#rwPlay .sl span{position:relative;max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;padding:0 3px 4px}#rwPlay .sl.has{border-style:solid}#rwPlay .sl.main{border-color:#fbbf24;box-shadow:0 0 14px -2px #fbbf24}#rwPlay .sl.add{justify-content:center;font-size:22px;color:#a5b4fc}'
    + '#rwPlay .stage{position:relative;height:210px;margin-top:8px;border-radius:24px;overflow:hidden;background:radial-gradient(circle at 50% 20%,#4c1d95,#1e1b4b 70%);touch-action:manipulation}#rwPlay .me{position:absolute;left:50%;bottom:20px;translate:-50% 0;transition:left .45s cubic-bezier(.3,1.3,.5,1)}#rwPlay .me .in{scale:1.35;transform-origin:50% 100%}#rwPlay .say{position:absolute;left:10px;right:10px;top:8px;text-align:center;font-size:12.5px;font-weight:700;pointer-events:none;min-height:18px}'
    + '#rwPlay .fl{position:absolute;pointer-events:none;font-size:22px;animation:rwPlFl 1.1s ease-out forwards}@keyframes rwPlFl{to{transform:translateY(-80px) scale(1.4);opacity:0}}#rwPlay .tap{position:absolute;width:46px;height:46px;border-radius:50%;font-size:28px;animation:rwPlPop .25s cubic-bezier(.2,1.8,.4,1)}@keyframes rwPlPop{from{scale:0}}'
    + '#rwPlay .acts{display:grid;grid-template-columns:repeat(3,1fr);gap:7px;margin-top:9px}#rwPlay .acts button,#rwPlay .row button{padding:9px 4px;border-radius:18px;font-size:12px;font-weight:800;background:linear-gradient(160deg,rgba(139,92,246,.32),rgba(255,255,255,.05));border:1px solid rgba(196,181,253,.3)}#rwPlay .acts i{display:block;font-style:normal;font-size:24px}#rwPlay .acts small{display:block;font-size:10px;color:#a7f3d0;font-weight:700}#rwPlay .row{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}#rwPlay .row button{flex:1;min-width:30%}#rwPlay button[disabled]{opacity:.4}'
    + '#rwPlay .box{margin-top:9px;padding:10px 12px;border-radius:18px;background:rgba(255,255,255,.06);font-size:12px;line-height:1.55}#rwPlay .bar{height:8px;border-radius:9px;background:rgba(255,255,255,.12);overflow:hidden;margin-top:5px}#rwPlay .bar u{display:block;height:100%;background:linear-gradient(90deg,#34d399,#fbbf24);transition:width .5s}'
    + '#rwPlay .pk{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:8px;margin-top:8px}#rwPlay .pc{position:relative;height:112px;border-radius:20px;background:linear-gradient(160deg,rgba(139,92,246,.3),rgba(255,255,255,.04));border:1px solid rgba(196,181,253,.3);overflow:hidden;animation:rwPlPk .4s cubic-bezier(.2,1.6,.4,1) backwards}@keyframes rwPlPk{from{transform:scale(.5) rotate(-6deg);opacity:0}}#rwPlay .pc .mi{position:absolute;left:50%;top:-12px;translate:-50% 0;scale:.62;pointer-events:none}#rwPlay .pc b{position:absolute;left:4px;right:4px;bottom:16px;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rwPlay .pc small{position:absolute;left:0;right:0;bottom:3px;font-size:9.5px;color:#fde68a}#rwPlay .pc.top{border-color:#fbbf24;box-shadow:0 0 14px -3px #fbbf24}#rwPlay .pc.top::after{content:"⭐ ใช้บ่อย";position:absolute;left:6px;top:5px;font-size:9px;font-weight:900;padding:1px 6px;border-radius:99px;background:#f59e0b;color:#1c1203}'
    + '#rwPlay .ops{display:flex;gap:6px;margin-top:8px}#rwPlay .ops button{flex:1;padding:10px;border-radius:16px;font-weight:800;font-size:12.5px;background:rgba(255,255,255,.1)}#rwPlay .ops .go{background:linear-gradient(135deg,#f59e0b,#ec4899)}#rwPlay .star{position:absolute;top:-30px;font-size:30px;width:44px;height:44px;animation:rwPlSt linear forwards}@keyframes rwPlSt{to{transform:translateY(260px) rotate(200deg)}}'
    + '.rwRx{position:fixed;z-index:2147483000;pointer-events:none;font-size:22px;animation:rwPlFl 1s ease-out forwards}@keyframes rwPlFl2{to{opacity:0}}';
  document.head.appendChild(css);

  /* ---------- จิ้มน้องแล้วมีชีวิต (ใช้ translate/rotate/scale เดี่ยว ไม่ชนอนิเมชั่นเดิม) ---------- */
  var MOVES = [
    [{ translate: '0 0' }, { translate: '0 -28px', scale: '.92 1.1', offset: .4 }, { translate: '0 0', scale: '1.14 .86', offset: .75 }, { translate: '0 0', scale: '1 1' }],
    [{ rotate: '0deg' }, { rotate: '360deg' }],
    [{ rotate: '0deg' }, { rotate: '-16deg' }, { rotate: '14deg' }, { rotate: '-9deg' }, { rotate: '0deg' }],
    [{ scale: '1 1' }, { scale: '1.3 .7' }, { scale: '.82 1.22' }, { scale: '1.08 .94' }, { scale: '1 1' }],
    [{ translate: '0 0' }, { translate: '-18px -8px' }, { translate: '18px -8px' }, { translate: '0 0' }]
  ];
  var mv = 0;
  function react(node, x, y, icons) {
    if (!node) return; if (x == null) { var r = node.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 3; }
    if (!calm() && node.animate) node.animate(MOVES[mv++ % MOVES.length], { duration: 650, easing: 'cubic-bezier(.3,1.3,.5,1)' });
    for (var i = 0; i < 4; i++) { var s = document.createElement('span'); s.className = 'rwRx'; s.textContent = pick(icons || ['💖', '✨', '🫧', '⭐']); s.style.left = (x - 12 + (i - 1.5) * 26) + 'px'; s.style.top = (y - 10 - Math.random() * 30) + 'px'; s.style.animationDelay = (i * 60) + 'ms'; document.body.appendChild(s); (function (n) { setTimeout(function () { n.remove(); }, 1300); })(s); }
    try { navigator.vibrate && navigator.vibrate(12); } catch (e) {}
  }
  window.rwPetReact = react;
  var dn = null;
  document.addEventListener('pointerdown', function (e) { var s = e.target.closest && e.target.closest('#rwPf .rwpv'); dn = s ? { el: s, x: e.clientX, y: e.clientY } : null; }, true);
  document.addEventListener('pointerup', function (e) { if (dn && Math.hypot(e.clientX - dn.x, e.clientY - dn.y) < 8 && !document.querySelector('#rwPf .st.adjm')) react(dn.el, e.clientX, e.clientY); dn = null; }, true);

  /* ---------- ลานเล่น ---------- */
  var TRICKS = [['sit', '🐾', 'นั่ง', 0, 3], ['jump', '⤴️', 'กระโดด', 0, 0], ['spin', '🌀', 'หมุนตัว', 1, 1], ['dance', '💃', 'เต้น', 2, 4], ['roll', '🛞', 'กลิ้ง', 3, 1]];
  var TRIPS = [['s', '🌿', 'สวนหลังบ้าน', 30, 2], ['m', '⛰️', 'เนินเมฆ', 120, 6], ['l', '🌌', 'ถ้ำดาว', 480, 15]];
  var FINDS = ['ใบไม้รูปหัวใจ 🍃', 'ก้อนหินสีรุ้ง 🪨', 'ขนนกนุ่ม ๆ 🪶', 'เปลือกหอยเล็ก 🐚', 'ดอกไม้เรืองแสง 🌸', 'เศษดาว ✨', 'ลูกแก้วใส 🔮'];
  var CARE = ['pat', 'bath', 'ball', 'trick', 'nap', 'star', 'sing'], el = null, timer = 0;
  function day() { var S = core().S(), d = new Date().toDateString(); S.play = S.play || {}; if (S.play.d !== d) { S.play.d = d; S.play.done = {}; S.play.got = 0; S.play.expRw = 0; } S.play.diary = S.play.diary || []; return S.play; }
  function diary(t) { var P = day(); P.diary.unshift({ ts: Date.now(), t: t }); P.diary.length = Math.min(P.diary.length, 20); }
  function did(k, text) {
    var C = core(), P = day(); var first = !P.done[k]; P.done[k] = 1;
    var S0 = C.S(); S0.petUse = S0.petUse || {}; S0.petUse[S0.skin] = (S0.petUse[S0.skin] || 0) + 1;
    C.care(k === 'nap' ? 2 : 3, first ? 2 : 0); if (first) diary(text); C.save(); paintMission();
  }
  function say(t) { var s = el && el.querySelector('.say'); if (s) s.textContent = t; }
  function me() { return el && el.querySelector('.me .in'); }
  function teamIds() {
    var C = core(), S = C.S(), owned = C.pets(), t = [S.skin].concat((S.team || []).filter(function (id) { return id !== S.skin && owned.indexOf(id) >= 0; }));
    return t.slice(0, 5);
  }
  function mini(id) { var C = core(), S = C.S(); var eq = id === S.skin ? S.eq : (((S.eqBy || {})[id] || {}).eq || {}); return window.rwPetMini ? window.rwPetMini({ skin: id, eq: eq }) : '🐾'; }
  function paintTeam(picking) {
    var C = core(), S = C.S(), t = teamIds(), box = el.querySelector('.team'), h = '';
    for (var i = 0; i < 5; i++) {
      var id = t[i];
      if (i < t.length) h += '<button type="button" class="sl has' + (i === 0 ? ' main' : '') + '" data-p="slot" data-id="' + E(id) + '"><div class="mi">' + mini(id) + '</div><span>' + (i === 0 ? '👑 หลัก' : E(C.name(id))) + '</span></button>';
      else h += '<button type="button" class="sl add" data-p="add" aria-label="เพิ่มน้องสำรอง">＋<span>สำรอง</span></button>';
    }
    box.innerHTML = h;
    var p = el.querySelector('.pickbox');
    if (!picking) { p.innerHTML = ''; return; }
    if (typeof picking === 'string') { /* แตะน้องสำรอง → ตั้งเป็นหลัก หรือเอาออก */
      p.innerHTML = '<div class="box">' + E(C.name(picking)) + '<div class="ops"><button type="button" class="go" data-p="main" data-id="' + E(picking) + '">👑 ตั้งเป็นน้องหลัก</button><button type="button" data-p="drop" data-id="' + E(picking) + '">↩️ เอาออกจากช่อง</button></div></div>'; return;
    }
    var use = S.petUse || {}, all = C.pets().filter(function (x) { return t.indexOf(x) < 0; }).sort(function (a, b) { return (use[b] || 0) - (use[a] || 0); });
    p.innerHTML = '<div class="box">🐾 น้องทั้งหมดของคุณ (' + all.length + ') • ตัวที่ใช้บ่อยอยู่หน้าสุด' + (all.length ? '<div class="pk">' + all.map(function (x, i) { return '<button type="button" class="pc' + (i === 0 && use[x] ? ' top' : '') + '" data-p="join" data-id="' + E(x) + '" style="animation-delay:' + Math.min(i, 12) * 45 + 'ms"><div class="mi">' + mini(x) + '</div><b>' + E(C.name(x)) + '</b><small>' + (use[x] ? 'เล่นด้วยแล้ว ' + use[x] + ' ครั้ง' : 'ยังไม่ได้เล่นด้วย') + '</small></button>'; }).join('') + '</div>' : '<div class="ops"><button type="button" class="go" data-p="market">🛍️ ยังไม่มีน้องตัวอื่น ไปตลาดรับน้องใหม่</button></div>') + '</div>';
    try { p.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
  }
  function paintStage() { el.querySelector('.me').innerHTML = '<div class="in">' + mini(core().S().skin) + '</div>'; el.querySelector('.hd b').textContent = '🎮 เล่นกับ' + core().S().name; }
  function paintMission() {
    if (!el) return; var P = day(), n = CARE.filter(function (k) { return P.done[k]; }).length;
    el.querySelector('.mis').innerHTML = '🎯 ดูแลน้องวันนี้ ' + Math.min(n, 3) + '/3 อย่าง<div class="bar"><u style="width:' + Math.min(100, n / 3 * 100) + '%"></u></div>' + (n >= 3 ? '<div class="row"><button type="button" data-p="claim"' + (P.got ? ' disabled>รับรางวัลวันนี้แล้ว ✓' : '>🎁 รับ 5 RW') + '</button></div>' : '');
    el.querySelectorAll('.acts [data-k]').forEach(function (b) { b.querySelector('small').textContent = P.done[b.dataset.k] ? '✓ วันนี้' : ''; });
  }
  function paintTrip() {
    var S = core().S(), P = day(), x = el.querySelector('.trip'), ex = P.exp;
    if (ex) {
      var left = ex.end - Date.now(), tr = TRIPS.filter(function (v) { return v[0] === ex.id; })[0] || TRIPS[0];
      x.innerHTML = tr[1] + ' ' + E(S.name) + ' กำลังสำรวจ' + tr[2] + (left > 0 ? ' • อีก ' + Math.ceil(left / 60000) + ' นาที<div class="bar"><u style="width:' + Math.round(100 - left / (tr[3] * 600)) + '%"></u></div>' : '<div class="row"><button type="button" data-p="back">🎒 น้องกลับมาแล้ว! เปิดดูของ</button></div>');
    } else x.innerHTML = '🧭 ส่งน้องออกสำรวจ (ได้ RW ตามระยะ สูงสุด 30 RW/วัน)<div class="row">' + TRIPS.map(function (v) { return '<button type="button" data-p="trip" data-id="' + v[0] + '">' + v[1] + ' ' + v[2] + '<br><small>' + (v[3] < 60 ? v[3] + ' นาที' : v[3] / 60 + ' ชม.') + ' • ' + v[4] + ' RW</small></button>'; }).join('') + '</div>';
    el.querySelector('.dia').innerHTML = '📔 ไดอารี่น้อง' + (P.diary.length ? P.diary.slice(0, 6).map(function (d) { return '<div>• ' + E(d.t) + ' <small style="color:#94a3b8">' + new Date(d.ts).toLocaleString('th-TH', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + '</small></div>'; }).join('') : '<div style="color:#94a3b8">ยังว่างอยู่ ลองเล่นกับน้องสักอย่างนะ</div>');
  }
  function game(n, icon, done) { /* แตะให้ครบ n ครั้ง (อาบน้ำ/บอล) */
    var st = el.querySelector('.stage'), left = n; st.querySelectorAll('.tap').forEach(function (b) { b.remove(); });
    function spawn() {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'tap'; b.textContent = icon; var x = 6 + Math.random() * 78; b.style.left = x + '%'; b.style.top = (30 + Math.random() * 45) + '%';
      b.addEventListener('click', function (e) { e.stopPropagation(); b.remove(); left--; if (icon === '🎾') el.querySelector('.me').style.left = Math.max(20, Math.min(80, x)) + '%'; react(me(), e.clientX, e.clientY, [icon, '✨']); core().beep(500 + (n - left) * 90, 900 + (n - left) * 90);
        if (left > 0) { say('อีก ' + left + ' ครั้ง'); spawn(); } else { el.querySelector('.me').style.left = '50%'; done(); } });
      st.appendChild(b);
    }
    say(icon === '🎾' ? 'แตะลูกบอลให้น้องวิ่งตาม ' + n + ' ครั้ง' : 'แตะฟองสบู่ให้ครบ ' + n + ' ฟอง'); spawn();
  }
  function starGame() { /* ดาวตก แตะให้ได้ 6 ดวงใน 12 วินาที */
    var st = el.querySelector('.stage'), got = 0, end = Date.now() + 12000, t = 0;
    st.querySelectorAll('.star,.tap').forEach(function (n) { n.remove(); }); say('แตะดาวที่ตกลงมาให้ได้ 6 ดวง!');
    function drop() {
      if (!el || Date.now() > end) { clearInterval(t); if (el && got < 6) say('ได้ ' + got + ' ดวง ลองใหม่ได้นะ ✨'); return; }
      var s = document.createElement('button'); s.type = 'button'; s.className = 'star'; s.textContent = pick(['⭐', '🌟', '✨']); s.style.left = (5 + Math.random() * 80) + '%'; s.style.animationDuration = (2.2 + Math.random() * 1.2) + 's';
      s.addEventListener('click', function (e) { e.stopPropagation(); s.remove(); got++; react(me(), e.clientX, e.clientY, ['⭐']); core().beep(700 + got * 60, 1200 + got * 60); say('ได้แล้ว ' + got + '/6'); if (got >= 6) { clearInterval(t); st.querySelectorAll('.star').forEach(function (n) { n.remove(); }); say('เก่งมาก! จับดาวครบ 🌟'); did('star', 'ช่วยเจ้าของจับดาวตกได้ครบ'); } });
      s.addEventListener('animationend', function () { s.remove(); }); st.appendChild(s);
    }
    t = setInterval(drop, 650); drop();
  }
  function act(k) {
    var C = core(), S = C.S(), nm = S.name;
    if (k === 'pat') { react(me()); C.beep(660, 1100); say(pick(['ฮิๆ จั๊กจี้!', 'ลูบอีกนะ~', 'ชอบจัง 💖'])); did('pat', 'โดนลูบหัวจนยิ้มแก้มปริ'); }
    else if (k === 'bath') game(6, '🫧', function () { say('ตัวหอมฟุ้งเลย ✨'); did('bath', 'อาบน้ำฟองฟอด ตัวหอมฟุ้ง'); });
    else if (k === 'ball') game(5, '🎾', function () { say('สนุกมาก! เอาอีกไหม'); did('ball', 'วิ่งไล่ลูกบอลจนหอบ'); });
    else if (k === 'nap') { say('งืม… Zzz'); react(me(), null, null, ['💤', '🌙']); did('nap', 'งีบพักสายตาอย่างสบายใจ'); }
    else if (k === 'star') starGame();
    else if (k === 'sing') { say(pick(['ลา~ ล้า~ ลั้น~ 🎶', 'ฮัมเพลงโปรดให้ฟังนะ 🎵', 'ร้องคู่กันไหม~ 🎤'])); react(me(), null, null, ['🎵', '🎶', '🎤']); C.beep(523, 784); setTimeout(function () { C.beep(659, 988); }, 180); did('sing', 'ร้องเพลงให้เจ้าของฟังจนเพลิน'); }
    else if (k === 'trick') {
      var lv = C.level();
      el.querySelector('.tricks').innerHTML = '<div class="box">ฝึกท่า (สนิทขึ้นแล้วปลดท่าใหม่)<div class="row">' + TRICKS.map(function (t) { var n = (S.tricks || {})[t[0]] || 0; return '<button type="button" data-p="do" data-id="' + t[0] + '"' + (lv < t[3] ? ' disabled' : '') + '>' + t[1] + ' ' + t[2] + '<br><small>' + (lv < t[3] ? 'สนิทระดับ ' + t[3] : '⭐'.repeat(Math.min(3, Math.floor(n / 5))) || 'ฝึกแล้ว ' + n) + '</small></button>'; }).join('') + '</div></div>';
    }
  }
  function close() { clearInterval(timer); if (el) el.remove(); el = null; }
  function open() {
    var C = core(); if (!C || !C.S()) { showToast('ต้องเปิดน้องก่อนนะ (เมนู → เอฟเฟกต์ → สัตว์เลี้ยง)', 'warn'); return; }
    C.ready(); close(); el = document.createElement('div'); el.id = 'rwPlay';
    el.innerHTML = '<div class="sh"><div class="hd"><b></b><button type="button" data-p="x" aria-label="ปิด">✕</button></div><div class="team"></div><div class="pickbox"></div><div class="stage"><div class="say"></div><div class="me"></div></div>'
      + '<div class="acts">' + [['pat', '🤚', 'ลูบหัว'], ['bath', '🛁', 'อาบน้ำ'], ['ball', '🎾', 'เล่นบอล'], ['star', '🌟', 'จับดาว'], ['sing', '🎤', 'ร้องเพลง'], ['trick', '🎓', 'ฝึกท่า'], ['nap', '😴', 'งีบพัก']].map(function (a) { return '<button type="button" data-p="act" data-k="' + a[0] + '"><i>' + a[1] + '</i>' + a[2] + '<small></small></button>'; }).join('') + '<button type="button" data-p="bag"><i>🎒</i>กระเป๋า<small></small></button></div>'
      + '<div class="tricks"></div><div class="box mis"></div><div class="box trip"></div><div class="box dia"></div></div>';
    document.body.appendChild(el); paintTeam(); paintStage(); paintMission(); paintTrip(); timer = setInterval(function () { if (el && day().exp) paintTrip(); }, 20000);
    el.addEventListener('click', function (e) {
      if (e.target === el) return close();
      var b = e.target.closest('[data-p]'); if (!b) { if (e.target.closest('.me')) act('pat'); return; }
      var k = b.dataset.p, id = b.dataset.id, S = C.S(), P = day();
      if (k === 'x') close();
      else if (k === 'act') act(b.dataset.k);
      else if (k === 'add') paintTeam(true);
      else if (k === 'join') { if (teamIds().length >= 5) { say('ช่องเต็มแล้ว (5 ตัว) เอาตัวไหนออกก่อนนะ'); return paintTeam(); } S.team = teamIds().slice(1).concat([id]).slice(0, 4); C.save(); paintTeam(); react(me(), null, null, ['🤝', '✨']); }
      else if (k === 'slot') { if (id === S.skin) return act('pat'); paintTeam(id); }
      else if (k === 'drop') { S.team = teamIds().slice(1).filter(function (x) { return x !== id; }); C.save(); paintTeam(); say('พักไว้ก่อนนะ 👋'); }
      else if (k === 'main') { var keep = teamIds().filter(function (x) { return x !== id; }); if (C.setMain(id)) { S.team = keep.slice(0, 4); S.petUse = S.petUse || {}; S.petUse[id] = (S.petUse[id] || 0) + 1; C.save(); paintTeam(); paintStage(); say('👑 ตัวนี้เป็นน้องหลักแล้ว'); react(me(), null, null, ['👑', '✨', '💫']); } }
      else if (k === 'market') { close(); C.market(); }
      else if (k === 'bag') { close(); window.rwPetBag && window.rwPetBag(); }
      else if (k === 'claim') { if (!P.got) { P.got = 1; C.save(); window.rwPetCredit(5); react(me(), null, null, ['🎁', '🪙']); C.beep(700, 1400); paintMission(); } }
      else if (k === 'trip') { var v = TRIPS.filter(function (x) { return x[0] === id; })[0]; P.exp = { id: id, end: Date.now() + v[3] * 60000 }; C.save(); say('ไปก่อนนะ เดี๋ยวเอาของมาฝาก 👋'); react(me(), null, null, ['👋', '🎒']); paintTrip(); }
      else if (k === 'back') { var x = P.exp; if (!x || x.end > Date.now()) return; var tr = TRIPS.filter(function (v) { return v[0] === x.id; })[0] || TRIPS[0]; var rw = Math.max(0, Math.min(tr[4], 30 - (P.expRw || 0))); S.trips = (S.trips || 0) + 1; var f = FINDS[S.trips % FINDS.length]; P.exp = null; P.expRw = (P.expRw || 0) + rw; diary('กลับจาก' + tr[2] + ' เจอ ' + f + (rw ? ' ได้ ' + rw + ' RW' : '')); C.save(); if (rw) window.rwPetCredit(rw); say('เจอ ' + f + (rw ? ' • +' + rw + ' RW' : ' (ครบเพดานวันนี้แล้ว)')); react(me(), null, null, ['🎁', '✨']); paintTrip(); }
      else if (k === 'do') { var t = TRICKS.filter(function (x) { return x[0] === id; })[0]; S.tricks = S.tricks || {}; S.tricks[id] = (S.tricks[id] || 0) + 1; mv = t[4]; react(me()); C.beep(600, 1000); say(S.name + ' ทำท่า "' + t[2] + '" ได้แล้ว!'); did('trick', 'ฝึกท่า ' + t[2] + ' สำเร็จ'); act('trick'); }
    });
  }
  window.rwPetPlay = open;
})();
