p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
mk = r"""      /* ===== ตลาดสัตว์เลี้ยง v2.251: ซื้อด้วยRW ฟรีเท่านั้น ผลของไอเท็มคงที่ ไม่มี pay-to-win; ของตกแต่งสวยงามล้วน ===== */
      const MK = {
        food: [
          { id: 'f_bread', ic: '🍞', n: 'ขนมปังอุ่น', p: 5, d: 'อิ่ม +12', f: 12, m: 0 },
          { id: 'f_rice', ic: '🍙', n: 'ข้าวปั้นหน้าหมู', p: 10, d: 'อิ่ม +25 • อารมณ์ +3', f: 25, m: 3 },
          { id: 'f_steak', ic: '🥩', n: 'สเต็กจานโปรด', p: 25, d: 'อิ่ม +45 • อารมณ์ +8', f: 45, m: 8 },
          { id: 'f_cake', ic: '🍰', n: 'เค้กสตรอว์เบอร์รี', p: 40, d: 'อิ่ม +20 • อารมณ์ +20', f: 20, m: 20 }
        ],
        med: [
          { id: 'm_basic', ic: '💊', n: 'ยาสามัญ', p: 20, d: 'สุขภาพ +30 • หายป่วย', h: 30, m: 0 },
          { id: 'm_super', ic: '🧪', n: 'ยาวิเศษ', p: 60, d: 'สุขภาพ +60 • อารมณ์ +10 • หายป่วย', h: 60, m: 10 }
        ],
        toy: [
          { id: 't_ball', ic: '⚽', n: 'ลูกบอลเด้งดึ๋ง', p: 15, d: 'อารมณ์ +15 • สนิท +1', m: 15, b: 1 },
          { id: 't_doll', ic: '🧸', n: 'ตุ๊กตาหมีนุ่ม', p: 40, d: 'อารมณ์ +25 • สนิท +2', m: 25, b: 2 }
        ],
        cos: [
          { id: 'c_cap', ic: '🧢', n: 'หมวกแก๊ป', p: 60, s: 'head' }, { id: 'c_crown', ic: '👑', n: 'มงกุฎทอง', p: 300, s: 'head' },
          { id: 'c_catears', ic: '🐱', n: 'หูแมว', p: 120, s: 'head', big: 1 }, { id: 'c_bunny', ic: '🐰', n: 'หูกระต่าย', p: 120, s: 'head', big: 1 },
          { id: 'c_ribbon', ic: '🎀', n: 'ริบบิ้นผม', p: 50, s: 'head' }, { id: 'c_flower', ic: '🌸', n: 'กิ๊บดอกไม้', p: 70, s: 'head' },
          { id: 'c_unicorn', ic: '🦄', n: 'ทรงผมยูนิคอร์น', p: 150, s: 'head' }, { id: 'c_wiz', ic: '🎩', n: 'หมวกนักมายากล', p: 140, s: 'head' },
          { id: 'c_glasses', ic: '🕶️', n: 'แว่นกันแดด', p: 80, s: 'face' }, { id: 'c_nerd', ic: '🤓', n: 'แว่นหัวกลม', p: 70, s: 'face' }, { id: 'c_mask', ic: '🥸', n: 'หนวดปลอม', p: 90, s: 'face' },
          { id: 'c_scarf', ic: '🧣', n: 'ผ้าพันคอ', p: 90, s: 'body' }, { id: 'c_shirt', ic: '👕', n: 'เสื้อยืดลายน่ารัก', p: 110, s: 'body' }, { id: 'c_dress', ic: '👗', n: 'ชุดเดรสหวาน', p: 160, s: 'body' }, { id: 'c_tux', ic: '🤵', n: 'ชุดทักซิโด้', p: 200, s: 'body' },
          { id: 'c_wings', ic: '🪽', n: 'ปีกนางฟ้า', p: 300, s: 'back', big: 1 }, { id: 'c_cape', ic: '🦸', n: 'ผ้าคลุมฮีโร่', p: 180, s: 'back', big: 1 }
        ],
        chr: [
          { id: 'k_ghost', ic: '👻', n: 'วิญญาณเรืองแสง', p: 0, hue: 0 }, { id: 'k_pink', ic: '🌸', n: 'วิญญาณซากุระ', p: 0, hue: 130 },
          { id: 'k_mint', ic: '🍃', n: 'วิญญาณมิ้นต์', p: 0, hue: -70 }, { id: 'k_sun', ic: '🌞', n: 'วิญญาณตะวัน', p: 0, hue: 190 },
          { id: 'k_night', ic: '🌙', n: 'วิญญาณราตรี', p: 0, hue: 40, br: 0.85 }, { id: 'k_lava', ic: '🔥', n: 'วิญญาณลาวา', p: 150, hue: 160, sat: 1.4 }
        ]
      };
      const MK_ALL = {}; Object.keys(MK).forEach(function (g) { MK[g].forEach(function (x) { x.g = g; MK_ALL[x.id] = x; }); });
      const DAY_CAP = 15;
      let mkTab = 'shop', mkEl = null;
      function mkInit() { S.eq = S.eq || {}; S.owned = S.owned || []; S.inv = S.inv || {}; if (!S.skin) S.skin = 'k_ghost'; if (S.owned.indexOf('k_ghost') < 0) { MK.chr.forEach(function (c) { if (!c.p && S.owned.indexOf(c.id) < 0) S.owned.push(c.id); }); } const d = new Date().toDateString(); if (!S.dayBuy || S.dayBuy.d !== d) S.dayBuy = { d: d, n: 0 }; }
      function decoApply() {
        if (!el || !S) return; mkInit();
        let L = el.querySelector('.rwdeco'); if (!L) { L = document.createElement('div'); L.className = 'rwdeco'; el.appendChild(L); }
        const pos = { head: 'top:-14px;left:50%;translate:-50% 0;font-size:30px', face: 'top:34px;left:50%;translate:-50% 0;font-size:26px', body: 'top:66px;left:50%;translate:-50% 0;font-size:26px', back: 'top:22px;left:50%;translate:-50% 0;font-size:62px;z-index:-1;opacity:.92' };
        let h = ''; ['back', 'body', 'face', 'head'].forEach(function (sl) { const it = MK_ALL[S.eq[sl]]; if (!it) return; h += '<span style="' + pos[sl] + (it.big && sl === 'head' ? ';font-size:44px;top:-24px' : '') + '">' + it.ic + '</span>'; });
        if (L.getAttribute('data-h') !== h) { L.innerHTML = h; L.setAttribute('data-h', h); }
        const sk = MK_ALL[S.skin] || MK.chr[0]; const sv = el.querySelector('svg');
        if (sv) sv.style.setProperty('filter', sk.hue ? 'hue-rotate(' + sk.hue + 'deg) saturate(' + (sk.sat || 1) + ') brightness(' + (sk.br || 1) + ')' : '', 'important');
      }
      const render0 = render; render = function () { render0(); try { decoApply(); } catch (e) {} };
      function mkCss() {
        if (document.getElementById('rwMkCss')) return; const c = document.createElement('style'); c.id = 'rwMkCss';
        c.textContent = '#rwPet .rwdeco{position:absolute;inset:0;pointer-events:none}#rwPet .rwdeco span{position:absolute;line-height:1;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}' +
          '#rwMk{position:fixed;inset:0;z-index:9400;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,23,.0);backdrop-filter:blur(0);transition:background .35s,backdrop-filter .35s}#rwMk.on{background:rgba(2,6,23,.62);backdrop-filter:blur(8px)}' +
          '#rwMk .mkc{width:min(520px,100%);max-height:86vh;display:flex;flex-direction:column;border-radius:26px 26px 0 0;background:linear-gradient(170deg,#1e1b4b,#0f172a 55%);border:1px solid rgba(165,180,252,.25);box-shadow:0 -20px 60px -12px rgba(99,102,241,.55);color:#e2e8f0;translate:0 100%;opacity:.4;transition:translate .5s cubic-bezier(.2,1.1,.3,1),opacity .35s;will-change:translate}#rwMk.on .mkc{translate:0 0;opacity:1}' +
          '@media(min-width:700px){#rwMk{align-items:center}#rwMk .mkc{border-radius:26px;scale:.9;translate:0 30px}#rwMk.on .mkc{scale:1;translate:0 0}}' +
          '#rwMk .mkh{display:flex;align-items:center;gap:10px;padding:14px 16px 6px}#rwMk .mkh b{flex:1;font-size:18px;font-weight:900;background:linear-gradient(90deg,#fde68a,#f9a8d4);-webkit-background-clip:text;background-clip:text;color:transparent}' +
          '#rwMk .mkco{padding:5px 12px;border-radius:999px;background:rgba(251,191,36,.15);border:1px solid rgba(251,191,36,.4);font-weight:800;font-size:13px;color:#fde68a}' +
          '#rwMk .mkx{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.08);font-size:16px}' +
          '#rwMk .mkt{display:flex;gap:6px;padding:6px 14px;overflow-x:auto;scrollbar-width:none}#rwMk .mkt button{flex:none;padding:7px 14px;border-radius:999px;background:rgba(255,255,255,.06);font-size:12.5px;font-weight:700;transition:background .25s,scale .2s}#rwMk .mkt button.a{background:linear-gradient(135deg,#6366f1,#ec4899);color:#fff}#rwMk .mkt button:active{scale:.93}' +
          '#rwMk .mkb{overflow-y:auto;scroll-behavior:smooth;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:6px 14px 22px}' +
          '#rwMk .mks{font-size:11px;letter-spacing:.12em;color:#94a3b8;margin:12px 2px 6px;font-weight:800}' +
          '#rwMk .mkg{display:grid;grid-template-columns:repeat(2,1fr);gap:9px}' +
          '#rwMk .mki{position:relative;padding:12px 10px;border-radius:18px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);text-align:center;opacity:0;translate:0 14px;animation:mkIn .45s cubic-bezier(.2,.9,.3,1) forwards;animation-delay:calc(var(--i,0)*35ms);transition:scale .2s,border-color .2s,background .2s}#rwMk .mki:hover{border-color:rgba(244,114,182,.5);background:rgba(255,255,255,.08)}#rwMk .mki:active{scale:.96}' +
          '@keyframes mkIn{to{opacity:1;translate:0 0}}#rwMk .mki .ic{font-size:34px;line-height:1.2;display:block;animation:mkFl 3s ease-in-out infinite;animation-delay:calc(var(--i,0)*120ms)}@keyframes mkFl{50%{translate:0 -3px}}' +
          '#rwMk .mki .nm{font-size:12.5px;font-weight:800;margin-top:2px}#rwMk .mki .ds{font-size:10.5px;color:#a5b4fc;min-height:14px}' +
          '#rwMk .mki button{margin-top:8px;width:100%;padding:7px 0;border-radius:12px;font-size:12px;font-weight:800;background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;transition:scale .2s,filter .2s}#rwMk .mki button:active{scale:.92}#rwMk .mki button.g{background:rgba(255,255,255,.1);color:#cbd5e1}#rwMk .mki button.o{background:linear-gradient(135deg,#10b981,#06b6d4)}' +
          '#rwMk .mkn{margin-top:14px;font-size:10.5px;color:#64748b;text-align:center;line-height:1.5}' +
          '.rwMkP{position:fixed;z-index:99999;pointer-events:none;font-size:20px;animation:rwShF .9s ease-out forwards}' +
          '@media(prefers-reduced-motion:reduce){#rwMk,#rwMk .mkc,#rwMk .mki,#rwMk .mki .ic{transition:none!important;animation:none!important;opacity:1!important;translate:0 0!important}}html.rw-lite #rwMk .mki .ic{animation:none}';
        document.head.appendChild(c);
      }
      function mkBurst(x, y, em) {
        if (document.documentElement.classList.contains('rw-lite')) return;
        for (let i = 0; i < 8; i++) { const a = Math.PI * 2 * i / 8, d = 40 + Math.random() * 40, sp = document.createElement('span'); sp.className = 'rwMkP'; sp.textContent = i % 2 ? em : '✨'; sp.style.left = x + 'px'; sp.style.top = y + 'px'; sp.style.setProperty('--dx', Math.cos(a) * d + 'px'); sp.style.setProperty('--dy', Math.sin(a) * d + 'px'); document.body.appendChild(sp); setTimeout(function () { sp.remove(); }, 1000); }
      }
      function mkBody() {
        mkInit(); let h = '', i = 0;
        const cell = function (it, btn) { return '<div class="mki" style="--i:' + (i++) + '"><span class="ic">' + it.ic + '</span><div class="nm">' + it.n + '</div><div class="ds">' + (it.d || (it.s ? { head: 'ของแต่งศีรษะ', face: 'ของแต่งใบหน้า', body: 'ชุด/เสื้อผ้า', back: 'ด้านหลัง' }[it.s] : '')) + '</div>' + btn + '</div>'; };
        if (mkTab === 'shop') {
          const sec = function (t, arr) { h += '<div class="mks">' + t + '</div><div class="mkg">' + arr.map(function (it) { return cell(it, '<button type="button" data-mk="buy" data-id="' + it.id + '"><span class="rwc">RW</span> ' + it.p + '</button>'); }).join('') + '</div>'; };
          sec('🍽️ อาหาร', MK.food); sec('💊 ยา', MK.med); sec('🧸 ของเล่น', MK.toy);
          h += '<div class="mks">👗 ของแต่งตัว (สวยงามอย่างเดียว ไม่เพิ่มพลัง)</div><div class="mkg">' + MK.cos.map(function (it) { const own = S.owned.indexOf(it.id) >= 0; return cell(it, own ? '<button type="button" class="g" data-mk="eq" data-id="' + it.id + '">' + (S.eq[it.s] === it.id ? 'ถอด' : 'ใส่เลย') + '</button>' : '<button type="button" data-mk="buy" data-id="' + it.id + '"><span class="rwc">RW</span> ' + it.p + '</button>'); }).join('') + '</div>';
          h += '<div class="mkn">ซื้อของใช้ได้วันละ ' + DAY_CAP + ' ชิ้น (วันนี้ซื้อแล้ว ' + S.dayBuy.n + ') • แต้มได้จากการใช้งานและดูแลน้อง ราคาและผลของไอเท็มเท่ากันทุกคน ไม่มีการซื้อความเหนือกว่า</div>';
        } else if (mkTab === 'bag') {
          const ks = Object.keys(S.inv).filter(function (k) { return MK_ALL[k] && S.inv[k] > 0; });
          h += ks.length ? '<div class="mkg" style="margin-top:10px">' + ks.map(function (k) { const it = MK_ALL[k]; return cell(it, '<button type="button" class="o" data-mk="use" data-id="' + k + '">ใช้ (x' + S.inv[k] + ')</button>'); }).join('') + '</div>' : '<div class="mkn" style="margin:40px 0">กระเป๋าว่างอยู่ ไปเลือกซื้อในร้านนะ 🛍️</div>';
        } else {
          h += '<div class="mks">เลือกตัวละครน้อง (เลือกครั้งแรกฟรี + เปลี่ยนใหม่ได้ฟรีอีก 1 ครั้ง หลังจากนั้น 200 RW)</div><div class="mkg">' + MK.chr.map(function (it) { const own = S.owned.indexOf(it.id) >= 0; return cell(it, own ? '<button type="button" class="' + (S.skin === it.id ? 'o' : 'g') + '" data-mk="skin" data-id="' + it.id + '">' + (S.skin === it.id ? '✓ ใช้อยู่' : 'เลือกตัวนี้') + '</button>' : '<button type="button" data-mk="buy" data-id="' + it.id + '"><span class="rwc">RW</span> ' + it.p + '</button>'); }).join('') + '</div>';
        }
        return h;
      }
      function mkDraw(keep) {
        if (!mkEl) return; const b = mkEl.querySelector('.mkb'); const st = b ? b.scrollTop : 0;
        mkEl.querySelector('.mkco').innerHTML = '<span class="rwc">RW</span> ' + (S.coins || 0);
        mkEl.querySelectorAll('.mkt button').forEach(function (x) { x.classList.toggle('a', x.getAttribute('data-t') === mkTab); });
        b.style.scrollBehavior = 'auto'; b.innerHTML = mkBody(); b.scrollTop = keep ? st : 0; b.style.scrollBehavior = '';
      }
      function mkBuy(id, ev) {
        const it = MK_ALL[id]; if (!it || !(it.p >= 0) || !S) return; mkInit();
        const cons = it.g === 'food' || it.g === 'med' || it.g === 'toy';
        if (!cons && S.owned.indexOf(id) >= 0) { toast('มีของชิ้นนี้แล้วค่ะ'); return; }
        if (cons && S.dayBuy.n >= DAY_CAP) { toast('วันนี้ซื้อของใช้ครบ ' + DAY_CAP + ' ชิ้นแล้ว พรุ่งนี้มาใหม่นะ'); return; }
        if ((S.coins || 0) < it.p) { toast('RW ไม่พอค่ะ ดูแลน้องและใช้งานแอปเพื่อสะสมเพิ่มนะ'); return; }
        S.coins -= it.p;
        if (cons) { S.inv[id] = (S.inv[id] || 0) + 1; S.dayBuy.n++; } else { S.owned.push(id); if (it.s) S.eq[it.s] = id; }
        save(); beep(700, 1200); toast('ซื้อ ' + it.n + ' แล้ว ' + it.ic);
        if (ev) mkBurst(ev.clientX, ev.clientY, it.ic); mkDraw(true); render();
      }
      function mkUse(id) {
        const it = MK_ALL[id]; if (!it || !S.inv[id] || S.inv[id] < 1) return;
        if (it.g === 'food') { if (S.food >= 95) { bubble('อิ่มแล้วๆ 🥹', 2200); return; } S.food = clamp(S.food + it.f); S.mood = clamp(S.mood + it.m); addBond(0.5); transient = 'eat'; transientT = Date.now() + 2800; }
        else if (it.g === 'med') { if (!S.sick && S.health >= 100) { bubble('น้องแข็งแรงดี ไม่ต้องกินยา', 2200); return; } S.health = clamp(S.health + it.h); S.mood = clamp(S.mood + it.m); S.sick = false; }
        else if (it.g === 'toy') { if (S.sick) { toast('น้องไม่สบาย พักก่อนนะ'); return; } S.mood = clamp(S.mood + it.m); addBond(it.b); transient = 'joy'; transientT = Date.now() + 3000; }
        S.inv[id]--; act(); fx(it.ic, 4); boing(); beep(500, 900); bubble(pick(['ขอบคุณน้า~ 💖', 'ดีใจจัง!', 'สุดยอดเลย ✨']), 2600); save(); mkDraw(true); render();
      }
      function openMarket() {
        if (!S) { try { tick(); } catch (e) {} } if (!S) { toast('ต้องเปิดน้องก่อนนะ (เมนู → เอฟเฟกต์ → สัตว์เลี้ยง)'); return; }
        mkInit(); mkCss(); if (mkEl) mkEl.remove(); act();
        mkEl = document.createElement('div'); mkEl.id = 'rwMk';
        mkEl.innerHTML = '<div class="mkc"><div class="mkh"><b>🛍️ ตลาดสัตว์เลี้ยง</b><span class="mkco"></span><button type="button" class="mkx" data-mk="x">✕</button></div><div class="mkt"><button type="button" data-mk="tab" data-t="shop">🛒 ร้านค้า</button><button type="button" data-mk="tab" data-t="bag">🎒 กระเป๋า</button><button type="button" data-mk="tab" data-t="chr">🧬 ตัวละคร</button></div><div class="mkb"></div></div>';
        document.body.appendChild(mkEl); mkTab = 'shop'; mkDraw(false);
        requestAnimationFrame(function () { requestAnimationFrame(function () { if (mkEl) mkEl.classList.add('on'); }); });
        mkEl.addEventListener('click', function (e) {
          if (e.target === mkEl) { closeMarket(); return; }
          const b = e.target.closest('[data-mk]'); if (!b) return; const k = b.getAttribute('data-mk'), id = b.getAttribute('data-id');
          if (k === 'x') closeMarket(); else if (k === 'tab') { mkTab = b.getAttribute('data-t'); mkDraw(false); beep(500, 600); }
          else if (k === 'buy') mkBuy(id, e); else if (k === 'use') mkUse(id);
          else if (k === 'eq') { const it = MK_ALL[id]; if (it && S.owned.indexOf(id) >= 0) { S.eq[it.s] = S.eq[it.s] === id ? '' : id; save(); beep(600, 800); mkDraw(true); render(); } }
          else if (k === 'skin') { if (S.owned.indexOf(id) >= 0 && S.skin !== id) { if ((S.skinPicks || 0) >= 2) { if ((S.coins || 0) < 200) { toast('เปลี่ยนตัวฟรีได้ครั้งเดียวแล้ว ครั้งต่อไป 200 RW ค่ะ'); return; } S.coins -= 200; } S.skinPicks = (S.skinPicks || 0) + 1; S.skin = id; save(); beep(520, 980); mkBurst(e.clientX, e.clientY, '💫'); mkDraw(true); render(); } }
        });
      }
      function closeMarket() { if (!mkEl) return; const m = mkEl; mkEl = null; m.classList.remove('on'); setTimeout(function () { m.remove(); }, 450); }
      window.rwPetMarket = openMarket;
"""
rep("      function openPanel() { const wasAway", mk+"      function openPanel() { const wasAway")
rep("""<button type="button" class="tb' + (tab === 'guide' ? ' a' : '') + '" data-pa="tguide">""","""<button type="button" class="tb" data-pa="market">🛍️ ตลาด</button><button type="button" class="tb' + (tab === 'guide' ? ' a' : '') + '" data-pa="tguide">""")
rep("else if (k === 'tguide') { tab = 'guide'; panel(); }","else if (k === 'tguide') { tab = 'guide'; panel(); } else if (k === 'market') openMarket();")
rep("รอปันส่วนพรุ่งนี้ หรือไปตลาด (เร็วๆ นี้)'","รอปันส่วนพรุ่งนี้ หรือไปซื้อที่ตลาด 🛍️'")


