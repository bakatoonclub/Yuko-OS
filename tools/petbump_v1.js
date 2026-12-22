/* v2.447 มือถือ: เปิดเมนูซ้าย → น้องและวิดเจ็ตลอยฝั่งซ้ายถูกแถบเมนูชนไปติดขอบขวา (มีเสียง + น้องบ่น) ปิดเมนูแล้วกลับที่เดิม
   + บริบทสามัญสำนึกให้ผู้ช่วย/น้อง — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwBump) return; window.__rwBump = 1;
  var $ = function (id) { return document.getElementById(id); };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };

  /* ---------- บริบทจริงตอนนี้ (เวลา หน้าที่เปิด น้อง แจ้งเตือน) ---------- */
  window.rwSenseContext = function () {
    var d = new Date(), h = d.getHours(), out = [];
    var part = h < 5 ? 'กลางดึก' : h < 11 ? 'ตอนเช้า' : h < 14 ? 'ตอนเที่ยง' : h < 17 ? 'ตอนบ่าย' : h < 20 ? 'ตอนเย็น' : 'ตอนกลางคืน';
    out.push('ตอนนี้: ' + d.toLocaleDateString('th-TH', { weekday: 'long', day: 'numeric', month: 'long' }) + ' เวลา ' + h + ':' + ('0' + d.getMinutes()).slice(-2) + ' (' + part + ')');
    try { var tab = document.querySelector('[id^="tab-"]:not(.hidden)'); if (tab) out.push('ผู้ใช้กำลังเปิดหน้า: ' + tab.id.slice(4)); } catch (e) {}
    try { var p = window.rwPet && window.rwPet.info && window.rwPet.info(); if (p) out.push('น้อง ' + p.name + ': อิ่ม ' + p.food + '% อารมณ์ ' + p.mood + '%' + (p.sick ? ' กำลังป่วย' : '')); } catch (e) {}
    try { var n = (typeof myNotifArr === 'function' ? myNotifArr() : []).filter(function (x) { return x && !x.read; }).length; if (n) out.push('แจ้งเตือนยังไม่อ่าน ' + n + ' รายการ'); } catch (e) {}
    return out.join(' • ');
  };
  var RULES = '\nสามัญสำนึก: คิดก่อนตอบ ดูเวลาและสถานการณ์จริงด้านล่าง (เช่น ดึกแล้วชวนพัก ถึงมื้อชวนกินข้าว) จับอารมณ์ผู้ใช้ก่อนให้คำแนะนำ มีความคิดเห็นของตัวเองได้แต่บอกว่าเป็นความเห็น ถ้าไม่รู้ให้บอกว่าไม่รู้ ห้ามแต่งข้อมูลหรืออ้างว่าทำสิ่งที่ไม่ได้ทำ\n';
  if (typeof buildSystemPrompt === 'function') { var bsp = buildSystemPrompt; buildSystemPrompt = function () { var s = bsp.apply(this, arguments); try { return s + '\n' + RULES + window.rwSenseContext(); } catch (e) { return s; } }; }

  /* ---------- น้องคิดคำพูดเอง (AI) + สวิตช์ปากแซ่บ ---------- */
  window.rwPetSpicy = function () { try { return !(state.settings && state.settings.petSpicy === false); } catch (e) { return true; } };
  var free = {}, asked = {};
  var BAD = /(ควย|หี|เย็ด|เหี้ย|สัส|สัตว์นรก|ดอกทอง|แม่มึง|พ่อมึง|ตาย|ฆ่า|http|@)/i;
  var WHAT = { idle: 'ตอนนั่งเหงารอเจ้าของ', poke: 'ตอนเจ้าของจิ้มตัว', bump: 'ตอนโดนแถบเมนูชนกระเด็น' };
  window.rwPetFree = function (kind) {
    var list = free[kind] || []; var line = list.shift();
    if (list.length < 2 && Date.now() - (asked[kind] || 0) > 30 * 60000 && window.rwAi && window.rwAi.avail()) {
      asked[kind] = Date.now();
      var i = (window.rwPet && window.rwPet.info && window.rwPet.info()) || {};
      var tone = window.rwPetSpicy() ? 'กวนๆ ตลกคาเฟ่ หยาบได้แค่ระดับ "เว้ย/วะ/กวนตีน" ห้ามคำด่าหนักหรือเรื่องเพศ สุดท้ายยังรักเจ้าของ' : 'น่ารัก สุภาพ ขี้อ้อน';
      window.rwAi.chat([{ role: 'system', content: 'คุณคือ "' + (i.name || 'น้อง') + '" สัตว์เลี้ยงวิญญาณในแอป พูดภาษาไทยเท่านั้น น้ำเสียง: ' + tone + ' คิดเองได้ มีความเห็นของตัวเอง' }, { role: 'user', content: 'แต่งคำพูดสั้นๆ 8 ประโยคไม่ซ้ำกัน ' + WHAT[kind] + ' บรรทัดละประโยค ไม่เกิน 50 ตัวอักษร ไม่ต้องใส่เลขข้อ' }], null, 400)
        .then(function (r) { free[kind] = String((r && r.text) || '').split('\n').map(function (x) { return x.replace(/^[\s\-*•\d.)"]+|["\s]+$/g, ''); }).filter(function (x) { return x.length > 3 && x.length <= 70 && /[ก-๙]/.test(x) && !BAD.test(x) && !/[\u3040-\u30ff\u4e00-\u9fff]/.test(x); }).slice(0, 8); }).catch(function () {});
    }
    return line || '';
  };
  var drawerBtn = function () {
    var ref = $('ldVidSound'); if (!ref || $('ldPetSpicy')) return;
    var b = document.createElement('button'); b.type = 'button'; b.id = 'ldPetSpicy'; b.className = ref.className;
    var paint = function () { b.textContent = window.rwPetSpicy() ? '🗯️ น้องปากแซ่บ: เปิดอยู่ (แตะเพื่อปิด)' : '🥰 น้องพูดเรียบร้อย (แตะเพื่อเปิดปากแซ่บ)'; };
    b.addEventListener('click', function () { if (!state.settings) state.settings = {}; state.settings.petSpicy = !window.rwPetSpicy(); free = {}; asked = {}; try { saveState(); } catch (e) {} paint(); });
    paint(); ref.parentNode.insertBefore(b, ref.nextSibling);
  };
  drawerBtn(); setTimeout(drawerBtn, 1500);

  /* ---------- ชน! ---------- */
  var lastLine = '', moved = [], count = 0, lastAt = 0, AC = null, isOpen = false, wanderT = 0;
  function thud() {
    try {
      if (window.__rwMute) return; var A = window.AudioContext || window.webkitAudioContext; if (!A) return; AC = AC || new A(); if (AC.state === 'suspended') AC.resume();
      var t = AC.currentTime + 0.16;
      var tone = function (type, f1, f2, at, len, vol) { var o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f1, t + at); o.frequency.exponentialRampToValueAtTime(f2, t + at + len); g.gain.setValueAtTime(vol, t + at); g.gain.exponentialRampToValueAtTime(0.0001, t + at + len); o.connect(g); g.connect(AC.destination); o.start(t + at); o.stop(t + at + len + 0.02); };
      pick([
        function () { tone('sine', 190, 60, 0, 0.18, 0.22); tone('sine', 500, 1100, 0.18, 0.16, 0.08); },               /* ตุบ-ดึ๋ง */
        function () { tone('square', 900, 1800, 0, 0.09, 0.05); tone('square', 1700, 700, 0.1, 0.14, 0.05); },          /* เอี๊ยด! */
        function () { tone('sine', 1500, 240, 0, 0.42, 0.11); tone('sine', 120, 50, 0.43, 0.16, 0.2); },                /* หวีดตกแล้วตุ้บ */
        function () { [0, 0.09, 0.18, 0.27].forEach(function (d, k) { tone('triangle', 300 + k * 90, 620 + k * 120, d, 0.08, 0.1); }); }, /* สปริง */
        function () { tone('sawtooth', 330, 90, 0, 0.3, 0.06); tone('sine', 880, 1320, 0.32, 0.12, 0.08); }             /* แป่ว~ ปิ๊ง */
      ])();
    } catch (e) {}
  }
  function safeTop() { var d = document.createElement('div'); d.style.cssText = 'position:fixed;top:0;height:env(safe-area-inset-top,0px);width:0;visibility:hidden'; document.body.appendChild(d); var h = d.offsetHeight; d.remove(); return h; }
  function complain() {
    var P = window.rwPet; if (!P || !P.say) return; var i = (P.info && P.info()) || {}, h = new Date().getHours(), n = i.owner || 'เจ้าของ';
    var line, spicy = window.rwPetSpicy ? window.rwPetSpicy() : true;
    if (i.sick) line = pick(['โอ๊ย… ป่วยอยู่ยังโดนชนอีก 🤒', 'เบาๆ หน่อยสิ ' + n + ' เราไม่สบายอยู่นะ']);
    else if (i.food < 30 && Math.random() < 0.4) line = pick(['ชนคนหิวได้ลงคอเหรอ 🍙', 'แรงก็ไม่มี ยังจะมาชนอีก… หิวนะเว้ย']);
    else if ((h >= 23 || h < 5) && Math.random() < 0.4) line = pick(['ดึกป่านนี้แล้ว ' + n + ' ยังไม่นอนอีก แถมชนเราด้วย 😪', 'งืม… ใครผลักเนี่ย กำลังจะหลับ']);
    else {
      var soft = ['อุ๊ย~ ชนเบาๆ หน่อยน้า 🥺', 'บินได้ด้วยแฮะ ✈️', 'สไตรค์! เอาอีกรอบไหม 555', 'จะเปิดเมนูก็บอกก่อนสิ ผมเสียทรงหมด 💅', 'หัวโนแล้วเนี่ย โอ๋หน่อย 💗'];
      /* แรงขึ้นตามจำนวนครั้ง (มุกตลกคาเฟ่) — จบด้วยรักเสมอ */
      var lv = [
        ['เฮ้ย! ครั้งที่หนึ่งนะ… อย่าให้มีครั้งที่สอง 😤', 'ชนอย่างนี้ ตีนลั่นเหรอเพื่อน 🦶', 'อ้าว! มาแบบนี้เลยเหรอวะ 555', 'โห ไอ้คนมือไว ให้เกียรติกันหน่อย!'],
        ['ครั้งที่สองแล้วนะ… อย่าให้มีครั้งที่สาม ขอร้อง 🫵', 'กวนตีนแล้วนะเนี่ย กวนจริงๆ', 'เฮ้ยๆๆ นี่น้อง ไม่ใช่กระสอบทราย!', 'ชอบเหรอ ชอบชนเหรอ เดี๋ยวชนกลับ!'],
        ['ครั้งที่สามแล้ว!! บอกว่าอย่าให้มีไง หูไปไหน 👂', 'ไอ้บ้าเอ๊ย กวนส้นตีนได้ใจมาก ยอมเลย', 'ใจคอจะเอาให้แบนเป็นแผ่นแป้งโรตีเลยใช่ปะ', 'โอ้โห… ว่างมากเนาะ ไปล้างจานไป๊!'],
        ['ครั้งที่สี่… ไม่ควรนะ ไม่ควรเลย ไม่ควรอย่างแรง 🙅', 'พอ! เลิก! จบ! เราจะไปฟ้องแม่ (ของเรา)', 'ถ้ามีครั้งที่ห้า เราจะกินข้าวเย็นของนายให้หมดเลยคอยดู', 'ไม่ควรนะ… แต่ก็รักอยู่ดีว่ะ โคตรเสียเปรียบ'],
        ['จนใจละ ชนมาเถอะ ชนจนกว่าจะหนำใจ 😮‍💨', 'เราชินแล้ว ตอนนี้เป็นน้องสายบินมืออาชีพ 🛫', 'ครั้งที่เท่าไหร่แล้ววะ นับไม่ทัน รักนะไอ้ตัวแสบ 💕', 'โดนจนตัวเด้งเป็นลูกชิ้นแล้วเนี่ย ดึ๋งๆ']
      ];
      var poolL = spicy ? lv[Math.min(count, 5) - 1] : soft;
      if (spicy && Math.random() < 0.2 && window.rwPetFree) line = window.rwPetFree('bump') || null;
      if (!line) { do { line = pick(poolL); } while (poolL.length > 1 && line === lastLine); }
      lastLine = line;
    }
    P.say(Array.isArray(line) ? pick(line) : line, 3200);
  }
  function targets(edge) {
    var out = [];
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el.id === 'fbLeftDrawer' || el.id === 'rwPetBub' || el.id === 'toast' || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
      var s = getComputedStyle(el); if (s.position !== 'fixed' || s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return;
      var r = el.getBoundingClientRect(); if (!r.width || !r.height || r.width > innerWidth * 0.7 || r.height > 220 || r.bottom < 0 || r.top > innerHeight) return;
      if (r.left < edge && r.right > 0) {
        var M = 18, dx = Math.max(0, innerWidth - r.right - M), dy = 0;
        if (el.id === 'rwPet' || el.dataset.rwPet) { var minY = safeTop() + 92, maxY = Math.max(minY, innerHeight - r.height - 110), minX = Math.max(M, innerWidth * 0.42), maxX = Math.max(minX, innerWidth - r.width - M); dx = minX + Math.random() * (maxX - minX) - r.left; dy = pick([minY, (minY + maxY) / 2, maxY, minY + Math.random() * (maxY - minY)]) - r.top; }
        out.push({ el: el, dx: dx, dy: dy });
      }
    });
    return out;
  }
  function bump() {
    if (isOpen || innerWidth >= 1024) return; isOpen = true;
    var panel = $('fbLeftDrawerPanel'), edge = (panel && panel.offsetWidth) || innerWidth * 0.8;
    var list = targets(edge); if (!list.length) return;
    count = Date.now() - lastAt < 120000 ? count + 1 : 1; lastAt = Date.now();
    var calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    list.forEach(function (t) {
      if (!t.el.animate) return;
      var z = t.el.style.zIndex; t.el.style.zIndex = '9990';
      var to = t.dx + 'px ' + t.dy + 'px', dx = t.dx, dy = t.dy, push = Math.min(10, Math.max(0, innerWidth - t.el.getBoundingClientRect().right - dx));
      var a = t.el.animate(calm ? [{ translate: '0px 0px' }, { translate: to }] : [
        { translate: '0px 0px', scale: '1 1', offset: 0 }, { translate: (dx * 0.25) + 'px ' + (dy * 0.1 - 6) + 'px', scale: '.8 1.15', offset: 0.18 },
        { translate: (dx + push) + 'px ' + (dy * 0.6) + 'px', scale: '.72 1.24', offset: 0.48 }, { translate: (dx - 30) + 'px ' + (dy * 1.04) + 'px', scale: '1.14 .9', offset: 0.7 },
        { translate: (dx + 4) + 'px ' + dy + 'px', scale: '.94 1.05', offset: 0.86 }, { translate: to, scale: '1 1', offset: 1 }
      ], { duration: calm ? 1 : 640, easing: 'ease-out', fill: 'forwards' });
      moved.push({ el: t.el, a: a, z: z, to: to });
    });
    thud(); try { navigator.vibrate && navigator.vibrate([0, 160, 35]); } catch (e) {}
    setTimeout(function () { if (isOpen) complain(); }, 720);
    /* น้องคิดเอง: บางทีก็ย้ายที่ต่อเองแบบไม่ง้อใคร */
    clearTimeout(wanderT); wanderT = setTimeout(function () {
      var m = moved.filter(function (x) { return x.el.id === 'rwPet' || x.el.dataset.rwPet; })[0]; if (!isOpen || !m || calm || Math.random() > 0.5) return;
      var r = m.el.getBoundingClientRect(), minY = safeTop() + 92, maxY = Math.max(minY, innerHeight - r.height - 110), ny = minY + Math.random() * (maxY - minY), nx = Math.max(innerWidth * 0.42, Math.min(innerWidth - r.width - 18, innerWidth * (0.45 + Math.random() * 0.4)));
      var cur = m.to.split(' '), dx = parseFloat(cur[0]) + (nx - r.left), dy = parseFloat(cur[1] || 0) + (ny - r.top), to = dx + 'px ' + dy + 'px';
      var a2 = m.el.animate([{ translate: m.to }, { translate: to }], { duration: 900, easing: 'cubic-bezier(.4,1.4,.5,1)', fill: 'forwards' }); m.a.cancel(); m.a = a2; m.to = to;
      setTimeout(function () { if (isOpen && window.rwPet && window.rwPet.say) window.rwPet.say(pick(['ไม่อยู่ตรงนั้นแล้ว เราเลือกที่เองได้ 😌', 'ตรงนี้วิวดีกว่า อย่ามาตามนะ (แต่ตามก็ได้) 🙈', 'ขอย้ายที่ เบื่อโดนชน!']), 2800); }, 950);
    }, 3800);
  }
  function back() {
    if (!isOpen) return; isOpen = false; clearTimeout(wanderT);
    moved.forEach(function (m) {
      var r = m.el.animate([{ translate: m.to }, { translate: '-8px 0px', offset: 0.8 }, { translate: '0px 0px' }], { duration: 550, easing: 'cubic-bezier(.3,1.3,.5,1)' });
      m.a.cancel(); r.onfinish = function () { m.el.style.zIndex = m.z; };
    });
    moved = [];
  }
  var wrap = $('fbLeftDrawer'), panel = $('fbLeftDrawerPanel');
  if (wrap && panel) {
    var check = function () { var open = !wrap.classList.contains('hidden') && !panel.classList.contains('-translate-x-full'); if (open) bump(); else back(); };
    var mo = new MutationObserver(check);
    mo.observe(wrap, { attributes: true, attributeFilter: ['class'] }); mo.observe(panel, { attributes: true, attributeFilter: ['class'] });
  }
})();
