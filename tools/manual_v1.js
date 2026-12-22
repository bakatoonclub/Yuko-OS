/* v2.532 คู่มือการใช้งาน: แบบสรุป (อ่านจบใน 1 นาที) + แบบละเอียด (ค้นหาได้ มีปุ่มลองเลย)
   ฟีเจอร์ใหม่: เติมหัวข้อใน TOPICS หรือเรียก window.rwManualAdd({id,ic,t,s,d:[...],go}) */
(function () {
  if (window.__rwGuideOn) return; window.__rwGuideOn = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var tabGo = function (t) { return function () { if (typeof switchTab === 'function') switchTab(t); }; };
  /* ic, หัวข้อ, สรุป 1 บรรทัด, ขั้นตอนละเอียด, ปุ่มลองเลย */
  var TOPICS = [
    { id: 'feed', ic: '📰', t: 'ฟีดและโพสต์', s: 'เขียนโพสต์ด้านบนของฟีด แนบรูป คลิป เพลง แล้วกดโพสต์', d: ['แตะช่อง “คุณกำลังคิดอะไรอยู่” แล้วพิมพ์ข้อความ', 'ปุ่มรูป = รูป/คลิป • 🎵 = ใส่เพลง • ป้าย = แท็กเพื่อน', '⋯ ที่โพสต์ของเรา = แก้ไขหรือลบ', '🔖 บันทึกโพสต์ไว้ดูทีหลังได้'], go: tabGo('home') },
    { id: 'cmt', ic: '💬', t: 'คอมเมนต์ สติกเกอร์ และมีม', s: 'คอมเมนต์ใต้โพสต์ ส่งสติกเกอร์ของตัวเองหรือมีมได้', d: ['พิมพ์ในช่องใต้โพสต์แล้วกดส่ง • 📷 แนบรูป • 😊 สติกเกอร์อีโมจิ', '🖼️ = คลังสติกเกอร์ของฉัน กด ＋ เพิ่มรูปมีมเองได้ (GIF ขยับได้)', 'แตะสติกเกอร์ของเพื่อนค้างไว้ เพื่อเก็บเข้าคลังของเรา', 'พิมพ์คำที่ตรงกับมีมในคลังระบบ มีมจะลอยขึ้นมาให้แตะส่ง', 'โพสต์โชว์คอมเมนต์ 5 อันล่าสุด กด “ดูทั้งหมด” เพื่อดูครบ'], go: tabGo('home') },
    { id: 'story', ic: '📸', t: 'สตอรี่', s: 'แชร์รูปหรือคลิปสั้น ใช้สองนิ้วย่อขยายรูปได้', d: ['กดเพิ่มสตอรี่ที่แถบด้านบนฟีด', 'สองนิ้ว = ย่อ ขยาย หมุน • หนึ่งนิ้ว = ลาก • แตะสองครั้ง = กลับค่าเดิม', '🧩 จัดรูป = วางหลายรูป ใส่กรอบ ฟิลเตอร์', 'Aa ข้อความ / สติกเกอร์ / เพลง แล้วกดแชร์'], go: function () { if (typeof openStoryEditor === 'function') openStoryEditor(); } },
    { id: 'chat', ic: '💌', t: 'แชตกับเพื่อน', s: 'แชตส่วนตัว ส่งรูป เสียง สติกเกอร์ โทรได้', d: ['ไปที่แท็บแชต แล้วแตะชื่อเพื่อน จะเปิดที่ข้อความล่าสุด', 'กดค้างข้อความ = รีแอค แก้ไข คัดลอก ลบ', '🖼️ ส่งสติกเกอร์จากคลังของเรา', 'โทรเสียง/วิดีโอได้กับคนที่เป็นเพื่อนกันแล้ว'], go: tabGo('friends-chat') },
    { id: 'noti', ic: '🔔', t: 'การแจ้งเตือน', s: 'แตะแจ้งเตือนเพื่อไปที่โพสต์หรือคนนั้นทันที', d: ['แยกหมวด: คำขอเพื่อน แท็ก/คอมเมนต์ จากเพื่อน จากระบบ', 'แตะแจ้งเตือนคอมเมนต์หรือถูกใจ จะพาไปที่โพสต์นั้น', 'กด “อ่านทั้งหมด” เพื่อเคลียร์ • ⚙️ ตั้งค่าการแจ้งเตือน'], go: function () { var b = document.querySelector('[data-tab="notifications"],#btnOpenNotif,#btnNotifications'); if (b) b.click(); } },
    { id: 'pet', ic: '🐾', t: 'น้องสัตว์เลี้ยง', s: 'แตะน้อง 2 ครั้งหรือกดค้าง = เมนูรวมของน้อง', d: ['แตะ 1 ครั้ง = จิ้มเล่น • 2 ครั้ง/กดค้าง = เมนูรวม • 3 ครั้ง = สถานะ', 'ให้อาหาร เล่น ให้ยา และเปลี่ยนนิสัยได้ในเมนูรวม', '💬 คุยกับน้อง น้องจะค่อย ๆ จำเรื่องของเรา', 'เปิดเมนูย่อยแล้วกดปิด จะกลับมาที่เมนูรวมเอง', 'เปิด/ปิดน้องได้ที่เมนู › เอฟเฟกต์ › สัตว์เลี้ยง'], go: function () { if (window.rwPetHub) window.rwPetHub(); } },
    { id: 'play', ic: '🎮', t: 'ลานเล่นกับน้อง', s: 'ดูแลครบ 3 อย่างต่อวันรับ 5 RW และส่งน้องออกสำรวจ', d: ['ลูบหัว อาบน้ำ เล่นบอล จับดาว ร้องเพลง ฝึกท่า งีบพัก', 'สำรวจ 30 นาที / 2 ชม. / 8 ชม. ได้ RW สูงสุด 30 ต่อวัน', 'ช่องน้อง 5 ตัว: ตัวหลัก 1 + สำรอง แตะตัวสำรองเพื่อตั้งเป็นตัวหลัก', 'ชุดของน้องแต่ละตัวเก็บแยกกัน ไม่หาย', 'กดค้างแล้วลากของหรือน้องไปวางในช่องได้ ช่องที่วางได้จะเรืองเขียว'], go: function () { if (window.rwPetPlay) window.rwPetPlay(); } },
    { id: 'bag', ic: '🛍️', t: 'กระเป๋า ตลาด และ RW', s: 'RW เป็นเหรียญในเกม ได้จากการใช้งาน ใช้ซื้อของให้น้อง', d: ['อยู่ในแอปใช้งานจริงทุก 10 นาที +1 RW (สูงสุด 30 ต่อวัน)', 'เช็กอินรายวันและภารกิจได้ RW เพิ่ม', '🎒 กระเป๋า: ใส่ชุด ใช้ของ ตีบวกชุด (ได้ผลแน่นอน)', 'สเตตัสมาจากของที่สวม เท่ากันทุกคน'], go: function () { if (window.rwPetBag) window.rwPetBag(); } },
    { id: 'quest', ic: '📜', t: 'ภารกิจรายวัน', s: 'ทำภารกิจสั้น ๆ รับ RW ทุกวัน', d: ['เปิดจากเมนู หรือปุ่มม้วนกระดาษที่ลอยอยู่', 'ภารกิจเปลี่ยนทุกวัน ทำครบมีโบนัส'], go: function () { if (window.rwQuest) window.rwQuest.open(); } },
    { id: 'music', ic: '🎧', t: 'เพลง', s: 'ฟังคลังเพลง ใส่เพลงในโพสต์ สตอรี่ และโปรไฟล์', d: ['เมนู › ฟังเพลง ค้นหาชื่อ ศิลปิน หรือเนื้อเพลงได้', 'แตะกล่องเพลงในโพสต์เพื่อฟัง เลื่อนเลือกช่วงได้', 'ตั้งเพลงโปรไฟล์ แผ่นเสียงลอยลากย้ายได้', 'พบเพลงละเมิดลิขสิทธิ์ กด ⚖️ แจ้งได้ในเครื่องเล่น'], go: function () { if (window.rwPlayer) window.rwPlayer.open(); } },
    { id: 'safe', ic: '🛡️', t: 'ความปลอดภัยและความเป็นส่วนตัว', s: 'เลือกว่าใครเห็นได้ รายงานหรือบล็อกได้', d: ['ตอนโพสต์เลือกได้ว่าใครเห็น', 'กด 🚩 หรือ ⋯ เพื่อรายงานเนื้อหาที่ไม่เหมาะสม', 'ไม่ต้องบอกรหัสผ่านใคร ทีมงานจะไม่ขอ'], go: tabGo('settings') },
    { id: 'app', ic: '📱', t: 'ติดตั้งเป็นแอปและใช้บนคอม', s: 'เพิ่มลงหน้าจอโฮม บนคอมเมนูอยู่ที่โลโก้ลอย', d: ['iPhone/iPad: Safari › ปุ่มแชร์ › เพิ่มไปยังหน้าจอโฮม', 'Android: เมนูเบราว์เซอร์ › ติดตั้งแอป', 'คอม: กด ▾ ที่โลโก้ RealWorld ลอย หรือกดปุ่ม M'] },
    { id: 'help', ic: '💡', t: 'เจอปัญหา', s: 'แจ้งบั๊กหรือเสนอฟีเจอร์ได้จากเมนูช่วยเหลือ', d: ['เมนู › ช่วยเหลือ & อัปเดต › เสนอฟีเจอร์ / แจ้งบั๊ก', 'บอกว่ากดอะไรก่อนเจอปัญหา จะแก้ได้เร็วขึ้น', 'กด “ตรวจสอบอัปเดต” ให้ได้เวอร์ชันล่าสุด'], go: function () { var b = document.querySelector('[data-ld-action="feedback"]'); if (b) b.click(); } }
  ];
  window.rwManualAdd = function (t) { if (t && t.id && !TOPICS.some(function (x) { return x.id === t.id; })) TOPICS.push(t); };
  var css = document.createElement('style'); css.id = 'rwGuideCss';
  css.textContent = '#rwGuide{position:fixed;inset:0;z-index:9765;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,23,.82);color:#fff}@media(min-width:640px){#rwGuide{align-items:center}}#rwGuide .sh{width:100%;max-width:560px;height:min(92dvh,820px);display:flex;flex-direction:column;border-radius:28px 28px 0 0;background:linear-gradient(175deg,#1e1b4b,#0b0a14 45%);border:1px solid rgba(165,180,252,.3);animation:rwGuideUp .35s cubic-bezier(.2,1.2,.4,1)}@media(min-width:640px){#rwGuide .sh{border-radius:28px}}@keyframes rwGuideUp{from{transform:translateY(40px);opacity:0}}'
    + '#rwGuide .hd{display:flex;align-items:center;gap:8px;padding:14px 14px 8px}#rwGuide .hd b{flex:1;font-size:17px}#rwGuide .hd button{width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.1)}#rwGuide .tb{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:0 14px;padding:4px;border-radius:99px;background:rgba(255,255,255,.07)}#rwGuide .tb button{padding:8px;border-radius:99px;font-size:13px;font-weight:800}#rwGuide .tb button.a{background:linear-gradient(135deg,#6366f1,#ec4899)}'
    + '#rwGuide input{margin:8px 14px 0;background:#0f0d18;border:1px solid rgba(255,255,255,.14);border-radius:99px;padding:9px 15px;color:#fff;font-size:16px}#rwGuide .bd{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:10px 14px max(env(safe-area-inset-bottom),16px)}'
    + '#rwGuide .q{display:flex;gap:11px;align-items:flex-start;width:100%;text-align:left;padding:11px;border-radius:18px;background:rgba(255,255,255,.05);margin-bottom:7px;animation:rwGuideIn .3s ease-out both}@keyframes rwGuideIn{from{opacity:0;transform:translateY(10px)}}#rwGuide .i{flex:none;width:40px;height:40px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:21px;background:rgba(99,102,241,.25)}#rwGuide .q b{display:block;font-size:13.5px}#rwGuide .q small{display:block;font-size:12px;color:#c7d2fe;line-height:1.5}'
    + '#rwGuide details{border-radius:18px;background:rgba(255,255,255,.05);margin-bottom:8px;border:1px solid rgba(255,255,255,.08)}#rwGuide summary{display:flex;gap:11px;align-items:center;padding:11px;cursor:pointer;list-style:none;font-weight:800;font-size:14px}#rwGuide summary::-webkit-details-marker{display:none}#rwGuide summary::after{content:"▾";margin-left:auto;color:#a5b4fc;transition:rotate .25s}#rwGuide details[open] summary::after{rotate:180deg}#rwGuide ol{margin:0;padding:0 14px 10px 30px;list-style:decimal;font-size:13px;line-height:1.7;color:#e2e8f0;animation:rwGuideIn .3s both}#rwGuide .go{margin:0 14px 12px;padding:8px 16px;border-radius:99px;font-size:12px;font-weight:900;background:linear-gradient(135deg,#10b981,#06b6d4)}#rwGuide .vo{width:100%;padding:11px;border-radius:16px;font-size:12.5px;font-weight:800;background:rgba(255,255,255,.07);margin-top:4px}';
  document.head.appendChild(css);
  var el = null, tab = 'sum', q = '';
  function body() {
    var k = q.trim().toLowerCase(), list = TOPICS.filter(function (x) { return !k || (x.t + ' ' + x.s + ' ' + x.d.join(' ')).toLowerCase().indexOf(k) >= 0; });
    var off = false; try { off = localStorage.getItem('rw_pv_off') === '1'; } catch (e) {}
    var h = list.map(function (x, i) {
      if (tab === 'sum') return '<button type="button" class="q" data-m="more" data-id="' + x.id + '" style="animation-delay:' + Math.min(i, 10) * 30 + 'ms"><span class="i">' + x.ic + '</span><span><b>' + E(x.t) + '</b><small>' + E(x.s) + '</small></span></button>';
      return '<details data-id="' + x.id + '"' + (k || x.open ? ' open' : '') + '><summary><span class="i">' + x.ic + '</span>' + E(x.t) + '</summary><ol>' + x.d.map(function (s) { return '<li>' + E(s) + '</li>'; }).join('') + '</ol>' + (x.go ? '<button type="button" class="go" data-m="go" data-id="' + x.id + '">ลองเลย ›</button>' : '') + '</details>';
    }).join('');
    return (h || '<p style="text-align:center;color:#94a3b8;font-size:12px;padding:24px">ไม่พบหัวข้อที่ค้นหา</p>') + '<button type="button" class="vo" data-m="voice">' + (off ? '🔇 เสียงพากย์น้อง: ปิดอยู่ (แตะเพื่อเปิด)' : '🔊 เสียงพากย์น้อง: เปิดอยู่ (แตะเพื่อปิด)') + '</button>';
  }
  function draw() { if (!el) return; el.querySelectorAll('.tb button').forEach(function (b) { b.classList.toggle('a', b.dataset.id === tab); }); el.querySelector('.bd').innerHTML = body(); }
  function close() { if (el) el.remove(); el = null; }
  function open(mode) {
    close(); tab = mode === 'full' ? 'full' : 'sum'; q = ''; el = document.createElement('div'); el.id = 'rwGuide';
    el.innerHTML = '<div class="sh"><div class="hd"><b>📖 คู่มือการใช้งาน</b><button type="button" data-m="x" aria-label="ปิด">✕</button></div><div class="tb"><button type="button" data-m="tab" data-id="sum">⚡ สรุป</button><button type="button" data-m="tab" data-id="full">📚 ละเอียด</button></div><input type="search" placeholder="ค้นหาในคู่มือ เช่น สติกเกอร์ น้อง เพลง"><div class="bd"></div></div>';
    document.body.appendChild(el); draw();
    el.querySelector('input').addEventListener('input', function (e) { q = e.target.value; draw(); });
    el.addEventListener('click', function (e) {
      if (e.target === el) return close(); var b = e.target.closest('[data-m]'); if (!b) return; var k = b.dataset.m, id = b.dataset.id, t = TOPICS.filter(function (x) { return x.id === id; })[0];
      if (k === 'x') close(); else if (k === 'tab') { tab = id; draw(); el.querySelector('.bd').scrollTop = 0; }
      else if (k === 'more') { tab = 'full'; TOPICS.forEach(function (x) { x.open = x.id === id; }); draw(); var d = el.querySelector('details[data-id="' + id + '"]'); if (d) d.scrollIntoView({ block: 'start' }); TOPICS.forEach(function (x) { x.open = false; }); }
      else if (k === 'go' && t && t.go) { close(); setTimeout(t.go, 60); }
      else if (k === 'voice') { try { localStorage.setItem('rw_pv_off', localStorage.getItem('rw_pv_off') === '1' ? '0' : '1'); } catch (er) {} draw(); }
    });
  }
  window.rwManual = open;
  /* ปุ่มในเมนู: ลิ้นชักมือถือ • แท็บเมนู • (คอม) เมนูลอยอ่านจากแถบ nav */
  var shut = function () { var x = $('btnCloseLeftDrawer'); if (x) x.click(); };
  function place() {
    var acc = $('ldAccHelp');
    if (acc && !$('ldManual')) { var b = document.createElement('button'); b.type = 'button'; b.id = 'ldManual'; b.className = 'w-full text-left px-3 py-2.5 rounded-xl bg-[#242526] hover:bg-[#3a3b3c] text-xs font-semibold text-slate-200'; b.textContent = '📖 คู่มือการใช้งาน'; b.onclick = function () { shut(); open(); }; acc.insertBefore(b, acc.firstChild); }
    var fb = document.querySelector('[data-menu-go="feedback"]');
    if (fb && !$('menuManual')) { var m = document.createElement('button'); m.type = 'button'; m.id = 'menuManual'; m.className = fb.className; m.setAttribute('data-menu-label', 'คู่มือการใช้งาน'); m.innerHTML = '<span class="w-5 text-center shrink-0">📖</span>คู่มือการใช้งาน'; m.onclick = function () { open(); }; fb.parentNode.insertBefore(m, fb); }
  }
  place(); setTimeout(place, 2500);
})();
