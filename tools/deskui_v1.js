/* v2.377 โลโก้ผีน้อยเดสก์ท็อป + กดโลโก้=รีเฟรชฟีด + เมนูซ้ายจัดหมวด + ⚡ความลื่น/สเปกเครื่อง (ระดับความลื่น, ขนาด UI, ปุ่มคัดลอกสเปก, ตัววัดกระตุกตอนเลื่อน) */
(function () {
  const esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const get = function (k, d) { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
  const set = function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} };
  const sfx = function (n) { try { window.rwMagic && window.rwMagic.sfx && window.rwMagic.sfx[n](); } catch (e) {} };
  /* ---------- CSS ---------- */
  const st = document.createElement('style'); st.id = 'rwDeskCss';
  st.textContent = '[style*="overflow-y:auto"],[style*="overflow:auto"],.overflow-y-auto,.overflow-auto{overscroll-behavior:contain}.rwNavLb{font-size:10px;font-weight:800;letter-spacing:.14em;color:#64748b;padding:12px 12px 3px}aside nav .nav-btn{padding-top:8px!important;padding-bottom:8px!important}aside nav .nav-btn.active{box-shadow:inset 3px 0 0 #a78bfa;background:linear-gradient(90deg,rgba(167,139,250,.18),transparent)!important}'
    + '.rwGhost{cursor:pointer;filter:drop-shadow(0 0 10px rgba(167,139,250,.6));animation:rwGhostBob 3.4s ease-in-out infinite;transition:filter .2s}.rwGhost:hover{filter:drop-shadow(0 0 16px rgba(244,114,182,.85))}@keyframes rwGhostBob{0%,100%{translate:0 0}50%{translate:0 -3px}}'
    + 'html.rw-p-mid article[data-pid],html.rw-p-mid .glass{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}'
    + 'html.rw-p-low *{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}html.rw-p-low .glass,html.rw-p-low article[data-pid]{box-shadow:none!important}html.rw-p-low .animate-pulse,html.rw-p-low .animate-spin,html.rw-p-low .rwGhost,html.rw-p-low #rwWcOrb .rg,html.rw-p-low #rwWcOrb .ct::before,html.rw-p-low #rwWcOrb{animation:none!important}html.rw-p-low{scroll-behavior:auto!important}'
    + '@media (prefers-reduced-motion:reduce){.rwGhost{animation:none}}'
    + '#rwPfx .b{display:block;width:100%;text-align:left;padding:10px 12px;margin-top:6px;border-radius:14px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);color:#fff;font-size:13px}#rwPfx .b.on{background:rgba(124,58,237,.35);border-color:#a78bfa}#rwPfx .b small{display:block;color:#94a3b8;font-size:11px;margin-top:2px}#rwPfx textarea{width:100%;height:150px;margin-top:6px;border-radius:12px;padding:8px;background:rgba(0,0,0,.35);color:#cbd5e1;font-size:11px;border:1px solid rgba(255,255,255,.12);resize:none}#rwPfx input[type=range]{width:100%}';
  document.head.appendChild(st);
  /* ---------- A) เมนูซ้ายเดสก์ท็อป จัดหมวด ---------- */
  function groups() {
    const nav = document.querySelector('aside nav'); if (!nav) return;
    [['home', 'หลัก', 0], ['friends-chat', 'สังคม & ผู้ช่วย', 0], ['memory', 'ผู้ดูแลระบบ', 1], ['settings', 'ระบบ & ตั้งค่า', 0]].forEach(function (g) {
      const b = nav.querySelector('[data-tab="' + g[0] + '"]'); if (!b || nav.querySelector('.rwNavLb[data-for="' + g[0] + '"]')) return;
      const l = document.createElement('div'); l.className = 'rwNavLb' + (g[2] ? ' admin-only' : ''); l.setAttribute('data-for', g[0]); l.textContent = g[1]; nav.insertBefore(l, b);
    });
  }
  /* ---------- B) กดโลโก้ = รีเฟรชฟีด ---------- */
  let lastRf = 0;
  function refreshFeed() {
    if (Date.now() - lastRf < 2500) return; lastRf = Date.now();
    const go = function () { const call = function (f) { try { if (typeof window[f] === 'function') window[f](); } catch (e) {} }; call('renderFeedPosts'); call('renderStoriesAndNotes'); call('renderPeopleYouMayKnow'); try { const C = window.YukoCloud; if (C && C.user && C.startFriendSync) C.startFriendSync(); } catch (e) {} try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {} try { showToast('🔄 รีเฟรชฟีดข่าวแล้ว'); } catch (e) {} };
    const home = document.getElementById('tab-home'); if (home && home.classList.contains('hidden') && typeof switchTab === 'function') { switchTab('home'); setTimeout(go, 250); } else go();
  }
  document.addEventListener('click', function (e) { const t = e.target && e.target.closest && e.target.closest('#sidebarPersonaName,.rwGhost'); if (t && t.closest('aside')) refreshFeed(); });
  /* ---------- C) ระดับความลื่น + ขนาด UI ---------- */
  function tier() { try { return window.rwDev && window.rwDev.tier || ''; } catch (e) { return ''; } }
  function levelNow() { const v = get('rw_perf_lv', 'auto'); if (v !== 'auto') return v; const t = tier(); return t === 'low' ? 'low' : (t === 'mid' ? 'mid' : 'full'); }
  function applyPerf() { const h = document.documentElement, l = levelNow(); h.classList.toggle('rw-p-low', l === 'low'); h.classList.toggle('rw-p-mid', l === 'mid'); const s = parseInt(get('rw_ui_scale', '100'), 10) || 100; if (!isDesk()) h.style.fontSize = s === 100 ? '' : s + '%'; }
  function isDesk() { try { return matchMedia('(min-width:768px) and (pointer:fine)').matches; } catch (e) { return false; } }
  applyPerf(); setTimeout(applyPerf, 3000); setInterval(applyPerf, 20000);
  /* ---------- C2) สวิตช์เอฟเฟกต์รายตัว (แผง 🎛️ ลูกเล่น & ธีม เพิ่มแถวให้) — ทำงานทั้งมือถือและคอม ---------- */
  const FXK = [['anim', 'rw-no-anim'], ['glow', 'rw-no-glow'], ['blur', 'rw-no-blur'], ['wcOrb', 'rw-no-wc'], ['fcBtn', 'rw-no-fc']];
  const FXALL = ['anim', 'glow', 'blur', 'sfx', 'vib', 'wcOrb', 'fcBtn', 'xmas', 'snow', 'man', 'hfx', 'hsnd', 'petsnd', 'desk', 'fcards'];
  const v0 = navigator.vibrate ? navigator.vibrate.bind(navigator) : null; if (v0) { try { navigator.vibrate = function () { return window.__rwNoVib ? false : v0.apply(null, arguments); }; } catch (e) {} }
  function fxOn(k) { try { return window.rwFx ? window.rwFx.on(k, true) : true; } catch (e) { return true; } }
  function applyFx() { const h = document.documentElement; FXK.forEach(function (x) { h.classList.toggle(x[1], !fxOn(x[0])); }); if (!fxOn('sfx')) { window.__rwMute = true; window.__rwSfxForced = 1; } else if (window.__rwSfxForced) { window.__rwMute = false; window.__rwSfxForced = 0; } window.__rwNoVib = !fxOn('vib'); }
  const st2 = document.createElement('style'); st2.id = 'rwFxOffCss';
  st2.textContent = 'html.rw-no-anim *,html.rw-no-anim *::before,html.rw-no-anim *::after{animation-duration:.001ms!important;animation-delay:0s!important;animation-iteration-count:1!important;transition-duration:.001ms!important;scroll-behavior:auto!important}'
    + 'html.rw-no-glow *,html.rw-no-glow *::before,html.rw-no-glow *::after{box-shadow:none!important;text-shadow:none!important}'
    + 'html.rw-no-blur *,html.rw-no-blur *::before,html.rw-no-blur *::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}'
    + 'html.rw-no-wc #rwWcOrb{display:none!important}html.rw-no-fc #rwFcBtn{display:none!important}';
  document.head.appendChild(st2); applyFx(); setTimeout(applyFx, 2500); window.addEventListener('rwfx', applyFx);
  /* ---------- D) ตัววัดกระตุกตอนเลื่อน ---------- */
  const J = { fr: 0, lg: 0, worst: 0, sc: 0 }; let jr = 0, jl = 0, je = 0;
  function jf(t) { const d = t - jl; jl = t; if (d < 250) { J.fr++; if (d > 34) J.lg++; if (d > J.worst) J.worst = d; } if (t < je) jr = requestAnimationFrame(jf); else jr = 0; }
  window.addEventListener('scroll', function () { J.sc++; je = performance.now() + 400; if (!jr) { jl = performance.now(); jr = requestAnimationFrame(jf); } }, { passive: true, capture: true });
  function fps(ms) { return new Promise(function (res) { let n = 0; const t0 = performance.now(); (function f(t) { n++; if (t - t0 < ms) requestAnimationFrame(f); else res(Math.round(n * 1000 / (t - t0))); })(t0); }); }
  /* ---------- E) ข้อความสเปกเครื่อง (ไม่มีชื่อ/อีเมล/เนื้อหาส่วนตัว) ---------- */
  function specText(f) {
    const d = window.rwDev || {}; const ua = navigator.userAgent || ''; const c = navigator.connection || {};
    const rows = [['แอป', typeof APP_VERSION !== 'undefined' ? APP_VERSION : '?'], ['ระดับความลื่นที่ใช้', get('rw_perf_lv', 'auto') + ' → ' + levelNow()], ['ขนาด UI', get('rw_ui_scale', '100') + '%'], ['ระบบ', d.os ? d.os + ' ' + (d.osv || '') : ua.slice(0, 90)], ['รุ่น', d.model || '-'], ['เบราว์เซอร์', d.browser || '-'], ['CPU แกน', navigator.hardwareConcurrency || '-'], ['RAM (GB)', navigator.deviceMemory || '-'], ['จอ', screen.width + '×' + screen.height + ' @' + (window.devicePixelRatio || 1) + 'x'], ['หน้าต่าง', innerWidth + '×' + innerHeight], ['GPU', d.gpu || '-'], ['เน็ต', (c.effectiveType || '-') + (c.downlink ? ' ' + c.downlink + 'Mbps' : '')], ['ระดับเครื่อง (ระบบประเมิน)', d.tier || '-'], ['FPS ตอนนิ่ง', f || d.fps || '-'], ['เลื่อนฟีด: เฟรมที่วัดได้', J.fr], ['เลื่อนฟีด: เฟรมกระตุก (>34ms)', J.lg + (J.fr ? ' (' + Math.round(J.lg * 100 / J.fr) + '%)' : '')], ['เลื่อนฟีด: เฟรมที่ช้าสุด (ms)', Math.round(J.worst)], ['จำนวนโพสต์บนหน้า', document.querySelectorAll('article[data-pid]').length], ['รูป/วิดีโอบนหน้า', document.querySelectorAll('img').length + '/' + document.querySelectorAll('video').length]];
    return '[สเปกเครื่อง RealWorld]\n' + rows.map(function (r) { return r[0] + ': ' + r[1]; }).join('\n') + '\n(ไม่มีชื่อ/อีเมล/เนื้อหาส่วนตัว)';
  }
  function copy(t) { try { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).then(function () { return true; }, function () { return fb(t); }); } catch (e) {} return Promise.resolve(fb(t)); }
  function fb(t) { try { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); const ok = document.execCommand('copy'); a.remove(); return ok; } catch (e) { return false; } }
  const LV = [['auto', '🤖 อัตโนมัติ', 'ให้แอปเลือกตามสเปกเครื่อง (แนะนำ)'], ['low', '🔋 ประหยัด', 'ปิดเบลอ/เงา/แอนิเมชันตกแต่ง ลื่นสุดบนเครื่องไม่แรง'], ['mid', '⚖️ สมดุล', 'ปิดเบลอบนโพสต์ ยังสวยอยู่'], ['full', '✨ เต็มรูปแบบ', 'เอฟเฟกต์ครบ เหมาะเครื่องแรง']];
  function panel() {
    const cur = get('rw_perf_lv', 'auto'), sc = parseInt(get('rw_ui_scale', '100'), 10) || 100;
    const html = '<div id="rwPfx"><div style="font-weight:800;font-size:13px">ระดับความลื่น</div>' + LV.map(function (l) { return '<button type="button" class="b' + (cur === l[0] ? ' on' : '') + '" data-pf="lv" data-v="' + l[0] + '">' + l[1] + '<small>' + l[2] + '</small></button>'; }).join('')
      + (isDesk() ? '' : '<div style="font-weight:800;font-size:13px;margin-top:14px">ขนาดตัวอักษร/หน้าจอ <span id="rwPfxSc" style="color:#a5b4fc">' + sc + '%</span></div><input id="rwUiSc" type="range" min="85" max="125" step="5" value="' + sc + '">')
      + (isDesk() ? '<div style="font-weight:800;font-size:13px;margin-top:14px">แถบซ้ายเดสก์ท็อป</div><div style="display:flex;gap:6px;margin-top:6px">' + [['on', 'เปิดตลอด'], ['auto', 'ซ่อนเอง 5 วิ'], ['off', 'ซ่อนเสมอ']].map(function (m) { return '<button type="button" class="b' + (get('rw_sb_mode', 'off') === m[0] ? ' on' : '') + '" style="margin:0;text-align:center" data-pf="sb" data-v="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div><div style="font-size:11px;color:#94a3b8;margin-top:4px">ชี้เมาส์ที่ขอบซ้ายสุดของจอเพื่อเรียกแถบออกมา • เมนูทั้งหมดอยู่ในหน้าต่างเมนูลอย (กด M)</div>' : '')
      + '<div style="font-weight:800;font-size:13px;margin-top:14px">เอฟเฟกต์ทั้งหมด</div><div style="display:flex;gap:6px;margin-top:6px"><button type="button" class="b" style="margin:0;text-align:center" data-pf="fxoff">🚫 ปิดทั้งหมด</button><button type="button" class="b" style="margin:0;text-align:center" data-pf="fxon">✨ เปิดทั้งหมด</button></div><button type="button" class="b" data-pf="fxopen">🎛️ เลือกเปิด/ปิดทีละอย่าง<small>แอนิเมชัน ออร่า/เงา เบลอ เสียง สั่น หิมะ ไฟเทศกาล ไอคอนลอย ฯลฯ</small></button>'
      + '<div style="font-weight:800;font-size:13px;margin-top:14px">สเปกเครื่อง (ข้อมูลที่จะคัดลอก)</div><textarea id="rwPfxTx" readonly>' + esc(specText()) + '</textarea><div style="font-size:11px;color:#94a3b8;margin-top:4px">เลื่อนฟีดสักพักก่อนกดคัดลอก ตัวเลขกระตุกจะแม่นขึ้น • ไม่ส่งข้อมูลออกเอง ต้องกดคัดลอกแล้ววางให้ผู้พัฒนาเอง</div></div>';
    window.rwMagic.open({ title: '⚡ ความลื่น & สเปกเครื่อง', color: '#a78bfa', html: html, footer: '<button type="button" class="rw-slime" data-pf="copy">📋 คัดลอกสเปกเครื่อง</button><button type="button" class="rw-slime" data-pf="x">ปิด</button>',
      onClick: function (ev, close) {
        const b = ev.target.closest('[data-pf]'); if (!b) return; const a = b.getAttribute('data-pf');
        if (a === 'x') return close();
        if (a === 'lv') { set('rw_perf_lv', b.getAttribute('data-v')); applyPerf(); sfx('tap'); document.querySelectorAll('#rwPfx .b').forEach(function (x) { x.classList.toggle('on', x === b); }); return; }
        if (a === 'sb') { try { window.rwSbMode && window.rwSbMode(b.getAttribute('data-v')); } catch (e) {} sfx('tap'); document.querySelectorAll('#rwPfx [data-pf=sb]').forEach(function (x) { x.classList.toggle('on', x === b); }); return; }
        if (a === 'fxoff' || a === 'fxon') { const v = a === 'fxon'; FXALL.forEach(function (k) { try { window.rwFx.set(k, v); } catch (e) {} }); applyFx(); sfx('tap'); try { showToast(v ? '✨ เปิดเอฟเฟกต์ทั้งหมดแล้ว' : '🚫 ปิดเอฟเฟกต์ทั้งหมดแล้ว (เปิดคืนได้ที่นี่)'); } catch (e) {} return; }
        if (a === 'fxopen') { close(); setTimeout(function () { try { window.rwFxOpen && window.rwFxOpen(); } catch (e) {} }, 350); return; }
        if (a === 'copy') { fps(900).then(function (f) { const t = specText(f); const tx = document.getElementById('rwPfxTx'); if (tx) tx.value = t; return copy(t); }).then(function (ok) { try { showToast(ok ? '📋 คัดลอกสเปกเครื่องแล้ว วางให้ผู้พัฒนาได้เลย' : 'คัดลอกไม่สำเร็จ ลองเลือกข้อความในกล่องแล้วคัดลอกเอง', ok ? 'success' : 'warn'); } catch (e) {} }); }
      } });
    setTimeout(function () { const r = document.getElementById('rwUiSc'); if (r) r.addEventListener('input', function () { set('rw_ui_scale', r.value); applyPerf(); const s = document.getElementById('rwPfxSc'); if (s) s.textContent = r.value + '%'; }); }, 60);
  }
  function card() {
    const ref = document.getElementById('rwWdCard') || document.querySelector('button[data-menu-go="invite"]'); if (!ref || document.getElementById('rwPfxCard')) return;
    const b = document.createElement('button'); b.type = 'button'; b.id = 'rwPfxCard'; b.className = ref.className;
    b.innerHTML = '<span style="font-size:22px;line-height:1">⚡</span><span class="block"><span class="block text-sm font-semibold text-white leading-tight">ความลื่น & สเปกเครื่อง</span><span class="block text-[11px] text-slate-400 leading-tight mt-0.5">ปรับระดับ • ขนาด UI • คัดลอกสเปก</span></span>';
    b.addEventListener('click', panel); ref.parentNode.insertBefore(b, ref.nextSibling);
  }
  groups(); setInterval(function () { try { groups(); card(); } catch (e) {} }, 5000); setTimeout(function () { try { card(); } catch (e) {} }, 2500);
  window.rwRefreshFeed = refreshFeed; window.rwPerfPanel = panel; window.rwApplyPerf = applyPerf; window.rwJank = J;
  window.rwPerfApi = { LV: LV, get: get, set: set, applyPerf: applyPerf, applyFx: applyFx, FXALL: FXALL, specText: specText, fps: fps, copy: copy, isDesk: isDesk, oldPanel: panel }; /* v2.403 ให้แผงตั้งค่ารวม (setdock) ใช้ */
})();
