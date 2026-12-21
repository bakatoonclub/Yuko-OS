/* v2.381 หน้าต่างเมนูลอย (เดสก์ท็อป): ลาก/ย่อ-ขยายขนาด/เลื่อนอิสระ จำตำแหน่ง • แท็บ 🏠 Home (ค่าเริ่มต้น: นาฬิกา วันที่ ทักทาย ทางลัด วิดเจ็ตสด) และ ☰ เมนูทั้งหมด (ค้นหาได้) • เปิดด้วยปุ่ม 🪟 ในแถบซ้าย หรือกด M */
(function () {
  const esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const sfx = function (n) { try { window.rwMagic && window.rwMagic.sfx && window.rwMagic.sfx[n](); } catch (e) {} };
  const K = 'rw_mw_v1'; let el = null, tab = 'home', clk = 0, mini = false;
  const desk = function () { try { return matchMedia('(min-width:768px) and (pointer:fine)').matches; } catch (e) { return false; } };
  function cfg() { try { return Object.assign({ x: 120, y: 90, w: 520, h: 560 }, JSON.parse(localStorage.getItem(K) || '{}')); } catch (e) { return { x: 120, y: 90, w: 520, h: 560 }; } }
  function save() { if (!el) return; try { localStorage.setItem(K, JSON.stringify({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: mini ? cfg().h : el.offsetHeight })); } catch (e) {} }
  function css() {
    if (document.getElementById('rwMwCss')) return; const c = document.createElement('style'); c.id = 'rwMwCss';
    c.textContent = '#rwMw{position:fixed;z-index:9350;display:flex;flex-direction:column;min-width:340px;min-height:220px;max-width:96vw;max-height:94vh;resize:both;overflow:hidden;border-radius:22px;color:#fff;background:linear-gradient(160deg,rgba(30,27,75,.97),rgba(15,23,42,.98));border:1px solid rgba(165,180,252,.4);box-shadow:0 24px 70px -10px rgba(0,0,0,.75),0 0 40px -8px rgba(99,102,241,.6);transform:translateY(18px) scale(.94);opacity:0;transition:transform .34s cubic-bezier(.2,1.25,.4,1),opacity .25s}#rwMw.on{transform:none;opacity:1}#rwMw.out{transform:translateY(16px) scale(.92);opacity:0;transition:transform .22s ease-in,opacity .2s}#rwMw.mini{height:auto!important;min-height:0;resize:none}#rwMw.mini .bd{display:none}'
      + '#rwMw .hd{display:flex;align-items:center;gap:6px;padding:10px 12px;cursor:grab;user-select:none;border-bottom:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03)}#rwMw .hd:active{cursor:grabbing}#rwMw .hd img{width:26px;height:26px}#rwMw .hd b{font-size:14px;margin-right:6px}#rwMw .tb{padding:6px 12px;border-radius:12px;font-size:12.5px;font-weight:800;background:rgba(255,255,255,.07);color:#fff}#rwMw .tb.on{background:rgba(167,139,250,.45)}#rwMw .hb{width:30px;height:30px;border-radius:10px;background:rgba(255,255,255,.1);color:#fff;font-size:13px}#rwMw .sp{flex:1}'
      + '#rwMw .bd{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:14px;-webkit-overflow-scrolling:touch}'
      + '#rwMw .clock{text-align:center;padding:14px 8px 10px;border-radius:18px;background:radial-gradient(circle at 50% 0,rgba(129,140,248,.35),rgba(255,255,255,.03) 70%);border:1px solid rgba(255,255,255,.1)}#rwMw .clock .t{font-size:46px;font-weight:900;letter-spacing:.02em;line-height:1.05;background:linear-gradient(90deg,#67e8f9,#c4b5fd,#f9a8d4);-webkit-background-clip:text;background-clip:text;color:transparent;font-variant-numeric:tabular-nums}#rwMw .clock .d{font-size:12.5px;color:#c7d2fe;margin-top:4px}#rwMw .clock .g{font-size:13.5px;font-weight:800;margin-top:6px}'
      + '#rwMw .sec{font-size:11px;font-weight:800;letter-spacing:.12em;color:#94a3b8;margin:14px 2px 6px}#rwMw .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:8px}#rwMw .sc{display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 6px;border-radius:16px;background:linear-gradient(145deg,rgba(255,255,255,.09),rgba(255,255,255,.03));border:1px solid rgba(165,180,252,.2);color:#fff;font-size:12px;font-weight:700;transition:transform .15s,border-color .2s,box-shadow .2s}#rwMw .sc:hover{border-color:rgba(165,180,252,.6);box-shadow:0 6px 18px -6px rgba(129,140,248,.8);transform:translateY(-2px)}#rwMw .sc:active{transform:scale(.95)}#rwMw .sc span{font-size:24px;line-height:1}#rwMw .sc i{font-style:normal;position:absolute}'
      + '#rwMw .wg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}#rwMw .w{padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);font-size:12px;color:#cbd5e1}#rwMw .w b{display:block;font-size:20px;color:#fff;margin-top:2px}#rwMw .w.hot{border-color:rgba(251,191,36,.6);box-shadow:0 0 14px -4px rgba(251,191,36,.7)}'
      + '#rwMw input.q{width:100%;height:38px;border-radius:12px;padding:0 12px;background:rgba(255,255,255,.1);color:#fff;border:1px solid rgba(255,255,255,.14);outline:0;font-size:13.5px;margin-bottom:10px}'
      + '#rwMw .menus{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px}#rwMw .menus button{text-align:left;padding:9px 12px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:#fff;display:flex;gap:10px;align-items:center}#rwMw .menus button:hover{border-color:rgba(165,180,252,.55);background:rgba(129,140,248,.14)}#rwMw .menus svg{width:20px;height:20px;flex:none}'
      + '#rwMwBtn{display:flex;align-items:center;gap:8px;width:100%;margin:0 0 10px;padding:8px 12px;border-radius:12px;font-size:12.5px;font-weight:800;color:#ddd6fe;background:linear-gradient(120deg,rgba(99,102,241,.3),rgba(236,72,153,.22));border:1px solid rgba(165,180,252,.35)}#rwMwBtn:hover{border-color:#a5b4fc}#rwMwBtn kbd{margin-left:auto;font-size:10px;padding:1px 6px;border-radius:6px;background:rgba(255,255,255,.12)}'
      + '@media (prefers-reduced-motion:reduce){#rwMw{transition:none}}';
    document.head.appendChild(c);
  }
  const th = function (d) { return d.toLocaleDateString('th-TH', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); };
  function greet(h) { return h < 5 ? '🌙 ดึกแล้วนะ พักผ่อนบ้าง' : h < 11 ? '🌅 อรุณสวัสดิ์' : h < 14 ? '☀️ สวัสดีตอนเที่ยง' : h < 18 ? '🌤️ สวัสดีตอนบ่าย' : '🌆 สวัสดีตอนเย็น'; }
  function who() { try { const u = getCurrentUser(); return u ? String(u.displayName || u.username || '') : ''; } catch (e) { return ''; } }
  const SC = [['🗞️', 'ฟีดข่าว', function () { switchTab('home'); }], ['💌', 'แชตเพื่อน', function () { switchTab('friends-chat'); }], ['🌀', 'ประตูข้ามมิติ', function () { window.rwWorld && window.rwWorld.open(); }], ['📜', 'ภารกิจ', function () { window.rwQuest && window.rwQuest.open(); }], ['🐾', 'น้องสัตว์เลี้ยง', function () { window.rwPet && window.rwPet.open && window.rwPet.open(); }], ['👥', 'ปาร์ตี้', function () { window.rwPartyOpen && window.rwPartyOpen(); }], ['🛍️', 'ตลาดน้อง', function () { window.rwPetMarket && window.rwPetMarket(); }], ['💬', 'แชตโลก', function () { window.rwWorldChat && window.rwWorldChat.open(); }], ['🛠️', 'สร้างแมพ', function () { window.rwMapMaker && window.rwMapMaker.open(); }], ['🎟️', 'โค้ดรับของ', function () { window.rwRedeemOpen && window.rwRedeemOpen(); }], ['⚡', 'ความลื่น/สเปก', function () { window.rwPerfPanel && window.rwPerfPanel(); }], ['🎛️', 'ลูกเล่น & ธีม', function () { window.rwFxOpen && window.rwFxOpen(); }]];
  function widgets() {
    let q = 0, dm = 0, pet = null, on = ''; try { q = window.rwQuest && window.rwQuest.ready ? window.rwQuest.ready() : 0; } catch (e) {} try { const u = state.dmUnread || {}; dm = Object.keys(u).reduce(function (a, k) { return a + (Number(u[k]) || 0); }, 0); } catch (e) {} try { pet = window.rwPetArena && window.rwPetArena.info(); } catch (e) {} try { on = (document.getElementById('deskOnlineCount') || {}).textContent || ''; } catch (e) {}
    return '<div class="wg"><div class="w' + (q ? ' hot' : '') + '">📜 ภารกิจรอรับรางวัล<b>' + q + '</b></div><div class="w' + (dm ? ' hot' : '') + '">💌 ข้อความใหม่<b>' + dm + '</b></div>' + (pet ? '<div class="w">' + esc(pet.icon || '🐾') + ' น้อง ' + esc(pet.name) + '<b>Lv ' + esc(pet.plv || pet.blv || 1) + '</b></div>' : '') + (on && on !== '●' ? '<div class="w">🟢 เพื่อนออนไลน์<b>' + esc(on) + '</b></div>' : '') + '</div>';
  }
  function home() {
    const n = new Date(), nm = who();
    return '<div class="clock"><div class="t" id="rwMwT">' + n.toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }) + '</div><div class="d">' + th(n) + '</div><div class="g">' + greet(n.getHours()) + (nm ? ' ' + esc(nm) : '') + '</div></div>'
      + '<div class="sec">วิดเจ็ต</div><div id="rwMwW">' + widgets() + '</div><div class="sec">ทางลัด</div><div class="grid">' + SC.map(function (s, i) { return '<button type="button" class="sc" data-mw="sc" data-i="' + i + '"><span>' + s[0] + '</span>' + esc(s[1]) + '</button>'; }).join('') + '</div>';
  }
  function menus(qs) {
    const src = Array.prototype.slice.call(document.querySelectorAll('#menuCardGrid button.menu-card')).filter(function (b) { return b.id !== 'rwMwCard'; }); const f = String(qs || '').toLowerCase();
    return '<input class="q" data-mw="q" placeholder="ค้นหาเมนู…" value="' + esc(qs || '') + '"><div class="menus">' + src.map(function (b, i) { const t = (b.getAttribute('data-menu-label') || b.textContent || '').replace(/\s+/g, ' ').trim(); if (f && t.toLowerCase().indexOf(f) < 0) return ''; return '<button type="button" data-mw="m" data-i="' + i + '">' + (b.querySelector('svg') ? b.querySelector('svg').outerHTML : '') + '<span>' + (b.querySelector('.block') ? b.querySelector('.block').innerHTML : esc(t)) + '</span></button>'; }).join('') + '</div>';
  }
  function draw() {
    if (!el) return; const bd = el.querySelector('.bd'); const sc = bd.scrollTop; bd.innerHTML = tab === 'home' ? home() : menus(el.__q || ''); bd.scrollTop = sc;
    el.querySelectorAll('.tb').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-t') === tab); }); try { if (typeof ensureLucideIcons === 'function') ensureLucideIcons(2); } catch (e) {}
    if (tab === 'menu') { const q = bd.querySelector('input.q'); if (q && el.__focus) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }
  }
  function open() {
    if (!desk()) { try { switchTab('menu'); } catch (e) {} return; } if (el) { close(); return; } css(); const c = cfg();
    el = document.createElement('div'); el.id = 'rwMw'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'เมนูลอย');
    el.innerHTML = '<div class="hd"><img src="icons/ghost.svg" alt=""><b>RealWorld</b><button type="button" class="tb" data-mw="tab" data-t="home">🏠 Home</button><button type="button" class="tb" data-mw="tab" data-t="menu">☰ เมนูทั้งหมด</button><span class="sp"></span><button type="button" class="hb" data-mw="min" aria-label="ย่อ">—</button><button type="button" class="hb" data-mw="x" aria-label="ปิด">✕</button></div><div class="bd"></div>';
    el.style.left = Math.max(0, Math.min(innerWidth - 360, c.x)) + 'px'; el.style.top = Math.max(0, Math.min(innerHeight - 120, c.y)) + 'px'; el.style.width = Math.min(innerWidth - 20, c.w) + 'px'; el.style.height = Math.min(innerHeight - 20, c.h) + 'px';
    document.body.appendChild(el); tab = 'home'; mini = false; draw(); requestAnimationFrame(function () { requestAnimationFrame(function () { el && el.classList.add('on'); }); }); sfx('up');
    clk = setInterval(function () { if (!el) return; const t = document.getElementById('rwMwT'); if (t) t.textContent = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }); const w = document.getElementById('rwMwW'); if (w && Math.floor(Date.now() / 1000) % 5 === 0) w.innerHTML = widgets(); }, 1000);
    el.addEventListener('click', onClick); el.addEventListener('input', function (e) { if (e.target.getAttribute('data-mw') === 'q') { el.__q = e.target.value; el.__focus = 1; draw(); } });
    let dr = null; const hd = el.querySelector('.hd');
    hd.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; dr = { x: e.clientX - el.offsetLeft, y: e.clientY - el.offsetTop }; try { hd.setPointerCapture(e.pointerId); } catch (er) {} });
    hd.addEventListener('pointermove', function (e) { if (!dr) return; el.style.left = Math.max(-200, Math.min(innerWidth - 120, e.clientX - dr.x)) + 'px'; el.style.top = Math.max(0, Math.min(innerHeight - 50, e.clientY - dr.y)) + 'px'; });
    hd.addEventListener('pointerup', function () { if (dr) { dr = null; save(); } }); new ResizeObserver(function () { if (el && el.classList.contains('on') && !mini) save(); }).observe(el);
  }
  function close() { if (!el) return; const w = el; el = null; clearInterval(clk); w.classList.remove('on'); w.classList.add('out'); sfx('down'); setTimeout(function () { w.remove(); }, 260); }
  function onClick(e) {
    const b = e.target.closest('[data-mw]'); if (!b) return; const a = b.getAttribute('data-mw');
    if (a === 'x') return close(); if (a === 'min') { mini = !mini; el.classList.toggle('mini', mini); sfx('tap'); return; }
    if (a === 'tab') { tab = b.getAttribute('data-t'); el.__focus = tab === 'menu'; sfx('tap'); return draw(); }
    if (a === 'sc') { sfx('tap'); const s = SC[+b.getAttribute('data-i')]; try { s && s[2](); } catch (er) {} return; }
    if (a === 'm') { sfx('tap'); const src = Array.prototype.slice.call(document.querySelectorAll('#menuCardGrid button.menu-card')).filter(function (x) { return x.id !== 'rwMwCard'; })[+b.getAttribute('data-i')]; if (src) { try { src.click(); } catch (er) {} } }
  }
  function btn() {
    const nav = document.querySelector('aside nav'); if (!nav || document.getElementById('rwMwBtn')) return; if (!desk()) return;
    const b = document.createElement('button'); b.type = 'button'; b.id = 'rwMwBtn'; b.innerHTML = '🪟 เมนูลอย <kbd>M</kbd>'; b.addEventListener('click', open); nav.parentNode.insertBefore(b, nav);
  }
  document.addEventListener('keydown', function (e) { if (e.key !== 'm' && e.key !== 'M' || e.ctrlKey || e.metaKey || e.altKey) return; const t = e.target && e.target.tagName; if (t === 'INPUT' || t === 'TEXTAREA' || (e.target && e.target.isContentEditable)) return; if (!desk()) return; open(); });
  setInterval(btn, 3000); setTimeout(btn, 1200);
  window.rwMenuWin = { open: open, close: close };
})();
