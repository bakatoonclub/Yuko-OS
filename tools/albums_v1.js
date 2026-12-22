/* v2.441 อัลบั้มจริง + แท็บเพื่อน (ฝังใน index.html ก่อน </body> — แก้ที่ไฟล์นี้แล้วซิงค์เข้า index.html)
   อัลบั้มเก็บที่ users/{uid}/private/album_<id> (เจ้าของอ่าน/เขียนได้ตามกฎเดิม) รูปเก็บเป็นลิงก์ Cloudinary
   ลบ = tombstone (deleted:true) เพื่อไม่ให้เครื่องอื่นส่งของที่ลบแล้วกลับขึ้นมา • ไม่ลบไฟล์บน Cloudinary */
(function () {
  if (window.__rwAlbums) return; window.__rwAlbums = 1;
  var $ = function (id) { return document.getElementById(id); };
  var me = function () { return (state.users || []).find(function (x) { return x.id === state.currentUserId; }); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var cloud = function () { var C = window.YukoCloud, u = me(); return (C && C.ready && C.user && C.db && u && u.cloudUid === C.user.uid) ? C : null; };
  var list = function () { if (!Array.isArray(state.albums)) state.albums = []; return state.albums; };
  var mine = function () { var u = me(); return u ? list().filter(function (a) { return a.authorId === u.id; }) : []; };
  var find = function (id) { return list().find(function (a) { return a.id === id; }); };
  var PRIV = { public: '🌍', friends: '👥', onlyme: '🔒' };
  var save = function () { try { saveState(); } catch (e) {} };

  /* ---------- ซิงก์ ---------- */
  var sig = function (a) { return JSON.stringify([a.title, a.desc, a.location, a.privacy, a.layout, a.cover, (a.items || []).map(function (i) { return [i.src, i.tags || 0, i.place || 0]; })]); };
  var busy = false, again = false, lastPull = 0;
  async function uploadItems(C, a) { /* แปลง data: เป็นลิงก์ Cloud — สำเร็จครบจึงคืน true */
    var uid = C.user.uid, all = true;
    for (var i = 0; i < (a.items || []).length; i++) {
      var it = a.items[i]; if (!it || String(it.src).indexOf('data:') !== 0) continue;
      try {
        var blob = await (await fetch(it.src)).blob();
        var pid = await cldUploadRaw(blob, 'image', 'yuko/cos/' + uid, 'album,u_' + uid);
        var url = 'https://res.cloudinary.com/' + CLD_CLOUD + '/image/upload/q_auto,f_auto,w_1600,c_limit/' + pid;
        if (a.cover === it.src) a.cover = url;
        it.src = url; save();
      } catch (e) { all = false; }
    }
    return all;
  }
  async function sync(force) {
    var C = cloud(); if (!C) return; if (busy) { again = true; return; } busy = true;
    try {
      var u = me(), col = C.db.collection('users').doc(C.user.uid).collection('private');
      if (force || Date.now() - lastPull > 30000) {
        var snap = await col.get(), changed = false; lastPull = Date.now();
        snap.forEach(function (d) {
          if (d.id.indexOf('album_') !== 0) return;
          var r = d.data(), id = d.id.slice(6), a = find(id), rt = Number(r.updatedAt || 0);
          if (r.deleted) { if (a && rt >= Number(a.updatedAt || 0)) { state.albums = list().filter(function (x) { return x.id !== id; }); changed = true; } return; }
          var dirty = a && a._sig !== sig(a);
          if (!a || (!dirty && rt > Number(a.updatedAt || 0))) {
            var n = { id: id, authorId: u.id, title: r.title || '', desc: r.desc || '', location: r.location || '', privacy: r.privacy || 'onlyme', layout: r.layout || 'grid', cover: r.cover || '', items: r.items || [], ts: r.ts || rt, updatedAt: rt };
            n._sig = sig(n);
            if (a) list()[list().indexOf(a)] = n; else list().push(n);
            changed = true;
          }
        });
        /* โพสต์ที่บันทึกไว้: ซิงก์ข้ามเครื่อง */
        var sv = null; snap.forEach(function (d) { if (d.id === 'saved') sv = d.data(); });
        var local = Array.isArray(state.savedPostIds) ? state.savedPostIds : [], key = 'rw_saved_sig_' + C.user.uid, prev = null;
        try { prev = localStorage.getItem(key); } catch (e) {}
        var next = local;
        if (sv && Array.isArray(sv.ids)) {
          if (prev === null) next = Array.from(new Set(sv.ids.concat(local)));
          else if (prev === JSON.stringify(local)) next = sv.ids;
        }
        if (JSON.stringify(next) !== JSON.stringify(local)) { state.savedPostIds = next; changed = true; }
        if (!sv || JSON.stringify(sv.ids) !== JSON.stringify(next)) await col.doc('saved').set({ ids: next.slice(-500), updatedAt: Date.now() });
        try { localStorage.setItem(key, JSON.stringify(next)); } catch (e) {}
        if (changed) { list().sort(function (x, y) { return (y.ts || 0) - (x.ts || 0); }); save(); redraw(); }
      }
      var todo = mine();
      for (var i = 0; i < todo.length; i++) {
        var a = todo[i]; if (a._sig === sig(a)) continue;
        if (!(await uploadItems(C, a))) continue; /* อัปรูปไม่ครบ → ลองรอบหน้า ของยังอยู่ในเครื่อง */
        var at = Date.now(), s = sig(a);
        await col.doc('album_' + a.id).set(JSON.parse(JSON.stringify({ title: a.title || '', desc: a.desc || '', location: a.location || '', privacy: a.privacy || 'onlyme', layout: a.layout || 'grid', cover: a.cover || '', items: a.items || [], ts: a.ts || at, updatedAt: at })));
        a.updatedAt = at; a._sig = s; save();
      }
    } catch (e) { console.warn('album sync', e && e.message); }
    finally { busy = false; if (again) { again = false; setTimeout(function () { sync(); }, 500); } }
  }
  window.rwAlbumSync = sync;
  window.addEventListener('yukocloud:linked', function () { setTimeout(function () { sync(true); }, 1500); });
  setInterval(function () { if (!document.hidden && (mine().some(function (a) { return a._sig !== sig(a); }))) sync(); }, 15000);
  setTimeout(function () { sync(true); }, 9000);

  function removeAlbum(id) {
    state.albums = list().filter(function (x) { return x.id !== id; }); save();
    var C = cloud(); if (C) C.db.collection('users').doc(C.user.uid).collection('private').doc('album_' + id).set({ deleted: true, updatedAt: Date.now() }).catch(function () { showToast('ลบบน Cloud ไม่สำเร็จ ลองใหม่เมื่อเน็ตปกตินะคะ', 'warn'); });
  }

  /* ---------- หน้าตา ---------- */
  var css = document.createElement('style'); css.id = 'rwAlbCss'; css.textContent =
    '#pfAlbumsList.rw-albg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#pfAlbumsList.rw-albg.hidden{display:none}' +
    '@media(min-width:640px){#pfAlbumsList.rw-albg{grid-template-columns:repeat(3,minmax(0,1fr))}}' +
    '#pfAlbumsList.rw-albg>*{margin:0!important}.rw-alb{display:block;text-align:left;border-radius:16px;overflow:hidden;background:#18191a;border:1px solid rgba(255,255,255,.1)}.rw-alb .cv{aspect-ratio:1;display:flex;align-items:center;justify-content:center;background:#263951;font-size:34px;color:#66b2ff}.rw-alb .cv img{width:100%;height:100%;object-fit:cover}.rw-alb .tx{padding:8px 10px}.rw-alb b{display:block;font-size:12px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rw-alb small{font-size:10px;color:#94a3b8}' +
    '#rwAlbView{position:fixed;inset:0;z-index:9700;background:#0d0e12;color:#fff;overflow-y:auto;padding:max(env(safe-area-inset-top),10px) 12px max(env(safe-area-inset-bottom),24px)}#rwAlbView .in{max-width:760px;margin:0 auto}' +
    '#rwAlbView .bt{display:inline-flex;align-items:center;gap:5px;min-height:38px;padding:0 14px;border-radius:99px;background:#3a3b3c;font-size:12px;font-weight:700;color:#fff;cursor:pointer;white-space:nowrap}#rwAlbView .bt.pri{background:#0866FF}#rwAlbView .bt.bad{background:#7f1d1d}' +
    '#rwAlbView .row{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}#rwAlbView .g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px}@media(min-width:640px){#rwAlbView .g{grid-template-columns:repeat(5,minmax(0,1fr))}}' +
    '#rwAlbView .ph{position:relative;aspect-ratio:1;border-radius:10px;overflow:hidden;cursor:pointer;background:#18191a}#rwAlbView .ph img{width:100%;height:100%;object-fit:cover}#rwAlbView .ph.on{outline:3px solid #0866FF;outline-offset:-3px}#rwAlbView .ph.on:after{content:"✓";position:absolute;top:5px;right:5px;width:22px;height:22px;border-radius:99px;background:#0866FF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:13px}' +
    '#rwAlbView input,#rwAlbView textarea,#rwAlbView select{width:100%;background:#18191a;border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:9px 12px;font-size:13px;color:#fff;margin-bottom:8px}' +
    '#rwFrChips{display:flex;gap:6px;flex-wrap:wrap;align-items:center}#rwFrChips button{padding:6px 14px;border-radius:99px;background:#3a3b3c;font-size:11px;font-weight:700;color:#e2e8f0}#rwFrChips button.on{background:#0866FF;color:#fff}#rwFrChips input{flex:1;min-width:120px;background:#18191a;border:1px solid rgba(255,255,255,.12);border-radius:99px;padding:6px 12px;font-size:12px;color:#fff}';
  document.head.appendChild(css);

  function drawList() {
    var box = $('pfAlbumsList'); if (!box) return; box.classList.add('rw-albg');
    box.innerHTML = '<button type="button" class="rw-alb" data-alb="new"><div class="cv">＋</div><div class="tx"><b>อัลบั้มใหม่</b><small>สร้างแล้วค่อยเพิ่มรูปก็ได้</small></div></button>' +
      mine().map(function (a) {
        var cv = a.cover || (a.items && a.items[0] && a.items[0].src) || '';
        return '<button type="button" class="rw-alb" data-alb="' + E(a.id) + '"><div class="cv">' + (cv ? '<img src="' + E(cv) + '" loading="lazy" alt="">' : '📁') + '</div><div class="tx"><b>' + E(a.title) + '</b><small>' + (PRIV[a.privacy] || '') + ' ' + (a.items || []).length + ' รูป</small></div></button>';
      }).join('');
  }
  function redraw() { try { if ($('pfAlbumsList') && !$('pfAlbumsList').classList.contains('hidden')) renderProfilePhotosSubView(); } catch (e) {} if (V.id) draw(); }

  var V = { id: '', mode: '', sel: new Set(), del: false };
  function close() { var v = $('rwAlbView'); if (v) v.remove(); V.id = ''; try { renderProfilePhotosSubView(); } catch (e) {} }
  function open(id) {
    V = { id: id, mode: '', sel: new Set(), del: false };
    if (!$('rwAlbView')) { var v = document.createElement('div'); v.id = 'rwAlbView'; v.addEventListener('click', click); v.addEventListener('change', pick); document.body.appendChild(v); }
    draw();
  }
  function postPhotos() {
    var u = me(), out = [];
    (state.feedPosts || []).forEach(function (p) {
      var m = p.media; if (!u || p.authorId !== u.id || !m) return;
      if (m.type === 'image' && m.src) out.push(m.src);
      if (m.type === 'album') (m.items || []).forEach(function (i) { if (i && i.src && i.type !== 'video') out.push(i.src); });
    });
    return Array.from(new Set(out));
  }
  function draw() {
    var v = $('rwAlbView'), a = find(V.id); if (!v) return; if (!a) { close(); return; }
    var h = '<div class="in"><div style="display:flex;align-items:center;gap:10px"><button type="button" class="bt" data-a="back">‹ กลับ</button><div style="min-width:0;flex:1"><div style="font-weight:800;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + E(a.title) + '</div><div style="font-size:11px;color:#94a3b8">' + (PRIV[a.privacy] || '') + ' ' + (a.items || []).length + ' รูป' + (a.location ? ' • 📍 ' + E(a.location) : '') + '</div></div></div>';
    if (a.desc && V.mode !== 'edit') h += '<p style="font-size:12px;color:#cbd5e1;margin-top:8px;white-space:pre-wrap">' + E(a.desc) + '</p>';
    if (V.mode === 'edit') {
      h += '<div style="margin-top:12px"><input data-f="title" maxlength="80" value="' + E(a.title) + '" placeholder="ชื่ออัลบั้ม"><textarea data-f="desc" rows="2" maxlength="500" placeholder="คำอธิบาย">' + E(a.desc) + '</textarea><input data-f="location" maxlength="120" value="' + E(a.location) + '" placeholder="📍 สถานที่"><select data-f="privacy">' +
        [['public', '🌍 สาธารณะ'], ['friends', '👥 เฉพาะเพื่อน'], ['onlyme', '🔒 เฉพาะฉัน']].map(function (o) { return '<option value="' + o[0] + '"' + (a.privacy === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') +
        '</select><div class="row"><button type="button" class="bt pri" data-a="savemeta">บันทึก</button><button type="button" class="bt" data-a="mode:">ยกเลิก</button></div></div></div>';
      v.innerHTML = h; return;
    }
    if (V.mode === 'from') {
      var have = new Set((a.items || []).map(function (i) { return i.src; })), pics = postPhotos().filter(function (s) { return !have.has(s); });
      h += '<div class="row"><button type="button" class="bt pri" data-a="addsel">เพิ่ม ' + V.sel.size + ' รูป</button><button type="button" class="bt" data-a="mode:">ยกเลิก</button></div>';
      V.pics = pics;
      h += pics.length ? '<div class="g">' + pics.map(function (s, i) { return '<div class="ph' + (V.sel.has(i) ? ' on' : '') + '" data-i="' + i + '"><img src="' + E(s) + '" loading="lazy" alt=""></div>'; }).join('') + '</div>' : '<p style="text-align:center;font-size:12px;color:#94a3b8;padding:30px">ไม่มีรูปจากโพสต์ที่ยังไม่อยู่ในอัลบั้มนี้</p>';
      v.innerHTML = h + '</div>'; return;
    }
    if (V.mode === 'sel') h += '<div class="row"><button type="button" class="bt" data-a="cover">🖼️ ตั้งเป็นปก</button><button type="button" class="bt bad" data-a="rm">เอาออก ' + V.sel.size + ' รูป</button><button type="button" class="bt" data-a="mode:">เสร็จ</button></div>';
    else h += '<div class="row"><label class="bt pri">➕ เพิ่มรูป<input type="file" accept="image/*" multiple style="display:none"></label><button type="button" class="bt" data-a="mode:from">📰 จากโพสต์</button><button type="button" class="bt" data-a="mode:sel">☑️ เลือก</button>' + ((a.items || []).length > 1 ? '<button type="button" class="bt" data-a="sort">↕️ จัดเรียง</button>' : '') + '<button type="button" class="bt" data-a="mode:edit">✏️ แก้ไข</button><button type="button" class="bt bad" data-a="del">' + (V.del ? 'กดอีกครั้งเพื่อลบอัลบั้ม' : '🗑️') + '</button></div>';
    h += (a.items || []).length ? '<div class="g">' + a.items.map(function (it, i) { return '<div class="ph' + (V.sel.has(i) ? ' on' : '') + '" data-i="' + i + '"><img src="' + E(it.src) + '" loading="lazy" alt=""></div>'; }).join('') + '</div>' : '<p style="text-align:center;font-size:12px;color:#94a3b8;padding:40px 10px">อัลบั้มว่าง — กด “➕ เพิ่มรูป” หรือ “📰 จากโพสต์”</p>';
    v.innerHTML = h + '</div>';
  }
  function done(a) { V.mode = ''; V.sel = new Set(); save(); draw(); sync(); }
  function click(e) {
    var a = find(V.id); if (!a) return close();
    var ph = e.target.closest('.ph[data-i]');
    if (ph) {
      var i = Number(ph.dataset.i);
      if (V.mode === 'sel' || V.mode === 'from') { if (V.sel.has(i)) V.sel.delete(i); else V.sel.add(i); draw(); }
      else openPhotoLightbox(a.items[i].src, a.items.map(function (x) { return x.src; }));
      return;
    }
    var b = e.target.closest('[data-a]'); if (!b) return; var k = b.dataset.a;
    if (k === 'back') close();
    else if (k.indexOf('mode:') === 0) { V.mode = k.slice(5); V.sel = new Set(); V.del = false; draw(); }
    else if (k === 'savemeta') {
      var val = function (f) { return $('rwAlbView').querySelector('[data-f="' + f + '"]').value.trim(); };
      if (!val('title')) return showToast('ใส่ชื่ออัลบั้มก่อนนะคะ', 'warn');
      a.title = val('title'); a.desc = val('desc'); a.location = val('location'); a.privacy = val('privacy'); done(a);
    } else if (k === 'addsel') { V.sel.forEach(function (i) { a.items.push({ type: 'image', src: V.pics[i] }); }); done(a); }
    else if (k === 'cover') { if (V.sel.size !== 1) return showToast('เลือก 1 รูปเพื่อตั้งปกค่ะ', 'warn'); a.cover = a.items[Array.from(V.sel)[0]].src; showToast('ตั้งปกอัลบั้มแล้ว', 'success'); done(a); }
    else if (k === 'rm') { if (!V.sel.size) return; var gone = a.items.filter(function (x, i) { return V.sel.has(i); }).map(function (x) { return x.src; }); a.items = a.items.filter(function (x, i) { return !V.sel.has(i); }); if (gone.indexOf(a.cover) >= 0) a.cover = ''; done(a); }
    else if (k === 'sort') { openAlbumSort(a.id); var s = $('albumSortSheet'); if (s) s.style.zIndex = 9750; }
    else if (k === 'del') { if (!V.del) { V.del = true; draw(); return; } removeAlbum(a.id); close(); showToast('ลบอัลบั้มแล้ว (โพสต์ในฟีดยังอยู่)', 'success'); }
  }
  $('asDone') && $('asDone').addEventListener('click', function () { if (V.id) { draw(); sync(); } });
  async function pick(e) {
    if (e.target.type !== 'file') return;
    var id = V.id, files = Array.from(e.target.files || []).filter(function (f) { return f.type.indexOf('image/') === 0; }).slice(0, 40); if (!files.length) return;
    var fail = 0; showToast('กำลังเพิ่ม ' + files.length + ' รูป…', 'info');
    for (var i = 0; i < files.length; i++) {
      try { var c = await compressImageToMedia(files[i], 1280, 0.78); var a = find(id); if (!a) return; a.items.push({ type: 'image', src: c.dataUrl, width: c.width, height: c.height, compressed: true }); save(); } catch (x) { fail++; }
    }
    if (V.id === id) draw();
    if (fail) showToast('อ่านไม่ได้ ' + fail + ' รูปค่ะ', 'warn'); else showToast('เพิ่มรูปแล้ว', 'success');
    sync();
  }
  window.rwAlbumOpen = open;
  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest && e.target.closest('#pfAlbumsList [data-alb]'); if (!b) return;
    if (b.dataset.alb === 'new') $('btnOpenCreateAlbum').click(); else open(b.dataset.alb);
  });

  /* ---------- ต่อเข้ากับแท็บเดิม ---------- */
  var rp = renderProfilePhotosSubView;
  renderProfilePhotosSubView = function () {
    var r = rp.apply(this, arguments);
    try {
      var on = document.querySelector('.pf-photo-sub-btn.bg-\\[\\#0866FF\\]');
      if (on && on.dataset.photoSub === 'albums') drawList();
      if (on && on.dataset.photoSub === 'all') { /* รูปทั้งหมด = จากโพสต์ + ในอัลบั้ม */
        var g = $('pfPhotosGrid'), have = new Set(Array.from(g.querySelectorAll('img[data-lightbox-src]')).map(function (i) { return i.getAttribute('data-lightbox-src'); }));
        var extra = []; mine().forEach(function (a) { (a.items || []).forEach(function (i) { if (!have.has(i.src)) { have.add(i.src); extra.push(i.src); } }); });
        if (extra.length) { if (!g.querySelector('img')) g.innerHTML = ''; g.insertAdjacentHTML('beforeend', extra.map(function (s) { return '<img src="' + E(s) + '" data-lightbox-src="' + E(s) + '" loading="lazy" class="w-full h-24 object-cover rounded-lg bg-slate-900 cursor-zoom-in">'; }).join('')); }
      }
    } catch (e) {}
    return r;
  };

  /* แท็บเพื่อน: กรองเพื่อน/ทุกคน + ค้นหา */
  var fr = { mode: '', q: '' };
  function friends() {
    var box = $('pfFriendsList'), u = me(); if (!box) return;
    var ids = (u && u.friends) || []; if (!fr.mode) fr.mode = ids.length ? 'friends' : 'all';
    var bar = $('rwFrChips');
    if (!bar) {
      bar = document.createElement('div'); bar.id = 'rwFrChips'; box.parentNode.insertBefore(bar, box);
      bar.innerHTML = '<button type="button" data-fr="friends">เพื่อน</button><button type="button" data-fr="all">ทุกคน</button><input type="search" placeholder="ค้นหาชื่อ">';
      bar.addEventListener('click', function (e) { var b = e.target.closest('[data-fr]'); if (b) { fr.mode = b.dataset.fr; friends(); } });
      bar.querySelector('input').addEventListener('input', function (e) { fr.q = e.target.value.trim().toLowerCase(); friends(); });
    }
    bar.querySelectorAll('[data-fr]').forEach(function (b) { b.classList.toggle('on', b.dataset.fr === fr.mode); });
    box.querySelectorAll('[data-pf-profile]').forEach(function (el) {
      var ok = (fr.mode === 'all' || ids.indexOf(el.dataset.pfProfile) >= 0) && (!fr.q || el.textContent.toLowerCase().indexOf(fr.q) >= 0);
      el.style.display = ok ? '' : 'none';
    });
  }
  var rt = renderProfileTimeline;
  renderProfileTimeline = function () { var r = rt.apply(this, arguments); try { friends(); } catch (e) {} return r; };
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest && e.target.closest('[data-pf-subtab]'); if (!t) return;
    var k = t.dataset.pfSubtab;
    if (k === 'photos') { try { renderProfilePhotosSubView(); } catch (x) {} sync(true); }
    if (k === 'friends') friends();
    if (k === 'saved') sync(true).then(function () { try { if (activePfSubtab === 'saved') renderProfileTimeline(); } catch (x) {} });
  });
})();
