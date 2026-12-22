/* v2.572 แชตส่วนตัวบนมือถือ/แท็บเล็ตแนวตั้ง: หน้าต่างยืดหดเองตามพื้นที่ที่มองเห็นจริง (แป้นพิมพ์ แถบเพลง แถบแจ้งเตือน แถบเมนู) ปุ่มลอยและน้องไม่ทับแชต
   แถบใหม่ที่ติดขอบบน/ล่างไม่ต้องลงทะเบียน: ตรวจจากสิ่งที่วาดทับจริง • ตรวจ: tools/typing_check.js */
(function () {
  if (window.rwChatFit) return;
  var m = document.getElementById('privateChatModal'); if (!m) return; var last = '', small = function () { return innerWidth < 768; };
  var open = function () { return !m.classList.contains('hidden') && !m.closest('#rwMw'); };
  /* แถบกว้างเกินครึ่งจอที่ทับขอบบน/ล่างของแชต → เว้นที่ให้ */
  function insets(T, B) {
    var t = 0, b = 0, z = parseInt(getComputedStyle(m).zIndex, 10) || 0; [].forEach.call(document.body.children, function (e) {
      if (e === m || /^(SCRIPT|STYLE|CANVAS)$/.test(e.tagName) || e.id === 'rwDmSheet' || e.getAttribute('role') === 'dialog') return; var s = getComputedStyle(e); if (s.position !== 'fixed' || s.display === 'none' || s.visibility === 'hidden' || +s.opacity < .1 || s.pointerEvents === 'none' || (parseInt(s.zIndex, 10) || 0) <= z) return;
      var r = e.getBoundingClientRect(); if (r.width < innerWidth * .5 || r.height < 24 || r.height > 170 || r.bottom <= T || r.top >= B) return; if ((r.top + r.bottom) / 2 > (T + B) / 2) b = Math.max(b, B - r.top); else t = Math.max(t, r.bottom - T);
    }); return [Math.min(t, 170), Math.min(b, 170)];
  }
  function fit() {
    document.body.classList.toggle('rwDmOpen', open() && small()); if (!open() || !small()) { if (last) { last = ''; ['top', 'bottom', 'height', 'padding'].forEach(function (k) { m.style.removeProperty(k); }); } return; }
    var v = window.visualViewport, zoom = v && v.scale > 1.05, T = v && !zoom ? v.offsetTop : 0, H = v && !zoom ? v.height : innerHeight, kb = innerHeight - H > 120, i = insets(T, T + H), sig = [Math.round(T), Math.round(H), i[0] | 0, i[1] | 0].join(); if (sig === last) return; last = sig;
    var l = document.getElementById('dmMessagesList'), end = l && l.scrollHeight - l.scrollTop - l.clientHeight < 80, g = kb ? 4 : 8; m.style.top = T + 'px'; m.style.bottom = 'auto'; m.style.height = H + 'px'; m.style.setProperty('padding', (i[0] ? i[0] + 6 + 'px' : 'calc(env(safe-area-inset-top,0px) + ' + g + 'px)') + ' ' + g + 'px ' + (i[1] ? i[1] + 6 + 'px' : kb ? g + 'px' : 'calc(env(safe-area-inset-bottom,0px) + ' + g + 'px)'), 'important'); /* ความสูงที่ผู้ใช้ลากตั้งไว้ (--dmh) ยังใช้อยู่ แค่ไม่ให้เกินพื้นที่ที่เหลือ */ if (end) requestAnimationFrame(function () { l.scrollTop = l.scrollHeight; });
  }
  if (window.visualViewport) ['resize', 'scroll'].forEach(function (k) { visualViewport.addEventListener(k, fit); }); window.addEventListener('resize', fit); new MutationObserver(fit).observe(m, { attributes: true, attributeFilter: ['class'] }); setInterval(fit, 400);
  var c = document.createElement('style'); c.id = 'rwChatFitCss'; c.textContent = '@media(max-width:767px){#privateChatModal>div{border-radius:26px}#privateChatModal #dmMessagesList{flex:1 1 0;min-height:0}#privateChatModal :is(#btnSendDm,#btnToggleDmSticker,#btnPickDmImg){flex:none}}body.rwDmOpen :is(#rwPet,#rwPetBub,#rwPl,#rwPl2,#rwPlDuel,#rwPlPk,#rwPlRel,#rwWcOrb,#rwQOrb,#rwFcBtn,#rwEvBub,#rwPsDisc,#rwQtO,#rwFanD,#rwShFab){visibility:hidden!important}'; document.head.appendChild(c);
  window.rwChatFit = { fit: fit };
})();
