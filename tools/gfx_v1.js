/* v2.568 ระดับกราฟิกกลาง: ตัวเดียวคุมเอฟเฟกต์ทั้งแอป (แทนตัวปรับความลื่นเดิมที่แยกกัน 5 ชุดและทับกันเอง)
   0 ปิดหมด • 1 ประหยัด • 2 สมดุล • 3 สูง • 4 สูงสุด • auto = เลือกจากรุ่นเครื่อง + ค่าที่เจ้าของตั้งต่อรุ่น (config/perf.models) + ความกระตุกที่วัดได้จริง
   ผู้ใช้เลือกเองแล้ว = ใช้ตามนั้นเสมอ ระบบไม่แอบลด • ฟีเจอร์ใหม่: rwGfx.level(), rwGfx.n(จำนวนอนุภาค), rwGfx.watch(ms) ตอนเริ่มเอฟเฟกต์ใหญ่ • ตรวจ: tools/gfx_check.js */
(function () {
  if (window.rwGfx) return;
  var H = document.documentElement, IDS = ['off', 'low', 'mid', 'high', 'max'], NAME = ['ปิดเอฟเฟกต์ทั้งหมด', 'ประหยัด', 'สมดุล', 'สูง', 'สูงสุด'], ICON = ['🚫', '🔋', '⚖️', '✨', '🚀'], SUB = ['นิ่งสนิท ไม่มีแอนิเมชัน แสง หรือเบลอ ลื่นและประหยัดแบตที่สุด', 'เหลือแค่การเคลื่อนไหวที่จำเป็น เหมาะกับเครื่องสเปกต่ำ', 'มีเอฟเฟกต์พอดี ปิดเบลอที่กินเครื่อง', 'เอฟเฟกต์ครบ อนุภาคเบากว่าสูงสุด', 'เปิดทุกอย่างเต็มที่ เหมาะกับเครื่องแรง'];
  var get = function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }, put = function (k, v) { try { localStorage.setItem(k, String(v)); } catch (e) {} }, json = function (k) { try { return JSON.parse(get(k, 'null')); } catch (e) { return null; } };
  var KEY = 'rw_perf_lv', L = -1, cfg = json('rw_gfx_cfg') || {}, bad = 0, good = 0, quietT = 0, redT = 0, stilled = new Set();
  /* ย้ายค่าที่ผู้ใช้เคยตั้งไว้ในตัวเก่า (ครั้งเดียว) */
  if (get('rw_gfx_mig', '') !== '1') { var av = json('rw_av') || {}, v0 = get(KEY, 'auto'); if (v0 === 'full') put(KEY, 'max'); else if (v0 === 'auto' && av.lite === true) put(KEY, 'low'); if (get('rw_auto_lite', '0') === '1') { put('rw_gfx_pen', 1); put('rw_gfx_pen_ts', Date.now()); } put('rw_gfx_mig', '1'); }
  var pick = function () { var v = get(KEY, 'auto'); return v === 'full' ? 'max' : IDS.indexOf(v) >= 0 ? v : 'auto'; };
  var dev = function () { return window.rwDev || json('rw_dev_v1') || {}; };
  var modelKey = function (m) { return String(m || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 60); };
  /* v2.598 ตัวเลือกละเอียด: rw_gx_<ชื่อ> • part 0-100 • anim/glow/blur 0 ปิด 1 น้อย 2 เต็ม • w3 โลก 3 มิติ auto/0-3 • w3s เงา • w3f เฟรมสูงสุด */
  var GD = { part: 100, anim: 2, glow: 2, blur: 2, w3: 'auto', w3s: 'auto', w3f: 'auto' }, gx = function (k) { var v = get('rw_gx_' + k, null); return v == null ? GD[k] : isNaN(+v) || v === '' ? v : +v; }; function TEST() { var t = json('rw_gfx_test'); return t && Date.now() - t.ts < 90 * 864e5 ? t : null; }
  function base() {
    var d = dev(), t = TEST(); if (t && t.rec >= 0) return Math.max(1, t.rec);
    var m = cfg.models && cfg.models[modelKey(d.model)]; if (typeof m !== 'number' && cfg.models && d.base) m = cfg.models[modelKey(d.base)]; if (typeof m === 'number' && m >= 0 && m <= 4) return m;
    var c = navigator.hardwareConcurrency || 0, r = navigator.deviceMemory || 0, ios = /iPhone|iPad|iPod/.test(navigator.userAgent), h = Math.max(screen.width, screen.height);
    if (d.tier === 'low' || (r && r <= 2) || (c && c <= 2)) return 1; if (ios && h <= 736) return 2; /* iPhone รุ่นปุ่มโฮม */ if (d.tier === 'high') return 3; if (d.tier === 'mid' || (r && r <= 4) || (!ios && c && c <= 4)) return 2; return 3;
  }
  var pen = function () { return Math.min(2, Math.max(0, +get('rw_gfx_pen', 0) || 0)); }; function tune() { return get('rw_fx_auto', '1') !== '0'; }
  function auto() { var b = base(), n = tune() ? pen() : 0; b = b > 1 ? Math.max(1, b - n) : b; try { if (matchMedia('(prefers-reduced-motion:reduce)').matches) b = Math.min(b, 1); } catch (e) {} return b; }
  function level() { var p = pick(); return p === 'auto' ? auto() : IDS.indexOf(p); }
  var fx = function (k) { return get('rw_fx_' + k, '1') !== '0'; };
  function apply() {
    var n = level(), T = function (c, on) { if (H.classList.contains(c) !== !!on) H.classList.toggle(c, !!on); };
    T('rw-lite', n < 2); T('rw-p-low', n < 2); T('rw-petlow', n < 2); T('rw-p-mid', n === 2); T('rw-lite-user', false); T('rw-no-anim', !n || !fx('anim') || !gx('anim')); T('rw-no-glow', !n || !fx('glow') || !gx('glow')); T('rw-no-blur', !n || !fx('blur') || !gx('blur')); T('rw-anim1', n > 1 && gx('anim') === 1); T('rw-glow1', n && gx('glow') === 1); T('rw-blur1', n > 1 && gx('blur') === 1); clearInterval(redT); if (n > 1 && gx('anim') === 1) { redT = setInterval(quiet, 4000); setTimeout(quiet, 60); } else if (n > 1 && stilled.size) wake();
    for (var i = 0; i < 5; i++) T('rw-g' + i, i === n);
    if (n === L) return; var up = n > L; L = n; if (n < 2) { clearInterval(quietT); quietT = setInterval(quiet, 4000); setTimeout(quiet, 60); } else { clearInterval(quietT); quietT = 0; if (up) wake(); }
    try { window.dispatchEvent(new CustomEvent('rwperf', { detail: { lite: n < 2 } })); window.dispatchEvent(new CustomEvent('rwgfx', { detail: { level: n } })); } catch (e) {}
  }
  /* ประหยัด: หยุดแอนิเมชันวนไม่รู้จบที่เป็นของตกแต่ง (เหลือวงโหลด) คืนให้เมื่อเพิ่มระดับ */
  function quiet() { if (document.hidden || !document.getAnimations || (L > 1 && gx('anim') !== 1)) return; document.getAnimations().forEach(function (a) { try { var e = a.effect, t = e && e.target; if (!a.animationName || !t || e.getComputedTiming().iterations !== Infinity || t.closest('.animate-spin,[data-rw-spin],[aria-busy=true]') || /spin|load/i.test(a.animationName)) return; a.cancel(); stilled.add(a); } catch (er) {} }); }
  function wake() { stilled.forEach(function (a) { try { if (a.effect && a.effect.target && a.effect.target.isConnected) a.play(); } catch (e) {} }); stilled.clear(); }
  /* แอนิเมชันจากสคริปต์ทุกตัว: ปิดหมด = จบทันที (onfinish ยังทำงาน) • ประหยัด = ไม่วนซ้ำ */
  var an = Element.prototype.animate; if (an) Element.prototype.animate = function (k, o) { if (L > 1 && fx('anim') && gx('anim') === 2) return an.call(this, k, o); var q = typeof o === 'number' ? { duration: o } : Object.assign({}, o); if (!L || !fx('anim') || !gx('anim')) { q.duration = 1; q.delay = 0; q.endDelay = 0; q.iterations = 1; } else if (q.iterations === Infinity) q.iterations = 1; return an.call(this, k, q); };
  /* วัดจริง: ratio = สัดส่วนเฟรมที่ช้ากว่า 50ms */
  function note(ratio, lms) {
    if (pick() !== 'auto' || !tune() || document.getElementById('rwWld')) return; if (ratio > .25 || (lms > 900 && ratio > .12)) { bad++; good = 0; } else if (ratio < .06) { good++; bad = Math.max(0, bad - .5); }
    if (bad >= 3 && pen() < 2 && level() > 1) { bad = 0; put('rw_gfx_pen', pen() + 1); put('rw_gfx_pen_ts', Date.now()); put('rw_gfx_good', 0); apply(); try { showToast('ปรับกราฟิกเป็น “' + NAME[level()] + '” ให้ลื่นขึ้นแล้ว • เลือกเองได้ที่ เมนู › ⚡ กราฟิก', 'info'); } catch (e) {} }
    else if (good >= 4) { good = 0; var g = +get('rw_gfx_good', 0) + 1; put('rw_gfx_good', g); if (g >= 4 && pen() && Date.now() - get('rw_gfx_pen_ts', 0) > 3 * 864e5) { put('rw_gfx_pen', pen() - 1); put('rw_gfx_pen_ts', Date.now()); put('rw_gfx_good', 0); apply(); } }
  }
  function frames(ms) { return new Promise(function (ok) { var t0 = performance.now(), p = t0, n = 0, slow = 0, w = 0; (function f() { requestAnimationFrame(function () { var t = performance.now(), d = t - p; p = t; n++; if (d > 50) slow++; w = Math.max(w, d); if (t - t0 < ms) f(); else ok({ fps: Math.round(n * 1000 / (t - t0)), slow: slow / Math.max(1, n), worst: Math.round(w), hidden: document.hidden }); }); })(); }); }
  var watching = 0; function watch(ms) { if (watching || L < 2 || pick() !== 'auto' || document.hidden) return; watching = 1; frames(ms || 700).then(function (r) { watching = 0; if (!r.hidden) note(r.slow, 0); }); }
  function set(id) { if (id !== 'auto' && IDS.indexOf(id) < 0) return; put(KEY, id); if (id === 'auto') { put('rw_gfx_pen', 0); bad = 0; } apply(); }
  window.rwGfx = { ids: IDS, names: NAME, level: function () { return L < 0 ? level() : L; }, pick: pick, set: set, apply: apply, auto: auto, note: note, watch: watch, bench: frames, modelKey: modelKey,
    n: function (k) { return fx('part') ? Math.round(k * [0, 0, .45, .75, 1][Math.max(0, L)] * gx('part') / 100) : 0; }, gx: function (k, v) { if (v !== undefined) { put('rw_gx_' + k, v); apply(); } return gx(k); }, fx: fx, test: TEST, raw: an, hardware: dev, crash: function () { return L > 0 && fx('crash'); },
    cfg: function (c) { cfg = { models: (c && c.models) || {} }; put('rw_gfx_cfg', JSON.stringify(cfg)); apply(); }, open: open, admin: admin };
  apply(); window.addEventListener('rwfx', function () { setTimeout(apply, 0); }); setInterval(apply, 5000); try { matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change', apply); } catch (e) {}

  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); };
  function open() { if (window.rwGfxUi) window.rwGfxUi.open(); } /* หน้าปรับกราฟิก: tools/gfxui_v1.js */
  /* ---------- เจ้าของ: ตั้งระดับต่อรุ่นเครื่องจากข้อมูลที่เก็บไว้ ---------- */
  function admin(host, rows, cur, save) {
    var M = {}, md = Object.assign({}, cur || {}); rows.forEach(function (r) { var k = modelKey(r.model); if (!k) return; var m = M[k] = M[k] || { k: k, n: 0, name: r.model, f: [], t: {}, j: [] }; m.n++; if (+r.fps > 0) m.f.push(+r.fps); m.t[r.tier] = (m.t[r.tier] || 0) + 1; var pj = r.live && r.live.perf; if (pj && pj.scrollSamples >= 3) m.j.push(+pj.scrollJankPct || 0); });
    var med = function (a) { a = a.slice().sort(function (x, y) { return x - y; }); return a.length ? a[Math.floor(a.length / 2)] : 0; };
    var L2 = Object.keys(M).map(function (k) { var m = M[k]; m.fps = med(m.f); m.jank = med(m.j); m.low = (m.t.low || 0) >= m.n / 2; m.mid = (m.t.mid || 0) >= m.n / 2; m.rec = m.low || (m.fps && m.fps < 28) || m.jank > 25 ? 1 : m.mid || (m.fps && m.fps < 50) || m.jank > 12 ? 2 : 3; return m; }).sort(function (a, b) { return (a.k in md) - (b.k in md) || a.rec - b.rec || b.n - a.n; });
    var d = document.createElement('div'); d.id = 'rwGfxAd'; function paint() { var todo = L2.filter(function (m) { return !(m.k in md) && m.rec < 3; }); d.innerHTML = '<b>⚡ กราฟิกตามรุ่นเครื่อง</b><p>ยังไม่เคยปรับ ' + L2.filter(function (m) { return !(m.k in md); }).length + ' รุ่น • ควรลดเอฟเฟกต์ ' + todo.length + ' รุ่น (มีผลกับคนที่ใช้โหมดอัตโนมัติ)</p>' + (todo.length ? '<button type="button" class="go" data-ad="all">✨ ปรับรุ่นที่ช้าทั้งหมดตามที่แนะนำ</button>' : '') + L2.slice(0, 40).map(function (m) { return '<div class="r"><span><b>' + esc(m.name) + '</b><small>' + m.n + ' เครื่อง • ' + (m.fps || '–') + ' FPS' + (m.j.length ? ' • กระตุก ' + m.jank + '%' : '') + ' • ' + (m.k in md ? 'ปรับแล้ว' : 'แนะนำ ' + NAME[m.rec]) + '</small></span><select data-ad="' + m.k + '" aria-label="ระดับของ ' + esc(m.name) + '"><option value="">อัตโนมัติ</option>' + NAME.map(function (n, i) { return i ? '<option value="' + i + '"' + (md[m.k] === i ? ' selected' : '') + '>' + n + '</option>' : ''; }).join('') + '</select></div>'; }).join(''); }
    async function push() { try { await save(md); paint(); showToast('บันทึกแล้ว เครื่องรุ่นนั้นจะได้ระดับใหม่ตอนเปิดแอปครั้งถัดไป', 'success'); } catch (e) { showToast('บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง', 'warn'); } }
    d.addEventListener('change', function (e) { var k = e.target.dataset.ad; if (!k) return; if (e.target.value === '') delete md[k]; else md[k] = +e.target.value; push(); }); d.addEventListener('click', function (e) { if (!e.target.closest('[data-ad=all]')) return; L2.forEach(function (m) { if (!(m.k in md) && m.rec < 3) md[m.k] = m.rec; }); push(); });
    paint(); host.appendChild(d);
  }
  var c = document.createElement('style'); c.id = 'rwGfxCss';
  c.textContent = '#rwGfxAd{margin:0 0 14px;padding:14px;border-radius:22px;color:#fff;background:rgba(139,92,246,.16);border:1px solid rgba(167,139,250,.4)}#rwGfxAd>b{font-size:15.5px}#rwGfxAd p{margin:4px 0 8px;font-size:12.5px;color:#cfc9ee}#rwGfxAd .go{width:100%;min-height:46px;margin-bottom:8px;border-radius:99px;font-size:13.5px;font-weight:800;background:linear-gradient(135deg,#7c3aed,#db2777);color:#fff}#rwGfxAd .r{display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid rgba(255,255,255,.08)}#rwGfxAd .r span{flex:1;min-width:0}#rwGfxAd .r b{display:block;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rwGfxAd .r small{font-size:12px;color:#b8b3d6}#rwGfxAd select{flex:none;height:40px;padding:0 8px;border-radius:14px;font-size:13px;color:#fff;background:#1c1836;border:1px solid rgba(255,255,255,.16)}';
  c.textContent += 'html.rw-glow1:not(#_) *{text-shadow:none!important}html.rw-glow1:not(#_):not(#_) :is(article,article *,.glass,.rwFi,.rw-story-card,.menu-card,button){box-shadow:none!important}html.rw-blur1:not(#_):not(#_) :is(main *,nav,nav *,header,.fb-floating-nav,#rwPetBub,.rwBox *,.rwPop){-webkit-backdrop-filter:none!important;backdrop-filter:none!important}html.rw-g0 :is(#rwPet .au,#rwPet .rg,#rwPet .pp,.rwaura,.rwapt,.rwc-aura,.rwc-sp,.rwDgA,.rwDgT,.rwDgK,.rwPoR,.rwPoS){display:none!important}html.rw-g0 #rwPet::before{display:none!important}html.rw-g0 #fbLeftDrawer#fbLeftDrawer :is(*,#fbLeftDrawerPanel){box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}';
  c.textContent += 'html.rw-no-glow:not(#_):not(#_) :is(*,*::before,*::after){box-shadow:none!important;text-shadow:none!important}html.rw-no-glow:not(#_):not(#_) *::before,html.rw-no-glow:not(#_):not(#_) *::after{box-shadow:none!important;text-shadow:none!important}html:is(.rw-no-blur,.rw-g1):not(#_):not(#_) *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}';
  document.head.appendChild(c);
})();
