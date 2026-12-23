/* v2.612 การ์ดโพสต์มีออร่าสำหรับคนที่เจ้าของให้ยศ/สิทธิ์ (ยศ, Creator, นักพากย์, นักวาด, บัญชียืนยัน) ฟีด + ไทม์ไลน์ + โปรไฟล์คนอื่น
   สีมาจากข้อมูลชุดเดียวกับป้ายยศ (rwRankOf / rwCreatorKind / YUKO_VERIFIED) • rwAura(p) ใส่คลาสตั้งแต่วาดการ์ด • ยศเปลี่ยนทีหลังปรับการ์ดเดิมให้เอง
   ขยับเฉพาะ transform/opacity และเฉพาะการ์ดที่อยู่ในจอ • ตรวจ: aura_check */
(function () {
  if (window.rwAura) return; var W = window;
  /* [สีหลัก, สีรอง, สีเสริม, ชื่อ] */
  var P = { admin: ['#ff5c7c', '#ffb35c', '#ff7ad1', 'แอดมิน'], moderator: ['#a78bff', '#5fd6ff', '#e58bff', 'ผู้ดูแล'], manager: ['#38bdf8', '#7c8bff', '#6ef0dc', 'ผู้จัดการ'], streamer: ['#ff6a4d', '#ffc14d', '#ff4d8d', 'สตรีมเมอร์'], vtuber: ['#b07cff', '#ff7ac3', '#4fe3f5', 'วีทูปเบอร์'], creator: ['#4db4ff', '#a27bff', '#ff74bd', 'Creator'], voice: ['#ff6fb5', '#a27bff', '#ffc2e2', 'นักพากย์'], helper: ['#3fe0a0', '#4db4ff', '#c9f56b', 'ผู้ช่วยแจ้งบั๊ก'], music: ['#ffc85c', '#ff74bd', '#8f8bff', 'ทีมเพลง'], art: ['#4fe3c8', '#ffd166', '#ff8fb8', 'นักวาด'], ver: ['#4aa8ff', '#6ef0f5', '#a9b8ff', 'บัญชียืนยัน'] };
  function uidOf(p) { var C = W.YukoCloud, u = (state.users || []).find(function (x) { return x.id === p.authorId; }); return (u && u.cloudUid) || (p.authorId === state.currentUserId && C && C.user ? C.user.uid : ''); }
  function kind(uid) { if (!uid) return ''; var r = W.rwRankOf ? W.rwRankOf(uid) : ''; if (P[r]) return r; var c = W.rwCreatorKind ? W.rwCreatorKind(uid) : ''; if (c) return c; return r !== 'owner' && W.YUKO_VERIFIED && W.YUKO_VERIFIED[uid] ? 'ver' : ''; }
  W.rwAuraKind = kind; W.rwAura = function (p) { try { if (W.rwOfficial && W.rwOfficial(p)) return ''; var k = kind(uidOf(p)); return k ? ' rwAu" data-au="' + k : ''; } catch (e) { return ''; } };
  var io = W.IntersectionObserver ? new IntersectionObserver(function (L) { L.forEach(function (x) { x.target.classList.toggle('rwAuOn', x.isIntersecting); }); }, { rootMargin: '-6% 0px' }) : null, sig = '';
  function stamp(all) {
    document.querySelectorAll('article[data-pid]').forEach(function (a) {
      if (all) { var p = (state.feedPosts || state.posts || []).find(function (x) { return String(x.id) === a.dataset.pid; }); if (p && !a.classList.contains('rw-official')) { var k = kind(uidOf(p)); a.classList.toggle('rwAu', !!k); if (k) a.dataset.au = k; else delete a.dataset.au; } }
      if (a.__au || !a.classList.contains('rwAu')) return; a.__au = 1; if (io) io.observe(a); else a.classList.add('rwAuOn');
    });
  }
  setInterval(function () { if (document.hidden) return; var s = JSON.stringify([W.YUKO_RANKS || {}, Object.keys(W.YUKO_VERIFIED || {}).length, W.rwCreatorKind ? W.rwCreatorKind() : 0, W.YukoCloud && W.YukoCloud.myRole]); stamp(s !== sig); sig = s; }, 1200);
  var H = 'html.rw-g0', A = ':is(#feedPostsList,#pfTimelinePosts,#mpPostsList) article[data-pid].rwAu.rwAu', c = document.createElement('style'); c.id = 'rwAuCss';
  c.textContent = Object.keys(P).map(function (k) { return '.rwAu[data-au="' + k + '"]{--a1:' + P[k][0] + ';--a2:' + P[k][1] + ';--a3:' + P[k][2] + '}'; }).join('')
    + A + '{position:relative;isolation:isolate;background:radial-gradient(130% 190px at 0 0,color-mix(in srgb,var(--a1) 34%,transparent),transparent 72%),radial-gradient(110% 170px at 100% 0,color-mix(in srgb,var(--a2) 26%,transparent),transparent 70%),radial-gradient(120% 150px at 50% 100%,color-mix(in srgb,var(--a3) 15%,transparent),transparent 72%),#17191e!important;box-shadow:0 0 0 1px color-mix(in srgb,var(--a1) 28%,transparent),0 10px 34px -14px color-mix(in srgb,var(--a1) 62%,transparent)!important}'
    /* เส้นขอบไล่สี: หน้ากากตัดตรงกลางออก มุมมนตามการ์ดทุกเบราว์เซอร์ */
    + A + '::before{content:"";position:absolute;inset:0;z-index:0;padding:2px;border-radius:inherit;pointer-events:none;background:linear-gradient(135deg,var(--a1),var(--a2) 28%,rgba(255,255,255,.1) 48%,var(--a3) 72%,var(--a1));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}'
    /* แสงหายใจรอบการ์ด */
    + A + '::after{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;opacity:.5;box-shadow:0 0 20px 1px color-mix(in srgb,var(--a1) 58%,transparent),0 0 34px 2px color-mix(in srgb,var(--a2) 34%,transparent)}'
    + A + '.rwAuOn::after{animation:rwAuB 3.6s ease-in-out infinite}@keyframes rwAuB{50%{opacity:1}}'
    + A + ' img[alt="avatar"]{border:3px solid transparent!important;background:linear-gradient(#17191e,#17191e) padding-box,conic-gradient(from 210deg,var(--a1),var(--a2),var(--a3),var(--a1)) border-box!important;box-shadow:0 0 16px color-mix(in srgb,var(--a1) 60%,transparent)!important}'
    + '.rwAuL{display:none}' + A + ' .rwAuL{display:block;position:absolute;left:22px;right:22px;top:0;height:2px;overflow:hidden;pointer-events:none;border-radius:9px}' + A + ' .rwAuL::after{content:"";position:absolute;inset:0;width:34%;background:linear-gradient(90deg,transparent,#fff,transparent);transform:translateX(-110%)}' + A + '.rwAuOn .rwAuL::after{animation:rwAuL 4.2s ease-in-out infinite}@keyframes rwAuL{55%,100%{transform:translateX(320%)}}'
    + 'html.rw-lite ' + A + '::after,html.rw-no-glow ' + A + '::after{display:none}html.rw-lite ' + A + ',' + H + ' ' + A + '{box-shadow:none!important}:is(html.rw-lite,html.rw-no-anim) ' + A + ' .rwAuL{display:none}html.rw-no-anim ' + A + '::after{animation:none}@media(prefers-reduced-motion:reduce){' + A + '::after,' + A + ' .rwAuL::after{animation:none!important}}';
  document.head.appendChild(c);
})();
