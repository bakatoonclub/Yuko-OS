/* v2.448 คอมเมนต์ต้องขึ้น Cloud: ช่องคอมเมนต์ใต้การ์ด/สติกเกอร์/หน้าโปรไฟล์ เดิมเก็บแค่ในเครื่อง
   ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwCmt) return; window.__rwCmt = 1;
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var me = function () { return (state.users || []).find(function (x) { return x.id === state.currentUserId; }) || {}; };
  var post = function (id) { return (state.feedPosts || []).find(function (x) { return x.id === id; }); };
  var shared = function (p) { return !!(p && (p.cloud || (p.authorId === me().id && p._cs))); };
  var docId = function (p) { var C = CU(); return C && shared(p) ? (p.cloud ? p.id : C.user.uid + '_' + p.id) : ''; };
  var ownerUid = function (p) { var C = CU(); if (!p.cloud) return C.user.uid; var u = (state.users || []).find(function (x) { return x.id === p.authorId; }); return (u && u.cloudUid) || String(p.id).split('_')[0]; };
  var col = function (id) { return CU().db.collection('posts').doc(id).collection('comments'); };
  var cache = {}, busy = {};

  var css = document.createElement('style'); css.id = 'rwCmtCss'; css.textContent =
    '.rwCp img,.rwCp video{display:block;margin-top:5px;max-width:min(100%,220px);max-height:180px;border-radius:12px;object-fit:cover}article:has(:not(.hidden)>[data-elist]) .rwCp{display:none}' +
    '[data-elist] button[data-eng="creact"][data-cid]:not([data-pick]),[data-elist] button[data-eng="cpick"],[data-elist] button[data-eng="creply"],[data-elist] button[data-eng="cdel"]{min-height:0!important;height:auto!important;min-width:0!important;padding:3px 2px!important;background:transparent!important;border:0!important;box-shadow:none!important;font-size:11.5px!important}' +
    '[data-elist] button[data-eng="cdel"]{margin-left:8px;color:#94a3b8!important}' +
    '.rwCp{margin-top:6px;display:flex;flex-direction:column;gap:5px}.rwCp>div{font-size:12.5px;line-height:1.45;padding:6px 11px;border-radius:14px;background:rgba(30,41,59,.8);color:#e2e8f0;word-break:break-word;white-space:pre-wrap}.rwCp b{color:#7dd3fc;margin-right:6px}.rwCp button{align-self:flex-start;font-size:11.5px;font-weight:700;color:#93c5fd;padding:4px 2px}';
  document.head.appendChild(css);

  async function add(id, text, ts) {
    var u = me();
    await col(id).add({ authorUid: CU().user.uid, authorName: u.displayName || u.username || '', ts: ts || Date.now(), text: String(text).slice(0, 500) });
    delete cache[id];
  }
  /* คอมเมนต์ของเราที่เคยค้างในเครื่อง → ส่งตามขึ้น Cloud */
  async function migrate(p, id) {
    var mineId = me().id, left = (p.comments || []).filter(function (c) { return c && !c.cl && c.authorId === mineId && (c.text || c.sticker); });
    if (!left.length || busy[id]) return; busy[id] = 1;
    try { for (var i = 0; i < left.length; i++) { await add(id, left[i].text || left[i].sticker, left[i].ts); left[i].cl = 1; saveState(); } } catch (e) {}
    busy[id] = 0;
  }
  function paint(art, id, rows) {
    var p = post(art.dataset.pid); var old = art.querySelector('.rwCp'); if (old) old.remove();
    var local = art.querySelector('.yc-list');
    if (local && p) local.style.display = (p.comments || []).every(function (c) { return c.cl; }) ? 'none' : '';
    var n = art.querySelector('[data-ecc]'); if (n) n.textContent = rows.length ? rows.length + ' ' : '';
    if (!rows.length) return;
    var box = document.createElement('div'); box.className = 'rwCp';
    box.innerHTML = (rows.length > 3 ? '<button type="button" data-cp-all>ดูคอมเมนต์ทั้งหมด ' + rows.length + ' รายการ</button>' : '') +
      rows.slice(-3).map(function (c) {
        var media = [], txt = String(c.text || '').replace(/https:\/\/res\.cloudinary\.com\/v2kacv7m\/(image|video)\/upload\/[A-Za-z0-9_,:.\/-]+/g, function (u, k) { media.push([k, u]); return ''; }).trim();
        return '<div data-cp-all><b>' + E(c.authorName || 'สมาชิก') + '</b>' + E(txt) + media.map(function (m) { return m[0] === 'image' ? '<img src="' + E(m[1]) + '" alt="รูปแนบ" loading="lazy">' : '<video src="' + E(m[1]) + '" controls playsinline preload="metadata"></video>'; }).join('') + '</div>';
      }).join('');
    var comp = art.querySelector('.rw-comp'); if (comp) art.insertBefore(box, comp); else art.appendChild(box);
  }
  async function load(art, force) {
    var p = post(art.dataset.pid), id = docId(p); if (!id) return;
    await migrate(p, id);
    var c = cache[id];
    if (force || !c || Date.now() - c.t > 30000) {
      try { var s = await col(id).orderBy('ts', 'desc').limit(80).get(); c = cache[id] = { t: Date.now(), rows: s.docs.map(function (d) { return d.data(); }).reverse() }; } catch (e) { return; }
    }
    if (art.isConnected) paint(art, id, c.rows);
  }
  function scan(root) { Array.prototype.slice.call((root || document).querySelectorAll('article[data-pid]'), 0, 20).forEach(function (a) { load(a); }); }
  if (window.yukoEngage) { var hy = window.yukoEngage.hydrate; window.yukoEngage.hydrate = function (root) { var r = hy.apply(this, arguments); try { scan(root); } catch (e) {} return r; }; }
  setInterval(function () { if (!document.hidden && CU()) document.querySelectorAll('article[data-pid]').forEach(function (a) { var r = a.getBoundingClientRect(); if (r.height && r.bottom > 0 && r.top < innerHeight) load(a); }); }, 12000);

  async function send(art, p, text, inp, imgKey) {
    var id = docId(p);
    if (!id) return showToast('ต้องเข้าสู่ระบบ Cloud ก่อนจึงจะคอมเมนต์ได้ค่ะ', 'warn');
    if (busy['s' + id]) return; busy['s' + id] = 1;
    try {
      var img = imgKey && typeof pendingCmtImages !== 'undefined' ? pendingCmtImages[imgKey] : '';
      if (img) { var blob = await (await fetch(img)).blob(); var url = await window.rwCmtUploadMedia(new File([blob], 'c.jpg', { type: blob.type || 'image/jpeg' })); if (!url) return; text = (text + '\n' + url).trim(); }
      await add(id, text);
      if (inp) inp.value = '';
      if (img) delete pendingCmtImages[imgKey];
      try { var to = ownerUid(p); if (to && to !== CU().user.uid && window.yukoInboxSend) window.yukoInboxSend(to, 'comment', text); } catch (e) {}
      try { notifyMentions(text, p.id, [], 'c' + Date.now()); } catch (e) {}
      await load(art, true);
    } catch (e) { showToast('ส่งคอมเมนต์ไม่สำเร็จ ข้อความยังอยู่ กดส่งอีกครั้งได้ค่ะ' + (e && e.code === 'permission-denied' ? ' (โพสต์นี้ไม่เปิดให้คอมเมนต์)' : ''), 'warn'); }
    finally { busy['s' + id] = 0; }
  }
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest && e.target.closest('[data-add-cmt],[data-send-sticker],[data-mpsend],[data-cp-all]'); if (!t) return;
    var art = t.closest('article'); if (!art) return;
    if (t.hasAttribute('data-cp-all')) { var b = art.querySelector('[data-eng="cmt"]'); if (b) b.click(); return; }
    var pid, text, inp = null, imgKey = '';
    if (t.hasAttribute('data-add-cmt')) { pid = t.dataset.addCmt; inp = art.querySelector('input[id^="cmt_in_"]'); text = ((inp && inp.value) || '').trim(); imgKey = pid; }
    else if (t.hasAttribute('data-mpsend')) { pid = t.dataset.mpsend; inp = art.querySelector('#mpc_' + CSS.escape(pid)); text = ((inp && inp.value) || '').trim(); }
    else { var parts = t.dataset.sendSticker.split(':'); pid = parts[0]; text = parts[1]; }
    var p = post(pid); if (!shared(p)) return; /* โพสต์ที่ยังไม่ขึ้น Cloud: เก็บในเครื่องเหมือนเดิม แล้วส่งตามทีหลัง */
    e.stopPropagation(); e.stopImmediatePropagation(); e.preventDefault();
    if (!text && !(imgKey && typeof pendingCmtImages !== 'undefined' && pendingCmtImages[imgKey])) return;
    send(art, p, text, inp, imgKey);
  }, true);
})();
