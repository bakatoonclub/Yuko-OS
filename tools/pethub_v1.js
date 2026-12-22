/* v2.527 เมนูรวมของน้อง (#rwPh): หน้าหลักที่เปิดหน้าต่างย่อยได้ทุกอย่าง
   เปิดหน้าต่างย่อย = เมนูหลักหลบไปก่อน • ปิดหน้าต่างย่อย = กลับมาที่เมนูหลักเอง
   ใช้ข้อมูลน้องชุดเดียวกับระบบหลักผ่าน window.rwPetCore */
(function () {
  if (window.__rwPetHubOn) return; window.__rwPetHubOn = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var C = function () { return window.rwPetCore; };
  var SUB = ['rwPmkW', 'rwForgeEd', 'rwPetPnl', 'rwBag', 'rwPf', 'rwMk', 'rwPlay', 'rwMg', 'rwQs', 'rwArena', 'rwAr', 'rwVo', 'rwStd'];
  var EXP = { cheer: 'joy', tsun: 'sulk', yan: 'happy', kuu: 'ok', dere: 'happy', intro: 'ok', sweet: 'joy', teen: 'joy', chuu: 'angry' };
  var el = null, ret = false, retAt = 0, showPer = false;

  var css = document.createElement('style'); css.id = 'rwPhCss';
  css.textContent = '#rwPh{position:fixed;inset:0;z-index:9620;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,23,.6);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);color:#fff;animation:rwPhF .25s both}@keyframes rwPhF{from{opacity:0}}@media(min-width:768px){#rwPh{align-items:center}}'
    + '#rwPh.out{animation:rwPhO .2s both}@keyframes rwPhO{to{opacity:0}}#rwPh.out .sh{animation:rwPhD .2s both}@keyframes rwPhD{to{transform:translateY(30px);opacity:0}}'
    + '#rwPh .sh{position:relative;width:100%;max-width:460px;max-height:min(90dvh,760px);overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:14px 14px max(env(safe-area-inset-bottom),14px);border-radius:30px 30px 0 0;background:radial-gradient(420px 220px at 15% 0,rgba(236,72,153,.28),transparent 70%),radial-gradient(420px 260px at 100% 10%,rgba(99,102,241,.35),transparent 70%),#120f26;border:1px solid rgba(196,181,253,.35);box-shadow:0 -10px 40px rgba(0,0,0,.5);animation:rwPhU .38s cubic-bezier(.2,1.2,.4,1)}@media(min-width:768px){#rwPh .sh{border-radius:30px}}@keyframes rwPhU{from{transform:translateY(50px) scale(.96);opacity:0}}'
    + '#rwPh .x{position:absolute;right:12px;top:12px;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.1);font-size:15px;z-index:2}'
    + '#rwPh .hero{display:flex;gap:12px;align-items:center;padding-right:40px}#rwPh .pv{position:relative;flex:none;width:96px;height:100px;border-radius:26px;background:radial-gradient(circle at 50% 70%,rgba(167,139,250,.45),rgba(255,255,255,.04) 70%);overflow:visible;cursor:pointer}#rwPh .pv .mi{position:absolute;left:50%;top:50%;translate:-50% -52%;animation:rwPhFl 3.2s ease-in-out infinite}@keyframes rwPhFl{50%{transform:translateY(-5px)}}'
    + '#rwPh .nm{min-width:0;flex:1}#rwPh .nm b{display:block;font-size:19px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rwPh .chips{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}#rwPh .chip{padding:3px 9px;border-radius:99px;font-size:11px;font-weight:800;background:rgba(255,255,255,.1)}#rwPh .chip.mo{background:linear-gradient(135deg,rgba(244,114,182,.45),rgba(167,139,250,.35))}#rwPh .chip.rw{background:linear-gradient(135deg,#fde68a,#f59e0b);color:#1c1203}'
    + '#rwPh .bars{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}#rwPh .bar{padding:7px 9px;border-radius:16px;background:rgba(255,255,255,.06);font-size:11px;font-weight:800}#rwPh .bar u{display:block;height:6px;margin-top:5px;border-radius:9px;background:rgba(255,255,255,.12);overflow:hidden;text-decoration:none}#rwPh .bar u i{display:block;height:100%;border-radius:9px;transition:width .6s}'
    + '#rwPh .bond{margin-top:8px;font-size:11px;color:#c4b5fd;font-weight:700}#rwPh .bond u{display:block;height:5px;margin-top:4px;border-radius:9px;background:rgba(255,255,255,.1);overflow:hidden}#rwPh .bond u i{display:block;height:100%;background:linear-gradient(90deg,#a78bfa,#f472b6)}'
    + '#rwPh .qa{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}#rwPh .qa button{padding:10px 4px;border-radius:18px;font-size:12px;font-weight:900;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12)}#rwPh .qa button small{display:block;font-size:10px;font-weight:700;color:#fde68a}#rwPh .qa button[disabled]{opacity:.35}'
    + '#rwPh .per{margin-top:10px;padding:9px 11px;border-radius:18px;background:rgba(255,255,255,.05);border:1px solid rgba(196,181,253,.25)}#rwPh .per>button{width:100%;display:flex;justify-content:space-between;align-items:center;font-size:12.5px;font-weight:800}#rwPh .pg{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:6px;margin-top:8px}#rwPh .pg button{padding:8px 6px;border-radius:14px;font-size:12px;font-weight:800;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);animation:none}#rwPh .pg button.a{background:linear-gradient(135deg,#8b5cf6,#ec4899);border-color:#fff}'
    + '#rwPh .tl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-top:12px}@media(min-width:560px){#rwPh .tl{grid-template-columns:repeat(3,minmax(0,1fr))}}#rwPh .t{position:relative;display:flex;gap:9px;align-items:center;min-height:62px;padding:10px;border-radius:20px;text-align:left;background:linear-gradient(150deg,var(--c1),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.14);box-shadow:inset 0 1px 0 rgba(255,255,255,.12);animation:none}@keyframes rwPhP{from{transform:scale(.7) translateY(10px);opacity:0}}'
    + '#rwPh .t i{flex:none;width:38px;height:38px;border-radius:13px;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:21px;background:rgba(0,0,0,.22)}#rwPh .t span{min-width:0}#rwPh .t b{display:block;font-size:12.5px}#rwPh .t small{display:block;font-size:10.5px;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rwPh .t em{position:absolute;right:7px;top:6px;min-width:18px;height:18px;padding:0 5px;border-radius:99px;background:#ef4444;font-style:normal;font-size:10px;font-weight:900;display:flex;align-items:center;justify-content:center}'
    + 'body:has(#rwPh) #rwPsDisc,body:has(#rwPh) #rwPetBub{visibility:hidden}@media(prefers-reduced-motion:reduce){#rwPh,#rwPh *{animation:none!important}}html.rw-lite #rwPh *{animation:none!important}';
  document.head.appendChild(css);

  function bar(ic, t, v, c) { v = Math.round(v || 0); return '<div class="bar">' + ic + ' ' + t + ' ' + v + '%<u><i style="width:' + v + '%;background:' + c + '"></i></u></div>'; }
  function tiles() {
    window.rwOwnerNow = !!(window.YukoCloud && window.YukoCloud.myRole === 'owner');
    var c = C(), S = c.S(), P = (S.play && S.play.d === new Date().toDateString()) ? S.play : { done: {} }, care = ['pat', 'bath', 'ball', 'trick', 'nap'].filter(function (k) { return P.done && P.done[k]; }).length;
    var last = c.lastChat(), un = c.unread();
    var T = [
      ['chat', '💬', 'คุยกับ' + S.name, last ? last : 'เล่าเรื่องให้ฟังหน่อย', 'rgba(99,102,241,.5)'],
      ['play', '🎮', 'ลานเล่น', 'ดูแลวันนี้ ' + Math.min(care, 3) + '/3 • ออกสำรวจ', 'rgba(236,72,153,.5)'],
      ['bag', '🎒', 'กระเป๋า & ตีบวก', 'ชุด อาหาร ของเล่น ยา', 'rgba(52,211,153,.42)'],
      ['profile', '🐾', 'โปรไฟล์' + S.name, 'แต่งตัว ฉาก คอลเลกชัน', 'rgba(167,139,250,.5)'],
      ['market', '🛍️', 'ตลาด', 'มี RW ' + (S.coins || 0), 'rgba(251,191,36,.45)'],
      ['forge', '🔥', 'สร้างสัตว์เลี้ยง', 'เลือกสาย พลัง สกิล', 'rgba(225,29,116,.5)'],
      ['pmk', '🏪', 'ตลาดผู้เล่น', 'ซื้อขายกับคนอื่น', 'rgba(20,184,166,.45)'],
      ['quest', '📜', 'ภารกิจวันนี้', 'ทำแล้วได้ RW', 'rgba(56,189,248,.45)'],
      ['arena', '🥊', 'ฝึกซ้อม', 'ลองพลังน้อง', 'rgba(248,113,113,.45)'],
      ['guide', '📖', 'คู่มือเลี้ยง', 'วิธีดูแลให้น้องรัก', 'rgba(148,163,184,.4)'],
      ['inbox', '🔔', 'ข่าวจาก' + S.name, un ? 'มีเรื่องใหม่ ' + un + ' เรื่อง' : 'ยังไม่มีอะไรใหม่', 'rgba(244,114,182,.42)']
    ].concat(window.rwVoiceActor || window.rwMusicEditor || window.rwOwnerNow ? [['voice', '✨', 'สตูดิโอ RealWorld', 'เสียงพากย์และตัวละคร', 'rgba(251,113,133,.45)']] : []).concat([
    ]);
    return T.map(function (t, i) { return '<button type="button" class="t" data-h="' + t[0] + '" style="--c1:' + t[4] + ';animation-delay:' + (90 + i * 35) + 'ms"><i>' + t[1] + '</i><span><b>' + E(t[2]) + '</b><small>' + E(t[3]) + '</small></span>' + (t[0] === 'inbox' && un ? '<em>' + (un > 9 ? '9+' : un) + '</em>' : '') + '</button>'; }).join('');
  }
  /* v2.543 หน้าน้องตรงกับอารมณ์จริง • ถ้าสบายดี ใช้สีหน้าตามนิสัยที่เลือก */
  function face() { var tk = window.rwPetTalk && window.rwPetTalk.mood(); if (tk && C().label(tk)) return tk; var c = C(), m = c.mood(); return ['ok', 'happy', 'joy'].indexOf(m) >= 0 && c.S().persona ? EXP[c.S().persona] || m : m; }
  var pk = [];
  function live() { if (!el || !C() || !C().S()) return; var m = face(), v = el.querySelector('.pv .rwpv'), t = el.querySelector('.chip.mo'), l = C().label(m); if (v && v.getAttribute('data-m') !== m) v.setAttribute('data-m', m); if (t && t.textContent !== l) t.textContent = l; }
  setInterval(live, 500);
  function voice() { var S = C().S(); return !!(window.rwVoiceOf && window.rwVoiceOf(S.skin, C().persona()[0], face())); }
  function draw() {
    if (!el) return; var c = C(), S = c.S(); if (!S) return close(true);
    var sh = el.querySelector('.sh'), st = sh.scrollTop, per = c.persona();
    const oldMini=sh.querySelector('.hero .mi'), oldKey=oldMini && oldMini.getAttribute('data-pet-key');
    sh.innerHTML = '<button type="button" class="x" data-h="x" aria-label="ปิด">✕</button>'
      + '<div class="hero"><div class="pv" data-h="poke" title="แตะเพื่อทักทาย"><div class="mi">' + (window.rwPetMini ? window.rwPetMini({ skin: S.skin, eq: S.eq, mood: face() }) : '🐾') + '</div></div><div class="nm"><b>' + E(S.name) + '</b><div class="chips"><span class="chip mo">' + E(c.label(face())) + '</span><span class="chip">Lv.' + c.plv() + '</span><span class="chip rw">RW ' + (S.coins || 0) + '</span></div></div></div>'
      + '<div class="bars">' + bar('🍙', 'อิ่ม', S.food, '#fbbf24') + bar('💗', 'อารมณ์', S.mood, '#f472b6') + bar('💚', 'สุขภาพ', S.health, '#4ade80') + '</div>'
      + '<div class="bond">✨ ความสนิท: ' + E(c.bondName()) + '<u><i style="width:' + Math.round(c.bondPct()) + '%"></i></u></div>'
      + '<div class="qa"><button type="button" data-h="feed">🍙 ให้อาหาร<small>เหลือ ' + c.food() + '</small></button><button type="button" data-h="toy">🎾 เล่นด้วย<small>+อารมณ์</small></button><button type="button" data-h="med"' + (S.sick ? '' : ' disabled') + '>💊 ให้ยา<small>' + (S.sick ? 'น้องป่วย!' : 'แข็งแรงดี') + '</small></button></div>'
      + '<div class="per"><button type="button" data-h="per"><span>🎭 นิสัยตอนนี้: ' + E(per[1]) + '</span><span>' + (showPer ? '▴' : 'เปลี่ยน ▾') + '</span></button>' + (showPer ? '<div class="pg">' + c.personas().map(function (p, i) { return '<button type="button" data-h="setper" data-id="' + p[0] + '" class="' + (p[0] === per[0] ? 'a' : '') + '" style="animation-delay:' + i * 30 + 'ms">' + E(p[1]) + '</button>'; }).join('') + '</div>' : '') + '</div>'
      + '<div class="tl">' + tiles() + '</div>';
    const mini=sh.querySelector('.hero .mi'), key=String(S.skin)+'|'+JSON.stringify(S.eq||{}); if(mini){if(oldMini && oldKey===key){mini.replaceWith(oldMini);}else mini.setAttribute('data-pet-key',key);}
    sh.scrollTop = st;
  }
  function close(now) {
    if (!el) return; var m = el; el = null;
    if (now) { m.remove(); return; } m.classList.add('out'); setTimeout(function () { m.remove(); }, 200);
  }
  function go(fn) { ret = true; retAt = Date.now(); close(true); setTimeout(fn, 30); }
  function open() {
    var c = C(); if (!c || !c.S()) { try { showToast('ต้องเปิดน้องก่อนนะ (เมนู → เอฟเฟกต์ → สัตว์เลี้ยง)', 'warn'); } catch (e) {} return; }
    ret = false; c.closePanel(); if (el) el.remove(); showPer = false;
    el = document.createElement('div'); el.id = 'rwPh'; el.innerHTML = '<div class="sh"></div>'; document.body.appendChild(el); draw(); c.beep(520, 880);
    el.addEventListener('click', function (e) {
      if (e.target === el) return close();
      var b = e.target.closest('[data-h]'); if (!b) return; var k = b.dataset.h, S = c.S();
      if (k === 'x') close();
      else if (k === 'poke') { var nw = Date.now(); pk = pk.filter(function (t) { return nw - t < 2600; }); pk.push(nw); if (pk.length >= 4 && window.rwPetFrolic) { pk = []; c.pat(); window.rwPetFrolic(b.querySelector('.mi'), function () { return el && el.querySelector('.pv .mi'); }); return; } window.rwPetReact && window.rwPetReact(b.querySelector('.mi'), e.clientX, e.clientY); if (!voice()) c.beep(600 + Math.random() * 300, 1000); c.pat(); setTimeout(draw, 700); }
      else if (k === 'feed') { c.feed(); draw(); } else if (k === 'toy') { c.play(); window.rwPetReact && window.rwPetReact(el.querySelector('.pv .mi'), null, null, ['🎾', '✨']); draw(); } else if (k === 'med') { c.med(); draw(); }
      else if (k === 'per') { showPer = !showPer; draw(); }
      else if (k === 'setper') { c.setPersona(b.dataset.id); c.express(EXP[b.dataset.id] || 'happy', 3200); showPer = false; draw(); setTimeout(voice, 350); window.rwPetReact && window.rwPetReact(el.querySelector('.pv .mi'), null, null, ['🎭', '✨', '💫']); }
      else if (k === 'chat') go(function () { c.tab('chat'); }); else if (k === 'guide') go(function () { c.tab('guide'); }); else if (k === 'inbox') go(function () { c.tab('inbox'); });
      else if (k === 'play') go(function () { window.rwPetPlay && window.rwPetPlay(); }); else if (k === 'bag') go(function () { window.rwPetBag && window.rwPetBag(); });
      else if (k === 'profile') go(function () { c.profile(); }); else if (k === 'market') go(function () { c.market(); });
      else if (k === 'forge') go(function () { window.rwPmk.open('cards'); }); else if (k === 'pmk') go(function () { window.rwPmk.open(); });
      else if (k === 'voice') go(function () { window.rwStudio(); }); else if (k === 'quest') go(function () { window.rwQuest && window.rwQuest.open(); }); else if (k === 'arena') go(function () { window.rwArenaTrain && window.rwArenaTrain(); });
    });
  }
  /* ปิดหน้าต่างย่อยทั้งหมดแล้ว → กลับเมนูหลัก */
  var chk = 0;
  new MutationObserver(function () {
    if (!ret || el || chk) return;
    chk = setTimeout(function () {
      chk = 0;
      if (!ret || el || Date.now() - retAt < 400) return; if (Date.now() - retAt > 15 * 60000) { ret = false; return; }
      var any = SUB.some(function (id) { var n = $(id); return n && !n.classList.contains('cl'); }) || document.querySelector('#rwPetPnl:not(.cl)');
      if (!any) { ret = false; open(); }
    }, 320);
  }).observe(document.body, { childList: true });
  window.rwPetHub = open;
  window.rwPetHubCancel = function () { ret = false; };
})();
