/* v2.526 แชตทุกห้องเปิดมาเจอข้อความล่าสุดเสมอ และติดท้ายจนกว่าผู้ใช้จะเลื่อนขึ้นเอง
   (เดิมเลื่อนแบบ smooth + ขนาดข้อความประมาณ ทำให้ค้างกลางทาง) */
(function () {
  if (window.__rwStick) return; window.__rwStick = 1;
  var SEL = ['dmMessagesList', 'rwflBody', 'chatMessages', 'liveChatList'];
  var c = document.createElement('style'); c.id = 'rwStickCss';
  c.textContent = '#dmMessagesList [data-dm-msg],#rwflBody [data-dm-msg]{content-visibility:visible!important}#dmMessagesList,#rwflBody{overflow-anchor:none}';
  document.head.appendChild(c);
  function down(b) { var s = b.style.scrollBehavior; b.style.scrollBehavior = 'auto'; b.scrollTop = b.scrollHeight; b.style.scrollBehavior = s; }
  function arm(b) {
    if (!b || b.__stk) return; b.__stk = 1; b.__stick = true; var user = false;
    ['touchstart', 'pointerdown', 'wheel', 'keydown'].forEach(function (n) { b.addEventListener(n, function () { user = true; }, { passive: true }); });
    b.addEventListener('scroll', function () { if (user) b.__stick = b.scrollHeight - b.scrollTop - b.clientHeight < 60; });
    var fix = function () { if (b.__stick) down(b); };
    new MutationObserver(function () { fix(); requestAnimationFrame(fix); }).observe(b, { childList: true, subtree: true });
    if (window.ResizeObserver) new ResizeObserver(fix).observe(b);
    ['load', 'loadedmetadata'].forEach(function (k) { b.addEventListener(k, fix, true); });
    b.__toLatest = function () { b.__stick = true; user = false; down(b); requestAnimationFrame(function () { down(b); }); [150, 500, 1200].forEach(function (t) { setTimeout(fix, t); }); };
  }
  function scan() { SEL.forEach(function (id) { arm(document.getElementById(id)); }); }
  scan(); setInterval(scan, 3000);
  /* เปิดห้องใหม่หรือเราส่งข้อความ = กลับไปท้ายแชต */
  function latest() { SEL.forEach(function (id) { var b = document.getElementById(id); if (b && b.__toLatest) b.__toLatest(); }); }
  if (typeof openPrivateChat === 'function') { var op = openPrivateChat; openPrivateChat = function () { var r = op.apply(this, arguments); scan(); latest(); return r; }; window.openPrivateChat = openPrivateChat; }
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#btnSendDm,#btnDmStk,[data-rwfl-send],#btnSendChat')) setTimeout(latest, 30); }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target && /^(dmChatInput|chatInput)$/.test(e.target.id)) setTimeout(latest, 30); }, true);
  window.rwChatLatest = latest;
})();