rep("""' • 🪙 ' + (S.coins || 0)""", """' • <span class="rwc">RW</span> ' + (S.coins || 0)""")
rep("#rwShFab{position:fixed;left:12px;bottom:calc(86px + env(safe-area-inset-bottom));z-index:60;", "#rwShFab{position:fixed;right:10px;top:calc(64px + env(safe-area-inset-top));z-index:60;transition:translate .55s cubic-bezier(.2,.9,.3,1),opacity .4s;touch-action:pan-y;")
rep("'body.rw-shfab #rwShFab{display:flex}", "'#rwShFab.hid{translate:calc(100% - 24px) 0;opacity:.8;animation:none}body.rw-shfab #rwShFab{display:flex}")
rep("""        burst(b); if (window.quickShareApp) window.quickShareApp();
      });""", """        if (b.id === 'rwShFab' && b.classList.contains('hid')) { fabShow(b); return; }
        burst(b); if (window.quickShareApp) window.quickShareApp(); if (b.id === 'rwShFab') fabHideSoon(b, 1200);
      });
      let fabT = 0;
      function fabHideSoon(f, ms) { clearTimeout(fabT); fabT = setTimeout(function () { f.classList.add('hid'); }, ms); }
      function fabShow(f) { f.classList.remove('hid'); fabHideSoon(f, 5000); }
      document.addEventListener('touchstart', function (e) { const f = e.target.closest && e.target.closest('#rwShFab'); if (f) f.__x = e.touches[0].clientX; }, { passive: true });
      document.addEventListener('touchend', function (e) { const f = e.target.closest && e.target.closest('#rwShFab'); if (!f || f.__x == null) return; const dx = e.changedTouches[0].clientX - f.__x; f.__x = null; if (dx > 36) { clearTimeout(fabT); f.classList.add('hid'); f.__sw = Date.now(); } }, { passive: true });""")
