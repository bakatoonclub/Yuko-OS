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
  var cache = {}, busy = {}, loads = {}, sentRows = {};

  var css = document.createElement('style'); css.id = 'rwCmtCss'; css.textContent =
    '.rwCp .mr{display:flex;gap:6px;margin-top:5px}.rwCp .mr img{flex:1 1 0;min-width:0;width:0;max-width:120px!important;max-height:none!important;aspect-ratio:3/4;object-fit:cover;margin:0!important}.rwCp img,.rwCp video{display:block;margin-top:5px;max-width:min(100%,220px);max-height:180px;border-radius:12px;object-fit:cover}article:has(:not(.hidden)>[data-elist]) :is(.rwCp,.rw-comp){display:none}' +
    '[data-elist] button[data-eng="creact"][data-cid]:not([data-pick]),[data-elist] button[data-eng="cpick"],[data-elist] button[data-eng="creply"],[data-elist] button[data-eng="cdel"]{min-height:0!important;height:auto!important;min-width:0!important;padding:3px 2px!important;background:transparent!important;border:0!important;box-shadow:none!important;font-size:11.5px!important}' +
    '[data-elist] button[data-eng="cdel"]{margin-left:8px;color:#94a3b8!important}' +
    '.rwCp>div.cr{display:flex;gap:7px;align-items:flex-start;padding:0;background:none}.rwCp>div.cr.nw{animation:rwCrIn .25s ease-out both}.rwCp .av{flex:none;width:28px;height:28px;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;background:linear-gradient(135deg,#8b5cf6,#ec4899);color:#fff}.rwCp .av img{width:100%;height:100%;max-width:none;max-height:none;margin:0;border-radius:50%;object-fit:cover}.rwCp .bb{min-width:0;padding:6px 11px;border-radius:14px;background:rgba(30,41,59,.8)}.rwCp .bb img.stk{max-width:110px;max-height:110px;background:none}.rwCp .bb audio{display:block;margin-top:5px;width:min(220px,100%);height:34px}.rwCp .big{display:block;font-size:30px;line-height:1.25}@keyframes rwCrIn{from{opacity:0;transform:translateY(6px)}}' +
    '.rwCp{margin-top:6px;display:flex;flex-direction:column;gap:5px}.rwCp>div{font-size:12.5px;line-height:1.45;padding:6px 11px;border-radius:14px;background:rgba(30,41,59,.8);color:#e2e8f0;word-break:break-word;white-space:pre-wrap}.rwCp b{color:#7dd3fc;margin-right:6px}.rwCp button{align-self:flex-start;font-size:11.5px;font-weight:700;color:#93c5fd;padding:4px 2px}';
  document.head.appendChild(css);

  async function add(id, text, ts) {
    var u = me();
    var row = { authorUid: CU().user.uid, authorName: u.displayName || u.username || 'สมาชิก', ts: ts || Date.now(), text: text };
    var saved = await col(id).add(row);
    return Object.assign({ id: saved.id }, row);
  }
  /* คอมเมนต์ของเราที่เคยค้างในเครื่อง → ส่งตามขึ้น Cloud */
  async function migrate(p, id) {
    var mineId = me().id, left = (p.comments || []).filter(function (c) { return c && !c.cl && c.authorId === mineId && (c.text || c.sticker); });
    if (!left.length || busy[id]) return; busy[id] = 1;
    try { for (var i = 0; i < left.length; i++) { await add(id, String(left[i].text || left[i].sticker).slice(0, 500), left[i].ts); left[i].cl = 1; saveState(); } } catch (e) {}
    busy[id] = 0;
  }
  /* v2.523 พรีวิวคอมเมนต์: รูปโปรไฟล์ + รูป/คลิป/เสียง/ลิงก์ที่แนบ สูงสุด 5 รายการ */
  var avCache = {}, avUrl = {}, avOk = {}, seenRow = {};
  function knownAvatar(uid) {
    var C = CU(), mine = C && uid === C.user.uid;
    var u = mine ? me() : (state.users || []).find(function (x) { return x.cloudUid === uid; });
    return (u && u.avatar) || (mine && state.settings && state.settings.userAvatar) || '';
  }
  function setAv(el, url) { if (!url || !/^(https:|data:image\/)/.test(url)) return; var i = new Image(); i.alt = ''; var put = function () { avOk[url] = 1; el.textContent = ''; el.appendChild(i); }; i.onload = put; i.src = url; if (avOk[url]) put(); } /* v2.543 รูปที่โหลดแล้วใส่ทันที ไม่กลับไปเป็นตัวอักษร */
  function avatar(el) {
    var uid = el.dataset.uid, url = knownAvatar(uid) || avUrl[uid]; if (url) return setAv(el, url);
    if (!uid || !CU() || window.rwSave) return;
    if (!avCache[uid]) avCache[uid] = Promise.resolve().then(function () { return CU().db.collection('users').doc(uid).get(); }).then(function (d) { return (d.exists && d.data().avatar) || ''; }).catch(function () { return ''; });
    avCache[uid].then(function (a) { avUrl[uid] = a; setAv(el, a); });
  }
  var MEDIA = /https:\/\/res\.cloudinary\.com\/v2kacv7m\/(image|video)\/upload\/[A-Za-z0-9_,:.\/-]+(#stk)?/g;
  function row(c) {
    var media = [], txt = String(c.text || '').replace(MEDIA, function (u, k, stk) { media.push([k, u.replace('#stk', ''), !!stk]); return ''; }).trim();
    var only = !media.length && /^(?:\p{Extended_Pictographic}|\uFE0F|\u200D|\s){1,8}$/u.test(txt);
    var name = String(c.authorName || 'สมาชิก');
    var pics = media.filter(function (m) { return m[0] === 'image'; }).length;
    var member = (state.users || []).find(function (u) { return u.cloudUid === c.authorUid; });
    var profile = member ? ' data-view-member="' + E(member.id) + '"' : '';
    var reply = c.id ? '<button type="button" data-cp-reply="' + E(c.parent || c.id) + '" data-name="' + E(name) + '" data-uid="' + E(c.authorUid || '') + '">ตอบกลับ</button>' : '';
    return '<div class="cr"><span class="av" data-uid="' + E(c.authorUid || '') + '"' + profile + '>' + E(Array.from(name.replace(/^[เแโใไ]/, ''))[0] || '?') + '</span><div class="bb"><b' + profile + '>' + E(name) + '</b>' + (only ? '<span class="big">' + E(txt) + '</span>' : E(txt)) +
      (pics > 1 ? '<div class="mr">' : '') + media.map(function (m) {
        if (m[0] === 'image') return '<img' + (m[2] ? ' class="stk"' : '') + ' src="' + E(m[1]) + '" data-lightbox-src="' + E(m[1]) + '" alt="' + (m[2] ? 'สติกเกอร์' : 'รูปแนบ') + '" loading="lazy">';
        if (/\.(mp3|m4a|wav|ogg|aac|flac)$/i.test(m[1])) return '<audio src="' + E(m[1]) + '" controls preload="none"></audio>';
        return '<video src="' + E(m[1]) + '" controls playsinline preload="metadata"></video>';
      }).join('') + (pics > 1 ? '</div>' : '') + (reply ? '<div>' + reply + '</div>' : '') + '</div></div>';
  }
  function paint(art, id, rows) {
    var p = post(art.dataset.pid); var old = art.querySelector('.rwCp');
    var sig = id + '|' + rows.map(function (r) { return r.authorUid + ':' + r.ts + ':' + r.authorName + ':' + r.text; }).join('|');
    var local = art.querySelector('.yc-list');
    if (local && p) local.style.display = (p.comments || []).every(function (c) { return c.cl; }) ? 'none' : '';
    var n = art.querySelector('[data-ecc]'); if (n) n.textContent = rows.length ? rows.length + ' ' : '';
    if (old && old.__sig === sig && rows.length) return; /* v2.543 ข้อมูลเท่าเดิม ไม่แตะ DOM (เดิมวาดใหม่ทุก 12 วิ = กะพริบ) */
    if (old) old.remove();
    if (!rows.length) return;
    var box = document.createElement('div'); box.className = 'rwCp'; box.__sig = sig;
    box.innerHTML = rows.slice(-5).map(row).join('') + (rows.length > 5 ? '<button type="button" data-cp-all>ดูคอมเมนต์ทั้งหมด ' + rows.length + ' รายการ ›</button>' : '');
    box.querySelectorAll('.av[data-uid]').forEach(avatar);
    var shown = rows.slice(-5); box.querySelectorAll('.cr').forEach(function (el, i) { var r = shown[i], k = id + ':' + r.authorUid + ':' + r.ts; if (!seenRow[k]) { seenRow[k] = 1; el.classList.add('nw'); } });
    var comp = art.querySelector('.rw-comp'); if (comp) art.insertBefore(box, comp); else art.appendChild(box);
  }
  async function load(art, force) {
    var p = post(art.dataset.pid), id = docId(p); if (!id) return;
    if (cache[id] && !art.querySelector('.rwCp')) paint(art, id, cache[id].rows); /* การ์ดเพิ่งถูกสร้างใหม่ → วาดจากแคชทันที ไม่ให้กล่องหายแล้วโผล่ */
    await migrate(p, id);
    var c = cache[id];
    if (force || (!window.rwSave && (!c || (Date.now() - c.t > 300000 && (!window.rwLive || window.rwLive()))))) {
      if (!loads[id]) {
        loads[id] = col(id).orderBy('ts', 'desc').limit(80).get().then(function (snapshot) {
          var rows = snapshot.docs.map(function (doc) { return Object.assign({ id: doc.id }, doc.data()); }).reverse();
          var ids = new Set(rows.map(function (row) { return row.id; }));
          var pending = sentRows[id] || [];
          sentRows[id] = pending.filter(function (row) { return !ids.has(row.id) && Date.now() - row.ts < 60000; });
          return cache[id] = { t: Date.now(), rows: rows.concat(sentRows[id]).sort(function (a, b) { return a.ts - b.ts; }) };
        }).catch(function () { return cache[id]; }).finally(function () { delete loads[id]; });
      }
      c = await loads[id];
    }
    if (c && art.isConnected) paint(art, id, c.rows);
  }
  function scan(root) { Array.prototype.slice.call((root || document).querySelectorAll('article[data-pid]'), 0, 20).forEach(function (a) { load(a); }); }
  if (window.yukoEngage) { var hy = window.yukoEngage.hydrate; window.yukoEngage.hydrate = function (root) { var r = hy.apply(this, arguments); try { scan(root); } catch (e) {} return r; }; }
  setInterval(function () { if (!document.hidden && (!window.rwLive || window.rwLive()) && CU()) document.querySelectorAll('article[data-pid]').forEach(function (a) { var r = a.getBoundingClientRect(); if (r.height && r.bottom > 0 && r.top < innerHeight) load(a); }); }, 12000);

  async function send(art, p, text, inp, imgKey) {
    var id = docId(p);
    text = String(text).replace(/\s*(https:\/\/res\.cloudinary\.com\/\S+#stk)\s*/g, '\n$1\n').trim(); /* ช่องพิมพ์บรรทัดเดียวตัด \n ทิ้ง */
    if (!id) return showToast('ต้องเข้าสู่ระบบ Cloud ก่อนจึงจะคอมเมนต์ได้ค่ะ', 'warn');
    if (busy['s' + id]) return; busy['s' + id] = 1;
    var draft = inp && inp.value, confirmed = false;
    try {
      var img = imgKey && typeof pendingCmtImages !== 'undefined' ? pendingCmtImages[imgKey] : '';
      if (img) {
        var blob = await (await fetch(img)).blob();
        var url = await window.rwCmtUploadMedia({ file: new File([blob], 'comment.jpg', { type: blob.type || 'image/jpeg' }), kind: 'image' });
        if (!url) return;
        text = (text + '\n' + url).trim();
      }
      if (text.length > 500) return showToast('คอมเมนต์และลิงก์รูปแนบรวมกันได้ไม่เกิน 500 ตัวอักษร', 'warn');
      var saved = await add(id, text);
      confirmed = true;
      var existing = cache[id] || { t: 0, rows: [] };
      sentRows[id] = (sentRows[id] || []).slice(-9).concat(saved);
      cache[id] = { t: existing.t, rows: existing.rows.concat(saved).slice(-80) };
      if (inp && inp.value === draft) inp.value = '';
      if (img && pendingCmtImages[imgKey] === img) delete pendingCmtImages[imgKey];
      document.querySelectorAll('article[data-pid="' + CSS.escape(String(p.id)) + '"]').forEach(function (current) {
        var input = inp?.id && current.querySelector('#' + CSS.escape(inp.id));
        if (input && input.value === draft) input.value = '';
        paint(current, id, cache[id].rows);
      });
      try { var to = ownerUid(p); if (to && to !== CU().user.uid && window.yukoInboxSend) window.yukoInboxSend(to, 'comment', text.replace(/https:\/\/\S+/g, '🖼️').trim(), id, saved.id); } catch (e) {}
      try { notifyMentions(text, p.id, [], 'c' + Date.now()); } catch (e) {}
      try { var rows = (cache[id] && cache[id].rows) || []; if (window.rwNotifyThread) window.rwNotifyThread(id, rows.map(function (r) { return r.authorUid; }), text, [ownerUid(p)]); } catch (e) {}
    } catch (e) { if (!confirmed) showToast('ส่งคอมเมนต์ไม่สำเร็จ ข้อความยังอยู่ กดส่งอีกครั้งได้ค่ะ' + (e && e.code === 'permission-denied' ? ' (โพสต์นี้ไม่เปิดให้คอมเมนต์)' : ''), 'warn'); }
    finally { busy['s' + id] = 0; }
  }
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest && e.target.closest('[data-add-cmt],[data-send-sticker],[data-mpsend],[data-cp-all],[data-cp-reply],.rwCp [data-view-member]'); if (!t) return;
    var art = t.closest('article'); if (!art) return;
    if (t.hasAttribute('data-view-member')) { e.preventDefault(); e.stopPropagation(); openMemberProfile(t.dataset.viewMember); return; }
    if (t.hasAttribute('data-cp-all') || t.hasAttribute('data-cp-reply')) {
      var button = art.querySelector('[data-eng="cmt"]');
      var box = button?.closest('[data-ebar]')?.nextElementSibling;
      if (!box) return;
      if (box.classList.contains('hidden') || !box.querySelector('[data-ein]')) button.click();
      if (t.hasAttribute('data-cp-reply')) {
        var replyBanner = box.querySelector('[data-ereply]'), replyInput = box.querySelector('[data-ein]');
        if (!replyBanner || !replyInput) return;
        box.dataset.replyTo = t.dataset.cpReply;
        box.dataset.replyEu = t.dataset.uid || '';
        replyBanner.classList.remove('hidden');
        replyBanner.querySelector('[data-ername]').textContent = t.dataset.name || 'สมาชิก';
        replyInput.placeholder = 'ตอบ ' + (t.dataset.name || 'สมาชิก') + '…';
        replyInput.focus();
      }
      return;
    }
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
