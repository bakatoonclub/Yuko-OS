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

  function close() { var o = $('rwSupSheet'); if (o) o.remove(); }
  function sheet(html, onClick) { close(); var b = document.createElement('div'); b.className = 'rwSupSh'; b.id = 'rwSupSheet'; b.innerHTML = '<div class="sh">' + html + '</div>'; b.addEventListener('click', function (e) { if (e.target === b || e.target.closest('[data-x]')) return close(); onClick(e, b); }); document.body.appendChild(b); return b; }
  async function open() {
    await load(true);
    var sup = isSup(), staff = isStaff(), list = perks.filter(function (p) { return staff || p.stage !== 'off'; });
    var cur = (state.settings && state.settings.supStyle) || 'gold';
    sheet('<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">✨ สิทธิ์ผู้สนับสนุน</b><button type="button" class="bt" data-x>✕</button></div>' +
      (sup ? '<p style="font-size:12.5px;color:#fde68a;margin-top:8px">ขอบคุณที่สนับสนุนนะคะ 💛 เลือกสีป้ายของคุณได้</p><div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">' + Object.keys(STYLES).map(function (k) { return '<button type="button" class="bt" data-st="' + k + '" style="background:linear-gradient(135deg,' + STYLES[k][1] + ');color:' + STYLES[k][2] + (cur === k ? ';outline:2px solid #fff' : '') + '">💎 ' + STYLES[k][0] + '</button>'; }).join('') + '</div>' : '<p style="font-size:12.5px;color:#cbd5e1;margin-top:8px">ผู้สนับสนุนจะมีป้ายพิเศษข้างโลโก้ และได้ลองฟีเจอร์ใหม่ก่อนใคร</p><button type="button" class="bt pri" data-rw-easy style="margin-top:8px">💎 สนับสนุนเรา</button>') +
      [['app_theme', 'supTheme', APP_THEMES, '🎨 ธีมแอป'], ['player_theme', 'supPlayer', PLAYER_THEMES, '🎧 ธีมเครื่องเล่น']].filter(function (g) { return window.rwPerk(g[0]); }).map(function (g) { var now = (state.settings && state.settings[g[1]]) || 'none'; return '<p style="font-size:12px;margin-top:10px;font-weight:800">' + g[3] + '</p><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">' + Object.keys(g[2]).map(function (k) { return '<button type="button" class="bt' + (now === k ? ' pri' : '') + '" data-set="' + g[1] + ':' + k + '">' + g[2][k][0] + '</button>'; }).join('') + '</div>'; }).join('') +
      (list.length ? list.map(function (p) { return '<div class="it"><span class="ic">' + E(p.icon || '✨') + '</span><span style="flex:1;min-width:0"><b>' + E(p.title) + '</b><small>' + E(p.desc) + '</small><small style="color:#a5b4fc;margin-top:3px">' + (STAGE[p.stage] || '') + (staff ? ' • รหัส ' + E(p.id) : '') + '</small></span>' + (staff ? '<button type="button" class="bt" data-ed="' + E(p.id) + '">✏️</button>' : '') + '</div>'; }).join('') : '<p style="text-align:center;font-size:12px;color:#94a3b8;padding:18px 0">ยังไม่มีสิทธิ์พิเศษที่ประกาศ เร็วๆ นี้ค่ะ</p>') +
      (staff ? '<button type="button" class="bt pri" data-new style="width:100%;margin-top:12px">＋ เพิ่มสิทธิ์/ฟีเจอร์</button>' : ''),
      function (e) {
        var pick = e.target.closest('[data-set]'); if (pick) { var kv = pick.dataset.set.split(':'); if (!state.settings) state.settings = {}; state.settings[kv[0]] = kv[1]; try { saveState(); } catch (x) {} perkFx(); open(); return; }
        var st = e.target.closest('[data-st]'); if (st) { if (!state.settings) state.settings = {}; state.settings.supStyle = st.dataset.st; try { saveState(); } catch (x) {} paint(); open(); return; }
        if (e.target.closest('[data-rw-easy]')) return close();
        var ed = e.target.closest('[data-ed]'); if (ed) return edit(perks.find(function (p) { return p.id === ed.dataset.ed; }));
        if (e.target.closest('[data-new]')) edit(null);
      });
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
