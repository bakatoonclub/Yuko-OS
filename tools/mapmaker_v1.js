/* v2.370 ตัวสร้างแมพ (U1) อีเทอเรีย — กริด 24×24 เลือกพื้น+ของตกแต่งจากแคตตาล็อกของเรา เซฟ aeMaps/{uid_slot} (สูงสุด 5 แมพ/คน) แล้วเล่นผ่าน rwWorld.open(map) */
(function () {
  const esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const CU = function () { try { const C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; } catch (e) { return null; } };
  const sfx = function (n) { try { window.rwMagic && window.rwMagic.sfx && window.rwMagic.sfx[n](); } catch (e) {} };
  const N = 24, SLOTS = 5; let R = null;
  const meName = function () { try { const cu = getCurrentUser() || {}; return String(cu.displayName || cu.username || 'ผู้เล่น').slice(0, 40); } catch (e) { return 'ผู้เล่น'; } };
  const T = function () { return (window.rwWorld && window.rwWorld.T) || { G: [['0', 'หญ้า', '#3a8a45']], O: [] }; };
  function css() {
    if (document.getElementById('rwMmCss')) return; const c = document.createElement('style'); c.id = 'rwMmCss';
    c.textContent = '#rwMm{position:fixed;inset:0;z-index:9900;background:linear-gradient(170deg,#1e1b4b,#0f172a);color:#fff;display:flex;flex-direction:column;opacity:0;transform:scale(.97);transition:opacity .3s,transform .3s;padding-top:env(safe-area-inset-top)}#rwMm.on{opacity:1;transform:none}'
      + '#rwMm .tp{display:flex;gap:8px;align-items:center;padding:10px 12px}#rwMm .tp b{font-size:15px}#rwMm button{color:#fff;border-radius:12px;background:rgba(255,255,255,.12);padding:8px 12px;font-size:13px;font-weight:700}#rwMm button.pri{background:linear-gradient(135deg,#6366f1,#8b5cf6)}#rwMm button.on{outline:2px solid #fbbf24;background:rgba(251,191,36,.25)}'
      + '#rwMm .cvw{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:4px}#rwMm canvas{touch-action:none;border-radius:10px;box-shadow:0 0 24px rgba(99,102,241,.5);max-width:100%;max-height:100%}'
      + '#rwMm .pl{padding:8px 10px calc(10px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:6px;background:rgba(0,0,0,.25)}#rwMm .row{display:flex;gap:6px;overflow-x:auto;-webkit-overflow-scrolling:touch}#rwMm .row button{flex:none;min-width:44px;height:44px;padding:0 8px}#rwMm input{height:36px;border-radius:10px;padding:0 10px;background:rgba(255,255,255,.12);color:#fff;border:1px solid rgba(255,255,255,.15);outline:0;font-size:14px;min-width:0;flex:1}'
      + '#rwMm .ls{position:absolute;inset:0;background:rgba(2,6,23,.92);padding:calc(14px + env(safe-area-inset-top)) 14px;overflow:auto}#rwMm .it{display:flex;gap:8px;align-items:center;padding:10px;margin-top:8px;border-radius:14px;background:rgba(255,255,255,.08)}#rwMm .it span{flex:1;min-width:0;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
      + '@media (prefers-reduced-motion:reduce){#rwMm{transition:none}}';
    document.head.appendChild(c);
  }
  function blank() { const g = Array(N * N).fill('0'), o = Array(N * N).fill('0'); return { g: g, o: o, name: 'แมพของฉัน', slot: 0 }; }
  function load(m) { return { g: m.g.split(''), o: m.o.split(''), name: m.name || 'แมพของฉัน', slot: m.slot || 0 }; }
  async function myMaps() {
    const C = CU(); if (!C) return []; const out = [];
    try { const sn = await C.db.collection('aeMaps').where('uid', '==', C.user.uid).limit(SLOTS).get(); sn.forEach(function (d) { const o = d.data(); o.id = d.id; o.slot = +String(d.id).split('_').pop() || 0; out.push(o); }); } catch (e) {}
    return out.sort(function (a, b) { return a.slot - b.slot; });
  }
  function listView() {
    const C = CU(); if (!C) { try { showToast('ต้องล็อกอินก่อนถึงจะสร้างแมพได้', 'warn'); } catch (e) {} return; } css(); close(true);
    const el = document.createElement('div'); el.id = 'rwMm'; el.innerHTML = '<div class="ls"><div class="tp"><b>🛠️ แมพของฉัน</b><button type="button" data-a="x" style="margin-left:auto">✕</button></div><div id="rwMmL" style="color:#94a3b8;margin-top:10px">กำลังโหลด…</div></div>';
    document.body.appendChild(el); requestAnimationFrame(function () { el.classList.add('on'); }); sfx('up'); R = { el: el, st: 'list' };
    el.addEventListener('click', function (e) { const b = e.target.closest('button'); if (b && b.getAttribute('data-a') === 'x') close(); });
    myMaps().then(function (ms) {
      if (!R || R.el !== el) return; const by = {}; ms.forEach(function (m) { by[m.slot] = m; });
      const L = el.querySelector('#rwMmL'); L.style.color = ''; L.innerHTML = '<div style="color:#a5b4fc;font-size:12px">มีได้สูงสุด ' + SLOTS + ' แมพ</div>' + Array.from({ length: SLOTS }).map(function (_, i) { const m = by[i]; return '<div class="it"><span>' + (m ? '🗺️ ' + esc(m.name) : '➕ ช่อง ' + (i + 1) + ' (ว่าง)') + '</span>' + (m ? '<button type="button" data-a="play" data-i="' + i + '">▶ เล่น</button><button type="button" data-a="edit" data-i="' + i + '">แก้</button><button type="button" data-a="del" data-i="' + i + '">🗑</button>' : '<button type="button" class="pri" data-a="new" data-i="' + i + '">สร้าง</button>') + '</div>'; }).join('');
      L.addEventListener('click', async function (e) {
        const b = e.target.closest('button'); if (!b) return; const a = b.getAttribute('data-a'), i = +b.getAttribute('data-i'), m = by[i]; sfx('tap');
        if (a === 'new') editor(blank(), i); else if (a === 'edit' && m) editor(load(m), i); else if (a === 'play' && m) { close(); setTimeout(function () { window.rwWorld.open(m); }, 350); }
        else if (a === 'del' && m) { if (!confirm('ลบแมพ “' + m.name + '” ?')) return; try { await C.db.collection('aeMaps').doc(C.user.uid + '_' + i).delete(); } catch (er) { try { showToast('ลบไม่สำเร็จ', 'warn'); } catch (e2) {} } listView(); }
      });
    });
  }
  function editor(D, slot) {
    css(); close(true); const C = CU(); if (!C) return; D.slot = slot; const t = T(); let gSel = '0', oSel = null, mode = 'g';
    const el = document.createElement('div'); el.id = 'rwMm';
    el.innerHTML = '<div class="tp"><button type="button" data-a="back">‹</button><input maxlength="30" aria-label="ชื่อแมพ" value="' + esc(D.name) + '"><button type="button" class="pri" data-a="save">💾 บันทึก</button></div><div class="cvw"><canvas></canvas></div><div class="pl"><div class="row" id="rwMmG"></div><div class="row" id="rwMmO"></div><div class="row"><button type="button" data-a="clear">🧹 ล้างทั้งหมด</button><button type="button" data-a="play">▶ ลองเล่น</button></div></div>';
    document.body.appendChild(el); requestAnimationFrame(function () { el.classList.add('on'); }); sfx('up'); R = { el: el, st: 'edit' };
    const cv = el.querySelector('canvas'), cx = cv.getContext('2d'); const gc = {}; t.G.forEach(function (g) { gc[g[0]] = g[2]; }); const oe = {}; t.O.forEach(function (o) { oe[o[0]] = o[1]; });
    function size() { const wrap = el.querySelector('.cvw'); const s = Math.max(200, Math.min(wrap.clientWidth - 8, wrap.clientHeight - 8)); cv.style.width = cv.style.height = s + 'px'; cv.width = cv.height = 24 * 24; draw(); }
    function draw() { const c = 24; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x; cx.fillStyle = gc[D.g[i]] || '#3a8a45'; cx.fillRect(x * c, y * c, c, c); cx.strokeStyle = 'rgba(0,0,0,.12)'; cx.strokeRect(x * c + .5, y * c + .5, c, c); if (D.o[i] !== '0' && oe[D.o[i]]) { cx.font = '18px serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(oe[D.o[i]], x * c + c / 2, y * c + c / 2 + 1); } } cx.strokeStyle = '#fbbf24'; cx.lineWidth = 2; cx.strokeRect(12 * c + 1, 12 * c + 1, c - 2, c - 2); cx.lineWidth = 1; }
    function pal() {
      el.querySelector('#rwMmG').innerHTML = t.G.map(function (g) { return '<button type="button" data-a="g" data-k="' + g[0] + '" class="' + (mode === 'g' && gSel === g[0] ? 'on' : '') + '" style="border-bottom:4px solid ' + g[2] + '">' + esc(g[1]) + '</button>'; }).join('');
      el.querySelector('#rwMmO').innerHTML = '<button type="button" data-a="o" data-k="0" class="' + (mode === 'o' && oSel === '0' ? 'on' : '') + '">⌫ ลบของ</button>' + t.O.map(function (o) { return '<button type="button" data-a="o" data-k="' + o[0] + '" class="' + (mode === 'o' && oSel === o[0] ? 'on' : '') + '" title="' + esc(o[2]) + '">' + o[1] + '</button>'; }).join('');
    }
    function paint(e) { const r = cv.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * N), y = Math.floor((e.clientY - r.top) / r.height * N); if (x < 0 || y < 0 || x >= N || y >= N) return; const i = y * N + x; if (x === 12 && y === 12) { if (mode === 'g' && gSel !== '3') D.g[i] = gSel; D.o[i] = '0'; draw(); return; } if (mode === 'g') D.g[i] = gSel; else if (oSel != null) D.o[i] = oSel; draw(); }
    let down = 0; cv.addEventListener('pointerdown', function (e) { down = 1; try { cv.setPointerCapture(e.pointerId); } catch (er) {} paint(e); }); cv.addEventListener('pointermove', function (e) { if (down) paint(e); }); cv.addEventListener('pointerup', function () { down = 0; }); cv.addEventListener('pointercancel', function () { down = 0; });
    function data() { return { uid: C.user.uid, fn: meName(), name: (el.querySelector('input').value || 'แมพของฉัน').trim().slice(0, 30) || 'แมพของฉัน', g: D.g.join(''), o: D.o.join(''), ts: Date.now() }; }
    el.addEventListener('click', async function (e) {
      const b = e.target.closest('button'); if (!b) return; const a = b.getAttribute('data-a'), k = b.getAttribute('data-k');
      if (a === 'g') { mode = 'g'; gSel = k; pal(); sfx('tap'); } else if (a === 'o') { mode = 'o'; oSel = k; pal(); sfx('tap'); }
      else if (a === 'back') { listView(); } else if (a === 'clear') { if (confirm('ล้างแมพทั้งหมด?')) { D.g.fill('0'); D.o.fill('0'); draw(); sfx('down'); } }
      else if (a === 'play') { const d = data(); close(); setTimeout(function () { window.rwWorld.open(d); }, 350); }
      else if (a === 'save') { const d = data(); try { await C.db.collection('aeMaps').doc(C.user.uid + '_' + slot).set(d); sfx('bloop'); try { window.rwQuest && window.rwQuest.add('mapsave'); } catch (e) {} try { showToast('บันทึกแมพแล้ว ✨'); } catch (er) {} } catch (er) { try { showToast('บันทึกไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่ก่อน)', 'warn'); } catch (e2) {} } }
    });
    window.addEventListener('resize', size); R.rs = size; pal(); setTimeout(size, 50);
  }
  function close(now) { if (!R) return; const e = R.el; if (R.rs) window.removeEventListener('resize', R.rs); R = null; if (now) { e.remove(); return; } e.classList.remove('on'); sfx('down'); setTimeout(function () { e.remove(); }, 320); }
  function card() {
    const ref = document.getElementById('rwWdCard'); if (!ref || document.getElementById('rwMmCard')) return;
    const b = document.createElement('button'); b.type = 'button'; b.id = 'rwMmCard'; b.className = ref.className;
    b.innerHTML = '<span style="font-size:22px;line-height:1">🛠️</span><span class="block"><span class="block text-sm font-semibold text-white leading-tight">สร้างแมพของฉัน</span><span class="block text-[11px] text-slate-400 leading-tight mt-0.5">ออกแบบโลกเอง • เล่นในอีเทอเรีย</span></span>';
    b.addEventListener('click', listView); ref.parentNode.insertBefore(b, ref.nextSibling);
  }
  setInterval(function () { try { card(); } catch (e) {} }, 5000); setTimeout(function () { try { card(); } catch (e) {} }, 2000);
  window.rwMapMaker = { open: listView, close: close };
})();
