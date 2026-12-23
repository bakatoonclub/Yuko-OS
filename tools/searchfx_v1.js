/* v2.489 ช่องค้นหาทุกช่อง: ปุ่มล้าง • ช่องหาคน: แนะนำชื่อ (ตรงสุดก่อน) คนที่เข้าดูบ่อย และประวัติค้นหา ล้างได้ — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwSf) return; window.__rwSf = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var isSearch = function (i) { return i && i.tagName === 'INPUT' && (i.type === 'search' || i.type === 'text') && !i.hasAttribute('data-cr') && (/ค้นหา|search/i.test((i.placeholder || '') + ' ' + i.id) || i.hasAttribute('data-find')); };
  var PEOPLE = /ชื่อ|เพื่อน|สมาชิก|คน|@username/;
  var isPeople = function (i) { return isSearch(i) && !/เพลง|ของ|ตลาด|เมนู|เครื่องมือ|ความจำ|ชุด|ไอเทม/.test(i.placeholder || '') && (PEOPLE.test(i.placeholder || '') || /Member|pymk|Admin|Tag/i.test(i.id) || i.hasAttribute('data-find')); };
  var key = function () { return 'rw_sf_' + (state.currentUserId || 'guest'); };
  var load = function () { try { return Object.assign({ h: [], f: {}, off: false }, JSON.parse(localStorage.getItem(key()) || '{}')); } catch (e) { return { h: [], f: {}, off: false }; } };
  var save = function (d) { try { localStorage.setItem(key(), JSON.stringify(d)); } catch (e) {} };
  function seen(id) { var d = load(); if (d.off || !id || id === state.currentUserId) return; var x = d.f[id] || { n: 0 }; x.n++; x.at = Date.now(); d.f[id] = x; var ks = Object.keys(d.f); if (ks.length > 60) ks.sort(function (a, b) { return d.f[a].at - d.f[b].at; }).slice(0, ks.length - 60).forEach(function (k) { delete d.f[k]; }); save(d); }
  function remember(t) { t = String(t || '').trim().slice(0, 40); var d = load(); if (d.off || t.length < 2) return; d.h = [t].concat(d.h.filter(function (x) { return x !== t; })).slice(0, 8); save(d); }
  if (typeof openMemberProfile === 'function') { var om = openMemberProfile; openMemberProfile = function (id, skip) { if (!skip) try { seen(id); } catch (e) {} return om.apply(this, arguments); }; }

  var box = null, cur = null;
  function hide() { if (box) { box.remove(); box = null; } }
  function people(q) {
    var d = load(), f = function (u) { return (d.f[u.id] && d.f[u.id].n) || 0; };
    var list = (state.users || []).filter(function (u) { return u && u.id !== state.currentUserId && (u.displayName || u.username); });
    if (!q) return list.filter(f).sort(function (a, b) { return f(b) - f(a) || d.f[b.id].at - d.f[a.id].at; }).slice(0, 6);
    var rank = function (u) { var n = String(u.displayName || '').toLowerCase(), h = String(u.username || '').toLowerCase(); return n === q || h === q ? 4 : n.indexOf(q) === 0 || h.indexOf(q) === 0 ? 3 : n.indexOf(q) >= 0 || h.indexOf(q) >= 0 ? 2 : 0; };
    return list.map(function (u) { return { u: u, r: rank(u) }; }).filter(function (x) { return x.r; }).sort(function (a, b) { return b.r - a.r || f(b.u) - f(a.u) || String(a.u.displayName).localeCompare(String(b.u.displayName), 'th'); }).slice(0, 8).map(function (x) { return x.u; });
  }
  function show(inp) {
    if (!isPeople(inp) || !inp.isConnected || state.loggedOut) return hide();
    cur = inp; var q = inp.value.trim().toLowerCase().replace(/^@/, ''), d = load(), ps = people(q), hs = q ? [] : d.h;
    if (!box) {
      box = document.createElement('div'); box.id = 'rwSfBox';
      box.addEventListener('pointerdown', function (e) { e.preventDefault(); });
      box.addEventListener('click', act);
      document.body.appendChild(box);
    }
    var row = function (u) { return '<button type="button" class="p" data-u="' + E(u.id) + '"><img src="' + E(u.avatar || makeInitialsAvatar(u.displayName || u.username)) + '" alt=""><span><b>' + E(u.displayName || u.username) + '</b><small>@' + E(u.username || '') + '</small></span></button>'; };
    var h = '';
    if (hs.length) h += '<div class="t">ค้นหาล่าสุด</div><div class="hs">' + hs.map(function (t) { return '<span><button type="button" data-h="' + E(t) + '">' + E(t) + '</button><button type="button" data-del="' + E(t) + '" aria-label="ลบคำนี้">✕</button></span>'; }).join('') + '</div>';
    if (ps.length) h += '<div class="t">' + (q ? 'รายชื่อที่ตรง' : 'ดูบ่อย') + '</div>' + ps.map(row).join('');
    else if (q) h += '<div class="t">ไม่พบชื่อที่ตรง</div>';
    h += '<div class="ft"><button type="button" data-clear>🧹 ล้างประวัติและคนที่ดูบ่อย</button><button type="button" data-off>' + (d.off ? '▶ เปิดเก็บประวัติ' : '🙈 ไม่เก็บประวัติ') + '</button></div>';
    box.innerHTML = h;
    var r = inp.getBoundingClientRect(), vh = (window.visualViewport && window.visualViewport.height) || innerHeight;
    box.style.left = Math.max(8, Math.min(r.left, innerWidth - 308)) + 'px'; box.style.width = Math.min(Math.max(r.width, 300), innerWidth - 16) + 'px';
    box.style.top = (r.bottom + 6) + 'px'; box.style.maxHeight = Math.max(150, Math.min(360, vh - r.bottom - 14)) + 'px';
  }
  function setVal(inp, v) { inp.value = v; inp.dispatchEvent(new Event('input', { bubbles: true })); }
  function act(e) {
    var b = e.target.closest('button'); if (!b || !cur) return; var d = load();
    if (b.hasAttribute('data-clear')) { d.h = []; d.f = {}; save(d); return show(cur); }
    if (b.hasAttribute('data-off')) { d.off = !d.off; if (d.off) { d.h = []; d.f = {}; } save(d); return show(cur); }
    if (b.dataset.del !== undefined) { d.h = d.h.filter(function (x) { return x !== b.dataset.del; }); save(d); return show(cur); }
    if (b.dataset.h !== undefined) { setVal(cur, b.dataset.h); return show(cur); }
    var u = (state.users || []).find(function (x) { return x.id === b.dataset.u; }); if (!u) return;
    var inp = cur, name = u.displayName || u.username; remember(name);
    setVal(inp, name); hide(); inp.blur();
    /* ช่องที่ใช้กรองรายการ (แอดมิน/เลือกเพื่อน) คงชื่อไว้ • ช่องหาคนทั่วไปเปิดโปรไฟล์เลย */
    if (inp.id !== 'cloudAdminSearch' && !inp.hasAttribute('data-find') && !/Tag/i.test(inp.id)) openMemberProfile(u.id); /* ห้ามส่ง true: ค่านั้นแปลว่าอัปเดตเฉพาะตอนโปรไฟล์เปิดอยู่แล้ว */
  }
  /* ปุ่มล้างคำค้น (ปุ่มเดียวลอยตามช่องที่กำลังพิมพ์) */
  var xb = document.createElement('button'); xb.type = 'button'; xb.id = 'rwSfX'; xb.textContent = '✕'; xb.setAttribute('aria-label', 'ล้างคำค้นหา'); xb.hidden = true; document.body.appendChild(xb);
  var target = null;
  xb.addEventListener('pointerdown', function (e) { e.preventDefault(); });
  xb.addEventListener('click', function () { if (!target) return; setVal(target, ''); target.focus(); place(); if (isPeople(target)) show(target); });
  function place() {
    if (!target || !target.isConnected || !target.value || !target.offsetParent) { off(); return; }
    var r = target.getBoundingClientRect(); if (r.width < 60 || r.bottom < 0 || r.top > innerHeight) { off(); return; }
    /* v2.566 ช่องอยู่หลังหน้าต่างอื่นหรือเลื่อนพ้นกรอบ → ซ่อน ✕ ไม่ให้ลอยค้าง */
    if (document.activeElement !== target) { var at = document.elementFromPoint(r.left + Math.min(40, r.width / 3), r.top + r.height / 2); if (at && at !== target && at !== xb && !target.contains(at) && !at.contains(target)) { off(); return; } }
    if (xb.hidden) xb.hidden = false; xb.style.left = (r.right - 32) + 'px'; xb.style.top = (r.top + r.height / 2 - 13) + 'px';
  }
  document.addEventListener('focusin', function (e) { var i = e.target; if (i === xb) return; if (!isSearch(i)) { return; } target = i; place(); if (isPeople(i)) show(i); });
  document.addEventListener('input', function (e) { var i = e.target; if (!isSearch(i)) return; target = i; place(); if (document.activeElement === i && isPeople(i)) show(i); }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && isSearch(e.target)) { remember(e.target.value); hide(); } if (e.key === 'Escape') hide(); }, true);
  document.addEventListener('focusout', function (e) { if (e.target !== cur) return; setTimeout(function () { if (document.activeElement !== cur) hide(); }, 200); });
  function off() { if (!xb.hidden) xb.hidden = true; } /* v2.555 เขียนเฉพาะตอนเปลี่ยน */
  setInterval(place, 500); window.addEventListener('scroll', function () { place(); }, true);
  var css = document.createElement('style'); css.id = 'rwSfCss';
  css.textContent = '#rwSfX{position:fixed;z-index:99991;width:26px;height:26px;min-width:0!important;min-height:0!important;padding:0!important;border-radius:99px;background:rgba(148,163,184,.35);color:#fff;font-size:11px}#rwSfX[hidden]{display:none}' +
    '#rwSfBox{position:fixed;z-index:99990;overflow-y:auto;overscroll-behavior:contain;padding:8px;border-radius:18px;background:#161326;color:#fff;border:1px solid rgba(167,139,250,.35);box-shadow:0 16px 40px rgba(0,0,0,.6)}#rwSfBox .t{font-size:11px;font-weight:900;color:#94a3b8;margin:4px 6px}#rwSfBox .p{display:flex;width:100%;align-items:center;gap:10px;padding:7px;border-radius:12px;text-align:left}#rwSfBox .p:active{background:rgba(139,92,246,.3)}#rwSfBox .p img{width:32px;height:32px;border-radius:99px;object-fit:cover}#rwSfBox .p b,#rwSfBox .p small{display:block;font-size:13px}#rwSfBox .p small{font-size:11px;color:#94a3b8}#rwSfBox .hs{display:flex;flex-wrap:wrap;gap:6px;margin:0 4px 6px}#rwSfBox .hs span{display:inline-flex;border-radius:99px;background:rgba(255,255,255,.09)}#rwSfBox .hs button{padding:5px 9px;font-size:12px;min-height:0!important;min-width:0!important}#rwSfBox .ft{display:flex;justify-content:space-between;gap:6px;border-top:1px solid rgba(255,255,255,.1);margin-top:6px;padding-top:6px}#rwSfBox .ft button{font-size:11px;color:#c4b5fd;padding:4px}';
  document.head.appendChild(css);
})();
