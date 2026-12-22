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
  window.rwCredFields = function (cur) {
    cur = cur || {}; loadLib();
    return '<div style="margin-top:12px;padding:10px 12px;border-radius:14px;background:rgba(236,72,153,.1);border:1px solid rgba(244,114,182,.3)"><b style="font-size:13px">🏷️ เครดิตเพลง</b><div style="font-size:11px;color:#c4b5fd">หลายคนคั่นด้วย , • ไม่มีเว้นว่างได้</div>'
      + ROLES.map(function (r) { return '<label>' + r[1] + '<input type="text" data-cr="' + r[0] + '" maxlength="200" autocomplete="off" placeholder="พิมพ์ชื่อเพื่อค้นหา" value="' + E(cur[r[0]]) + '"></label><div class="rwCrSg" data-sg="' + r[0] + '"></div>'; }).join('') + '</div>';
  };
  window.rwCredRead = function (root) {
    var o = {}; root.querySelectorAll('[data-cr]').forEach(function (i) { var l = names(i.value).slice(0, 10); if (l.length) { o[i.dataset.cr] = l.join(', ').slice(0, 200); l.forEach(bump); } }); return o;
  };
  function suggest(i) {
    var box = i.closest('.sh').querySelector('[data-sg="' + i.dataset.cr + '"]'); if (!box) return;
    var parts = i.value.split(','), typed = parts[parts.length - 1].trim(), have = names(parts.slice(0, -1).join(',')).map(low);
    box.innerHTML = window.rwCredSuggest(typed).filter(function (n) { return have.indexOf(low(n)) < 0 && low(n) !== low(typed); }).map(function (n) { return '<button type="button" data-pick="' + E(n) + '">' + E(n) + '</button>'; }).join('');
  }
  var on = function (e) { var i = e.target; if (i && i.dataset && i.dataset.cr) { document.querySelectorAll('.rwCrSg').forEach(function (b) { if (b.dataset.sg !== i.dataset.cr) b.innerHTML = ''; }); suggest(i); } };
  document.addEventListener('input', on); document.addEventListener('focusin', on);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.rwCrSg [data-pick]'); if (!b) return; e.preventDefault();
    var box = b.parentNode, i = box.closest('.sh').querySelector('[data-cr="' + box.dataset.sg + '"]'), parts = i.value.split(',');
    parts[parts.length - 1] = b.dataset.pick; i.value = parts.map(function (t) { return t.trim(); }).filter(Boolean).join(', '); box.innerHTML = ''; bump(b.dataset.pick);
  });
  var css = document.createElement('style'); css.id = 'rwCredCss';
  css.textContent = '.rwCrSg{display:flex;flex-wrap:wrap;gap:5px;margin-top:4px}.rwCrSg button{padding:5px 11px;border-radius:99px;font-size:12px;font-weight:700;background:rgba(139,92,246,.28);color:#fff}#rwMplay [data-cred]{display:block;font-size:10.5px;color:#c4b5fd;line-height:1.5}';
  document.head.appendChild(css);
})();
