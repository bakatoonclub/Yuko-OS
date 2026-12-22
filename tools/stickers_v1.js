/* v2.525 คลังสติกเกอร์/มีมของฉัน: เพิ่มรูปเอง ใช้ตอบคอมเมนต์และแชตส่วนตัว เก็บสติกเกอร์ของเพื่อนเข้าคลังได้
   เก็บใน state.settings.stickers (ซิงก์ตามบัญชี) • สติกเกอร์ = ลิงก์ Cloudinary ต่อท้าย #stk (ไม่ต้องเปลี่ยนกฎ) */
(function () {
  if (window.__rwStk) return; window.__rwStk = 1;
  var $ = function (id) { return document.getElementById(id); };
  var OK = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/image\/upload\/[A-Za-z0-9_,:.\/-]+$/, MAX = 100, el = null, target = null, edit = false, busy = false;
  var css = document.createElement('style'); css.id = 'rwStkCss';
  css.textContent = '#rwStk{position:fixed;inset:0;z-index:9700;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,23,.55)}#rwStk .sh{width:100%;max-width:470px;max-height:min(60dvh,520px);display:flex;flex-direction:column;padding:12px 12px max(env(safe-area-inset-bottom),12px);border-radius:26px 26px 0 0;background:#15122b;border:1px solid rgba(196,181,253,.4);color:#fff;animation:rwStkUp .3s cubic-bezier(.2,1.2,.4,1)}@keyframes rwStkUp{from{transform:translateY(40px);opacity:0}}@media(min-width:768px){#rwStk{align-items:center}#rwStk .sh{border-radius:26px}}'
    + '#rwStk .hd{display:flex;align-items:center;gap:8px;flex:none}#rwStk .hd b{flex:1;font-size:14px}#rwStk .hd button{padding:6px 11px;border-radius:99px;font-size:12px;font-weight:800;background:rgba(255,255,255,.1)}#rwStk .gr{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:8px;margin-top:10px;align-content:start}'
    + '#rwStk .it{position:relative;height:80px;border-radius:16px;background:rgba(255,255,255,.06);padding:4px;transition:scale .15s;animation:rwStkPop .3s cubic-bezier(.2,1.6,.4,1) backwards}#rwStk .it:active{scale:.9}@keyframes rwStkPop{from{scale:.6;opacity:0}}#rwStk .it img{width:100%;height:100%;object-fit:contain}#rwStk .it u{position:absolute;right:-3px;top:-3px;width:22px;height:22px;border-radius:50%;background:#ef4444;text-decoration:none;font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:center}#rwStk .add{display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:26px;border:2px dashed rgba(196,181,253,.5)}#rwStk .add small{font-size:10px;font-weight:800}#rwStk .em{grid-column:1/-1;text-align:center;font-size:12px;color:#94a3b8;padding:8px}'
    + 'img[src*="#stk"]{max-width:120px!important;max-height:120px!important;border:0!important;background:none!important;object-fit:contain}'
    + '.rwStkBtn{flex:none;width:36px;height:36px;border-radius:50%;background:rgba(51,65,85,.8);font-size:16px}@media(prefers-reduced-motion:reduce){#rwStk *{animation:none!important}}';
  document.head.appendChild(css);
  function lib() { if (!state.settings) state.settings = {}; if (!Array.isArray(state.settings.stickers)) state.settings.stickers = []; return state.settings.stickers; }
  function save() { try { saveState(); } catch (e) {} }
  function keep(url) {
    var u = String(url || '').replace('#stk', ''); if (!OK.test(u)) return false; var L = lib(), i = L.indexOf(u); if (i >= 0) L.splice(i, 1);
    else if (L.length >= MAX) { showToast('คลังเต็มแล้ว (' + MAX + ' รูป) ลบบางรูปก่อนนะ', 'warn'); return false; }
    L.unshift(u); save(); return true;
  }
  function close() { if (el) el.remove(); el = null; }
  function draw() {
    if (!el) return; var L = lib().filter(function (u) { return OK.test(u); });
    el.querySelector('.gr').innerHTML = '<button type="button" class="it add" data-s="add">' + (busy ? '⏳<small>กำลังอัป…</small>' : '＋<small>เพิ่มรูปมีม</small>') + '</button>'
      + L.map(function (u, i) { return '<button type="button" class="it" data-s="use" data-u="' + escapeHtml(u) + '" style="animation-delay:' + Math.min(i, 14) * 20 + 'ms"><img src="' + escapeHtml(u) + '" alt="สติกเกอร์" loading="lazy">' + (edit ? '<u>✕</u>' : '') + '</button>'; }).join('')
      + (L.length ? '' : '<div class="em">ยังไม่มีสติกเกอร์ กด ＋ เพื่อเพิ่มรูปมีมของคุณ<br>หรือแตะสติกเกอร์ของเพื่อนค้างไว้เพื่อเก็บ</div>');
    el.querySelector('[data-s="edit"]').textContent = edit ? '✓ เสร็จ' : '🗑️ จัดการ';
  }
  function open(t) {
    target = t; edit = false; close(); el = document.createElement('div'); el.id = 'rwStk';
    el.innerHTML = '<div class="sh"><div class="hd"><b>🖼️ สติกเกอร์ของฉัน</b><button type="button" data-s="edit"></button><button type="button" data-s="x">✕</button></div><div class="gr"></div><input type="file" accept="image/*" multiple hidden></div>';
    document.body.appendChild(el); draw();
    el.querySelector('input').addEventListener('change', async function (e) {
      var files = Array.prototype.slice.call(e.target.files || []).slice(0, 10); e.target.value = ''; if (!files.length) return;
      if (!(window.YukoCloud && window.YukoCloud.user && window.rwCmtUploadMedia)) return showToast('เข้าสู่ระบบ Cloud ก่อนจึงจะเพิ่มสติกเกอร์ได้ค่ะ', 'warn');
      busy = true; draw();
      for (var i = 0; i < files.length; i++) { var u = await upload(files[i]); if (!u) break; keep(u); draw(); }
      busy = false; draw();
    });
    el.addEventListener('click', function (e) {
      if (e.target === el) return close();
      var b = e.target.closest('[data-s]'); if (!b) return; var k = b.dataset.s;
      if (k === 'x') close(); else if (k === 'edit') { edit = !edit; draw(); } else if (k === 'add') { if (!busy) el.querySelector('input').click(); }
      else if (edit) { var L = lib(), i = L.indexOf(b.dataset.u); if (i >= 0) L.splice(i, 1); save(); draw(); }
      else { var url = b.dataset.u; close(); use(url); }
    });
  }
  /* GIF/PNG/WebP ส่งไฟล์เดิม (ภาพขยับ + พื้นใสไม่หาย) • อื่น ๆ บีบก่อน */
  async function upload(f) {
    if (!/^image\/(gif|png|webp)$/.test(f.type || '') || f.size > 5 * 1048576) return window.rwCmtUploadMedia({ kind: 'image', file: f, max: 480 });
    try {
      var fd = new FormData(); fd.append('file', f); fd.append('upload_preset', CLD_PRESET); fd.append('folder', 'yuko/cmt/' + window.YukoCloud.user.uid);
      var r = await fetch('https://api.cloudinary.com/v1_1/v2kacv7m/image/upload', { method: 'POST', body: fd }), j = await r.json();
      if (!r.ok || !j.public_id) throw new Error((j.error && j.error.message) || 'ลองใหม่');
      return 'https://res.cloudinary.com/v2kacv7m/image/upload/w_320,c_limit,q_auto,f_auto,fl_animated/' + j.public_id;
    } catch (e) { showToast('เพิ่มสติกเกอร์ไม่สำเร็จ: ' + ((e && e.message) || 'ลองใหม่'), 'warn'); return ''; }
  }
  function use(url) {
    if (!target) return;
    if (target.dm) return sendDm(url + '#stk');
    var art = document.querySelector('article[data-pid="' + CSS.escape(target.pid) + '"]'); if (!art) return;
    var inp = art.querySelector('input[id^="cmt_in_"]'), go = art.querySelector('[data-add-cmt]'); if (!inp || !go) return;
    inp.value = (inp.value.trim() ? inp.value.trim() + ' ' : '') + url + '#stk'; go.click();
  }
  function sendDm(url) {
    var peer = typeof activeDmPeerId !== 'undefined' ? activeDmPeerId : ''; var cu = (state.users || []).find(function (x) { return x.id === state.currentUserId; }); if (!peer || !cu) return;
    var key = dmRoomKey(cu.id, peer), msg = { from: cu.id, to: peer, text: '', murl: url, mkind: 'image', ts: Date.now() };
    if (!state.directChats || typeof state.directChats !== 'object') state.directChats = {}; if (!Array.isArray(state.directChats[key])) state.directChats[key] = [];
    try { if (window.YukoCloud && window.YukoCloud.dmSend) window.YukoCloud.dmSend(peer, msg); } catch (e) {}
    state.directChats[key].push(msg); save(); try { renderPrivateChat(); } catch (e) {}
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-stk-lib],#btnDmStk'); if (!b) return; e.preventDefault(); e.stopPropagation();
    open(b.id === 'btnDmStk' ? { dm: true } : { pid: b.getAttribute('data-stk-lib') });
  }, true);
  /* แตะสติกเกอร์ของเพื่อนค้างไว้ = เก็บเข้าคลัง */
  var t = 0;
  document.addEventListener('pointerdown', function (e) {
    var i = e.target; if (!i || i.tagName !== 'IMG' || i.closest('#rwStk') || !(i.classList.contains('stk') || (i.getAttribute('src') || '').indexOf('#stk') > 0)) return;
    var x = e.clientX, y = e.clientY;
    var stop = function (ev) { if (ev && ev.type === 'pointermove' && Math.hypot(ev.clientX - x, ev.clientY - y) < 10) return; clearTimeout(t); ['pointerup', 'pointercancel', 'pointermove'].forEach(function (n) { document.removeEventListener(n, stop, true); }); };
    ['pointerup', 'pointercancel', 'pointermove'].forEach(function (n) { document.addEventListener(n, stop, true); });
    t = setTimeout(function () { stop(); if (keep(i.getAttribute('src'))) showToast('เก็บสติกเกอร์เข้าคลังแล้ว 🖼️', 'success'); }, 550);
  }, true);
  var dm = $('btnSendDm');
  if (dm && !$('btnDmStk')) { var b = document.createElement('button'); b.type = 'button'; b.id = 'btnDmStk'; b.className = 'rwStkBtn'; b.title = 'สติกเกอร์ของฉัน'; b.textContent = '🖼️'; dm.parentNode.insertBefore(b, dm); }
  window.rwStickers = { open: open, keep: keep };
})();
