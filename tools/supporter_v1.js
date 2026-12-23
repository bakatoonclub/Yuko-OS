/* v2.459 ผู้สนับสนุน: ป้ายสวยข้างโลโก้ (เฉพาะคนที่สนับสนุน) + สิทธิ์พิเศษที่ทีมงานจัดการได้ (perks/{id})
   ใช้ในฟีเจอร์ใหม่: if (window.rwPerk('<id>')) { ... } — ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwSup) return; window.__rwSup = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var isStaff = function () { var C = CU(); return !!(C && ['owner', 'admin', 'moderator'].indexOf(C.myRole) >= 0); };
  var isSup = function () { try { return !!(window.rwIsSupporter && window.rwIsSupporter()); } catch (e) { return false; } };
  var STAGE = { early: '💎 ผู้สนับสนุนได้ก่อน', all: '🌍 เปิดให้ทุกคน', off: '⏸ ปิดไว้' };
  var APP_THEMES = { none: ['ปกติ', ''], aurora: ['ออโรรา', 'radial-gradient(600px 400px at 10% 0%,rgba(16,185,129,.22),transparent 70%),radial-gradient(600px 500px at 100% 30%,rgba(139,92,246,.25),transparent 70%)'], sunset: ['ตะวันตก', 'radial-gradient(700px 500px at 0% 0%,rgba(249,115,22,.22),transparent 70%),radial-gradient(600px 500px at 100% 100%,rgba(236,72,153,.22),transparent 70%)'], ocean: ['มหาสมุทร', 'radial-gradient(800px 600px at 50% 0%,rgba(14,165,233,.26),transparent 70%)'] };
  var PLAYER_THEMES = { none: ['ปกติ', ''], gold: ['ทอง', 'linear-gradient(145deg,#4a3410,#1c1406 60%,#7c5a12)'], neon: ['นีออน', 'linear-gradient(145deg,#06283d,#1b0b3a 55%,#3d0a45)'], forest: ['ป่า', 'linear-gradient(145deg,#06341f,#0b1f1a 60%,#1d4d2b)'] };
  /* คลังไอเดียสิทธิ์: [รหัส, หมวด, ไอคอน, ชื่อ, รายละเอียด, ใช้ได้แล้วหรือยัง] */
  var IDEAS = [
    ['gold_frame', 'โปรไฟล์', '🖼️', 'กรอบทองรูปโปรไฟล์', 'รูปโปรไฟล์และการ์ดสตอรี่มีกรอบทองเรืองแสง ทุกคนมองเห็น', 1],
    ['app_theme', 'หน้าตาแอป', '🎨', 'ธีมสีพิเศษของแอป', 'เลือกพื้นหลังแอป 3 แบบ: ออโรรา ตะวันตก มหาสมุทร', 1],
    ['player_theme', 'เพลง', '🎧', 'ธีมเครื่องเล่นเพลง', 'เลือกสีเครื่องเล่น: ทอง นีออน ป่า', 1],
    ['video_speed', 'วิดีโอ', '⏩', 'ความเร็ววิดีโอพิเศษ', 'เล่นคลิปช้า 0.25× หรือเร็ว 3×', 1],
    ['name_effect', 'โปรไฟล์', '✨', 'ชื่อไล่สีเคลื่อนไหว', 'ชื่อในโพสต์และคอมเมนต์มีสีไล่เฉด', 0],
    ['long_clip', 'โพสต์', '🎬', 'อัปโหลดคลิปยาวขึ้น', 'เพิ่มความยาวและขนาดไฟล์วิดีโอ', 0],
    ['pin_more', 'โพสต์', '📌', 'ปักหมุดได้หลายโพสต์', 'ปักโพสต์เด่นบนโปรไฟล์ได้ 3 โพสต์', 0],
    ['schedule', 'โพสต์', '🗓️', 'ตั้งเวลาโพสต์', 'เขียนไว้ก่อนแล้วให้ขึ้นตามเวลา', 0],
    ['story_48h', 'สตอรี่', '⏳', 'สตอรี่อยู่ได้ 48 ชั่วโมง', 'สตอรี่หมดอายุช้าลง', 0],
    ['story_font', 'สตอรี่', '🔤', 'ฟอนต์และสติกเกอร์สตอรี่พิเศษ', 'ชุดตกแต่งเฉพาะผู้สนับสนุน', 0],
    ['react_plus', 'โพสต์', '🥳', 'อีโมจิรีแอคชุดพิเศษ', 'รีแอคด้วยอีโมจิเคลื่อนไหว', 0],
    ['chat_theme', 'แชท', '💬', 'สีห้องแชทและฟองข้อความ', 'แต่งห้องแชทส่วนตัวได้', 0],
    ['voice_long', 'แชท', '🎙️', 'ข้อความเสียงยาวขึ้น', 'อัดเสียงได้นานกว่าเดิม', 0],
    ['group_more', 'กลุ่ม', '👥', 'สร้างกลุ่มได้มากขึ้น', 'เพิ่มจำนวนกลุ่มและสมาชิกต่อกลุ่ม', 0],
    ['pet_room', 'สัตว์เลี้ยง', '🏠', 'ฉากบ้านน้องลายพิเศษ', 'ฉากหลังบ้านน้องเฉพาะผู้สนับสนุน', 0],
    ['ai_more', 'ผู้ช่วย', '🤖', 'ใช้ผู้ช่วย AI ได้มากขึ้น', 'เพิ่มจำนวนคำถามต่อวัน', 0],
    ['cos_top', 'คอสเพลย์', '🎭', 'ผลงานคอสเพลย์แนะนำ', 'ผลงานได้ขึ้นแถบแนะนำ', 0],
    ['early_vote', 'ชุมชน', '🗳️', 'โหวตฟีเจอร์ถัดไป', 'ร่วมเลือกว่าจะพัฒนาอะไรก่อน', 0]
  ];
  var STYLES = { gold: ['ทอง', '#fde68a,#f59e0b', '#1c1203'], rose: ['ชมพู', '#f9a8d4,#db2777', '#fff'], sky: ['ฟ้า', '#67e8f9,#2563eb', '#fff'], violet: ['ม่วง', '#c4b5fd,#7c3aed', '#fff'] };
  var perks = (function () { try { return JSON.parse(localStorage.getItem('rw_perks') || '[]') || []; } catch (e) { return []; } })(), pulled = 0;

  window.rwPerk = function (id) { var p = perks.find(function (x) { return x.id === id; }); if (!p || p.stage === 'off') return false; return p.stage === 'all' || isSup() || isStaff(); };

  var css = document.createElement('style'); css.id = 'rwSupCss'; css.textContent =
    '#rwSupBadge{flex:none;position:relative;display:inline-flex;align-items:center;gap:4px;height:28px;padding:0 10px;border-radius:99px;font-size:11px;font-weight:900;overflow:hidden;box-shadow:0 0 14px rgba(251,191,36,.55)}#rwSupBadge::after{content:"";position:absolute;top:0;left:-50%;width:35%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.8),transparent);transform:skewX(-20deg);animation:rwSupShine 3s ease-in-out infinite}@keyframes rwSupShine{60%,100%{left:130%}}' +
    '#btnHeaderSuggestFeature{display:none!important}body.rw-logged #btnMobileAuth{display:none!important}#rwHdrRank{flex:none;display:inline-flex;align-items:center;height:28px;padding:0 10px;border-radius:99px;font-size:11px;font-weight:900;white-space:nowrap}' +
    '.rwSupSh{position:fixed;inset:0;z-index:9665;background:rgba(2,6,23,.76);display:flex;align-items:flex-end;justify-content:center}@media(min-width:640px){.rwSupSh{align-items:center}}.rwSupSh .sh{width:100%;max-width:500px;max-height:88dvh;overflow-y:auto;background:radial-gradient(400px 180px at 50% -40px,rgba(251,191,36,.25),transparent 70%),#181421;color:#fff;border-radius:24px 24px 0 0;padding:16px 14px max(env(safe-area-inset-bottom),18px)}@media(min-width:640px){.rwSupSh .sh{border-radius:24px}}' +
    '.rwSupSh .it{display:flex;gap:10px;align-items:flex-start;margin-top:8px;padding:10px 12px;border-radius:16px;background:rgba(255,255,255,.06)}.rwSupSh .it .ic{font-size:22px}.rwSupSh .it b{display:block;font-size:13px}.rwSupSh .it small{display:block;font-size:11.5px;color:#cbd5e1;white-space:pre-wrap}.rwSupSh .bt{min-height:36px;padding:0 13px;border-radius:99px;font-size:12px;font-weight:800;background:rgba(255,255,255,.1);color:#fff}.rwSupSh .bt.pri{background:#0866FF}.rwSupSh .bt.bad{background:#7f1d1d}.rwSupSh input,.rwSupSh textarea,.rwSupSh select{width:100%;background:#0f0d18;border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:9px 12px;font-size:16px;color:#fff;margin-top:8px}#rwaPerk{display:inline-flex;align-items:center;height:30px;padding:0 12px;margin-left:6px;border-radius:99px;font-size:11.5px;font-weight:800;color:#e2e8f0;background:rgba(255,255,255,.1)}';
  css.textContent += '.rwSupSh{transition:opacity .3s;animation:rwSpF .25s}.rwSupSh .sh{transition:transform .32s cubic-bezier(.4,0,.9,.6)}@keyframes rwSpF{from{opacity:0}}.rwSupSh.out{opacity:0;pointer-events:none}.rwSupSh.out .sh{transform:translateY(105%)}@media(min-width:640px){.rwSupSh.out .sh{transform:translateY(50px) scale(.9)}}'
    + '#rwSupSheet.v2 .sh{position:relative;display:flex;flex-direction:column;overflow:hidden;max-width:520px;max-height:92dvh;padding:0;border-radius:36px 36px 0 0;background:linear-gradient(180deg,#24304d,#17181b 340px);animation:rwSpI .5s cubic-bezier(.2,1.12,.35,1)}@keyframes rwSpI{from{transform:translateY(100%)}}@media(min-width:640px){#rwSupSheet.v2 .sh{border-radius:36px}}#rwSupSheet.v2 .sc{flex:1;min-height:0;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;padding:0 18px 20px}#rwSupSheet.v2 .gb{position:absolute;z-index:3;top:0;left:50%;width:120px;height:26px;margin-left:-60px;touch-action:none}#rwSupSheet.v2 .gb::after{content:"";position:absolute;top:9px;left:38px;width:44px;height:5px;border-radius:9px;background:rgba(255,255,255,.45)}#rwSupSheet.v2 button{font:inherit;color:#fff;border:0}#rwSupSheet.v2 .cl{position:absolute;z-index:4;top:14px;right:14px;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#3a4561}#rwSupSheet.v2 .tb{position:absolute;z-index:2;top:0;left:0;right:0;height:74px;padding:26px 70px 0 22px;font-size:18px;font-weight:700;background:#24262c;opacity:0;pointer-events:none;transition:opacity .2s}#rwSupSheet.v2.sd .tb{opacity:1}#rwSupSheet.v2 .cl svg{width:23px;height:23px}'
    + '#rwSupSheet .hero{position:relative;height:238px;margin:0 -18px;overflow:hidden;touch-action:pan-y;background:radial-gradient(420px 260px at 50% 30%,#35598f,#262f4a 60%,#22252d);-webkit-mask:linear-gradient(#000 82%,transparent);mask:linear-gradient(#000 82%,transparent)}#rwSupSheet .ry{position:absolute;left:50%;top:44%;width:760px;height:760px;margin:-380px;background:repeating-conic-gradient(rgba(143,208,255,.15) 0 9deg,transparent 9deg 24deg);-webkit-mask:radial-gradient(#000,transparent 62%);mask:radial-gradient(#000,transparent 62%);animation:rwSpR 40s linear infinite}@keyframes rwSpR{to{transform:rotate(360deg)}}#rwSupSheet .dt{position:absolute;line-height:0;animation:rwSpD 4.2s ease-in-out infinite}#rwSupSheet .dt svg{width:100%}@keyframes rwSpD{50%{transform:translateY(-12px) rotate(24deg);opacity:.45}}#rwSupSheet .gm{position:absolute;left:50%;top:26px;width:92px;margin-left:-46px;animation:rwSpG .9s .16s cubic-bezier(.2,1.5,.4,1) backwards}@keyframes rwSpG{from{transform:translateY(-160px) rotate(-150deg) scale(.3)}}#rwSupSheet .gm svg{display:block;width:92px;height:92px;animation:rwSpB 3.4s ease-in-out infinite}@keyframes rwSpB{50%{transform:translateY(-7px) rotate(5deg)}}'
    + '#rwSupSheet .mc{position:absolute;left:50%;top:124px;display:flex;align-items:center;gap:14px;width:min(300px,78%);padding:16px 18px;border-radius:28px;transform:translateX(-50%) rotate(-3deg);background:linear-gradient(120deg,#2f5f9e,#4b3a8c);box-shadow:inset 0 0 0 1.5px rgba(180,220,255,.55),0 20px 34px -14px #000;overflow:hidden;animation:rwSpC .7s .08s cubic-bezier(.2,1.3,.4,1) backwards}@keyframes rwSpC{from{opacity:0;transform:translate(-50%,90px) rotate(14deg) scale(.7)}}#rwSupSheet .mc img{flex:none;width:58px;height:58px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 3px #bfe2ff}#rwSupSheet .mc>span{min-width:0}#rwSupSheet .mc b{display:block;overflow:hidden;font-size:18px;line-height:1.5;white-space:nowrap;text-overflow:ellipsis}#rwSupSheet .mc em{display:inline-flex;align-items:center;gap:5px;height:26px;margin-top:2px;padding:0 11px 0 7px;border-radius:99px;font-size:13px;font-style:normal;font-weight:700;color:#173457;background:#d9efff}#rwSupSheet .mc em svg{width:17px;height:17px}#rwSupSheet .sn{position:absolute;top:-10px;bottom:-10px;left:0;width:44px;background:rgba(255,255,255,.28);transform:translateX(-90px) skewX(-20deg);animation:rwSpS 3.8s 1s ease-in-out infinite}@keyframes rwSpS{45%,100%{transform:translateX(360px) skewX(-20deg)}}'
    + '#rwSupSheet .tt{text-align:center}#rwSupSheet .tt h3{margin:4px 0 6px;font-size:23px;font-weight:700;line-height:1.4}#rwSupSheet .tt p{margin:0;font-size:15px;line-height:1.6;color:#d3dae7;text-wrap:pretty}#rwSupSheet h4{margin:22px 4px 9px;font-size:16px;font-weight:700}#rwSupSheet .ls{border-radius:28px;background:rgba(255,255,255,.07)}#rwSupSheet .r{display:flex;align-items:center;gap:14px;padding:13px 16px;animation:rwSpL .45s cubic-bezier(.2,.9,.3,1) backwards}#rwSupSheet .r+.r{border-top:1px solid rgba(255,255,255,.08)}@keyframes rwSpL{from{opacity:0;transform:translateY(26px)}}#rwSupSheet .r:nth-child(1){animation-delay:.2s}#rwSupSheet .r:nth-child(2){animation-delay:.27s}#rwSupSheet .r:nth-child(3){animation-delay:.34s}#rwSupSheet .r:nth-child(n+4){animation-delay:.41s}#rwSupSheet .q{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;font-size:23px;color:var(--c);background:color-mix(in srgb,var(--c) 20%,transparent)}#rwSupSheet .q svg{width:24px;height:24px}#rwSupSheet .w{flex:1;min-width:0}#rwSupSheet .w b{display:block;font-size:15.5px;font-weight:600;line-height:1.45}#rwSupSheet .w small{display:block;font-size:13.5px;line-height:1.5;color:#c2c9d6;overflow-wrap:anywhere;white-space:pre-line}#rwSupSheet .w u{display:inline-block;margin-top:5px;padding:3px 11px;border-radius:99px;font-size:13px;text-decoration:none;color:#d8ccff;background:rgba(154,135,255,.22)}#rwSupSheet .w u.all{color:#a6efd3;background:rgba(60,190,140,.2)}#rwSupSheet .w u.off{color:#d0d4dc;background:rgba(255,255,255,.12)}#rwSupSheet .ed{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.12)}#rwSupSheet .ed svg{width:20px;height:20px}'
    + '#rwSupSheet .ch{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}#rwSupSheet .ch button{display:flex;align-items:center;justify-content:center;gap:7px;min-height:46px;padding:0 6px;white-space:nowrap;border-radius:99px;font-size:14.5px;background:rgba(255,255,255,.1)}#rwSupSheet .ch i{width:20px;height:20px;border-radius:50%}#rwSupSheet .ch [aria-pressed="true"]{color:#15171b;background:#e9edf5;font-weight:600}#rwSupSheet ol{margin:0;padding:0;list-style:none}#rwSupSheet li{display:flex;align-items:center;gap:13px;padding:7px 4px;font-size:15px;line-height:1.5;color:#dde2ea}#rwSupSheet li b{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;font-size:15px;color:#cfe6ff;background:rgba(94,166,255,.24)}#rwSupSheet .nw{display:flex;align-items:center;justify-content:center;gap:9px;width:100%;min-height:50px;margin-top:20px;border-radius:99px;font-size:15px;font-weight:600;background:rgba(255,255,255,.12)}#rwSupSheet .nw svg{width:20px;height:20px}'
    + '#rwSupSheet .ft{flex:none;display:flex;gap:9px;padding:12px 18px max(env(safe-area-inset-bottom),18px);border-top:1px solid rgba(255,255,255,.08);background:#1b1c20}#rwSupSheet .ft button{flex:1;display:flex;align-items:center;justify-content:center;gap:9px;min-height:54px;border-radius:99px;font-size:16px;font-weight:600;white-space:nowrap;background:rgba(255,255,255,.14)}#rwSupSheet .ft .go{flex:1.4;background:linear-gradient(180deg,var(--rwA1,#2f7bf0),var(--rwA2,#1a5fdb));box-shadow:inset 0 1px 0 rgba(255,255,255,.3)}#rwSupSheet .ft svg{width:22px;height:22px}#rwSupSheet.still .r,#rwSupSheet.still .gm,#rwSupSheet.still .mc{animation:none}html:is(.rw-g0,.rw-g1) #rwSupSheet :is(.ry,.dt,.sn,.gm svg){animation:none}@media(prefers-reduced-motion:reduce){#rwSupSheet,#rwSupSheet *{animation:none!important}}';
  document.head.appendChild(css);

  function style() { var k = (state.settings && state.settings.supStyle) || 'gold'; return STYLES[k] || STYLES.gold; }
  /* v2.507 มุมขวาของแถบบน = ยศและสิทธิพิเศษของผู้ใช้ (เมนูแอดมิน/เสนอฟีเจอร์อยู่ในเมนูข้าง) */
  function paint() {
    var sbtn = $('btnHeaderSuggestFeature'), box = sbtn && sbtn.parentNode, on = isSup();
    document.body.classList.toggle('rw-logged', !!(state.currentUserId && !state.loggedOut));
    document.body.classList.toggle('rw-sup', on);
    var b = $('rwSupBadge'), C = CU(), key = C && window.rwRankOf ? window.rwRankOf(C.user.uid) : '', d = key && window.RW_RANK_UI && window.RW_RANK_UI[key], r = $('rwHdrRank');
    if (!box) return;
    if (d) {
      if (!r) { r = document.createElement('button'); r.type = 'button'; r.id = 'rwHdrRank'; r.addEventListener('click', function () { open(); }); box.appendChild(r); }
      if (r.dataset.k !== key) { r.dataset.k = key; r.textContent = d[0]; r.style.background = d[1]; r.style.color = d[2]; r.title = 'ยศและสิทธิพิเศษของคุณ'; }
    } else if (r) r.remove();
    if (!on) { if (b) b.remove(); }
    else {
      if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'rwSupBadge'; b.setAttribute('aria-label', 'สถานะผู้สนับสนุน'); b.innerHTML = '💎<span> Supporter</span>'; b.addEventListener('click', function () { open(); }); box.appendChild(b); }
      var s = style(); b.style.background = 'linear-gradient(135deg,' + s[1] + ')'; b.style.color = s[2];
    }
    if (d && b) { b.querySelector('span').hidden = window.innerWidth < 400; } else if (b) b.querySelector('span').hidden = false;
    var ez = document.querySelector('#rwAbout .rwa-ez'); if (ez && !$('rwaPerk')) { var p = document.createElement('button'); p.type = 'button'; p.id = 'rwaPerk'; p.textContent = '✨ สิทธิ์ผู้สนับสนุน'; p.addEventListener('click', function () { try { closeLeftDrawer(); } catch (e) {} open(); }); ez.appendChild(p); }
  }
  async function load(force) {
    var C = CU(); if (!C || (!force && Date.now() - pulled < 10 * 60000)) return; pulled = Date.now();
    try { var s = await window.rwPack.get('perks', function () { return C.db.collection('perks').orderBy('ts', 'desc').limit(50); }); perks = s.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }); try { localStorage.setItem('rw_perks', JSON.stringify(perks)); } catch (e) {} } catch (e) { pulled = 0; }
  }

  function close() { var o = $('rwSupSheet'); if (o) { o.id = ''; o.remove(); } }
  function leave(f) { var o = $('rwSupSheet'); if (!o || o.classList.contains('out')) return; o.classList.add('out'); try { window.rwPolish && window.rwPolish.snd('close'); } catch (e) {} setTimeout(function () { o.remove(); if (typeof f === 'function') f(); }, 340); }
  function sheet(html, onClick) { close(); var b = document.createElement('div'); b.className = 'rwSupSh'; b.id = 'rwSupSheet'; b.innerHTML = '<div class="sh">' + html + '</div>'; b.addEventListener('click', function (e) { if (e.target === b || e.target.closest('[data-x]')) return leave(); onClick(e, b); }); document.body.appendChild(b); return b; }
  /* v2.604 หน้าสิทธิ์ผู้สนับสนุน: การ์ดตัวอย่างใช้รูปและชื่อของคนที่เปิดดู • เปิดทันทีจากข้อมูลในเครื่อง แล้วค่อยเติมของใหม่ • เปลี่ยนสี/ธีมแล้วอยู่ที่เดิม ไม่เปิดซ้ำ */
  var ic = function (n) { return window.rwGlass ? window.rwGlass.svg(n) : ''; }; function gem() { return (window.rwCoin && window.rwCoin.gem) || ''; }
  var CORE = [['gem', '#8fd0ff', 'ป้าย Supporter ข้างชื่อ', 'เห็นทุกที่ในแอป ทั้งโพสต์ คอมเมนต์ และโปรไฟล์'], ['sparkles', '#c3b1ff', 'การ์ดผู้สนับสนุนส่วนตัว', 'มีหมายเลขของคุณ พลิกและเอียงตามนิ้ว ใครแตะป้ายก็เห็น'], ['coins', '#ffd68a', 'คอยน์ตามยอด', '1 บาท ได้ 1 คอยน์ เก็บไว้ใช้กับของพรีเมียมที่กำลังจะมา'], ['gift', '#ff9fb8', 'เหรียญ RW เป็นของขวัญ', 'ใช้ซื้อของกินและของแต่งตัวให้น้องได้ทันที'], ['trophy', '#7fe0bd', 'ชื่อบน Hall of Fame', 'ขึ้นในหน้าสนับสนุนให้ทุกคนเห็น']];
  function row(i, c, t, d, x, em) { return '<div class="r"><span class="q" style="--c:' + c + '">' + (em ? E(i) : ic(i)) + '</span><span class="w"><b>' + E(t) + '</b><small>' + E(d) + '</small>' + (x || '') + '</span>'; }
  function view() {
    var sup = isSup(), staff = isStaff(), C = CU(), me = (state.users || []).find(function (x) { return x.id === state.currentUserId; }) || {}, nm = me.displayName || me.username || 'ชื่อของคุณ', av = me.avatar && /^(https?:|data:image|blob:)/.test(me.avatar) ? me.avatar : makeInitialsAvatar(nm), s = C && (window.RW_SUPPORT || {})[C.user.uid] || {}, cur = (state.settings && state.settings.supStyle) || 'gold', list = perks.filter(function (p) { return staff || p.stage !== 'off'; }), left = s.until ? Math.max(0, Math.ceil((s.until - Date.now()) / 864e5)) : 0;
    var dots = [[8, 24, 15], [20, 70, 11], [84, 18, 13], [91, 62, 17], [70, 84, 10], [30, 12, 9]].map(function (d, i) { return '<i class="dt" style="left:' + d[0] + '%;top:' + d[1] + '%;width:' + d[2] + 'px;animation-delay:-' + (i * .7) + 's">' + gem() + '</i>'; }).join('');
    return '<div class="hero"><i class="ry"></i>' + dots + '<div class="mc"><i class="sn"></i><img alt="" src="' + E(av) + '"><span><b>' + E(nm) + '</b><em>' + gem() + 'Supporter</em></span></div><div class="gm">' + gem() + '</div></div>'
      + '<div class="tt"><h3>' + (sup ? 'ขอบคุณที่อยู่เคียงข้างกัน' : 'ร่วมเป็นผู้สนับสนุน') + '</h3><p>' + (sup ? (s.until ? 'สิทธิ์ของคุณเหลืออีก ' + left + ' วัน สนับสนุนต่อแล้ววันจะบวกเพิ่มจากเดิม' : 'สิทธิ์ของคุณไม่มีวันหมดอายุ') : 'ช่วยให้ RealWorld เปิดต่อและมีของใหม่เรื่อยๆ แล้วรับสิทธิ์เหล่านี้ทันทีที่ตรวจผ่าน') + '</p></div>'
      + (sup ? '<h4>สีป้ายข้างโลโก้</h4><div class="ch">' + Object.keys(STYLES).map(function (k) { return '<button type="button" data-st="' + k + '" aria-pressed="' + (cur === k) + '"><i style="background:linear-gradient(135deg,' + STYLES[k][1] + ')"></i>' + STYLES[k][0] + '</button>'; }).join('') + '</div>' : '')
      + [['app_theme', 'supTheme', APP_THEMES, 'ธีมแอป'], ['player_theme', 'supPlayer', PLAYER_THEMES, 'ธีมเครื่องเล่นเพลง']].filter(function (g) { return window.rwPerk(g[0]); }).map(function (g) { var now = (state.settings && state.settings[g[1]]) || 'none'; return '<h4>' + g[3] + '</h4><div class="ch">' + Object.keys(g[2]).map(function (k) { return '<button type="button" data-set="' + g[1] + ':' + k + '" aria-pressed="' + (now === k) + '">' + g[2][k][0] + '</button>'; }).join('') + '</div>'; }).join('')
      + '<h4>สิ่งที่จะได้รับ</h4><div class="ls">' + CORE.map(function (c) { return row(c[0], c[1], c[2], c[3]) + '</div>'; }).join('') + '</div>'
      + (list.length ? '<h4>ฟีเจอร์พิเศษ</h4><div class="ls">' + list.map(function (p) { return row(p.icon || '✨', '#c3b1ff', p.title, p.desc, '<u class="' + E(p.stage) + '">' + ({ early: 'ผู้สนับสนุนได้ก่อน', all: 'เปิดให้ทุกคนแล้ว', off: 'ปิดไว้' }[p.stage] || '') + '</u>' + (staff ? '<small class="id">รหัส ' + E(p.id) + '</small>' : ''), 1) + (staff ? '<button type="button" class="ed" data-ed="' + E(p.id) + '" aria-label="แก้ ' + E(p.title) + '">' + ic('pencil') + '</button>' : '') + '</div>'; }).join('') + '</div>' : '')
      + (sup ? '' : '<h4>เริ่มยังไง</h4><ol><li><b>1</b><span>กดสนับสนุนเรา แล้วเลือกยอดได้ตามใจ</span></li><li><b>2</b><span>แนบภาพยืนยันการโอนในหน้าเดียวกัน</span></li><li><b>3</b><span>ทีมงานตรวจแล้ว รับป้ายและคอยน์อัตโนมัติ</span></li></ol>')
      + (staff ? '<button type="button" class="nw" data-new>' + ic('plus') + 'เพิ่มสิทธิ์หรือฟีเจอร์</button>' : '');
  }
  function open() {
    var o = $('rwSupSheet'), sup = isSup(), html = view(), seen = JSON.stringify(perks);
    if (o && o.classList.contains('v2') && !o.classList.contains('out')) { o.classList.add('still'); o.querySelector('.sc').innerHTML = html; return; }
    o = sheet('<button type="button" class="cl" data-x aria-label="ปิด">' + ic('x') + '</button><div class="tb">สิทธิ์ผู้สนับสนุน</div><i class="gb"></i><div class="sc">' + html + '</div><div class="ft">' + (sup ? '<button type="button" data-supcard="' + E(CU() ? CU().user.uid : '') + '">การ์ดของฉัน</button>' : '') + '<button type="button" class="go" data-rw-easy>' + ic('heart') + (sup ? 'สนับสนุนต่อ' : 'สนับสนุนเรา') + '</button></div>', function (e) {
      var pick = e.target.closest('[data-set]'); if (pick) { var kv = pick.dataset.set.split(':'); if (!state.settings) state.settings = {}; state.settings[kv[0]] = kv[1]; try { saveState(); } catch (x) {} perkFx(); open(); return; }
      var st = e.target.closest('[data-st]'); if (st) { if (!state.settings) state.settings = {}; state.settings.supStyle = st.dataset.st; try { saveState(); } catch (x) {} paint(); open(); return; }
      if (e.target.closest('[data-rw-easy]')) return leave();
      var ed = e.target.closest('[data-ed]'); if (ed) return edit(perks.find(function (p) { return p.id === ed.dataset.ed; }));
      if (e.target.closest('[data-new]')) edit(null);
    });
    o.classList.add('v2'); o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'สิทธิ์ผู้สนับสนุน'); try { window.rwPolish && window.rwPolish.snd('open'); } catch (e) {}
    o.querySelector('.sc').addEventListener('scroll', function () { o.classList.toggle('sd', this.scrollTop > 190); }, { passive: true });
    var sh = o.querySelector('.sh'), y0 = null, dy = 0; sh.addEventListener('pointerdown', function (e) { if (e.target.closest('button') || !(e.target.closest('.gb') || (e.target.closest('.hero') && o.querySelector('.sc').scrollTop < 2))) return; y0 = e.clientY; dy = 0; try { sh.setPointerCapture(e.pointerId); } catch (x) {} });
    sh.addEventListener('pointermove', function (e) { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); sh.style.transition = 'none'; sh.style.transform = 'translateY(' + dy + 'px)'; });
    var up = function () { if (y0 === null) return; y0 = null; sh.style.transition = ''; if (dy > 90) { leave(); sh.style.transform = 'translateY(105%)'; } else sh.style.transform = ''; }; sh.addEventListener('pointerup', up); sh.addEventListener('pointercancel', up);
    load(true).then(function () { if (o.isConnected && o.id && JSON.stringify(perks) !== seen) open(); });
  }
  /* เลือกไอเดีย → กรอกฟอร์มให้ • ไอเดียที่ยังไม่มีโค้ดรองรับตั้งเป็น "ปิดไว้" กันประกาศสิ่งที่ยังใช้ไม่ได้ */
  document.addEventListener('change', function (e) {
    var sel = e.target; if (!sel || !sel.matches || !sel.matches('#rwSupSheet [data-idea]')) return;
    var box = document.getElementById('rwSupSheet'), d = sel.value === '' ? null : IDEAS[Number(sel.value)], f = function (k) { return box.querySelector('[data-f="' + k + '"]'); };
    box.dataset.idea = d ? d[0] : ''; if (!d) { box.querySelector('[data-ideanote]').textContent = ''; return; }
    f('icon').value = d[2]; f('title').value = d[3]; f('desc').value = d[4]; f('stage').value = d[5] ? 'early' : 'off';
    box.querySelector('[data-ideanote]').textContent = d[5] ? 'บันทึกแล้วใช้ได้ทันที' : 'ยังไม่มีระบบรองรับ จึงตั้งเป็น “ปิดไว้” ให้ก่อน สั่งพัฒนาได้โดยบอกชื่อสิทธิ์นี้';
  });
  function edit(p) {
    var del = false;
    var ideaSel = p ? '' : '<select data-idea><option value="">💡 เลือกจากไอเดีย (หรือกรอกเอง)</option>' + [1, 0].map(function (live) { return '<optgroup label="' + (live ? '✅ ใช้ได้ทันที' : '🛠️ ไอเดีย ต้องพัฒนาต่อ') + '">' + IDEAS.map(function (d, i) { return d[5] === live && !perks.some(function (x) { return x.id === d[0]; }) ? '<option value="' + i + '">' + d[2] + ' ' + d[1] + ' — ' + d[3] + '</option>' : ''; }).join('') + '</optgroup>'; }).join('') + '</select><div data-ideanote style="font-size:11.5px;color:#fde68a;margin-top:4px"></div>';
    sheet('<b style="font-size:16px">' + (p ? '✏️ แก้สิทธิ์' : '＋ สิทธิ์ใหม่') + '</b>' + ideaSel + '<input data-f="icon" maxlength="8" placeholder="ไอคอน เช่น 🎨" value="' + E(p ? p.icon : '') + '"><input data-f="title" maxlength="60" placeholder="ชื่อสิทธิ์/ฟีเจอร์" value="' + E(p ? p.title : '') + '"><textarea data-f="desc" rows="3" maxlength="300" placeholder="รายละเอียด">' + E(p ? p.desc : '') + '</textarea><select data-f="stage">' + Object.keys(STAGE).map(function (k) { return '<option value="' + k + '"' + ((p ? p.stage : 'early') === k ? ' selected' : '') + '>' + STAGE[k] + '</option>'; }).join('') + '</select><div style="display:flex;gap:8px;margin-top:12px">' + (p ? '<button type="button" class="bt bad" data-del>ลบ</button>' : '') + '<span style="flex:1"></span><button type="button" class="bt" data-back>ย้อนกลับ</button><button type="button" class="bt pri" data-ok>บันทึก</button></div>', async function (e, el) {
      var C = CU(); if (!C) return;
      if (e.target.closest('[data-back]')) return open();
      var v = function (k) { return el.querySelector('[data-f="' + k + '"]').value.trim(); };
      try {
        var d = e.target.closest('[data-del]');
        if (d) { if (!del) { del = true; d.textContent = 'ยืนยันลบ'; return; } await C.db.collection('perks').doc(p.id).delete(); return open(); }
        if (!e.target.closest('[data-ok]')) return;
        if (!v('title')) return showToast('ใส่ชื่อสิทธิ์ก่อนค่ะ', 'warn');
        var ref = p ? C.db.collection('perks').doc(p.id) : el.dataset.idea ? C.db.collection('perks').doc(el.dataset.idea) : C.db.collection('perks').doc();
        await ref.set({ title: v('title').slice(0, 60), desc: v('desc').slice(0, 300), icon: v('icon').slice(0, 8) || '✨', stage: v('stage'), by: C.user.uid, ts: Date.now() });
        showToast('บันทึกแล้ว', 'success'); open();
      } catch (er) { showToast('ทำรายการไม่สำเร็จ (ต้องวางกฎ Firestore ชุดใหม่ หรือบัญชีนี้ไม่ใช่ทีมงาน)', 'warn'); }
    });
  }
  window.rwSupporter = { open: open };

  /* v2.508 สิทธิ์ที่ใช้ได้จริง (รหัสตรงกับ perks/{id}) */
  window.rwPerkStage = function (id) { var p = perks.find(function (x) { return x.id === id; }); return p ? p.stage : ''; };
  var fxCss = document.createElement('style'); fxCss.id = 'rwPerkFxCss'; fxCss.textContent =
    'img.rwGold{box-shadow:0 0 0 2px #fbbf24,0 0 12px rgba(251,191,36,.85)!important}.rw-story-card.rwGoldCard .rw-story-avatar{border-color:#fbbf24!important;box-shadow:0 0 0 2px #fbbf24,0 0 14px rgba(251,191,36,.9)}' +
    Object.keys(APP_THEMES).map(function (k) { return k === 'none' ? '' : 'html[data-suptheme="' + k + '"] body{background-image:' + APP_THEMES[k][1] + '!important;background-attachment:fixed!important}'; }).join('') +
    Object.keys(PLAYER_THEMES).map(function (k) { return k === 'none' ? '' : 'html[data-supplayer="' + k + '"] #rwMplay .card{background:' + PLAYER_THEMES[k][1] + '!important}html[data-supplayer="' + k + '"] #rwMplay .card>.bg{opacity:.18}'; }).join('');
  document.head.appendChild(fxCss);
  function perkFx() {
    var h = document.documentElement, st = state.settings || {};
    h.dataset.suptheme = window.rwPerk('app_theme') ? (st.supTheme || 'none') : 'none';
    h.dataset.supplayer = window.rwPerk('player_theme') ? (st.supPlayer || 'none') : 'none';
    var stage = window.rwPerkStage('gold_frame'), on = stage === 'early' || stage === 'all';
    var gold = function (uid) { var u = (state.users || []).find(function (x) { return x.id === uid; }); return !!(on && u && (stage === 'all' || (u.cloudUid && window.rwSupActive && window.rwSupActive(u.cloudUid)))); };
    document.querySelectorAll('img[data-view-member]').forEach(function (el) { el.classList.toggle('rwGold', gold(el.getAttribute('data-view-member'))); });
    document.querySelectorAll('.rw-story-card[data-view-story]').forEach(function (el) { var t = (state.stories || []).find(function (x) { return x.id === el.dataset.viewStory; }); el.classList.toggle('rwGoldCard', !!(t && gold(t.authorId))); });
  }
  setInterval(function () { if (!document.hidden) try { perkFx(); } catch (e) {} }, 2000);
  setInterval(function () { try { load(); paint(); } catch (e) {} }, 4000); setTimeout(paint, 1200);
})();
