/* v2.345 สนามฝึกซ้อม (บังคับเอง ไม่มีออโต้): เดิน/โจมตีคอมโบ/หลบ/สกิลใช้มานาตามที่มี/เกจบัฟ 3 ขั้น/ไอเท็ม 3 ครั้ง vs บอท */
(function () {
  let A = null;
  const esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  let ac = null;
  function snd(k) {
    try {
      if (window.__rwMute) return; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = ac || new AC(); if (ac.state === 'suspended') ac.resume(); const t = ac.currentTime;
      const P = { hit: [[220, 'square', 0, .08]], crit: [[180, 'square', 0, .1], [520, 'triangle', .05, .12]], hurt: [[120, 'sawtooth', 0, .15]], dodge: [[900, 'sine', 0, .06], [1400, 'sine', .04, .06]], perfect: [[1200, 'triangle', 0, .1], [1800, 'triangle', .08, .14]], skill: [[440, 'triangle', 0, .1], [660, 'triangle', .06, .1], [990, 'triangle', .12, .14]], heal: [[660, 'sine', 0, .14], [880, 'sine', .1, .16]], buff: [[330, 'sawtooth', 0, .1], [660, 'square', .08, .12], [1320, 'triangle', .16, .2]], win: [[523, 'triangle', 0, .15], [659, 'triangle', .12, .15], [784, 'triangle', .24, .15], [1047, 'triangle', .36, .3]], lose: [[392, 'sine', 0, .2], [330, 'sine', .18, .2], [262, 'sine', .36, .35]], go: [[880, 'square', 0, .12]], tick: [[600, 'sine', 0, .05]] }[k] || [];
      P.forEach(function (n) { const o = ac.createOscillator(), g = ac.createGain(); o.type = n[1]; o.frequency.value = n[0]; g.gain.setValueAtTime(0.0001, t + n[2]); g.gain.exponentialRampToValueAtTime(k === 'hit' || k === 'hurt' ? 0.05 : 0.07, t + n[2] + .01); g.gain.exponentialRampToValueAtTime(0.0001, t + n[2] + n[3]); o.connect(g); g.connect(ac.destination); o.start(t + n[2]); o.stop(t + n[2] + n[3] + .02); });
    } catch (e) {}
  }
  const SK = [{ k: 's1', ic: '🔥', n: 'ระเบิดพลัง', mp: 30, cd: 3, d: 'ระเบิดรอบตัว ดาเมจ ×2.4 ระยะกว้าง' }, { k: 's2', ic: '⚡', n: 'พุ่งชน', mp: 20, cd: 2, d: 'พุ่งไปข้างหน้า ชนศัตรู ดาเมจ ×1.8' }, { k: 's3', ic: '💚', n: 'ฟื้นพลัง', mp: 40, cd: 8, d: 'ฟื้น HP 18% ของหลอด' }];
  const LV = { easy: { n: 'ง่าย', hp: .8, dmg: .7, spd: .8, wind: .6 }, normal: { n: 'ปกติ', hp: 1.1, dmg: 1, spd: 1, wind: .45 }, hard: { n: 'ยาก', hp: 1.5, dmg: 1.35, spd: 1.2, wind: .34 } };
  function css() {
    if (document.getElementById('rwArCss')) return; const c = document.createElement('style'); c.id = 'rwArCss';
    c.textContent = '#rwAr{position:fixed;inset:0;z-index:9900;background:#0b1020;touch-action:none;user-select:none;-webkit-user-select:none;opacity:0;transition:opacity .35s;font-family:inherit;color:#fff}#rwAr.on{opacity:1}#rwAr canvas{position:absolute;inset:0;width:100%;height:100%}'
      + '#rwAr .hud{position:absolute;left:0;right:0;top:0;padding:calc(8px + env(safe-area-inset-top)) 10px 0;display:flex;gap:8px;align-items:flex-start;pointer-events:none}#rwAr .pb{flex:1;min-width:0}#rwAr .bar{position:relative;height:14px;border-radius:8px;background:rgba(255,255,255,.12);overflow:hidden;margin-top:4px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}#rwAr .bar i{position:absolute;left:0;top:0;bottom:0;border-radius:8px;transition:width .12s}#rwAr .bar b{position:absolute;inset:0;font-size:10px;line-height:14px;text-align:center;font-weight:800;text-shadow:0 1px 2px #000}'
      + '#rwAr .tm{min-width:58px;text-align:center;font-weight:900;font-size:20px;padding:4px 8px;border-radius:12px;background:rgba(0,0,0,.35)}#rwAr .nm{font-size:12px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
      + '#rwAr .x{position:absolute;left:10px;top:calc(108px + env(safe-area-inset-top));width:34px;height:34px;opacity:.7;border-radius:12px;background:rgba(255,255,255,.12);font-size:16px;pointer-events:auto}'
      + '#rwAr .ctl{position:absolute;right:calc(14px + env(safe-area-inset-right));bottom:calc(18px + env(safe-area-inset-bottom));width:230px;height:230px;pointer-events:none}#rwAr .ctl button{position:absolute;pointer-events:auto;border-radius:50%;color:#fff;font-weight:900;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.05;border:2px solid rgba(255,255,255,.35);box-shadow:0 6px 16px rgba(0,0,0,.45);touch-action:none;transition:transform .08s,filter .15s}#rwAr .ctl button:active,#rwAr .ctl button.dn{transform:scale(.9)}'
      + '#rwAr .ctl .atk{right:0;bottom:0;width:92px;height:92px;font-size:34px;background:radial-gradient(circle at 35% 30%,#fb7185,#be123c)}#rwAr .ctl .dg{right:104px;bottom:0;width:62px;height:62px;font-size:22px;background:radial-gradient(circle at 35% 30%,#4ade80,#15803d)}'
      + '#rwAr .ctl .sk{width:60px;height:60px;font-size:22px;background:radial-gradient(circle at 35% 30%,#818cf8,#4338ca)}#rwAr .ctl .sk small,#rwAr .ctl .dg small,#rwAr .ctl .bf small{font-size:9.5px;font-weight:800;margin-top:1px}#rwAr .ctl .sk.no{filter:grayscale(1) brightness(.6)}#rwAr .ctl .sk .cd{position:absolute;inset:0;border-radius:50%;background:conic-gradient(rgba(0,0,0,.6) var(--p,0%),transparent 0);pointer-events:none}'
      + '#rwAr .ctl .s1{right:6px;bottom:104px}#rwAr .ctl .s2{right:74px;bottom:92px}#rwAr .ctl .s3{right:112px;bottom:52px;display:none}#rwAr .ctl .s3{display:flex;right:166px;bottom:64px}#rwAr .ctl .huB{right:72px;bottom:172px;width:56px;height:56px;font-size:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#67e8f9,#0e7490);position:absolute;color:#fff;border:2px solid rgba(255,255,255,.4)}#rwAr .ctl .huB small{display:block;font-size:8px;font-weight:800}#rwAr .ctl .huB.no{filter:grayscale(1) brightness(.6)}#rwAr .ctl .bf{right:6px;bottom:172px;width:56px;height:56px;font-size:20px;background:radial-gradient(circle at 35% 30%,#fde047,#ca8a04)}#rwAr .ctl .bf.full{animation:rwArPulse .9s ease-in-out infinite}@keyframes rwArPulse{50%{box-shadow:0 0 0 6px rgba(250,204,21,.35),0 0 24px #facc15}}'
      + '#rwAr .its{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom));display:flex;gap:8px}#rwAr .its button{width:48px;height:48px;border-radius:14px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);font-size:22px;position:relative}#rwAr .its button small{position:absolute;right:2px;bottom:1px;font-size:9px;font-weight:800}#rwAr .its button:disabled{opacity:.35}'
      + '#rwAr .ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(2,6,23,.72);backdrop-filter:blur(4px)}#rwAr .card{width:min(360px,92vw);padding:18px;border-radius:24px;background:linear-gradient(170deg,#1e1b4b,#0f172a);border:1px solid rgba(165,180,252,.35);text-align:center;animation:rwArIn .4s cubic-bezier(.2,1.3,.3,1)}@keyframes rwArIn{from{transform:scale(.7);opacity:0}}#rwAr .card button.g{margin:6px 4px 0;padding:10px 16px;border-radius:14px;font-weight:800;background:linear-gradient(90deg,#6366f1,#ec4899)}#rwAr .card button.s{margin:6px 4px 0;padding:10px 16px;border-radius:14px;font-weight:700;background:rgba(255,255,255,.1)}'
      + '#rwAr .cnt{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:110px;font-weight:900;pointer-events:none;text-shadow:0 0 30px #a78bfa}#rwAr .tip{position:absolute;left:10px;bottom:calc(14px + env(safe-area-inset-bottom));font-size:10.5px;color:#94a3b8;max-width:46vw;pointer-events:none}'
      + '@media (min-width:768px) and (pointer:fine){#rwAr .ctl{opacity:.85}}';
    document.head.appendChild(c);
  }
  function pctBar(lbl, v, m, col) { return '<div class="bar"><i style="width:' + Math.max(0, Math.min(100, v / m * 100)) + '%;background:' + col + '"></i><b>' + lbl + ' ' + Math.max(0, Math.round(v)) + '/' + Math.round(m) + '</b></div>'; }
  function start(diff, opts) {
    const P0 = window.rwPetArena && window.rwPetArena.info(); if (!P0) { try { showToast('ต้องเปิดน้องก่อนนะ', 'info'); } catch (e) {} return; }
    if (P0.block) { try { showToast(P0.block, 'warn'); } catch (e) {} return; }
    const HU = P0.hu || null; const QP = opts && opts.qp ? opts : null; css(); close(true); const L0 = LV[diff] || LV.normal; const L = QP ? Object.assign({}, L0, { hp: L0.hp * (QP.hpS || 1), dmg: L0.dmg * (QP.bot.perk === 'chef' ? 1.12 : 1) }) : L0;
    const w = document.createElement('div'); w.id = 'rwAr';
    w.innerHTML = '<canvas></canvas><div class="hud"><div class="pb" id="arMe"></div><div class="tm" id="arTm">90</div><div class="pb" id="arOp"></div></div><button type="button" class="x" data-ar="x">✕</button>'
      + '<div class="ctl"><button type="button" class="bf" data-ar="bf">🌟<small>0/3</small></button><button type="button" class="huB" data-ar="hu">' + (HU ? HU.ic : '🧑') + '<small>ซัปพอร์ต</small></button>' + SK.map(function (s, i) { return '<button type="button" class="sk s' + (i + 1) + '" data-ar="' + s.k + '"><span class="cd"></span>' + s.ic + '<small>' + s.mp + ' MP</small></button>'; }).join('') + '<button type="button" class="dg" data-ar="dg">💨<small>25 ST</small></button><button type="button" class="atk" data-ar="atk">⚔️</button></div>'
      + '<div class="its"></div><div class="tip">ลากนิ้วด้านซ้ายเพื่อเดิน • คอม: WASD/ลูกศร เดิน, J ตี, Space หลบ, K L ; สกิล, U บัฟ, 1-3 ไอเท็ม</div>';
    document.body.appendChild(w); requestAnimationFrame(function () { w.classList.add('on'); });
    const cv = w.querySelector('canvas'), ctx = cv.getContext('2d'); const low = document.documentElement.classList.contains('yuko-low-spec') || document.documentElement.classList.contains('rw-lite');
    const dpr = Math.min(low ? 1 : 2, window.devicePixelRatio || 1); let W = 0, H = 0;
    const fit = function () { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }; fit(); window.addEventListener('resize', fit);
    const st = P0.st; const supM = 1 + (HU ? HU.sup / 100 : 0); const hpM = Math.round((320 + P0.plv * 6 + st.def * 24) * (1 + (HU ? HU.sup / 200 : 0))), mpM = Math.round(100 + st.cha * 6), stM = 100, atkB = (12 + st.atk * 2.4 + P0.plv * .4) * supM, defF = Math.max(.55, 1 - st.def * .03);
    const me = { x: W * .3, y: H * .55, r: 30, hp: hpM, hpM: hpM, mp: mpM * .5, mpM: mpM, st: stM, stM: stM, fx: 1, fy: 0, cd: 0, combo: 0, comboT: 0, inv: 0, dash: 0, dvx: 0, dvy: 0, flash: 0, buffT: 0, buffM: 1, crit: 0, ic: P0.icon, nm: P0.name };
    const bt = { x: W * .7, y: H * .55, r: 32, hp: Math.round(hpM * L.hp), hpM: Math.round(hpM * L.hp), fx: -1, fy: 0, wind: 0, windK: '', cd: 1.2, chT: 4, dash: 0, dvx: 0, dvy: 0, flash: 0, stun: 0, ic: QP ? QP.bot.ic : '🤖', nm: QP ? '🤖 บอท ' + QP.bot.nm + ' ' + QP.bot.tag + ' (' + L.n + ')' : 'บอทฝึกซ้อม (' + L.n + ')' };
    const S0 = { hits: 0, dmg: 0, taken: 0, dodges: 0, perfect: 0, skills: 0, items: 0, maxCombo: 0 };
    const cds = { s1: 0, s2: 0, s3: 0, hu: 0 }; let buff = 0, itemsLeft = 3, time = 90, slow = 0, shake = 0, over = false, startT = 3.2, last = performance.now(), raf = 0;
    const parts = [], texts = []; const keys = {}; const joy = { id: null, ox: 0, oy: 0, x: 0, y: 0 };
    const items = (P0.items || []).slice(0, 3);
    const itsEl = w.querySelector('.its');
    const drawItems = function () { itsEl.innerHTML = items.map(function (it, i) { return '<button type="button" data-ar="it" data-i="' + i + '" ' + (itemsLeft <= 0 || it.n <= 0 ? 'disabled' : '') + ' title="' + esc(it.name) + '">' + it.ic + '<small>x' + it.n + '</small></button>'; }).join('') + (items.length ? '' : '<span style="font-size:10.5px;color:#94a3b8;align-self:center">ไม่มียา/โพชั่นในกระเป๋า</span>'); };
    drawItems();
    const pop = function (x, y, t, col, big) { texts.push({ x: x, y: y, t: t, col: col, a: 1, vy: -60, s: big ? 26 : 18 }); };
    const burst = function (x, y, col, n) { const m = low ? Math.ceil(n / 3) : n; for (let i = 0; i < m; i++) { const a = Math.random() * 6.28, v = 80 + Math.random() * 220; parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: .5 + Math.random() * .4, col: col, r: 2 + Math.random() * 3 }); } };
    const dist = function (a, b) { return Math.hypot(a.x - b.x, a.y - b.y); };
    const hurtBot = function (mult, kb, label) {
      if (over || bt.hp <= 0) return; const cr = Math.random() < .08 + (st.luk || 0) * .012 || me.crit > 0 || (me.luckT > 0 && Math.random() < .4); const dm = Math.round(atkB * mult * me.buffM * (QP && QP.bot.perk === 'guard' ? .85 : 1) * (cr ? 1.7 : 1) * (.9 + Math.random() * .2)); me.crit = 0;
      bt.hp = Math.max(0, bt.hp - dm); bt.flash = .15; S0.hits++; S0.dmg += dm; me.mp = Math.min(me.mpM, me.mp + 4); buff = Math.min(300, buff + (cr ? 12 : 7));
      const dx = bt.x - me.x, dy = bt.y - me.y, d = Math.hypot(dx, dy) || 1; bt.x += dx / d * (kb || 12); bt.y += dy / d * (kb || 12); if (kb > 30) bt.stun = .35;
      pop(bt.x, bt.y - 40, (cr ? '💥 ' : '') + dm + (label ? ' ' + label : ''), cr ? '#fde047' : '#fff', cr); burst(bt.x, bt.y, cr ? '#fde047' : '#f472b6', cr ? 18 : 9); shake = Math.max(shake, cr ? 8 : 4); snd(cr ? 'crit' : 'hit');
    };
    const hurtMe = function (base) {
      if (over || me.inv > 0) return false; const dm = Math.round(base * L.dmg * defF * (QP && QP.bot.perk === 'gamb' && Math.random() < .15 ? 1.6 : 1) * (me.shT > 0 ? .4 : 1) * (.9 + Math.random() * .2)); me.hp = Math.max(0, me.hp - dm); me.flash = .2; S0.taken += dm; buff = Math.min(300, buff + 5); pop(me.x, me.y - 40, '-' + dm, '#f87171'); burst(me.x, me.y, '#ef4444', 8); shake = Math.max(shake, 6); snd('hurt'); me.combo = 0; try { navigator.vibrate && navigator.vibrate(30); } catch (e) {} return true;
    };
    const act = {
      atk: function () { if (over || startT > 0 || me.cd > 0) return; me.combo = me.comboT > 0 ? (me.combo % 3) + 1 : 1; me.comboT = .7; me.cd = me.combo === 3 ? .45 : .26; S0.maxCombo = Math.max(S0.maxCombo, me.combo);
        const dx = bt.x - me.x, dy = bt.y - me.y, d = Math.hypot(dx, dy); const front = (dx * me.fx + dy * me.fy) / (d || 1); burst(me.x + me.fx * 40, me.y + me.fy * 40, '#fbcfe8', 5);
        if (d < 86 && (front > .2 || d < 44)) hurtBot(me.combo === 3 ? 1.6 : 1, me.combo === 3 ? 40 : 12, me.combo === 3 ? 'คอมโบ!' : ''); },
      dg: function () { if (over || startT > 0 || me.dash > 0) return; if (me.st < 25) { pop(me.x, me.y - 46, 'สเตมิน่าไม่พอ', '#86efac'); return; } me.st -= 25; let vx = joy.id != null ? joy.x : (keys.r ? 1 : 0) - (keys.l ? 1 : 0), vy = joy.id != null ? joy.y : (keys.d ? 1 : 0) - (keys.u ? 1 : 0); const m = Math.hypot(vx, vy); if (m < .2) { vx = -me.fx; vy = -me.fy; } else { vx /= m; vy /= m; }
        me.dash = .22; me.dvx = vx * 620; me.dvy = vy * 620; me.inv = .32; S0.dodges++;
        if (bt.wind > 0 && bt.wind < .2 && dist(me, bt) < 110) { S0.perfect++; slow = .7; me.crit = 1; buff = Math.min(300, buff + 30); pop(me.x, me.y - 50, '✨ หลบสมบูรณ์แบบ!', '#a5f3fc', true); snd('perfect'); } else snd('dodge'); },
      hu: function () { if (over || startT > 0) return; if (!HU) { pop(me.x, me.y - 46, 'เลือกอาชีพตัวละครคนในตลาดก่อน', '#fca5a5'); return; } if (cds.hu > 0) { pop(me.x, me.y - 46, 'รออีก ' + Math.ceil(cds.hu) + ' วิ', '#93c5fd'); return; }
        cds.hu = 20; S0.skills++; snd('heal'); const pw = HU.pw;
        if (HU.cls === 'med') { const h = Math.round(me.hpM * .28 * pw); me.hp = Math.min(me.hpM, me.hp + h); pop(me.x, me.y - 46, '🧑‍⚕️ +' + h, '#4ade80', true); burst(me.x, me.y, '#4ade80', 24); }
        else if (HU.cls === 'chef') { me.buffM = Math.max(me.buffM, 1 + .35 * pw); me.buffT = 8; pop(me.x, me.y - 46, '🧑‍🍳 บัฟโจมตี!', '#fdba74', true); burst(me.x, me.y, '#fb923c', 24); }
        else if (HU.cls === 'guard') { me.shT = 6; pop(me.x, me.y - 46, '🛡️ โล่ป้องกัน!', '#93c5fd', true); burst(me.x, me.y, '#60a5fa', 24); }
        else { me.luckT = 8; me.crit = 1; pop(me.x, me.y - 46, '🎲 โชคมาแล้ว!', '#d8b4fe', true); burst(me.x, me.y, '#c084fc', 24); } },
      sk: function (k) { if (over || startT > 0) return; const s = SK.filter(function (x) { return x.k === k; })[0]; if (!s) return; if (cds[k] > 0) return; if (me.mp < s.mp) { pop(me.x, me.y - 46, 'มานาขาดอีก ' + Math.ceil(s.mp - me.mp), '#93c5fd'); return; }
        me.mp -= s.mp; cds[k] = s.cd; S0.skills++; snd(k === 's3' ? 'heal' : 'skill');
        if (k === 's1') { burst(me.x, me.y, '#fb923c', 34); shake = 10; if (dist(me, bt) < 140) hurtBot(2.4, 60, '🔥'); }
        else if (k === 's2') { me.dash = .2; me.dvx = me.fx * 760; me.dvy = me.fy * 760; me.inv = .2; me.sk2 = 1; }
        else if (k === 's3') { const h = Math.round(me.hpM * .18); me.hp = Math.min(me.hpM, me.hp + h); pop(me.x, me.y - 46, '+' + h, '#4ade80', true); burst(me.x, me.y, '#4ade80', 20); } },
      bf: function () { if (over || startT > 0) return; const lv = Math.floor(buff / 100); if (lv < 1) { pop(me.x, me.y - 46, 'เกจบัฟยังไม่ถึงขั้น 1', '#fde68a'); return; } buff -= lv * 100; snd('buff'); S0.skills++;
        if (lv === 1) { me.buffM = 1.2; me.buffT = 5; pop(me.x, me.y - 50, '🌟 บัฟพลัง +20%', '#fde047', true); }
        else if (lv === 2) { me.buffM = 1.4; me.buffT = 8; me.spdB = 8; pop(me.x, me.y - 50, '🌟🌟 พลัง +40% เร็วขึ้น!', '#fde047', true); }
        else { pop(me.x, me.y - 60, '🌟🌟🌟 ไม้ตาย!', '#fde047', true); burst(me.x, me.y, '#fde047', 50); shake = 16; slow = .5; hurtBot(4.2, 90, 'ไม้ตาย'); }
        burst(me.x, me.y, '#facc15', 26); },
      it: function (i) { if (over || startT > 0 || itemsLeft <= 0) return; const it = items[i]; if (!it || it.n <= 0) return; if (!window.rwPetArena.useItem(it.id)) return; it.n--; itemsLeft--; S0.items++; const h = Math.round(me.hpM * Math.min(.45, (it.h || 20) / 180)); me.hp = Math.min(me.hpM, me.hp + h); me.mp = Math.min(me.mpM, me.mp + (it.m || 0) * 3); pop(me.x, me.y - 50, it.ic + ' +' + h + ' HP', '#4ade80', true); burst(me.x, me.y, '#4ade80', 16); snd('heal'); drawItems(); }
    };
    function botAI(dt) {
      if (bt.stun > 0) { bt.stun -= dt; return; } const d = dist(me, bt), dx = me.x - bt.x, dy = me.y - bt.y, n = d || 1; bt.fx = dx / n; bt.fy = dy / n; bt.chT -= dt;
      if (bt.dash > 0) { bt.dash -= dt; bt.x += bt.dvx * dt; bt.y += bt.dvy * dt; if (dist(me, bt) < 52 && !bt.hitDone) { bt.hitDone = 1; hurtMe(26); } return; }
      if (QP && QP.bot.perk === 'med' && !bt.healed && bt.hp > 0 && bt.hp < bt.hpM * .35) { bt.healed = 1; const hh = Math.round(bt.hpM * .25); bt.hp = Math.min(bt.hpM, bt.hp + hh); pop(bt.x, bt.y - 50, '🧑‍⚕️ +' + hh, '#4ade80', true); burst(bt.x, bt.y, '#4ade80', 18); }
      if (bt.wind > 0) { bt.wind -= dt; if (bt.wind <= 0) { if (bt.windK === 'ch') { bt.dash = .35; bt.dvx = bt.fx * 640 * L.spd; bt.dvy = bt.fy * 640 * L.spd; bt.hitDone = 0; } else if (dist(me, bt) < 92) hurtMe(16); bt.cd = 1.0 / L.spd; } return; }
      bt.cd -= dt;
      if (bt.chT <= 0 && d > 140) { bt.wind = L.wind + .25; bt.windK = 'ch'; bt.chT = 4 + Math.random() * 3; return; }
      if (d < 80 && bt.cd <= 0) { bt.wind = L.wind; bt.windK = 'at'; return; }
      const sp = 140 * L.spd; if (d > 70) { bt.x += bt.fx * sp * dt; bt.y += bt.fy * sp * dt; } else { bt.x -= bt.fy * sp * .5 * dt; bt.y += bt.fx * sp * .5 * dt; }
    }
    function clamp(e) { const mx = 40, my = 90; e.x = Math.max(mx, Math.min(W - mx, e.x)); e.y = Math.max(my + 30, Math.min(H - 60, e.y)); }
    function step(dt) {
      if (startT > 0) { const p = Math.ceil(startT); startT -= dt; const q = Math.ceil(startT); const cn = w.querySelector('.cnt'); if (cn) cn.textContent = startT > 0 ? q : 'สู้!'; if (q !== p && startT > 0) snd('tick'); if (startT <= 0) { snd('go'); setTimeout(function () { const c2 = w.querySelector('.cnt'); if (c2) c2.remove(); }, 500); } return; }
      if (over) return; time -= dt; if (time <= 0) { time = 0; end(me.hp / me.hpM >= bt.hp / bt.hpM, 'หมดเวลา'); return; }
      let vx = joy.id != null ? joy.x : (keys.r ? 1 : 0) - (keys.l ? 1 : 0), vy = joy.id != null ? joy.y : (keys.d ? 1 : 0) - (keys.u ? 1 : 0); const m = Math.hypot(vx, vy); if (m > 1) { vx /= m; vy /= m; }
      if (me.dash > 0) { me.dash -= dt; me.x += me.dvx * dt; me.y += me.dvy * dt; if (me.sk2 && dist(me, bt) < 60) { me.sk2 = 0; hurtBot(1.8, 50, '⚡'); } if (me.dash <= 0) me.sk2 = 0; }
      else { const sp = 230 * (me.spdB > 0 ? 1.3 : 1); me.x += vx * sp * dt; me.y += vy * sp * dt; if (m > .15) { me.fx = vx / Math.max(m, 1e-3) * Math.min(1, m) / Math.min(1, m); me.fy = vy / Math.max(m, 1e-3); const mm = Math.hypot(me.fx, me.fy) || 1; me.fx /= mm; me.fy /= mm; } else { const dx = bt.x - me.x, dy = bt.y - me.y, d = Math.hypot(dx, dy) || 1; me.fx = dx / d; me.fy = dy / d; } }
      me.cd = Math.max(0, me.cd - dt); me.comboT = Math.max(0, me.comboT - dt); me.inv = Math.max(0, me.inv - dt); me.flash = Math.max(0, me.flash - dt); bt.flash = Math.max(0, bt.flash - dt);
      if (me.buffT > 0) { me.buffT -= dt; if (me.buffT <= 0) me.buffM = 1; } if (me.spdB > 0) me.spdB -= dt; if (me.shT > 0) me.shT -= dt; if (me.luckT > 0) me.luckT -= dt; if (cds.hu > 0) cds.hu = Math.max(0, cds.hu - dt);
      me.mp = Math.min(me.mpM, me.mp + 3.5 * dt); if (me.dash <= 0) me.st = Math.min(me.stM, me.st + 24 * dt);
      Object.keys(cds).forEach(function (k) { cds[k] = Math.max(0, cds[k] - dt); });
      if (keys.atk) act.atk();
      botAI(dt); clamp(me); clamp(bt);
      const dd = dist(me, bt); if (dd < 56 && dd > 0) { const px = (me.x - bt.x) / dd * (56 - dd) / 2, py = (me.y - bt.y) / dd * (56 - dd) / 2; me.x += px; me.y += py; bt.x -= px; bt.y -= py; }
      if (bt.hp <= 0) end(true, 'บอทหมดแรง'); else if (me.hp <= 0) end(false, 'น้องหมดแรง');
    }
    function drawEnt(e, isMe) {
      ctx.save(); ctx.translate(e.x, e.y);
      const g = ctx.createRadialGradient(0, 0, 4, 0, 0, e.r * 2); g.addColorStop(0, isMe ? 'rgba(167,139,250,.55)' : 'rgba(248,113,113,.45)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, e.r * 2, 0, 6.28); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(0, e.r * .9, e.r * .9, e.r * .3, 0, 0, 6.28); ctx.fill();
      if (isMe && me.buffT > 0) { ctx.strokeStyle = 'rgba(250,204,21,.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, e.r + 8 + Math.sin(performance.now() / 120) * 3, 0, 6.28); ctx.stroke(); }
      if (!isMe && bt.wind > 0) { ctx.strokeStyle = bt.windK === 'ch' ? 'rgba(251,146,60,.9)' : 'rgba(239,68,68,.9)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, e.r + 14, -1.57, -1.57 + 6.28 * (1 - bt.wind / (L.wind + (bt.windK === 'ch' ? .25 : 0)))); ctx.stroke(); if (bt.windK === 'ch') { ctx.strokeStyle = 'rgba(251,146,60,.35)'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(bt.fx * 260, bt.fy * 260); ctx.stroke(); } }
      ctx.globalAlpha = isMe && me.inv > 0 ? .55 : 1; ctx.font = (e.r * 1.7) + 'px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; if (e.fx < 0 && isMe) ctx.scale(-1, 1); ctx.fillText(e.ic, 0, Math.sin(performance.now() / 260) * 3);
      if (e.flash > 0) { ctx.globalAlpha = Math.min(1, e.flash * 5); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, e.r, 0, 6.28); ctx.fill(); }
      ctx.restore();
      if (isMe) { ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(e.x + e.fx * 38, e.y + e.fy * 38); ctx.lineTo(e.x + e.fx * 52, e.y + e.fy * 52); ctx.stroke(); }
    }
    function draw(dt) {
      ctx.save(); if (shake > 0) { ctx.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake); shake = Math.max(0, shake - dt * 40); }
      const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#1e1b4b'); bg.addColorStop(.5, '#312e81'); bg.addColorStop(1, '#0f172a'); ctx.fillStyle = bg; ctx.fillRect(-20, -20, W + 40, H + 40);
      ctx.strokeStyle = 'rgba(165,180,252,.18)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(W / 2, H * .58, W * .46, H * .3, 0, 0, 6.28); ctx.stroke(); ctx.strokeStyle = 'rgba(165,180,252,.08)'; ctx.beginPath(); ctx.ellipse(W / 2, H * .58, W * .25, H * .16, 0, 0, 6.28); ctx.stroke();
      if (slow > 0) { ctx.fillStyle = 'rgba(165,243,252,' + (slow * .15) + ')'; ctx.fillRect(0, 0, W, H); }
      const ents = [[me, true], [bt, false]].sort(function (a, b) { return a[0].y - b[0].y; }); ents.forEach(function (p) { drawEnt(p[0], p[1]); });
      for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.l -= dt; if (p.l <= 0) { parts.splice(i, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .92; p.vy *= .92; ctx.globalAlpha = Math.min(1, p.l * 2); ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill(); }
      for (let i = texts.length - 1; i >= 0; i--) { const t = texts[i]; t.a -= dt * 1.1; if (t.a <= 0) { texts.splice(i, 1); continue; } t.y += t.vy * dt; ctx.globalAlpha = Math.min(1, t.a * 1.5); ctx.font = '900 ' + t.s + 'px system-ui,sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.strokeText(t.t, t.x, t.y); ctx.fillStyle = t.col; ctx.fillText(t.t, t.x, t.y); }
      ctx.globalAlpha = 1;
      if (joy.id != null) { ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(joy.ox, joy.oy, 56, 0, 6.28); ctx.fill(); ctx.stroke(); ctx.fillStyle = 'rgba(167,139,250,.75)'; ctx.beginPath(); ctx.arc(joy.ox + joy.x * 48, joy.oy + joy.y * 48, 24, 0, 6.28); ctx.fill(); }
      ctx.restore();
    }
    const $me = w.querySelector('#arMe'), $op = w.querySelector('#arOp'), $tm = w.querySelector('#arTm'), $bf = w.querySelector('[data-ar=bf]'); let hudT = 0;
    function hud() {
      $me.innerHTML = '<div class="nm">' + esc(me.ic + ' ' + me.nm) + '</div>' + pctBar('❤️', me.hp, me.hpM, 'linear-gradient(90deg,#ef4444,#f472b6)') + pctBar('🔷', me.mp, me.mpM, 'linear-gradient(90deg,#3b82f6,#818cf8)') + pctBar('🟢', me.st, me.stM, 'linear-gradient(90deg,#22c55e,#86efac)') + '<div class="bar" style="height:8px"><i style="width:' + (buff / 3) + '%;background:linear-gradient(90deg,#ca8a04,#fde047)"></i></div>';
      $op.innerHTML = '<div class="nm" style="text-align:right">' + esc(bt.nm + ' ' + bt.ic) + '</div>' + pctBar('❤️', bt.hp, bt.hpM, 'linear-gradient(90deg,#f97316,#ef4444)');
      $tm.textContent = Math.ceil(time); $tm.style.color = time < 15 ? '#fca5a5' : '#fff';
      const lv = Math.floor(buff / 100); $bf.querySelector('small').textContent = lv + '/3'; $bf.classList.toggle('full', lv >= 1);
      SK.forEach(function (s) { const b = w.querySelector('[data-ar=' + s.k + ']'); if (!b) return; const no = me.mp < s.mp; b.classList.toggle('no', no); b.querySelector('small').textContent = no ? 'ขาด ' + Math.ceil(s.mp - me.mp) : s.mp + ' MP'; b.querySelector('.cd').style.setProperty('--p', (cds[s.k] / s.cd * 100) + '%'); });
      const hb = w.querySelector('[data-ar=hu]'); if (hb) { hb.classList.toggle('no', !HU || cds.hu > 0); hb.querySelector('small').textContent = !HU ? 'ไม่มีอาชีพ' : cds.hu > 0 ? Math.ceil(cds.hu) + ' วิ' : 'ซัปพอร์ต'; }
      const dg = w.querySelector('[data-ar=dg]'); dg.style.filter = me.st < 25 ? 'grayscale(1) brightness(.6)' : '';
    }
    function loop(t) {
      if (!document.getElementById('rwAr')) return; let dt = Math.min(.05, (t - last) / 1000); last = t; if (slow > 0) { slow -= dt; dt *= .35; }
      step(dt); draw(dt); hudT -= dt; if (hudT <= 0) { hudT = .08; hud(); } raf = requestAnimationFrame(loop);
    }
    function end(win, why) {
      if (over) return; over = true; snd(win ? 'win' : 'lose'); const r = window.rwPetArena.finish({ win: win, hits: S0.hits, dmg: S0.dmg, qp: !!QP }) || {};
      const R = function (a, b) { return '<div style="display:flex;justify-content:space-between;font-size:12.5px;padding:4px 2px;border-bottom:1px solid rgba(255,255,255,.07)"><span style="color:#94a3b8">' + a + '</span><b>' + b + '</b></div>'; };
      const ov = document.createElement('div'); ov.className = 'ov';
      ov.innerHTML = '<div class="card"><div style="font-size:54px">' + (win ? '🏆' : '😵') + '</div><div style="font-size:20px;font-weight:900">' + (QP ? (win ? 'ชนะ Quick Play!' : 'แพ้บอท… ลองใหม่นะ') : (win ? 'ชนะการฝึกซ้อม!' : 'แพ้… ลองใหม่นะ')) + '</div><div style="font-size:12px;color:#a5b4fc;margin:2px 0 10px">' + esc(why) + ' • ระดับ ' + L.n + '</div>' + R('⚔️ ตีโดน', S0.hits + ' ครั้ง (คอมโบสูงสุด ' + S0.maxCombo + ')') + R('💥 ดาเมจที่ทำ', S0.dmg) + R('🩸 ดาเมจที่โดน', S0.taken) + (r.qrw ? R('🪙 รางวัล Quick Play', '+' + r.qrw + ' RW') : (QP ? R('🪙 รางวัล', 'ครบโควตา 5 รอบวันนี้แล้ว') : '')) + (r.hux ? R('🧑 EXP ตัวละครคน', '+' + r.hux + ' (Lv ' + r.hulv + ')') : '') + R('💨 หลบ', S0.dodges + ' ครั้ง (สมบูรณ์แบบ ' + S0.perfect + ')') + R('🔥 สกิล/บัฟที่ใช้', S0.skills) + R('🧪 ไอเท็มที่ใช้', S0.items) + R('⏱ เวลา', Math.round(90 - time) + ' วินาที') + R('✨ EXP นักสู้', (r.exp ? '+' + r.exp : '0 (ครบโควตาวันนี้)') + (r.lv ? ' • Lv.' + r.lv : '')) + (r.up ? '<div style="margin-top:8px;color:#fde047;font-weight:800">🎉 เลเวลนักสู้ขึ้นเป็น Lv.' + r.lv + '!</div>' : '') + '<div style="margin-top:12px"><button type="button" class="s" data-ar="x">ออก</button><button type="button" class="g" data-ar="again">🔁 สู้อีกครั้ง</button></div></div>';
      w.appendChild(ov);
    }
    /* อินพุต */
    const press = function (k, i) { if (k === 'atk') act.atk(); else if (k === 'dg') act.dg(); else if (k === 'bf') act.bf(); else if (k === 'it') act.it(i); else if (k === 'hu') act.hu(); else if (k === 's1' || k === 's2' || k === 's3') act.sk(k); };
    w.addEventListener('pointerdown', function (e) {
      const b = e.target.closest('[data-ar]');
      if (b) { e.preventDefault(); const k = b.getAttribute('data-ar'); if (k === 'x') { if (over || window.confirm('ออกจากสนามฝึกซ้อม?')) close(); return; } if (k === 'again') { start(diff, opts); return; } b.classList.add('dn'); setTimeout(function () { b.classList.remove('dn'); }, 120); if (k === 'atk') { keys.atk = 1; act.atk(); } else press(k, +b.getAttribute('data-i')); return; }
      if (e.target === cv && e.clientX < W * .55 && joy.id == null) { joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; joy.x = 0; joy.y = 0; try { cv.setPointerCapture(e.pointerId); } catch (x) {} }
    });
    w.addEventListener('pointermove', function (e) { if (e.pointerId !== joy.id) return; let dx = (e.clientX - joy.ox) / 48, dy = (e.clientY - joy.oy) / 48; const m = Math.hypot(dx, dy); if (m > 1) { dx /= m; dy /= m; } joy.x = dx; joy.y = dy; });
    const up = function (e) { if (e.pointerId === joy.id) { joy.id = null; joy.x = joy.y = 0; } keys.atk = 0; }; w.addEventListener('pointerup', up); w.addEventListener('pointercancel', up);
    /* v2.394 ใช้ e.code (ตำแหน่งปุ่ม) แทน e.key → WASD/Space ทำงานแม้เปิดคีย์บอร์ดภาษาไทย/ตัวใหญ่ */
    const KM = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd' };
    const kd = function (e) { if (!document.getElementById('rwAr')) return; if (e.ctrlKey || e.metaKey || e.altKey) return; const k = KM[e.code]; if (k) { keys[k] = 1; e.preventDefault(); return; } const c = e.code; if (c === 'KeyJ' || c === 'Enter') { e.preventDefault(); keys.atk = 1; act.atk(); } else if (c === 'Space' || c === 'ShiftLeft' || c === 'ShiftRight') { e.preventDefault(); act.dg(); } else if (c === 'KeyK') act.sk('s1'); else if (c === 'KeyL') act.sk('s2'); else if (c === 'Semicolon') act.sk('s3'); else if (c === 'KeyU') act.bf(); else if (c === 'KeyH') act.hu(); else if (c === 'Digit1' || c === 'Digit2' || c === 'Digit3') act.it(+c.slice(5) - 1); else if (c === 'Escape') { if (over || window.confirm('ออกจากสนามฝึกซ้อม?')) close(); } };
    const ku = function (e) { const k = KM[e.code]; if (k) keys[k] = 0; if (e.code === 'KeyJ' || e.code === 'Enter') keys.atk = 0; };
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    const cnt = document.createElement('div'); cnt.className = 'cnt'; cnt.textContent = '3'; w.appendChild(cnt); snd('tick');
    A = { w: w, stop: function () { cancelAnimationFrame(raf); window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); window.removeEventListener('resize', fit); } };
    hud(); raf = requestAnimationFrame(function (t) { last = t; loop(t); });
  }
  function close(now) { if (!A) return; const a = A; A = null; a.stop(); if (now) { a.w.remove(); return; } a.w.classList.remove('on'); setTimeout(function () { a.w.remove(); }, 360); }
  function menu() {
    const P0 = window.rwPetArena && window.rwPetArena.info(); if (!P0) { try { showToast('ต้องเปิดน้องก่อนนะ', 'info'); } catch (e) {} return; }
    const h = '<div style="text-align:center"><div style="font-size:46px">' + esc(P0.icon) + '</div><div style="font-weight:800">' + esc(P0.name) + ' • นักสู้ Lv.' + P0.blv + '</div><div style="font-size:11.5px;color:#a5b4fc;margin-top:2px">EXP ' + P0.bexp + ' / ' + P0.bnext + ' • วันนี้ได้ EXP แล้ว ' + P0.today + '/5 รอบ</div>' + (P0.block ? '<div style="margin-top:8px;color:#fda4af;font-size:12px">' + esc(P0.block) + '</div>' : '') + '<div style="font-size:12px;color:#cbd5e1;margin:10px 0 6px;line-height:1.6;text-align:left">บังคับน้องเอง ไม่มีออโต้: เดิน • ⚔️ ตี (กดรัว = คอมโบ 3 จังหวะ) • 💨 หลบ (ใช้สเตมิน่า หลบตอนบอทกำลังจะตี = หลบสมบูรณ์แบบ ตีสวนแรงขึ้น) • 🔥⚡💚 สกิลใช้มานาตามที่มี ไม่ต้องเต็มหลอด • 🌟 เกจบัฟใช้ได้ตามขั้นที่สะสม (1–3) • ยาในกระเป๋าใช้ได้ 3 ครั้ง/รอบ</div><button type="button" class="rw-slime" data-qp="1" style="width:100%;padding:11px;border-radius:14px;font-weight:800;background:linear-gradient(90deg,#f59e0b,#ec4899);margin-top:4px">⚡ Quick Play — ค้นหาคู่ต่อสู้ (ไม่พบ = บอท)</button><div style="display:flex;gap:6px;justify-content:center;margin-top:8px">' + Object.keys(LV).map(function (k) { return '<button type="button" class="rw-slime" data-tr="' + k + '" style="flex:1;padding:10px 4px;border-radius:14px;font-weight:800;background:' + (k === 'easy' ? 'rgba(34,197,94,.3)' : k === 'normal' ? 'rgba(99,102,241,.35)' : 'rgba(239,68,68,.35)') + '">' + LV[k].n + '</button>'; }).join('') + '</div></div>';
    window.rwMagic.open({ title: '🥊 สนามฝึกซ้อม', color: '#f472b6', html: h, onClick: function (ev, c) { const q = ev.target.closest && ev.target.closest('[data-qp]'); if (q) { c && c(); setTimeout(quick, 350); return; } const b = ev.target.closest && ev.target.closest('[data-tr]'); if (!b) return; c && c(); setTimeout(function () { start(b.getAttribute('data-tr')); }, 350); } });
  }
  /* v2.357 Quick Play: ค้นหาคู่ → ไม่พบ = บอท */
  const BN = ['สายฟ้า', 'เงาจันทร์', 'ไฟป่า', 'พายุทราย', 'ดาวตก', 'หมอกควัน', 'มังกรน้อย', 'ซามูไร', 'เสือโคร่ง', 'อินทรีเหล็ก'], BI = ['🐺', '🦊', '🐯', '🐲', '🦅', '🐻', '🦁', '🐙', '🦈', '🦉'], BP = [['med', '🧑‍⚕️หมอ'], ['chef', '🧑‍🍳เชฟ'], ['guard', '🛡️ผู้พิทักษ์'], ['gamb', '🎲นักพนัน']];
  function quick() {
    const P0 = window.rwPetArena && window.rwPetArena.info(); if (!P0) { try { showToast('ต้องเปิดน้องก่อนนะ', 'info'); } catch (e) {} return; } if (P0.block) { try { showToast(P0.block, 'warn'); } catch (e) {} return; }
    if (!document.getElementById('rwQpCss')) { const c = document.createElement('style'); c.id = 'rwQpCss'; c.textContent = '.rwQp{text-align:center;padding:6px}.rwQp .rd{position:relative;width:110px;height:110px;margin:6px auto;border-radius:50%;border:2px solid rgba(251,191,36,.5);overflow:hidden;background:radial-gradient(circle,rgba(251,191,36,.12),transparent 70%)}.rwQp .rd:before{content:"";position:absolute;inset:0;background:conic-gradient(from 0deg,rgba(251,191,36,.7),transparent 35%);animation:rwQpSp 1.1s linear infinite}@keyframes rwQpSp{to{transform:rotate(360deg)}}.rwQp .rd span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:38px}@media(prefers-reduced-motion:reduce){.rwQp .rd:before{animation:none}}'; document.head.appendChild(c); }
    const tier = P0.blv <= 2 ? 'easy' : P0.blv <= 5 ? 'normal' : 'hard', pk = BP[Math.floor(Math.random() * BP.length)], bi = Math.floor(Math.random() * BN.length);
    const bot = { nm: BN[bi], ic: BI[Math.floor(Math.random() * BI.length)], perk: pk[0], tag: pk[1] }, opts = { qp: 1, bot: bot, hpS: .9 + Math.random() * .2 };
    let left = 8 + Math.floor(Math.random() * 7), tm = 0, closed = false; const h = function () { return '<div class="rwQp"><div class="rd"><span>⚡</span></div><div style="font-weight:800;font-size:15px" id="rwQpT">กำลังค้นหาคู่ต่อสู้… ' + left + ' วิ</div><div style="font-size:11.5px;color:#94a3b8;margin-top:6px;line-height:1.6">ถ้าไม่พบผู้เล่นที่พร้อมสู้ ระบบจะจับคู่กับ 🤖 บอทระดับใกล้เคียงให้อัตโนมัติ<br>รางวัล: ชนะ +12 RW แพ้ +3 RW (5 รอบ/วัน • ไม่นับ Rank)' + (P0.qtoday >= 5 ? '<br><span style="color:#fda4af">วันนี้รางวัลครบแล้ว เล่นได้แต่ไม่มีรางวัล</span>' : '') + '</div></div>'; };
    const w = window.rwMagic.open({ title: '⚡ Quick Play', color: '#f59e0b', html: h(), footer: '<button type="button" class="rw-slime" data-q="x">ยกเลิก</button>', onClick: function (ev, c) { if (ev.target.closest && ev.target.closest('[data-q="x"]')) { closed = true; clearInterval(tm); c && c(); } }, onClose: function () { closed = true; clearInterval(tm); } });
    tm = setInterval(function () { if (closed) { clearInterval(tm); return; } left--; const t = document.getElementById('rwQpT'); if (left > 0) { if (t) t.textContent = 'กำลังค้นหาคู่ต่อสู้… ' + left + ' วิ'; return; } clearInterval(tm); if (t) t.innerHTML = '🤖 ไม่พบผู้เล่น — จับคู่กับ <b>' + esc(bot.nm) + ' ' + esc(bot.tag) + '</b> (' + LV[tier].n + ')'; setTimeout(function () { if (closed) return; closed = true; try { w && w.close && w.close(); } catch (e) {} setTimeout(function () { start(tier, opts); }, 450); }, 1400); }, 1000);
  }
  window.rwQuickPlay = quick;
  window.rwArenaTrain = menu; window.rwArenaStart = start;
})();
