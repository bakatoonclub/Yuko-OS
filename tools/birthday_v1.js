/* v2.465 วันเกิด: เค้ก+เทียนบน Story/โปรไฟล์ • เจ้าของวันเกิดอัปเพลงหน้าโปรไฟล์ได้ • หมดวันกลับเป็นปกติ (เวลาไทย) */
(function () {
  var cache = {}; /* uid → { at, bd } */
  function CU() { var C = window.YukoCloud; return C && C.ready && C.user ? C : null; }
  function today() { return new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10); }
  function isDay(birthday) {
    if (!/^\d{4}-\d\d-\d\d$/.test(birthday || '')) return false;
    var t = today(), y = +t.slice(0, 4), md = t.slice(5), b = birthday.slice(5);
    if (b === '02-29' && !(y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0))) b = '02-28';
    return b === md;
  }
  function me() { return (state.users || []).find(function (u) { return u.id === state.currentUserId; }) || null; }
  function privacy(u) { return (u.aboutPrivacy && u.aboutPrivacy.birthday) || 'friends'; }
  /* วันเกิดของคนอื่น: เห็นเฉพาะวันนั้น และเคารพการตั้งความเป็นส่วนตัว */
  function info(u) {
    if (!u || state.loggedOut) return null;
    var self = u.id === state.currentUserId, c = cache[u.cloudUid], bd = c && c.bd;
    var live = bd && bd.day === today();
    if (self) return (live || isDay(u.about && u.about.birthday)) ? (live ? bd : { day: today() }) : null;
    if (!live) return null;
    var cu = me(); if (bd.v !== 'p' && !(cu && (cu.friends || []).indexOf(u.id) >= 0)) return null;
    return bd;
  }
  function fetchBd(u) {
    var C = CU(); if (!C || !u || !u.cloudUid) return;
    var c = cache[u.cloudUid]; if (c && Date.now() - c.at < 900000) return;
    cache[u.cloudUid] = { at: Date.now(), bd: c && c.bd };
    C.db.collection('users').doc(u.cloudUid).get().then(function (s) {
      cache[u.cloudUid].bd = (s.exists && s.data().bd) || null;
      if (u.id === state.currentUserId) mine();
      paint();
    }).catch(function () {});
  }
  var writing = false;
  function mine() {
    var C = CU(), u = me(); if (!C || !u || u.cloudUid !== C.user.uid || writing) return;
    var c = cache[C.user.uid]; if (!c) return;
    var bd = c.bd, t = today(), FV = window.firebase && window.firebase.firestore && window.firebase.firestore.FieldValue;
    var ref = C.db.collection('users').doc(C.user.uid);
    if (bd && bd.day !== t && bd.url) { /* หมดวันเกิด: ลบเพลงออก */
      writing = true;
      var pid = window.cldPidOf && window.cldPidOf(bd.url);
      ref.update({ 'bd.url': '', 'bd.title': '' }).then(function () { bd.url = ''; bd.title = ''; if (pid && window.cldDeleteTargets) window.cldDeleteTargets([{ pid: pid, rt: 'video' }]); paint(); }).catch(function () {}).then(function () { writing = false; });
      return;
    }
    if (FV && isDay(u.about && u.about.birthday) && privacy(u) !== 'onlyme' && !(bd && bd.day === t) && !c.denied) {
      writing = true;
      var next = { y: +t.slice(0, 4), m: +t.slice(5, 7), d: +t.slice(8), day: t, v: privacy(u) === 'public' ? 'p' : 'f', url: '', title: '', at: FV.serverTimestamp() };
      ref.update({ bd: next }).then(function () { c.bd = next; paint(); }).catch(function () { c.denied = true; }).then(function () { writing = false; });
    }
  }
  function cake(size) {
    return '<span class="rwBdCake" style="font-size:' + size + 'px" aria-hidden="true"><i></i><i></i><i></i>🎂</span>';
  }
  function confetti() {
    var box = document.createElement('div'); box.className = 'rwBdRain';
    var icons = ['🎉', '🎈', '✨', '🎊', '🩷', '⭐'];
    for (var i = 0; i < 36; i++) { var s = document.createElement('span'); s.textContent = icons[i % 6]; s.style.cssText = 'left:' + Math.random() * 100 + '%;animation-delay:' + Math.random() * 1.6 + 's;animation-duration:' + (2.6 + Math.random() * 2) + 's;font-size:' + (13 + Math.random() * 14) + 'px'; box.appendChild(s); }
    document.body.appendChild(box); setTimeout(function () { box.remove(); }, 6500);
  }
  async function upload(file) {
    if (file && !(await yukoConfirm('ใช้เพลงที่เป็นของคุณเอง หรือมีสิทธิ์เผยแพร่เท่านั้นนะคะ ยืนยันว่าเพลงนี้ใช้ได้?', 'ยืนยันสิทธิ์'))) return;
    var C = CU(), c = C && cache[C.user.uid]; if (!C || !file) return;
    if (!c || !c.bd || c.bd.day !== today()) return showToast('อัปเพลงได้เฉพาะวันเกิด (ปีละครั้ง) และต้องเปิดให้เพื่อนเห็นวันเกิด', 'warn');
    if (!/^audio\//.test(file.type) && !/\.(mp3|m4a|wav|ogg|flac|aac)$/i.test(file.name)) return showToast('เลือกไฟล์เสียงเท่านั้น', 'warn');
    if (file.size > 15 * 1048576) return showToast('ไฟล์เกิน 15MB', 'warn');
    var old = c.bd.url;
    showToast('กำลังอัปโหลดเพลง…', 'info');
    cldUploadRaw(file, 'video', 'yuko/audio/' + C.user.uid, 'audio,bday,u_' + C.user.uid).then(function (pid) {
      var url = 'https://res.cloudinary.com/' + CLD_CLOUD + '/video/upload/f_mp3/' + pid + '.mp3', title = file.name.replace(/\.[^.]+$/, '').slice(0, 80);
      return C.db.collection('users').doc(C.user.uid).update({ 'bd.url': url, 'bd.title': title }).then(function () {
        c.bd.url = url; c.bd.title = title;
        var op = old && window.cldPidOf && window.cldPidOf(old); if (op && window.cldDeleteTargets) window.cldDeleteTargets([{ pid: op, rt: 'video' }]);
        showToast('🎵 ใส่เพลงวันเกิดแล้ว', 'success'); paint();
      });
    }).catch(function () { showToast('อัปโหลดไม่สำเร็จ ลองใหม่อีกครั้ง', 'error'); });
  }
  function banner(id, u, self) {
    var bd = info(u), old = document.getElementById(id);
    if (!bd) { if (old) old.remove(); return null; }
    var sig = u.id + '|' + (bd.url || '') + '|' + self + '|' + u.displayName;
    if (old && old.dataset.sig === sig) return null;
    if (old) old.remove();
    var el = document.createElement('div'); el.id = id; el.className = 'rwBdBan'; el.dataset.sig = sig;
    el.innerHTML = '<button type="button" class="rwBdBlow" aria-label="เป่าเทียน">' + cake(34) + '</button><div class="t"><b>' + (self ? 'สุขสันต์วันเกิด! 🎉' : 'วันนี้วันเกิด ' + escapeHtml(u.displayName || u.username || '') + ' 🎉') + '</b><small>' + (self ? 'ของขวัญวันนี้: ใส่เพลงบนโปรไฟล์ได้ (หายตอนเที่ยงคืน)' : 'แตะเค้กเพื่อส่งพลุอวยพร') + '</small>' +
      (bd.url ? '<div class="s">🎵 ' + escapeHtml(bd.title || 'เพลงวันเกิด') + '</div><audio controls preload="none" src="' + escapeHtml(bd.url) + '"></audio>' : '') +
      (self ? '<label class="up">' + (bd.url ? '🔁 เปลี่ยนเพลง' : '🎵 อัปโหลดเพลง') + '<input type="file" accept="audio/*" hidden></label>' : '') + '</div>';
    el.querySelector('.rwBdBlow').addEventListener('click', function () { this.classList.toggle('out'); confetti(); });
    var f = el.querySelector('input'); if (f) f.addEventListener('change', function () { upload(f.files && f.files[0]); f.value = ''; });
    return el;
  }
  function paintStories() {
    var box = document.getElementById('storiesNotesCarousel'); if (!box || !box.offsetParent) return;
    var users = state.users || [], cu = me(); if (!cu) return;
    var have = {};
    box.querySelectorAll('.rw-story-card').forEach(function (card) {
      var st = card.dataset.viewStory && (state.stories || []).find(function (s) { return s.id === card.dataset.viewStory; });
      var u = card.hasAttribute('data-story-create') ? cu : st && users.find(function (x) { return x.id === st.authorId; });
      var on = !!(u && info(u));
      if (on && !card.hasAttribute('data-story-create')) have[u.id] = 1;
      card.classList.toggle('rwBdCard', on);
      var tag = card.querySelector('.rwBdTag');
      if (on && !tag) card.insertAdjacentHTML('beforeend', '<span class="rwBdTag">' + cake(22) + '</span>'); else if (!on && tag) tag.remove();
    });
    var add = box.querySelector('[data-story-create]');
    [cu].concat(users.filter(function (u) { return (cu.friends || []).indexOf(u.id) >= 0; })).forEach(function (u) {
      var el = box.querySelector('[data-bd-user="' + CSS.escape(u.id) + '"]'), want = !have[u.id] && !!info(u);
      if (el && !want) el.remove();
      if (el || !want || !add) return;
      add.insertAdjacentHTML('afterend', '<button type="button" class="rw-story-card rwBdCard rwBdOnly" data-bd-user="' + escapeHtml(u.id) + '">' + cake(40) + '<img class="rw-story-avatar" src="' + escapeHtml(u.avatar || makeInitialsAvatar(u.displayName || u.username)) + '" alt=""><span class="rw-story-name">HBD ' + escapeHtml(u.id === cu.id ? 'ของฉัน' : u.displayName || u.username || '') + '</span></button>');
      add.nextElementSibling.addEventListener('click', function () { confetti(); openMemberProfile(u.id); });
    });
  }
  function paint() {
    var cu = me(); if (!cu) return;
    try { paintStories(); } catch (e) {}
    var h = document.getElementById('pfTimelineHandle'), av = document.getElementById('pfAvatarRingWrap'), on = !!info(cu);
    if (av) av.classList.toggle('rwBdRing', on);
    if (h) { var el = banner('rwBdMine', cu, true); if (el) h.insertAdjacentElement('afterend', el); }
    var m = document.getElementById('memberProfileModal'), stats = document.getElementById('mpStatsRow');
    if (m && stats && !m.classList.contains('hidden')) {
      var u = (state.users || []).find(function (x) { return x.id === activeMemberProfileId; });
      if (u) { fetchBd(u); var b = banner('rwBdTheirs', u, false); if (b) { b.classList.add('mx-5'); stats.insertAdjacentElement('beforebegin', b); } }
    }
    var tab = document.getElementById('tab-profile');
    if (on && tab && !tab.classList.contains('hidden') && window.rwSeen) window.rwSeen.once('bday:' + today(), confetti);
  }
  function tick() {
    if (document.visibilityState !== 'visible') return;
    var cu = me(); if (!cu) return;
    fetchBd(cu);
    (cu.friends || []).slice(0, 40).forEach(function (id) { fetchBd((state.users || []).find(function (u) { return u.id === id; })); });
    mine(); paint();
  }
  setInterval(tick, 2500); setTimeout(tick, 3000);
  window.rwBirthday = { tick: tick, info: info };
  var css = document.createElement('style'); css.id = 'rwBdCss';
  css.textContent = '.rwBdCake{position:relative;display:inline-block;line-height:1;padding-top:.3em}.rwBdCake i{position:absolute;top:0;width:.14em;height:.24em;border-radius:50% 50% 50% 50%/65% 65% 35% 35%;background:#fde047;box-shadow:0 0 8px 3px rgba(251,146,60,.85);animation:rwBdFlame .5s infinite alternate}.rwBdCake i:nth-child(1){left:28%}.rwBdCake i:nth-child(2){left:47%;animation-delay:.17s}.rwBdCake i:nth-child(3){left:66%;animation-delay:.31s}.out .rwBdCake i{display:none}' +
    '@keyframes rwBdFlame{to{transform:scale(.75,1.25) translateY(-1px);opacity:.8}}' +
    '.rwBdCard{box-shadow:0 0 0 2px #fbbf24,0 0 18px rgba(244,114,182,.75)!important;animation:rwBdGlow 1.8s ease-in-out infinite}@keyframes rwBdGlow{50%{box-shadow:0 0 0 2px #f472b6,0 0 24px rgba(251,191,36,.8)}}' +
    '.rwBdTag{position:absolute;top:6px;right:6px;z-index:3;pointer-events:none}.rwBdOnly{display:flex;align-items:center;justify-content:center;background:linear-gradient(160deg,#7c3aed,#db2777 60%,#f59e0b)}' +
    '.rwBdRing{background:conic-gradient(#fbbf24,#f472b6,#a78bfa,#38bdf8,#fbbf24)!important;box-shadow:0 0 28px rgba(244,114,182,.7)!important}' +
    '.rwBdBan{display:flex;gap:12px;align-items:center;text-align:left;margin-top:10px;margin-bottom:4px;padding:12px 14px;border-radius:18px;width:calc(100% - 4px);max-width:420px;background:linear-gradient(135deg,rgba(219,39,119,.28),rgba(124,58,237,.28),rgba(245,158,11,.24));border:1px solid rgba(251,191,36,.55)}.rwBdBan.mx-5{width:auto}.rwBdBan .t{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}.rwBdBan b{color:#fff;font-size:14px}.rwBdBan small{color:#fbcfe8;font-size:11px}.rwBdBan .s{font-size:12px;color:#fde68a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rwBdBan audio{width:100%;height:34px}.rwBdBan .up{align-self:flex-start;padding:6px 14px;border-radius:999px;background:#fbbf24;color:#1f1300;font-size:12px;font-weight:700;cursor:pointer}' +
    '.rwBdRain{position:fixed;inset:0;z-index:99999;pointer-events:none;overflow:hidden}.rwBdRain span{position:absolute;top:-30px;animation:rwBdFall linear forwards}@keyframes rwBdFall{to{transform:translateY(105vh) rotate(420deg)}}' +
    '@media (prefers-reduced-motion:reduce){.rwBdCard,.rwBdCake i{animation:none}.rwBdRain{display:none}}';
  document.head.appendChild(css);
})();
