/* v2.403 แผงตั้งค่ารวม (P2): ลูกเล่น/เอฟเฟกต์ + ความลื่น/สเปก อยู่ด้วยกันด้านข้าง (คอม: ลิ้นชักขวา 2 คอลัมน์ • มือถือ: แผ่นล่างคอลัมน์เดียว) — แทน rwFxOpen/rwPerfPanel เดิม (ยังเรียกแผงเดิมได้ที่ rwFxOpenOld/rwPerfApi.oldPanel) */
(function () {
  if (window.rwSetDock) return;
  const esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const sfx = function (n) { try { window.rwMagic && window.rwMagic.sfx && window.rwMagic.sfx[n](); } catch (e) {} };
  const css = document.createElement('style'); css.id = 'rwSdCss';
  css.textContent = '#rwSdBg{position:fixed;inset:0;z-index:9870;background:rgba(2,6,23,.35);opacity:0;transition:opacity .3s}#rwSdBg.on{opacity:1}'
    + '#rwSd{position:fixed;z-index:9880;right:14px;top:14px;bottom:14px;width:min(780px,calc(100vw - 28px));display:flex;flex-direction:column;border-radius:26px;color:#fff;background:linear-gradient(165deg,rgba(30,27,75,.97),rgba(15,23,42,.98));border:1px solid rgba(165,180,252,.35);filter:drop-shadow(0 20px 40px rgba(2,6,23,.6));transform:translateX(110%);transition:transform .5s cubic-bezier(.2,1.2,.35,1);overflow:hidden}'
    + '#rwSd.on{transform:none}'
    + '#rwSd .h{display:flex;align-items:center;gap:8px;padding:14px 16px;border-bottom:1px solid rgba(255,255,255,.08)}#rwSd .h b{flex:1;font-size:16px}#rwSd .x{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.1);color:#fff;font-weight:800}'
    + '#rwSd .g{flex:1;min-height:0;display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:12px;overflow:hidden}#rwSd .c{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:2px 4px 14px;scrollbar-width:thin}'
    + '#rwSd .t{font-size:11px;font-weight:800;letter-spacing:.12em;color:#a5b4fc;margin:6px 2px 8px}'
    + '#rwSd .r{display:flex;width:100%;align-items:center;gap:10px;text-align:left;margin-bottom:8px;padding:11px 12px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.07);color:#fff;transition:background .2s,transform .15s}#rwSd .r:hover{background:rgba(129,140,248,.14)}#rwSd .r:active{transform:scale(.98)}'
    + '#rwSd .r span{flex:1;min-width:0}#rwSd .r b{font-size:13.5px}#rwSd .r small{display:block;font-size:11px;color:#a8b3c7;margin-top:2px;line-height:1.4}'
    + '#rwSd .sw{flex:none;width:44px;height:26px;border-radius:999px;background:rgba(148,163,184,.35);position:relative;transition:background .25s}#rwSd .sw::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .3s cubic-bezier(.2,1.5,.4,1)}#rwSd .r.on .sw{background:linear-gradient(135deg,#22c55e,#06b6d4)}#rwSd .r.on .sw::after{transform:translateX(18px)}'
    + '#rwSd .lv{display:grid;grid-template-columns:1fr 1fr;gap:6px}#rwSd .b{padding:10px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);color:#fff;font-size:12.5px;font-weight:800;text-align:left}#rwSd .b small{display:block;font-weight:500;font-size:10.5px;color:#a8b3c7;margin-top:2px}#rwSd .b.on{background:linear-gradient(135deg,rgba(99,102,241,.7),rgba(236,72,153,.6));border-color:transparent}'
    + '#rwSd .row{display:flex;gap:6px;margin:8px 0}#rwSd .row .b{flex:1;text-align:center}#rwSd textarea{width:100%;height:110px;margin-top:6px;border-radius:12px;background:rgba(0,0,0,.3);color:#cbd5e1;font-size:11px;padding:8px;border:1px solid rgba(255,255,255,.1)}'
    + '#rwSd .big{width:100%;margin-top:8px;padding:11px;border-radius:14px;font-weight:800;font-size:13px;color:#fff;background:linear-gradient(135deg,#6366f1,#ec4899)}#rwSd .big.alt{background:rgba(255,255,255,.08)}'
    + '@media (max-width:767px){#rwSd{left:0;right:0;top:auto;bottom:0;width:auto;max-height:88dvh;border-radius:26px 26px 0 0;transform:translateY(105%)}#rwSd .g{display:block;overflow-y:auto;-webkit-overflow-scrolling:touch}#rwSd .c{overflow:visible;padding-bottom:6px}}'
    + '@media (prefers-reduced-motion:reduce){#rwSd{transition:none}}';
  document.head.appendChild(css);
  let el = null, bg = null;
  function rows() { const R = (window.rwFxRows || []).slice(); return R; }
  function api() { return window.rwPerfApi || null; }
  function colFx() {
    let h = '<div class="t">✨ ลูกเล่น & เอฟเฟกต์</div>';
    rows().forEach(function (r) { const on = window.rwFx.on(r[0], r[3]); h += '<button type="button" class="r' + (on ? ' on' : '') + '" data-sd="fx" data-k="' + esc(r[0]) + '"><span><b>' + r[1] + '</b><small>' + r[2] + '</small></span><i class="sw"></i></button>'; });
    let own = false; try { own = !!(window.YukoCloud && window.YukoCloud.myRole === 'owner'); } catch (e) {}
    if (own) h += '<button type="button" class="big alt" data-sd="old">👑 ตัวเลือกเจ้าของ (แผงเดิม)</button>';
    return h;
  }
  function colPerf() {
    const A = api(); let h = '<div class="t">⚡ ความลื่น & เครื่องของคุณ</div>';
    if (A) {
      const cur = A.get('rw_perf_lv', 'auto'); h += '<div class="lv">' + A.LV.map(function (l) { return '<button type="button" class="b' + (cur === l[0] ? ' on' : '') + '" data-sd="lv" data-v="' + l[0] + '">' + l[1] + '<small>' + l[2] + '</small></button>'; }).join('') + '</div>';
      if (A.isDesk()) h += '<div class="t" style="margin-top:14px">🧭 แถบซ้าย (คอม)</div><div class="row">' + [['on', 'เปิดตลอด'], ['auto', 'ซ่อนเอง 5 วิ'], ['off', 'ซ่อนเสมอ']].map(function (m) { return '<button type="button" class="b' + (A.get('rw_sb_mode', 'off') === m[0] ? ' on' : '') + '" data-sd="sb" data-v="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div>';
      else { const sc = parseInt(A.get('rw_ui_scale', '100'), 10) || 100; h += '<div class="t" style="margin-top:14px">🔠 ขนาดตัวอักษร <span id="rwSdSc">' + sc + '%</span></div><input type="range" min="85" max="125" step="5" value="' + sc + '" data-sd="sc" style="width:100%">'; }
      h += '<div class="t" style="margin-top:14px">🎚️ เอฟเฟกต์ทั้งหมด</div><div class="row"><button type="button" class="b" data-sd="all" data-v="0">🚫 ปิดทั้งหมด</button><button type="button" class="b" data-sd="all" data-v="1">✨ เปิดทั้งหมด</button></div>';
      h += '<div class="t" style="margin-top:14px">💻 สเปกเครื่อง</div><textarea readonly id="rwSdTx">' + esc(A.specText()) + '</textarea><button type="button" class="big" data-sd="copy">📋 คัดลอกสเปกเครื่อง</button>';
    }
    h += '<button type="button" class="big alt" data-sd="log">🆕 ประวัติอัปเดต</button>';
    if (window.rwDW) h += '<button type="button" class="big alt" data-sd="wreset">🧩 คืนตำแหน่งวิดเจ็ตทั้งหมด</button>';
    return h;
  }
  function draw() { if (!el) return; const g = el.querySelector('.g'); const s1 = g.children[0] ? g.children[0].scrollTop : 0, s2 = g.children[1] ? g.children[1].scrollTop : 0; g.innerHTML = '<div class="c">' + colFx() + '</div><div class="c">' + colPerf() + '</div>'; g.children[0].scrollTop = s1; g.children[1].scrollTop = s2; }
  function open(focus) {
    if (el) { close(); return; }
    bg = document.createElement('div'); bg.id = 'rwSdBg'; el = document.createElement('div'); el.id = 'rwSd'; el.setAttribute('role', 'dialog');
    el.innerHTML = '<div class="h"><b>🎛️ ตั้งค่าลูกเล่น & ประสิทธิภาพ</b><button type="button" class="x" data-sd="x" aria-label="ปิด">✕</button></div><div class="g"></div>';
    document.body.appendChild(bg); document.body.appendChild(el); draw(); sfx('up');
    requestAnimationFrame(function () { requestAnimationFrame(function () { if (el) { el.classList.add('on'); bg.classList.add('on'); if (focus === 'perf') { const c = el.querySelectorAll('.c')[1]; if (c && innerWidth < 768) c.scrollIntoView({ block: 'start' }); } } }); });
    bg.addEventListener('click', close); el.addEventListener('click', onClick); el.addEventListener('input', function (e) { const t = e.target; if (t.getAttribute('data-sd') !== 'sc') return; const A = api(); if (!A) return; A.set('rw_ui_scale', t.value); A.applyPerf(); const s = document.getElementById('rwSdSc'); if (s) s.textContent = t.value + '%'; });
  }
  function close() { if (!el) return; const a = el, b = bg; el = null; bg = null; a.classList.remove('on'); b.classList.remove('on'); sfx('down'); setTimeout(function () { a.remove(); b.remove(); }, 420); }
  function onClick(e) {
    const b = e.target.closest('[data-sd]'); if (!b) return; const k = b.getAttribute('data-sd'), A = api();
    if (k === 'x') return close();
    if (k === 'fx') { const key = b.getAttribute('data-k'); const r = rows().filter(function (x) { return x[0] === key; })[0]; if (!r) return; window.rwFx.set(key, !window.rwFx.on(key, r[3])); sfx('tap'); draw(); return; }
    if (k === 'old') { close(); setTimeout(function () { window.rwFxOpenOld && window.rwFxOpenOld(); }, 420); return; }
    if (!A) return;
    if (k === 'lv') { A.set('rw_perf_lv', b.getAttribute('data-v')); A.applyPerf(); sfx('tap'); draw(); return; }
    if (k === 'gfx') { close(); setTimeout(function () { window.rwGfx && window.rwGfx.open(); }, 300); return; }
    if (k === 'sb') { try { window.rwSbMode && window.rwSbMode(b.getAttribute('data-v')); } catch (er) {} sfx('tap'); draw(); return; }
    if (k === 'all') { const v = b.getAttribute('data-v') === '1'; A.FXALL.forEach(function (x) { try { window.rwFx.set(x, v); } catch (er) {} }); A.applyFx(); sfx('tap'); draw(); try { showToast(v ? '✨ เปิดเอฟเฟกต์ทั้งหมดแล้ว' : '🚫 ปิดเอฟเฟกต์ทั้งหมดแล้ว'); } catch (er) {} return; }
    if (k === 'copy') { A.fps(900).then(function (f) { const t = A.specText(f); const tx = document.getElementById('rwSdTx'); if (tx) tx.value = t; return A.copy(t); }).then(function (ok) { try { showToast(ok ? '📋 คัดลอกสเปกเครื่องแล้ว' : 'คัดลอกไม่สำเร็จ ลองเลือกข้อความในกล่องแล้วคัดลอกเอง', ok ? 'success' : 'warn'); } catch (er) {} }); return; }
    if (k === 'log') { close(); setTimeout(function () { try { openChangelogModal(); } catch (er) {} }, 300); return; }
    if (k === 'wreset') { try { window.rwDW.reset(); } catch (er) {} sfx('tap'); return; }
  }
  function hook() { if (window.rwFxOpen && window.rwFxOpen !== open && !window.rwFxOpenOld) { window.rwFxOpenOld = window.rwFxOpen; } window.rwFxOpen = function () { open('fx'); }; window.rwPerfPanel = function () { open('perf'); }; }
  hook(); setTimeout(hook, 1500); setTimeout(hook, 5000);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && el) close(); });
  window.rwSetDock = { open: open, close: close };
})();
