/* v2.450 การ์ด "เกี่ยวกับแอป" ใหม่ + ระบบขออนุมัติ (approvals): ทีมงานส่งคำขอ เจ้าของคนเดียวเป็นผู้อนุมัติ
   ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwApr) return; window.__rwApr = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var isOwner = function () { var C = CU(); return !!(C && C.myRole === 'owner'); };
  var isStaff = function () { var C = CU(); if (!C) return false; if (['admin', 'moderator', 'manager'].indexOf(C.myRole) >= 0) return true; try { return !!isCloudStaff(); } catch (e) { return false; } };
  var myName = function () { var u = (state.users || []).find(function (x) { return x.id === state.currentUserId; }) || {}; return String(u.displayName || u.username || 'ทีมงาน').slice(0, 60); };
  var LOGO = 'icons/icon-192.png';
  var about = (function () { try { return JSON.parse(localStorage.getItem('rw_about') || '{}') || {}; } catch (e) { return {}; } })();
  var safeImg = function (v) { return /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/.test(v || '') ? v : ''; };
  var pending = [], un = null, unUid = '', loadedAbout = 0;

  var css = document.createElement('style'); css.id = 'rwAprCss'; css.textContent =
    '#rwAbout.rw-about{position:relative;overflow:hidden;text-align:center;padding:20px 14px 14px;border-radius:26px;border:1px solid rgba(196,181,253,.28);background:radial-gradient(260px 140px at 50% -20px,rgba(167,139,250,.38),transparent 70%),radial-gradient(220px 160px at 100% 100%,rgba(244,114,182,.18),transparent 70%),#151327;box-shadow:0 12px 30px -18px rgba(167,139,250,.8)}' +
    '#rwAbout .rwa-top{flex-direction:column;gap:8px}#rwAbout .rwa-logo{width:86px;height:86px;border-radius:24px;padding:0;overflow:hidden;background:none;box-shadow:0 14px 30px -10px rgba(167,139,250,.9),0 0 0 1px rgba(255,255,255,.18);animation:rwaFloat 3.6s ease-in-out infinite}#rwAbout .rwa-logo img{width:100%;height:100%;object-fit:cover}@keyframes rwaFloat{50%{transform:translateY(-6px)}}' +
    '#rwAbout .rwa-t{align-items:center;flex:none}#rwAbout .rwa-t b{font-size:22px;font-weight:900;letter-spacing:.3px;background:linear-gradient(90deg,#fff,#f9a8d4,#c4b5fd);-webkit-background-clip:text;background-clip:text;color:transparent}#rwAbout .rwa-tag{font-size:12px;color:#cbd5e1;margin-top:4px;white-space:pre-wrap}' +
    '#rwAbout .rwa-b{min-height:44px;border-radius:16px}#rwaTeam{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:10px}#rwaTeam button,.rwApr .bt{min-height:36px;padding:0 14px;border-radius:99px;font-size:12px;font-weight:800;color:#e2e8f0;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.12)}.rwApr .bt.pri{background:#0866FF;border:0}.rwApr .bt.bad{background:#7f1d1d;border:0}' +
    '.rwApr{position:fixed;inset:0;z-index:9705;background:rgba(2,6,23,.76);display:flex;align-items:flex-end;justify-content:center}@media(min-width:640px){.rwApr{align-items:center}}.rwApr .sh{width:100%;max-width:500px;max-height:88dvh;overflow-y:auto;background:#1b1c22;color:#fff;border-radius:24px 24px 0 0;padding:14px 14px max(env(safe-area-inset-bottom),18px)}@media(min-width:640px){.rwApr .sh{border-radius:24px}}.rwApr .it{margin-top:8px;padding:10px 12px;border-radius:16px;background:rgba(255,255,255,.06);font-size:12.5px}.rwApr textarea{width:100%;min-height:74px;background:#121318;border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:9px 12px;font-size:15px;color:#fff;margin-top:8px}';
  document.head.appendChild(css);

  function paintAbout() {
    var box = $('rwAbout'); if (!box) return;
    var lg = box.querySelector('.rwa-logo'); var src = safeImg(about.logo) || LOGO;
    if (lg && lg.dataset.src !== src) { lg.dataset.src = src; lg.innerHTML = '<img src="' + src + '" alt="โลโก้ RealWorld">'; }
    var t = box.querySelector('.rwa-t'); if (t) { var g = t.querySelector('.rwa-tag'); if (!g) { g = document.createElement('div'); g.className = 'rwa-tag'; t.appendChild(g); } var txt = about.tagline || 'โลกใบเล็กของเรา • เพื่อน น้อง และความทรงจำ'; if (g.textContent !== txt) g.textContent = txt; }
    var team = $('rwaTeam'), can = isOwner() || isStaff();
    if (!can) { if (team) team.remove(); return; }
    if (!team) { team = document.createElement('div'); team.id = 'rwaTeam'; var row = box.querySelector('.rwa-row'); if (row) row.parentNode.insertBefore(team, row.nextSibling); else box.appendChild(team); }
    var h = '<button type="button" data-ap="edit">✏️ แก้โลโก้/คำโปรย</button><button type="button" data-ap="list">' + (isOwner() ? '✅ คำขออนุมัติ' + (pending.length ? ' (' + pending.length + ')' : '') : '📝 ส่งคำขอถึงเจ้าของ') + '</button>';
    if (team.__h !== h) { team.innerHTML = h; team.__h = h; }
  }

  function sheet(html, onClick) {
    close(); var b = document.createElement('div'); b.className = 'rwApr'; b.id = 'rwAprSheet'; b.innerHTML = '<div class="sh">' + html + '</div>';
    b.addEventListener('click', function (e) { if (e.target === b) return close(); onClick(e, b); });
    document.body.appendChild(b); return b;
  }
  function close() { var b = $('rwAprSheet'); if (b) b.remove(); }

  async function request(type, data, reason) {
    var C = CU(); if (!C) return false;
    try { await C.db.collection('approvals').add({ type: type, data: data, reason: String(reason || '').slice(0, 300), by: C.user.uid, byName: myName(), ts: Date.now(), status: 'pending' }); showToast('ส่งคำขอถึงเจ้าของแล้ว รออนุมัติค่ะ', 'success'); return true; }
    catch (e) { showToast('ส่งคำขอไม่สำเร็จ' + (e && e.code === 'permission-denied' ? ' (ต้องวางกฎ Firestore ใหม่ หรือบัญชีนี้ไม่ใช่ทีมงาน)' : ''), 'warn'); return false; }
  }
  async function apply(x) {
    var C = CU();
    if (x.type === 'about') await C.db.collection('config').doc('about').set({ logo: safeImg(x.data.logo), tagline: String(x.data.tagline || '').slice(0, 160), by: x.by, ts: Date.now() });
    else if (x.type === 'other' && x.data && x.data.songId) await C.db.collection('musicLib').doc(String(x.data.songId)).update({ hidden: true });
    else if (x.type === 'apply') await window.rwApply.grant(x);
    else if (x.type === 'song') await C.db.collection('musicLib').doc().set(Object.assign({}, x.data, { by: C.user.uid, ts: Date.now() }));
    else if (x.type === 'delpost') { await C.db.collection('posts').doc(String(x.data.id)).delete(); state.feedPosts = (state.feedPosts || []).filter(function (p) { return p.id !== x.data.id; }); saveState(); try { renderFeedPosts(); } catch (e) {} }
  }

  function editAbout() {
    var logo = safeImg(about.logo);
    var el = sheet('<b style="font-size:16px">✏️ โลโก้และคำโปรย</b><div style="text-align:center;margin-top:10px"><img data-pv src="' + (logo || LOGO) + '" style="width:96px;height:96px;border-radius:26px;object-fit:cover;margin:0 auto"></div><div style="display:flex;gap:8px;justify-content:center;margin-top:8px"><label class="bt" style="display:inline-flex;align-items:center;cursor:pointer">🖼️ เลือกรูป<input type="file" accept="image/*" style="display:none"></label><button type="button" class="bt" data-ap="def">ใช้รูปเดิมของแอป</button></div><textarea maxlength="160" placeholder="คำโปรยใต้ชื่อแอป">' + E(about.tagline || '') + '</textarea>' +
      (isOwner() ? '' : '<p style="font-size:11.5px;color:#fde68a;margin-top:6px">การแก้ไขนี้จะมีผลเมื่อเจ้าของอนุมัติ</p>') +
      '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px"><button type="button" class="bt" data-ap="x">ยกเลิก</button><button type="button" class="bt pri" data-ap="ok">' + (isOwner() ? 'บันทึก' : 'ส่งขออนุมัติ') + '</button></div>',
      async function (e) {
        var b = e.target.closest('[data-ap]'); if (!b) return; var k = b.dataset.ap;
        if (k === 'x') return close();
        if (k === 'def') { logo = ''; el.querySelector('[data-pv]').src = LOGO; return; }
        var data = { logo: logo, tagline: el.querySelector('textarea').value.trim() }; b.disabled = true;
        if (isOwner()) { try { await apply({ type: 'about', data: data, by: CU().user.uid }); about = data; showToast('บันทึกแล้ว', 'success'); close(); paintAbout(); } catch (er) { b.disabled = false; showToast('บันทึกไม่สำเร็จ ลองใหม่', 'warn'); } }
        else if (await request('about', data, 'แก้โลโก้/คำโปรย')) close(); else b.disabled = false;
      });
    el.querySelector('input[type=file]').addEventListener('change', async function (e) {
      var f = e.target.files && e.target.files[0]; if (!f) return;
      try { var c = await compressImageToMedia(f, 384, 0.86, 200000); logo = safeImg(c.dataUrl); if (!logo) throw new Error('x'); el.querySelector('[data-pv]').src = logo; } catch (er) { showToast('อ่านรูปไม่สำเร็จ ลองรูปอื่นค่ะ', 'warn'); }
    });
  }

  var TYPE = { about: '🎨 แก้โลโก้/คำโปรย', delpost: '🗑️ ขอลบโพสต์', other: '📝 คำขออื่น', song: '🎵 ส่งเพลงเข้าคลัง', apply: '🌟 ใบสมัครร่วมทีม' };
  function row(x) {
    var d = x.data || {};
    var body = x.type === 'apply' ? window.rwApply.html(x) : x.type === 'about' ? (safeImg(d.logo) ? '<img src="' + d.logo + '" style="width:54px;height:54px;border-radius:14px;margin-top:6px">' : '') + '<div>' + E(d.tagline) + '</div>' : x.type === 'delpost' ? '<div style="color:#cbd5e1">โพสต์ของ ' + E(d.author) + ': “' + E(d.preview) + '”</div>' : x.type === 'song' ? '<div><b>' + E(d.title) + '</b> — ' + E(d.artist) + '<br><small>สิทธิ์: ' + E(d.license) + (d.link ? ' • ' + E(d.link) : '') + (d.copyright ? ' • ' + E(d.copyright) : '') + '</small></div>' + (/^https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/[A-Za-z0-9_,:.\/-]+$/.test(d.url || '') ? '<audio controls preload="none" src="' + E(d.url) + '" style="width:100%;margin-top:6px"></audio>' : '') + (d.lyrics ? '<details><summary>เนื้อเพลง</summary><div style="white-space:pre-wrap">' + E(d.lyrics) + '</div></details>' : '') : '';
    var when = new Date(x.ts).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' });
    return '<div class="it"><b>' + (TYPE[x.type] || x.type) + '</b> <span style="color:#94a3b8">• ' + E(x.byName) + ' • ' + when + '</span>' + body + (x.reason ? '<div style="margin-top:4px">เหตุผล: ' + E(x.reason) + '</div>' : '') +
      (isOwner() ? '<div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="bt pri" data-ap="yes" data-id="' + E(x.id) + '">อนุมัติ</button><button type="button" class="bt bad" data-ap="no" data-id="' + E(x.id) + '">ไม่อนุมัติ</button></div>' : '<div style="margin-top:4px;font-weight:800;color:' + (x.status === 'approved' ? '#86efac' : x.status === 'rejected' ? '#fca5a5' : '#fde68a') + '">' + (x.status === 'approved' ? '✅ อนุมัติแล้ว' : x.status === 'rejected' ? '✖ ไม่อนุมัติ' : '⏳ รออนุมัติ') + '</div>') + '</div>';
  }
  window.rwApprovals = function () { return list(); };
  async function list() {
    var C = CU(); if (!C) return;
    var rows = pending;
    if (!isOwner()) { try { var s = await C.db.collection('approvals').where('by', '==', C.user.uid).limit(30).get(); rows = s.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }).sort(function (a, b) { return b.ts - a.ts; }); } catch (e) { rows = []; } }
    sheet('<b style="font-size:16px">' + (isOwner() ? '✅ คำขอรออนุมัติ' : '📝 คำขอถึงเจ้าของ') + '</b>' +
      (isOwner() ? '' : '<textarea maxlength="300" placeholder="อยากให้แก้หรือจัดการอะไร (เช่น เปลี่ยนยศ แก้ไอเทม)"></textarea><button type="button" class="bt pri" data-ap="send" style="width:100%;margin-top:8px">ส่งคำขอ</button>') +
      (rows.length ? rows.map(row).join('') : '<p style="text-align:center;color:#94a3b8;font-size:12px;padding:22px 0">ยังไม่มีคำขอ</p>') + '<button type="button" class="bt" data-ap="x" style="width:100%;margin-top:10px">ปิด</button>',
      async function (e, el) {
        var b = e.target.closest('[data-ap]'); if (!b) return; var k = b.dataset.ap;
        if (k === 'x') return close();
        if (k === 'send') { var t = el.querySelector('textarea').value.trim(); if (!t) return; b.disabled = true; if (await request('other', {}, t)) { close(); list(); } else b.disabled = false; return; }
        var x = pending.find(function (p) { return p.id === b.dataset.id; }); if (!x) return; b.disabled = true;
        try { if (k === 'yes') await apply(x); await CU().db.collection('approvals').doc(x.id).update({ status: k === 'yes' ? 'approved' : 'rejected', decidedAt: Date.now() }); if (window.rwTellTeam) window.rwTellTeam(x.by, (k === 'yes' ? '🎉 อนุมัติแล้ว: ' : 'คำขอยังไม่ผ่าน: ') + (x.type === 'song' ? 'เพลง “' + String((x.data || {}).title || '').slice(0, 50) + '”' : (x.type === 'apply' ? 'สมัครเป็น' + ((window.rwApply.roles[(x.data || {}).role] || [])[0] || 'ทีมงาน') : TYPE[x.type] || 'คำขอของคุณ'))); pending = pending.filter(function (p) { return p.id !== x.id; }); loadedAbout = 0; load(); close(); list(); }
        catch (er) { b.disabled = false; showToast(er && er.say ? er.say : 'ทำรายการไม่สำเร็จ' + (er && er.code === 'permission-denied' ? ' (ต้องวางกฎ Firestore ใหม่)' : ''), 'warn'); }
      });
  }

  function load() {
    var C = CU(); if (!C) return;
    if (Date.now() - loadedAbout > 10 * 60000) { loadedAbout = Date.now(); C.db.collection('config').doc('about').get().then(function (s) { about = s.exists ? s.data() : {}; try { localStorage.setItem('rw_about', JSON.stringify(about)); } catch (e) {} paintAbout(); }).catch(function () {}); }
    if (isOwner() && unUid !== C.user.uid) {
      unUid = C.user.uid; if (un) { try { un(); } catch (e) {} }
      un = C.db.collection('approvals').where('status', '==', 'pending').limit(50).onSnapshot(function (s) {
        pending = s.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }).sort(function (a, b) { return b.ts - a.ts; });
        if (pending.length && window.rwUiNotice) window.rwUiNotice({ key: 'apr-' + pending[0].id, kind: 'tag', title: 'มีคำขอรออนุมัติ ' + pending.length + ' รายการ', body: pending[0].byName + ' • ' + (pending[0].type === 'apply' ? 'สมัครเป็น' + ((window.rwApply.roles[(pending[0].data || {}).role] || [])[0] || 'ทีมงาน') : TYPE[pending[0].type] || ''), action: list, hold: 6000 });
        paintAbout();
      }, function () { unUid = ''; });
    }
  }
  setInterval(function () { try { load(); paintAbout(); } catch (e) {} }, 4000); setTimeout(paintAbout, 600);

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('#rwaTeam [data-ap]'); if (!a) return;
    if (a.dataset.ap === 'edit') editAbout(); else list();
  });

  /* ทีมงานกดลบโพสต์คนอื่น → กลายเป็นคำขอ (ดักก่อนตัวลบเดิม) */
  window.addEventListener('click', function (e) {
    var t = e.target && e.target.closest && e.target.closest('[data-del-post]'); if (!t || isOwner()) return;
    var p = (state.feedPosts || []).find(function (x) { return x.id === t.dataset.delPost; }); if (!p || p.authorId === state.currentUserId) return;
    e.stopPropagation(); e.stopImmediatePropagation(); e.preventDefault();
    if (!CU() || !p.cloud) return showToast('ต้องให้เจ้าของระบบเป็นผู้ลบค่ะ', 'warn');
    var el = sheet('<b style="font-size:16px">🗑️ ขอลบโพสต์ของ ' + E(p.authorName) + '</b><textarea maxlength="300" placeholder="เหตุผลที่ควรลบ"></textarea><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px"><button type="button" class="bt" data-ap="x">ยกเลิก</button><button type="button" class="bt pri" data-ap="ok">ส่งขออนุมัติ</button></div>', async function (ev) {
      var b = ev.target.closest('[data-ap]'); if (!b) return; if (b.dataset.ap === 'x') return close();
      var why = el.querySelector('textarea').value.trim(); if (!why) return showToast('ใส่เหตุผลก่อนนะคะ', 'warn'); b.disabled = true;
      if (await request('delpost', { id: p.id, author: String(p.authorName || '').slice(0, 60), preview: String(p.text || '[รูป/วิดีโอ]').slice(0, 80) }, why)) close(); else b.disabled = false;
    });
  }, true);
})();