rep("f.id = 'rwShFab'; f.innerHTML = '🎁 ชวนเพื่อน'; document.body.appendChild(f); }", "f.id = 'rwShFab'; f.innerHTML = '🎁 ชวนเพื่อน'; document.body.appendChild(f); fabShow(f); }")
# RW coin css (global) + pet panel label
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", """    // ===== v2.251 สกุลแต้ม RW =====
    (function () {
      const c = document.createElement('style'); c.id = 'rwCoinCss';
      c.textContent = '.rwc{display:inline-block;font-family:"Cinzel Decorative","Palatino Linotype",Palatino,"Book Antiqua",Georgia,serif;font-style:italic;font-weight:900;letter-spacing:.06em;background:linear-gradient(100deg,#fde68a,#f9a8d4 45%,#a5b4fc 70%,#fde68a);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 0 5px rgba(251,191,36,.7));animation:rwcSh 3.2s linear infinite}@keyframes rwcSh{to{background-position:-220% 0}}html.rw-lite .rwc{animation:none}@media(prefers-reduced-motion:reduce){.rwc{animation:none}}';
      document.head.appendChild(c);
    })();
    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====""")
# menu card
menu = r"""    // ===== v2.251 ปุ่มตลาดสัตว์เลี้ยงในเมนู =====
    (function () {
      function add() {
        const ref = document.querySelector('button[data-menu-go="invite"]'); if (!ref || document.getElementById('rwMkCard')) return;
        const c = document.createElement('button'); c.type = 'button'; c.id = 'rwMkCard'; c.className = ref.className; c.style.cssText = 'background:linear-gradient(135deg,rgba(245,158,11,.4),rgba(236,72,153,.4))';
        c.innerHTML = '<span style="font-size:24px;line-height:1">🛍️</span><span class="block"><span class="block text-sm font-semibold text-white leading-tight">ตลาดสัตว์เลี้ยง</span><span class="block text-[11px] text-amber-100/80 mt-0.5">อาหาร ยา ชุดแต่งตัว</span></span>';
        c.addEventListener('click', function () { if (window.rwPetMarket) window.rwPetMarket(); }); ref.parentNode.appendChild(c);
      }
      add(); const rm2 = renderMenuHub; renderMenuHub = function () { rm2(); try { add(); } catch (e) {} };
      setTimeout(add, 1500);
    })();
"""
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", menu+"    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
s=s.replace("const APP_VERSION = '2.250.2';","const APP_VERSION = '2.251.0';")
a="      { v: '2.250.2',"; assert s.count(a)==1
s=s.replace(a,"      { v: '2.251.0', date: '2026-12-20', how: ['เมนู → 🛍️ ตลาดสัตว์เลี้ยง (หรือปุ่มตลาดในแผงน้อง): ซื้ออาหาร ยา ของเล่น และของแต่งตัว (หมวก หูแมว ทรงผม ชุด ปีก) ด้วยแต้ม', 'เลือกตัวละครน้องได้ 6 แบบ ตัวฟรีเปลี่ยนได้ตลอด', 'ไม่มี pay-to-win: ผลไอเท็มคงที่ ซื้อของใช้ได้วันละ 15 ชิ้น ของแต่งตัวสวยงามอย่างเดียว'], pub: ['เปิดตลาดสัตว์เลี้ยง มีของแต่งตัวและตัวละครให้เลือก'], items: ['เปิดตลาดสัตว์เลี้ยง ซื้ออาหาร ยา ชุดแต่งตัว และเลือกตัวละครน้องได้'] },\n"+a)
open(p,'w',encoding='utf-8').write(s)
