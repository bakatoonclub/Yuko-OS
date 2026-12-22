/* v2.567 หน้าต่างรูปโปรไฟล์และรูปปก: ดูรูปใหญ่ + คุยกันใต้รูป (ถูกใจ คอมเมนต์ ตอบกลับ รีแอค สติกเกอร์ แนบรูป แท็ก) ใช้ระบบคอมเมนต์ชุดเดียวกับโพสต์ (yukoEngage ชนิด 'a')
   ข้อมูล: photoTalk/ph_<uid>_<av|cv>_<รุ่นของรูป>/{likes,comments,creacts} • เปลี่ยนรูปใหม่ = บทสนทนาใหม่ ของเดิมไม่หาย เปิดได้จากแจ้งเตือน • ตรวจ: tools/phototalk_check.js */
(function () {
  if (window.rwPhotoTalk) return;
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var me = function () { return (state.users || []).find(function (x) { return x.id === state.currentUserId; }) || {}; };
  var safe = function (u) { return /^(https:\/\/|data:image\/)/.test(String(u || '')) ? String(u) : ''; };
  var KN = { av: 'รูปโปรไฟล์', cv: 'รูปปก' }, box = null, S = null, seq = 0, cache = {};
  var calm = function () { return matchMedia('(prefers-reduced-motion:reduce)').matches || /\brw-(lite|p-low)\b/.test(document.documentElement.className); };
  var snd = function (k) { try { if (window.rwPolish) window.rwPolish.snd(k); } catch (e) {} };
  var uidOf = function (u) { var C = CU(); return u.id === state.currentUserId ? (C ? C.user.uid : u.cloudUid || '') : u.cloudUid || ''; };
  window.rwPhotoName = function (id) { var m = /^ph_[A-Za-z0-9]+_(av|cv)_/.exec(String(id || '')); return m ? KN[m[1]] : ''; };
  /* รุ่นของรูปอ่านจากเอกสารผู้ใช้บนเซิร์ฟเวอร์ ทุกเครื่องจึงเปิดบทสนทนาเดียวกัน (อ่าน 1 ครั้ง จำ 2 นาที) */
  async function info(u) {
    var uid = uidOf(u), own = u.id === state.currentUserId, st = state.settings || {}, L = { uid: uid, av: safe(u.avatar || (own && st.userAvatar)), cv: safe(u.coverPhoto || (own && st.userCover)), a: Number(u.avatarUpdatedAt || 0), c: Number(u.coverUpdatedAt || 0) };
    if (!uid || !CU()) return L; var h = cache[uid]; if (h && Date.now() - h.at < 120000 && !own) return h.v;
    try { var d = await CU().db.collection('users').doc(uid).get(); if (d.exists) { var x = d.data(); L = { uid: uid, av: safe(x.avatar) || L.av, cv: safe(x.cover) || L.cv, a: Number(x.avatarUpdatedAt || 0), c: Number(x.coverUpdatedAt || 0) }; cache[uid] = { at: Date.now(), v: L }; } } catch (e) {}
    return L;
  }
  var idOf = function (v, k) { return 'ph_' + v.uid + '_' + k + '_' + Math.max(0, Math.floor(k === 'av' ? v.a : v.c)).toString(36); };
  function stopTalk() { if (!box) return; var c = box.querySelector('[data-eng="cmt"]'), eb = box.querySelector('[data-ebox]'); if (c && eb && !eb.classList.contains('hidden')) c.click(); }
  function close(fast) {
    if (!box) return; var b = box; stopTalk(); box = null; S = null; seq++; b.id = 'rwPhTx'; b.style.pointerEvents = 'none'; document.removeEventListener('keydown', esc, true);
    if (fast || calm()) return b.remove(); snd('close'); b.classList.add('out'); setTimeout(function () { b.remove(); }, 230);
  }
  function esc(e) { if (e.key === 'Escape' && box && !document.querySelector('#rwStk,#repDlg,#photoLightboxModal:not(.hidden)')) { e.stopPropagation(); close(); } }
  function acts(u) {
    if (u.id === state.currentUserId) return '<button type="button" data-ph-a="edit">📷 เปลี่ยน' + KN[S.k] + '</button>';
    var f = getFriendStatus(me(), u.id);
    return (f === 'friends' ? '<button type="button" class="pri" data-ph-a="chat">💬 แชต</button>' : f === 'sent' ? '<button type="button" data-ph-a="cancel">⏳ รอตอบรับ</button>' : f === 'received' ? '<button type="button" class="pri" data-ph-a="accept">✅ ยอมรับเพื่อน</button>' : '<button type="button" class="pri" data-ph-a="add">➕ เพิ่มเพื่อน</button>');
  }
  async function open(uid, kind, opt) {
    opt = opt || {}; var u = (state.users || []).find(function (x) { return x.id === uid; }); if (!u) return showToast('ไม่พบเจ้าของรูปนี้ค่ะ', 'info');
    var fresh = !box; if (!fresh) stopTalk(); S = { u: u, k: kind === 'cv' ? 'cv' : 'av', old: '' }; var n = ++seq;
    if (fresh) {
      box = document.createElement('div'); box.id = 'rwPhT'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'รูปของ ' + (u.displayName || u.username));
      box.innerHTML = '<div class="px"><div class="im"><i class="bg"></i><img alt="" draggable="false"><p class="no" hidden></p><button type="button" class="x" data-ph-a="x" aria-label="ปิด">✕</button><button type="button" class="z" data-ph-a="full" aria-label="ดูรูปเต็มจอ">⤢</button><div class="tb" role="tablist"><button type="button" role="tab" data-ph-k="av">👤 รูปโปรไฟล์</button><button type="button" role="tab" data-ph-k="cv">🏞️ รูปปก</button></div></div><div class="tk"><div class="ow"></div><div class="en"></div><div class="qk"></div></div></div>';
      document.body.appendChild(box); box.addEventListener('click', onClick); drag(box.querySelector('.im')); document.addEventListener('keydown', esc, true); snd('open');
      if (window.visualViewport) { var vv = visualViewport, b0 = box, fit = function () { if (!b0.isConnected) { vv.removeEventListener('resize', fit); vv.removeEventListener('scroll', fit); return; } var kb = innerHeight - vv.height > 120 && vv.scale < 1.05; b0.classList.toggle('kb', kb); b0.style.top = kb ? vv.offsetTop + 'px' : ''; b0.style.height = kb ? vv.height + 'px' : ''; b0.style.bottom = kb ? 'auto' : ''; }; vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
    }
    box.querySelectorAll('[data-ph-k]').forEach(function (b) { var on = b.dataset.phK === S.k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    var own = u.id === state.currentUserId, st = state.settings || {}; pic(S.k === 'av' ? u.avatar || (own && st.userAvatar) : u.coverPhoto || (own && st.userCover));
    box.querySelector('.ow').innerHTML = '<span class="av">' + (safe(u.avatar) ? '<img src="' + E(u.avatar) + '" alt="">' : E(String(u.displayName || u.username || '?').slice(0, 1))) + '</span><div class="nm"><b>' + E(u.displayName || u.username) + '</b><small>' + KN[S.k] + '</small></div>' + acts(u);
    var en = box.querySelector('.en'), qk = box.querySelector('.qk'); en.innerHTML = '<p class="ld">กำลังเปิดบทสนทนา…</p>'; qk.innerHTML = '';
    var v = await info(u); if (n !== seq || !box) return;
    var id = idOf(v, S.k); if (opt.id && opt.id !== id) { S.old = opt.id; id = opt.id; } S.id = id; S.v = v; box.dataset.rwResume = 'rwPhotoTalk.open'; box.dataset.rwArgs = JSON.stringify([u.id, S.k]);
    if (S.old) { box.querySelector('.ow small').textContent = KN[S.k] + 'ก่อนหน้านี้ • เจ้าของเปลี่ยนรูปแล้ว'; pic(''); }
    else pic(S.k === 'av' ? v.av : v.cv);
    if (!v.uid || !CU()) { en.innerHTML = '<p class="ld">เข้าสู่ระบบก่อน แล้วคุยใต้รูปนี้ได้เลย</p>'; return; }
    if (!S.old && !(S.k === 'av' ? v.av : v.cv)) { en.innerHTML = '<p class="ld">' + (own ? 'ใส่' + KN[S.k] + 'แล้วเพื่อนจะมาคุยใต้รูปได้' : 'ยังไม่มี' + KN[S.k] + 'ให้คุยกัน') + '</p>'; return; }
    en.innerHTML = window.yukoEngage.bar('a', '', { id: id, authorUid: v.uid }); window.yukoEngage.hydrate(en); en.querySelector('[data-eng="cmt"]').click();
    qk.innerHTML = ['❤️', '😍', '🔥', '👏', '😂', '😮', '🥰'].map(function (e) { return '<button type="button" data-ph-e="' + e + '" aria-label="ส่ง ' + e + '">' + e + '</button>'; }).join('');
  }
  function pic(src) {
    src = safe(src); var im = box.querySelector('.im>img'), bg = box.querySelector('.bg'), no = box.querySelector('.no'); box.classList.toggle('cv', S.k === 'cv');
    no.hidden = !!src; no.textContent = S.old ? '🕰️ รูปนี้ถูกเปลี่ยนแล้ว แต่บทสนทนายังอยู่' : S.k === 'cv' ? '🏞️ ยังไม่มีรูปปก' : '👤 ยังไม่มีรูปโปรไฟล์'; im.hidden = !src; box.querySelector('.z').hidden = !src;
    if (!src) { im.removeAttribute('src'); bg.style.backgroundImage = ''; return; } if (im.getAttribute('src') === src) return;
    im.src = src; bg.style.backgroundImage = 'url("' + src.replace(/[\x22\x5c\s]/g, '') + '")'; if (!calm() && im.animate) im.animate([{ opacity: 0, transform: 'scale(.86)' }, { opacity: 1, transform: 'none' }], { duration: 340, easing: 'cubic-bezier(.2,1.3,.4,1)' });
  }
  function onClick(e) {
    if (e.target === box) return close(); if (e.target.closest('[data-view-member]')) return close(true);
    var k = e.target.closest('[data-ph-k]'); if (k) { if (k.dataset.phK === S.k && !S.old) return; snd('tab'); return void open(S.u.id, k.dataset.phK); }
    var q = e.target.closest('[data-ph-e]'); if (q) { var i = box.querySelector('[data-ein]'), s = box.querySelector('[data-eng="csend"]'); if (!i || !s || q.disabled) return; var keep = i.value; i.value = q.dataset.phE; s.click(); if (keep) i.value = keep; q.disabled = true; setTimeout(function () { q.disabled = false; }, 1500); if (window.rwPolish) window.rwPolish.sparkle(q, q.dataset.phE); snd('win'); return; }
    var b = e.target.closest('[data-ph-a]'), a = b ? b.dataset.phA : e.target.closest('.im>img') ? 'full' : ''; if (!a) return; if (a === 'full' && Date.now() < noTap) return; var u = S.u;
    if (a === 'x') return close();
    if (a === 'full') { var src = box.querySelector('.im>img').getAttribute('src'); if (src) openPhotoLightbox(src); return; }
    if (a === 'edit') { var f = document.getElementById(S.k === 'av' ? 'pfAvatarInput' : 'pfCoverInput'); close(true); if (f) f.click(); return; }
    if (a === 'chat') { close(true); var mp = document.getElementById('memberProfileModal'); if (mp) mp.classList.add('hidden'); openPrivateChat(u.id); return; }
    try { performFriendAction(a, u.id); } catch (er) {} snd('tap'); setTimeout(function () { if (!box || S.u !== u) return; var o = box.querySelector('.ow [data-ph-a]'); if (o) o.outerHTML = acts(u); }, 120);
  }
  /* ปัดรูปลงเพื่อปิด */
  var noTap = 0;
  function drag(im) {
    var y0 = 0, x0 = 0, d = 0, on = 0; im.addEventListener('pointerdown', function (e) { if (e.target.closest('button') || e.button) return; y0 = e.clientY; x0 = e.clientX; d = 0; on = 1; });
    im.addEventListener('pointermove', function (e) { if (!on || !box) return; var dy = e.clientY - y0; if (on === 1) { if (Math.hypot(dy, e.clientX - x0) < 9) return; if (dy <= 0 || Math.abs(e.clientX - x0) > dy) { on = 0; return; } on = 2; try { im.setPointerCapture(e.pointerId); } catch (er) {} } d = Math.max(0, dy); noTap = Date.now() + 400; var p = box.querySelector('.px'); p.style.transition = 'none'; p.style.transform = 'translateY(' + d + 'px) scale(' + (1 - Math.min(.1, d / 3000)) + ')'; });
    var up = function () { if (on !== 2 || !box) { on = 0; return; } on = 0; var p = box.querySelector('.px'); p.style.transition = 'transform .22s ease-out'; if (d > 110) { p.style.transform = 'translateY(105%)'; close(); } else p.style.transform = ''; }; im.addEventListener('pointerup', up); im.addEventListener('pointercancel', up);
  }
  /* แจ้งเตือน "ph_<uid>_av_x" → เปิดบทสนทนานั้น */
  async function byId(id) {
    var m = /^ph[_]([A-Za-z0-9]+)_(av|cv)_[a-z0-9]+$/.exec(String(id || '')); if (!m) return; var C = CU(), u = C && C.user.uid === m[1] ? me() : (state.users || []).find(function (x) { return x.cloudUid === m[1]; });
    if (!u && C && C.userForUid) try { u = await C.userForUid(m[1]); } catch (e) {} if (!u) return showToast('เปิดรูปนี้ไม่ได้ตอนนี้ ลองใหม่อีกครั้งค่ะ', 'info'); open(u.id, m[2], { id: id });
  }
  /* แตะรูปในไทม์ไลน์: คนที่มี Story ให้เลือกก่อนว่าจะดู Story หรือดูรูป */
  function pickStory(u, st) {
    var o = document.createElement('div'); o.id = 'rwPhPk'; o.innerHTML = '<div><button type="button" data-p="s">⭕ ดู Story</button><button type="button" data-p="p">👤 ดูรูปโปรไฟล์และคอมเมนต์</button><button type="button" data-p="x">ยกเลิก</button></div>'; document.body.appendChild(o); snd('open');
    o.addEventListener('click', function (e) { var b = e.target.closest('[data-p]'); if (!b && e.target !== o) return; o.remove(); var a = b && b.dataset.p; if (a === 'p') open(u, 'av'); else if (a === 's') { var m = document.getElementById('memberProfileModal'); if (m) m.classList.add('hidden'); openStoryViewer(st.id); } else snd('close'); });
  }
  window.addEventListener('click', function (e) {
    var t = e.target, h = t && t.closest && t.closest('#mpAvatarImg,#mpCoverImg,#pfTimelineCoverImg,#pamViewAvatar'); if (!h) return; var mem = /^mp/.test(h.id), u = mem ? activeMemberProfileId : state.currentUserId; if (!u) return;
    e.preventDefault(); e.stopImmediatePropagation(); if (h.id === 'pamViewAvatar') { var s0 = document.getElementById('profileAvatarMenuSheet'); if (s0) s0.classList.add('hidden'); }
    if (h.id === 'mpAvatarImg') { var st = null; try { st = getActiveStoriesList().find(function (x) { return x.authorId === u; }); } catch (er) {} if (st) return pickStory(u, st); }
    open(u, /Cover/.test(h.id) ? 'cv' : 'av');
  }, true);
  var c = document.createElement('style'); c.id = 'rwPhTCss';
  c.textContent = '#mpAvatarImg,#mpCoverImg,#pfTimelineCoverImg{cursor:zoom-in}#rwPhT,#rwPhTx{position:fixed;inset:0;z-index:9380;display:flex;align-items:center;justify-content:center;color:#fff;background:rgba(4,5,14,.86);animation:rwPhF .2s}@keyframes rwPhF{from{opacity:0}}#rwPhTx.out{opacity:0;transition:opacity .22s}#rwPhTx.out .px{transform:translateY(60px) scale(.94);transition:transform .22s ease-in}'
    + '#rwPhT .px,#rwPhTx .px{display:flex;flex-direction:column;width:100%;height:100%;overflow:hidden;background:#12101f;animation:rwPhI .42s cubic-bezier(.2,1.15,.35,1)}@keyframes rwPhI{from{opacity:.3;transform:translateY(90px) scale(.94)}}'
    + ':is(#rwPhT,#rwPhTx) .im{position:relative;flex:none;height:min(42dvh,430px);display:flex;align-items:center;justify-content:center;overflow:hidden;padding:calc(env(safe-area-inset-top,0px) + 14px) 14px 62px;touch-action:pan-x;border-radius:0 0 34px 34px;background:#0a0915;transition:height .22s}:is(#rwPhT,#rwPhTx) .bg{position:absolute;inset:-40px;background:center/cover;filter:blur(38px) saturate(1.5);opacity:.6}:is(#rwPhT,#rwPhTx) .im>img{position:relative;max-width:100%;max-height:100%;min-height:0;object-fit:contain;border-radius:26px;box-shadow:0 0 0 3px rgba(244,114,182,.55),0 18px 50px rgba(0,0,0,.55);cursor:zoom-in;-webkit-user-drag:none;user-select:none}#rwPhT .im>img[hidden],#rwPhT .no[hidden],#rwPhT .z[hidden]{display:none}#rwPhT .no{position:relative;font-size:15px;font-weight:700;color:#cbd5e1;text-align:center}'
    + '#rwPhT .x,#rwPhT .z{position:absolute;z-index:2;top:calc(env(safe-area-inset-top,0px) + 12px);width:44px;height:44px;border-radius:50%;font-size:17px;background:rgba(8,7,20,.62)}#rwPhT .x{right:12px}#rwPhT .z{left:12px}#rwPhT .tb{position:absolute;z-index:2;left:50%;bottom:12px;translate:-50% 0;display:flex;gap:4px;padding:4px;border-radius:99px;background:rgba(8,7,20,.66)}#rwPhT .tb button{min-height:38px;padding:0 15px;border-radius:99px;font-size:13px;font-weight:800;white-space:nowrap;color:#d6d3f0}#rwPhT .tb .on{color:#fff;background:linear-gradient(135deg,#8b5cf6,#ec4899);box-shadow:0 4px 16px rgba(217,70,239,.45)}'
    + '#rwPhT .tk{flex:1;min-height:0;display:flex;flex-direction:column;padding:12px 14px calc(env(safe-area-inset-bottom,0px) + 12px)}#rwPhT .ow{flex:none;display:flex;align-items:center;gap:11px}#rwPhT .ow .av{flex:none;display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;overflow:hidden;font-weight:900;background:linear-gradient(135deg,#7c3aed,#db2777)}#rwPhT .ow .av img{width:100%;height:100%;object-fit:cover}#rwPhT .nm{flex:1;min-width:0}#rwPhT .nm b{display:block;font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rwPhT .nm small{display:block;font-size:12.5px;color:#a5b4fc}#rwPhT .ow [data-ph-a]{flex:none;min-height:42px;padding:0 16px;border-radius:99px;font-size:13.5px;font-weight:800;background:rgba(255,255,255,.12)}#rwPhT .ow .pri{background:linear-gradient(135deg,#0ea5e9,#6366f1)}'
    + '#rwPhT .en{flex:1;min-height:0;display:flex;flex-direction:column}#rwPhT .ld{margin:auto;padding:20px;font-size:14px;color:#a8a4c8;text-align:center}#rwPhT [data-ebar]{flex:none;margin-top:10px}#rwPhT [data-ebar] button{min-height:40px;padding:0 15px;border-radius:99px;font-size:13.5px;font-weight:700;color:#e2e8f0;background:rgba(255,255,255,.08);border:0}#rwPhT [data-ebox]:not(.hidden){flex:1;min-height:0;display:flex;flex-direction:column;margin-top:10px}#rwPhT [data-elist]{flex:1;min-height:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:2px 2px 10px}#rwPhT .yc-row{animation:rwPhF .25s}#rwPhT .yc-row>div{font-size:14px!important}#rwPhT .yc-row :is(img,video):not(.rounded-full){max-width:100%;border-radius:16px}#rwPhT [data-ebox]>.flex{flex:none;align-items:center;gap:7px}#rwPhT [data-ebox]>.flex>button{min-width:42px;height:42px;border-radius:99px}#rwPhT [data-ein]{min-width:0;height:42px;border-radius:99px}'
    + '#rwPhT .qk{flex:none;order:0;display:flex;justify-content:space-between;gap:4px;margin-top:9px}#rwPhT .qk:empty{display:none}#rwPhT .qk button{flex:1;min-width:0;height:42px;border-radius:99px;font-size:21px;background:rgba(255,255,255,.06);transition:scale .15s}#rwPhT .qk button:active{scale:1.25}#rwPhT .qk button:disabled{opacity:.45}#rwPhT.kb .im{height:92px;padding:10px 14px 10px}#rwPhT.kb :is(.tb,.qk){display:none}#rwPhT.kb .tk{padding-bottom:8px}'
    + '@media(min-width:768px){#rwPhT{padding:26px}#rwPhT .px,#rwPhTx .px{flex-direction:row;max-width:1080px;height:min(780px,100%);border-radius:32px;box-shadow:0 30px 90px rgba(0,0,0,.6)}:is(#rwPhT,#rwPhTx) .im{flex:1.25;height:auto;min-width:0;border-radius:32px 0 0 32px;padding:22px 22px 72px}#rwPhT .tk{flex:1;min-width:0;padding:20px}#rwPhT.kb .im{height:auto}#rwPhT .z{left:14px;top:14px}#rwPhT .x{right:14px;top:14px}}'
    + '#rwPhPk{position:fixed;inset:0;z-index:9390;display:flex;align-items:flex-end;justify-content:center;background:rgba(4,5,14,.62);animation:rwPhF .18s}#rwPhPk>div{display:flex;flex-direction:column;gap:8px;width:min(440px,calc(100% - 20px));margin-bottom:calc(env(safe-area-inset-bottom,0px) + 12px);padding:12px;border-radius:30px;background:#1a1730;animation:rwPhI .3s cubic-bezier(.2,1.2,.4,1)}#rwPhPk button{min-height:52px;border-radius:22px;font-size:15.5px;font-weight:800;color:#fff;background:rgba(255,255,255,.09)}@media(min-width:768px){#rwPhPk{align-items:center}}'
    + 'body:has(>#rwPhT) :is(#rwPlDuel,#rwPlPk,#rwPlRel,#rwPlStop,#rwPl,#rwPl2,#rwEvBub,#rwQOrb,#rwWcOrb,#rwFcBtn,#rwPet,#rwPetBub,#rwPsDisc){visibility:hidden!important}@media(prefers-reduced-motion:reduce){#rwPhT,#rwPhT .px,#rwPhPk>div{animation:none}}';
  document.head.appendChild(c);
  window.rwPhotoTalk = { open: open, byId: byId, close: close, now: function () { return box && S ? { user: S.u.id, kind: S.k, id: S.id || '' } : null; } };
})();
