/* v2.543 เครดิตเพลง: ร้อง / แต่ง / ดนตรี / มาสเตอร์ริ่ง — แท็กได้หลายชื่อ (คั่นด้วย ,) มีรายชื่อแนะนำ */
(function () {
  if (window.__rwCred) return; window.__rwCred = 1;
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var ROLES = [['sing', '🎤 ร้อง'], ['comp', '✍️ แต่งเพลง'], ['music', '🎹 ทำดนตรี'], ['master', '🎚️ มาสเตอร์ริ่ง']];
  var names = function (v) { return String(v || '').split(',').map(function (t) { return t.trim().replace(/^@/, ''); }).filter(Boolean); };
  var low = function (s) { return String(s || '').trim().toLowerCase(); };
  window.rwCredRoles = ROLES; window.rwCredNames = names;
  window.rwCredHas = function (x, n) { var c = x && x.credits; return !!c && ROLES.some(function (r) { return names(c[r[0]]).some(function (v) { return low(v) === low(n); }); }); };
  window.rwCredLine = function (x) { var c = (x && x.credits) || {}; return ROLES.filter(function (r) { return c[r[0]]; }).map(function (r) { return r[1] + ': ' + names(c[r[0]]).join(', '); }).join(' • '); };
  var freq = function () { try { return JSON.parse(localStorage.getItem('rw_cr_use') || '{}') || {}; } catch (e) { return {}; } };
  var bump = function (n) { var f = freq(); f[n] = (f[n] || 0) + 1; try { localStorage.setItem('rw_cr_use', JSON.stringify(f)); } catch (e) {} };
  var fromLib = {};
  async function loadLib() {
    try { var C = window.YukoCloud; var docs = await window.rwMusicDocs(C.db); fromLib = {}; docs.forEach(function (d) { var x = d.data(), c = x.credits || {}; [x.artist].concat.apply([x.artist], ROLES.map(function (r) { return names(c[r[0]]); })).forEach(function (n) { if (n) fromLib[n] = (fromLib[n] || 0) + 1; }); }); } catch (e) {}
  }
  window.rwCredSuggest = function (typed) {
    var q = low(typed).replace(/^@/, ''), f = freq(), all = {};
    Object.keys(fromLib).forEach(function (n) { all[n] = fromLib[n]; });
    Object.keys(f).forEach(function (n) { all[n] = (all[n] || 0) + f[n] * 3; });
    (state.users || []).forEach(function (u) { var n = u.displayName || u.username; if (n && !(n in all)) all[n] = 0; });
    return Object.keys(all).filter(function (n) {
      if (!q || low(n).indexOf(q) >= 0) return true;
      var u = (state.users || []).find(function (x) { return (x.displayName || x.username) === n; }); return !!u && low(u.username).indexOf(q) >= 0;
    }).sort(function (a, b) { return all[b] - all[a] || a.localeCompare(b, 'th'); }).slice(0, 8);
  };
  /* v2.553 แต่ละคนมีช่องของตัวเอง กด ＋ เพิ่มคน • นักร้องเลือกได้ว่าร้องหลักหรือ feat. แล้วชื่อศิลปินเรียงให้เอง "A, B feat. C" */
  var FEAT = /\s+(?:feat\.?|ft\.?)\s+/i;
  window.rwArtistMain = function (s) { return String(s || '').split(FEAT)[0].split(',')[0].trim(); };
  function rowHtml(k, v, ft) { return '<div class="rwCrR"><input type="text" data-cr="' + k + '" maxlength="60" autocomplete="off" placeholder="พิมพ์ชื่อเพื่อค้นหา" value="' + E(v) + '">' + (k === 'sing' ? '<select data-ft aria-label="บทบาท"><option value="">ร้องหลัก</option><option value="1"' + (ft ? ' selected' : '') + '>feat.</option></select>' : '') + '<button type="button" data-cx aria-label="เอาออก">✕</button><div class="rwCrSg"></div></div>'; }
  window.rwCredFields = function (cur, artist) {
    cur = cur || {}; loadLib(); var fts = names(String(artist || '').split(FEAT)[1] || '').map(low);
    return '<div class="rwCrW"><b>🏷️ เครดิตเพลง</b><p>กด ＋ เพื่อเพิ่มคน • ไม่มีเว้นว่างได้</p>'
      + ROLES.map(function (r) { var L = names(cur[r[0]]); if (!L.length) L = ['']; return '<div class="rwCrG" data-g="' + r[0] + '"><div class="h"><span>' + r[1] + '</span><button type="button" data-cp="' + r[0] + '">＋ เพิ่ม' + (r[0] === 'sing' ? 'นักร้อง' : 'คน') + '</button></div>' + L.map(function (n) { return rowHtml(r[0], n, fts.indexOf(low(n)) >= 0); }).join('') + '</div>'; }).join('') + '</div>';
  };
  window.rwCredRead = function (root) {
    var o = {}; ROLES.forEach(function (r) { var l = []; root.querySelectorAll('[data-cr="' + r[0] + '"]').forEach(function (i) { names(i.value).forEach(function (n) { if (l.map(low).indexOf(low(n)) < 0) l.push(n); }); }); l = l.slice(0, 10); if (l.length) { while (l.join(', ').length > 200) l.pop(); o[r[0]] = l.join(', '); l.forEach(bump); } }); return o;
  };
  function autoName(root) {
    var a = root.querySelector('[data-f="artist"]'); if (!a) return; var M = [], F = []; root.querySelectorAll('.rwCrG[data-g="sing"] .rwCrR').forEach(function (r) { var n = names(r.querySelector('input').value)[0]; if (n) (r.querySelector('select').value ? F : M).push(n); }); if (!M.length) { M = F; F = []; } if (!M.length) return;
    var t = (M.join(', ') + (F.length ? ' feat. ' + F.join(', ') : '')).slice(0, 60); if (!a.value.trim() || a.value === a.dataset.auto || (M.length + F.length > 1 && window.rwArtistMain(a.value) === M[0])) a.value = t; a.dataset.auto = t;
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return; var p = e.target.closest('[data-cp]'), x = e.target.closest('[data-cx]'); if (!p && !x) return; e.preventDefault(); var g = (p || x).closest('.rwCrG'), root = g.closest('.sh');
    if (p) { if (g.querySelectorAll('.rwCrR').length >= 10) return showToast('ใส่ได้สูงสุด 10 คน', 'info'); var k = p.dataset.cp; g.insertAdjacentHTML('beforeend', rowHtml(k, '', k === 'sing' && g.querySelectorAll('.rwCrR').length > 0)); var i = g.lastElementChild.querySelector('input'); i.focus(); }
    else { var R = g.querySelectorAll('.rwCrR'); if (R.length > 1) x.closest('.rwCrR').remove(); else x.closest('.rwCrR').querySelector('input').value = ''; autoName(root); }
  });
  document.addEventListener('change', function (e) { if (e.target.matches && e.target.matches('.rwCrR input,.rwCrR select')) autoName(e.target.closest('.sh')); });
  function suggest(i) {
    var box = i.parentNode.querySelector('.rwCrSg'); if (!box) return; var have = Array.from(i.closest('.rwCrG').querySelectorAll('[data-cr]')).filter(function (x) { return x !== i; }).map(function (x) { return low(x.value); });
    box.innerHTML = window.rwCredSuggest(i.value).filter(function (n) { return have.indexOf(low(n)) < 0 && low(n) !== low(i.value); }).map(function (n) { return '<button type="button" data-pick="' + E(n) + '">' + E(n) + '</button>'; }).join('');
  }
  var on = function (e) { var i = e.target; if (i && i.dataset && i.dataset.cr) { document.querySelectorAll('.rwCrSg').forEach(function (b) { if (b.parentNode !== i.parentNode) b.innerHTML = ''; }); suggest(i); } };
  document.addEventListener('input', on); document.addEventListener('focusin', on);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.rwCrSg [data-pick]'); if (!b) return; e.preventDefault(); var box = b.parentNode, i = box.parentNode.querySelector('[data-cr]'); i.value = b.dataset.pick; box.innerHTML = ''; bump(b.dataset.pick); autoName(i.closest('.sh'));
  });
  var css = document.createElement('style'); css.id = 'rwCredCss';
  css.textContent = '.rwCrW{margin-top:12px;padding:14px;border-radius:20px;background:rgba(236,72,153,.12);border:1px solid rgba(244,114,182,.4)}.rwCrW>b{font-size:15.5px}.rwCrW>p{font-size:13px;color:#ddd6fe}.rwCrG{margin-top:12px}.rwCrG .h{display:flex;align-items:center;justify-content:space-between;font-size:14px;font-weight:800}.rwCrG .h button{min-height:40px;padding:0 15px;border-radius:99px;font-size:13.5px;font-weight:800;background:linear-gradient(135deg,#7c3aed,#db2777);color:#fff}.rwCrR{display:flex;flex-wrap:wrap;gap:7px;margin-top:7px}.rwCrR input{flex:1;min-width:120px;width:auto!important;margin:0!important}.rwCrR select{flex:none;width:auto!important;margin:0!important;min-height:44px}.rwCrR>[data-cx]{flex:none;width:44px;min-height:44px;border-radius:50%;background:rgba(255,255,255,.12)}.rwCrR .rwCrSg{flex-basis:100%}.rwCrSg{display:flex;flex-wrap:wrap;gap:5px;margin-top:4px}.rwCrSg button{padding:5px 11px;border-radius:99px;font-size:12px;font-weight:700;background:rgba(139,92,246,.28);color:#fff}#rwMplay [data-cred]{display:block;font-size:10.5px;color:#c4b5fd;line-height:1.5}';
  document.head.appendChild(css);
})();
