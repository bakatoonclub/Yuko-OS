/* v2.543 ปุ่มลูกตา: เจ้าของดูแอปในมุมมองของยศ/บุคคล — อ้างอิงสิทธิ์จริงจาก C.defaultPerms + เอกสาร roles/สิทธิ์พิเศษ */
(function () {
  if (window.__rwViewAsUi) return; window.__rwViewAsUi = 1;
  var V = window.__rwViewAs, $ = function (i) { return document.getElementById(i); }, E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var realOwner = function () { var C = CU(); return !!C && C.user.emailVerified && String(C.user.email || '').toLowerCase() === OWNER_REAL; };
  var EYE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle class="pu" cx="12" cy="12" r="3.2"/></svg>';
  var GR = [['music', '🎼 ส่งเพลง'], ['voice', '🎙️ นักพากย์ / Creator'], ['art', '🎨 นักวาด'], ['sup', '💎 ผู้สนับสนุน']];
  var chip = function (role) { var r = (window.RW_RANK_UI || {})[role] || ['👤 สมาชิก', '#475569', '#fff']; if (role === 'suspended') r = ['⛔ ถูกระงับ', '#b45309', '#fff']; if (role === 'banned') r = ['🚫 ถูกแบน', '#991b1b', '#fff']; return r; };
  function start(v) { sessionStorage.setItem('rw_viewas', JSON.stringify(v)); location.reload(); }
  function exit() { sessionStorage.removeItem('rw_viewas'); location.reload(); }

  var sel = null;
  function perms() { var C = window.YukoCloud, p = Object.assign({}, C.defaultPerms(sel.role), sel.perms || {}); return C.PERM_LIST.map(function (x) { return [x[1], !!p[x[0]]]; }); }
  function draw() {
    var el = $('rwVa'); if (!el) return; var C = window.YukoCloud, roles = Object.keys(C.ROLE_LABELS).filter(function (r) { return r !== 'owner'; });
    el.querySelector('.rl').innerHTML = roles.map(function (r) { var c = chip(r); return '<button type="button" data-r="' + r + '" class="' + (sel.role === r && !sel.uid ? 'on' : '') + '" style="--c:' + c[1] + '"><i></i>' + E(c[0]) + '</button>'; }).join('');
    el.querySelector('.gr').innerHTML = GR.map(function (g) { return '<button type="button" data-g="' + g[0] + '" aria-pressed="' + !!sel.grants[g[0]] + '" class="' + (sel.grants[g[0]] ? 'on' : '') + '">' + g[1] + '</button>'; }).join('');
    var ps = perms(); el.querySelector('.pm').innerHTML = ps.map(function (p) { return '<span class="' + (p[1] ? 'y' : 'n') + '">' + (p[1] ? '✓ ' : '✕ ') + E(p[0]) + '</span>'; }).join('');
    el.querySelector('.go').innerHTML = EYE + ' ดูในมุมมอง ' + E(sel.uid ? sel.name : chip(sel.role)[0]);
  }
  function people(q) {
    q = String(q || '').trim().toLowerCase(); var C = CU();
    var l = (state.users || []).filter(function (u) { return u.cloudUid && u.cloudUid !== C.user.uid && (!q || String(u.displayName || '').toLowerCase().indexOf(q) >= 0 || String(u.username || '').toLowerCase().indexOf(q) >= 0); }).slice(0, q ? 12 : 8);
    $('rwVa').querySelector('.pp').innerHTML = l.map(function (u) { return '<button type="button" data-u="' + E(u.cloudUid) + '" class="' + (sel.uid === u.cloudUid ? 'on' : '') + '"><img src="' + E(u.avatar || makeInitialsAvatar(u.displayName || u.username)) + '" alt=""><span>' + E(u.displayName || u.username) + '</span></button>'; }).join('') || '<small>ไม่พบชื่อนี้</small>';
  }
  async function pick(uid) {
    var C = CU(), u = (state.users || []).find(function (x) { return x.cloudUid === uid; }) || {};
    var get = function (c) { return C.db.collection(c).doc(uid).get().then(function (d) { return d.exists ? d.data() : null; }); };
    try {
      var r = await Promise.all(['roles', 'musicEditors', 'voiceActors', 'supporters', 'drawers'].map(get)), d = r[0] || {};
      var role = C.ROLE_LABELS[d.role] && d.role !== 'owner' ? d.role : 'member';
      if (role === 'suspended' && Number(d.suspendedUntil || 0) > 0 && Number(d.suspendedUntil) <= Date.now()) { role = 'member'; d = {}; }
      sel = { role: role, perms: d.perms && typeof d.perms === 'object' ? d.perms : null, uid: uid, name: u.displayName || u.username || 'สมาชิก', grants: { music: !!r[1], voice: !!r[2], art: !!r[4], sup: !!r[3] && (!r[3].until || r[3].until > Date.now()) } };
      draw(); people($('rwVa').querySelector('input').value);
    } catch (e) { showToast('อ่านสิทธิ์ของคนนี้ไม่สำเร็จ ลองใหม่อีกครั้ง', 'warn'); }
  }
  function open() {
    if (!realOwner()) return showToast('ใช้ได้เฉพาะเจ้าของระบบค่ะ', 'warn');
    if ($('rwVa')) return; sel = V ? JSON.parse(JSON.stringify(V)) : { role: 'member', perms: null, grants: {} }; sel.grants = sel.grants || {};
    var el = document.createElement('div'); el.id = 'rwVa'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'ดูมุมมองตามยศ');
    el.innerHTML = '<div class="sh"><div class="hd"><span class="ey">' + EYE + '</span><div><b>ดูในมุมมองของ…</b><small>เห็นเมนูและปุ่มตามสิทธิ์จริงของยศนั้น</small></div><button type="button" class="x" aria-label="ปิด">✕</button></div>'
      + '<h5>เลือกยศ</h5><div class="rl"></div><h5>หรือเจาะจงบุคคล</h5><input type="search" placeholder="ค้นหาชื่อสมาชิก"><div class="pp"></div><h5>สิทธิ์พิเศษ</h5><div class="gr"></div><h5>สิทธิ์ที่ได้</h5><div class="pm"></div>'
      + '<p>ระหว่างดู ทุกปุ่มกดลองได้ แต่จะไม่บันทึกอะไรจริง ข้อมูลที่เห็นยังเป็นของบัญชีเรา ไม่ใช่แชตหรือข้อมูลส่วนตัวของคนนั้น</p><button type="button" class="go"></button></div>';
    document.body.appendChild(el); draw(); people('');
    el.querySelector('input').addEventListener('input', function (e) { people(e.target.value); });
    el.addEventListener('click', function (e) {
      if (e.target === el || e.target.closest('.x')) return el.remove(); var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.r) { sel = { role: b.dataset.r, perms: null, grants: {} }; draw(); people(el.querySelector('input').value); }
      else if (b.dataset.g) { sel.grants[b.dataset.g] = !sel.grants[b.dataset.g]; draw(); }
      else if (b.dataset.u) pick(b.dataset.u);
      else if (b.classList.contains('go')) start(sel);
    });
  }
  window.rwViewAs = { open: open, exit: exit };

  /* ---------- แถบระหว่างดู ---------- */
  if (V) {
    var sup = function () { return !!(V.grants || {}).sup; }; window.rwIsSupporter = sup;
    var fix = function () { /* ธงเจ้าของแบบเก่าที่ฝังในเครื่อง (ไม่ถูกบันทึก เพราะการเขียนถูกกั้น) */
      var u = (state.users || []).find(function (x) { return x.id === state.currentUserId; }); if (u) { u.isSuperAdmin = false; u.role = V.role === 'admin' ? 'admin' : 'member'; }
      var C = window.YukoCloud; if (C && C.signOut !== exit) C.signOut = exit;
      if (C && C.ready && C.user && !realOwner()) exit();
    };
    fix(); setInterval(fix, 700);
    var c = chip(V.role), bar = document.createElement('div'); bar.id = 'rwVaBar'; bar.style.setProperty('--c', c[1]);
    bar.innerHTML = '<button type="button" data-v="open" aria-label="เปลี่ยนมุมมอง"><span class="ey">' + EYE + '</span><span class="tx"><small>กำลังดูแบบ</small><b>' + E(V.uid ? V.name + ' • ' + c[0] : c[0]) + '</b></span></button><button type="button" data-v="err" hidden></button><button type="button" data-v="exit">ออก</button>';
    document.documentElement.appendChild(bar);
    var dy = null, mv = 0; bar.addEventListener('pointerdown', function (e) { dy = e.clientY - bar.getBoundingClientRect().top; mv = 0; });
    window.addEventListener('pointermove', function (e) { if (dy == null) return; var y = e.clientY - dy; if (!mv && Math.abs(y - bar.getBoundingClientRect().top) < 6) return; mv = 1; bar.style.bottom = 'auto'; bar.style.top = Math.max(4, Math.min(innerHeight - 60, y)) + 'px'; });
    window.addEventListener('pointerup', function () { dy = null; setTimeout(function () { mv = 0; }, 30); });
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-v]'); if (!b) return; e.stopPropagation(); if (mv) return; var k = b.dataset.v;
      if (k === 'exit') exit(); else if (k === 'open') open(); else window.alert('ข้อผิดพลาดที่พบระหว่างดูมุมมองนี้\n\n' + window.__rwVaErr.slice(-8).join('\n'));
    });
    setInterval(function () { var n = window.__rwVaErr.length, b = bar.querySelector('[data-v=err]'); b.hidden = !n; b.textContent = '⚠️ ' + n; }, 1500);
  } else {
    /* ปุ่มลูกตาในหัวศูนย์จัดการ/สตูดิโอ */
    setInterval(function () {
      if (document.hidden || !realOwner()) return;
      ['rwHub', 'rwStd'].forEach(function (id) { var h = $(id), t = h && h.querySelector('b'); if (!t || h.querySelector('.rwVaBtn')) return; var b = document.createElement('button'); b.type = 'button'; b.className = 'rwVaBtn'; b.title = 'ดูมุมมองตามยศ'; b.setAttribute('aria-label', 'ดูมุมมองตามยศ'); b.innerHTML = EYE; b.addEventListener('click', function (e) { e.stopPropagation(); open(); }); t.insertAdjacentElement('afterend', b); });
    }, 700);
  }
  var css = document.createElement('style'); css.id = 'rwVaCss';
  css.textContent = '.rwVaBtn{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;margin-left:8px;border-radius:50%;color:#fff;background:linear-gradient(135deg,#0ea5e9,#8b5cf6);vertical-align:middle;flex:none}.pu{transform-origin:12px 12px;animation:rwVaBl 4.5s infinite}@keyframes rwVaBl{0%,92%,100%{scale:1 1}96%{scale:1 .1}}'
    + '#rwVa{position:fixed;inset:0;z-index:2147483645;background:rgba(2,6,23,.78);display:flex;align-items:flex-end;justify-content:center;color:#fff}#rwVa .sh{width:100%;max-width:520px;max-height:92dvh;overflow-y:auto;overscroll-behavior:contain;padding:16px 16px calc(16px + env(safe-area-inset-bottom));border-radius:28px 28px 0 0;background:linear-gradient(180deg,#1b1838,#0f1020);border:1px solid rgba(255,255,255,.1)}@media(min-width:700px){#rwVa{align-items:center}#rwVa .sh{border-radius:28px}}'
    + '#rwVa .hd{display:flex;align-items:center;gap:12px}#rwVa .hd b{display:block;font-size:18px}#rwVa small{font-size:12px;color:#a5b4fc}#rwVa .x{margin-left:auto;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.1)}#rwVa .ey{width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#0ea5e9,#8b5cf6)}#rwVa h5{margin:16px 0 8px;font-size:13px;font-weight:800;color:#c7d2fe}'
    + '#rwVa .rl{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px}#rwVa .rl button{display:flex;align-items:center;gap:9px;min-height:48px;padding:0 12px;border-radius:16px;font-size:13.5px;font-weight:800;text-align:left;background:rgba(255,255,255,.06);border:2px solid transparent}#rwVa .rl i{width:12px;height:12px;border-radius:50%;background:var(--c);flex:none}#rwVa .on{border-color:#a78bfa!important;background:rgba(139,92,246,.28)!important}'
    + '#rwVa input{width:100%;height:46px;padding:0 14px;border-radius:14px;font-size:16px;color:#fff;background:#0b0c18;border:1px solid rgba(255,255,255,.14)}#rwVa .pp{display:flex;gap:8px;overflow-x:auto;margin-top:8px;padding-bottom:4px}#rwVa .pp button{flex:none;width:78px;padding:8px 4px;border-radius:16px;border:2px solid transparent;background:rgba(255,255,255,.05);font-size:11.5px}#rwVa .pp img{width:44px;height:44px;border-radius:50%;object-fit:cover;margin:0 auto 5px;display:block}#rwVa .pp span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '#rwVa .gr,#rwVa .pm{display:flex;flex-wrap:wrap;gap:7px}#rwVa .gr button{min-height:44px;padding:0 14px;border-radius:99px;font-size:13px;font-weight:700;background:rgba(255,255,255,.07);border:2px solid transparent}#rwVa .pm span{padding:5px 10px;border-radius:99px;font-size:12px;font-weight:700}#rwVa .pm .y{background:rgba(34,197,94,.18);color:#86efac}#rwVa .pm .n{background:rgba(148,163,184,.12);color:#94a3b8}#rwVa p{margin:14px 0;font-size:12.5px;line-height:1.6;color:#cbd5e1}#rwVa .go{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;min-height:52px;border-radius:18px;font-size:15.5px;font-weight:900;background:linear-gradient(135deg,#0ea5e9,#8b5cf6)}'
    + '#rwVaBar{position:fixed;left:50%;translate:-50% 0;bottom:calc(env(safe-area-inset-bottom,0px) + 112px);touch-action:none;z-index:2147483646;display:flex;align-items:center;gap:6px;max-width:calc(100vw - 20px);padding:5px;border-radius:99px;background:#0f1020;color:#fff;border:2px solid #8b5cf6;box-shadow:0 10px 30px rgba(0,0,0,.55);font-family:inherit}#rwVaBar button{min-height:40px;border-radius:99px;font-size:13px;font-weight:800}#rwVaBar [data-v=open]{display:flex;align-items:center;gap:8px;min-width:0;padding-right:8px;text-align:left}#rwVaBar .ey{width:38px;height:38px;border-radius:50%;background:var(--c);display:flex;align-items:center;justify-content:center;flex:none}#rwVaBar .tx{min-width:0}#rwVaBar small{display:block;font-size:10.5px;color:#a5b4fc}#rwVaBar b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:44vw}#rwVaBar [data-v=err]{padding:0 10px;background:rgba(245,158,11,.25)}#rwVaBar [data-v=exit]{padding:0 16px;background:rgba(255,255,255,.14)}@media(prefers-reduced-motion:reduce){.pu{animation:none}}';
  document.head.appendChild(css);
})();
