/* v2.594 แดนพเนจร 3 มิติ: กดประตู = โหลด world/game.js (ต้นฉบับ tools/world3d) • แมพที่ผู้เล่นสร้างและเครื่องที่ไม่มี WebGL ใช้ฉาก 2D เดิมด้านล่าง
   v2.367 โลกเปิด W1: ฉาก 2D เดินเล่นกับน้อง เก็บของเข้ากระเป๋า (ใช้ API เดิม rwPetGrant/rwPetArena.info/rwPetPool) */
(function () {
  let W = null;
  const esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const SZ = 1800, CAP_IT = 20, CAP_RW = 60, KEY = 'rw_world_d';
  function today() { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function daily() { try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o.d === today() ? o : { d: today(), it: 0, rw: 0 }; } catch (e) { return { d: today(), it: 0, rw: 0 }; } }
  function saveDaily(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function rng(seed) { let s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function css() {
    if (document.getElementById('rwWdCss')) return; const c = document.createElement('style'); c.id = 'rwWdCss';
    c.textContent = '#rwWd{position:fixed;inset:0;z-index:9900;background:#14301c;touch-action:none;user-select:none;-webkit-user-select:none;color:#fff;opacity:0;transition:opacity .3s}#rwWd.on{opacity:1}#rwWd canvas{position:absolute;inset:0;width:100%;height:100%}'
      + '#rwWd .hud{position:absolute;left:0;right:0;top:0;padding:calc(8px + env(safe-area-inset-top)) 10px 0;display:flex;gap:8px;align-items:center;pointer-events:none}#rwWd .pill{padding:6px 12px;border-radius:999px;background:rgba(0,0,0,.45);font-size:12.5px;font-weight:800}'
      + '#rwWd .x{pointer-events:auto;width:38px;height:38px;border-radius:12px;background:rgba(0,0,0,.45);color:#fff;font-size:17px;flex:none}'
      + '#rwWd .act{position:absolute;right:calc(18px + env(safe-area-inset-right));bottom:calc(30px + env(safe-area-inset-bottom));width:76px;height:76px;border-radius:50%;font-size:30px;color:#fff;background:radial-gradient(circle at 35% 30%,#fbbf24,#b45309);box-shadow:0 4px 16px rgba(0,0,0,.5);display:none}#rwWd .act.on{display:block}'
      + '#rwWd .tip{position:absolute;left:0;right:0;bottom:calc(150px + env(safe-area-inset-bottom));text-align:center;font-size:12px;color:#d1fae5;text-shadow:0 1px 3px #000;pointer-events:none}'
      + '#rwWd .pt{position:absolute;inset:0;z-index:5;pointer-events:none;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,#1e1b4b,#020617);animation:rwPtOut 1.3s ease-in .5s forwards}#rwWd .pt i{width:min(70vw,300px);height:min(70vw,300px);border-radius:50%;background:conic-gradient(from 0deg,#22d3ee,#8b5cf6,#ec4899,#22d3ee);-webkit-mask:radial-gradient(circle,transparent 28%,#000 30%,#000 62%,transparent 66%);mask:radial-gradient(circle,transparent 28%,#000 30%,#000 62%,transparent 66%);filter:blur(1px) drop-shadow(0 0 24px #a78bfa);animation:rwPtSpin 1.1s linear infinite,rwPtZoom 1.8s ease-in forwards}#rwWd .pt b{position:absolute;bottom:22%;font-size:15px;letter-spacing:.2em;color:#e9d5ff;text-shadow:0 0 12px #a78bfa}@keyframes rwPtSpin{to{rotate:360deg}}@keyframes rwPtZoom{to{scale:3.2}}@keyframes rwPtOut{to{opacity:0;visibility:hidden}}@media (prefers-reduced-motion:reduce){#rwWd .pt{animation-duration:.01s;animation-delay:.9s}#rwWd .pt i{animation:none}}#rwWd .toast{position:absolute;left:50%;top:calc(70px + env(safe-area-inset-top));transform:translateX(-50%);padding:6px 14px;border-radius:999px;background:rgba(16,185,129,.9);font-size:13px;font-weight:800;opacity:0;transition:opacity .25s;pointer-events:none;white-space:nowrap}#rwWd .toast.on{opacity:1}'
      + '@media (prefers-reduced-motion:reduce){#rwWd{transition:none}}';
    document.head.appendChild(c);
  }
  const GRD = [['0', 'หญ้า', '#3a8a45'], ['1', 'ทราย', '#d9c58a'], ['2', 'หิมะ', '#e8f1f8'], ['3', 'น้ำ (เดินไม่ได้)', '#2b6cb0'], ['4', 'หิน', '#7b8794']];
  const OBJ = [['a', '🌳', 'ต้นไม้', 1], ['b', '🌲', 'สน', 1], ['c', '🏠', 'บ้าน', 1], ['d', '🪨', 'ก้อนหิน', 1], ['e', '🌸', 'ดอกไม้', 0], ['f', '🪧', 'ป้าย', 0], ['g', '⛲', 'น้ำพุ', 1], ['h', '🔥', 'กองไฟ', 0], ['i', '🌾', 'ข้าวสาลี', 0], ['j', '🏕️', 'เต็นท์', 0]];
  const GH = { k_ghost: '#cdbcff', k_pink: '#ffb3d9', k_mint: '#a9f0d6', k_sun: '#ffd98a', k_night: '#7f86d6', k_lava: '#ff8a5c' };
  function core() { return window.rwPetCore && window.rwPetCore.S(); }
  function day3() { const P = core(), a = daily(), b = P && P.wd && P.wd.dd; if (b && b.d === a.d) { a.it = Math.max(a.it, b.it || 0); a.rw = Math.max(a.rw, b.rw || 0); } return a; }
  function keep(d) { saveDaily(d); const P = core(); if (P && P.wd) P.wd.dd = d; }
  /* พักโลกไว้แล้วเปิดหน้าต่างเดิมของแอป ปิดหน้าต่างเมื่อไหร่กลับเข้าโลกต่อ */
  function side(fn, id) { return function (back) { try { fn(); } catch (e) { back(); return; } let n = 0; let seen = 0; const t = setInterval(function () { n++; const on = [].concat(id).some(function (i) { return document.getElementById(i); }); if (on) seen = 1; if (!on && (seen ? n > 2 : n > 14)) { clearInterval(t); back(); } }, 300); }; }
  function android() {
    return /Android/i.test(navigator.userAgentData?.platform || '') ||
      /Android/i.test(navigator.userAgent) ||
      (window.__rwFit && /Linux/i.test(navigator.userAgent));
  }
  function touchWorld() {
    var ipad = /iPad/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.platform));
    var tablet = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) >= 600;
    return android() || ipad || tablet;
  }
  function worldStyle() {
    if (document.getElementById('rwWorldTouchCss')) return;
    const style = document.createElement('style');
    style.id = 'rwWorldTouchCss';
    style.textContent = `
      #rwWd .rwWorldGfxButton { pointer-events: auto; flex: none; min-width: 44px; min-height: 44px; border-radius: 12px; background: #142024; color: #fff; font-size: 17px; }
      #rwWld.rwWorldTouch { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }`; /* v2.621 ขนาดปุ่มและแถบในโลก 3 มิติอยู่ใน tools/world3d/game.js ที่เดียว */
    /* อยู่ในโลก = หน้าหลักข้างหลังหยุดวาดและหยุดแอนิเมชันทั้งหมด (จำตำแหน่งเลื่อนไว้) เครื่องทุ่มให้เกมอย่างเดียว */
    style.textContent += /* v2.635 พักการวาดและจัดหน้าของแอปทั้งก้อนระหว่างเล่น (วัดแล้วเฟรมเพิ่มเกือบครึ่ง) หน้าฟีดและตำแหน่งเลื่อนอยู่ครบ */ 'html.rwInWorld body>.min-h-screen{content-visibility:hidden;contain-intrinsic-size:auto var(--rwShH,100vh);height:var(--rwShH,auto)}html.rwInWorld :is(#rwFanBg,#rwFanM,#ptrPill,#rwFlBin,#rwDwReset,#rwGateB){display:none!important}html.rwInWorld main,html.rwInWorld aside{visibility:hidden!important}html.rwInWorld #rwWld:not(#_):not(#_) :is(header,nav,aside,main,footer){visibility:inherit!important}html.rwInWorld :is(#rwPet,#rwPetBub,#rwWcOrb,#rwQOrb,#rwEvBub,#rwFanD,#rwLogoFab,#rwFcBtn,#rwPsDisc,.fb-floating-nav,#mobileHeader,body>header,body>canvas){display:none!important}html.rwInWorld:not(.rwInW) body>.rwBh9,html.rwInWorld:not(.rwInW) body>.rwBh9 *{animation-play-state:paused!important}html.rwInW :is(#rwMk,#rwBag,#rwPmkW,#rwPf){background:rgba(8,10,20,.42)!important;animation:rwInWi .3s cubic-bezier(.2,1.1,.4,1)}@keyframes rwInWi{from{opacity:0;transform:translateY(26px)}}';
    document.head.appendChild(style);
  }
  /* ระดับภาพ: อัตโนมัติ = ให้เกมเลือกจากชิปแล้ววัดจริง (tools/world3d/chip.js) • รอบก่อนเปิดแล้วเด้ง/ค้าง = เริ่มเบาสุด */
  function worldGraphics() {
    const g = window.rwGfx, v = function (k) { const x = g ? g.gx(k) : 'auto'; return x == null ? 'auto' : x; }, d = v('w3'), s = v('w3s'), f = v('w3f'); let crash = 0; try { crash = +localStorage.getItem('rw_w3_open') || 0; } catch (e) {}
    return { lv: d === 'auto' ? null : Number(d), shadow: s === 'auto' ? null : Boolean(Number(s)), fps: f === 'auto' ? 0 : Number(f) || 0, autoFps: f === 'auto', res: +v('w3r') || 0, far: +v('w3d') || 0, safe: crash > 0 };
  }
  const worldOptions = [
    ['w3', 'รายละเอียด', [['auto', 'อัตโนมัติ'], [0, 'ต่ำ'], [1, 'กลาง'], [2, 'สูง'], [3, 'สูงสุด']]],
    ['w3s', 'เงา', [['auto', 'อัตโนมัติ'], [0, 'ปิด'], [1, 'เปิด']]],
    ['w3f', 'เฟรมต่อวินาที', [['auto', 'อัตโนมัติ'], [30, '30'], [60, '60'], [0, 'ไม่จำกัด']]]
  ];
  function settings(trigger, onClose) {
    if (!window.rwGfx || document.getElementById('rwWorldGfx')) { onClose?.(); return; }
    const dialog = document.createElement('dialog');
    dialog.id = 'rwWorldGfx';
    dialog.setAttribute('aria-labelledby', 'rwWorldGfxTitle');
    dialog.innerHTML = '<form method="dialog"><h2 id="rwWorldGfxTitle">กราฟิกโลกผจญภัย</h2>' +
      worldOptions.map(([key, label, options]) =>
        '<label><span>' + label + '</span><select name="' + key + '">' +
        options.map(([value, name]) => '<option value="' + value + '">' + name + '</option>').join('') +
        '</select></label>').join('') +
      '<p>ค่าที่บันทึกจะใช้เมื่อเข้าโลก 3 มิติครั้งถัดไป</p>' +
      '<footer><button value="cancel">ยกเลิก</button><button value="save">บันทึก</button></footer></form>';
    const form = dialog.querySelector('form');
    for (const [key] of worldOptions) form.elements.namedItem(key).value = String(window.rwGfx.gx(key) ?? 'auto');
    form.addEventListener('submit', function (event) {
      if (event.submitter?.value !== 'save') return;
      for (const [key, , options] of worldOptions) {
        const value = form.elements.namedItem(key).value;
        if (options.some(option => String(option[0]) === value)) window.rwGfx.gx(key, value);
      }
    });
    dialog.addEventListener('close', function () {
      dialog.remove();
      onClose?.();
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    }, { once: true });
    if (!document.getElementById('rwWorldGfxCss')) {
      const style = document.createElement('style');
      style.id = 'rwWorldGfxCss';
      style.textContent = `
        #rwWorldGfx{box-sizing:border-box;width:min(340px,calc(100% - 24px));max-height:calc(100dvh - 24px);overflow:auto;margin:auto;padding:15px;border:1px solid #555c79;border-radius:18px;color:#f5f6ff;background:#202337;color-scheme:dark}
        #rwWorldGfx::backdrop{background:#050713a8}
        #rwWorldGfx h2{margin:0 0 8px;font-size:16px;font-weight:700}
        #rwWorldGfx label{display:grid;grid-template-columns:minmax(0,1fr) minmax(108px,1fr);align-items:center;gap:8px;margin:4px 0;font-size:13px}
        #rwWorldGfx select,#rwWorldGfx button{min-height:44px;padding:0 10px;border:1px solid #555c79;border-radius:9px;background:#30364e;font-size:13px;color:inherit}
        #rwWorldGfx p{margin:8px 0;color:#c4cbe5;font-size:12px}
        #rwWorldGfx footer{display:flex;justify-content:flex-end;gap:8px}
        #rwWorldGfx button[value=save]{background:#345cc0}
      `;
      document.head.appendChild(style);
    }
    document.body.appendChild(dialog);
    try { dialog.showModal(); } catch (error) { dialog.remove(); onClose?.(); }
  }
  function mountSettings(bar, pauseFor) {
    if (!bar) return;
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'ib rwWorldGfxButton';
    button.setAttribute('aria-label', 'ปรับกราฟิก');
    button.title = 'ปรับกราฟิก';
    button.textContent = '⚙';
    button.addEventListener('click', function () {
      if (pauseFor) pauseFor(resume => settings(button, resume));
      else settings(button);
    });
    bar.appendChild(button);
  }
  /* พลังน้องจากหน้าหลัก (เลเวล ชุด การ์ด ตีบวก) อ่านสดทุก 3 วิ */
  let psT = 0, psV = null, psM = ''; function petStat(id) { if (Date.now() - psT > 3000 || !psV) { psT = Date.now(); let i = null; try { i = window.rwPetArena.info(); } catch (e) {} const t = (i && i.st) || {}; psM = (i && i.skin) || ''; psV = { lv: (i && i.plv) || 1, atk: +t.atk || 0, def: +t.def || 0, luk: +t.luk || 0 }; } if (!id || id === psM) return psV; return { lv: psV.lv, atk: Math.round(psV.atk * .8), def: Math.round(psV.def * .8), luk: Math.round(psV.luk * .8) }; } /* ตัวที่ไม่ใช่น้องหลักใช้พลัง 80% */
  function petsOwn() { const P = core(), C = window.rwPetCore; if (!P || !C.pets) return []; return C.pets().map(function (id) { const it = window.rwPetItem(id) || {}; let h = ''; try { h = window.rwPetMini({ skin: id, eq: id === P.skin ? P.eq : (P.eqBy && P.eqBy[id] && P.eqBy[id].eq) || {}, mood: 'happy' }) || ''; } catch (e) {} return { id: id, n: String(id === P.skin ? P.name || it.n || 'น้อง' : it.n || 'น้อง').slice(0, 20), col: GH[id] || it.col || '#cdbcff', main: id === P.skin, html: h }; }); }
  /* น้องตัวหลักยังไม่พร้อมสู้เพราะอะไร ('' = พร้อม) • ตัวอื่นในทีมไม่ป่วยตาม สลับมาแทนได้ */
  let ufT = 0, ufV = ['', '']; function unfit(id) { if (Date.now() - ufT > 700) { ufT = Date.now(); const s = core(); let i = null; try { i = window.rwPetArena.info(); } catch (e) {} ufV = [(s && s.skin) || '', !i || !i.block ? '' : s.dead ? 'ยังไม่ฟื้น' : s.sick ? 'ป่วยอยู่' : 'บาดเจ็บอยู่']; } return id === ufV[0] ? ufV[1] : ''; }
  function treat() { const C = window.rwPetCore, s = core(); ufT = 0; if (!s) return 'ยังไม่มีน้อง'; if (s.dead) return 'ต้องพาน้องกลับมาจากหน้าน้องก่อน'; if (s.sick) { for (let i = 0; i < 3 && s.food < 25 && C.food() > 0; i++) C.feed(); if (s.food < 25) return 'น้องหิวมาก หาอาหารให้ก่อนนะ'; C.med(); return core().sick ? 'ยังรักษาไม่ได้ ลองอีกครั้ง' : ''; } const i = window.rwPetArena.info(); return i && i.block ? 'น้องบาดเจ็บ ใช้ยาสมุนไพรจากกระเป๋าน้อง' : ''; }
  /* ---------- v2.634 เกมหลุด: การ์ดจอถูกตัด = เปิดกลับเองตรงจุดเดิมแบบเบา • ทั้งหน้าถูกระบบปิด = รอบหน้ารู้ได้จากชีพจรที่ค้าง ลดภาพให้ก่อน ส่งเหตุให้ทีมงาน และชวนกลับไปเล่นต่อ ---------- */
  const BT = 'rw_w3_beat'; let bT = 0, lostN = []; const wipe = function () { clearInterval(bT); bT = 0; try { localStorage.removeItem(BT); } catch (e) {} };
  function beat(run) { clearInterval(bT); const s = Date.now(), f = function () { if (window.__rw3d !== run && Date.now() - s > 5000) return wipe(); try { const q = run.box(); localStorage.setItem(BT, JSON.stringify({ s: s, t: Date.now(), h: document.hidden ? 1 : 0, fps: Math.round(q.fps), px: q.pr, st: q.st, at: [q.x, q.z], g: gpuName() })); if (window.rwBox) window.rwBox.sample(q); } catch (e) {} }; f(); bT = setInterval(f, 6000); }
  addEventListener('pagehide', wipe); document.addEventListener('visibilitychange', function () { if (!bT) return; try { const b = JSON.parse(localStorage.getItem(BT) || 'null'); if (b) { b.h = document.hidden ? 1 : 0; b.t = Date.now(); localStorage.setItem(BT, JSON.stringify(b)); } } catch (e) {} });
  function light() { try { localStorage.setItem('rw_w3_st2', String(Math.max(4, +localStorage.getItem('rw_w3_st2') || 0))); localStorage.setItem('rw_w3_at', ''); localStorage.setItem('rw_w3_floor', JSON.stringify({ t: Date.now(), s: 4 })); } catch (e) {} }
  function lost() { wipe(); light(); if (window.rwBox) { window.rwBox.ev('lost', 'การ์ดจอตัดภาพระหว่างเล่น', gpuName()); window.rwBox.end('การ์ดจอตัดภาพ'); } const n = Date.now(); lostN = lostN.filter(function (x) { return n - x < 6e5; }); lostN.push(n); if (lostN.length > 2) { try { showToast('เครื่องนี้พักการ์ดจอบ่อย ลองปิดแอปอื่นแล้วเข้าใหม่อีกครั้ง', 'warn'); } catch (e) {} return; } try { showToast('ภาพหยุดชั่วคราว กำลังพากลับไปที่เดิมแบบเบาลง', 'info'); } catch (e) {} setTimeout(function () { if (!document.getElementById('rwWld')) open(); }, 1300); }
  let b0 = null; try { b0 = JSON.parse(localStorage.getItem(BT) || 'null'); localStorage.removeItem(BT); } catch (e) {} /* อ่านตอนโหลดทันที ก่อนรอบใหม่จะเขียนทับ */
  function died() {
    const b = b0; b0 = null; if (!b || b.h || Date.now() - b.t > 9e5) return; light(); const mins = Math.max(1, Math.round((b.t - b.s) / 6e4)); if (window.rwBox) window.rwBox.ev('died', 'เกมปิดกะทันหันระหว่างเล่น', 'หลังเล่น ' + mins + ' นาที เฟรมล่าสุด ' + b.fps + ' ความคม ' + b.px + ' ขั้นลดภาระ ' + b.st + ' จุด ' + b.at.join(',') + ' ' + b.g);
    if (window.__rwGm || document.getElementById('rwWld') || !window.rwCoin || !window.rwCoin.sheet) return; const o = window.rwCoin.sheet('rwW3D', 'กลับไปผจญภัยต่อไหม', '<p class="nt">เมื่อกี้เกมปิดไปเองระหว่างเล่น ความคืบหน้าบันทึกไว้แล้ว รอบนี้เกมจะใช้ภาพแบบเบาให้เครื่องไม่ร้อน</p><button type="button" class="pri" data-w3go>กลับไปที่เดิม</button>'); if (o) o.addEventListener('click', function (e) { if (e.target.closest('[data-w3go]')) { window.rwCoin.shut(o); setTimeout(function () { open(); }, 320); } });
  }
  setTimeout(died, 4500);
  /* v2.645 อัปเดตระหว่างเล่น: หน้าใหม่เปิดมาแล้วพากลับเข้าโลกเอง มีม่านคลุมตั้งแต่ต้น (วางไว้ใน head) จึงไม่เห็นหน้าแอปแวบ */
  (function () {
    let b = null; try { b = JSON.parse(localStorage.getItem('rw_w3_back') || 'null'); localStorage.removeItem('rw_w3_back'); } catch (e) {} const veil = function () { const v = document.getElementById('rwBk9'); if (v) { v.style.opacity = 0; setTimeout(function () { v.remove(); }, 500); } }; if (!b || !(Date.now() - b.t < 24e4)) return veil();
    const t0 = Date.now(), chk = function () { if (window.__rw3d || Date.now() - t0 > 4e4 || !document.getElementById('rwBk9')) { clearInterval(T); setTimeout(veil, window.__rw3d ? 700 : 0); return; } if (window.__rwGm || document.getElementById('rwWld')) return; let i = null; try { i = state.currentUserId === b.u && !state.loggedOut && window.rwPetArena && window.rwPetArena.info(); } catch (e) {} if (!i || !document.body) return; window.__w3bk = b.s; try { window.rwWorld.open(); } catch (e) {} }; chk.__now = 1; /* ต้องเดินแม้เข้าเกมแล้ว */ const T = setInterval(chk, 400);
  })();
  let verF = null; setInterval(function () { if (verF) try { verF(); } catch (e) {} }, 15000); function newVer() { try { return detectedNewVersion && compareVersions(detectedNewVersion, APP_VERSION) > 0 ? detectedNewVersion : ''; } catch (e) { return ''; } }
  let busy = 0; const flag = function (k) { try { return localStorage.getItem('rw_w3_' + k) !== '0'; } catch (e) { return true; } };
  /* ชื่อชิปกราฟิกของเครื่อง (ใช้เลือกระดับเริ่มต้น ไม่ส่งออกจากตรงนี้) */
  let gN = null; function gpuName() { if (gN) return gN; /* จำไว้: เดิมเปิดการ์ดจอชุดใหม่ทุก 6 วินาทีระหว่างเล่น */ return gN = gpuRead(); }
  function gpuRead() { try { const c = document.createElement('canvas'), g = c.getContext('webgl'), x = g.getExtension('WEBGL_debug_renderer_info'), n = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER) || ''), l = g.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); return n; } catch (e) { return ''; } }
  /* v2.616 เสียงตัวละครในโลก: เสียงที่พากย์แล้ว = ข้อความที่ขึ้นเสมอ ยังไม่มีเสียง = คำพูดในทะเบียน rwW3Cast */
  const MD = { hi: '', mad: 'angry', ko: 'sad' };
  function voice(id, k, far, real) {
    const c = (window.rwW3Cast || {})[id]; if (!c) return ''; let L = []; try { L = window.rwVoiceAll().filter(function (x) { return x.g === id && x.t && (!MD[k] || !x.m.length || x.m.indexOf(MD[k]) >= 0); }); } catch (e) {}
    const v = L[Math.random() * L.length | 0]; if (v) { try { window.rwW3Vox.say(v.u, id, far); } catch (e) {} return v.t; } if (real) return ''; /* real = เฉพาะที่มีเสียงนักพากย์จริง */
    const T = c[k] || c.hi || []; return T[Math.random() * T.length | 0] || '';
  }
  /* v2.628 แจ้งบั๊กจากในเกม: เข้ากล่อง "ข้อเสนอและบั๊ก" เดียวกับในแอป • เรื่องเดิมใน 6 ชม. ไม่ส่งซ้ำ • ตัดข้อมูลส่วนตัวด้วยตัวเดิม */
  async function report(o) {
    const C = window.YukoCloud; if (!C || !C.ready || !C.user || !C.db) return 'login'; const sig = String(o.sig || o.text).replace(/\d+/g, '#').slice(0, 90), k = 'rw_w3_rep'; let L = {}; try { L = JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) {} const now = Date.now(); for (const x in L) if (now - L[x] > 216e5) delete L[x]; if (o.auto && (L[sig] || Object.keys(L).length > 6)) return 'dup';
    let ai = ''; try { if (window.rwDiag && window.rwDiag.block) ai = window.rwDiag.block(o.text); } catch (e) {} let t = (o.auto ? '[เกมตรวจพบเอง] ' : '[แจ้งจากในเกม] ') + o.text + ai + '\n' + o.info; if (typeof redactBugReport === 'function') t = redactBugReport(t); const ua = navigator.userAgent, dev = /iPad/.test(ua) ? 'iPad' : /iPhone/.test(ua) ? 'iPhone' : /Android/.test(ua) ? 'Android' : 'คอม';
    L[sig] = now; try { localStorage.setItem(k, JSON.stringify(L)); } catch (e) {}
    try { await C.db.collection('feedback').add({ uid: C.user.uid, type: 'bug', text: t.slice(0, 1500), ver: APP_VERSION, device: dev + ' ' + screen.width + 'x' + screen.height, at: now, status: 'new', note: '' }); return true; } catch (e) { return 'err'; }
  }
  async function open3(info) {
    if (busy || document.getElementById('rwWld')) return; if (window.rwEarly) { const ok = await new Promise(function (r) { window.rwEarly.terms(r); }); if (!ok || busy || document.getElementById('rwWld')) return; } busy = 1; const P = core() || {}, cu = typeof getCurrentUser === 'function' ? getCurrentUser() || {} : {}, id = P.skin || 'k_ghost', it = window.rwPetItem && window.rwPetItem(id); let h = 0; String(cu.id || 'x').split('').forEach(function (c) { h = (h * 31 + c.charCodeAt(0)) >>> 0; });
    window.__rwGm = 1; const ld = document.createElement('div'); ld.id = 'rwWdLd'; ld.style.cssText = 'position:fixed;inset:0;z-index:9899;display:grid;place-items:center;background:#0e0f12;color:#fff;font-size:16px'; ld.textContent = 'กำลังเปิดประตูสู่ต่างโลก…'; document.body.appendChild(ld); try { window.rwMagic.sfx.up(); } catch (e) {}
    try { if (window.rwPetSyncNow) await window.rwPetSyncNow(); } catch (e) {}
    try {
      const got = await Promise.all([import(new URL('world/game.js?v=' + APP_VERSION, location.href).href), Promise.race([fetch(new URL('world/data.json?v=' + APP_VERSION, location.href).href).then(function (r) { return r.ok ? r.json() : null; }), new Promise(function (ok) { setTimeout(ok, 4000); })]).catch(function () { return null; })]), DT = got[1] || undefined, mod = got[0], D = window.rwDev || {}, H0 = document.documentElement.classList;
      /* v2.628 ต้องอ่านค่ากราฟิกก่อนตั้งธงกันค้าง ไม่งั้นทุกครั้งที่เข้าเกมกลายเป็นโหมดปลอดภัย (ภาพต่ำสุด ปิดเงา ล็อก 30 เฟรม) ทุกเครื่อง */ const gfx0 = worldGraphics(); try { localStorage.setItem('rw_w3_open', '1'); } catch (e) {}
      const run = mod.start({
        tod: function () { return window.__rwTod; }, tier: D.tier === 'low' || H0.contains('rw-lite') || H0.contains('yuko-low-spec') || H0.contains('rw-p-low') ? 'low' : 'ok', gfx: gfx0, gpu: gpuName(),
        gset: function (k, v) { const M = { lv: 'w3', shadow: 'w3s', fps: 'w3f', res: 'w3r', far: 'w3d' }; if (M[k]) window.rwGfx.gx(M[k], v); else try { localStorage.setItem('rw_w3_' + k, v); } catch (e) {} }, gget: function (k) { try { return localStorage.getItem('rw_w3_' + k); } catch (e) { return null; } }, netOn: flag('net'), netTell: function () { return flag('tell'); },
        net: async function () { const C = window.YukoCloud; if (!C || !C.ready || !C.user || !C.user.getIdToken || window.__rwViewAs) return null; return ['wss://yuko-media-app.tetsuyatabasa.workers.dev/?room=w3', ['rw1', await C.user.getIdToken()]]; },
        perf: function (o) { try { localStorage.setItem('rw_w3_pf', JSON.stringify(o)); } catch (e) {} }, me: { name: String(cu.displayName || cu.username || 'นักเดินทาง').slice(0, 24), avatar: cu.avatar || '', hair: ['#5b4a8a', '#3d3348', '#8a5a3c', '#d9a05b', '#e58aa8', '#4b6fb0', '#e9e2d3'][h % 7], cloth: ['#5f8bff', '#ff7fae', '#4fc79a', '#f2a94a', '#9b7bff'][(h >> 3) % 5] },
        pet: { id: id, col: GH[id] || (it && it.col) || '#cdbcff', name: String(info.name || 'น้อง').slice(0, 20), atk: Math.min(8, Math.round((info.plv || 1) / 3)) },
        load: function () { const p = core(); return p && p.wd ? JSON.parse(JSON.stringify(p.wd)) : null; }, save: function (s) { const p = core(); if (!p) return; const dd = day3(); try { const dx = p.wd && p.wd.v === s.v ? (+s.tx || 0) - (+p.wd.tx || 0) : 0; if (dx > 0 && window.rwPetArena) window.rwPetArena.gain(dx / 4, 'world'); } catch (e) {} try { const o0 = p.wd; s.rv = o0 && window.rwWdSig && window.rwWdSig(o0) === window.rwWdSig(s) ? o0.rv || 0 : Math.max((o0 && o0.rv) || 0, s.rv || 0) + 1; } catch (e) {} p.wd = Object.assign(s, { dd: dd }); window.rwPetCore.save(); },
        wc: window.rwWorldChat && window.rwWorldChat.last ? { last: window.rwWorldChat.last, say: window.rwWorldChat.say, pull: window.rwWorldChat.pull } : null, lost: lost, unfit: unfit, treat: treat, cure: function (f) { try { const s = window.rwPetCore.S(); if (!s || s.dead) return; s.health = Math.min(100, (+s.health || 0) + 15 + 15 * f); if (f >= 1) s.sick = false; window.rwPetCore.save(); } catch (e) {} },
        report: report, box: function (t, i) { if (window.rwBox) window.rwBox.ev('game', t, i); }, terms: function (b) { if (window.rwEarly) window.rwEarly.terms(b, 1); else b(); }, early: !!(window.rwEarly && window.rwEarly.on), ver: APP_VERSION,
        room: function () { return Math.max(0, CAP_RW - day3().rw); }, rw: function (n) { const d = day3(), a = Math.min(n, CAP_RW - d.rw); if (a <= 0 || !window.rwPetGrant({ t: 'rw', amt: a })) return 0; d.rw += a; keep(d); return a; },
        item: function () { const d = day3(); let l = []; try { l = window.rwPetPool() || []; } catch (e) {} if (d.it >= CAP_IT || !l.length) return null; const x = l[Math.random() * l.length | 0]; if (!window.rwPetGrant({ t: 'item', item: x.id, n: 1 })) return null; d.it++; keep(d); return x; },
        market: side(function () { window.rwPetMarket(); }, 'rwMk'), bag: side(function () { window.rwPetBag(); }, 'rwBag'), pat: function () { window.rwPetCore.pat(); }, sfx: function (k) { return window.rwW3Vox && window.rwW3Vox.fx ? window.rwW3Vox.fx(k) : 0; }, petStat: petStat, pets: petsOwn, data: DT, zoom: window.__rwFit ? Math.max(1, (window.parent.innerWidth || innerWidth) / innerWidth) : 1,
        isFriend: function (u) { const o = (state.users || []).find(function (x) { return x.cloudUid === u; }), me = getCurrentUser(); return !!(o && me && getFriendStatus(me, o.id) !== 'none'); }, friend: function (u) { const o = (state.users || []).find(function (x) { return x.cloudUid === u; }); if (!o) return false; try { performFriendAction('add', o.id); return true; } catch (e) { return false; } },
        profile: function (u) { const o = (state.users || []).find(function (x) { return x.cloudUid === u; }); if (!o) return false; const m = document.getElementById('memberProfileModal'); try { openMemberProfile(o.id); if (m) { m.style.zIndex = '9950'; } } catch (e) { return false; } return true; },
        newVer: newVer, onVer: function (f) { verF = f; }, update: function (s) { try { window.rwPetCore.save(); } catch (e) {} try { localStorage.setItem('rw_w3_back', JSON.stringify({ t: Date.now(), u: state.currentUserId, s: s || {} })); localStorage.setItem('rw_auto_upd', String(Date.now())); } catch (e) {} reloadLatestVersion(); }, back: function () { const b = window.__w3bk; window.__w3bk = null; return b || null; }, autoUp: function () { const f = (state && state.settings && state.settings.features) || {}; if (f.autoUpdateCheck === false || f.autoApplyUpdate === false) return false; const n = Date.now(); return n - (+localStorage.getItem('rw_auto_upd') || 0) > 6e5 && n - (+localStorage.getItem('yuko_updating_ts') || 0) > 3e5; }, backup: function (o) { const p = core(); if (p && !p.wdOld) p.wdOld = o; }, quest: function (k) { window.rwQuest && window.rwQuest.add(k); }, cast: window.rwW3Cast || {}, voice: voice, voiceAt: function (id, g, x, z) { try { return window.rwW3Vox.at(id, g, x, z); } catch (e) { return false; } }, hush: function () { try { window.rwW3Vox && window.rwW3Vox.stop(); } catch (e) {} },
        news: function () { let s = ''; try { s = localStorage.getItem('rw_w3_nv') || ''; } catch (e) {} const L = (typeof APP_CHANGELOG !== 'undefined' ? APP_CHANGELOG : []).slice(0, 12).filter(function (r) { return !r.for && Array.isArray(r.pub) && r.pub.length; }); return (s ? L.filter(function (r) { return compareVersions(r.v, s) > 0; }).slice(0, 5) : L.slice(0, 1)).map(function (r) { return { v: r.v, pub: r.pub }; }); }, newsSeen: function () { try { localStorage.setItem('rw_w3_nv', APP_VERSION); } catch (e) {} }, coin: window.rwCoin && window.rwCoin.buy ? { gem: window.rwCoin.gem, get: function () { return { b: window.rwCoin.bal(), own: window.rwCoin.own(), left: window.rwCoin.left() }; }, lumi: window.rwCoin.lumi, sync: function () { return window.rwCoin.sync(true); }, buy: window.rwCoin.buy, open: side(function () { window.rwCoin.open(); }, 'rwCnW') } : null, bgm: window.rwBgm || null, bgmUI: function (back) { side(function () { window.rwBgm.open(); }, 'rwBg9')(back); }, actor: function () { const C = window.YukoCloud; return !!(C && C.user && (C.myRole === 'owner' || window.rwVoiceActor)); }, studio: function (id, back) { side(function () { if (window.rwW3Vox) window.rwW3Vox.open(id); else window.rwVoiceStudio('new', id); }, ['rwVx', 'rwVo'])(back); },
        party: window.rwPartyOpen ? side(function () { window.rwPartyOpen(); }, 'rwMg') : null, mart: function (t, back) { side(function () { window.rwPmk.open(t === 'sell' ? 'mine' : 'shop'); }, ['rwPmkW', 'rwPmkS'])(back); },
        listings: async function () { const r = await window.rwPmk.api('list', { o: 0 }); return ((r && r.L) || []).map(function (l) { const i = l.k === 'item' && window.rwPetItem && window.rwPetItem(l.it); return String((i && i.n) || l.nm || 'การ์ดน้อง').slice(0, 14) + '  ' + l.p + ' RW'; }); }, toast: function (t) { showToast(t, 'warn'); }, onExit: function () { wipe(); if (window.rwBox) window.rwBox.end('ออกปกติ'); document.documentElement.classList.remove('rwInWorld'); document.querySelectorAll('body>.rwBh9').forEach(function (x) { x.classList.remove('rwBh9'); }); window.__rw3d = null; window.__rwGm = 0; window.__rwHand = 0; try { localStorage.removeItem('rw_w3_open'); } catch (e) {} try { window.rwLock && window.rwLock.check(); window.rwGate && window.rwGate.tick(); } catch (e) {} }
      });
      const world = document.getElementById('rwWld');
      { const sh = document.querySelector('body>.min-h-screen'); if (sh) document.documentElement.style.setProperty('--rwShH', sh.offsetHeight + 'px'); } /* หยุดเฉพาะของที่อยู่หลังเกมตอนเข้า หน้าต่างที่เปิดทับเกมทีหลังต้องขยับได้ */ [...document.body.children].forEach(function (x) { if (x === world || /^(SCRIPT|STYLE)$/.test(x.tagName)) return; const c = getComputedStyle(x); x.classList.toggle('rwBh9', c.display !== 'none' && !(+c.zIndex >= 9900)); }); document.documentElement.classList.add('rwInWorld'); beat(run); worldStyle(); setTimeout(function () { try { if (window.__rw3d === run) localStorage.setItem('rw_w3_open', '0'); } catch (e) {} }, 9000);
      if (touchWorld()) world?.classList.add('rwWorldTouch');
      window.__rw3d = run; window.__rwHand = Date.now() + 864e5; /* ฟีดหยุดวาดใหม่ระหว่างเล่น */ document.querySelectorAll('main video,main audio').forEach(function (v) { try { v.pause(); } catch (e) {} }); try { window.rwQuest && window.rwQuest.add('wdopen'); } catch (e) {} return true;
    } catch (e) { const x = document.getElementById('rwWld'); if (x) x.remove(); window.__rw3dErr = String(e && e.message || e); window.__rwGm = 0; return false; } finally { busy = 0; ld.remove(); }
  }
  function open(opts) {
    if (busy || W || document.getElementById('rwWld')) return;
    if (!(opts && (opts.g || opts.light)) && !window.__rw3dOff) { let i3 = null; try { i3 = window.rwPetArena && window.rwPetArena.info(); } catch (e) {} /* v2.633 น้องป่วย/บาดเจ็บก็เข้าโลกได้ แค่ยังไม่ช่วยสู้ (A.unfit) */ if (i3) { open3(i3).then(function (ok) { if (ok === false) { window.__rw3dOff = 1; try { showToast('เปิดฉาก 3 มิติไม่ได้ ใช้ฉากเบาแทนก่อน', 'warn'); } catch (e) {} open(opts); } }); return; } }
    const MAP = opts && typeof opts.g === 'string' && typeof opts.o === 'string' && opts.g.length === 576 && opts.o.length === 576 ? opts : null;
    let info = null; try { info = window.rwPetArena && window.rwPetArena.info(); } catch (e) {}
    if (!info) { try { showToast('เปิดน้องสัตว์เลี้ยงก่อนนะ (เมนู → เอฟเฟกต์ → สัตว์เลี้ยง)', 'warn'); } catch (e) {} return; }
    css(); const el = document.createElement('div'); el.id = 'rwWd';
    el.innerHTML = '<canvas></canvas><div class="hud"><button type="button" class="x" aria-label="ออก">✕</button><div class="pill" id="rwWdN"></div><div class="pill" id="rwWdC" style="margin-left:auto"></div></div><div class="tip">ลากนิ้วเพื่อเดิน (คอม: WASD/ลูกศร) • เดินชนของเพื่อเก็บ</div><button type="button" class="act" aria-label="เข้าตลาด">🛍️</button><div class="toast"></div><div class="pt"><i></i><b>อีเทอเรีย</b></div>';
    const mobile = touchWorld();
    if (mobile || opts?.light) el.querySelector('.pt').remove();
    worldStyle();
    mountSettings(el.querySelector('.hud'));
    document.body.appendChild(el); try { window.rwMagic.sfx.up(); } catch (e) {} try { window.rwQuest && window.rwQuest.add('wdopen'); } catch (e) {} requestAnimationFrame(function () { el.classList.add('on'); });
    const cv = el.querySelector('canvas'), cx = cv.getContext('2d'); const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.5);
    const r = rng(367), trees = [], bushes = [], flowers = [];
    for (let i = 0; i < 90; i++) { const x = 80 + r() * (SZ - 160), y = 80 + r() * (SZ - 160); if (Math.hypot(x - SZ / 2, y - SZ / 2) > 170 && Math.hypot(x - (SZ / 2 + 190), y - (SZ / 2 - 40)) > 110) trees.push({ x: x, y: y, s: 0.8 + r() * 0.6 }); }
    for (let i = 0; i < 60; i++) bushes.push({ x: r() * SZ, y: r() * SZ }); for (let i = 0; i < 160; i++) flowers.push({ x: r() * SZ, y: r() * SZ, c: ['#fda4af', '#fde68a', '#bae6fd', '#ddd6fe'][i % 4] });
    if (MAP) { trees.length = 0; bushes.length = 0; flowers.length = 0; }
    const SIGN = MAP ? { x: -999, y: -999 } : { x: SZ / 2 + 190, y: SZ / 2 - 40 };
    const TS = SZ / 24, GC = {}, OE = {}, OB = {}; GRD.forEach(function (g) { GC[g[0]] = g[2]; }); OBJ.forEach(function (o) { OE[o[0]] = o[1]; OB[o[0]] = o[3]; });
    function tb(x, y) { const tx = Math.floor(x / TS), ty = Math.floor(y / TS); if (tx < 0 || ty < 0 || tx > 23 || ty > 23) return true; const i = ty * 24 + tx; return MAP.g[i] === '3' || !!OB[MAP.o[i]]; }
    function drawMap(cam, w, h) { const x0 = Math.max(0, Math.floor(cam.x / TS)), x1 = Math.min(23, Math.floor((cam.x + w) / TS)), y0 = Math.max(0, Math.floor(cam.y / TS)), y1 = Math.min(23, Math.floor((cam.y + h) / TS)); for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) { cx.fillStyle = GC[MAP.g[ty * 24 + tx]] || '#3a8a45'; cx.fillRect(tx * TS, ty * TS, TS + 1, TS + 1); } }
    function pushObjs(ents) { for (let ty = 0; ty < 24; ty++) for (let tx = 0; tx < 24; tx++) { const c = MAP.o[ty * 24 + tx]; if (c === '0' || !OE[c]) continue; (function (c, px, py) { ents.push({ y: py + 18, f: function () { cx.font = '54px serif'; cx.fillText(OE[c], px, py); } }); })(c, tx * TS + TS / 2, ty * TS + TS / 2); } }
    let pool = []; try { pool = (window.rwPetPool && window.rwPetPool()) || []; } catch (e) {}
    let avImg = null; try { const cu = (typeof getCurrentUser === 'function') ? getCurrentUser() : null; if (cu && cu.avatar) { avImg = new Image(); avImg.src = cu.avatar; } } catch (e) {}
    const me = { x: SZ / 2, y: SZ / 2, vx: 0, vy: 0, face: 1 }, pet = { x: SZ / 2 - 40, y: SZ / 2 + 20, ph: 0 }, picks = [], keys = {}, joy = { on: 0, id: -1, ox: 0, oy: 0, dx: 0, dy: 0 };
    W = { el: el, raf: 0, stop: 0 };
    function toast(t) { const q = el.querySelector('.toast'); q.textContent = t; q.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { q.classList.remove('on'); }, 1600); }
    function spawn() {
      if (picks.length >= 8) return; const D2 = day3(); const wantIt = D2.it < CAP_IT && pool.length, wantRw = D2.rw < CAP_RW; if (!wantIt && !wantRw) return;
      const rwP = wantRw && (!wantIt || Math.random() < .35); let x = 60 + Math.random() * (SZ - 120), y = 60 + Math.random() * (SZ - 120); if (Math.hypot(x - me.x, y - me.y) < 120) return; if (MAP && tb(x, y)) return;
      if (rwP) picks.push({ x: x, y: y, k: 'rw', ic: '🪙', a: 1 + (Math.random() * 3 | 0) }); else { const it = pool[Math.random() * pool.length | 0]; if (it && it.id) picks.push({ x: x, y: y, k: 'it', ic: it.ic || '🎁', id: it.id, n: it.n || '' }); }
    }
    for (let i = 0; i < 6; i++) spawn(); const sp = setInterval(spawn, 4000);
    function hud() { const d = day3(); el.querySelector('#rwWdN').textContent = MAP ? '🗺️ ' + String(MAP.name || 'แมพ').slice(0, 24) : '🌀 อีเทอเรีย • ป่าแรกเริ่ม'; el.querySelector('#rwWdC').textContent = '🎒 ' + d.it + '/' + CAP_IT + ' • 🪙 ' + d.rw + '/' + CAP_RW; }
    hud();
    function collect(p) {
      const d = day3(); let ok = false;
      if (p.k === 'rw' && d.rw < CAP_RW) { const a = Math.min(p.a, CAP_RW - d.rw); ok = window.rwPetGrant && window.rwPetGrant({ t: 'rw', amt: a }); if (ok) { d.rw += a; toast('🪙 +' + a + ' RW'); } }
      else if (p.k === 'it' && d.it < CAP_IT) { ok = window.rwPetGrant && window.rwPetGrant({ t: 'item', item: p.id, n: 1 }); if (ok) { d.it++; toast(p.ic + ' ' + p.n + ' เข้ากระเป๋า'); } }
      if (ok) { try { window.rwQuest && window.rwQuest.add('wd'); } catch (e) {} keep(d); hud(); try { window.rwMagic && window.rwMagic.sfx && window.rwMagic.sfx.bloop && window.rwMagic.sfx.bloop(); } catch (e) {} } return ok;
    }
    function solid(x, y) { if (MAP && tb(x, y)) return true; for (let i = 0; i < trees.length; i++) { const t = trees[i]; if (Math.hypot(x - t.x, y - t.y - 14) < 20 * t.s) return true; } return false; }
    const actB = el.querySelector('.act'); function goMarket() { close(); setTimeout(function () { try { window.rwPetMarket && window.rwPetMarket(); } catch (e) {} }, 350); }
    actB.addEventListener('click', goMarket); el.querySelector('.x').addEventListener('click', function () { close(); });
    function kd(e) { if (document.getElementById('rwWorldGfx')) return; const k = e.key.toLowerCase(); if (k === 'escape') { close(); return; } if ((k === 'e' || k === 'enter') && actB.classList.contains('on')) { goMarket(); return; } keys[k] = 1; } function ku(e) { delete keys[e.key.toLowerCase()]; }
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    el.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; if (!joy.on) { joy.on = 1; joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; joy.dx = joy.dy = 0; try { el.setPointerCapture(e.pointerId); } catch (er) {} } });
    el.addEventListener('pointermove', function (e) { if (joy.on && e.pointerId === joy.id) { let dx = e.clientX - joy.ox, dy = e.clientY - joy.oy; const m = Math.hypot(dx, dy), R = 56; if (m > R) { dx = dx / m * R; dy = dy / m * R; joy.ox = e.clientX - dx; joy.oy = e.clientY - dy; } joy.dx = dx / R; joy.dy = dy / R; } });
    function pu(e) { if (e.pointerId === joy.id) { joy.on = 0; joy.dx = joy.dy = 0; } } el.addEventListener('pointerup', pu); el.addEventListener('pointercancel', pu);
    function fit() { cv.width = Math.floor(innerWidth * dpr); cv.height = Math.floor(innerHeight * dpr); } fit(); window.addEventListener('resize', fit);
    function close(now) { if (!W) return; W.stop = 1; cancelAnimationFrame(W.raf); clearInterval(sp); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); window.removeEventListener('resize', fit); const e0 = el; W = null; try { if (!now) window.rwMagic.sfx.down(); } catch (e) {} if (now) e0.remove(); else { e0.classList.remove('on'); setTimeout(function () { e0.remove(); }, 320); } }
    let last = performance.now(), tm = 0;
    function draw(cam) {
      const w = innerWidth, h = innerHeight; cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.fillStyle = '#2f6b3a'; cx.fillRect(0, 0, w, h);
      cx.save(); cx.translate(-cam.x, -cam.y);
      cx.fillStyle = '#35793f'; for (let gx = Math.floor(cam.x / 120) * 120; gx < cam.x + w; gx += 120) for (let gy = Math.floor(cam.y / 120) * 120; gy < cam.y + h; gy += 120) if (((gx / 120 + gy / 120) & 1) === 0) cx.fillRect(gx, gy, 120, 120);
      cx.fillStyle = '#0f2a17'; cx.fillRect(-40, -40, SZ + 80, 40); cx.fillRect(-40, SZ, SZ + 80, 40); cx.fillRect(-40, 0, 40, SZ); cx.fillRect(SZ, 0, 40, SZ);
      cx.fillStyle = '#c4a574'; cx.beginPath(); cx.ellipse(SZ / 2, SZ / 2, 150, 110, 0, 0, 6.3); cx.fill();
      if (MAP) drawMap(cam, w, h);
      flowers.forEach(function (f) { if (f.x > cam.x - 10 && f.x < cam.x + w + 10 && f.y > cam.y - 10 && f.y < cam.y + h + 10) { cx.fillStyle = f.c; cx.beginPath(); cx.arc(f.x, f.y, 3, 0, 6.3); cx.fill(); } });
      cx.font = '26px serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; bushes.forEach(function (b) { if (b.x > cam.x - 30 && b.x < cam.x + w + 30 && b.y > cam.y - 30 && b.y < cam.y + h + 30) cx.fillText('🌿', b.x, b.y); });
      const ents = []; if (MAP) pushObjs(ents); trees.forEach(function (t) { ents.push({ y: t.y, f: function () { cx.font = Math.round(54 * t.s) + 'px serif'; cx.fillText('🌳', t.x, t.y); } }); });
      ents.push({ y: SIGN.y, f: function () { cx.font = '40px serif'; cx.fillText('🏪', SIGN.x, SIGN.y); cx.font = 'bold 11px sans-serif'; cx.fillStyle = '#fff'; cx.fillText('ตลาดสัตว์เลี้ยง', SIGN.x, SIGN.y + 28); } });
      picks.forEach(function (p) { ents.push({ y: p.y, f: function () { const bob = Math.sin(tm * 3 + p.x) * 3; cx.fillStyle = 'rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(p.x, p.y + 12, 11, 4, 0, 0, 6.3); cx.fill(); cx.font = '24px serif'; cx.fillText(p.ic, p.x, p.y + bob); } }); });
      ents.push({ y: pet.y, f: function () { cx.fillStyle = 'rgba(0,0,0,.3)'; cx.beginPath(); cx.ellipse(pet.x, pet.y + 14, 14, 5, 0, 0, 6.3); cx.fill(); cx.font = '34px serif'; cx.fillText(info.icon || '🐾', pet.x, pet.y + Math.abs(Math.sin(pet.ph)) * -5); cx.font = 'bold 10px sans-serif'; cx.fillStyle = '#fff'; cx.fillText(String(info.name || ""), pet.x, pet.y - 26); } });
      ents.push({ y: me.y, f: function () { cx.fillStyle = 'rgba(0,0,0,.3)'; cx.beginPath(); cx.ellipse(me.x, me.y + 16, 16, 6, 0, 0, 6.3); cx.fill(); const by = me.y - Math.abs(Math.sin(tm * 10)) * (me.vx || me.vy ? 3 : 0);
        if (avImg && avImg.complete && avImg.naturalWidth) { cx.save(); cx.beginPath(); cx.arc(me.x, by - 6, 18, 0, 6.3); cx.clip(); cx.drawImage(avImg, me.x - 18, by - 24, 36, 36); cx.restore(); cx.strokeStyle = '#fff'; cx.lineWidth = 2; cx.beginPath(); cx.arc(me.x, by - 6, 18, 0, 6.3); cx.stroke(); } else { cx.font = '36px serif'; cx.fillText('🧑', me.x, by - 4); }
        if (info.hu && info.hu.ic) { cx.font = '16px serif'; cx.fillText(info.hu.ic, me.x + 17, by - 22); } } });
      ents.sort(function (a, b) { return a.y - b.y; }); ents.forEach(function (e) { e.f(); }); cx.restore();
      if (joy.on) { cx.globalAlpha = .35; cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(joy.ox, joy.oy, 56, 0, 6.3); cx.fill(); cx.globalAlpha = .6; cx.beginPath(); cx.arc(joy.ox + joy.dx * 56, joy.oy + joy.dy * 56, 24, 0, 6.3); cx.fill(); cx.globalAlpha = 1; }
    }
    function loop(now) {
      if (!W || W.stop) return;
      W.raf = requestAnimationFrame(loop);
      if (document.hidden || document.getElementById('rwWorldGfx')) { last = now; return; }
      if (mobile && now - last < 1000 / 30 - 2) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now; tm += dt;
      let ix = joy.dx, iy = joy.dy; if (keys.a || keys.arrowleft) ix -= 1; if (keys.d || keys.arrowright) ix += 1; if (keys.w || keys.arrowup) iy -= 1; if (keys.s || keys.arrowdown) iy += 1; const m = Math.hypot(ix, iy); if (m > 1) { ix /= m; iy /= m; }
      const sp2 = 160; me.vx = ix * sp2; me.vy = iy * sp2; const nx = me.x + me.vx * dt, ny = me.y + me.vy * dt; if (!solid(nx, me.y)) me.x = Math.max(20, Math.min(SZ - 20, nx)); if (!solid(me.x, ny)) me.y = Math.max(20, Math.min(SZ - 20, ny)); if (ix) me.face = ix > 0 ? 1 : -1;
      const tx = me.x - me.face * 44, ty = me.y + 18, dd = Math.hypot(tx - pet.x, ty - pet.y); if (dd > 6) { const k = Math.min(1, dt * 4.5); pet.x += (tx - pet.x) * k; pet.y += (ty - pet.y) * k; pet.ph += dt * Math.min(14, dd / 8); }
      for (let i = picks.length - 1; i >= 0; i--) { const p = picks[i]; if (Math.hypot(p.x - me.x, p.y - me.y) < 30 || Math.hypot(p.x - pet.x, p.y - pet.y) < 26) { const was = collect(p); picks.splice(i, 1); if (was) setTimeout(spawn, 1500); } }
      actB.classList.toggle('on', Math.hypot(SIGN.x - me.x, SIGN.y - me.y) < 70);
      draw({ x: Math.max(0, Math.min(SZ - innerWidth, me.x - innerWidth / 2)) + (SZ < innerWidth ? (SZ - innerWidth) / 2 : 0), y: Math.max(0, Math.min(SZ - innerHeight, me.y - innerHeight / 2)) });
    }
    W.raf = requestAnimationFrame(loop); W.close = close;
  }
  function card() {
    const ref = document.getElementById('rwArCard') || document.getElementById('rwVlCard'); if (!ref || document.getElementById('rwWdCard')) return;
    const b = document.createElement('button'); b.type = 'button'; b.id = 'rwWdCard'; b.className = ref.className;
    b.innerHTML = '<span style="font-size:22px;line-height:1">🌀</span><span class="block"><span class="block text-sm font-semibold text-white leading-tight">ประตูข้ามมิติ</span><span class="block text-[11px] text-slate-400 leading-tight mt-0.5">ผจญภัยแดนพเนจร 3 มิติกับน้อง</span></span>';
    b.addEventListener('click', open); ref.parentNode.insertBefore(b, ref.nextSibling);
  }
  setInterval(function () { try { card(); } catch (e) {} }, 5000); setTimeout(function () { try { card(); } catch (e) {} }, 1500);
  window.rwWorld = { open: open, gpu: gpuName, isAndroid: android, isTouchWorld: touchWorld, settings: settings, T: { G: GRD, O: OBJ }, close: function () { W && W.close && W.close(); window.__rw3d && window.__rw3d.exit(); } };
})();
