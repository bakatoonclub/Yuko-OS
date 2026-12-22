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

  /* ---------- ชน! ---------- */
  var moved = [], count = 0, lastAt = 0, AC = null, isOpen = false;
  function thud() {
    try {
      if (window.__rwMute) return; var A = window.AudioContext || window.webkitAudioContext; if (!A) return; AC = AC || new A(); if (AC.state === 'suspended') AC.resume();
      var t = AC.currentTime + 0.01;
      var tone = function (type, f1, f2, at, len, vol) { var o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f1, at); o.frequency.exponentialRampToValueAtTime(f2, at + len); g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.0001, at + len); o.connect(g); g.connect(AC.destination); o.start(at); o.stop(at + len + 0.02); };
      tone('sine', 190, 60, t + 0.16, 0.18, 0.22); tone('square', 420, 120, t + 0.16, 0.07, 0.05); tone('sine', 500, 1100, t + 0.34, 0.16, 0.08); /* ตุบ! แล้วเด้งดึ๋ง */
    } catch (e) {}
  }
  function complain() {
    var P = window.rwPet; if (!P || !P.say) return; var i = (P.info && P.info()) || {}, h = new Date().getHours(), n = i.owner || 'เจ้าของ';
    var line;
    if (i.sick) line = pick(['โอ๊ย… ป่วยอยู่ยังโดนชนอีก 🤒', 'เบาๆ หน่อยสิ ' + n + ' เราไม่สบายอยู่นะ']);
    else if (i.food < 30) line = pick(['ชนคนหิวได้ลงคอเหรอ 🍙', 'แรงก็ไม่มี ยังจะมาชนอีก… หิวนะ']);
    else if (h >= 23 || h < 5) line = pick(['ดึกป่านนี้แล้ว ' + n + ' ยังไม่นอนอีก แถมชนเราด้วย 😪', 'งืม… ใครผลักเนี่ย กำลังจะหลับ']);
    else if (count >= 4) line = pick(['ครั้งที่ ' + count + ' แล้วนะ! ตั้งใจใช่ไหม 😤', 'พอเลย! เราจะย้ายไปอยู่ฝั่งขวาถาวรแล้ว']);
    else line = ({ sweet: ['อุ๊ย~ ชนเบาๆ หน่อยน้า 🥺', 'หัวโนแล้วเนี่ย โอ๋หน่อย 💗'], playful: ['สไตรค์! เอาอีกรอบไหม 555', 'บินได้ด้วยแฮะ ✈️'], spicy: ['เมนูตัวเองใหญ่แค่ไหนไม่รู้เหรอคะ 💅', 'จะเปิดเมนูก็บอกก่อนสิ ผมเสียทรงหมด'], feisty: ['เห้ย! ใครชน มาเคลียร์กันเลย 💢', 'ฮึ่ม! แถบเมนูนี่หาเรื่องกันชัดๆ 👊'] }[i.pers] || ['โอ๊ย! ชนกันเต็มๆ เลย 💫']);
    P.say(Array.isArray(line) ? pick(line) : line, 3200);
  }
  function targets(edge) {
    var out = [];
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el.id === 'fbLeftDrawer' || el.id === 'rwPetBub' || el.id === 'toast' || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
      var s = getComputedStyle(el); if (s.position !== 'fixed' || s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return;
      var r = el.getBoundingClientRect(); if (!r.width || !r.height || r.width > innerWidth * 0.7 || r.height > 220 || r.bottom < 0 || r.top > innerHeight) return;
      if (r.left < edge && r.right > 0) out.push({ el: el, dx: Math.max(0, innerWidth - r.right - 4) });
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
      var to = t.dx + 'px';
      var a = t.el.animate(calm ? [{ translate: '0px', scale: '1' }, { translate: to + ' 0px', scale: '1' }] : [
        { translate: '0px 0px', scale: '1 1', offset: 0 }, { translate: (t.dx * 0.25) + 'px -6px', scale: '.8 1.15', offset: 0.18 },
        { translate: (t.dx + 14) + 'px 0px', scale: '.68 1.28', offset: 0.48 }, { translate: (t.dx - 26) + 'px -14px', scale: '1.14 .9', offset: 0.7 },
        { translate: (t.dx + 4) + 'px 0px', scale: '.94 1.05', offset: 0.86 }, { translate: to + ' 0px', scale: '1 1', offset: 1 }
      ], { duration: calm ? 1 : 620, easing: 'ease-out', fill: 'forwards' });
      moved.push({ el: t.el, a: a, z: z, to: to });
    });
    thud(); try { navigator.vibrate && navigator.vibrate([0, 160, 35]); } catch (e) {}
    setTimeout(function () { if (isOpen) complain(); }, 650);
  }
  function back() {
    if (!isOpen) return; isOpen = false;
    moved.forEach(function (m) {
      var r = m.el.animate([{ translate: m.to + ' 0px' }, { translate: '-8px 0px', offset: 0.8 }, { translate: '0px 0px' }], { duration: 550, easing: 'cubic-bezier(.3,1.3,.5,1)' });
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
