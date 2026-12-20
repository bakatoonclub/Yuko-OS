/* v2.170.0 ธีมสี: มืด / สว่าง / ตามระบบ / กำหนดเอง (สีพื้นหลัง + สีเน้น) */
(function () {
  var KEY = 'yuko_theme_v2', DEF_BG = '#090d16', DEF_ACC = '#38bdf8', LIGHT_BG = '#f0f2f5';
  var root = document.documentElement;
  function hx(c) { c = String(c || '').trim(); return /^#[0-9a-f]{6}$/i.test(c) ? c.toLowerCase() : null; }
  function rgb(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function toHex(a) { return '#' + a.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join(''); }
  function mix(a, b, t) { var x = rgb(a), y = rgb(b); return toHex([0, 1, 2].map(function (i) { return x[i] + (y[i] - x[i]) * t; })); }
  function lum(h) { var c = rgb(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }
  function load() {
    var t = null;
    try { t = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (!t) { var old = null; try { old = localStorage.getItem('yuko_ui_theme'); } catch (e) {} t = { mode: old === 'light' ? 'light' : 'dark' }; }
    t.mode = /^(dark|light|auto|custom)$/.test(t.mode) ? t.mode : 'dark';
    t.bg = hx(t.bg) || DEF_BG; t.accent = hx(t.accent) || DEF_ACC;
    return t;
  }
  function save(t) { try { localStorage.setItem(KEY, JSON.stringify(t)); localStorage.setItem('yuko_ui_theme', effective(t).light ? 'light' : 'dark'); } catch (e) {} }
  function effective(t) {
    var bg = DEF_BG, acc = t.accent;
    if (t.mode === 'light') bg = LIGHT_BG;
    else if (t.mode === 'auto') bg = (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches) ? LIGHT_BG : DEF_BG;
    else if (t.mode === 'custom') bg = t.bg;
    if (t.mode !== 'custom') acc = t.accent;
    return { bg: bg, acc: acc, light: lum(bg) > 0.4 };
  }
  var HUES = { emerald: '#047857', green: '#15803d', amber: '#b45309', yellow: '#a16207', rose: '#be123c', red: '#b91c1c', pink: '#be185d', fuchsia: '#a21caf', violet: '#6d28d9', purple: '#7e22ce', indigo: '#4338ca', blue: '#1d4ed8', cyan: '#0e7490', teal: '#0f766e', orange: '#c2410c', lime: '#4d7c0f' };
  function tok(prefix, name) { return '[class~="' + prefix + name + '"]'; }
  function rule(sels, decl) { return sels.length ? sels.join(',') + '{' + decl + '}\n' : ''; }
  function build(t) {
    var e = effective(t), B = e.bg, A = e.acc, L = e.light, P, css = '', H = 'html[data-yt]';
    if (L) P = { c1: mix(B, '#ffffff', 0.65), c2: mix(B, '#000000', 0.05), c3: mix(B, '#000000', 0.1), c4: mix(B, '#000000', 0.17), bd: 'rgba(15,23,42,.16)', ov: 'rgba(15,23,42,.06)', ov2: 'rgba(15,23,42,.1)' };
    else P = { c1: mix(B, '#ffffff', 0.05), c2: mix(B, '#ffffff', 0.1), c3: mix(B, '#ffffff', 0.17), c4: mix(B, '#ffffff', 0.24), bd: 'rgba(255,255,255,.14)', ov: 'rgba(255,255,255,.06)', ov2: 'rgba(255,255,255,.1)' };
    var defaultDark = !L && B === DEF_BG;
    css += H + '{color-scheme:' + (L ? 'light' : 'dark') + ';--yt-bg:' + B + ';--yt-card:' + P.c1 + ';--accent:' + A + ';}\n';
    css += H + ',' + H + ' body{background:' + B + ' !important;background-image:none !important;' + (L ? 'color:#0f172a !important;' : '') + '}\n';
    if (!defaultDark) {
      var lv = { c1: ['slate-950', 'slate-900', '[#18191a]', '[#17102a]'], c2: ['slate-800', '[#242526]', '[#2a2b2d]', '[#263951]', '[#1b365d]'], c3: ['slate-700', '[#3a3b3c]', 'zinc-800'], c4: ['slate-600', '[#4e4f50]'] };
      Object.keys(lv).forEach(function (k) {
        var s = [];
        lv[k].forEach(function (n) { [['', ''], ['hover:', ':hover']].forEach(function (p) { s.push(H + ' ' + tok('' + p[0] + 'bg-', n) + p[1]); }); s.push(H + ' [class*="bg-' + n + '/"]'); });
        css += rule(s, 'background-color:' + P[k] + ' !important;');
      });
      css += H + ' .glass,' + H + ' .glass-accent,' + H + ' #tab-home .glass,' + H + ' #tab-home .glass-accent,' + H + ' #feedPostsList article[data-pid],' + H + ' #pfTimelinePosts article[data-pid],' + H + ' #mpPostsList article[data-pid]{background:' + P.c1 + ' !important;}\n';
      css += H + ' .y-media1{background:' + P.c2 + ' !important;}\n';
      css += H + ' #fbLeftDrawerPanel,' + H + ' #mobileHeader,' + H + ' .fb-floating-nav{background:' + P.c1 + ' !important;}\n';
    }
    if (L) {
      var bd = [];['slate-600', 'slate-700', 'slate-800', 'slate-950', 'white/5', 'white/10', 'white/15', 'white/20'].forEach(function (n) { bd.push(H + ' [class*="border-' + n + '"]'); bd.push(H + ' [class*="divide-' + n + '"]>*'); });
      css += rule(bd, 'border-color:' + P.bd + ' !important;');
      css += rule([H + ' [class*="bg-white/5"]', H + ' [class*="bg-white/[0.0"]', H + ' [class*="bg-white/10"]'], 'background-color:' + P.ov2 + ' !important;');
      css += rule([H + ' [class*="bg-white/20"]', H + ' [class*="bg-white/15"]'], 'background-color:' + 'rgba(15,23,42,.14)' + ' !important;');
      var tx = { '#0f172a': ['slate-100', 'slate-200', 'slate-50'], '#334155': ['slate-300'], '#475569': ['slate-400'], '#64748b': ['slate-500'] };
      Object.keys(tx).forEach(function (c) { css += rule(tx[c].map(function (n) { return H + ' ' + tok('text-', n); }), 'color:' + c + ' !important;'); });
      var vivid = Object.keys(HUES).map(function (h) { return '[class*="bg-' + h + '-"]'; }).concat(['[class*="bg-gradient"]', '[class*="bg-black"]:not([class~="fixed"])', '[class*="bg-[#0"]', '[class*="bg-[#1877"]', '[class*="bg-[#1a74"]', '[class*="bg-[#229"]', '[class*="from-"]', '[data-keep-white]', 'video', '.story-viewer']).join(',');
      css += H + ' [class~="text-white"]:not(:is(' + vivid + ')):not(:is(' + vivid + ') *){color:#0f172a !important;}\n';
      Object.keys(HUES).forEach(function (h) { var s = []; [200, 300, 400].forEach(function (n) { s.push(H + ' ' + tok('text-', h + '-' + n)); }); css += rule(s, 'color:' + HUES[h] + ' !important;'); });
    }
    // สีเน้น: map ชุด sky + ปุ่มฟ้า (#0866FF) → สีที่ผู้ใช้เลือก
    var accHi = L ? mix(A, '#000000', 0.3) : mix(A, '#ffffff', 0.25);
    if (A !== DEF_ACC || L) {
      var aText = [];['sky-200', 'sky-300', 'sky-400', 'cyan-300', 'cyan-400'].forEach(function (n) { aText.push(H + ' ' + tok('text-', n)); aText.push(H + ' ' + tok('hover:text-', n) + ':hover'); });
      css += rule(aText, 'color:' + accHi + ' !important;');
    }
    if (A !== DEF_ACC) {
      var aBg = [];['sky-400', 'sky-500', 'sky-600', '[#0866FF]', '[#1a74ff]', '[#1877F2]'].forEach(function (n) { aBg.push(H + ' ' + tok('bg-', n)); aBg.push(H + ' ' + tok('hover:bg-', n) + ':hover'); });
      css += rule(aBg, 'background-color:' + A + ' !important;');
      css += rule([H + ' [class*="bg-[#0956d6]"]', H + ' [class*="hover:bg-[#0956d6]"]:hover'], 'background-color:' + mix(A, '#000000', 0.15) + ' !important;');
      var aBd = [];['sky-300', 'sky-400', 'sky-500', 'sky-500/30', 'sky-400/30', 'sky-400/40'].forEach(function (n) { aBd.push(H + ' [class*="border-' + n + '"]'); aBd.push(H + ' [class*="ring-' + n + '"]'); });
      css += rule(aBd, 'border-color:' + A + ' !important;--tw-ring-color:' + A + ' !important;');
      css += rule([H + ' [class*="bg-sky-500/"]', H + ' [class*="bg-sky-400/"]', H + ' [class*="bg-sky-600/"]'], 'background-color:' + mix(A, B, 0.8) + ' !important;');
    }
    return css;
  }
  var styleEl = null, mq = null;
  function apply(t, persist) {
    t = t || load();
    if (persist) save(t);
    var e = effective(t);
    var plain = (t.mode === 'dark' && t.accent === DEF_ACC);
    if (plain) { root.removeAttribute('data-yt'); root.classList.remove('yuko-light-mode'); if (styleEl) styleEl.textContent = ''; }
    else {
      root.setAttribute('data-yt', e.light ? 'light' : 'dark');
      root.classList.toggle('yuko-light-mode', e.light);
      if (!styleEl) { styleEl = document.createElement('style'); styleEl.id = 'yukoThemeCss'; (document.head || root).appendChild(styleEl); }
      try { styleEl.textContent = build(t); } catch (er) { styleEl.textContent = ''; }
    }
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', plain ? DEF_BG : e.bg);
    try { if (typeof _ldSyncPrefsBadges === 'function') _ldSyncPrefsBadges(); } catch (er) {}
    return t;
  }
  function watchAuto() {
    if (!window.matchMedia || mq) return;
    mq = matchMedia('(prefers-color-scheme: light)');
    var h = function () { if (load().mode === 'auto') apply(); };
    if (mq.addEventListener) mq.addEventListener('change', h); else if (mq.addListener) mq.addListener(h);
  }
  var PRESETS = [['#000000', 'ดำสนิท'], ['#0b1020', 'กรมท่า'], ['#0d1f17', 'ป่า'], ['#1f0d14', 'ไวน์'], ['#1c1033', 'ม่วงดึก'], ['#faf6ee', 'ครีม'], ['#eaf4ff', 'ฟ้าใส'], ['#fff0f5', 'ชมพู'], ['#eefbe9', 'มิ้นต์']];
  var ACCS = ['#38bdf8', '#a78bfa', '#f472b6', '#fb7185', '#fb923c', '#facc15', '#34d399', '#2dd4bf', '#0866ff'];
  function openModal() {
    var old = document.getElementById('themeModal'); if (old) old.remove();
    var t = load(), wrap = document.createElement('div');
    wrap.id = 'themeModal';
    wrap.className = 'fixed inset-0 z-[9999] flex items-end sm:items-center justify-center bg-black/60 p-0 sm:p-4';
    function sw(c, attr, cur) { return '<button type="button" ' + attr + '="' + c + '" class="w-9 h-9 rounded-full border-2 ' + (c === cur ? 'border-white ring-2 ring-sky-400' : 'border-slate-600') + '" style="background:' + c + '" aria-label="' + c + '"></button>'; }
    function modeBtn(m, ic, lb) { return '<button type="button" data-tmode="' + m + '" class="px-2 py-3 rounded-2xl border text-xs font-bold ' + (t.mode === m ? 'border-sky-400 bg-slate-700 text-white' : 'border-slate-700 bg-slate-800 text-slate-300') + '"><div class="text-xl mb-1">' + ic + '</div>' + lb + '</button>'; }
    wrap.innerHTML = '<div class="w-full sm:max-w-md bg-slate-900 border border-slate-700 rounded-t-3xl sm:rounded-3xl p-4 max-h-[90vh] overflow-y-auto">' +
      '<div class="flex items-center justify-between mb-3"><div class="font-bold text-base text-slate-100">🎨 ธีมและสี</div><button type="button" id="thClose" class="w-8 h-8 rounded-full bg-slate-800 text-slate-300">✕</button></div>' +
      '<div class="grid grid-cols-4 gap-2 mb-4">' + modeBtn('dark', '🌙', 'มืด') + modeBtn('light', '☀️', 'สว่าง') + modeBtn('auto', '🌗', 'ตามเครื่อง') + modeBtn('custom', '🎨', 'กำหนดเอง') + '</div>' +
      '<div id="thCustom" class="' + (t.mode === 'custom' ? '' : 'hidden') + ' mb-4"><div class="text-xs font-bold text-slate-300 mb-2">สีพื้นหลัง</div><div class="flex flex-wrap gap-2 items-center mb-2">' +
      PRESETS.map(function (p) { return sw(p[0], 'data-tbg', t.bg); }).join('') +
      '<label class="w-9 h-9 rounded-full border-2 border-slate-600 overflow-hidden relative cursor-pointer text-center leading-8 text-sm bg-slate-800">＋<input type="color" id="thBgPick" value="' + t.bg + '" class="absolute inset-0 opacity-0 w-full h-full cursor-pointer"></label></div></div>' +
      '<div class="text-xs font-bold text-slate-300 mb-2">สีเน้น (ปุ่ม/ลิงก์)</div><div class="flex flex-wrap gap-2 items-center mb-3">' +
      ACCS.map(function (c) { return sw(c, 'data-tacc', t.accent); }).join('') +
      '<label class="w-9 h-9 rounded-full border-2 border-slate-600 overflow-hidden relative cursor-pointer text-center leading-8 text-sm bg-slate-800">＋<input type="color" id="thAccPick" value="' + t.accent + '" class="absolute inset-0 opacity-0 w-full h-full cursor-pointer"></label></div>' +
      '<div class="rounded-2xl border border-slate-700 bg-slate-800 p-3 mb-3"><div class="text-sm font-bold text-white mb-1">ตัวอย่างการ์ด</div><div class="text-xs text-slate-400 mb-2">ข้อความรอง อ่านง่ายทั้งโหมดมืดและสว่าง</div><button type="button" class="px-3 py-1.5 rounded-full text-xs font-bold text-white bg-sky-500">ปุ่มตัวอย่าง</button></div>' +
      '<div class="flex gap-2"><button type="button" id="thReset" class="flex-1 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-slate-200">↺ กลับค่าเริ่มต้น</button><button type="button" id="thDone" class="flex-1 py-2.5 rounded-xl bg-sky-500 text-xs font-bold text-white">เสร็จ</button></div></div>';
    document.body.appendChild(wrap);
    function again(t2) { apply(t2, true); openModal(); }
    wrap.addEventListener('click', function (ev) {
      var el = ev.target.closest && ev.target.closest('button,[data-tmode]'); if (ev.target === wrap) { wrap.remove(); return; } if (!el) return;
      var t2 = load();
      if (el.id === 'thClose' || el.id === 'thDone') { wrap.remove(); return; }
      if (el.id === 'thReset') { again({ mode: 'dark', bg: DEF_BG, accent: DEF_ACC }); return; }
      if (el.dataset.tmode) { t2.mode = el.dataset.tmode; again(t2); return; }
      if (el.dataset.tbg) { t2.mode = 'custom'; t2.bg = el.dataset.tbg; again(t2); return; }
      if (el.dataset.tacc) { if (t2.mode === 'dark' && el.dataset.tacc === DEF_ACC) t2.mode = 'dark'; t2.accent = el.dataset.tacc; again(t2); return; }
    });
    wrap.addEventListener('change', function (ev) {
      var t2 = load();
      if (ev.target.id === 'thBgPick') { t2.mode = 'custom'; t2.bg = ev.target.value; again(t2); }
      if (ev.target.id === 'thAccPick') { t2.accent = ev.target.value; again(t2); }
    });
  }
  window.yukoTheme = { apply: apply, load: load, open: openModal, build: build, effective: effective };
  apply(load(), false); watchAuto();
})();
