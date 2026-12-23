/* v2.531 เจ้าของให้สิทธิ์เมื่อไร คนนั้นเห็นป๊อปอัปฉลองทันที (ฟังเอกสารของตัวเอง: ยศ/สิทธิ์ สิทธิ์ลงเพลง สิทธิ์พากย์ ผู้สนับสนุน)
   เพิ่มสิทธิ์ชนิดใหม่: เติม 1 บรรทัดใน SOURCES */
(function () {
  if (window.__rwGrant) return; window.__rwGrant = 1;
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var PN = { post: 'โพสต์ฟีด', comment: 'คอมเมนต์', chat: 'แชต', media: 'ส่งรูปและเสียง', call: 'โทร', createGroup: 'สร้างกลุ่ม', createPage: 'สร้างเพจ', live: 'ไลฟ์สด', ai: 'ใช้ยูโกะ AI', voiceStudio: 'ใช้สตูดิโอนักพากย์และ RealTake', submitMusic: 'ส่งเพลง OFFICIAL', submitArt: 'ส่งชุดและไอเท็มที่วาด', welcomeMembers: 'รับป๊อปอัปสมาชิกใหม่', editCatalog: 'จัดการไอเท็มและสัตว์', manageUsers: 'จัดการสมาชิก', deleteOthersPosts: 'ลบโพสต์คนอื่น', viewReports: 'ดูรายงาน', announce: 'โพสต์ประกาศทางการ', viewDonations: 'ดูรายการสนับสนุน' };
  var RANK = { welcomer: ['👋', 'ทีมต้อนรับสมาชิก', 'การ์ดจะเด้งขึ้นเมื่อมีสมาชิกสมัครสำเร็จ'], admin: ['🛡️', 'แอดมิน'], moderator: ['🧹', 'ผู้ดูแล'], manager: ['📋', 'ผู้จัดการ'], streamer: ['🎥', 'สตรีมเมอร์'], vtuber: ['🎭', 'วีทูปเบอร์'], creator: ['✨', 'Creator', 'พากย์เสียง ลงเพลง ออกแบบชุด และส่งมีมได้แล้ว เริ่มงานในสตูดิโอได้เลย', 'studio'], voice: ['🎙️', 'นักพากย์', 'อัดเสียงให้น้องได้แล้ว เริ่มงานในสตูดิโอได้เลย', 'studio'], helper: ['🐞', 'ผู้ช่วยแจ้งบั๊ก', 'เปิดโต๊ะแจ้งบั๊ก ช่วยลองและยืนยันบั๊กให้ทีมงานได้แล้ว', 'bugdesk'] };
  /* [คอลเลกชัน, แปลงเอกสารเป็นรายการสิทธิ์ {คีย์: [ไอคอน, ชื่อ, คำอธิบาย]}] */
  var SOURCES = [
    ['roles', function (d) {
      var o = {}; if (!d) return o; var r = RANK[d.role];
      if (r) o['role:' + d.role] = [r[0], 'ได้รับยศ ' + r[1], r[2] || 'เปิดเมนูดูสิทธิ์ใหม่ของคุณได้เลย', r[3]];
      var p = d.perms || {}; if (d.role === 'suspended' || d.role === 'banned') return {};
      Object.keys(p).forEach(function (k) { if (p[k] === true && PN[k] && ['post', 'comment', 'chat', 'media', 'call', 'createGroup', 'createPage', 'ai'].indexOf(k) < 0) o['perm:' + k] = ['🔓', PN[k], 'สิทธิ์ใหม่จากเจ้าของแพลตฟอร์ม', k === 'voiceStudio' ? 'studio' : '']; });
      return o;
    }],
    ['musicEditors', function (d) { return d ? { music: ['🎼', 'ลงเพลง OFFICIAL ได้แล้ว', 'เริ่มลงเพลงในสตูดิโอได้เลย', 'studio'] } : {}; }],
    ['drawers', function (d) { return d ? { art: ['🎨', 'คุณเป็นนักวาดของ RealWorld แล้ว', 'ส่งชุดและไอเท็มที่วาดเองได้เลยในสตูดิโอนักวาด', 'art'] } : {}; }],
    ['voiceActors', function (d) { return d ? { voice: ['🎙️', 'คุณเป็นนักพากย์น้องแล้ว', 'เริ่มอัดเสียงในสตูดิโอได้เลย', 'studio'] } : {}; }],
    ['verified', function (d) { return d ? { ver: ['✔️', 'บัญชีของคุณเป็นบัญชีทางการแล้ว', 'มีเครื่องหมายยืนยันข้างชื่อทั่วทั้งแอป'] } : {}; }],
    ['supporters', function (d) { return d ? { sup: ['💎', 'คุณได้รับสถานะผู้สนับสนุน', 'ขอบคุณที่สนับสนุนเรา 💖'] } : {}; }]
  ];
  var css = document.createElement('style'); css.id = 'rwGrantCss';
  css.textContent = '#rwGp{position:fixed;inset:0;z-index:2147482000;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(2,6,23,.72);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:#fff;animation:rwGpF .3s both}@keyframes rwGpF{from{opacity:0}}#rwGp .c{position:relative;width:100%;max-width:340px;padding:26px 20px 18px;border-radius:30px;text-align:center;background:linear-gradient(170deg,#2a1d5c,#120f26);border:1px solid rgba(253,230,138,.55);box-shadow:0 0 60px -8px rgba(251,191,36,.55);animation:rwGpIn .6s cubic-bezier(.2,1.6,.35,1) both}@keyframes rwGpIn{from{transform:scale(.4) rotate(-8deg);opacity:0}}'
    + '#rwGp .ry{position:absolute;left:50%;top:62px;width:240px;height:240px;margin:-120px 0 0 -120px;border-radius:50%;background:repeating-conic-gradient(rgba(253,230,138,.28) 0 9deg,transparent 9deg 24deg);-webkit-mask:radial-gradient(circle,#000 25%,transparent 68%);mask:radial-gradient(circle,#000 25%,transparent 68%);animation:rwGpR 9s linear infinite;pointer-events:none}@keyframes rwGpR{to{rotate:360deg}}'
    + '#rwGp .ic{position:relative;font-size:62px;line-height:1.2;animation:rwGpB 1.6s ease-in-out infinite}@keyframes rwGpB{50%{transform:translateY(-8px) scale(1.08)}}#rwGp b{position:relative;display:block;margin-top:8px;font-size:19px}#rwGp p{position:relative;margin-top:5px;font-size:12.5px;color:#c7d2fe}#rwGp button{position:relative;margin-top:16px;width:100%;padding:12px;border-radius:99px;font-weight:900;background:linear-gradient(135deg,#f59e0b,#ec4899)}'
    + '#rwGp .cf{position:absolute;top:-20px;font-size:18px;pointer-events:none;animation:rwGpC linear forwards}@keyframes rwGpC{to{transform:translateY(105vh) rotate(540deg)}}@media(prefers-reduced-motion:reduce){#rwGp,#rwGp *{animation:none!important}#rwGp .cf{display:none}}';
  document.head.appendChild(css);
  var queue = [], showing = false;
  function show() {
    if (showing || !queue.length) return; showing = true; var g = queue.shift();
    var el = document.createElement('div'); el.id = 'rwGp'; el.setAttribute('role', 'dialog');
    el.innerHTML = '<div class="c"><div class="ry"></div><div class="ic">' + g[0] + '</div><b>🎉 ' + E(g[1]) + '</b><p>' + E(g[2]) + '</p><button type="button">' + (g[3] === 'studio' ? 'เปิดสตูดิโอ' : g[3] === 'art' ? 'เริ่มส่งผลงาน' : g[3] === 'bugdesk' ? 'เปิดโต๊ะแจ้งบั๊ก' : 'รับทราบ') + '</button></div>';
    for (var i = 0; i < 26; i++) { var s = document.createElement('span'); s.className = 'cf'; s.textContent = ['🎊', '✨', '⭐', '💖', '🎉'][i % 5]; s.style.left = (i * 97 % 100) + '%'; s.style.animationDuration = (2 + (i % 7) * .35) + 's'; s.style.animationDelay = (i % 9) * .12 + 's'; el.appendChild(s); }
    el.querySelector('button').onclick = function () { el.remove(); showing = false; if (g[3] === 'studio' && window.rwStudio) window.rwStudio(); if (g[3] === 'art' && window.rwArtStudio) window.rwArtStudio.open('new'); if (g[3] === 'bugdesk' && window.rwBugDesk) window.rwBugDesk.open(); setTimeout(show, 200); };
    document.body.appendChild(el);
    try { window.rwMagic && window.rwMagic.sfx && window.rwMagic.sfx.up(); } catch (e) {} try { navigator.vibrate && navigator.vibrate([20, 60, 40]); } catch (e) {}
    try { if (typeof pushSystemNotification === 'function') pushSystemNotification({ type: 'system', toUserId: state.currentUserId, fromName: 'RealWorld', title: '🎉 ' + g[1], body: g[2], playSound: false }); } catch (e) {}
  }
  var subs = [], forUid = '';
  function key(u) { return 'rw_grants_' + u; }
  function load(u) { try { return JSON.parse(localStorage.getItem(key(u)) || 'null') || {}; } catch (e) { return {}; } }
  /* v2.541 สิทธิ์ต้องใช้ได้ทันที ไม่ต้องปิดเปิดแอป: อัปเดตธงให้ทุกฟีเจอร์ + แจ้ง event 'rwgrant' (ฟีเจอร์ใหม่ฟัง event นี้) */
  /* v2.548 แหล่งเดียวของสิทธิ์ครีเอเตอร์ = เอกสารรายคน หรือยศ (creator: พากย์+เพลง+มีม • voice: พากย์) โมดูลอื่นห้ามตั้งค่าเอง */
  var G = { music: false, voice: false, art: false };
  function canVoiceStudio() {
    var C = window.YukoCloud, uid = C && C.user && C.user.uid;
    if (!uid || !C.ready) return false;
    if (C.myRole === 'owner') return true;
    if (C.confirmedRoleUid !== uid || /^(banned|suspended)$/.test(C.myRole)) return false;
    return featureGrant(C, 'voiceStudio', 'voice', ['creator', 'voice']);
  }
  window.rwCanVoiceStudio = canVoiceStudio;
  function featureGrant(C, key, grant, roles) {
    var uid = C?.user?.uid;
    if (!C?.ready || !uid || C.confirmedRoleUid !== uid || /^(suspended|banned)$/.test(C.myRole)) return false;
    var override = C.__lastRoleData?.perms?.[key];
    return typeof override === 'boolean' ? override : roles.includes(C.myRole) || (forUid === uid && G[grant]);
  }
  function sync() {
    var C = window.YukoCloud;
    window.rwMusicEditor = featureGrant(C, 'submitMusic', 'music', ['creator']);
    window.rwVoiceActor = canVoiceStudio() && C?.myRole !== 'owner';
    window.rwArtist = featureGrant(C, 'submitArt', 'art', ['creator']);
  }
  window.addEventListener('yukocloud:role', sync, true); window.rwCreatorSet = function (k, v) { G[k] = !!v; sync(); };
  var LIVE = { musicEditors: function (i) { window.rwCreatorSet('music', i.music); }, voiceActors: function (i) { window.rwCreatorSet('voice', i.voice); }, drawers: function (i) { window.rwCreatorSet('art', i.art); } };
  function live(col, items) { try { if (LIVE[col]) LIVE[col](items); window.dispatchEvent(new CustomEvent('rwgrant', { detail: { col: col, keys: Object.keys(items) } })); window.dispatchEvent(new CustomEvent('yukocloud:role')); } catch (e) {} }
  function nameOf(k) { var p = k.split(':'); return p[0] === 'role' ? 'ยศ ' + ((RANK[p[1]] || [])[1] || p[1]) : p[0] === 'perm' ? PN[p[1]] || '' : { music: 'สิทธิ์ลงเพลง', voice: 'สิทธิ์พากย์เสียง', art: 'สิทธิ์นักวาด', ver: 'เครื่องหมายบัญชีทางการ', sup: 'สถานะผู้สนับสนุน' }[k] || ''; }
  function apply(u, col, items) {
    live(col, items);
    var seen = load(u), first = !seen[col], old = seen[col] || [], now = Object.keys(items);
    if (!first) now.forEach(function (k) { if (old.indexOf(k) < 0) queue.push(items[k]); });
    /* v2.564 ถูกถอนหรือเปลี่ยน: แจ้งในกระดิ่งแบบสุภาพ ไม่เด้งเต็มจอ (โดนระงับมีหน้าของตัวเองอยู่แล้ว) */
    var C = window.YukoCloud, pun = C && /^(suspended|banned)$/.test(C.myRole || ''), gone = first || pun ? [] : old.filter(function (k) { return now.indexOf(k) < 0; }).map(nameOf).filter(Boolean);
    if (gone.length && typeof pushSystemNotification === 'function') try { pushSystemNotification({ type: 'system', toUserId: state.currentUserId, fromName: 'RealWorld', title: 'มีการปรับสิทธิ์ของคุณ', body: 'รายการที่เปลี่ยน: ' + gone.join(', ') + ' • สงสัยถามทีมงานได้เสมอ' }); } catch (e) {}
    seen[col] = now; try { localStorage.setItem(key(u), JSON.stringify(seen)); } catch (e) {}
    show();
  }
  function watch() {
    var C = window.YukoCloud; var u = C && C.ready && C.user && C.db ? C.user.uid : '';
    if (u === forUid) return; subs.forEach(function (f) { try { f(); } catch (e) {} }); subs = []; forUid = u; queue = []; G = { music: false, voice: false, art: false }; sync();
    if (!u || C.myRole === 'owner' || window.__rwViewAs) return;
    SOURCES.forEach(function (src) {
      try { subs.push(C.db.collection(src[0]).doc(u).onSnapshot(function (d) { if (forUid !== u || !C.user || C.user.uid !== u || (d.metadata && d.metadata.fromCache)) return; apply(u, src[0], src[1](d.exists ? d.data() : null)); }, function () {})); } catch (e) {}
    });
  }
  setInterval(watch, 3000);
  window.rwGrantPop = function (icon, title, sub) { queue.push([icon, title, sub]); show(); };
})();
