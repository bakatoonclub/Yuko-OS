/* v2.442 ปุ่ม ⋯ บนการ์ดโพสต์ + แก้ไข (แคปชัน/รูป/วิดีโอ) + ประวัติการแก้ไข
   ฝังใน index.html ก่อน </body> — แก้ที่ไฟล์นี้แล้วซิงค์เข้า index.html */
(function () {
  if (window.__rwPostEdit) return; window.__rwPostEdit = 1;
  var $ = function (id) { return document.getElementById(id); };
  var me = function () { return (state.users || []).find(function (x) { return x.id === state.currentUserId; }); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var post = function (id) { return (state.feedPosts || []).find(function (x) { return x.id === id; }); };
  var two = function (n) { return (n < 10 ? '0' : '') + n; };
  var when = function (t) { var d = new Date(t || Date.now()); return '🕐 ' + two(d.getHours()) + ':' + two(d.getMinutes()) + ':' + two(d.getSeconds()) + ' • 📅 ' + d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); };

  var css = document.createElement('style'); css.id = 'rwPeCss'; css.textContent =
    '.rw-pmore{flex:none;width:36px;height:36px;border-radius:99px;color:#cbd5e1;font-size:20px;font-weight:900;line-height:1}.rw-pmore:active{background:rgba(148,163,184,.2)}' +
    '.rw-edited{display:block;font-size:10.5px;color:#94a3b8;text-decoration:underline;text-underline-offset:2px}' +
    '.rw-pbg{position:fixed;inset:0;z-index:9700;background:rgba(2,6,23,.72);display:flex;align-items:flex-end;justify-content:center}@media(min-width:640px){.rw-pbg{align-items:center}}' +
    '.rw-psh{width:100%;max-width:520px;max-height:90dvh;overflow-y:auto;background:#242526;color:#fff;border-radius:22px 22px 0 0;padding:12px 14px max(env(safe-area-inset-bottom),16px)}@media(min-width:640px){.rw-psh{border-radius:22px}}' +
    '.rw-psh .it{display:flex;gap:10px;align-items:center;width:100%;min-height:48px;padding:0 10px;border-radius:12px;font-size:14px;font-weight:700;text-align:left}.rw-psh .it:active{background:#3a3b3c}.rw-psh .it.bad{color:#fca5a5}' +
    '.rw-psh textarea{width:100%;min-height:96px;background:#18191a;border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:10px 12px;font-size:16px;color:#fff}' +
    '.rw-psh .bt{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:40px;padding:0 16px;border-radius:99px;background:#3a3b3c;font-size:12.5px;font-weight:700;cursor:pointer}.rw-psh .bt.pri{background:#0866FF}.rw-psh .bt[disabled]{opacity:.5}' +
    '.rw-psh .g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:8px}.rw-psh .ph{position:relative;aspect-ratio:1;border-radius:12px;overflow:hidden;background:#18191a}.rw-psh .ph img,.rw-psh .ph video{width:100%;height:100%;object-fit:cover}.rw-psh .ph button{position:absolute;top:4px;right:4px;width:28px;height:28px;border-radius:99px;background:rgba(0,0,0,.75);font-weight:900}';
  document.head.appendChild(css);

  function sheet(html, onClick) {
    close(); var b = document.createElement('div'); b.className = 'rw-pbg'; b.id = 'rwPeSheet'; b.innerHTML = '<div class="rw-psh">' + html + '</div>';
    b.addEventListener('click', function (e) { if (e.target === b) { if (!b.dataset.lock) close(); return; } onClick(e, b); });
    document.body.appendChild(b); return b;
  }
  function close() { var b = $('rwPeSheet'); if (b) b.remove(); }
  function redraw() { try { renderFeedPosts(); } catch (e) {} try { renderProfileTimeline(); } catch (e) {} }

  function menu(id, art) {
    var p = post(id), u = me(); if (!p) return;
    var own = !!(u && p.authorId === u.id && !p.cloud);
    var has = function (sel) { return art && art.querySelector(sel); };
    var it = function (k, t, cls) { return '<button type="button" class="it ' + (cls || '') + '" data-m="' + k + '">' + t + '</button>'; };
    var h = '';
    if (own) h += it('edit', '✏️ แก้ไขโพสต์');
    if (p.edits) h += it('hist', '🕘 ประวัติการแก้ไข');
    if (has('[data-pin-post]')) h += it('pin', p.pinned ? '📌 เลิกปักหมุด' : '📌 ปักหมุดบนโปรไฟล์');
    if (has('[data-del-post]')) h += it('del', '🗑️ ลบโพสต์', 'bad');
    if (has('[data-report]')) h += it('rep', '🚩 รายงานโพสต์');
    h += it('x', 'ปิด');
    sheet(h, function (e) {
      var b = e.target.closest('[data-m]'); if (!b) return; var k = b.dataset.m; close();
      if (k === 'edit') edit(id); else if (k === 'hist') history(id);
      else { var sel = k === 'pin' ? '[data-pin-post]' : k === 'del' ? '[data-del-post]' : k === 'rep' ? '[data-report]' : ''; var t = sel && has(sel); if (t) t.click(); }
    });
  }

  function history(id) {
    var p = post(id); if (!p) return;
    var rows = (p.history || []).slice().reverse();
    var box = function (title, text) { return '<div style="background:#18191a;border-radius:14px;padding:10px 12px;margin-top:8px"><div style="font-size:10.5px;color:#94a3b8;margin-bottom:4px">' + title + '</div><div style="font-size:13px;white-space:pre-wrap;word-break:break-word">' + (text ? E(text) : '<i style="color:#64748b">ไม่มีข้อความ</i>') + '</div></div>'; };
    sheet('<div style="font-weight:800">🕘 แก้ไข ' + (p.edits || 0) + ' ครั้ง</div>' + box('ปัจจุบัน • ' + when(p.editedAt), p.text) +
      rows.map(function (r) { return box('ก่อนแก้เมื่อ ' + when(r.at) + (r.media ? ' • ' + E(r.media) : ''), r.text); }).join('') +
      '<button type="button" class="bt" style="width:100%;margin-top:12px" data-m="x">ปิด</button>', function (e) { if (e.target.closest('[data-m]')) close(); });
  }

  function edit(id) {
    var p = post(id); if (!p) return;
    var m = p.media || null;
    var locked = !!(p.sharedFrom || p.profileChange || (p.mediaPruned && !m) || (m && m.type === 'video' && !m.vurl) || (m && !/^(image|album|video)$/.test(m.type || '')));
    var imgs = m && m.type === 'album' ? (m.items || []).slice() : (m && m.type === 'image' && m.src ? [{ type: 'image', src: m.src }] : []);
    var vid = m && m.type === 'video' ? m : null, changed = false, busy = false;
    var el = sheet('<div style="font-weight:800;margin-bottom:8px">✏️ แก้ไขโพสต์</div><textarea maxlength="3000" placeholder="เขียนแคปชัน">' + E(p.text) + '</textarea><div data-media></div>' +
      (locked ? '<p style="font-size:11px;color:#94a3b8;margin-top:6px">โพสต์นี้แก้ได้เฉพาะข้อความค่ะ</p>' : '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"><label class="bt">🖼️ เพิ่มรูป<input type="file" data-up="img" accept="image/*" multiple style="display:none"></label><label class="bt">🎬 เปลี่ยนวิดีโอ<input type="file" data-up="vid" accept="video/*" style="display:none"></label></div>') +
      '<div data-st style="font-size:12px;color:#fde68a;margin-top:6px"></div><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px"><button type="button" class="bt" data-m="x">ยกเลิก</button><button type="button" class="bt pri" data-m="save">บันทึก</button></div>',
      function (e) {
        var d = e.target.closest('[data-rm]');
        if (d && !busy) { if (d.dataset.rm === 'v') vid = null; else imgs.splice(Number(d.dataset.rm), 1); changed = true; draw(); return; }
        var b = e.target.closest('[data-m]'); if (!b || busy) return; if (b.dataset.m === 'x') return close();
        save();
      });
    var q = function (s) { return el.querySelector(s); };
    var status = function (t) { if (q('[data-st]')) q('[data-st]').textContent = t || ''; };
    var lock = function (v) { busy = v; if (v) el.dataset.lock = '1'; else delete el.dataset.lock; el.querySelectorAll('[data-m]').forEach(function (b) { b.disabled = v; }); };
    function draw() {
      if (locked) return;
      var x = function (k) { return '<button type="button" data-rm="' + k + '" aria-label="เอาออก">✕</button>'; };
      q('[data-media]').innerHTML = '<div class="g">' + (vid ? '<div class="ph"><video src="' + E(vid.src || vid.vurl) + '#t=0.1" muted playsinline preload="metadata"></video>' + x('v') + '</div>' : '') +
        imgs.map(function (it, i) { return '<div class="ph"><img src="' + E(it.src) + '" alt="">' + x(i) + '</div>'; }).join('') + '</div>';
    }
    el.addEventListener('change', async function (e) {
      var inp = e.target.closest('input[data-up]'); if (!inp || busy) return;
      var files = Array.from(inp.files || []); inp.value = ''; if (!files.length) return;
      lock(true);
      try {
        if (inp.dataset.up === 'img') {
          for (var i = 0; i < files.length && imgs.length < 20; i++) { status('กำลังเตรียมรูป ' + (i + 1) + '/' + files.length); var c = await compressImageToMedia(files[i], 1280, 0.78); imgs.push({ type: 'image', src: c.dataUrl, width: c.width, height: c.height, compressed: true }); }
          if (window.rwPics) await window.rwPics.fix(imgs, function (a9, b9) { status('กำลังอัปโหลดรูป ' + a9 + '/' + b9); });
          vid = null; changed = true; status('');
        } else {
          var C = window.YukoCloud, f = files[0];
          if (!(C && C.ready && C.user)) throw new Error('ต้องเข้าสู่ระบบ Cloud ก่อนเปลี่ยนวิดีโอ');
          if (f.size > 100 * 1024 * 1024) throw new Error('ไฟล์เกิน 100MB');
          status('กำลังอัปโหลดวิดีโอ 0%');
          var uid = C.user.uid, pid = await cldUploadRaw(f, 'video', 'yuko/video/' + uid, 'video,u_' + uid, function (pc) { status('กำลังอัปโหลดวิดีโอ ' + pc + '%'); });
          var url = 'https://res.cloudinary.com/' + CLD_CLOUD + '/video/upload/vc_h264,ac_aac,q_auto:good,w_720,c_limit/' + pid + '.mp4';
          vid = { type: 'video', src: url, vurl: url }; imgs = []; changed = true; status('อัปโหลดแล้ว กดบันทึกได้เลย');
        }
      } catch (err) { status('ไม่สำเร็จ: ' + (err && err.message || 'ลองใหม่อีกครั้ง')); }
      lock(false); draw();
    });
    function save() {
      var cur = post(id); if (!cur) return close();
      var text = q('textarea').value.trim().slice(0, 3000), textChanged = text !== String(cur.text || '');
      if (!textChanged && !changed) return close();
      if (!text && !cur.sharedFrom && !(changed ? (vid || imgs.length) : cur.media)) { showToast('โพสต์ว่างไม่ได้ค่ะ', 'warn'); return; }
      var h = Array.isArray(cur.history) ? cur.history.slice(-19) : [];
      h.push({ at: Date.now(), text: String(cur.text || '').slice(0, 1000), media: changed ? 'เปลี่ยนรูป/วิดีโอ' : '' });
      cur.history = h; cur.edits = Number(cur.edits || 0) + 1; cur.editedAt = Date.now(); cur.text = text;
      if (changed) {
        delete cur.mediaPruned;
        cur.media = vid ? vid : !imgs.length ? null : imgs.length === 1 ? { type: 'image', src: imgs[0].src, compressed: true } : { type: 'album', items: imgs, count: imgs.length, src: imgs[0].src, compressed: true, layout: (m && m.layout) || 'auto' };
      }
      try { saveState(); } catch (e) {}
      close(); redraw();
      var C = window.YukoCloud; if (C && C.mirrorPosts) C.mirrorPosts();
      showToast('แก้ไขโพสต์แล้วค่ะ', 'success');
    }
    draw();
  }

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest && e.target.closest('[data-post-menu],[data-post-hist]'); if (!t) return;
    e.preventDefault();
    if (t.dataset.postHist) history(t.dataset.postHist); else menu(t.dataset.postMenu, t.closest('article'));
  });
})();
