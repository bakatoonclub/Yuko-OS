/* v2.516 การ์ดเพื่อน (ไม่มีสตอรี่): คำทักหลากหลายจาก AI + สนามเล่นของน้องสองตัว • และโฉมใหม่ของตลาดสัตว์เลี้ยง — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwFcard) return; window.__rwFcard = 1;
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  /* ใช้เฉพาะเพศที่เจ้าของโปรไฟล์ระบุเอง ไม่เดาจากชื่อหรือรูป */
  function genderOf(uid) {
    var u = (state.users || []).find(function (x) { return x.id === uid; }); var g = (u && u.about && u.about.gender) || '';
    if (!g) { var p = (state.feedPosts || []).find(function (x) { return x.authorId === uid && x.authorGender; }); g = p ? p.authorGender : ''; }
    return g === 'หญิง' ? 'f' : g === 'ชาย' ? 'm' : '';
  }
  var POOL = {
    all: ['👋 หวัดดีจ้า', '💜 คิดถึงนะ', '📸 ลงสตอรี่หน่อยน้า', '🍜 กินข้าวยัง', '🌙 วันนี้เป็นไงบ้าง', '🎮 ว่างเล่นด้วยกันไหม', '🐾 น้องเราอยากเจอ', '☀️ สู้ๆ นะวันนี้', '🎵 ฟังเพลงนี้ยัง', '🧋 ชานมกันไหม', '✨ แวะมาส่งพลัง', '😴 อย่านอนดึกน้า'],
    f: ['🌸 หวัดดีคนสวย', '💐 วันนี้สดใสจังเลยเธอ', '🎀 ลงรูปสวยๆ หน่อยน้า'],
    m: ['😎 หวัดดีคนหล่อ', '💪 สู้ๆ นะพ่อคนเก่ง', '🕶️ ลงรูปเท่ๆ หน่อยสิ']
  };
  var aiPool = {};
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  function local(g) { var a = shuffle(POOL.all); return g ? [shuffle(POOL[g])[0]].concat(a.slice(0, 4)) : a.slice(0, 5); }
  async function phrases(g) {
    if (aiPool[g] && aiPool[g].length >= 5) return aiPool[g].splice(0, 5);
    if (!(window.rwAi && window.rwAi.avail())) return local(g);
    try {
      var who = g === 'f' ? 'ผู้หญิง' : g === 'm' ? 'ผู้ชาย' : 'ไม่ระบุเพศ (ใช้คำกลางๆ ห้ามใช้คำบ่งเพศ)';
      var r = await window.rwAi.chat([{ role: 'system', content: 'แต่งคำทักเพื่อนภาษาไทยน่ารัก สุภาพ หลากหลายอารมณ์ ยาวไม่เกิน 22 ตัวอักษร ขึ้นต้นด้วยอีโมจิ 1 ตัว ห้ามจีบแรง ห้ามเรื่องเพศ ห้ามล้อรูปร่าง ตอบเป็น JSON array ของข้อความ 10 ข้อเท่านั้น' }, { role: 'user', content: 'เพื่อนเป็น' + who + ' สุ่มชุด ' + Math.floor(Math.random() * 999) }]);
      var m = /\[[\s\S]*\]/.exec(String((r && r.text) || '')), list = m ? JSON.parse(m[0]) : [];
      aiPool[g] = list.filter(function (t) { return typeof t === 'string' && t.trim().length > 1 && t.length <= 40; });
      return aiPool[g].length >= 5 ? aiPool[g].splice(0, 5) : local(g);
    } catch (e) { return local(g); }
  }
  function chips(box, list) { box.innerHTML = list.map(function (t) { return '<button type="button" data-say="' + E(t) + '">' + E(t) + '</button>'; }).join('') + '<button type="button" class="rnd" data-rnd>🎲 คำใหม่</button>'; }
  async function pets(box, u) {
    var C = window.YukoCloud; if (!(C && C.ready && C.user && C.db && window.rwPetMini && u.cloudUid)) return;
    var get = async function (id) { try { var d = await C.db.collection('pets').doc(id).get(); return d.exists ? d.data() : null; } catch (e) { return null; } };
    try { if (window.rwPetCatLoad) await window.rwPetCatLoad(); } catch (e) {}
    var mine = await get(C.user.uid), theirs = await get(u.cloudUid); if (!box.isConnected || (!mine && !theirs)) return;
    var one = function (d, label, cls) { return '<div class="pet ' + cls + '">' + (d ? (window.rwPetMini(d) || '<span class="egg">🐾</span>') : '<span class="egg">🥚</span>') + '<small>' + E(d ? d.name : label) + '</small></div>'; };
    box.innerHTML = '<div class="yard">' + one(mine, 'น้องของเรา', 'a') + '<span class="hrt">💞</span>' + one(theirs, 'ยังไม่มีน้อง', 'b') + '</div>' + (theirs ? '<button type="button" class="go" data-play>🏡 พาน้องไปเล่นบ้านเขา</button>' : '');
    box.hidden = false;
  }
  function upgrade(card) {
    if (card.dataset.fc) return; card.dataset.fc = '1';
    var peek = card.closest('#rwPeek'), prof = card.querySelector('.pf'); if (!peek || !prof) return;
    var name = (card.querySelector('h3') || {}).textContent || '', u = (state.users || []).find(function (x) { return (x.displayName || x.username) === name; }); if (!u) return;
    var yard = document.createElement('div'); yard.className = 'yardBox'; yard.hidden = true;
    var hi = card.querySelector('.hi'); card.insertBefore(yard, hi || prof); pets(yard, u);
    yard.addEventListener('click', function (e) { if (!e.target.closest('[data-play]')) return; peek.remove(); if (window.rwPetView) window.rwPetView(u.cloudUid, u.displayName || u.username); });
    if (!hi) return; var g = genderOf(u.id); chips(hi, local(g)); phrases(g).then(function (l) { if (hi.isConnected) chips(hi, l); });
    hi.addEventListener('click', function (e) { var b = e.target.closest('[data-rnd]'); if (!b) return; e.stopPropagation(); b.textContent = '🎲 กำลังคิด…'; b.disabled = true; phrases(g).then(function (l) { if (hi.isConnected) chips(hi, l); }); });
  }
  new MutationObserver(function () { var c = document.querySelector('#rwPeek figure.empty'); if (c) upgrade(c); }).observe(document.body, { childList: true });

  var st = document.createElement('style'); st.id = 'rwFcardCss';
  st.textContent = '#rwPeek figure.empty{justify-content:safe center;overflow-y:auto;overflow-x:hidden;padding-top:16px;padding-bottom:16px}#rwPeek figure.empty>*{flex:none}#rwPeek figure.empty .aura{width:160px;height:160px}#rwPeek figure.empty .aura img{width:130px;height:130px}' +
    '#rwPeek .yardBox{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%}#rwPeek .yardBox[hidden]{display:none}#rwPeek .yard{display:flex;align-items:flex-end;justify-content:center;gap:6px;width:min(330px,100%);padding:8px 10px 10px;border-radius:26px;background:linear-gradient(180deg,rgba(125,211,252,.16),rgba(52,211,153,.22));border:1px solid rgba(255,255,255,.2);box-shadow:inset 0 -14px 22px rgba(52,211,153,.25)}#rwPeek .yard .pet{display:flex;flex-direction:column;align-items:center;min-width:96px;animation:rwFcHop 1.8s ease-in-out infinite}#rwPeek .yard .pet.b{animation-delay:.9s}#rwPeek .yard small{font-size:11px;font-weight:800;color:#fff}#rwPeek .yard .egg{font-size:46px;line-height:92px}#rwPeek .yard .hrt{font-size:24px;margin-bottom:44px;animation:rwFcBeat 1.1s ease-in-out infinite}@keyframes rwFcHop{40%{transform:translateY(-9px) rotate(-3deg)}60%{transform:translateY(-9px) rotate(3deg)}}@keyframes rwFcBeat{50%{transform:scale(1.35)}}' +
    '#rwPeek .yardBox .go{padding:9px 18px;border-radius:99px;font-size:13px;font-weight:900;color:#06281c;background:linear-gradient(135deg,#a7f3d0,#67e8f9);box-shadow:0 8px 20px -8px #34d399}#rwPeek .empty .hi button{animation:rwFcPop .35s cubic-bezier(.2,1.6,.4,1) backwards}#rwPeek .empty .hi button:nth-child(2){animation-delay:.05s}#rwPeek .empty .hi button:nth-child(3){animation-delay:.1s}#rwPeek .empty .hi button:nth-child(4){animation-delay:.15s}#rwPeek .empty .hi button:nth-child(5){animation-delay:.2s}@keyframes rwFcPop{from{transform:scale(.6);opacity:0}}#rwPeek .empty .hi .rnd{border-style:dashed;background:transparent}' +
    /* ตลาดสัตว์เลี้ยง: โทนและลูกเล่นเดียวกับการ์ดเพื่อน */
    'html #rwMk .mkc{border:2px solid transparent!important;background:radial-gradient(420px 220px at 15% 0,rgba(167,139,250,.35),transparent 70%) padding-box,radial-gradient(380px 260px at 100% 100%,rgba(244,114,182,.24),transparent 70%) padding-box,linear-gradient(#0f0c1c,#0f0c1c) padding-box,linear-gradient(150deg,#34d399,#a78bfa 45%,#f472b6 75%,#fbbf24) border-box!important;border-radius:32px 32px 0 0!important;box-shadow:0 0 40px -6px rgba(167,139,250,.65)!important}@media(min-width:640px){html #rwMk .mkc{border-radius:32px!important}}' +
    'html #rwMk .mkh b{background:linear-gradient(90deg,#a5f3fc,#c4b5fd,#f9a8d4,#a5f3fc);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:rwFcShine 6s linear infinite}@keyframes rwFcShine{to{background-position:300% 0}}html #rwMk .mkco{border-radius:99px;padding:5px 12px;background:linear-gradient(135deg,#fde68a,#f59e0b);color:#1c1203;font-weight:900}' +
    'html #rwMk .mkt button{border-radius:99px!important;border:1px solid rgba(196,181,253,.3)!important;transition:transform .15s}html #rwMk .mkt button.a{background:linear-gradient(135deg,#8b5cf6,#ec4899)!important;color:#fff!important;box-shadow:0 6px 18px -6px #ec4899}' +
    'html #rwMk .mki{border-radius:24px!important;border:1px solid rgba(196,181,253,.28)!important;background:linear-gradient(165deg,rgba(139,92,246,.2),rgba(236,72,153,.08) 60%,rgba(255,255,255,.04))!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 12px 22px -16px #000;transition:transform .18s cubic-bezier(.2,1.6,.4,1),box-shadow .18s}html #rwMk .mki:hover{transform:translateY(-3px);box-shadow:0 0 22px -4px rgba(236,72,153,.7)}html #rwMk .mki:active{transform:scale(.94)}html #rwMk .mki .ic{display:inline-block;filter:drop-shadow(0 6px 8px rgba(0,0,0,.45));animation:rwFcFloat 3.4s ease-in-out infinite}html #rwMk .mki:nth-child(2n) .ic{animation-delay:1.1s}html #rwMk .mki:nth-child(3n) .ic{animation-delay:2.2s}@keyframes rwFcFloat{50%{transform:translateY(-5px) rotate(4deg)}}' +
    'html.rw-lite #rwPeek .pet,html.rw-lite #rwPeek .hrt,html.rw-lite #rwMk .ic,html.rw-lite #rwMk .mkh b{animation:none!important}@media(prefers-reduced-motion:reduce){#rwPeek .pet,#rwPeek .hrt,#rwPeek .hi button,#rwMk .ic,#rwMk .mkh b{animation:none!important}}';
  document.head.appendChild(st);
})();
