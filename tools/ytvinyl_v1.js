/* v2.476 ลิงก์ YouTube ในโพสต์ → การ์ดแผ่นเสียง • เล่นด้วยเครื่องเล่นทางการของ YouTube (กฎ YouTube ห้ามซ่อนจอ) — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwYtV) return; window.__rwYtV = 1;
  function ytId(u) {
    try {
      var x = new URL(u), h = x.hostname.replace(/^(www|m|music)\./, ''), id = '';
      if (h === 'youtu.be') id = x.pathname.slice(1);
      else if (h === 'youtube.com') id = x.searchParams.get('v') || (/^\/(shorts|live)\/([^/?]+)/.exec(x.pathname) || [])[2] || '';
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : '';
    } catch (e) { return ''; }
  }
  function stop() {
    document.querySelectorAll('.rwYtBox').forEach(function (b) { b.remove(); });
    document.querySelectorAll('.rwYt.on').forEach(function (c) { c.classList.remove('on'); });
  }
  function dress(card) {
    var id = ytId(card.getAttribute('href')); if (!id || card.querySelector('.rwYtDeck')) return;
    card.classList.add('rwYt');
    var th = card.querySelector('.th'); if (th) th.remove();
    var deck = document.createElement('div'); deck.className = 'rwYtDeck';
    deck.innerHTML = '<span class="disc"><span style="background-image:url(https://i.ytimg.com/vi/' + id + '/mqdefault.jpg)"></span></span><i class="arm"></i><em>▶</em>';
    card.insertBefore(deck, card.firstChild);
  }
  function play(card) {
    var id = ytId(card.getAttribute('href')); if (!id) return;
    var was = card.classList.contains('on'); stop(); if (was) return;
    try { if (window.rwPlayer) window.rwPlayer.close(); } catch (e) {}
    var box = document.createElement('div'); box.className = 'rwYtBox';
    var f = document.createElement('iframe'); f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0';
    f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; f.title = 'YouTube';
    var x = document.createElement('button'); x.type = 'button'; x.textContent = '⏹ หยุดเพลง'; x.addEventListener('click', function (e) { e.stopPropagation(); stop(); });
    box.appendChild(f); box.appendChild(x); card.insertAdjacentElement('afterend', box); card.classList.add('on');
  }
  window.addEventListener('click', function (e) {
    var deck = e.target && e.target.closest && e.target.closest('.rwYtDeck'); if (!deck) return; /* แตะแผ่นเสียง = เล่น • แตะชื่อเพลง = เปิดใน YouTube */
    e.preventDefault(); e.stopImmediatePropagation(); play(deck.parentNode);
  }, true);
  setInterval(function () { if (!document.hidden) document.querySelectorAll('a.rwLpv').forEach(dress); }, 1000);
  var css = document.createElement('style'); css.id = 'rwYtCss';
  css.textContent = '.rwLpv.rwYt{display:flex;align-items:center;background:linear-gradient(135deg,#1b1630,#0d0c16)}.rwLpv.rwYt .bd{flex:1;min-width:0}' +
    '.rwYtDeck{position:relative;flex:none;width:104px;height:104px;display:flex;align-items:center;justify-content:center;cursor:pointer}' +
    '.rwYtDeck .disc{width:88px;height:88px;border-radius:99px;display:flex;align-items:center;justify-content:center;background:repeating-radial-gradient(circle,#0c0b12 0 2px,#262238 2px 3.5px);box-shadow:0 6px 18px rgba(0,0,0,.55)}.rwYtDeck .disc span{width:46px;height:46px;border-radius:99px;background:center/cover;border:2px solid #a78bfa}' +
    '.rwYtDeck .arm{position:absolute;top:8px;right:10px;width:3px;height:44px;border-radius:3px;background:linear-gradient(#e5e7eb,#94a3b8);transform-origin:50% 0;rotate:-18deg;transition:rotate .5s cubic-bezier(.3,1.5,.5,1)}.rwYtDeck .arm::after{content:"";position:absolute;bottom:-4px;left:-3px;width:9px;height:11px;border-radius:3px;background:#f472b6}' +
    '.rwYtDeck em{position:absolute;font-style:normal;font-size:12px;width:24px;height:24px;border-radius:99px;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.65);color:#fff}' +
    '.rwYt.on .disc{animation:rwYtSpin 3.2s linear infinite}.rwYt.on .arm{rotate:30deg}.rwYt.on .rwYtDeck em{opacity:0}@keyframes rwYtSpin{to{transform:rotate(360deg)}}' +
    '.rwYtBox{margin:6px 0 2px;border-radius:14px;overflow:hidden;background:#0d0c16;text-align:center}.rwYtBox iframe{display:block;width:100%;height:200px;border:0}.rwYtBox button{width:100%;min-height:34px;font-size:12px;font-weight:800;color:#f9a8d4}';
  document.head.appendChild(css);
})();
