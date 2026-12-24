/* แดนพเนจร 3 มิติ: โหลด world/game.js เมื่อเปิดประตู */
(function () {
  const CAP_IT = 20, CAP_RW = 60, KEY = 'rw_world_d';
  function today() { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function daily() { try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); return o.d === today() ? o : { d: today(), it: 0, rw: 0 }; } catch (e) { return { d: today(), it: 0, rw: 0 }; } }
  function saveDaily(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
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
  let busy = 0, retries = 0; const flag = function (k) { try { return localStorage.getItem('rw_w3_' + k) !== '0'; } catch (e) { return true; } };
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
      const got = await Promise.all([import(new URL('world/game.js?v=' + APP_VERSION + (retries ? '&retry=' + retries : ''), location.href).href), Promise.race([fetch(new URL('world/data.json?v=' + APP_VERSION, location.href).href).then(function (r) { return r.ok ? r.json() : null; }), new Promise(function (ok) { setTimeout(ok, 4000); })]).catch(function () { return null; })]), DT = got[1] || undefined, mod = got[0], D = window.rwDev || {}, H0 = document.documentElement.classList;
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
    } catch (e) { const x = document.getElementById('rwWld'); if (x) x.remove(); window.__rw3dErr = String(e && e.message || e); retries++; window.__rwGm = 0; return false; } finally { busy = 0; ld.remove(); }
  }
  async function open() {
    if (busy || document.getElementById('rwWld')) return;
    let info = null;
    try { info = window.rwPetArena && window.rwPetArena.info(); } catch (e) {}
    if (!info) { showToast('เปิดน้องสัตว์เลี้ยงก่อนนะ (เมนู → เอฟเฟกต์ → สัตว์เลี้ยง)', 'warn'); return; }
    window.__rw3dErr = '';
    if (await open3(info) === false) showToast('เปิดโลก 3 มิติไม่สำเร็จ ลองเข้าใหม่หรือปรับกราฟิกจากหน้าประตู', 'warn');
  }
  function card() {
    const ref = document.getElementById('rwArCard') || document.getElementById('rwVlCard'); if (!ref || document.getElementById('rwWdCard')) return;
    const b = document.createElement('button'); b.type = 'button'; b.id = 'rwWdCard'; b.className = ref.className;
    b.innerHTML = '<span style="font-size:22px;line-height:1">🌀</span><span class="block"><span class="block text-sm font-semibold text-white leading-tight">ประตูข้ามมิติ</span><span class="block text-[11px] text-slate-400 leading-tight mt-0.5">ผจญภัยแดนพเนจร 3 มิติกับน้อง</span></span>';
    b.addEventListener('click', open); ref.parentNode.insertBefore(b, ref.nextSibling);
  }
  setInterval(function () { try { card(); } catch (e) {} }, 5000); setTimeout(function () { try { card(); } catch (e) {} }, 1500);
  window.rwWorld = { open: open, gpu: gpuName, isAndroid: android, isTouchWorld: touchWorld, settings: settings, close: function () { window.__rw3d && window.__rw3d.exit(); } };
})();
