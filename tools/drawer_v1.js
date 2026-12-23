/* v2.466 เมนูซ้ายจัดระเบียบใหม่: "วันนี้" ขึ้นก่อน • ไอคอนเล็ก 4 ช่อง • เมนูเจ้าของ (คลังเพลง) — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwDrw) return; window.__rwDrw = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var wrap = $('fbLeftDrawer'), panel = $('fbLeftDrawerPanel'); if (!wrap || !panel) return;
  var grid = panel.querySelector('.grid.grid-cols-3'); if (!grid) return;
  var now = document.createElement('div'); now.id = 'ldNow'; grid.parentNode.insertBefore(now, grid);
  var own = document.createElement('div'); own.id = 'ldOwner'; grid.parentNode.insertBefore(own, grid.nextSibling);
  var shut = function () { var x = $('btnCloseLeftDrawer'); if (x) x.click(); };

  function tile(id, ic, label) { var b = document.createElement('button'); b.type = 'button'; b.id = id; b.innerHTML = '<div class="text-lg">' + ic + '</div><div class="text-xs">' + label + '</div>'; return b; }
  var music = tile('ldMusic', '🎧', 'ฟังเพลง'); music.addEventListener('click', function () { shut(); window.rwPlayer.open(); });
  grid.insertBefore(music, grid.querySelector('[data-ld-action="qr"]'));

  function rows() {
    var out = [];
    try { ((window.rwEvGifts && window.rwEvGifts()) || []).forEach(function (g) { if (!g.me && (!g.to || g.to > Date.now())) out.push(['ev', '🎁', 'ของขวัญจาก ' + g.ev, 'กดรับได้', 1]); }); } catch (e) {}
    try {
      var Q = window.rwQuest; if (Q) {
        var n = Q.ready() || 0, a = Q.event && Q.event();
        if (a) out.push(['adv', a.ic || '🗺️', a.n, 'กิจกรรมวันนี้', 0]);
        out.push(['quest', '📜', 'ภารกิจรายวัน', n ? 'มีรางวัลรอรับ ' + n : 'ดูความคืบหน้า', n]);
      }
    } catch (e) {}
    return out;
  }
  var sig = '';
  function paint() {
    var C = window.YukoCloud, isOwner = !!(C && C.myRole === 'owner'), isEd = !isOwner && !!window.rwMusicEditor, isVo = !isOwner && !!window.rwCanVoiceStudio?.(), r = rows(), s = JSON.stringify([r, isOwner, isEd, isVo]);
    if (s === sig) return; sig = s;
    now.innerHTML = r.length ? '<div class="h">วันนี้</div>' + r.map(function (x) { return '<button type="button" data-now="' + x[0] + '"' + (x[4] ? ' class="hot"' : '') + '><i>' + x[1] + '</i><span><b>' + E(x[2]) + '</b><small>' + E(x[3]) + '</small></span><em>›</em></button>'; }).join('') : '';
    var voBtn = (window.rwRealTake?.can() ? '<button type="button" data-own="rtk"><i><img src="icons/realtake.svg" alt=""></i><span><b>RealTake Studio Pro</b><small>อัดเสียงและมิกซ์หลายแทร็ก</small></span><em>›</em></button>' : '') + '<button type="button" data-own="voice"><i>🎙️</i><span><b>สตูดิโอ RealWorld</b><small>เสียงพากย์ ตัวละคร และงานของทีม</small></span><em>›</em></button>';
    own.innerHTML = isVo && !isEd ? '<div class="h">🎙️ ทีมพากย์</div>' + voBtn : isEd ? '<div class="h">🎼 ทีมงาน</div><button type="button" data-own="add"><i>➕</i><span><b>ลงเพลง OFFICIAL</b><small>ส่งแล้วรอเจ้าของอนุมัติก่อนเผยแพร่</small></span><em>›</em></button>' + voBtn : isOwner ? voBtn + '<button type="button" data-own="grant"><i>🔑</i><span><b>ให้สิทธิ์ลงเพลง</b><small>เลือกสมาชิกคนไหนก็ได้</small></span><em>›</em></button><div class="h">👑 เฉพาะเจ้าของ</div><button type="button" data-own="add"><i>➕</i><span><b>ลงเพลง OFFICIAL</b><small>MP3 • WAV • FLAC ใช้ได้ทั้งระบบ</small></span><em>›</em></button><button type="button" data-own="lib"><i>🎼</i><span><b>จัดการคลังเพลง</b><small>กรองตามสิทธิ์ ซ่อน ลบทีเดียว</small></span><em>›</em></button>' : '';
  }
  now.addEventListener('click', function (e) {
    var b = e.target.closest('[data-now]'); if (!b) return; var k = b.dataset.now; shut();
    if (k === 'ev' && window.rwEvOpen) window.rwEvOpen(); else if (k === 'adv') window.rwQuest.openAdv(); else window.rwQuest.open();
  });
  own.addEventListener('click', function (e) {
    var b = e.target.closest('[data-own]'); if (!b) return; shut();
    if (b.dataset.own === 'rtk') window.rwRealTake.open(); else if (b.dataset.own === 'voice') window.rwStudio(); else if (b.dataset.own === 'add') window.rwSongEditor(null, function () { window.rwPlayer.open(); }); else if (b.dataset.own === 'grant') window.rwMusicGrants(); else window.rwMusicManage();
  });
  new MutationObserver(function () { if (!wrap.classList.contains('hidden')) paint(); }).observe(wrap, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('yukocloud:role', function () { if (!wrap.classList.contains('hidden')) paint(); });
  setInterval(function () { if (!wrap.classList.contains('hidden')) paint(); }, 3000);

  var P = '#fbLeftDrawerPanel ', css = document.createElement('style'); css.id = 'rwDrwCss';
  css.textContent = P + '.grid.grid-cols-3{grid-template-columns:repeat(4,minmax(0,1fr));gap:7px}' +
    P + '.grid.grid-cols-3>button{padding:9px 2px!important;border-radius:15px!important;gap:4px;min-width:0}' +
    P + '.grid.grid-cols-3>button>.text-lg{font-size:21px}' +
    P + '.grid.grid-cols-3>button>.text-xs{font-size:10px;line-height:1.25;text-align:center}' +
    P + '.grid.grid-cols-3>button.col-span-3{grid-column:1/-1;padding:9px 13px!important}' +
    P + '.rwld-sec{border-radius:16px;padding:0 4px}' + P + '.rwld-sec>button[data-ld-acc]{padding:9px 9px;font-size:12.5px}' +
    P + '.space-y-3>:not([hidden])~:not([hidden]){margin-top:9px}' +
    '#ldNow:empty,#ldOwner:empty{display:none}#ldNow .h,#ldOwner .h{font-size:11px;font-weight:900;color:#94a3b8;margin:0 4px 5px}' +
    '#ldNow button,#ldOwner button{display:flex;width:100%;align-items:center;gap:10px;text-align:left;padding:8px 11px;margin-top:5px;border-radius:15px;background:rgba(255,255,255,.055);color:#fff}' +
    '#ldNow button.hot{background:linear-gradient(90deg,rgba(251,191,36,.24),rgba(236,72,153,.18));border:1px solid rgba(251,191,36,.45)}#ldOwner button{background:linear-gradient(90deg,rgba(139,92,246,.22),rgba(236,72,153,.12))}' +
    '#ldNow i,#ldOwner i{font-style:normal;font-size:19px}#ldNow span,#ldOwner span{flex:1;min-width:0}#ldNow b,#ldOwner b{display:block;font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#ldNow small,#ldOwner small{display:block;font-size:10.5px;color:#cbd5e1}#ldNow em,#ldOwner em{font-style:normal;color:#94a3b8}' +
    P + '#rwAbout .rwa-logo{width:52px!important;height:52px!important}' +
    /* ภารกิจครบแล้ว → ปุ่มลอยหายไป อยู่ในเมนูแทน */
    '#rwQOrb.d40{display:none!important}' +
    /* เมนู/แผ่นเต็มจอเปิดอยู่ → น้องและปุ่มลอยไม่บัง */
    'html.uiCov :is(#rwPetBub,#rwPet,#rwQOrb,#rwWcOrb,#rwEvBub,#rwFcBtn){visibility:hidden!important}' +
    'html.uiDrawer #rwPetBub{visibility:hidden!important}';
  document.head.appendChild(css);
})();
