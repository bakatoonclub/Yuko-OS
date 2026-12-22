/* v2.475 จัดการคลังเพลง (เจ้าของ): กรองตามสิทธิ์/หมวด เลือกหลายเพลง ซ่อนหรือลบทีเดียว — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwMusMan) return; window.__rwMusMan = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db && C.myRole === 'owner' ? C : null; };
  var LIC = { own: 'เพลงของเรา', permission: 'ได้รับอนุญาต', free: 'ปลอดค่าลิขสิทธิ์', cc: 'Creative Commons', none: 'ยังไม่ระบุสิทธิ์', cover: 'เพลงคัฟเวอร์' };
  var FILTERS = [['all', 'ทั้งหมด'], ['other', '©️ ลิขสิทธิ์ของผู้อื่น'], ['own', LIC.own], ['permission', LIC.permission], ['free', LIC.free], ['cc', 'CC'], ['cover', '🎤 คัฟเวอร์'], ['none', LIC.none]];
  var rows = [], pick = {}, flt = 'all', mood = '', busy = false;
  var lic = function (x) { return /^คัฟเวอร์จาก:/.test(x.copyright || '') ? 'cover' : LIC[x.license] ? x.license : 'none'; };
  function shown() {
    var k = (($('rwMuMan') || document).querySelector('[data-k]') || {}).value || ''; k = k.trim().toLowerCase();
    return rows.filter(function (x) {
      return (flt === 'all' || (flt === 'other' ? lic(x) !== 'own' : lic(x) === flt)) && (!mood || x.mood === mood) && (!k || [x.title, x.artist, x.copyright, x.album].join(' ').toLowerCase().indexOf(k) >= 0);
    });
  }
  function draw() {
    var el = $('rwMuMan'); if (!el) return; var list = shown();
    el.querySelector('.fl').innerHTML = FILTERS.map(function (f) { return '<button type="button" data-f="' + f[0] + '"' + (flt === f[0] ? ' class="on"' : '') + '>' + f[1] + '</button>'; }).join('');
    el.querySelector('.ls').innerHTML = list.length ? list.map(function (x) {
      return '<label class="r"><input type="checkbox" value="' + E(x.id) + '"' + (pick[x.id] ? ' checked' : '') + '><button type="button" class="pl" data-play="' + E(x.id) + '" aria-label="ฟังเพลง">▶</button><span><b>' + E(x.title) + '</b><small>' + E([x.artist, LIC[lic(x)], x.mood, x.hidden ? 'ซ่อนอยู่' : ''].filter(Boolean).join(' • ')) + '</small></span></label>';
    }).join('') : '<p class="em">ไม่มีเพลงตามตัวกรองนี้</p>';
    count();
  }
  function chosen() { return rows.filter(function (x) { return pick[x.id]; }); }
  function count() {
    var el = $('rwMuMan'), n = chosen().length, v = shown().length;
    el.querySelector('[data-n]').textContent = 'เลือก ' + n + ' เพลง • แสดง ' + v + ' จาก ' + rows.length;
    el.querySelectorAll('[data-a="hide"],[data-a="show"],[data-a="del"]').forEach(function (b) { b.disabled = !n || busy; });
  }
  async function act(kind) {
    var C = CU(), list = chosen(); if (!C || !list.length || busy) return;
    if (kind === 'del' && !(await yukoConfirm('ลบ ' + list.length + ' เพลงถาวร กู้คืนไม่ได้ โพสต์และ Story ที่ใช้เพลงเหล่านี้จะไม่มีเสียง (ถ้าแค่อยากปิดไว้ก่อน ให้ใช้ "ซ่อน")', 'ลบถาวร'))) return;
    busy = true; count(); var ok = 0, fail = 0;
    for (var i = 0; i < list.length; i++) {
      var x = list[i], ref = C.db.collection('musicLib').doc(x.id);
      try {
        if (kind === 'del') {
          await ref.delete(); rows = rows.filter(function (y) { return y.id !== x.id; });
          /* ลบไฟล์เสียงบน Cloud ด้วย (ไม่สำเร็จจะเข้าคิวลองใหม่) */
          var pid = String(x.pid || (window.cldPidOf && window.cldPidOf(x.url)) || ''); if (pid && window.cldDeleteTargets) await window.cldDeleteTargets([{ pid: pid, rt: 'video' }]);
        } else { await ref.update({ hidden: kind === 'hide' }); x.hidden = kind === 'hide'; }
        delete pick[x.id]; ok++;
      } catch (e) { fail++; }
      var st = document.querySelector('#rwMuMan [data-n]'); if (st) st.textContent = 'กำลังทำ ' + (i + 1) + '/' + list.length;
    }
    busy = false; draw();
    showToast((kind === 'del' ? 'ลบแล้ว ' : kind === 'hide' ? 'ซ่อนแล้ว ' : 'แสดงแล้ว ') + ok + ' เพลง' + (fail ? ' • ไม่สำเร็จ ' + fail + ' (ต้องวางกฎ Firestore ใหม่?)' : ''), fail ? 'warn' : 'success');
  }
  async function open() {
    var C = CU(); if (!C) return showToast('เฉพาะเจ้าของค่ะ', 'warn');
    var old = $('rwMuMan'); if (old) old.remove();
    pick = {}; flt = 'all'; mood = ''; rows = []; busy = false;
    var el = document.createElement('div'); el.id = 'rwMuMan';
    el.innerHTML = '<div class="sh"><div class="hd"><b>🗂️ จัดการคลังเพลง</b><button type="button" data-a="x">✕</button></div><input type="text" data-k placeholder="ค้นหาชื่อเพลง ศิลปิน เจ้าของลิขสิทธิ์"><div class="fl"></div><select data-mood><option value="">ทุกหมวดอารมณ์</option>' + ['ชิล', 'สดใส', 'เศร้า', 'โรแมนติก', 'มันส์', 'อนิเมะ', 'คอสเพลย์', 'บรรเลง'].map(function (m) { return '<option>' + m + '</option>'; }).join('') + '</select>' +
      '<div class="tl"><button type="button" data-a="all">เลือกทั้งหมดที่แสดง</button><button type="button" data-a="none">ล้าง</button><small data-n></small></div><div class="ls"><p class="em">กำลังโหลด…</p></div>' +
      '<div class="ft"><button type="button" data-a="hide">🙈 ซ่อน</button><button type="button" data-a="show">👁️ แสดง</button><button type="button" data-a="del" class="bad">🗑️ ลบถาวร</button></div></div>';
    el.addEventListener('input', function (e) { if (e.target.hasAttribute('data-k')) draw(); });
    el.addEventListener('change', function (e) {
      if (e.target.hasAttribute('data-mood')) { mood = e.target.value; return draw(); }
      if (e.target.type === 'checkbox') { if (e.target.checked) pick[e.target.value] = 1; else delete pick[e.target.value]; count(); }
    });
    el.addEventListener('click', function (e) {
      var pl = e.target.closest('[data-play]'); if (pl) { e.preventDefault(); var song = rows.filter(function (y) { return y.id === pl.dataset.play; })[0]; if (song && window.rwPlayer) { window.rwPlayer.open(song.url, song.title); var mp = document.getElementById('rwMplay'); if (mp) mp.style.zIndex = '9800'; } return; }
      var f = e.target.closest('[data-f]'); if (f) { flt = f.dataset.f; pick = {}; return draw(); }
      var b = e.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a;
      if (a === 'retry') open(); else if (a === 'x') { if (!busy) el.remove(); } else if (a === 'all') { shown().forEach(function (x) { pick[x.id] = 1; }); draw(); } else if (a === 'none') { pick = {}; draw(); } else act(a);
    });
    document.body.appendChild(el);
    var put = function (docs) { rows = docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }).sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); }); draw(); };
    /* แสดงจากแคชในเครื่องก่อนทันที แล้วค่อยอัปเดตจากคลาวด์ */
    try { var c = await C.db.collection('musicLib').get({ source: 'cache' }); if (c.docs.length && !rows.length) put(c.docs); } catch (e) {}
    try { put(window.rwMusicDocs ? await window.rwMusicDocs(C.db) : (await C.db.collection('musicLib').limit(100).get()).docs); var full = await C.db.collection('musicLib').limit(500).get(); if (full.docs.length >= rows.length) put(full.docs); }
    catch (e) { if (!rows.length) el.querySelector('.ls').innerHTML = '<p class="em">โหลดไม่สำเร็จ <button type="button" data-a="retry">ลองใหม่</button></p>'; }
  }
  window.rwMusicManage = open;
  var css = document.createElement('style'); css.id = 'rwMuManCss';
  css.textContent = '#rwMuMan{position:fixed;inset:0;z-index:9730;background:rgba(2,6,23,.84);display:flex;align-items:flex-end;justify-content:center;color:#fff}@media(min-width:640px){#rwMuMan{align-items:center}}#rwMuMan .sh{width:100%;max-width:520px;height:92dvh;display:flex;flex-direction:column;gap:8px;padding:12px 12px max(env(safe-area-inset-bottom),12px);border-radius:24px 24px 0 0;background:#14121f}' +
    '#rwMuMan .hd{display:flex;justify-content:space-between;align-items:center}#rwMuMan input[type=text],#rwMuMan select{flex:none;background:#0f0d18;border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:8px 12px;color:#fff}#rwMuMan .fl{flex:none;display:flex;gap:5px;overflow-x:auto}#rwMuMan .fl button{flex:none;padding:6px 11px;border-radius:99px;font-size:11px;font-weight:800;background:rgba(255,255,255,.08)}#rwMuMan .fl button.on{background:#22d3ee;color:#04222b}' +
    '#rwMuMan .tl{flex:none;display:flex;gap:6px;align-items:center;flex-wrap:wrap}#rwMuMan .tl button{padding:6px 11px;border-radius:99px;font-size:11.5px;font-weight:800;background:rgba(255,255,255,.1)}#rwMuMan .tl small{font-size:11px;color:#94a3b8}' +
    '#rwMuMan .ls{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain}#rwMuMan .r{display:flex;gap:10px;align-items:center;padding:8px;border-radius:13px;cursor:pointer}#rwMuMan .r:has(input:checked){background:rgba(239,68,68,.18)}#rwMuMan .r input{flex:none;width:20px;height:20px}#rwMuMan .r span{min-width:0}#rwMuMan .r b,#rwMuMan .r small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rwMuMan .r b{font-size:13px}#rwMuMan .r small{font-size:11px;color:#94a3b8}' +
    '#rwMuMan .r .pl{flex:none;width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#8b5cf6,#ec4899);color:#fff;font-size:12px}' +
    '#rwMuMan .ft{flex:none;display:flex;gap:7px}#rwMuMan .ft button{flex:1;min-height:42px;border-radius:99px;font-size:12.5px;font-weight:800;background:rgba(255,255,255,.12)}#rwMuMan .ft .bad{background:#b91c1c}#rwMuMan button:disabled{opacity:.4}#rwMuMan .em{text-align:center;color:#94a3b8;font-size:12px;padding:26px 0}' +
    'body:has(#rwMuMan) :is(#rwPetBub,#rwPet,#rwQOrb,#rwWcOrb,#rwEvBub,#rwFcBtn){visibility:hidden!important}';
  document.head.appendChild(css);
})();
