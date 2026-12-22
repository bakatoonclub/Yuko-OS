/* v2.563 กลับมาที่เดิมหลังอัปเดต + กันมือลั่นปิดหน้าต่าง (จุดกลาง ฟีเจอร์ใหม่ใช้ได้เลย)
   กลับที่เดิม: ก่อนรีโหลดเพื่ออัปเดต จำแท็บ ตำแหน่งเลื่อน หน้าต่างที่เปิด และข้อความที่กำลังพิมพ์ แล้วเปิดคืนครั้งเดียว (ข้อความที่ส่งแล้วช่องว่างอยู่ จึงไม่ย้อนกลับมา)
   หน้าต่างใหม่: เติม 1 บรรทัดใน OPEN หรือใส่ data-rw-resume="ชื่อฟังก์ชัน" data-rw-args='["..."]' บนตัวหน้าต่าง • เกม/งานที่ห้ามขัด: เติม id ใน BUSY */
(function () {
  if (window.rwResume) return;
  var K = 'rw_resume', $ = function (i) { return document.getElementById(i); }, call = function (p, a) { var o = window, f = p.split('.').reduce(function (x, k) { o = x; return x && x[k]; }, window); if (typeof f !== 'function') return false; f.apply(o === window ? null : o, a || []); return true; };
  var tabQ = function () { var b = document.querySelector('#rwQs .qtabs .on'); return b ? b.dataset.v : 'd'; };
  /* [id หน้าต่าง, คืนค่า [ฟังก์ชันเปิด, อาร์กิวเมนต์]] เรียงจากล่างขึ้นบน */
  var OPEN = [['memberProfileModal', function () { return typeof activeMemberProfileId !== 'undefined' && activeMemberProfileId ? ['openMemberProfile', [activeMemberProfileId]] : null; }], ['privateChatModal', function () { return typeof activeDmPeerId !== 'undefined' && activeDmPeerId ? ['openPrivateChat', [activeDmPeerId]] : null; }], ['rwHub', ['rwAdminHub.open']], ['rwPh', ['rwPetHub']], ['rwPf', ['rwPetProfile']], ['rwBag', ['rwPetBag']], ['rwMk', ['rwPetMarket']], ['rwPlay', ['rwPetPlay']], ['rwQs', function () { return [{ a: 'rwQuest.openAdv', j: 'rwQuest.openJobs' }[tabQ()] || 'rwQuest.open']; }], ['rwAct', ['rwAct.open']], ['rwTeam', ['rwTeam.open']], ['rwVo', ['rwVoiceStudio']], ['rwWc', ['rwWorldChat.open']], ['rwMplay', function () { var n = window.rwPlayer && window.rwPlayer.now(); return ['rwPlayer.open', n && n.url ? [n.url, '', n.at] : []]; }]];
  /* กำลังทำอยู่ ห้ามอัปเดตทับ รอจนเลิกเอง */
  var BUSY = { rwAr: 'กำลังสู้ในสนาม', rwWd: 'กำลังสำรวจอีเทอเรีย', rwMnGame: 'กำลังเล่นเกม', callOverlay: 'กำลังโทร', rwTrim: 'กำลังตัดท่อนเพลง', rwStu: 'กำลังแต่งสตอรี่', rwPl: 'กำลังเยี่ยมบ้านน้อง' };
  var seen = function (e) { if (!e || e.classList.contains('hidden')) return false; var r = e.getClientRects(); return r.length > 0 && getComputedStyle(e).display !== 'none'; };
  window.rwBusyNow = function () { var o = Object.keys(BUSY).filter(function (i) { return seen($(i)); }).map(function (i) { return BUSY[i]; }), v = $('rwVo'); if (v && v.querySelector('.rec.on')) o.push('กำลังอัดเสียงพากย์'); document.querySelectorAll('[data-rw-busy]').forEach(function (e) { if (seen(e)) o.push(e.dataset.rwBusy || 'กำลังใช้งานอยู่'); }); return o; };
  var NO = /pass|otp|code|pin|token|secret|email|card/i;
  function inputs() { return [].filter.call(document.querySelectorAll('textarea,input:not([type]),input[type=text],[contenteditable=true]'), function (e) { return seen(e) && !NO.test((e.id || '') + (e.name || '') + (e.autocomplete || '')); }); }
  function keyOf(e) { if (e.id) return '#' + e.id; var w = e.closest('[id]'), L = w ? [].slice.call(w.querySelectorAll('textarea,input,[contenteditable=true]')) : []; return w ? '#' + w.id + '|' + L.indexOf(e) : ''; }
  function find(k) { var p = k.split('|'), w = $(p[0].slice(1)); return !w ? null : p[1] == null ? w : w.querySelectorAll('textarea,input,[contenteditable=true]')[+p[1]]; }
  function scr(w) { var b = null, m = 0; [w].concat([].slice.call(w.querySelectorAll('*'))).forEach(function (e) { if (e.scrollTop > m && /auto|scroll/.test(getComputedStyle(e).overflowY)) { m = e.scrollTop; b = e; } }); return m; }
  function save() {
    try {
      var t = document.querySelector('.tab-panel:not(.hidden)'), W = []; OPEN.forEach(function (x) { var e = $(x[0]); if (!seen(e)) return; var o = typeof x[1] === 'function' ? x[1]() : x[1]; if (o) W.push({ i: x[0], f: o[0], a: o[1] || [], s: scr(e) }); }); document.querySelectorAll('[data-rw-resume]').forEach(function (e) { if (!seen(e) || W.some(function (q) { return q.i === e.id; })) return; var a = []; try { a = JSON.parse(e.dataset.rwArgs || '[]'); } catch (er) {} W.push({ i: e.id, f: e.dataset.rwResume, a: a, s: scr(e) }); });
      var D = inputs().map(function (e) { return [keyOf(e), 'value' in e ? e.value : e.textContent]; }).filter(function (x) { return x[0] && x[1] && x[1].trim() && x[1].length < 6000; }), ae = document.activeElement;
      localStorage.setItem(K, JSON.stringify({ ts: Date.now(), v: APP_VERSION, u: state.currentUserId, tab: t ? t.id.replace(/^tab-/, '') : 'home', y: Math.round(scrollY), w: W.slice(0, 5), d: D.slice(0, 12), f: ae && ae !== document.body ? keyOf(ae) : '' })); return true;
    } catch (e) { return false; }
  }
  async function until(f, ms) { var t0 = Date.now(); while (Date.now() - t0 < ms) { try { if (f()) return true; } catch (e) {} await new Promise(function (r) { setTimeout(r, 150); }); } return false; }
  async function restore() {
    var o = null; try { o = JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) {} localStorage.removeItem(K); if (!o || Date.now() - o.ts > 600000) return;
    if (!(await until(function () { return state.currentUserId && state.currentUserId === o.u && !state.loggedOut; }, 15000))) return; var touched = 0, mark = function () { touched = 1; }; ['pointerdown', 'keydown'].forEach(function (n) { document.addEventListener(n, mark, { capture: true, once: true }); }); /* ผู้ใช้เริ่มกดเองแล้ว ไม่แย่งหน้าจอ */
    try { if (o.tab && o.tab !== 'home' && $('tab-' + o.tab)) switchTab(o.tab); } catch (e) {} setTimeout(function () { if (!touched) scrollTo(0, o.y || 0); }, 900); var done = 0;
    for (var i = 0; i < o.w.length && !touched; i++) { var w = o.w[i]; if (seen($(w.i))) { done++; continue; } var ok = await until(function () { return call(w.f, w.a) && true; }, 9000); if (!ok) continue; var up = await until(function () { if (touched || seen($(w.i))) return true; call(w.f, w.a); return seen($(w.i)); }, 9000); if (up && seen($(w.i))) { done++; await new Promise(function (r) { setTimeout(r, 450); }); if (w.s) [].slice.call($(w.i).querySelectorAll('*')).concat($(w.i)).some(function (e) { if (e.scrollHeight > e.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(e).overflowY)) { e.scrollTop = w.s; return e.scrollTop > 0; } return false; }); } }
    var n = 0; for (var j = 0; j < (o.d || []).length; j++) { var d = o.d[j], el = null; await until(function () { el = find(d[0]); return !!el; }, 2500); if (!el || (('value' in el) ? el.value : el.textContent).trim()) continue; if ('value' in el) el.value = d[1]; else el.textContent = d[1]; el.dispatchEvent(new Event('input', { bubbles: true })); n++; }
    if (done || n) showToast('อัปเดตเสร็จแล้ว กลับมาที่เดิมให้ ' + (n ? 'พร้อมข้อความที่พิมพ์ค้าง ' : '') + '✨', 'success');
  }
  setTimeout(restore, 900);

  /* ---------- กันมือลั่น ---------- */
  var dn = null, arm = null, born = new WeakMap(), first = new WeakMap(), WORK = '#rwVo,#rwSongEd,#rwStu,#rwBm,#rwCe,#storyEditorModal,#rwSmM,#memoryModal,[data-rw-work]'; /* หน้าต่างที่ทำงานค้างได้ ต้องแตะสองครั้งเสมอ */
  new MutationObserver(function (L) { L.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1 && n.id) { born.set(n, Date.now()); n.querySelectorAll('textarea,input').forEach(function (i) { first.set(i, i.value); }); } }); }); }).observe(document.body, { childList: true });
  function isBack(t) { if (!t || t === document.body || !t.children.length || /^(BUTTON|A|IMG|VIDEO|CANVAS)$/.test(t.tagName)) return false; if (getComputedStyle(t).position !== 'fixed') return false; var r = t.getBoundingClientRect(); return r.width >= innerWidth * .95 && r.height >= innerHeight * .9; }
  function dirty(w) { return [].some.call(w.querySelectorAll('textarea,input:not([type]),input[type=text],input[type=url]'), function (i) { return i.value.trim() && i.value !== (first.get(i) || '') && !/search|ค้นหา/i.test(i.id + i.placeholder); }); }
  /* แตะพลาดใกล้ขอบหน้าต่าง: ห่างจากแผ่นด้านในไม่เกิน 34px ถือว่าไม่ได้ตั้งใจปิด */
  function near(w, x, y) { return [].some.call(w.children, function (c) { var r = c.getBoundingClientRect(); return r.width > 120 && r.height > 80 && r.width < innerWidth * .99 + 1 && x > r.left - 34 && x < r.right + 34 && y > r.top - 34 && y < r.bottom + 34 && !(r.height >= innerHeight * .98); }); }
  function nudge(w) { var c = [].filter.call(w.children, function (n) { return n.getBoundingClientRect().height > 80; }).pop(); if (c && c.animate) c.animate([{ translate: '0 0' }, { translate: '-7px 0' }, { translate: '6px 0' }, { translate: '-3px 0' }, { translate: '0 0' }], { duration: 260 }); try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} }
  window.addEventListener('pointerdown', function (e) { dn = { t: e.target, x: e.clientX, y: e.clientY }; }, true);
  window.addEventListener('click', function (e) {
    var w = e.target; if (!e.isTrusted && !window.__rwGuardTest) return; if (!isBack(w)) return; var d = dn, stop = function (msg) { e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation(); if (msg) { nudge(w); showToast(msg, 'info'); } };
    if (d && (d.t !== w || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 12)) return stop(); /* ลากออกมาปล่อยนอกหน้าต่าง */
    if (Date.now() - (born.get(w) || 0) < 380) return stop(); if (arm && arm.w === w && Date.now() - arm.t < 3500) { arm = null; return; }
    var work = w.matches(WORK), dy = dirty(w); if (work || dy) { arm = { w: w, t: Date.now() }; return stop(dy ? 'มีข้อความที่ยังไม่ส่ง แตะข้างนอกอีกครั้งเพื่อปิด' : 'แตะข้างนอกอีกครั้งเพื่อปิด'); } if (near(w, e.clientX, e.clientY)) return stop();
  }, true);
  window.rwResume = { save: save, restore: restore, add: function (id, f, a) { OPEN.push([id, [f, a]]); }, busy: BUSY };
})();
