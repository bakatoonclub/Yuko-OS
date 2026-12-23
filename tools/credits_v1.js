/* v2.543 เครดิตเพลง: ร้อง / แต่ง / ดนตรี / มาสเตอร์ริ่ง — แท็กได้หลายชื่อ (คั่นด้วย ,) มีรายชื่อแนะนำ */
(function () {
  if (window.__rwCred) return; window.__rwCred = 1;
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var ROLES = [['sing', '🎤 ร้อง'], ['comp', '✍️ แต่งเพลง'], ['music', '🎹 ทำดนตรี'], ['master', '🎚️ มาสเตอร์ริ่ง']];
  /* v2.566 แท็กบัญชีจริง: เก็บเป็น "ชื่อ @username" ในช่องเดิม (ไม่ต้องแก้กฎ) • names() ตัด @username ออกให้ทุกหน้าที่แสดงชื่อ */
  var TAG = /\s+@([a-z0-9._]{3,20})$/i;
  var parts = function (v) { return String(v || '').split(',').map(function (t) { t = t.trim(); var m = TAG.exec(t); return { n: (m ? t.slice(0, m.index) : t).trim().replace(/^@/, ''), u: m ? m[1].toLowerCase() : '' }; }).filter(function (p) { return p.n; }); };
  var names = function (v) { return parts(v).map(function (p) { return p.n; }); };
  var userBy = function (h) { h = low(h); return h ? (state.users || []).find(function (u) { return low(u.username) === h; }) : null; };
  var userOf = function (n) { var q = low(n); return q ? (state.users || []).find(function (u) { return low(u.displayName) === q || low(u.username) === q; }) : null; };
  /* หาเจ้าของชื่อในเครดิต: บัญชีที่แท็กไว้ก่อน แล้วค่อยเทียบชื่อ (เปลี่ยนชื่อภายหลังก็ยังเจอ) */
  window.rwCredWho = function (n, songs) {
    var h = ''; (songs || []).some(function (x) { var c = x && x.credits; return !!c && ROLES.some(function (r) { return parts(c[r[0]]).some(function (p) { if (p.u && low(p.n) === low(n)) { h = p.u; return true; } return false; }); }); });
    return userBy(h) || userOf(n) || null;
  };
  var low = function (s) { return String(s || '').trim().toLowerCase(); };
  window.rwCredRoles = ROLES; window.rwCredNames = names;
  window.rwCredHas = function (x, n) { var c = x && x.credits; return !!c && ROLES.some(function (r) { return names(c[r[0]]).some(function (v) { return low(v) === low(n); }); }); };
  window.rwCredLine = function (x) { var c = (x && x.credits) || {}; return ROLES.filter(function (r) { return c[r[0]]; }).map(function (r) { return r[1] + ': ' + names(c[r[0]]).join(', '); }).join(' • '); };
  /* v2.586 เครดิตแบบกดได้: คนที่มีบัญชีในระบบเป็นปุ่มไปโปรไฟล์ • data-go ใช้ตัวเดียวกับชื่อศิลปินในเครื่องเล่น */
  window.rwCredHtml = function (x) { var c = (x && x.credits) || {}; return ROLES.filter(function (r) { return c[r[0]]; }).map(function (r) { return '<span>' + E(r[1]) + '</span> ' + parts(c[r[0]]).map(function (p) { var u = userBy(p.u) || userOf(p.n); return u ? '<button type="button" data-go="' + E(u.username || p.n) + '" aria-label="' + E('ไปโปรไฟล์ ' + p.n) + '">' + E(p.n) + ' ›</button>' : E(p.n); }).join(' '); }).join(' • '); };
  var freq = function () { try { return JSON.parse(localStorage.getItem('rw_cr_use') || '{}') || {}; } catch (e) { return {}; } };
  var bump = function (n) { var f = freq(); f[n] = (f[n] || 0) + 1; try { localStorage.setItem('rw_cr_use', JSON.stringify(f)); } catch (e) {} };
  var fromLib = {};
  async function loadLib() {
    try { var C = window.YukoCloud; var docs = await window.rwMusicDocs(C.db); fromLib = {}; docs.forEach(function (d) { var x = d.data(), c = x.credits || {}; [x.artist].concat.apply([x.artist], ROLES.map(function (r) { return names(c[r[0]]); })).forEach(function (n) { if (n) fromLib[n] = (fromLib[n] || 0) + 1; }); }); } catch (e) {}
  }
  /* รายชื่อให้เลือก: เลือกบ่อยขึ้นก่อน → สมาชิกในระบบ → ชื่อที่เคยอยู่ในคลังเพลง */
  function people(typed) {
    var q = low(typed).replace(/^@/, ''), f = freq(), seen = {}, L = [];
    (state.users || []).forEach(function (u) {
      var n = String(u.displayName || u.username || '').replace(/,/g, ' ').trim(), h = low(u.username), k = h || low(n); if (!n || seen['@' + k]) return; seen['@' + k] = 1; seen[low(n)] = 1;
      if (q && low(n).indexOf(q) < 0 && h.indexOf(q) < 0) return;
      L.push({ n: n, u: h, a: u.avatar || '', s: (f[n] || 0) * 3 + (fromLib[n] || 0), m: f[n] || 0, t: 1 });
    });
    Object.keys(Object.assign({}, fromLib, f)).forEach(function (n) { if (seen[low(n)] || (q && low(n).indexOf(q) < 0)) return; seen[low(n)] = 1; L.push({ n: n, u: '', a: '', s: (f[n] || 0) * 3 + (fromLib[n] || 0), m: f[n] || 0, t: 0 }); });
    var head = function (p) { return q && (low(p.n).indexOf(q) === 0 || p.u.indexOf(q) === 0) ? 1 : 0; };
    return L.sort(function (a, b) { return head(b) - head(a) || b.s - a.s || b.t - a.t || a.n.localeCompare(b.n, 'th'); }).slice(0, 60);
  }
  window.rwCredSuggest = function (typed) { return people(typed).map(function (p) { return p.n; }).slice(0, 8); };
  /* v2.553 แต่ละคนมีช่องของตัวเอง กด ＋ เพิ่มคน • นักร้องเลือกได้ว่าร้องหลักหรือ feat. แล้วชื่อศิลปินเรียงให้เอง "A, B feat. C" */
  var FEAT = /\s+(?:feat\.?|ft\.?)\s+/i;
  window.rwArtistMain = function (s) { return String(s || '').split(FEAT)[0].split(',')[0].trim(); };
  var face = function (u, n) { return u && u.avatar ? '<img src="' + E(u.avatar) + '" alt="" loading="lazy">' : E(String(n || '🎤').trim().slice(0, 1) || '🎤'); };
  function rowHtml(k, v, ft, h) { var u = userBy(h); return '<div class="rwCrR"' + (h ? ' data-u="' + E(h) + '"' : '') + '><span class="av">' + (h ? face(u, v) : '') + '</span><input type="text" data-cr="' + k + '" maxlength="60" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="แตะเลือก หรือพิมพ์ชื่อ" value="' + E(v) + '">' + (k === 'sing' ? '<select data-ft aria-label="บทบาท"><option value="">ร้องหลัก</option><option value="1"' + (ft ? ' selected' : '') + '>feat.</option></select>' : '') + '<button type="button" data-cx aria-label="เอาออก">✕</button><div class="rwCrSg"></div></div>'; }
  window.rwCredFields = function (cur, artist) {
    cur = cur || {}; loadLib(); var fts = names(String(artist || '').split(FEAT)[1] || '').map(low);
    return '<div class="rwCrW"><b>🏷️ เครดิตเพลง</b><p>แตะช่องแล้วเลือกจากรายชื่อได้เลย • ไม่ใช้กด ✕ เอาออก</p>'
      + ROLES.map(function (r) { var L = parts(cur[r[0]]); if (!L.length && r[0] === 'sing') L = [{ n: '', u: '' }]; return '<div class="rwCrG" data-g="' + r[0] + '"><div class="h"><span>' + r[1] + '</span><button type="button" data-cp="' + r[0] + '">＋ เพิ่ม' + (r[0] === 'sing' ? 'นักร้อง' : 'คน') + '</button></div>' + L.map(function (n) { return rowHtml(r[0], n.n, fts.indexOf(low(n.n)) >= 0, n.u); }).join('') + '</div>'; }).join('') + '</div>';
  };
  window.rwCredRead = function (root) {
    var o = {}; ROLES.forEach(function (r) {
      var l = []; root.querySelectorAll('[data-cr="' + r[0] + '"]').forEach(function (i) { var h = i.closest('.rwCrR').dataset.u || '', ps = parts(i.value); ps.forEach(function (p) { if (l.some(function (y) { return low(y.n) === low(p.n); })) return; var w = p.u || (ps.length === 1 && h) || low((userOf(p.n) || {}).username); l.push({ n: p.n, u: w || '' }); }); });
      l = l.slice(0, 10); if (!l.length) return;
      var full = function () { return l.map(function (p) { return p.n + (/^[a-z0-9._]{3,20}$/.test(p.u) ? ' @' + p.u : ''); }).join(', '); }; function bare() { return l.map(function (p) { return p.n; }).join(', '); }
      while (bare().length > 200) l.pop(); o[r[0]] = full().length <= 200 ? full() : bare(); l.forEach(function (p) { bump(p.n); });
    }); return o;
  };
  function autoName(root) {
    var a = root.querySelector('[data-f="artist"]'); if (!a) return; var M = [], F = []; root.querySelectorAll('.rwCrG[data-g="sing"] .rwCrR').forEach(function (r) { var n = names(r.querySelector('input').value)[0]; if (n) (r.querySelector('select').value ? F : M).push(n); }); if (!M.length) { M = F; F = []; } if (!M.length) return;
    var t = (M.join(', ') + (F.length ? ' feat. ' + F.join(', ') : '')).slice(0, 60); if (!a.value.trim() || a.value === a.dataset.auto || (M.length + F.length > 1 && window.rwArtistMain(a.value) === M[0])) a.value = t; a.dataset.auto = t;
  }
  document.addEventListener('click', function (e) {
    if (!e.target.closest) return; var p = e.target.closest('[data-cp]'), x = e.target.closest('[data-cx]'); if (!p && !x) return; var g = (p || x).closest('.rwCrG'); if (!g) return; /* v2.624 ปุ่มอื่นที่ใช้ data-cp ไม่ใช่ของเรา */ e.preventDefault(); var root = g.closest('.sh');
    if (p) { if (g.querySelectorAll('.rwCrR').length >= 10) return showToast('ใส่ได้สูงสุด 10 คน', 'info'); var k = p.dataset.cp; g.insertAdjacentHTML('beforeend', rowHtml(k, '', k === 'sing' && g.querySelectorAll('.rwCrR').length > 0)); var i = g.lastElementChild.querySelector('input'); i.focus(); }
    else { x.closest('.rwCrR').remove(); if (window.rwPolish && window.rwPolish.snd) try { window.rwPolish.snd('close'); } catch (er) {} autoName(root); }
  });
  document.addEventListener('change', function (e) { if (e.target.matches && e.target.matches('.rwCrR input,.rwCrR select')) autoName(e.target.closest('.sh')); });
  /* ---------- รายชื่อใต้ช่อง: ช่องเครดิตทุกช่อง + ช่อง "ศิลปิน" ---------- */
  var isArt = function (i) { return !!(i && i.matches && i.matches('#rwSongEd [data-f="artist"]')); };
  var isCr = function (i) { return !!(i && i.dataset && i.dataset.cr); };
  var SEP = /^([\s\S]*(?:,|\s(?:feat\.?|ft\.?)\s))?([\s\S]*)$/i;
  function boxOf(i) {
    if (isCr(i)) return i.parentNode.querySelector('.rwCrSg');
    var l = i.closest('label') || i, n = l.nextElementSibling; if (n && n.classList.contains('rwCrSg')) return n;
    n = document.createElement('div'); n.className = 'rwCrSg'; l.parentNode.insertBefore(n, l.nextSibling); return n;
  }
  function closeAll(but) { document.querySelectorAll('.rwCrSg').forEach(function (b) { if (b !== but && b.firstChild) b.innerHTML = ''; }); }
  var asked = {}, timer = 0, cur = null;
  function suggest(i, all) {
    var box = boxOf(i); if (!box) return; cur = i; closeAll(box);
    var typed = isArt(i) ? SEP.exec(i.value)[2] : i.value, q = all ? '' : typed.trim();
    var have = isCr(i) ? Array.from(i.closest('.rwCrG').querySelectorAll('[data-cr]')).filter(function (x) { return x !== i; }).map(function (x) { return low(x.value); }) : [];
    var L = people(q).filter(function (p) { return have.indexOf(low(p.n)) < 0; }), wait = q.length >= 2 && asked[low(q)] === 1;
    box.innerHTML = '<div class="hd">' + (q ? '🔎 ผลค้นหา “' + E(q) + '”' : '👥 เลือกจากรายชื่อ หรือพิมพ์ค้นหา') + '</div><div class="ls">' + L.map(function (p) {
      return '<button type="button" data-pick="' + E(p.n) + '" data-pu="' + E(p.u) + '"><span class="av">' + face({ avatar: p.a }, p.n) + '</span><span class="tx"><b>' + E(p.n) + '</b><small>' + (p.t ? '@' + E(p.u) + ' • มีโปรไฟล์ในระบบ' : 'ชื่อในคลังเพลง') + '</small></span>' + (p.m > 1 ? '<em>⭐ เลือกบ่อย</em>' : '') + '</button>';
    }).join('') + (wait ? '<p>กำลังค้นหาเพิ่ม…</p>' : L.length ? '' : '<p>ไม่พบในระบบ ใช้ชื่อที่พิมพ์ได้เลย</p>') + '</div>';
    /* รายชื่อในเครื่องน้อย → ถามฐานข้อมูลคำละครั้ง (ไม่สแกนทั้งระบบ ประหยัดโควตา) */
    clearTimeout(timer); var C = window.YukoCloud;
    if (q.length >= 2 && !asked[low(q)] && L.filter(function (p) { return p.t; }).length < 3 && C && C.searchPeople && !(window.rwQuota && window.rwQuota.full && window.rwQuota.full())) timer = setTimeout(function () {
      asked[low(q)] = 1; if (cur === i) suggest(i);
      C.searchPeople(q, true).catch(function () {}).then(function () { asked[low(q)] = 2; if (cur === i && document.activeElement === i) suggest(i); });
    }, 450);
  }
  function toView(i) { var sh = i.closest('.sh'); if (!sh || sh.scrollHeight <= sh.clientHeight) return; var y = sh.scrollTop + i.getBoundingClientRect().top - sh.getBoundingClientRect().top - 46; sh.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); }
  document.addEventListener('focusin', function (e) { var i = e.target; if (!isCr(i) && !isArt(i)) return; suggest(i, true); toView(i); setTimeout(function () { if (document.activeElement === i) toView(i); }, 380); });
  document.addEventListener('input', function (e) { var i = e.target; if (!isCr(i) && !isArt(i)) return; if (isCr(i)) setTag(i.closest('.rwCrR'), ''); suggest(i); });
  document.addEventListener('focusout', function (e) { var i = e.target; if (!isCr(i) && !isArt(i)) return; setTimeout(function () { if (cur === i && document.activeElement !== i) { cur = null; clearTimeout(timer); closeAll(); } }, 220); });
  document.addEventListener('mousedown', function (e) { if (e.target.closest && e.target.closest('.rwCrSg')) e.preventDefault(); }); /* แตะรายชื่อแล้วช่องไม่หลุดโฟกัสก่อนเลือก */
  function setTag(row, h) { var a = row.querySelector('.av'), n = row.querySelector('input').value; if (h) { row.dataset.u = h; a.innerHTML = face(userBy(h), n); } else if (row.dataset.u) { delete row.dataset.u; a.innerHTML = ''; } }
  function addSinger(root, n, h, ft) {
    var g = root.querySelector('.rwCrG[data-g="sing"]'); if (!g) return; var R = Array.from(g.querySelectorAll('.rwCrR'));
    if (R.some(function (r) { return low(r.querySelector('input').value) === low(n); })) return;
    var r0 = R.find(function (r) { return !r.querySelector('input').value.trim(); }); if (!r0) { if (R.length >= 10) return; g.insertAdjacentHTML('beforeend', rowHtml('sing', '', false)); r0 = g.lastElementChild; }
    r0.querySelector('input').value = n; r0.querySelector('select').value = ft ? '1' : ''; setTag(r0, h);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.rwCrSg [data-pick]'); if (!b) return; e.preventDefault(); var box = b.closest('.rwCrSg'), n = b.dataset.pick, h = b.dataset.pu || '', i = box.parentNode.classList.contains('rwCrR') ? box.parentNode.querySelector('[data-cr]') : cur, root = box.closest('.sh'); if (!i) return;
    if (isArt(i)) { var pre = SEP.exec(i.value)[1] || ''; pre = pre.replace(/,\s*$/, ', '); i.value = (pre + n).slice(0, 60); i.dataset.auto = i.value; addSinger(root, n, h, FEAT.test(pre)); }
    else { i.value = n; setTag(i.closest('.rwCrR'), h); autoName(root); }
    bump(n); cur = null; clearTimeout(timer); closeAll(); i.blur(); if (window.rwPolish && window.rwPolish.snd) try { window.rwPolish.snd('tap'); } catch (er) {}
  });
  var css = document.createElement('style'); css.id = 'rwCredCss';
  css.textContent = '.rwCrW{margin-top:12px;padding:14px;border-radius:20px;background:rgba(236,72,153,.12);border:1px solid rgba(244,114,182,.4)}.rwCrW>b{font-size:15.5px}.rwCrW>p{font-size:13px;color:#ddd6fe}.rwCrG{margin-top:12px}.rwCrG .h{display:flex;align-items:center;justify-content:space-between;font-size:14px;font-weight:800}.rwCrG .h button{min-height:40px;padding:0 15px;border-radius:99px;font-size:13.5px;font-weight:800;background:linear-gradient(135deg,#7c3aed,#db2777);color:#fff}.rwCrR{display:flex;flex-wrap:wrap;gap:7px;margin-top:7px}.rwCrR input{flex:1;min-width:120px;width:auto!important;margin:0!important}.rwCrR select{flex:none;width:auto!important;margin:0!important;min-height:44px}.rwCrR>[data-cx]{flex:none;width:44px;min-height:44px;border-radius:50%;background:rgba(255,255,255,.12)}.rwCrR{align-items:center;animation:rwCrRow .28s cubic-bezier(.2,1.3,.4,1)}@keyframes rwCrRow{from{transform:translateY(8px) scale(.97);opacity:0}}.rwCrR>.av{display:none}.rwCrR[data-u]>.av,.rwCrSg .av{flex:none;display:flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;overflow:hidden;background:linear-gradient(135deg,#7c3aed,#db2777);color:#fff;font-weight:900;font-size:15px}.rwCrR[data-u]>.av{box-shadow:0 0 0 2px #171420,0 0 0 4px #34d399}.rwCrW .av img,.rwCrSg .av img{width:100%;height:100%;object-fit:cover}.rwCrR .rwCrSg{flex-basis:100%;min-width:0}.rwCrSg:empty{display:none}.rwCrSg{margin-top:6px;border-radius:18px;overflow:hidden;background:#211a36;border:1px solid rgba(167,139,250,.45);box-shadow:0 12px 28px rgba(0,0,0,.45);color:#fff;animation:rwCrRow .22s ease-out}.rwCrSg .hd{padding:9px 14px 5px;font-size:12px;font-weight:800;color:#c4b5fd}.rwCrSg .ls{max-height:min(236px,34dvh);overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:0 6px 6px}.rwCrSg button{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:6px 8px;border-radius:14px;text-align:left;color:#fff}.rwCrSg button:active{background:rgba(139,92,246,.4)}@media(hover:hover){.rwCrSg button:hover{background:rgba(139,92,246,.22)}}.rwCrSg .tx{flex:1;min-width:0}.rwCrSg .tx b,.rwCrSg .tx small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rwCrSg .tx b{font-size:14.5px}.rwCrSg .tx small{font-size:11.5px;color:#a5b4fc}.rwCrSg em{flex:none;font-style:normal;font-size:11px;font-weight:800;padding:3px 9px;border-radius:99px;background:rgba(251,191,36,.2);color:#fde68a}.rwCrSg p{padding:8px 10px;font-size:12.5px;color:#cbd5e1}@media(prefers-reduced-motion:reduce){.rwCrR,.rwCrSg{animation:none}}#rwMplay [data-cred]{display:block;font-size:10.5px;color:#c4b5fd;line-height:1.5}';
  document.head.appendChild(css);
})();
