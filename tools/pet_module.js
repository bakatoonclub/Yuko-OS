    // ===== v2.242 สัตว์เลี้ยงมาสคอต เฟส 1 (วิญญาณเรืองแสง) — ดู docs/PET.md =====
    (function () {
      const KEY0 = 'rw_pet_v1_';
      const PET_CFG = { foodPerHour: 4, moodDecay: 1.5, hungryExtra: 4, lonelyH: 4, sickBelow: 30, sleepFrom: 0, sleepTo: 6, speakGapMs: 600000, dailyRation: 3, rationMax: 12, feedGain: 30, playGain: 12, medGain: 45, pokeAnnoy: 7 };
      const PET_ITEMS = { food_basic: { n: 'อาหารธรรมดา', slot: 'food', price: 0 }, bed_basic: { n: 'เบาะนอนนุ่ม', slot: 'bed', price: 0 }, home_small: { n: 'บ้านหลังเล็ก', slot: 'home', price: 0 } };
      let S = null, built = false, timer = 0, el = null, curMood = '', lastSay = 0, transient = '', transientT = 0, pokes = [], annoyedUntil = 0, tab = 'chat', chatLog = [], bubbleT = 0, audio = null;
      function uid() { try { const u = getCurrentUser(); return u && u.id ? u.id : ''; } catch (e) { return ''; } }
      function uname() { try { const u = getCurrentUser(); return String((u && (u.displayName || u.username)) || '').split(' ')[0]; } catch (e) { return ''; } }
      function load() {
        const id = uid(); if (!id) return null;
        let o = null; try { o = JSON.parse(localStorage.getItem(KEY0 + id) || 'null'); } catch (e) { o = null; }
        const now = Date.now();
        if (!o || typeof o !== 'object') o = { v: 1, name: 'น้องแสง', born: now, food: 80, mood: 70, health: 100, bond: 0, sick: false, ts: now, lastAct: now, lastRation: '', ration: 8, coins: 0, inv: { food_basic: 8 }, owned: ['bed_basic', 'home_small'], wear: {}, deco: [], inbox: [], hungryAt: 0, sickAt: 0, missAt: 0, x: null, y: null, hello: '' };
        if (!o.v) o.v = 1;
        o.inbox = Array.isArray(o.inbox) ? o.inbox : []; o.inv = o.inv || { food_basic: 0 }; o.owned = o.owned || [];
        return o;
      }
      function save() { try { if (S) localStorage.setItem(KEY0 + uid(), JSON.stringify(S)); } catch (e) {} }
      function clamp(v) { return Math.max(0, Math.min(100, v)); }
      function sleeping(d) { const h = (d || new Date()).getHours(); return h >= PET_CFG.sleepFrom && h < PET_CFG.sleepTo; }
      function decay() {
        const now = Date.now(); let dt = Math.min(now - S.ts, 72 * 3600000); if (dt < 20000) return; S.ts = now;
        const step = 900000; let t0 = now - dt; const lonely = (now - S.lastAct) / 3600000;
        while (t0 < now) {
          const sl = Math.min(step, now - t0); const hrs = sl / 3600000; const mid = new Date(t0 + sl / 2);
          if (!sleeping(mid)) {
            S.food = clamp(S.food - PET_CFG.foodPerHour * hrs);
            let md = PET_CFG.moodDecay + (S.food < 30 ? PET_CFG.hungryExtra : 0) + (lonely > PET_CFG.lonelyH ? 2 : 0);
            S.mood = clamp(S.mood - md * hrs);
            if (S.food < 10) S.health = clamp(S.health - 6 * hrs); else if (!S.sick && S.food > 40) S.health = clamp(S.health + 3 * hrs);
          }
          t0 += sl;
        }
        if (!S.sick && S.health <= PET_CFG.sickBelow) { S.sick = true; note('sick', 'น้องไม่สบายแล้ว 🤒 ต้องให้ยานะ'); }
        const ds = new Date().toDateString(); if (S.lastRation !== ds) { S.lastRation = ds; S.ration = Math.min(PET_CFG.rationMax, (S.ration || 0) + PET_CFG.dailyRation); S.coins = (S.coins || 0) + 5; S.hello = ''; note('info', 'ปันส่วนอาหารวันนี้มาแล้ว 🍙 +' + PET_CFG.dailyRation + ' และเหรียญ +5'); }
        save();
      }
      function note(k, t) {
        const now = Date.now();
        if (k === 'hungry') { if (now - (S.hungryAt || 0) < 7200000) return; S.hungryAt = now; }
        if (k === 'sick') { if (now - (S.sickAt || 0) < 3600000) return; S.sickAt = now; }
        if (k === 'miss') { if (now - (S.missAt || 0) < 21600000) return; S.missAt = now; }
        S.inbox.unshift({ id: now + '' + Math.floor(Math.random() * 99), ts: now, k: k, t: t, r: 0 }); if (S.inbox.length > 40) S.inbox.length = 40; save();
      }
      function unread() { return S ? S.inbox.filter(function (x) { return !x.r; }).length : 0; }
      function mood() {
        const now = Date.now();
        if (transient && now < transientT) return transient;
        if (now < annoyedUntil) return 'angry';
        if (S.sick) return 'sick';
        if (sleeping() && now - S.lastAct > 120000) return 'sleep';
        if (S.food < 20) return 'sad';
        if (S.mood < 30) return 'sulk';
        if (S.mood >= 85) return 'joy';
        if (S.mood >= 60) return 'happy';
        return 'ok';
      }
      const LABEL = { joy: 'ร่าเริงสุดๆ 😆', happy: 'อารมณ์ดี 😊', ok: 'สบายๆ 🙂', sad: 'หิวแล้ว 🥺', sulk: 'งอนอยู่ 😒', angry: 'หงุดหงิด 😠', sick: 'ไม่สบาย 🤒', sleep: 'หลับอยู่ 😴', eat: 'อร่อย! 😋' };
      const CSS = '#rwPet{position:fixed;z-index:8000;width:92px;height:104px;touch-action:none;user-select:none;-webkit-user-select:none;cursor:pointer;--p1:#7dd3fc;--p2:#c4b5fd;--gl:125,211,252;display:none}'
        + '#rwPet.on{display:block}'
        + '#rwPet[data-m=joy]{--p1:#f9a8d4;--p2:#93c5fd;--gl:249,168,212}#rwPet[data-m=happy]{--p1:#7dd3fc;--p2:#f0abfc;--gl:125,211,252}#rwPet[data-m=ok]{--p1:#a5b4fc;--p2:#bae6fd;--gl:165,180,252}'
        + '#rwPet[data-m=sad]{--p1:#94a3b8;--p2:#cbd5e1;--gl:148,163,184}#rwPet[data-m=sulk]{--p1:#c4b5fd;--p2:#a78bfa;--gl:167,139,250}#rwPet[data-m=angry]{--p1:#fca5a5;--p2:#fb923c;--gl:248,113,113}'
        + '#rwPet[data-m=sick]{--p1:#bbf7d0;--p2:#86efac;--gl:134,239,172}#rwPet[data-m=sleep]{--p1:#6366f1;--p2:#818cf8;--gl:99,102,241}#rwPet[data-m=eat]{--p1:#fde68a;--p2:#fbcfe8;--gl:253,230,138}'
        + '#rwPet .au{position:absolute;left:50%;top:44%;width:150px;height:150px;margin:-75px 0 0 -75px;border-radius:50%;background:radial-gradient(circle,rgba(var(--gl),.55),rgba(var(--gl),.14) 52%,transparent 70%);animation:rwpAu 3.2s ease-in-out infinite;pointer-events:none}'
        + '#rwPet .rg{position:absolute;left:50%;top:44%;width:128px;height:128px;margin:-64px 0 0 -64px;border-radius:50%;background:conic-gradient(from 0deg,transparent,rgba(var(--gl),.55),transparent 40%,rgba(var(--gl),.35),transparent 80%);-webkit-mask:radial-gradient(circle,transparent 58%,#000 60%,#000 64%,transparent 66%);mask:radial-gradient(circle,transparent 58%,#000 60%,#000 64%,transparent 66%);animation:rwpSp 9s linear infinite;pointer-events:none}'
        + '#rwPet .bd{position:absolute;inset:0;animation:rwpFl 3.4s ease-in-out infinite;transform-origin:50% 90%}'
        + '#rwPet.boing .bd{animation:rwpBo .6s cubic-bezier(.3,1.6,.5,1)}'
        + '#rwPet svg{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 6px 10px rgba(var(--gl),.55))}'
        + '#rwPet .bed{position:absolute;left:50%;bottom:-2px;width:108px;height:20px;margin-left:-54px;border-radius:50%;background:radial-gradient(ellipse,#c4b5fd 0,#7c3aed 70%,#4c1d95);box-shadow:0 4px 10px rgba(0,0,0,.4),inset 0 2px 4px rgba(255,255,255,.35);opacity:.95}'
        + '#rwPet .e,#rwPet .m,#rwPet .bl{display:none}'
        + '#rwPet[data-m=joy] .ey-h,#rwPet[data-m=joy] .m-joy,#rwPet[data-m=joy] .bl,#rwPet[data-m=happy] .ey-n,#rwPet[data-m=happy] .m-happy,#rwPet[data-m=happy] .bl,#rwPet[data-m=ok] .ey-n,#rwPet[data-m=ok] .m-ok,#rwPet[data-m=sad] .ey-sad,#rwPet[data-m=sad] .m-sad,#rwPet[data-m=sulk] .ey-sad,#rwPet[data-m=sulk] .m-sulk,#rwPet[data-m=angry] .ey-a,#rwPet[data-m=angry] .m-angry,#rwPet[data-m=sick] .ey-x,#rwPet[data-m=sick] .m-sick,#rwPet[data-m=sleep] .ey-s,#rwPet[data-m=sleep] .m-sleep,#rwPet[data-m=eat] .ey-h,#rwPet[data-m=eat] .m-eat,#rwPet[data-m=eat] .bl{display:inline}'
        + '#rwPet .pp{position:absolute;width:6px;height:6px;border-radius:50%;background:rgba(var(--gl),.95);box-shadow:0 0 8px rgba(var(--gl),.9);animation:rwpOr 5s linear infinite;left:50%;top:44%}'
        + '#rwPet .pp:nth-of-type(2n){animation-duration:7s;animation-delay:-2s;width:4px;height:4px}#rwPet .pp:nth-of-type(3n){animation-duration:9s;animation-delay:-4s}'
        + 'html.rw-lite #rwPet .pp,html.rw-lite #rwPet .rg{display:none}html.rw-lite #rwPet .bd,html.rw-lite #rwPet .au{animation:none}'
        + '#rwPet .dot{position:absolute;right:2px;top:2px;min-width:18px;height:18px;border-radius:9px;background:#ef4444;color:#fff;font-size:10px;font-weight:800;display:none;align-items:center;justify-content:center;padding:0 4px;z-index:3}'
        + '#rwPetBub{position:fixed;z-index:8001;max-width:220px;padding:9px 12px;border-radius:16px 16px 4px 16px;background:rgba(15,23,42,.94);border:1px solid rgba(var(--g2,125,211,252),.5);color:#fff;font-size:12.5px;line-height:1.45;box-shadow:0 8px 24px rgba(0,0,0,.45),0 0 18px rgba(125,211,252,.25);opacity:0;pointer-events:none;transform:translateY(6px) scale(.96);transition:opacity .2s,transform .2s}'
        + '#rwPetBub.on{opacity:1;transform:none}'
        + '#rwPetPnl{position:fixed;z-index:8002;width:min(340px,calc(100vw - 20px));max-height:min(560px,calc(100vh - 20px));overflow:auto;border-radius:22px;background:linear-gradient(170deg,rgba(30,27,75,.97),rgba(15,23,42,.97));border:1px solid rgba(165,180,252,.4);box-shadow:0 18px 50px rgba(0,0,0,.6),0 0 40px rgba(124,58,237,.25);color:#fff;padding:14px;animation:rwpIn .25s both}'
        + '#rwPetPnl .bar{height:8px;border-radius:4px;background:rgba(255,255,255,.1);overflow:hidden;margin-top:3px}#rwPetPnl .bar i{display:block;height:100%;border-radius:4px;transition:width .5s}'
        + '#rwPetPnl .bt{padding:9px 6px;border-radius:12px;background:rgba(255,255,255,.08);font-size:12px;font-weight:700;color:#fff}#rwPetPnl .bt:active{transform:scale(.96)}#rwPetPnl .bt[disabled]{opacity:.4}'
        + '#rwPetPnl .tb{flex:1;padding:7px;border-radius:10px;font-size:12px;font-weight:700;color:#cbd5e1;background:rgba(255,255,255,.05)}#rwPetPnl .tb.a{background:#6366f1;color:#fff}'
        + '#rwPetPnl .ms{max-width:86%;padding:7px 10px;border-radius:14px;font-size:12.5px;line-height:1.45;margin-top:6px;word-break:break-word}'
        + '#rwPetPnl .ms.p{background:rgba(99,102,241,.35);border-bottom-left-radius:4px}#rwPetPnl .ms.u{background:rgba(255,255,255,.12);margin-left:auto;border-bottom-right-radius:4px}'
        + '.rwpf{position:fixed;z-index:8003;pointer-events:none;font-size:18px;animation:rwpUp 1.2s ease-out forwards}'
        + '@keyframes rwpAu{0%,100%{transform:scale(.92);opacity:.75}50%{transform:scale(1.08);opacity:1}}@keyframes rwpSp{to{transform:rotate(360deg)}}'
        + '@keyframes rwpFl{0%,100%{transform:translateY(0) scale(1,1)}50%{transform:translateY(-7px) scale(1.02,.98)}}'
        + '@keyframes rwpBo{0%{transform:scale(1,1)}25%{transform:scale(1.3,.7) translateY(6px)}50%{transform:scale(.82,1.25) translateY(-16px)}75%{transform:scale(1.1,.92)}100%{transform:scale(1,1)}}'
        + '@keyframes rwpOr{0%{transform:rotate(0) translateX(58px)}100%{transform:rotate(360deg) translateX(58px)}}@keyframes rwpIn{from{opacity:0;transform:translateY(10px) scale(.97)}to{opacity:1;transform:none}}'
        + '@keyframes rwpUp{0%{opacity:1;transform:translateY(0) scale(.7)}100%{opacity:0;transform:translateY(-70px) scale(1.3)}}'
        + '@media (prefers-reduced-motion:reduce){#rwPet .bd,#rwPet .au,#rwPet .rg,#rwPet .pp{animation:none!important}}';
      const SVG = '<svg viewBox="-4 -16 128 132"><defs><linearGradient id="rwpG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".25" style="stop-color:var(--p1)"/><stop offset="1" style="stop-color:var(--p2)"/></linearGradient><radialGradient id="rwpH" cx=".35" cy=".25" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>'
        + '<path d="M58 10C48 -2 60 -8 62 -16C70 -6 72 4 64 10Z" fill="url(#rwpG)" opacity=".9"/>'
        + '<path d="M60 8C90 8 104 34 104 62L104 100Q95 90 86 100Q77 110 68 100Q60 92 52 100Q43 110 34 100Q25 90 16 100L16 62C16 34 30 8 60 8Z" fill="url(#rwpG)" stroke="rgba(255,255,255,.7)" stroke-width="1.5"/>'
        + '<ellipse cx="42" cy="30" rx="18" ry="12" fill="url(#rwpH)"/>'
        + '<g class="bl"><circle cx="34" cy="68" r="6" fill="#fb7185" opacity=".55"/><circle cx="86" cy="68" r="6" fill="#fb7185" opacity=".55"/></g>'
        + '<g class="e ey-n"><ellipse cx="44" cy="56" rx="6" ry="8" fill="#1e1b4b"/><ellipse cx="76" cy="56" rx="6" ry="8" fill="#1e1b4b"/><circle cx="46" cy="53" r="2.4" fill="#fff"/><circle cx="78" cy="53" r="2.4" fill="#fff"/></g>'
        + '<g class="e ey-h" fill="none" stroke="#1e1b4b" stroke-width="3.5" stroke-linecap="round"><path d="M37 60Q44 49 51 60"/><path d="M69 60Q76 49 83 60"/></g>'
        + '<g class="e ey-s" fill="none" stroke="#1e1b4b" stroke-width="3.5" stroke-linecap="round"><path d="M37 56Q44 62 51 56"/><path d="M69 56Q76 62 83 56"/></g>'
        + '<g class="e ey-a"><ellipse cx="44" cy="58" rx="6" ry="7" fill="#1e1b4b"/><ellipse cx="76" cy="58" rx="6" ry="7" fill="#1e1b4b"/><circle cx="45" cy="56" r="2" fill="#fff"/><circle cx="77" cy="56" r="2" fill="#fff"/><path d="M34 44L54 52M86 44L66 52" stroke="#7f1d1d" stroke-width="4" stroke-linecap="round"/></g>'
        + '<g class="e ey-sad"><ellipse cx="44" cy="58" rx="6" ry="7.5" fill="#1e1b4b"/><ellipse cx="76" cy="58" rx="6" ry="7.5" fill="#1e1b4b"/><circle cx="46" cy="55" r="2.6" fill="#fff"/><circle cx="78" cy="55" r="2.6" fill="#fff"/><path d="M35 50L53 45M85 50L67 45" stroke="#312e81" stroke-width="3" stroke-linecap="round"/></g>'
        + '<g class="e ey-x" fill="none" stroke="#14532d" stroke-width="3.5" stroke-linecap="round"><path d="M39 51L49 61M49 51L39 61M71 51L81 61M81 51L71 61"/></g>'
        + '<g class="m m-ok"><path d="M52 74Q60 80 68 74" fill="none" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/></g>'
        + '<g class="m m-happy"><path d="M50 71Q60 85 70 71" fill="none" stroke="#1e1b4b" stroke-width="3.2" stroke-linecap="round"/></g>'
        + '<g class="m m-joy"><path d="M47 69Q60 94 73 69Z" fill="#7f1d3a" stroke="#1e1b4b" stroke-width="2.5" stroke-linejoin="round"/><path d="M53 80Q60 74 67 80Q60 88 53 80Z" fill="#fb7185"/></g>'
        + '<g class="m m-eat"><ellipse cx="60" cy="77" rx="8" ry="9" fill="#7f1d3a" stroke="#1e1b4b" stroke-width="2.5"/></g>'
        + '<g class="m m-sad"><path d="M51 81Q60 71 69 81" fill="none" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/><path d="M33 72q-3 6 0 9q3-3 0-9" fill="#7dd3fc"/></g>'
        + '<g class="m m-sulk"><path d="M53 77Q60 73 67 77" fill="none" stroke="#1e1b4b" stroke-width="3" stroke-linecap="round"/><circle cx="33" cy="70" r="7" fill="#fff" opacity=".18"/><circle cx="87" cy="70" r="7" fill="#fff" opacity=".18"/></g>'
        + '<g class="m m-angry"><path d="M51 82Q60 73 69 82" fill="none" stroke="#7f1d1d" stroke-width="3.5" stroke-linecap="round"/></g>'
        + '<g class="m m-sick"><path d="M50 77L55 72L60 78L65 72L70 77" fill="none" stroke="#14532d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>'
        + '<g class="m m-sleep"><circle cx="60" cy="76" r="3.5" fill="#1e1b4b" opacity=".7"/><text x="86" y="30" font-size="14" fill="#c7d2fe" font-weight="800">z</text><text x="94" y="18" font-size="10" fill="#c7d2fe" font-weight="800">z</text></g></svg>';
      function pos() {
        const w = window.innerWidth, h = window.innerHeight; let x = S.x, y = S.y;
        const desk = w >= 1024; if (x == null || y == null) { x = w - 92 - (desk ? 28 : 12); y = h - 104 - (desk ? 28 : 96); }
        x = Math.max(4, Math.min(w - 96, x)); y = Math.max(4, Math.min(h - 108, y)); el.style.left = x + 'px'; el.style.top = y + 'px';
      }
      function bubble(txt, ms) {
        const b = document.getElementById('rwPetBub'); if (!b || !el) return; b.textContent = txt; const r = el.getBoundingClientRect();
        b.className = 'on'; b.style.setProperty('--g2', '125,211,252');
        const bw = Math.min(220, b.offsetWidth || 200); let bx = r.left + r.width / 2 - bw / 2; bx = Math.max(8, Math.min(window.innerWidth - bw - 8, bx));
        let by = r.top - b.offsetHeight - 10; if (by < 8) by = r.bottom + 8; b.style.left = bx + 'px'; b.style.top = by + 'px';
        clearTimeout(bubbleT); bubbleT = setTimeout(function () { b.className = ''; }, ms || 3500);
      }
      function fx(ch, n) {
        if (document.documentElement.classList.contains('rw-lite')) return; const r = el.getBoundingClientRect();
        for (let i = 0; i < (n || 4); i++) { const s = document.createElement('span'); s.className = 'rwpf'; s.textContent = ch; s.style.left = (r.left + 10 + Math.random() * (r.width - 20)) + 'px'; s.style.top = (r.top + Math.random() * 30) + 'px'; s.style.animationDelay = (i * 0.12) + 's'; document.body.appendChild(s); setTimeout(function () { s.remove(); }, 1600); }
      }
      function beep(f1, f2) {
        try {
          if (!window.rwFx || !window.rwFx.on('petsnd', true)) return; const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; audio = audio || new AC(); const o = audio.createOscillator(), g = audio.createGain();
          o.type = 'sine'; o.frequency.setValueAtTime(f1, audio.currentTime); o.frequency.exponentialRampToValueAtTime(f2, audio.currentTime + 0.12); g.gain.setValueAtTime(0.0001, audio.currentTime); g.gain.exponentialRampToValueAtTime(0.18, audio.currentTime + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.25); o.connect(g); g.connect(audio.destination); o.start(); o.stop(audio.currentTime + 0.27);
        } catch (e) {}
      }
      function boing() { el.classList.remove('boing'); void el.offsetWidth; el.classList.add('boing'); setTimeout(function () { el && el.classList.remove('boing'); }, 650); }
      function act() { S.lastAct = Date.now(); }
      function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
      function poke() {
        const now = Date.now(); pokes = pokes.filter(function (t) { return now - t < 10000; }); pokes.push(now); act(); boing(); beep(520, 900);
        if (S.sick) { bubble(pick(['ฮือ... ไม่ค่อยสบาย', 'ขอพักหน่อยนะ 🤒']), 2500); save(); return; }
        if (pokes.length >= PET_CFG.pokeAnnoy) { S.mood = clamp(S.mood - 4); annoyedUntil = now + 8000; bubble(pick(['พอแล้วว ><', 'จิ้มแรงไปแล้วน้า 😠', 'หงุดหงิดนะ!']), 3000); fx('💢', 2); }
        else { S.mood = clamp(S.mood + 1.5); S.bond = Math.min(999, S.bond + 0.2); if (pokes.length === 3) { transient = 'joy'; transientT = now + 2200; fx('💖', 4); bubble(pick(['ฮิๆ จั๊กจี้!', 'หัวเราะแล้วนะ 555', 'เล่นอีกๆ!']), 2500); } else bubble(pick(['อุ๊ย!', 'จิ้มทำไมเอ่ย 😳', 'ดึ๋ง~', 'มีอะไรหรอ?']), 1800); }
        save(); render();
      }
      function feed() {
        if (S.sick && S.food > 60) { toast('น้องไม่สบาย ต้องให้ยาก่อนค่ะ'); }
        const have = (S.inv.food_basic || 0) + (S.ration || 0); if (have <= 0) { toast('อาหารหมดแล้ว รอปันส่วนพรุ่งนี้ หรือไปตลาด (เร็วๆ นี้)'); return; }
        if (S.food >= 95) { bubble('อิ่มแล้วๆ 🥹 แน่นท้อง', 2500); S.mood = clamp(S.mood - 2); save(); render(); return; }
        if ((S.ration || 0) > 0) S.ration--; else S.inv.food_basic--;
        S.food = clamp(S.food + PET_CFG.feedGain); S.mood = clamp(S.mood + 6); S.bond += 0.5; act(); transient = 'eat'; transientT = Date.now() + 2800; fx('✨', 5); boing(); beep(380, 760); bubble(pick(['อร่อยจังเลย! 😋', 'ขอบคุณน้า~', 'งั่ม งั่ม']), 2800); save(); render();
      }
      function play() {
        if (S.sick) { toast('น้องไม่สบาย พักก่อนนะ'); return; } if (S.food < 8) { bubble('หิวจนเล่นไม่ไหวแล้ว...', 2500); return; }
        S.mood = clamp(S.mood + PET_CFG.playGain); S.food = clamp(S.food - 3); S.bond += 1; S.coins = (S.coins || 0) + 1; act(); transient = 'joy'; transientT = Date.now() + 3000; fx('🎾', 3); fx('💗', 3); boing(); beep(600, 1000); bubble(pick(['สนุกที่สุด!', 'เล่นอีกนะ นะ นะ', 'ฮ่าๆๆ']), 2800); save(); render();
      }
      function medicine() {
        if (!S.sick) { toast('น้องไม่ได้ป่วยค่ะ'); return; } if (S.food < 25) { toast('น้องหิวมาก ให้อาหารก่อนนะ'); return; }
        S.health = clamp(S.health + PET_CFG.medGain + 25); S.sick = false; S.mood = clamp(S.mood + 5); act(); fx('💊', 3); fx('💚', 3); beep(440, 660); bubble('หายแล้ว! ขอบคุณที่ดูแลนะ 🥹', 3000); note('info', 'น้องหายป่วยแล้ว 💚'); save(); render();
      }
      function toast(t) { try { showToast(t, 'info'); } catch (e) {} }
      function reply(t) {
        const s = String(t || '').toLowerCase(), n = S.name, u = uname(); const m = mood();
        if (m === 'sleep') return 'zZz... (น้องหลับอยู่ ตื่นมาตอบเช้าๆ นะ)';
        if (/สวัสดี|หวัดดี|hello|hi\b/.test(s)) return pick(['สวัสดี' + (u ? ' ' + u : '') + '! วันนี้เป็นไงบ้าง 💫', 'ว้าย มาแล้ว! คิดถึงจัง']);
        if (/หิว|กิน|อาหาร/.test(s)) return S.food < 40 ? 'หิวมากเลย ขออาหารหน่อยนะ 🥺' : 'ตอนนี้ยังอิ่มอยู่ แต่เดี๋ยวก็หิวอีกแหละ';
        if (/รัก|ชอบ/.test(s)) { S.mood = clamp(S.mood + 3); S.bond += 0.5; return pick(['เขินน้า~ ' + n + ' ก็รัก' + (u || 'เจ้านาย') + ' 💗', 'ฮึบ รักที่สุดเลย!']); }
        if (/ชื่อ/.test(s)) return 'ฉันชื่อ ' + n + ' ไงล่ะ ตั้งใหม่ได้ที่ปุ่ม ✏️ ด้านบนนะ';
        if (/เหงา|เศร้า|เสียใจ/.test(s)) return 'ไม่เป็นไรนะ ' + n + ' อยู่ตรงนี้เสมอ 🫂';
        if (/ขอบคุณ|ขอบใจ/.test(s)) return 'ยินดีจ้า~ 😊';
        if (/ง่วง|นอน/.test(s)) return 'ไปนอนพักก่อนก็ดีนะ ฝันดี 🌙';
        if (/เล่น/.test(s)) return 'เล่นกันๆ! กดปุ่ม 🎾 ได้เลย';
        if (/ป่วย|ไม่สบาย/.test(s)) return S.sick ? 'ใช่... ไม่สบายอยู่ ขอยาหน่อย 💊' : 'ตอนนี้สบายดีจ้า';
        if (m === 'sad') return 'หิว... คุยไม่ไหวแล้ว 🥺';
        if (m === 'sulk') return 'หึ ไม่คุยด้วยหรอก... (แอบรอให้ง้อ)';
        if (m === 'sick') return 'ฮือ... ไม่ค่อยมีแรง';
        if (m === 'angry') return 'ยังหงุดหงิดอยู่นะ!';
        return pick(['อืมๆ เล่าต่อสิ', 'จริงหรอ~ น่าสนใจ ✨', 'ฟังอยู่นะ ' + (u || ''), 'แล้วไงต่อ?', 'ฮิๆ ' + n + 'ชอบคุยกับ' + (u || 'เธอ') + 'จัง']);
      }
      function bars() {
        const row = function (l, v, c) { return '<div style="margin-top:6px;font-size:11px;color:#cbd5e1;display:flex;justify-content:space-between"><span>' + l + '</span><span>' + Math.round(v) + '%</span></div><div class="bar"><i style="width:' + Math.round(v) + '%;background:' + c + '"></i></div>'; };
        return row('🍙 อิ่ม', S.food, '#fbbf24') + row('💗 อารมณ์', S.mood, '#f472b6') + row('💚 สุขภาพ', S.health, '#4ade80') + row('✨ ความผูกพัน', Math.min(100, S.bond), '#a78bfa');
      }
      function panel() {
        let p = document.getElementById('rwPetPnl'); if (!p) { p = document.createElement('div'); p.id = 'rwPetPnl'; document.body.appendChild(p); }
        const have = (S.inv.food_basic || 0) + (S.ration || 0);
        let body = '';
        if (tab === 'chat') body = '<div id="rwPetLog" style="max-height:150px;overflow:auto;display:flex;flex-direction:column">' + (chatLog.length ? chatLog.map(function (c) { return '<div class="ms ' + c[0] + '">' + escapeHtml(c[1]) + '</div>'; }).join('') : '<div class="ms p">สวัสดี~ มาคุยกันนะ 💫</div>') + '</div><div style="display:flex;gap:6px;margin-top:8px"><input id="rwPetIn" maxlength="120" autocomplete="off" enterkeyhint="send" placeholder="พิมพ์คุยกับ' + escapeHtml(S.name) + '…" style="flex:1;min-width:0;font-size:16px;padding:9px 12px;border-radius:999px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);color:#fff;outline:none"><button type="button" data-pa="say" class="bt" style="padding:9px 14px;background:#6366f1">ส่ง</button></div>';
        else body = '<div style="max-height:200px;overflow:auto">' + (S.inbox.length ? S.inbox.map(function (x) { return '<div style="padding:8px 10px;margin-top:6px;border-radius:12px;background:' + (x.r ? 'rgba(255,255,255,.05)' : 'rgba(99,102,241,.3)') + ';font-size:12px">' + escapeHtml(x.t) + '<div style="font-size:10px;color:#94a3b8;margin-top:2px">' + new Date(x.ts).toLocaleString('th-TH') + '</div></div>'; }).join('') : '<div style="font-size:12px;color:#94a3b8;padding:10px">ยังไม่มีแจ้งเตือนจากน้อง</div>') + '</div>';
        p.innerHTML = '<div style="display:flex;align-items:center;gap:8px"><div style="flex:1;min-width:0"><div style="font-weight:800;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + escapeHtml(S.name) + ' <button type="button" data-pa="rename" style="font-size:13px">✏️</button></div><div style="font-size:11px;color:#a5b4fc">' + LABEL[mood()] + ' • 🪙 ' + (S.coins || 0) + '</div></div><button type="button" data-pa="close" style="font-size:20px;padding:4px 8px">✕</button></div>'
          + bars() + '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px"><button type="button" class="bt" data-pa="feed">🍙 ให้อาหาร<br><span style="font-size:10px;color:#fde68a">เหลือ ' + have + '</span></button><button type="button" class="bt" data-pa="play">🎾 เล่นด้วย</button><button type="button" class="bt" data-pa="med"' + (S.sick ? '' : ' disabled') + '>💊 ให้ยา</button></div>'
          + '<div style="display:flex;gap:6px;margin-top:10px"><button type="button" class="tb' + (tab === 'chat' ? ' a' : '') + '" data-pa="tchat">💬 คุย</button><button type="button" class="tb' + (tab === 'inbox' ? ' a' : '') + '" data-pa="tinbox">🔔 แจ้งเตือนน้อง' + (unread() ? ' (' + unread() + ')' : '') + '</button></div><div style="margin-top:6px">' + body + '</div>'
          + '<div style="margin-top:10px;font-size:10.5px;color:#64748b;text-align:center">ชุดเริ่มต้นฟรี: เบาะนอน • บ้านหลังเล็ก • อาหาร ตลาดไอเท็มเร็วๆ นี้ <button type="button" data-pa="reset" style="color:#f87171;margin-left:6px">รีเซ็ตน้อง</button></div>';
        const r = el.getBoundingClientRect(), w = Math.min(340, window.innerWidth - 20); let x = r.left + r.width / 2 - w / 2; x = Math.max(10, Math.min(window.innerWidth - w - 10, x)); p.style.left = x + 'px';
        const ph = p.offsetHeight; let y = r.top - ph - 12; if (y < 10) y = Math.min(window.innerHeight - ph - 10, r.bottom + 12); p.style.top = Math.max(10, y) + 'px';
        const lg = document.getElementById('rwPetLog'); if (lg) lg.scrollTop = lg.scrollHeight;
      }
      function openPanel() { act(); if (tab === 'inbox') S.inbox.forEach(function (x) { x.r = 1; }); panel(); render(); }
      function closePanel() { const p = document.getElementById('rwPetPnl'); if (p) p.remove(); }
      function render() {
        if (!el || !S) return; const m = mood(); if (m !== curMood) { curMood = m; el.setAttribute('data-m', m); }
        const d = el.querySelector('.dot'); const u = unread(); if (d) { d.style.display = u ? 'flex' : 'none'; d.textContent = u > 9 ? '9+' : u; }
        const p = document.getElementById('rwPetPnl'); if (p && !(document.activeElement && document.activeElement.id === 'rwPetIn')) panel();
      }
      function build() {
        if (built) return; built = true;
        const st = document.createElement('style'); st.id = 'rwPetCss'; st.textContent = CSS; document.head.appendChild(st);
        el = document.createElement('div'); el.id = 'rwPet'; el.setAttribute('data-m', 'happy');
        el.innerHTML = '<div class="au"></div><div class="rg"></div><div class="bed"></div><span class="pp"></span><span class="pp"></span><span class="pp"></span><span class="pp"></span><div class="bd">' + SVG + '</div><div class="dot"></div>';
        document.body.appendChild(el); const b = document.createElement('div'); b.id = 'rwPetBub'; document.body.appendChild(b);
        let down = null, drag = false, lp = 0;
        el.addEventListener('pointerdown', function (e) { down = { x: e.clientX, y: e.clientY, t: Date.now(), px: parseFloat(el.style.left), py: parseFloat(el.style.top), mouse: e.pointerType === 'mouse' }; drag = false; try { el.setPointerCapture(e.pointerId); } catch (x) {} if (!down.mouse) lp = setTimeout(function () { if (down && !drag) { down.long = true; openPanel(); } }, 550); });
        el.addEventListener('pointermove', function (e) { if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y; if (!drag && Math.abs(dx) + Math.abs(dy) > 9) { drag = true; clearTimeout(lp); } if (drag) { S.x = down.px + dx; S.y = down.py + dy; pos(); } });
        el.addEventListener('pointerup', function () { clearTimeout(lp); if (!down) return; const d = down; down = null; if (drag) { save(); closePanel(); return; } if (d.long) return; if (d.mouse) { if (document.getElementById('rwPetPnl')) closePanel(); else openPanel(); } else poke(); });
        el.addEventListener('pointercancel', function () { clearTimeout(lp); down = null; });
        el.addEventListener('dblclick', function (e) { e.preventDefault(); poke(); });
        el.addEventListener('mouseenter', function (e) { if (!window.matchMedia || !window.matchMedia('(hover:hover)').matches) return; if (document.getElementById('rwPetPnl')) return; bubble(S.name + ' • ' + LABEL[mood()] + ' (คลิกเพื่อคุย)', 2600); });
        document.addEventListener('click', function (e) {
          const a = e.target.closest && e.target.closest('#rwPetPnl [data-pa]'); if (!a) { const p = document.getElementById('rwPetPnl'); if (p && !p.contains(e.target) && !el.contains(e.target)) closePanel(); return; }
          const k = a.getAttribute('data-pa');
          if (k === 'close') closePanel(); else if (k === 'feed') feed(); else if (k === 'play') play(); else if (k === 'med') medicine();
          else if (k === 'tchat') { tab = 'chat'; panel(); } else if (k === 'tinbox') { tab = 'inbox'; S.inbox.forEach(function (x) { x.r = 1; }); save(); panel(); render(); }
          else if (k === 'say') { const i = document.getElementById('rwPetIn'); const t = i && i.value.trim(); if (!t) return; i.value = ''; chatLog.push(['u', t]); act(); S.mood = clamp(S.mood + 0.8); const rp = reply(t); chatLog.push(['p', rp]); if (chatLog.length > 30) chatLog.splice(0, chatLog.length - 30); save(); panel(); const j = document.getElementById('rwPetIn'); if (j) j.focus(); }
          else if (k === 'rename') { const nn = window.prompt('ตั้งชื่อน้อง (ไม่เกิน 16 ตัวอักษร)', S.name); if (nn && nn.trim()) { S.name = nn.trim().slice(0, 16); note('info', 'ตั้งชื่อน้องใหม่เป็น ' + S.name); save(); panel(); bubble('ชอบชื่อนี้จัง! ' + S.name + ' 💫', 2500); } }
          else if (k === 'reset') { if (window.confirm('รีเซ็ตน้องกลับเป็นค่าเริ่มต้น? (ชื่อ ของ และแจ้งเตือนจะหายหมด)')) { try { localStorage.removeItem(KEY0 + uid()); } catch (x) {} S = load(); closePanel(); render(); } }
        });
        document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target && e.target.id === 'rwPetIn') { e.preventDefault(); const bt = document.querySelector('#rwPetPnl [data-pa="say"]'); if (bt) bt.click(); } if (e.key === 'Escape') closePanel(); });
        window.addEventListener('resize', function () { if (S) pos(); });
      }
      function tick() {
        try {
          const id = uid(); const want = !!id && window.rwFx && window.rwFx.on('pet', true);
          if (!want) { if (el) el.classList.remove('on'); closePanel(); S = null; return; }
          if (!S || S.__id !== id) { S = load(); if (!S) return; S.__id = id; }
          build(); decay(); el.classList.add('on'); pos(); render();
          const now = Date.now(); if (document.visibilityState !== 'visible') return;
          if (S.hello !== new Date().toDateString()) { S.hello = new Date().toDateString(); save(); setTimeout(function () { bubble('สวัสดี' + (uname() ? ' ' + uname() : '') + '! วันนี้ ' + S.name + ' รออยู่นะ 💫', 4500); }, 1800); lastSay = now; }
          else if (now - lastSay > PET_CFG.speakGapMs && !document.getElementById('rwPetPnl')) {
            let t = '';
            if (S.sick) { t = 'ไม่สบายอยู่... ขอยาหน่อยนะ 🤒'; note('sick', t); } else if (S.food < 30) { t = 'หิวแล้วน้า ขออาหารหน่อย 🥺'; note('hungry', t); } else if (now - S.lastAct > 21600000) { t = 'คิดถึงจัง มาเล่นกันหน่อย 💗'; note('miss', t); } else if (S.mood < 35) { t = 'เหงาจัง... ' + pick(['คุยกันหน่อย', 'เล่นด้วยหน่อย']); }
            if (t) { lastSay = now; bubble(t, 5000); beep(500, 420); }
          }
        } catch (e) { try { if (el) el.classList.remove('on'); } catch (x) {} }
      }
      window.rwPet = { tick: tick, open: function () { tick(); if (el && S) openPanel(); }, off: function () { if (el) el.classList.remove('on'); closePanel(); }, reset: function () { try { localStorage.removeItem(KEY0 + uid()); } catch (e) {} S = null; tick(); } };
      window.addEventListener('rwfx', function () { setTimeout(tick, 50); });
      setTimeout(tick, 2500); timer = setInterval(tick, 30000);
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') setTimeout(tick, 300); });
    })();
