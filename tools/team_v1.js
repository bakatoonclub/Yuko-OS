/* v2.555 ทีมงาน RealWorld: หมวดอ้างอิงยศ (คนได้ยศเข้าเอง หมดยศออกเอง) + เจ้าของสร้างหมวด เพิ่มคน ตั้งตำแหน่ง และจัดลำดับเองได้ • เก็บที่ config/team */
(function () {
  if (window.rwTeam) return;
  var E = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var isOwner = function () { var C = CU(); return !!C && C.myRole === 'owner'; };
  var BASE = [{ n: '👑 ผู้ก่อตั้ง', r: ['owner'], m: [] }, { n: '🛠️ ทีมพัฒนา', r: ['manager', 'admin'], m: [] }, { n: '🧹 ผู้ดูแลชุมชน', r: ['moderator'], m: [] }, { n: '✨ Creator Studio', r: ['creator'], m: [] }, { n: '🎙️ นักพากย์', r: ['voice'], m: [] }, { n: '🎥 สตรีมเมอร์และวีทูปเบอร์', r: ['streamer', 'vtuber'], m: [] }, { n: '🐞 ผู้ช่วยแจ้งบั๊ก', r: ['helper'], m: [] }];
  var data = null, el = null, edit = false, P = {}, seq = 0;
  var roles = function () { return Object.keys(window.RW_RANK_UI || {}); };
  var rank = function (u) { return window.rwRankOf ? window.rwRankOf(u) : ''; };
  var str = function (v, n) { return String(v == null ? '' : v).slice(0, n); };
  function clean(L) {
    return (Array.isArray(L) ? L : []).slice(0, 20).map(function (g) {
      g = g || {}; return { n: str(g.n, 40) || 'หมวดใหม่', r: (Array.isArray(g.r) ? g.r : []).filter(function (x) { return roles().indexOf(x) >= 0; }), m: (Array.isArray(g.m) ? g.m : []).slice(0, 60).filter(function (x) { return x && /^[\w-]{1,128}$/.test(x.u || ''); }).map(function (x) { var o = { u: x.u, t: str(x.t, 40) }; if (x.k) o.k = 1; if (x.h) o.h = 1; return o; }) };
    });
  }
  /* คนในหมวด = ลำดับที่เจ้าของจัดไว้ก่อน แล้วต่อด้วยคนที่ได้ยศใหม่ */
  function people(g) {
    var R = window.YUKO_RANKS || {}, out = g.m.filter(function (x) { return x.k || g.r.indexOf(rank(x.u)) >= 0; }), has = {}; out.forEach(function (x) { has[x.u] = 1; });
    var ids = Object.keys(R), me = CU() && CU().user.uid; if (me && ids.indexOf(me) < 0) ids.push(me); Object.keys(window.YUKO_VERIFIED || {}).forEach(function (u) { if (ids.indexOf(u) < 0) ids.push(u); });
    var more = ids.filter(function (u) { return !has[u] && g.r.indexOf(rank(u)) >= 0; }).sort(function (a, b) { return g.r.indexOf(rank(a)) - g.r.indexOf(rank(b)) || (a < b ? -1 : 1); }).map(function (u) { return { u: u, t: '' }; });
    return out.concat(more);
  }
  function who(uid) {
    var u = (state.users || []).find(function (x) { return x.cloudUid === uid; }), C = CU(); if (!u && C && uid === C.user.uid) u = getCurrentUser();
    if (!u && C && C.userForUid && !P[uid]) { P[uid] = 1; C.userForUid(uid).then(function () { if (el && !edit) paint(); }).catch(function () {}); }
    return u;
  }
  function pic(u) { return u && u.avatar ? '<img src="' + E(u.avatar) + '" alt="">' : '<i>' + E(Array.from(String((u && (u.displayName || u.username)) || '?').replace(/^[เแโใไ]/, ''))[0] || '?') + '</i>'; }
  function badge(uid) { var b = (window.RW_RANK_UI || {})[rank(uid)]; return b ? '<em style="background:' + b[1] + ';color:' + b[2] + '">' + E(b[0]) + '</em>' : ''; }
  function view() {
    var h = data.map(function (g) {
      var L = people(g).filter(function (x) { return !x.h; }); if (!L.length) return '';
      return '<section><h4>' + E(g.n) + '<small>' + L.length + '</small></h4><div class="gr">' + L.map(function (x) { var u = who(x.u); return '<button type="button" class="pp" data-tm="go" data-u="' + E(x.u) + '"><span class="av">' + pic(u) + '</span><b>' + E((u && (u.displayName || u.username)) || 'กำลังโหลด…') + '</b>' + (x.t ? '<small>' + E(x.t) + '</small>' : '') + badge(x.u) + '</button>'; }).join('') + '</div></section>';
    }).join('');
    return h || '<p class="no">ยังไม่มีรายชื่อทีมงาน</p>';
  }
  function form() {
    var mv = function (a, i, n, d) { return '<button type="button" data-tm="' + a + '" data-d="-1" ' + d + (i ? '' : ' disabled') + ' aria-label="เลื่อนขึ้น">▲</button><button type="button" data-tm="' + a + '" data-d="1" ' + d + (i < n - 1 ? '' : ' disabled') + ' aria-label="เลื่อนลง">▼</button>'; };
    return '<p class="tip">คนที่มียศตรงกับหมวดจะเข้ามาเอง และออกเองเมื่อหมดยศ • เพิ่มคนอื่นเองได้ • เลื่อน ▲▼ เพื่อจัดลำดับ</p>' + data.map(function (g, i) {
      var L = g.m; return '<section class="ed" data-g="' + i + '"><div class="r"><input data-n maxlength="40" value="' + E(g.n) + '" aria-label="ชื่อหมวด">' + mv('gm', i, data.length, 'data-g="' + i + '"') + '<button type="button" data-tm="gd" data-g="' + i + '" aria-label="ลบหมวด">🗑️</button></div><div class="rk">' + roles().map(function (r) { return '<button type="button" data-tm="gr" data-g="' + i + '" data-r="' + r + '" class="' + (g.r.indexOf(r) >= 0 ? 'on' : '') + '">' + E(window.RW_RANK_UI[r][0]) + '</button>'; }).join('') + '</div>'
        + L.map(function (x, j) { var u = who(x.u), d = 'data-g="' + i + '" data-m="' + j + '"'; return '<div class="r p' + (x.h ? ' hid' : '') + '"><span class="av">' + pic(u) + '</span><span class="nm"><b>' + E((u && (u.displayName || u.username)) || x.u.slice(0, 6)) + '</b><input data-t ' + d + ' maxlength="40" placeholder="ตำแหน่ง เช่น ออกแบบ UI" value="' + E(x.t) + '" aria-label="ตำแหน่ง"></span>' + mv('mm', j, L.length, d) + '<button type="button" data-tm="mx" ' + d + ' aria-label="' + (x.k ? 'เอาออก' : x.h ? 'แสดง' : 'ซ่อน') + '">' + (x.k ? '✕' : x.h ? '🙈' : '👁️') + '</button></div>'; }).join('')
        + '<input class="sr" data-s data-g="' + i + '" placeholder="＋ เพิ่มคน พิมพ์ชื่อหรือ @username" autocomplete="off"><div class="hits"></div></section>';
    }).join('') + '<button type="button" class="add" data-tm="ga">＋ สร้างหมวดใหม่</button>';
  }
  function paint() {
    if (!el) return; var b = el.querySelector('.bd'), y = b.scrollTop; b.innerHTML = edit ? form() : view(); b.scrollTop = y;
    el.querySelector('.fo').innerHTML = edit ? '<button type="button" data-tm="cancel">ยกเลิก</button><button type="button" data-tm="reset">คืนค่าตามยศ</button><button type="button" class="pri" data-tm="save">บันทึก</button>' : isOwner() ? '<button type="button" class="pri" data-tm="edit">✏️ จัดหมวดและลำดับ</button>' : ''; el.querySelector('.fo').hidden = !edit && !isOwner();
  }
  async function load() { var C = CU(); if (!C) return; try { var s = await C.db.collection('config').doc('team').get(), v = s.exists ? s.data() : null; if (edit) return; data = clean(v && v.groups && v.groups.length ? v.groups : BASE); paint(); } catch (e) {} }
  function css() {
    if (document.getElementById('rwTeamCss')) return; var s = document.createElement('style'); s.id = 'rwTeamCss';
    s.textContent = '#rwTeam{position:fixed;inset:0;z-index:9700;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,23,.75);color:#fff}#rwTeam .sh{display:flex;flex-direction:column;width:100%;max-width:620px;max-height:90dvh;border-radius:26px 26px 0 0;background:linear-gradient(170deg,#221a45,#100d1e 60%);animation:rwTmIn .3s cubic-bezier(.2,1.1,.4,1)}@keyframes rwTmIn{from{transform:translateY(40px);opacity:0}}@media(min-width:640px){#rwTeam{align-items:center;padding:16px}#rwTeam .sh{border-radius:26px}}@media(prefers-reduced-motion:reduce){#rwTeam .sh{animation:none}}'
      + '#rwTeam .hd{flex:none;display:flex;align-items:center;gap:10px;padding:16px 16px 8px}#rwTeam .hd b{flex:1;font-size:18px}#rwTeam button{min-height:44px;border-radius:14px;font-weight:800;color:#fff}#rwTeam .hd button{width:44px;background:rgba(255,255,255,.1)}#rwTeam .bd{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 16px 16px}#rwTeam .fo{flex:none;display:flex;gap:8px;padding:10px 16px max(env(safe-area-inset-bottom),14px);border-top:1px solid rgba(255,255,255,.1)}#rwTeam .fo[hidden]{display:none}#rwTeam .fo button{flex:1;font-size:13px;background:rgba(255,255,255,.1)}#rwTeam .fo .pri{background:linear-gradient(135deg,#8b5cf6,#ec4899)}'
      + '#rwTeam h4{display:flex;align-items:center;gap:8px;margin:16px 0 8px;font-size:15px;font-weight:800}#rwTeam h4 small{padding:1px 9px;border-radius:99px;font-size:12px;background:rgba(255,255,255,.12)}#rwTeam .gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(136px,1fr));gap:10px}#rwTeam .pp{display:flex;flex-direction:column;align-items:center;gap:4px;padding:14px 8px 12px;border-radius:20px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);text-align:center;transition:background .2s}#rwTeam .pp:hover{background:rgba(167,139,250,.2)}#rwTeam .pp b{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px}#rwTeam .pp small{font-size:12px;font-weight:600;color:#ddd6fe}#rwTeam .pp em{padding:2px 9px;border-radius:99px;font-style:normal;font-size:11px;font-weight:800}'
      + '#rwTeam .av{flex:none;display:flex;align-items:center;justify-content:center;width:60px;height:60px;border-radius:50%;overflow:hidden;background:#4c1d95;font-size:23px;font-weight:800}#rwTeam .av img{width:100%;height:100%;object-fit:cover}#rwTeam .av i{font-style:normal}#rwTeam .tip,#rwTeam .no{font-size:12.5px;line-height:1.6;color:#cbd5e1}#rwTeam .no{padding:40px 0;text-align:center}'
      + '#rwTeam .ed{margin-top:12px;padding:10px;border-radius:18px;background:rgba(255,255,255,.06)}#rwTeam .r{display:flex;align-items:center;gap:4px}#rwTeam .r button{flex:none;width:38px;background:rgba(255,255,255,.09)}#rwTeam .r button:disabled{opacity:.3}#rwTeam input{min-width:0;height:44px;padding:0 12px;border-radius:12px;font-size:16px;color:#fff;background:#0d0b18;border:1px solid rgba(255,255,255,.16)}#rwTeam .r>input{flex:1;font-weight:800}#rwTeam .rk{display:flex;gap:6px;overflow-x:auto;padding:8px 0}#rwTeam .rk button{flex:none;min-height:36px;padding:0 12px;border-radius:99px;font-size:12px;background:rgba(255,255,255,.08)}#rwTeam .rk .on{background:#7c3aed}#rwTeam .p{margin-top:6px}#rwTeam .p.hid .nm,#rwTeam .p.hid .av{opacity:.4}#rwTeam .p .av{width:40px;height:40px;font-size:16px}#rwTeam .nm{flex:1;min-width:0;padding-left:4px}#rwTeam .nm b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px}#rwTeam .nm input{width:100%;height:36px;margin-top:2px}#rwTeam .sr{width:100%;margin-top:8px}#rwTeam .hits button{display:flex;align-items:center;gap:10px;width:100%;padding:4px 8px;text-align:left}#rwTeam .hits .av{width:36px;height:36px;font-size:15px}#rwTeam .add{width:100%;margin-top:12px;border:1.5px dashed rgba(196,181,253,.6);background:none}'
      + '#rwaPeople{width:100%}';
    document.head.appendChild(s);
  }
  function close() { if (el) el.remove(); el = null; edit = false; }
  /* เริ่มแก้: เติมคนที่มียศเข้ารายการจริง เพื่อให้จัดลำดับและใส่ตำแหน่งได้ */
  function startEdit() { data.forEach(function (g) { g.m = people(g).map(function (x) { return Object.assign({}, x); }); }); edit = true; paint(); }
  function read() { if (!edit || !el) return; el.querySelectorAll('.ed').forEach(function (s) { var g = data[+s.dataset.g]; if (!g) return; g.n = str(s.querySelector('[data-n]').value.trim(), 40) || g.n; s.querySelectorAll('[data-t]').forEach(function (i) { if (g.m[+i.dataset.m]) g.m[+i.dataset.m].t = str(i.value.trim(), 40); }); }); }
  var swap = function (L, i, d) { var j = i + d; if (j < 0 || j >= L.length) return; var t = L[i]; L[i] = L[j]; L[j] = t; };
  async function click(e) {
    if (e.target === el && !edit) return close(); var b = e.target.closest('[data-tm]'); if (!b) return; var k = b.dataset.tm, C = CU();
    if (k === 'x') return edit ? (edit = false, load()) : close();
    if (k === 'go') { var u = who(b.dataset.u); if (!u) return; close(); try { var cx = document.getElementById('btnCloseLeftDrawer'); if (cx) cx.click(); } catch (er) {} return openMemberProfile(u.id); }
    if (!isOwner() || !data) return; read(); var g = data[+b.dataset.g], d = +b.dataset.d, m = +b.dataset.m;
    if (k === 'edit') return startEdit(); if (k === 'cancel') { edit = false; return load(); }
    if (k === 'gm') swap(data, +b.dataset.g, d); else if (k === 'mm') swap(g.m, m, d);
    else if (k === 'gd') { if (!b.__s) { b.__s = 1; b.textContent = 'ลบ?'; return; } data.splice(+b.dataset.g, 1); }
    else if (k === 'ga') { if (data.length >= 20) return showToast('สร้างได้ไม่เกิน 20 หมวด', 'info'); data.push({ n: 'หมวดใหม่', r: [], m: [] }); }
    else if (k === 'gr') { var i = g.r.indexOf(b.dataset.r); if (i >= 0) g.r.splice(i, 1); else g.r.push(b.dataset.r); g.m = people(g).map(function (x) { return Object.assign({}, x); }); }
    else if (k === 'mx') { if (g.m[m].k) g.m.splice(m, 1); else if (g.m[m].h) delete g.m[m].h; else g.m[m].h = 1; }
    else if (k === 'pick') { if (g.m.some(function (x) { return x.u === b.dataset.u; })) return showToast('อยู่ในหมวดนี้แล้ว', 'info'); if (g.m.length >= 60) return showToast('หมวดละไม่เกิน 60 คน', 'info'); g.m.push({ u: b.dataset.u, t: '', k: 1 }); }
    else if (k === 'reset') data = clean(BASE).map(function (z) { z.m = people(z); return z; });
    else if (k === 'save') { b.disabled = true; try { await C.db.collection('config').doc('team').set({ groups: clean(data), ts: Date.now(), by: C.user.uid }); edit = false; paint(); showToast('บันทึกทีมงานแล้ว ทุกคนเห็นลำดับใหม่', 'success'); } catch (er) { b.disabled = false; showToast('บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง', 'warn'); } return; }
    paint(); if (k === 'ga') { var Bd = el.querySelector('.bd'); Bd.scrollTop = Bd.scrollHeight; }
  }
  var tm = 0;
  function search(i) {
    clearTimeout(tm); var q = i.value.trim().replace(/^@/, '').toLowerCase(), box = i.nextElementSibling, n = ++seq; if (!q) { box.innerHTML = ''; return; }
    var show = function (L) { if (n !== seq || !box.isConnected) return; box.innerHTML = L.filter(function (u) { return u && u.cloudUid; }).slice(0, 6).map(function (u) { return '<button type="button" data-tm="pick" data-g="' + i.dataset.g + '" data-u="' + E(u.cloudUid) + '"><span class="av">' + pic(u) + '</span><span>' + E(u.displayName || u.username) + ' <small>@' + E(u.username) + '</small></span></button>'; }).join('') || '<p class="tip">ไม่พบชื่อนี้</p>'; };
    var local = function () { return (state.users || []).filter(function (u) { return (String(u.displayName || '') + ' ' + String(u.username || '')).toLowerCase().indexOf(q) >= 0; }); };
    var L0 = local(); if (L0.length) show(L0); if (q.length < 2) return;
    tm = setTimeout(function () { var C = CU(); if (!C || !C.searchPeople) return; C.searchPeople(q).then(function (R) { var L = local(); (R || []).forEach(function (u) { if (L.indexOf(u) < 0) L.push(u); }); show(L); }).catch(function () { show(L0); }); }, 350);
  }
  window.rwTeam = { open: function () {
    if (!CU()) return showToast('เชื่อมต่อ Cloud ก่อนแล้วลองใหม่', 'info'); css(); close(); P = {};
    el = document.createElement('div'); el.id = 'rwTeam'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'ทีมงาน RealWorld');
    el.innerHTML = '<div class="sh"><div class="hd"><b>👥 ทีมงาน RealWorld</b><button type="button" data-tm="x" aria-label="ปิด">✕</button></div><div class="bd"></div><div class="fo"></div></div>';
    el.addEventListener('click', click); el.addEventListener('input', function (e) { if (e.target.matches('[data-s]')) search(e.target); }); document.body.appendChild(el); if (!data) data = clean(BASE); paint(); load();
  }, close: close };
  css(); document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#rwaPeople')) window.rwTeam.open(); });
})();
