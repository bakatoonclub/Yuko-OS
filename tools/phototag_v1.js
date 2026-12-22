/* v2.569 แท็กคนในรูป: จิ้มตรงไหนของรูปก็แท็กตรงนั้น (เพื่อนหรือตัวเอง) ชื่อขึ้นบนรูป • คนที่แท็ก/ค้นหาบ่อยขึ้นก่อน
   ข้อมูล: tags[] บนรูป {id,uid,username,displayName,x,y} (x,y = สัดส่วน 0-1) • ขึ้น Cloud ในเอกสารโพสต์ ptags/ptAt (rwPhotoTag.out/into) • ตรวจ: tools/phototag_check.js */
(function () {
  if (window.rwPhotoTag) return;
  var $ = function (i) { return document.getElementById(i); }, E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var me = function () { return (state.users || []).find(function (u) { return u.id === state.currentUserId; }) || null; }, low = function (s) { return String(s || '').trim().toLowerCase(); };
  var num = function (v) { v = Number(v); return isFinite(v) && v >= 0 && v <= 1 ? Math.round(v * 1000) / 1000 : null; };
  var itemsOf = function (p) { var m = p && p.media; return !m ? [] : m.type === 'album' ? (m.items || []).slice(0, 4) : m.type === 'image' ? [m] : []; };
  /* โพสต์ → Cloud */
  function out(p) { var L = []; itemsOf(p).forEach(function (it, i) { (it.tags || []).forEach(function (t) { var u = (state.users || []).find(function (x) { return x.id === t.id; }), uid = t.uid || (u && u.cloudUid) || ''; if (!uid || L.length >= 20) return; var o = { i: i, u: String(uid).slice(0, 128), n: String(t.username || '').slice(0, 30), d: String(t.displayName || '').slice(0, 60) }; if (num(t.x) != null && num(t.y) != null) { o.x = num(t.x); o.y = num(t.y); } L.push(o); }); }); return L; }
  /* Cloud → โพสต์ (คืน true เมื่อมีของใหม่) */
  function into(p, m) {
    var at = Number(m && m.ptAt) || 0; if (!p || !p.media || !at || at <= (Number(p.ptAt) || 0)) return false; var its = itemsOf(p); if (!its.length) return false;
    its.forEach(function (it) { delete it.tags; }); (Array.isArray(m.ptags) ? m.ptags : []).slice(0, 20).forEach(function (t) { var it = t && its[Number(t.i) || 0]; if (!it || typeof t.u !== 'string') return; var u = (state.users || []).find(function (x) { return x.cloudUid === t.u; }), o = { id: u ? u.id : 'u_c_' + t.u, uid: t.u.slice(0, 128), username: String(t.n || '').slice(0, 30), displayName: String(t.d || t.n || 'สมาชิก').slice(0, 60) }; if (num(t.x) != null && num(t.y) != null) { o.x = num(t.x); o.y = num(t.y); } (it.tags = it.tags || []).push(o); });
    p.ptAt = at; return true;
  }
  var modal = $('photoLightboxModal'), img = $('lightboxImg'); if (!modal || !img) return;
  var lay = document.createElement('div'); lay.id = 'rwTgL'; modal.appendChild(lay); var show = true, pop = null, pend = 0, down = null, spot = null;
  function holders() { return lbHolders(lbCurSrc()); } function mine() { var c = me(); return c ? holders().filter(function (x) { return x.owner.authorId === c.id; }) : []; }
  function tags() { var h = holders(), a = h.find(function (x) { return x.h.tags && x.h.tags.length; }); return a ? a.h.tags : []; }
  function draw() {
    if (modal.classList.contains('hidden')) { lay.innerHTML = ''; closePop(); return; } var r = img.getBoundingClientRect(), M = modal.getBoundingClientRect(), own = mine().length > 0, T = tags().filter(function (t) { return num(t.x) != null && num(t.y) != null; });
    lay.style.display = show && r.width && !lb.vd ? '' : 'none'; lay.innerHTML = T.map(function (t) { var x = r.left - M.left + t.x * r.width, y = r.top - M.top + t.y * r.height, up = t.y > .86; return '<span class="tg' + (up ? ' up' : '') + '" style="left:' + x + 'px;top:' + y + 'px" data-tid="' + E(t.id) + '"><button type="button" data-tgo>' + E(t.displayName || t.username) + '</button>' + (own ? '<button type="button" data-tdel aria-label="เอาแท็ก ' + E(t.displayName || t.username) + ' ออก">✕</button>' : '') + '</span>'; }).join('') + (spot && pop ? '<i class="sp" style="left:' + (r.left - M.left + spot.x * r.width) + 'px;top:' + (r.top - M.top + spot.y * r.height) + 'px"></i>' : '');
    /* ป้ายชิดขอบจอ: เลื่อนเข้ามาให้อ่านครบ */ [].forEach.call(lay.querySelectorAll('.tg'), function (e) { var q = e.getBoundingClientRect(), dx = q.left < 8 ? 8 - q.left : q.right > innerWidth - 8 ? innerWidth - 8 - q.right : 0; if (dx) { e.style.marginLeft = dx + 'px'; e.style.setProperty('--ax', -dx + 'px'); } });
    var n = tags().length, b = $('lightboxTagBtn'); if (b) b.title = own ? 'จิ้มที่รูปเพื่อแท็กคน' : n ? 'คนในรูปนี้' : '';
  }
  /* ---------- รายชื่อ ---------- */
  function seenFreq() { try { return (JSON.parse(localStorage.getItem('rw_sf_' + (state.currentUserId || 'guest')) || '{}') || {}).f || {}; } catch (e) { return {}; } }
  function people(q) {
    var c = me(), fr = new Set((c && c.friends) || []), F = rwTagFreq(), G = seenFreq(); q = low(q).replace(/^@/, '');
    return (state.users || []).filter(function (u) { if (!u || !u.username || u.id === 'guest') return false; if (!q) return u.id === c.id || fr.has(u.id) || F[u.id]; return low(u.displayName).indexOf(q) >= 0 || low(u.username).indexOf(q) >= 0; })
      .map(function (u) { var self = u.id === c.id; return { u: u, self: self, n: F[u.id] || 0, s: (F[u.id] || 0) * 3 + ((G[u.id] && G[u.id].n) || 0), h: q && (low(u.displayName).indexOf(q) === 0 || low(u.username).indexOf(q) === 0) ? 1 : 0, f: fr.has(u.id) ? 1 : 0 }; })
      .sort(function (a, b) { return b.h - a.h || b.s - a.s || b.self - a.self || b.f - a.f || String(a.u.displayName || '').localeCompare(String(b.u.displayName || ''), 'th'); }).slice(0, 40);
  }
  var asked = {};
  function list() {
    if (!pop) return; var q = pop.querySelector('input').value.trim(), on = new Set(tags().map(function (t) { return t.id; })), L = people(q), wait = asked[low(q)] === 1;
    pop.querySelector('.ls').innerHTML = L.map(function (x) { var u = x.u; return '<button type="button" data-tu="' + E(u.id) + '"><span class="av">' + (u.avatar ? '<img src="' + E(u.avatar) + '" alt="" loading="lazy">' : E(String(u.displayName || u.username).slice(0, 1))) + '</span><span class="tx"><b>' + E(u.displayName || u.username) + (x.self ? ' (ฉัน)' : '') + '</b><small>@' + E(u.username) + (on.has(u.id) ? ' • แท็กแล้ว แตะเพื่อย้ายมาตรงนี้' : '') + '</small></span>' + (x.n > 1 ? '<em>⭐ บ่อย</em>' : '') + '</button>'; }).join('') + (wait ? '<p>กำลังค้นหาเพิ่ม…</p>' : L.length ? '' : '<p>ไม่พบชื่อนี้</p>');
    var C = window.YukoCloud; clearTimeout(list.t); if (q.length >= 2 && L.length < 3 && !asked[low(q)] && C && C.searchPeople && !(window.rwQuota && window.rwQuota.full())) list.t = setTimeout(function () { asked[low(q)] = 1; list(); C.searchPeople(q, true).catch(function () {}).then(function () { asked[low(q)] = 2; list(); }); }, 450);
  }
  function closePop() { if (pop) { pop.remove(); pop = null; spot = null; } }
  function openPop(cx, cy) {
    var r = img.getBoundingClientRect(); spot = { x: num((cx - r.left) / r.width), y: num((cy - r.top) / r.height) }; if (spot.x == null || spot.y == null) return; if (pop) pop.remove();
    pop = document.createElement('div'); pop.id = 'rwTgP'; pop.innerHTML = '<div class="h"><b>👤 ใครอยู่ตรงนี้</b><button type="button" data-tx aria-label="ปิด">✕</button></div><input type="text" maxlength="40" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="พิมพ์ชื่อหรือ @ชื่อผู้ใช้"><div class="ls"></div>'; document.body.appendChild(pop); list(); place(cx, cy); show = true; draw(); if (window.rwPolish) window.rwPolish.snd('open');
    pop.querySelector('input').addEventListener('input', list); pop.addEventListener('click', function (e) { if (e.target.closest('[data-tx]')) { closePop(); return draw(); } var b = e.target.closest('[data-tu]'); if (b) add(b.dataset.tu); });
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) pop.querySelector('input').focus();
  }
  function place(cx, cy) { if (!pop) return; if (cx != null) { pop.__x = cx; pop.__y = cy; } var v = window.visualViewport, H = v ? v.height : innerHeight, ot = v ? v.offsetTop : 0, w = pop.offsetWidth, room = H - 20; pop.style.maxHeight = Math.min(400, room) + 'px'; var h = pop.offsetHeight, y = pop.__y + 22; if (y + h > ot + H - 10) y = pop.__y - h - 22; pop.style.left = Math.max(10, Math.min(innerWidth - w - 10, pop.__x - w / 2)) + 'px'; pop.style.top = Math.max(ot + 10, Math.min(ot + H - h - 10, y)) + 'px'; }
  if (window.visualViewport) ['resize', 'scroll'].forEach(function (k) { visualViewport.addEventListener(k, function () { place(); }); });
  function commit(o) { o.forEach(function (x) { x.owner.ptAt = Date.now(); }); saveState(); lbRenderInfo(); draw(); try { var C = window.YukoCloud; clearTimeout(commit.t); commit.t = setTimeout(function () { if (C && C.mirrorPosts) C.mirrorPosts(); }, 1200); } catch (e) {} }
  function add(id) {
    var u = (state.users || []).find(function (x) { return x.id === id; }), o = mine(), c = me(); if (!u || !o.length || !spot) return; var had = tags().some(function (t) { return t.id === id; });
    if (!had && tags().length >= 20) return showToast('แท็กได้สูงสุด 20 คนต่อรูปค่ะ', 'info'); var s = spot; o.forEach(function (x) { x.h.tags = (x.h.tags || []).filter(function (t) { return t.id !== id; }); x.h.tags.push({ id: u.id, uid: u.cloudUid || '', username: u.username, displayName: u.displayName || u.username, x: s.x, y: s.y }); });
    if (had || id === c.id) rwTagBump([id]); closePop(); commit(o); if (window.rwPolish) window.rwPolish.snd('win'); var e = lay.querySelector('[data-tid="' + CSS.escape(id) + '"]'); if (e && e.animate) e.animate([{ scale: .3, opacity: 0 }, { scale: 1.15, opacity: 1, offset: .7 }, { scale: 1 }], { duration: 320, easing: 'ease-out' });
    if (!had && id !== c.id) { var w = o.find(function (x) { return x.owner.text !== undefined || x.owner.privacy !== undefined; }) || o[0]; try { notifyMentions(w.owner.text || '', w.owner.id || '', [id], 'photo', [id]); } catch (er) {} }
  }
  lay.addEventListener('click', function (e) {
    var s = e.target.closest('.tg'); if (!s) return; e.stopPropagation(); var id = s.dataset.tid;
    if (e.target.closest('[data-tdel]')) { var o = mine(); o.forEach(function (x) { x.h.tags = (x.h.tags || []).filter(function (t) { return t.id !== id; }); }); if (window.rwPolish) window.rwPolish.snd('close'); return commit(o); }
    var u = (state.users || []).find(function (x) { return x.id === id || (id.indexOf('u_c_') === 0 && x.cloudUid === id.slice(4)); }), go = function (v) { if (!v) return showToast('เปิดโปรไฟล์นี้ไม่ได้ตอนนี้ค่ะ', 'info'); lbClose(); openMemberProfile(v.id); }; if (u) return go(u); var C = window.YukoCloud; if (C && C.userForUid && id.indexOf('u_c_') === 0) C.userForUid(id.slice(4)).then(go, function () { go(null); });
  });
  ['pointerdown', 'pointerup', 'pointermove'].forEach(function (k) { lay.addEventListener(k, function (e) { if (e.target !== lay) e.stopPropagation(); }); });
  /* จิ้มรูป: ของตัวเอง = เลือกคน • ของคนอื่น = แสดง/ซ่อนชื่อ • แตะสองครั้ง = ซูม */
  img.addEventListener('pointerdown', function (e) { down = lb.pts.size ? null : { x: e.clientX, y: e.clientY, t: Date.now() }; });
  img.addEventListener('pointerup', function (e) {
    var d = down; down = null; if (!d || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8 || Date.now() - d.t > 600) return; var x = e.clientX, y = e.clientY; if (pop) { closePop(); return draw(); }
    if (pend) { clearTimeout(pend); pend = 0; return; } pend = setTimeout(function () { pend = 0; if (modal.classList.contains('hidden')) return; if (mine().length) return openPop(x, y); if (tags().length) { show = !show; draw(); } }, 300);
  });
  document.addEventListener('pointerdown', function (e) { if (pop && !pop.contains(e.target) && e.target !== img) { closePop(); draw(); } }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && pop) { e.stopPropagation(); e.preventDefault(); closePop(); draw(); } }, true);
  var raf = 0; function later() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; draw(); }); } new MutationObserver(function (L) { if (L.some(function (m) { return m.attributeName === 'src'; })) { show = true; closePop(); } later(); }).observe(img, { attributes: true, attributeFilter: ['src', 'style'] }); new MutationObserver(later).observe(modal, { attributes: true, attributeFilter: ['class'] }); img.addEventListener('load', later); window.addEventListener('resize', later);
  setInterval(function () { if (!modal.classList.contains('hidden') && tags().length) draw(); }, 700); /* หลังแอนิเมชันเปิดรูปจบ ตำแหน่งต้องตรง */
  var c = document.createElement('style'); c.id = 'rwTgCss';
  c.textContent = '#rwTgL{position:absolute;inset:0;z-index:5;pointer-events:none}#rwTgL .tg{position:absolute;display:flex;align-items:center;translate:-50% 9px;pointer-events:auto;border-radius:16px;background:rgba(10,10,20,.82);color:#fff;white-space:nowrap}#rwTgL .tg::before{content:"";position:absolute;left:calc(50% + var(--ax,0px));top:-8px;margin-left:-8px;border:8px solid transparent;border-top:0;border-bottom-color:rgba(10,10,20,.82)}#rwTgL .tg.up{translate:-50% calc(-100% - 9px)}#rwTgL .tg.up::before{top:auto;bottom:-8px;border-top:8px solid rgba(10,10,20,.82);border-bottom:0}#rwTgL .tg button{position:relative;min-height:36px;max-width:190px;padding:0 13px;overflow:hidden;text-overflow:ellipsis;font-size:13.5px;font-weight:800}#rwTgL .tg [data-tdel]{width:36px;padding:0;font-size:12px;opacity:.8;border-left:1px solid rgba(255,255,255,.18)}#rwTgL .sp{position:absolute;width:64px;height:64px;margin:-32px;border-radius:22px;border:2.5px solid #fff;box-shadow:0 0 0 2px rgba(236,72,153,.8),0 4px 18px rgba(0,0,0,.5);animation:rwTgI .25s ease-out}@keyframes rwTgI{from{transform:scale(1.7);opacity:0}}'
    + '#rwTgP{position:fixed;z-index:9860;display:flex;flex-direction:column;width:min(310px,calc(100vw - 20px));overflow:hidden;border-radius:26px;color:#fff;background:#1b1732;border:1px solid rgba(167,139,250,.45);box-shadow:0 20px 50px rgba(0,0,0,.6);animation:rwTgP .22s cubic-bezier(.2,1.2,.4,1)}@keyframes rwTgP{from{opacity:0;transform:scale(.88)}}#rwTgP .h{flex:none;display:flex;align-items:center;justify-content:space-between;padding:8px 8px 4px 16px}#rwTgP .h b{font-size:15px}#rwTgP .h button{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.1)}#rwTgP input{flex:none;margin:2px 10px 6px;height:42px;padding:0 15px;border-radius:99px;font-size:16px;color:#fff;background:#0e0b1c;border:1px solid rgba(255,255,255,.16);outline:0}#rwTgP input:focus{border-color:#a78bfa}#rwTgP .ls{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:0 6px 8px}#rwTgP .ls button{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:5px 8px;border-radius:16px;text-align:left}#rwTgP .ls button:active{background:rgba(139,92,246,.4)}@media(hover:hover){#rwTgP .ls button:hover{background:rgba(139,92,246,.22)}}#rwTgP .av{flex:none;display:flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;overflow:hidden;font-weight:900;background:linear-gradient(135deg,#7c3aed,#db2777)}#rwTgP .av img{width:100%;height:100%;object-fit:cover}#rwTgP .tx{flex:1;min-width:0}#rwTgP .tx b,#rwTgP .tx small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rwTgP .tx b{font-size:14.5px}#rwTgP .tx small{font-size:12px;color:#a5b4fc}#rwTgP em{flex:none;font-style:normal;font-size:11.5px;font-weight:800;padding:3px 9px;border-radius:99px;color:#fde68a;background:rgba(251,191,36,.18)}#rwTgP p{padding:10px;font-size:13px;color:#b8b3d6}';
  document.head.appendChild(c);
  window.rwPhotoTag = { out: out, into: into, draw: draw };
})();
