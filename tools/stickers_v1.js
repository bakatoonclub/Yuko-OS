/* v2.525 คลังสติกเกอร์/มีมของฉัน: เพิ่มรูปเอง ใช้ตอบคอมเมนต์และแชตส่วนตัว เก็บสติกเกอร์ของเพื่อนเข้าคลังได้
   เก็บใน state.settings.stickers (ซิงก์ตามบัญชี) • สติกเกอร์ = ลิงก์ Cloudinary ต่อท้าย #stk (ไม่ต้องเปลี่ยนกฎ) */
(function () {
  if (window.__rwStk) return; window.__rwStk = 1;
  var $ = function (id) { return document.getElementById(id); };
  var OK = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/image\/upload\/[A-Za-z0-9_,:.\/-]+$/, MAX = 100, el = null, target = null, edit = false, busy = false;
  var css = document.createElement('style'); css.id = 'rwStkCss';
  css.textContent = '#rwStk{position:fixed;inset:0;z-index:9700;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,23,.55)}#rwStk .sh{width:100%;max-width:470px;max-height:min(60dvh,520px);display:flex;flex-direction:column;padding:12px 12px max(env(safe-area-inset-bottom),12px);border-radius:26px 26px 0 0;background:#15122b;border:1px solid rgba(196,181,253,.4);color:#fff;animation:rwStkUp .3s cubic-bezier(.2,1.2,.4,1)}@keyframes rwStkUp{from{transform:translateY(40px);opacity:0}}@media(min-width:768px){#rwStk{align-items:center}#rwStk .sh{border-radius:26px}}'
    + '#rwStk .hd{display:flex;align-items:center;gap:8px;flex:none}#rwStk .hd b{flex:1;font-size:14px}#rwStk .hd button{padding:6px 11px;border-radius:99px;font-size:12px;font-weight:800;background:rgba(255,255,255,.1)}#rwStk .gr{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;display:grid;grid-template-columns:repeat(auto-fill,minmax(76px,1fr));gap:8px;margin-top:10px;align-content:start}'
    + '#rwStk .it.pk{outline:3px solid #a78bfa}#rwStk .pn{position:absolute;right:4px;top:4px;width:22px;height:22px;border-radius:50%;background:#8b5cf6;color:#fff;font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:center}#rwStk .pgo{position:sticky;bottom:0;width:100%;min-height:48px;margin-top:10px;border-radius:16px;font-size:14px;font-weight:900;color:#fff;background:linear-gradient(135deg,#6366f1,#ec4899)}'
    + '#rwStk .it{position:relative;height:80px;border-radius:16px;background:rgba(255,255,255,.06);padding:4px;transition:scale .15s;animation:rwStkPop .3s cubic-bezier(.2,1.6,.4,1) backwards}#rwStk .it:active{scale:.9}@keyframes rwStkPop{from{scale:.6;opacity:0}}#rwStk .it img{width:100%;height:100%;object-fit:contain}#rwStk .it u{position:absolute;right:-3px;top:-3px;width:22px;height:22px;border-radius:50%;background:#ef4444;text-decoration:none;font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:center}#rwStk .add{display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:26px;border:2px dashed rgba(196,181,253,.5)}#rwStk .add small{font-size:10px;font-weight:800}#rwStk .em{grid-column:1/-1;text-align:center;font-size:12px;color:#94a3b8;padding:8px}'
    + 'img[src*="#stk"]{max-width:120px!important;max-height:120px!important;border:0!important;background:none!important;object-fit:contain}'
    + '#rwStk .tb{display:flex;gap:6px;margin-top:8px;flex:none}#rwStk .tb button{flex:1;padding:7px;border-radius:99px;font-size:12px;font-weight:800;background:rgba(255,255,255,.08)}#rwStk .tb button.a{background:linear-gradient(135deg,#8b5cf6,#ec4899)}#rwStk .ok{position:absolute;left:3px;right:3px;top:3px;font-size:10px;font-weight:900;border-radius:99px;background:#10b981;text-align:center}#rwStk .kw{position:absolute;left:2px;right:2px;bottom:1px;font-size:9px;background:rgba(0,0,0,.6);border-radius:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rwMemeSug{position:fixed;z-index:9690;display:flex;gap:6px;max-width:min(292px,calc(100vw - 16px));overflow-x:auto;padding:6px;border-radius:18px;background:#1b1533;border:1px solid rgba(196,181,253,.5);box-shadow:0 10px 30px rgba(0,0,0,.5)}#rwMemeSug button{flex:none;width:64px;height:64px;border-radius:12px;background:rgba(255,255,255,.06)}#rwMemeSug img{width:100%;height:100%;object-fit:contain;max-width:none!important;max-height:none!important}'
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
  /* ---------- v2.531 คลังมีมกลาง (แอดมิน/ผู้ดูแลเพิ่มพร้อมคำสำคัญ) ---------- */
  var tab = 'mine', memes = null, memesT = 0, memesBusy = false;
  try { var mc = JSON.parse(localStorage.getItem('rw_memes') || 'null'); if (mc) memes = mc.rows; } catch (e) {}
  var staff = function () { var C = window.YukoCloud; return !!(C && /^(owner|admin|moderator)$/.test(C.myRole || '')); };
  async function loadMemes(force) {
    var C = window.YukoCloud; if (!C || !C.ready || !C.db || !C.user || memesBusy || (!force && Date.now() - memesT < 10 * 60000)) return; memesBusy = true;
    try { var own = C.myRole === 'owner', col = C.db.collection('memes'), q = await (own ? col : col.where('status', '==', 'live')).limit(300).get(); var docs = q.docs.slice();
      if (!own && staff()) { try { (await col.where('by', '==', C.user.uid).limit(100).get()).docs.forEach(function (d) { if (!docs.some(function (x) { return x.id === d.id; })) docs.push(d); }); } catch (e) {} }
      if (own) q.docs.forEach(function (d) { if (!d.data().status) d.ref.update({ status: 'live' }).catch(function () {}); });
      memes = docs.map(function (d) { var v = d.data(); return { id: d.id, u: v.url, k: v.keys || [], s: v.snd || '', ts: v.ts || 0, p: v.status === 'pending', b: v.by || '' }; }).filter(function (x) { return OK.test(x.u || ''); }).sort(function (a, b) { return b.ts - a.ts; }); memesT = Date.now(); localStorage.setItem('rw_memes', JSON.stringify({ rows: memes })); } catch (e) { memesT = Date.now() - 8 * 60000; }
    memesBusy = false; draw();
  }
  var key = function (v) { return String(v || '').toLowerCase().replace(/\s+/g, ''); };
  function match(text) { var t = key(text); if (!t || !memes) return []; return memes.filter(function (x) { return !x.p && x.k.some(function (k) { k = key(k); return k.length >= 2 && t.indexOf(k) >= 0; }); }).slice(0, 8); }
  var sug = null, sugT = 0;
  function hideSug() { if (sug) sug.remove(); sug = null; }
  var isBox = function (i) { return !!(i && i.matches && i.matches('#dmChatInput,[id^="cmt_in_"],[data-ein],#rwWc .tx')); };
  function suggest(inp) {
    var list = match(inp.value); if (!list.length) return hideSug();
    var t = inp.id === 'dmChatInput' ? { dm: true } : inp.hasAttribute('data-ein') ? { ein: inp } : inp.closest('#rwWc') ? { fn: function (u) { if (window.rwWcSendPic) window.rwWcSendPic(u); } } : { pid: inp.id.replace(/^cmt_in_/, '').replace(/_reels$/, '') };
    hideSug(); sug = document.createElement('div'); sug.id = 'rwMemeSug';
    sug.innerHTML = list.map(function (x) { return '<button type="button" data-u="' + escapeHtml(x.u) + '"><img src="' + escapeHtml(x.u) + '" alt="มีม">' + (x.s ? '🔊' : '') + '</button>'; }).join('');
    var r = inp.getBoundingClientRect(); sug.style.left = Math.max(8, Math.min(r.left, innerWidth - 300)) + 'px'; sug.style.top = Math.max(8, r.top - 82) + 'px';
    sug.addEventListener('pointerdown', function (e) { e.preventDefault(); });
    sug.addEventListener('click', function (e) { var b = e.target.closest('[data-u]'); if (!b) return; var u = b.dataset.u; hideSug(); inp.value = ''; target = t; use(u); });
    document.body.appendChild(sug);
  }
  document.addEventListener('input', function (e) { var i = e.target; if (!isBox(i)) return; loadMemes(); clearTimeout(sugT); sugT = setTimeout(function () { suggest(i); }, 180); }, true);
  document.addEventListener('focusout', function () { setTimeout(function () { var a = document.activeElement; if (!isBox(a)) hideSug(); }, 250); }, true);
  window.addEventListener('scroll', hideSug, true);
  function draw() {
    if (!el) return; var sys = tab === 'sys', L = lib().filter(function (u) { return OK.test(u); });
    var items = sys ? (memes || []).map(function (x) { return { u: x.u, id: x.id, k: x.k, p: x.p, s: x.s }; }) : L.map(function (u) { return { u: u }; });
    el.querySelector('.tb').innerHTML = '<button type="button" data-s="tab" data-t="mine" class="' + (sys ? '' : 'a') + '">ของฉัน</button><button type="button" data-s="tab" data-t="sys" class="' + (sys ? 'a' : '') + '">คลังมีมของระบบ</button>';
    var canAdd = !sys || !!(window.YukoCloud && window.YukoCloud.user); /* v2.544 ทุกคนส่งมีมเข้าคลังกลางได้ เจ้าของอนุมัติก่อน */
    el.querySelector('.gr').innerHTML = (canAdd ? '<button type="button" class="it add" data-s="add">' + (busy ? '⏳<small>กำลังอัป…</small>' : '＋<small>' + (sys ? 'เพิ่มมีมระบบ' : 'เพิ่มรูปมีม') + '</small>') + '</button>' : '')
      + items.map(function (x, i) { return '<button type="button" class="it" data-s="use" data-u="' + escapeHtml(x.u) + '" data-id="' + escapeHtml(x.id || '') + '" style="animation-delay:' + Math.min(i, 14) * 20 + 'ms"><img src="' + escapeHtml(x.u) + '" alt="สติกเกอร์" loading="lazy">' + (sys && (x.s || (edit && staff())) ? '<span class="sn" data-sn="' + escapeHtml(x.id) + '">' + (x.s ? '🔊' : '＋🔊') + '</span>' : '') + (x.k ? '<span class="kw">' + (x.p ? '🟡 รออนุมัติ' : escapeHtml(x.k.join(', '))) + '</span>' : '') + (x.p && window.YukoCloud && window.YukoCloud.myRole === 'owner' ? '<span class="ok" data-ok="' + escapeHtml(x.id) + '">✓ อนุมัติ</span>' : '') + (edit && (!sys || staff()) ? '<u>✕</u>' : '') + '</button>'; }).join('')
      + (items.length ? '' : '<div class="em">' + (sys ? 'ยังไม่มีมีมในคลังระบบ' : 'ยังไม่มีสติกเกอร์ กด ＋ เพื่อเพิ่มรูปมีมของคุณ<br>หรือแตะสติกเกอร์ของเพื่อนค้างไว้เพื่อเก็บ') + '</div>');
    var ed = el.querySelector('[data-s="edit"]'); ed.textContent = edit ? '✓ เสร็จ' : '🗑️ จัดการ'; ed.hidden = sys ? !staff() : !canAdd; mark();
  }
  function open(t, startTab) {
    target = t; picks = []; if (startTab) { tab = startTab; if (startTab === 'sys') loadMemes(true); } edit = false; close(); el = document.createElement('div'); el.id = 'rwStk';
    el.innerHTML = '<div class="sh"><div class="hd"><b>🖼️ สติกเกอร์ของฉัน</b><button type="button" data-s="edit"></button><button type="button" data-s="x">✕</button></div><div class="tb"></div><div class="gr"></div><input type="file" accept="image/*" multiple hidden></div>';
    document.body.appendChild(el); draw();
    el.querySelector('input').addEventListener('change', async function (e) {
      var files = Array.prototype.slice.call(e.target.files || []).slice(0, 10); e.target.value = ''; if (!files.length) return;
      if (!(window.YukoCloud && window.YukoCloud.user && window.rwCmtUploadMedia)) return showToast('เข้าสู่ระบบ Cloud ก่อนจึงจะเพิ่มสติกเกอร์ได้ค่ะ', 'warn');
      var sys = tab === 'sys', words = [];
      if (sys) { var w = window.prompt('คำสำคัญของมีมนี้ (คั่นด้วย , ) เช่น  555, ขำ, ตลก', ''); if (!w) return; words = w.split(/[,，]/).map(function (x) { return x.trim().slice(0, 30); }).filter(Boolean).slice(0, 12); if (!words.length) return; files = files.slice(0, 1); }
      var snd = ''; if (sys && window.confirm('ใส่เสียงให้มีมนี้ด้วยไหม? (กดยกเลิก = ไม่มีเสียง)')) { snd = await pickSound(); }
      busy = true; draw();
      for (var i = 0; i < files.length; i++) { var u = await upload(files[i]); if (!u) break;
        if (sys) { try { var C = window.YukoCloud; var isOwn = C.myRole === 'owner'; await C.db.collection('memes').add({ url: u, keys: words, ...(snd ? { snd: snd } : {}), by: C.user.uid, ts: Date.now(), status: isOwn ? 'live' : 'pending' }); showToast(isOwn ? 'เพิ่มเข้าคลังมีมแล้ว' : 'ส่งแล้ว รอเจ้าของอนุมัติค่ะ', 'success'); await loadMemes(true); } catch (er) { showToast('เพิ่มไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่)', 'warn'); } }
        else keep(u); draw(); }
      busy = false; draw();
    });
    el.addEventListener('click', function (e) {
      if (e.target === el) return close();
      var okb = e.target.closest('[data-ok]'); if (okb) { e.stopPropagation(); window.YukoCloud.db.collection('memes').doc(okb.dataset.ok).update({ status: 'live' }).then(function () { var mm = (memes || []).find(function (x) { return x.id === okb.dataset.ok; }); if (mm && window.rwTellTeam) window.rwTellTeam(mm.b, '🎉 มีมของคุณผ่านแล้ว ทุกคนใช้ได้เลย'); loadMemes(true); }).catch(function () { showToast('อนุมัติไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่)', 'warn'); }); return; }
      var sn = e.target.closest('[data-sn]'); if (sn) { e.stopPropagation(); var mx = (memes || []).find(function (x) { return x.id === sn.dataset.sn; }); if (!mx) return; if (!edit && mx.s) return window.rwMemeSnd.play(mx.s, sn); if (window.YukoCloud.myRole !== 'owner') return showToast('ใส่เสียงให้มีมเดิมได้เฉพาะเจ้าของค่ะ', 'info'); pickSound().then(function (u) { if (u) return window.YukoCloud.db.collection('memes').doc(mx.id).update({ snd: u }).then(function () { showToast('ใส่เสียงแล้ว 🔊', 'success'); return loadMemes(true); }); }).catch(function () { showToast('บันทึกไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่)', 'warn'); }); return; }
      var b = e.target.closest('[data-s]'); if (!b) return; var k = b.dataset.s;
      if (k === 'tab') { tab = b.dataset.t; edit = false; draw(); if (tab === 'sys') loadMemes(true); return; }
      if (edit && tab === 'sys' && k === 'use' && staff()) { var id = b.dataset.id; window.YukoCloud.db.collection('memes').doc(id).delete().then(function () { loadMemes(true); }).catch(function () { showToast('ลบไม่สำเร็จ', 'warn'); }); return; }
      if (k === 'x') close(); else if (k === 'edit') { edit = !edit; draw(); } else if (k === 'add') { if (!busy) el.querySelector('input').click(); }
      else if (edit) { var L = lib(), i = L.indexOf(b.dataset.u); if (i >= 0) L.splice(i, 1); save(); draw(); }
      else if (k === 'sendpk') { var us = picks.map(function (p) { return p.u; }); picks = []; close(); use(us); }
      else if (target && (target.dm || target.fn)) { var url = b.dataset.u; close(); use(url); }
      else if (target) pick(b);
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
  /* v2.544 คอมเมนต์: แนวตั้งได้ 3 รูปเรียงแถว • แนวนอนรูปเดียว */
  var picks = [];
  function mark() {
    if (!el) return; el.querySelectorAll('.it[data-u]').forEach(function (b) { var i = picks.findIndex(function (p) { return p.u === b.dataset.u; }), n = b.querySelector('.pn'); b.classList.toggle('pk', i >= 0); if (n) n.remove(); if (i >= 0) b.insertAdjacentHTML('beforeend', '<span class="pn">' + (i + 1) + '</span>'); });
    var g = el.querySelector('.pgo'); if (!picks.length) { if (g) g.remove(); return; } if (!g) { g = document.createElement('button'); g.type = 'button'; g.className = 'pgo'; g.setAttribute('data-s', 'sendpk'); el.querySelector('.sh').appendChild(g); }
    g.textContent = '➤ ส่ง ' + picks.length + ' รูป' + (picks[0].w ? ' (แนวนอนส่งได้รูปเดียว)' : ' • เลือกได้สูงสุด 3');
  }
  function pick(b) {
    var u = b.dataset.u, i = picks.findIndex(function (p) { return p.u === u; }), im = b.querySelector('img'), wide = !!im && im.naturalWidth > im.naturalHeight * 1.1;
    if (i >= 0) picks.splice(i, 1); else if (wide || (picks[0] && picks[0].w)) picks = [{ u: u, w: wide }]; else if (picks.length >= 3) return showToast('เลือกได้สูงสุด 3 รูปค่ะ', 'info'); else picks.push({ u: u, w: false });
    mark();
  }
  /* เลือกไฟล์เสียงมีม (ไม่เกิน 3MB / 10 วิ) */
  function pickSound() {
    return new Promise(function (ok) {
      var i = document.createElement('input'); i.type = 'file'; i.accept = 'audio/*'; i.style.display = 'none'; document.body.appendChild(i); var done = function (v) { i.remove(); ok(v || ''); };
      i.addEventListener('cancel', function () { done(''); }); i.addEventListener('change', async function () {
        var f = i.files && i.files[0]; if (!f) return done(''); if (f.size > 3 * 1048576) { showToast('ไฟล์เสียงใหญ่เกิน 3MB', 'warn'); return done(''); }
        try { showToast('กำลังอัปเสียง…', 'info'); var fd = new FormData(); fd.append('file', f); fd.append('upload_preset', CLD_PRESET); fd.append('folder', 'yuko/voice/' + window.YukoCloud.user.uid); var r = await fetch('https://api.cloudinary.com/v1_1/v2kacv7m/video/upload', { method: 'POST', body: fd }), j = await r.json(); if (!r.ok || !j.public_id) throw 0; if (j.duration > 12) { showToast('เสียงยาวเกิน 12 วินาที ใช้คลิปสั้นกว่านี้นะ', 'warn'); return done(''); } done('https://res.cloudinary.com/v2kacv7m/video/upload/f_mp3/' + j.public_id + '.mp3'); }
        catch (e) { showToast('อัปเสียงไม่สำเร็จ', 'warn'); done(''); }
      }); i.click();
    });
  }
  function use(url) {
    if (!target) return; url = [].concat(url).join('#stk ');
    var had = target.ein ? target.ein.value : ((document.querySelector('article[data-pid="' + CSS.escape(target.pid || '') + '"] input[id^="cmt_in_"]') || {}).value || '');
    if (!target.dm && !target.fn && had.trim().length + url.length + 12 > 500) return showToast('ข้อความยาวเกินไป ลดข้อความหรือจำนวนรูปนะคะ', 'warn');
    if (target.fn) return target.fn(url);
    if (target.dm) return sendDm(url + '#stk');
    if (target.ein) { var ei = target.ein, eb = ei.isConnected && ei.parentNode.querySelector('[data-eng="csend"]'); if (!eb) return; ei.value = (ei.value.trim() ? ei.value.trim() + ' ' : '') + url + '#stk'; eb.click(); return; }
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
    var eb = e.target.closest && e.target.closest('[data-stk-ein]'); if (eb) { e.preventDefault(); e.stopPropagation(); return open({ ein: eb.parentNode.querySelector('[data-ein]') }); }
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
  setTimeout(loadMemes, 7000);
  window.rwStickers = { open: open, keep: keep, match: match, sound: function (u) { var x = (memes || []).find(function (m) { return m.u === u && m.s; }); return x ? x.s : ''; } };
})();
