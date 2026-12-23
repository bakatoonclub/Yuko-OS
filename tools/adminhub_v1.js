/* v2.467 ศูนย์จัดการระบบ: รวมเครื่องมือทีมงานเป็นหมวดหมู่หน้าเดียว — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwHub) return; window.__rwHub = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var C = function () { var c = window.YukoCloud; return c && c.ready && c.user ? c : null; };
  var role = function () { var c = C(); return c ? c.myRole : ''; };
  var staff = function () { return ['owner', 'admin', 'moderator'].indexOf(role()) >= 0; };
  var own = function () { return role() === 'owner'; };
  /* [หมวด, [ไอคอน, ชื่อ, คำอธิบาย, เฉพาะเจ้าของ, ทำอะไร, id]] */
  var CATS = [
    ['👥 ผู้ใช้', [
      ['🪪', 'จัดการผู้ใช้', 'ยศ สิทธิ์ ระงับ ยืนยันบัญชี เปลี่ยนชื่อ', 0, function () { window.YukoCloud.openAdminPanel(); }, 'users'],
      ['👁', 'ดูมุมมองตามยศ', 'ลองใช้แอปในสายตาของยศหรือคนนั้น', 1, function () { window.rwViewAs.open(); }, 'viewas'],
      ['👋', 'แจ้งเตือนสมาชิกใหม่', 'เลือกว่าใครได้รับแจ้งเตือน', 1, function () { window.rwNewMember.manage(); }, 'newmem'],
      ['🎼', 'เพลงในต่างโลก', 'อัปโหลดเพลง เสียงบรรยากาศ อนุมัติ และให้สิทธิ์ Sound Design', 1, function () { window.rwBgm.open(); }, 'music'],
      ['📦', 'กล่องดำจากเครื่อง', 'เครื่องที่ช้า ค้าง หรือหลุด พร้อมรายละเอียด', 1, function () { window.rwBox.open(); }, 'box'],
      ['🐞', 'รายงานและบั๊ก', 'ข้อเสนอแนะ รายงานผู้ใช้ ปิดงาน', 0, function () { $('btnAdminFeedback').click(); }, 'bugs'],
      ['🩺', 'ตรวจสุขภาพแอป', 'ฟีเจอร์และกฎฐานข้อมูลใช้ได้ครบไหม', 0, function () { window.rwBugDesk.check(); }, 'health'],
      ['🗳️', 'คำขออนุมัติ', 'ทีมงานขอลบ/แก้ เจ้าของตัดสิน', 0, function () { window.rwApprovals(); }, 'apr']]],
    ['🎵 เพลง', [
      ['➕', 'ลงเพลง OFFICIAL', 'MP3 WAV FLAC', 1, function () { window.rwSongEditor(null); }, 'song'],
      ['✨', 'สตูดิโอ RealWorld', 'เสียงพากย์ ตัวละคร งานของทีม', 1, function () { window.rwStudio(); }, 'voice'],
      ['🔑', 'สิทธิ์ส่งเพลง', 'เลือกแอดมินที่ส่งเพลงได้', 1, function () { window.rwMusicGrants(); }, 'grant'],
      ['🗂️', 'จัดการ/ลบเพลง', 'กรองตามสิทธิ์ ลบทีเดียว', 1, function () { window.rwMusicManage(); }, 'musman'],
      ['🎧', 'คลังเพลง', 'ฟัง แก้ไข ซ่อน ลบ', 0, function () { window.rwPlayer.open(); }, 'lib']]],
    ['💎 ผู้สนับสนุนและรางวัล', [
      ['🎁', 'ให้ RW / คอยน์', 'ค้นหาชื่อ ส่งให้ ดูประวัติรายคน', 1, function () { window.rwGive.open(); }, 'give'],
      ['✨', 'สิทธิ์ผู้สนับสนุน', 'เพิ่ม/ปิดสิทธิพิเศษ ให้สถานะ', 0, function () { window.rwSupporter.open(); }, 'perks'],
      ['🎟️', 'โค้ดของรางวัล', 'สร้างและปิดโค้ด', 1, function () { window.rwCodeAdmin(); }, 'codes']]],
    ['🧩 เนื้อหาและระบบ', [
      ['🤖', 'รายงานให้ AI', 'รวมบั๊ก+สเปกเครื่อง คัดลอกส่ง Claude/Codex', 1, function () { window.rwAiReport(); }, 'airep'],
      ['📌', 'งานค้างของระบบ', 'สิ่งที่เจ้าของต้องทำ', 1, function () { window.rwTodo.open(); }, 'todo'],
      ['📊', 'สเปกเครื่องผู้ใช้', 'ดูว่าใช้เครื่องแบบไหน', 1, function () { window.rwDevStats(); }, 'dev'],
      ['📜', 'ประวัติอัปเดต', 'ดูแบบแอดมิน', 0, function () { openChangelogModal(); }, 'log'],
      ['☁️', 'พื้นที่ Cloud', 'โควตาไฟล์ Cloudinary', 1, null, 'usage']]]
  ];
  function close() { var h = $('rwHub'); if (h) h.remove(); }
  async function usage(out) {
    out.textContent = 'กำลังดูพื้นที่…';
    try { var r = await cldWorker({ op: 'usage' }); if (!r.ok) throw 0; var j = r.j || {}; delete j.ok; out.textContent = JSON.stringify(j.usage || j).replace(/[{}"]/g, '').replace(/,/g, ' • ').slice(0, 400); }
    catch (e) { out.textContent = 'ดูพื้นที่ไม่สำเร็จ (ตรวจรหัส Cloudinary ใน Worker)'; }
  }
  async function stats() {
    var c = C(), box = document.querySelector('#rwHub .st'); if (!c || !box) return;
    var get = async function (q) { try { return String((await q.get()).docs.length); } catch (e) { return '–'; } };
    var v = await Promise.all([get(c.db.collection('approvals').where('status', '==', 'pending').limit(50)), get(c.db.collection('musicLib').limit(100)), get(c.db.collection('perks').limit(50))]);
    if (!box.isConnected) return;
    box.innerHTML = [['คำขอรออนุมัติ', v[0]], ['เพลงในคลัง', v[1]], ['สิทธิ์ผู้สนับสนุน', v[2]], ['โควตาอ่านวันนี้', (function () { var m = window.rwQuota && window.rwQuota.total(); return window.rwQuota && window.rwQuota.full() ? 'เต็ม' : m ? '~' + Math.min(100, Math.round(m.n / m.lim * 100)) + '%' : '–'; })()]].map(function (x) { return '<div><b>' + E(x[1]) + '</b><small>' + x[0] + '</small></div>'; }).join('');
  }
  function open() {
    if (!staff()) return showToast('เฉพาะทีมงานค่ะ', 'warn');
    close();
    var h = document.createElement('div'); h.id = 'rwHub';
    h.innerHTML = '<div class="sh"><div class="hd"><b>🛡️ ศูนย์จัดการระบบ</b><span>' + (own() ? '👑 เจ้าของ' : role() === 'admin' ? 'แอดมิน' : 'ผู้ดูแล') + '</span><button type="button" data-h="x" aria-label="ปิด">✕</button></div>' +
      '<input type="text" placeholder="ค้นหาเครื่องมือ"><div class="bd"><div class="st"></div>' + CATS.map(function (cat) {
        var t = cat[1].filter(function (x) { return !x[3] || own() || (x[5] === 'song' && window.rwMusicEditor) || (x[5] === 'voice' && window.rwVoiceActor); });
        return t.length ? '<section><h4>' + cat[0] + '</h4><div class="g">' + t.map(function (x) { return '<button type="button" data-h="' + x[5] + '"><i>' + x[0] + '</i><b>' + x[1] + '</b><small>' + x[2] + '</small></button>'; }).join('') + '</div></section>' : '';
      }).join('') + '<p data-out></p></div></div>';
    h.addEventListener('input', function (e) {
      var k = e.target.value.trim().toLowerCase();
      h.querySelectorAll('section').forEach(function (s) { var any = false; s.querySelectorAll('.g button').forEach(function (b) { var on = !k || (s.querySelector('h4').textContent + b.textContent).toLowerCase().indexOf(k) >= 0; b.hidden = !on; if (on) any = true; }); s.hidden = !any; });
    });
    h.addEventListener('click', function (e) {
      var b = e.target.closest('[data-h]'); if (!b) return; var k = b.dataset.h; if (k === 'x') return close();
      if (k === 'usage') return usage(h.querySelector('[data-out]'));
      var item; CATS.forEach(function (c) { c[1].forEach(function (x) { if (x[5] === k) item = x; }); });
      /* เครื่องมือเปิดซ้อนทับหน้านี้ ปิดแล้วกลับมาที่ศูนย์ */
      try { item[4](); } catch (er) { showToast('เปิดเครื่องมือนี้ไม่สำเร็จ', 'warn'); }
    });
    document.body.appendChild(h); stats();
  }
  window.rwAdminHub = { open: open, close: close };
  window.addEventListener('click', function (e) {
    var t = e.target && e.target.closest && e.target.closest('[data-ld-action="admin"]'); if (!t || !staff()) return;
    e.stopPropagation(); e.stopImmediatePropagation(); e.preventDefault();
    var x = $('btnCloseLeftDrawer'); if (x) x.click(); open();
  }, true);
  var css = document.createElement('style'); css.id = 'rwHubCss';
  css.textContent = '#rwHub{position:fixed;inset:0;z-index:8900;background:#0c0d14;color:#fff;display:flex;justify-content:center}#rwHub .sh{width:100%;height:100%;max-width:760px;display:flex;flex-direction:column;padding:max(env(safe-area-inset-top),12px) 12px 0}' +
    '#rwHub .hd{display:flex;align-items:center;gap:8px}#rwHub .hd b{font-size:17px}#rwHub .hd span{white-space:nowrap;font-size:11px;padding:3px 10px;border-radius:99px;background:rgba(251,191,36,.18);color:#fde68a}#rwHub .hd button{margin-left:auto;width:38px;height:38px;border-radius:99px;background:rgba(255,255,255,.1)}' +
    '#rwHub input{margin-top:10px;background:#171824;border:1px solid rgba(255,255,255,.12);border-radius:99px;padding:9px 15px;color:#fff}#rwHub .bd{flex:1;min-height:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding-bottom:calc(env(safe-area-inset-bottom) + 28px)}' +
    '#rwHub .st{display:flex;gap:8px;margin-top:10px}#rwHub .st>div{flex:1;text-align:center;padding:8px 4px;border-radius:15px;background:linear-gradient(145deg,rgba(99,102,241,.25),rgba(236,72,153,.14))}#rwHub .st b{display:block;font-size:19px}#rwHub .st small{font-size:10px;color:#cbd5e1}' +
    '#rwHub h4{font-size:12px;font-weight:900;color:#a5b4fc;margin:14px 2px 7px}#rwHub .g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}@media(min-width:640px){#rwHub .g{grid-template-columns:repeat(3,minmax(0,1fr))}}' +
    '#rwHub .g button{text-align:left;padding:10px 11px;border-radius:16px;background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.07)}#rwHub .g button[hidden],#rwHub section[hidden]{display:none}#rwHub .g i{font-style:normal;font-size:20px}#rwHub .g b{display:block;font-size:12.5px;margin-top:3px}#rwHub .g small{display:block;font-size:10.5px;color:#94a3b8;line-height:1.35}' +
    '#rwHub [data-out]{font-size:11.5px;color:#cbd5e1;margin-top:10px;word-break:break-word}' +
    'html.uiCov :is(#rwPetBub,#rwPet,#rwQOrb,#rwWcOrb,#rwEvBub,#rwFcBtn){visibility:hidden!important}';
  document.head.appendChild(css);
})();
