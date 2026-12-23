/* สถานะและการแจ้งเตือนโควตาสำหรับเจ้าของ */
(function () {
  if (window.rwQuotaOrb) return;
  var $ = function (i) { return document.getElementById(i); }, get = function (k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }, put = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var own = function () { var C = window.YukoCloud; return !!(C && C.user && C.myRole === 'owner') && !window.__rwViewAs; }, Q = function () { return window.rwQuota; }, day = function () { return Q().day(); };
  var NM = { g: 'ปกติ', y: 'เริ่มใกล้เต็ม', r: 'ใกล้เต็มมาก', f: 'เต็มแล้ว' }, COL = { g: ['#34d399', '#10b981'], y: ['#fde047', '#f59e0b'], r: ['#fb7185', '#e11d48'], f: ['#fb7185', '#e11d48'] };
  function info() { var q = Q(), m = q && q.total(), full = !!(q && q.full()), p = full ? 100 : m && m.lim ? Math.min(100, Math.round(m.n / m.lim * 100)) : null; return { p: p, n: m ? m.n : null, lim: m ? m.lim : 50000, s: full ? 'f' : p == null ? '' : p >= 85 ? 'r' : p >= 60 ? 'y' : 'g', save: !!(m && m.save) }; }
  var logKey = 'rw_qt_log', alertKey = 'rw_qt_notice_v2';
  var L = get(logKey, []);
  var pulled = false;
  async function pull() {
    var C = window.YukoCloud;
    if (pulled || !own() || !C.db || Q().full() || window.rwSave) return;
    pulled = true;
    try {
      var snap = await C.db.collection('users').doc(C.user.uid).collection('private').doc('qlog').get();
      if (snap.exists) {
        var seen = new Set();
        L = (snap.data().L || []).concat(get(logKey, L)).filter(function (entry) {
          var key = entry && entry.k + entry.t;
          if (!entry || seen.has(key)) return false;
          seen.add(key); return true;
        }).sort(function (a, b) { return a.t - b.t; }).slice(-120);
        put(logKey, L);
      }
    } catch (e) {}
  }
  function log(k, fields) {
    L = get(logKey, L).concat(Object.assign({ k: k, t: Date.now() }, fields)).slice(-120);
    put(logKey, L);
  }
  var tm = function (t) { return new Date(t).toLocaleString('th-TH', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); }, dur = function (ms) { var m = Math.max(1, Math.round(ms / 60000)); return m < 60 ? m + ' นาที' : Math.floor(m / 60) + ' ชม. ' + (m % 60 ? m % 60 + ' นาที' : ''); };
  var pending = get(alertKey, {}), timer = 0, nextCheck = 0;
  function alertState() {
    return get(alertKey, pending) || {};
  }
  function notify(kind, current) {
    var total = Q().total();
    var buckets = new Map();
    Object.entries(total?.c || {}).forEach(function (entry) {
      var key = entry[0].replace(/^~/, ''), count = Number(entry[1]);
      if (Number.isFinite(count) && count > 0) buckets.set(key, (buckets.get(key) || 0) + count);
    });
    var top = Array.from(buckets).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 3);
    var shown = top.reduce(function (sum, entry) { return sum + entry[1]; }, 0);
    var count = Math.max(total?.n || 0, shown);
    var lines = top.map(function (entry) {
      var name = { old: 'เครื่องที่ใช้แอปรุ่นเก่า', bump: 'อัปเดตสำเนาข้อมูล', gate: 'ตรวจสิทธิ์เข้าถึงเสียง' }[entry[0]] || CN[entry[0]] || entry[0];
      return escapeHtml(name) + ' ' + Math.round(entry[1] / count * 100) + '%';
    });
    var previous = $('rwQtK');
    if (previous) previous.remove();
    clearTimeout(timer);
    var card = document.createElement('div');
    card.id = 'rwQtK'; card.setAttribute('role', 'status');
    card.dataset.s = kind;
    card.innerHTML = '<div><b></b><p></p><small></small></div><button type="button" aria-label="ปิดแจ้งเตือน">✕</button>';
    card.querySelector('b').textContent = kind === 'near' ? 'โควตาอ่านใกล้เต็ม' : 'ฐานข้อมูลกลับมาปกติ';
    card.querySelector('p').textContent = current.n == null ? 'โหมดประหยัดพักงานเบื้องหลัง' : 'ใช้โควตาอ่านประมาณ ' + Math.min(100, Math.round(current.n / current.lim * 100)) + '%';
    card.querySelector('small').innerHTML = lines.length ? 'อ่านมากที่สุด · ' + lines.join(' · ') : '';
    card.querySelector('button').addEventListener('click', function () { card.remove(); });
    document.body.appendChild(card);
    timer = setTimeout(function () { card.remove(); }, 9000);
  }
  function check(reachable) {
    if (!own() || !Q() || document.hidden) return;
    var i = info(), state = alertState(), today = day(), pct = i.n == null ? null : i.n / i.lim;
    var legacyFull = get('rw_qt_full', 0);
    if (i.s === 'f' || state.active === 'full' || legacyFull) {
      if (!reachable) {
        if (i.s === 'f' && state.active !== 'full') {
          state.active = 'full'; pending = state; put(alertKey, state); log('full', { p: i.p });
        }
        return;
      }
    } else if (pct != null && pct >= .75) {
      if (state.near !== today) {
        state.near = today; state.active = 'near'; pending = state; put(alertKey, state);
        log('near', { p: i.p }); notify('near', i);
      }
      return;
    } else if (state.active !== 'near' || pct == null || pct > .65) return;
    state.active = ''; put('rw_qt_full', 0);
    if (state.ok !== today) {
      state.ok = today; pending = state; put(alertKey, state);
      log('ok', { p: i.n == null ? null : Math.round(pct * 100) }); notify('ok', i);
    } else { pending = state; put(alertKey, state); }
  }
  function update() { draw(); check(false); }
  function recheck() {
    if (!own() || !Q() || document.hidden || Date.now() < nextCheck || Q().full() ||
        (!get('rw_qt_full', 0) && alertState().active !== 'full')) return;
    nextCheck = Date.now() + 60000;
    Q().probe().then(function (result) { if (result === false) check(true); });
  }
  window.addEventListener('rwquota', update);
  window.addEventListener('rwquotaok', function () { draw(); check(true); });
  window.addEventListener('rwquotameter', update);
  /* ---- ปุ่มลอย ---- */
  var pos = get('rw_qt_pos', null), drag = null;
  function draw() {
    var b = $('rwQtO'), i = info(); if (!own() || !i.s || $('rwQtB')) { if (b) b.remove(); return; } if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'rwQtO'; b.dataset.rwFloat = '1'; b.innerHTML = '<i class="au"></i><span><b></b><small>โควตา</small></span>'; document.body.appendChild(b); place(b); hook(b); }
    b.dataset.s = i.s; b.style.setProperty('--p', i.p + '%'); b.style.setProperty('--a', COL[i.s][0]); b.style.setProperty('--b', COL[i.s][1]); var t = i.s === 'f' ? 'เต็ม' : i.p + '%', q = b.querySelector('b'); if (q.textContent !== t) q.textContent = t; b.setAttribute('aria-label', 'โควตาฐานข้อมูล ' + t + ' ' + NM[i.s]);
  }
  function place(b) { var x = pos ? pos.x : 0, y = pos ? pos.y : .3, W = innerWidth, H = innerHeight; b.style.left = Math.max(8, Math.min(W - 60, x * W + (pos ? 0 : 8))) + 'px'; b.style.top = Math.max(64, Math.min(H - 150, y * H)) + 'px'; }
  function hook(b) {
    b.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, l: b.offsetLeft, t: b.offsetTop, m: 0 }; try { b.setPointerCapture(e.pointerId); } catch (er) {} });
    b.addEventListener('pointermove', function (e) { if (!drag) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.m && Math.hypot(dx, dy) < 7) return; drag.m = 1; b.style.left = Math.max(8, Math.min(innerWidth - 60, drag.l + dx)) + 'px'; b.style.top = Math.max(64, Math.min(innerHeight - 150, drag.t + dy)) + 'px'; });
    b.addEventListener('pointerup', function () { var d = drag; drag = null; if (!d) return; if (d.m) { pos = { x: b.offsetLeft / innerWidth, y: b.offsetTop / innerHeight }; put('rw_qt_pos', pos); } else open(); }); b.addEventListener('pointercancel', function () { drag = null; });
    b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  }
  window.addEventListener('resize', function () { var b = $('rwQtO'); if (b) place(b); });
  /* v2.576 ข้อมูลละเอียด + ความรู้ */
  var N = function (n) { return Number(n || 0).toLocaleString('th-TH'); }, CN = { posts: 'โพสต์', comments: 'คอมเมนต์', stories: 'สตอรี่', users: 'ข้อมูลสมาชิก', pets: 'สัตว์เลี้ยง', messages: 'ข้อความแชต', worldChat: 'แชตโลก', musicLib: 'คลังเพลง', petVoice: 'เสียงน้อง', devices: 'ข้อมูลเครื่อง', catalog: 'ร้านค้าและไอเท็ม', market: 'ตลาด', config: 'ตั้งค่าระบบ', roles: 'ยศและสิทธิ์', notifications: 'แจ้งเตือน', presence: 'สถานะออนไลน์', friends: 'เพื่อน', groups: 'กลุ่ม', duels: 'ท้าดวล', notes: 'โน้ต', bugs: 'แจ้งบั๊ก', memes: 'มีม', private: 'ข้อมูลส่วนตัว', items: 'กล่องของและแจ้งเตือน', views: 'ยอดชม', follows: 'ผู้ติดตาม', likes: 'ถูกใจ', arenaFeed: 'ข่าวสนามประลอง', feedback: 'ความเห็นถึงทีม' };
  function nameOf(x) { var s = x[0] === '~', k = x.replace('~', ''); return (x === 'old' ? 'เครื่องที่ยังไม่อัปเดต' : k === 'bump' ? 'อัปเดตสำเนาทีละชิ้น' : k === 'gate' ? 'ตรวจอายุผู้ฟังเสียง' : CN[k] || k) + (s ? ' (เซิร์ฟเวอร์)' : ''); }
  function more(i) {
    var R = (Q().reads && Q().reads()) || {}, c = R.d === day() ? R.c || {} : {}, K = Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }), sum = K.reduce(function (a, x) { return a + c[x]; }, 0), top = K.slice(0, 6), mx = top.length ? c[top[0]] : 1, full = i.s === 'f';
    var row = function (ic, t) { return '<div class="rw"><i>' + ic + '</i><span>' + t + '</span></div>'; }, box = function (t, h, on) { return '<details' + (on ? ' open' : '') + '><summary>' + t + '</summary><div>' + h + '</div></details>'; };
    return box(full ? 'ตอนนี้อะไรใช้ได้ อะไรหยุดพัก' : 'ถ้าเต็มจะเกิดอะไรขึ้น', row('✅', 'รูป คลิป เพลง และเสียงยังเปิดได้ เพราะเก็บอยู่คนละที่') + row('✅', 'ข้อมูลที่เคยโหลดไว้ในเครื่องยังดูได้') + row('⏸️', 'โพสต์ แชต และสตอรี่ใหม่ยังไม่ขึ้นจนกว่าจะเริ่มรอบใหม่') + row('🛡️', 'ข้อมูลไม่หาย แค่อ่านไม่ได้ชั่วคราว'), full)
      + (function () { var T = (Q().total() || {}).c || {}, A = Object.keys(T).sort(function (a, b) { return T[b] - T[a]; }).slice(0, 10), mx = A.length ? T[A[0]] : 1; return A.length ? box('ทั้งแอปใช้ไปกับอะไร', A.map(function (x) { var s = x[0] === '~', k = x.replace('~', ''), nm = x === 'old' ? 'เครื่องที่ยังไม่อัปเดต' : k === 'bump' ? 'อัปเดตสำเนาทีละชิ้น' : k === 'gate' ? 'ตรวจอายุผู้ฟังเสียง' : CN[k] || k; return '<div class="cb"><span>' + escapeHtml(nm + (s ? ' (เซิร์ฟเวอร์)' : '')) + '</span><b>' + N(T[x]) + '</b><i style="width:' + Math.max(3, Math.round(T[x] / mx * 100)) + '%"></i></div>'; }).join(''), true) : ''; })()
      + box('เครื่องนี้อ่านไป ' + N(sum) + ' ครั้งวันนี้', top.length ? top.map(function (x) { return '<div class="cb"><span>' + escapeHtml(CN[x] || x) + '</span><b>' + N(c[x]) + '</b><i style="width:' + Math.max(3, Math.round(c[x] / mx * 100)) + '%"></i></div>'; }).join('') : row('🌙', 'ยังไม่มีการอ่านจากเครื่องนี้ในรอบนี้'))
      + box('โควตาคืออะไร', '<p>ทุกครั้งที่แอปดึงข้อมูล 1 ชิ้นจากคลาวด์ (เช่น โพสต์ 1 โพสต์ หรือข้อความ 1 ข้อความ) นับเป็น 1 ครั้ง ถ้ามีคน 20 คนเปิดฟีดที่มี 50 โพสต์ จะเท่ากับ 1,000 ครั้ง</p><p>แพ็กเกจฟรีของ Firebase ให้ต่อวัน:</p><dl><dt>อ่าน</dt><dd>50,000 ครั้ง</dd><dt>เขียน</dt><dd>20,000 ครั้ง</dd><dt>ลบ</dt><dd>20,000 ครั้ง</dd><dt>พื้นที่เก็บ</dt><dd>1 GB (รวมทั้งหมด)</dd></dl><p>เริ่มนับใหม่ตอนเที่ยงคืนเวลาแปซิฟิกของสหรัฐฯ ตรงกับบ่าย 3 ของไทยในหน้าหนาว และบ่าย 2 ในหน้าร้อน</p>')
      + box('สีของปุ่มบอกอะไร', row('🟢', 'ใช้ไม่ถึง 60% สบายๆ') + row('🟡', 'ใช้ 60–84% เริ่มเยอะ ถึง 70% ระบบจะลดการดึงข้อมูลเบื้องหลัง') + row('🔴', 'ใช้ 85% ขึ้นไป หรือเต็มแล้ว'))
      + box('แอปช่วยประหยัดอย่างไร', row('📦', 'ข้อมูลที่ทุกคนใช้เหมือนกันอ่านครั้งเดียวแล้วแจกทุกเครื่อง') + row('💤', 'ปิดจอหรือไม่ได้แตะนานๆ แอปหยุดดึงข้อมูล') + row('🔋', 'ใช้ตั้งแต่ 70% ระบบดึงข้อมูลสำรองเบื้องหลังห่างขึ้น') + row('🛑', 'เกิน 88% หรือเครื่องเดียวอ่านเกิน 5,000 ครั้ง ระบบเบรกการดึงเบื้องหลังเอง') + row('✏️', 'มีคนโพสต์ ระบบอ่านแค่ชิ้นที่เปลี่ยน ไม่อ่านใหม่ทั้งชุด') + row('⌨️', 'สถานะ “กำลังพิมพ์” ไม่ใช้โควตาเลย'))
      + box('อยากให้ไม่เต็มอีก', row('1️⃣', 'ให้สมาชิกเปิดแอปใหม่เพื่ออัปเดต เวอร์ชันเก่ากินโควตามากกว่า') + row('2️⃣', 'เปิดแพ็กเกจ Blaze ใน Firebase: โควตาฟรีเท่าเดิม ส่วนที่เกินคิดเงินตามใช้จริง แนะนำให้ตั้งแจ้งเตือนงบไว้ด้วย'));
  }
  function open() {
    if ($('rwQtP')) return; pull(); var i = info(), d = document.createElement('div'); d.id = 'rwQtP'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'สถานะโควตาฐานข้อมูล'); var LK = { near: ['🟡', 'โควตาใกล้เต็ม'], full: ['🔴', 'โควตาเต็ม'], ok: ['💚', 'กลับมาปกติ'], y: ['🟡', 'ใช้เกิน 60%'], r: ['🟠', 'ใช้เกิน 85%'] };
    var body = function () { return L.length ? L.slice().reverse().slice(0, 40).map(function (x) { var k = LK[x.k] || ['•', x.k]; return '<li><i>' + k[0] + '</i><span><b>' + k[1] + (x.p ? ' (' + x.p + '%)' : '') + '</b><small>' + tm(x.t) + (x.d ? ' • ใช้เวลา ' + dur(x.d) : '') + '</small></span></li>'; }).join('') : '<li class="no">ยังไม่มีเหตุการณ์</li>'; };
    d.innerHTML = '<div class="sh" style="--a:' + COL[i.s || 'g'][0] + ';--b:' + COL[i.s || 'g'][1] + ';--p:' + (i.p || 0) + '%"><div class="hd"><b>🗄️ โควตาฐานข้อมูล</b><button type="button" data-x aria-label="ปิด">✕</button></div><div class="mt"><b>' + (i.s === 'f' ? 'เต็ม' : (i.p == null ? '–' : i.p + '%')) + '</b><span>' + (NM[i.s] || 'กำลังตรวจ') + '</span></div><div class="br"><i></i></div><div class="bd"><p>' + (i.s === 'f' ? 'ฐานข้อมูลตอบว่าเต็ม แปลว่าวันนี้อ่านครบ ' + N(i.lim) + ' ครั้งแล้ว' + (i.n != null && i.n < i.lim ? '<br><small>ตัวนับของแอปเห็นแค่ ' + N(i.n) + ' ครั้ง เพราะนับได้เฉพาะเครื่องที่อัปเดตเวอร์ชันใหม่แล้ว และเพิ่งเริ่มนับ ตัวเลขนี้จะใกล้ความจริงขึ้นเรื่อยๆ</small>' : '') + '<br>' : i.n != null ? 'ทั้งแอปอ่านไปแล้วประมาณ ' + N(i.n) + ' จาก ' + N(i.lim) + ' ครั้ง<br>' : '') + 'เริ่มรอบใหม่ ' + tm(Q().back()) + ' (อีก ' + dur(Q().back() - Date.now()) + ')' + (i.save ? '<br>🔋 เปิดโหมดประหยัดให้ทุกเครื่องแล้ว' : '') + '</p><div data-qs9></div>' + more(i) + '<h5>บันทึกของระบบ (เห็นเฉพาะคุณ)</h5><ul>' + body() + '</ul></div></div>'; document.body.appendChild(d); if (window.rwQuotaStat) window.rwQuotaStat.mount(d.querySelector('[data-qs9]'), nameOf); if (window.rwPolish) window.rwPolish.snd('open');
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('[data-x]')) d.remove(); }); setTimeout(function () { if (d.isConnected) d.querySelector('ul').innerHTML = body(); }, 1500);
  }
  setInterval(function () { update(); recheck(); }, 15000); window.addEventListener('yukocloud:role', update);
  var c = document.createElement('style'); c.id = 'rwQtOCss';
  c.textContent = '#rwQtO{position:fixed;z-index:9150;width:52px;height:52px;padding:0;border-radius:50%;touch-action:none;color:#fff;background:conic-gradient(var(--a) var(--p),rgba(255,255,255,.13) 0);box-shadow:0 8px 22px rgba(0,0,0,.45),0 0 18px color-mix(in srgb,var(--b) 65%,transparent)}#rwQtO .au{position:absolute;inset:-7px;border-radius:50%;background:radial-gradient(circle,transparent 52%,var(--a) 58%,transparent 72%);opacity:.55;animation:rwQtA 2.6s ease-in-out infinite;pointer-events:none}#rwQtO[data-s=y] .au{animation-duration:1.7s}#rwQtO[data-s=r] .au,#rwQtO[data-s=f] .au{animation-duration:1s;opacity:.85}@keyframes rwQtA{50%{transform:scale(1.13);opacity:.2}}#rwQtO span{position:absolute;inset:4px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:50%;background:#12101f}#rwQtO b{font-size:13.5px;line-height:1.1;color:var(--a)}#rwQtO small{font-size:9.5px;color:#cbd5e1}'
    + '#rwQtP{position:fixed;inset:0;z-index:9730;display:flex;align-items:center;justify-content:center;padding:18px;color:#fff;background:rgba(4,5,14,.66)}#rwQtP .sh{display:flex;flex-direction:column;width:100%;max-width:420px;max-height:min(620px,88dvh);padding:16px 18px;border-radius:30px;background:#15132a;box-shadow:0 0 40px color-mix(in srgb,var(--b) 40%,transparent)}#rwQtP .hd{display:flex;align-items:center;justify-content:space-between}#rwQtP .hd b{font-size:17px}#rwQtP .hd button{width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.1)}#rwQtP .mt{display:flex;align-items:baseline;gap:10px;margin-top:4px}#rwQtP .mt b{font-size:38px;color:var(--a)}#rwQtP .mt span{font-size:15px;font-weight:700}#rwQtP .br{height:12px;margin-top:6px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}#rwQtP .br i{display:block;width:var(--p);height:100%;border-radius:99px;background:linear-gradient(90deg,var(--b),var(--a))}#rwQtP p{margin-top:10px;font-size:13.5px;line-height:1.7;color:#d6d3f0}#rwQtP h5{margin:12px 0 4px;font-size:13.5px;font-weight:800;color:#c4b5fd}#rwQtP .bd{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;margin:0 -6px;padding:0 6px}#rwQtP small{font-size:12.5px;color:#b4b0d6}#rwQtP details{margin-top:8px;border-radius:20px;background:rgba(255,255,255,.055)}#rwQtP summary{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:46px;padding:0 16px;font-size:14px;font-weight:700;cursor:pointer;list-style:none}#rwQtP summary::-webkit-details-marker{display:none}#rwQtP summary::after{content:"";flex:none;width:8px;height:8px;border:solid #c4b5fd;border-width:0 2px 2px 0;transform:rotate(45deg);transition:transform .2s}#rwQtP details[open] summary::after{transform:rotate(225deg)}#rwQtP details>div{padding:0 16px 14px;font-size:13.5px;line-height:1.6;color:#d6d3f0}#rwQtP details p{margin:0 0 8px}#rwQtP .rw{display:flex;gap:10px;padding:4px 0}#rwQtP .rw i{flex:none;width:22px;font-style:normal}#rwQtP dl{display:grid;grid-template-columns:1fr auto;gap:4px 12px;margin:0 0 10px;padding:10px 14px;border-radius:16px;background:rgba(255,255,255,.06)}#rwQtP dd{margin:0;font-weight:700;color:#fff}#rwQtP .cb{display:grid;grid-template-columns:1fr auto;gap:3px 10px;padding:5px 0}#rwQtP .cb b{color:#fff}#rwQtP .cb i{grid-column:1/-1;height:6px;border-radius:99px;background:linear-gradient(90deg,#818cf8,#c084fc)}#rwQtP ul{margin:0;padding:0;list-style:none}#rwQtP li{display:flex;align-items:center;gap:11px;padding:9px 2px;border-top:1px solid rgba(255,255,255,.07)}#rwQtP li i{font-style:normal;font-size:17px}#rwQtP li b{display:block;font-size:14px}#rwQtP li small{font-size:12.5px;color:#b8b3d6}#rwQtP .no{color:#9a95bb;font-size:13.5px}'
    + '#rwQtK{position:fixed;z-index:9740;top:calc(env(safe-area-inset-top,0px) + 12px);left:50%;transform:translateX(-50%);width:min(calc(100% - 28px),400px);display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:18px;background:#182620;color:#fff;box-shadow:0 8px 28px #0005;border:1px solid #3d785c}#rwQtK[data-s=near]{background:#2c2519;border-color:#876628}#rwQtK>div{min-width:0;flex:1}#rwQtK b{display:block;font-size:14px}#rwQtK p,#rwQtK small{font-size:12px;color:#e2e8f0;line-height:1.4;margin:3px 0 0}#rwQtK button{flex:none;width:44px;height:44px;border-radius:12px;background:#ffffff15}' ; document.head.appendChild(c);
  window.rwQuotaOrb = { draw: draw, open: open, info: info, log: function () { return L; } };
})();
