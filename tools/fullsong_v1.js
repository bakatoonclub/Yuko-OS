/* v2.533 ฟังเพลงตรงไหนก็ได้ มีปุ่ม “🎧 ฟังเต็มเพลง” เปิดเครื่องเล่นแบบเต็มเพลง (ตัดช่วง so_/du_ ออก) */
(function () {
  if (window.__rwFull) return; window.__rwFull = 1;
  var $ = function (id) { return document.getElementById(id); };
  var CUT = /\/so_[\d.]+,du_[\d.]+\//;
  var full = function (u) { return String(u || '').replace(CUT, '/'); };
  var css = document.createElement('style'); css.id = 'rwFullCss';
  css.textContent = '.rwFull{display:inline-flex;align-items:center;gap:6px;margin-top:8px;padding:7px 14px;border-radius:99px;font-size:12px;font-weight:900;color:#1c1203;background:linear-gradient(90deg,#fde68a,#f59e0b);box-shadow:0 4px 14px -4px rgba(245,158,11,.7);position:relative;z-index:3}.rwFull:active{scale:.94}#svMusic+.rwFull,.rwFull.sv{margin-left:8px;vertical-align:middle}#rwMplay .card .rwFull{width:100%;justify-content:center}';
  document.head.appendChild(css);
  function mk(url, title, cls) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'rwFull' + (cls ? ' ' + cls : ''); b.textContent = '🎧 ฟังเต็มเพลง'; b.dataset.u = full(url); b.dataset.t = title || '';
    return b;
  }
  function paint() {
    var tag = $('svMusic'), sv = $('svFull');
    if (tag && tag.dataset.u) { if (!sv || sv.dataset.u !== full(tag.dataset.u)) { if (sv) sv.remove(); var b = mk(tag.dataset.u, tag.dataset.t, 'sv'); b.id = 'svFull'; tag.parentNode.insertBefore(b, tag.nextSibling); } } else if (sv) sv.remove();
    document.querySelectorAll('.rwBox').forEach(function (bx) {
      var c = bx.previousElementSibling, u = c && c.getAttribute && c.getAttribute('data-mc'); if (!u || !CUT.test(u) || bx.querySelector('.rwFull,.gx')) return;
      bx.appendChild(mk(u, String(c.textContent || '').replace(/^[▶❚\s]*🎵\s*/, '')));
    });
    ['rwMplay', 'rwPsSheet'].forEach(function (id) {
      var s = $(id); if (!s) return; var u = s.dataset.url || '', old = s.querySelector('.rwFull'), host = id === 'rwMplay' ? s.querySelector('.card') : s.querySelector('.act');
      if (!CUT.test(u)) { if (old) old.remove(); return; }
      if (host && (!old || old.dataset.u !== full(u))) { if (old) old.remove(); host.appendChild(mk(u, s.dataset.title)); }
    });
  }
  setInterval(function () { if (!document.hidden) try { paint(); } catch (e) {} }, 700);
  window.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('.rwFull'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation();
    var sheet = $('rwPsSheet'); if (sheet) sheet.remove();
    if (b.id === 'svFull') { var c = $('btnCloseStoryViewer') || $('svClose'); if (c) c.click(); }
    var box = b.closest('.rwBox'); if (box) box.querySelectorAll('audio').forEach(function (a) { a.pause(); });
    var m = $('rwMplay'); if (m) delete m.dataset.url; b.remove();
    if (window.rwPlayer) window.rwPlayer.open(b.dataset.u, b.dataset.t);
  }, true);
})();
