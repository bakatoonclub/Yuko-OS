/* v2.454 แชตกลุ่ม + ปฏิทินแผนงาน + แชตเพื่อนเลื่อนลงล่าสุดเอง — ฝังใน index.html ก่อน </body>
   groupChats/{gid} + /messages + /events • ปฏิทินส่วนตัว users/{uid}/private/cal_<id> */
(function () {
  if (window.__rwGrp) return; window.__rwGrp = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var uid = function () { var C = CU(); return C ? C.user.uid : ''; };
  var myName = function () { var u = (state.users || []).find(function (x) { return x.id === state.currentUserId; }) || {}; return String(u.displayName || u.username || 'ผู้ใช้').slice(0, 40); };
  var me = function () { return (state.users || []).find(function (x) { return x.id === state.currentUserId; }) || {}; };
  var userOf = function (id) { return (state.users || []).find(function (u) { return u && u.cloudUid === id; }); };
  var two = function (n) { return (n < 10 ? '0' : '') + n; };
  var ymd = function (d) { return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate()); };
  var OK = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/(image|video)\/upload\//;
  var denied = function (e) { showToast(e && e.code === 'permission-denied' ? 'ทำไม่ได้: ต้องวางกฎ Firestore ชุดใหม่ก่อน หรือไม่มีสิทธิ์' : 'ทำรายการไม่สำเร็จ ลองใหม่อีกครั้งค่ะ', 'warn'); };
  var FV = function () { return window.firebase && firebase.firestore && firebase.firestore.FieldValue; };

  /* ---------- เลื่อนลงข้อความล่าสุด ---------- */
  function sticky(box) {
    if (!box || box.__st) return; box.__st = 1; var until = 0, near = true;
    var down = function () { box.scrollTop = box.scrollHeight; };
    box.__bottom = function () { until = Date.now() + 2500; near = true; down(); requestAnimationFrame(down); [120, 400, 900, 1800].forEach(function (t) { setTimeout(function () { if (Date.now() < until + 300) down(); }, t); }); };
    box.addEventListener('scroll', function () { near = box.scrollHeight - box.scrollTop - box.clientHeight < 120; });
    box.addEventListener('touchstart', function () { until = 0; }, { passive: true });
    ['load', 'loadedmetadata'].forEach(function (k) { box.addEventListener(k, function () { if (near || Date.now() < until) down(); }, true); });
  }
  var dml = $('dmMessagesList'); sticky(dml);
  if (typeof openPrivateChat === 'function') { var op = openPrivateChat; openPrivateChat = function () { var r = op.apply(this, arguments); if (dml) dml.__bottom(); return r; }; }

  var css = document.createElement('style'); css.id = 'rwGrpCss'; css.textContent =
    '#rwGrpBox{border-radius:22px;padding:14px;background:radial-gradient(300px 120px at 100% 0,rgba(167,139,250,.28),transparent 70%),#171a2a;border:1px solid rgba(167,139,250,.3);color:#fff}#rwGrpBox .hd{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}' +
    '.gbt{display:inline-flex;align-items:center;justify-content:center;gap:5px;min-height:38px;padding:0 14px;border-radius:99px;font-size:12px;font-weight:800;color:#fff;background:rgba(255,255,255,.1);cursor:pointer}.gbt.pri{background:linear-gradient(135deg,#6366f1,#a855f7)}.gbt.bad{background:#7f1d1d}' +
    '.grow{display:flex;gap:10px;align-items:center;width:100%;text-align:left;margin-top:8px;padding:9px;border-radius:16px;background:rgba(255,255,255,.05)}.grow .ic{flex:none;width:44px;height:44px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:23px;background:linear-gradient(135deg,rgba(99,102,241,.6),rgba(236,72,153,.5))}.grow .tx{flex:1;min-width:0}.grow b{display:block;font-size:13px}.grow small{display:block;font-size:11px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.gfull{position:fixed;inset:0;z-index:9400;background:#0d0f18;color:#fff;display:flex;flex-direction:column}.gfull .top{display:flex;gap:8px;align-items:center;padding:max(env(safe-area-inset-top),10px) 12px 10px;border-bottom:1px solid rgba(255,255,255,.1)}.gfull .body{flex:1;overflow-y:auto;padding:10px 12px;width:100%;max-width:760px;margin:0 auto}.gfull .ft{display:flex;gap:6px;align-items:center;padding:8px 10px max(env(safe-area-inset-bottom),8px);width:100%;max-width:760px;margin:0 auto}' +
    '.gfull .ft input[type=text]{flex:1;min-width:0;height:42px;border-radius:99px;padding:0 14px;background:rgba(255,255,255,.1);color:#fff;font-size:16px;border:0}.gm{margin-top:8px;max-width:84%}.gm.me{margin-left:auto;text-align:right}.gm .nm{font-size:10.5px;color:#c7d2fe;margin:0 4px 2px}.gm .bb{display:inline-block;text-align:left;padding:8px 12px;border-radius:17px;background:rgba(255,255,255,.1);font-size:14px;white-space:pre-wrap;word-break:break-word}.gm.me .bb{background:linear-gradient(135deg,#6366f1,#8b5cf6)}.gm small{display:block;font-size:9.5px;color:#64748b;margin:2px 4px 0}' +
    '.gsh{position:fixed;inset:0;z-index:9500;background:rgba(2,6,23,.75);display:flex;align-items:flex-end;justify-content:center}@media(min-width:640px){.gsh{align-items:center}}.gsh .sh{width:100%;max-width:500px;max-height:90dvh;overflow-y:auto;background:#1b1c26;color:#fff;border-radius:24px 24px 0 0;padding:14px 14px max(env(safe-area-inset-bottom),18px)}@media(min-width:640px){.gsh .sh{border-radius:24px}}' +
    '.gsh input[type=text],.gsh input[type=date],.gsh input[type=time],.gsh textarea{width:100%;background:#111320;border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:9px 12px;font-size:16px;color:#fff;margin-top:8px;color-scheme:dark}' +
    '.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin-top:8px;text-align:center}.cal i{font-style:normal;font-size:10px;color:#94a3b8;font-weight:800}.cal button{aspect-ratio:1;border-radius:12px;font-size:12.5px;font-weight:700;background:rgba(255,255,255,.04);position:relative;color:#fff}.cal button.td{border:1px solid #38bdf8}.cal button.on{background:linear-gradient(135deg,#6366f1,#a855f7)}.cal button.ev:after{content:"";position:absolute;left:50%;bottom:4px;width:6px;height:6px;margin-left:-3px;border-radius:99px;background:#fbbf24}.cev{margin-top:8px;padding:10px 12px;border-radius:16px;background:rgba(255,255,255,.06);border-left:4px solid #a78bfa;font-size:12.5px}';
  document.head.appendChild(css);


  /* เพื่อนอ่านแล้ว → เสียง "ปิ๊ง" + ป้าย (รวมหลายข้อความเป็นครั้งเดียว) */
  var lastPing = 0, AC = null;
  window.rwReadPing = function (peer, msg) {
    if (document.hidden || Date.now() - (msg.ts || 0) > 86400000 || Date.now() - lastPing < 4000) return; lastPing = Date.now();
    try {
      if (!window.__rwMute) { var A = window.AudioContext || window.webkitAudioContext; if (A) { AC = AC || new A(); if (AC.state === 'suspended') AC.resume(); var t = AC.currentTime + 0.01; [1175, 1568].forEach(function (f, i) { var o = AC.createOscillator(), g = AC.createGain(), at = t + i * 0.09; o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.07, at + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.22); o.connect(g); g.connect(AC.destination); o.start(at); o.stop(at + 0.25); }); } }
      var n = (peer && (peer.displayName || peer.username)) || 'เพื่อน';
      var el = document.createElement('div'); el.textContent = '👀 ' + n + ' อ่านแล้ว';
      el.style.cssText = 'position:fixed;z-index:9850;left:50%;top:calc(env(safe-area-inset-top,0px) + 64px);translate:-50% 0;padding:7px 14px;border-radius:99px;background:rgba(56,189,248,.95);color:#04121f;font-size:12.5px;font-weight:900;box-shadow:0 8px 20px rgba(0,0,0,.4);pointer-events:none';
      document.body.appendChild(el); if (el.animate) el.animate([{ opacity: 0, scale: '.6' }, { opacity: 1, scale: '1.06', offset: 0.12 }, { opacity: 1, scale: '1', offset: 0.85 }, { opacity: 0, scale: '.9' }], { duration: 2200 }); setTimeout(function () { el.remove(); }, 2200);
    } catch (e) {}
  };

  var groups = [], unG = null, unUid = '';
  function listen() {
    var C = CU(); if (!C || unUid === C.user.uid) return; unUid = C.user.uid; if (unG) { try { unG(); } catch (e) {} }
    unG = C.db.collection('groupChats').where('mem', 'array-contains', C.user.uid).onSnapshot(function (s) {
      var seen = {}; try { seen = JSON.parse(localStorage.getItem('rw_gc_seen') || '{}'); } catch (e) {}
      groups = s.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }).sort(function (a, b) { return (b.lastTs || b.ts) - (a.lastTs || a.ts); });
      groups.forEach(function (g) { if (g.lastTs && g.lastFrom !== uid() && g.lastTs > (seen[g.id] || 0) && Date.now() - g.lastTs < 120000 && (!open || open.id !== g.id) && window.rwUiNotice) window.rwUiNotice({ key: 'gc' + g.id + g.lastTs, kind: 'tag', title: g.ic + ' ' + g.name, body: g.lastText || 'ข้อความใหม่', action: function () { openGroup(g.id); } }); });
      drawBox();
    }, function () { unUid = ''; });
  }
  function drawBox() {
    var tab = $('tab-friends-chat'); if (!tab) return; var box = $('rwGrpBox');
    if (!box) { box = document.createElement('div'); box.id = 'rwGrpBox'; tab.insertBefore(box, tab.children[1] || null); box.addEventListener('click', function (e) { var b = e.target.closest('[data-g]'); if (!b) return; if (b.dataset.g === 'new') create(); else if (b.dataset.g === 'cal') calendar(null); else openGroup(b.dataset.g); }); }
    var h = '<div class="hd"><b style="font-size:15px">👥 กลุ่มแชต</b><span style="display:flex;gap:6px"><button type="button" class="gbt" data-g="cal">📅 ปฏิทิน</button><button type="button" class="gbt pri" data-g="new">＋ สร้างกลุ่ม</button></span></div>' +
      (groups.length ? groups.map(function (g) { return '<button type="button" class="grow" data-g="' + E(g.id) + '"><span class="ic">' + E(g.ic) + '</span><span class="tx"><b>' + E(g.name) + '</b><small>' + E(g.lastText || g.mem.length + ' คน') + '</small></span></button>'; }).join('') : '<p style="font-size:11.5px;color:#94a3b8;margin-top:8px">ยังไม่มีกลุ่ม สร้างกลุ่มแล้วชวนเพื่อนมาคุยและวางแผนด้วยกัน</p>');
    if (box.__h !== h) { box.innerHTML = h; box.__h = h; }
  }

  function sheet(html, onClick) {
    var old = $('rwGSheet'); if (old) old.remove();
    var b = document.createElement('div'); b.className = 'gsh'; b.id = 'rwGSheet'; b.innerHTML = '<div class="sh">' + html + '</div>';
    b.addEventListener('click', function (e) { if (e.target === b || e.target.closest('[data-x]')) return b.remove(); if (onClick) onClick(e, b); });
    document.body.appendChild(b); return b;
  }
  function friends() { return (me().friends || []).map(function (id) { return (state.users || []).find(function (u) { return u.id === id; }); }).filter(function (u) { return u && u.cloudUid; }); }
  function pickRows(list) { return list.length ? list.map(function (u) { return '<label class="grow" style="cursor:pointer"><input type="checkbox" value="' + E(u.cloudUid) + '" style="width:20px;height:20px"><span class="tx"><b>' + E(u.displayName || u.username) + '</b></span></label>'; }).join('') : '<p style="font-size:12px;color:#94a3b8;margin-top:10px">ยังไม่มีเพื่อนที่เชื่อม Cloud ให้เชิญ</p>'; }
  async function invite(gid, ids) { var fail = 0; for (var i = 0; i < ids.length; i++) { try { await CU().db.collection('groupChats').doc(gid).update({ mem: FV().arrayUnion(ids[i]) }); } catch (e) { fail++; } } if (fail) showToast('เชิญไม่ได้ ' + fail + ' คน (ต้องเป็นเพื่อนกันบน Cloud)', 'warn'); }
  function create() {
    if (!CU()) return showToast('เข้าสู่ระบบ Cloud ก่อนค่ะ', 'warn');
    var ic = '💜';
    var el = sheet('<b style="font-size:16px">＋ สร้างกลุ่มแชต</b><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">' + ['💜', '🔥', '🎮', '🎵', '🍜', '📚', '✈️', '🐾'].map(function (x) { return '<button type="button" class="gbt' + (x === ic ? ' pri' : '') + '" data-ic="' + x + '">' + x + '</button>'; }).join('') + '</div><input type="text" maxlength="30" placeholder="ชื่อกลุ่ม"><div style="font-size:12px;font-weight:800;margin-top:10px">เชิญเพื่อน</div>' + pickRows(friends()) + '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px"><button type="button" class="gbt" data-x>ยกเลิก</button><button type="button" class="gbt pri" data-ok>สร้างกลุ่ม</button></div>', async function (e) {
      var i = e.target.closest('[data-ic]'); if (i) { ic = i.dataset.ic; el.querySelectorAll('[data-ic]').forEach(function (b) { b.classList.toggle('pri', b === i); }); return; }
      var ok = e.target.closest('[data-ok]'); if (!ok) return; var name = el.querySelector('input[type=text]').value.trim(); if (name.length < 2) return showToast('ตั้งชื่อกลุ่มอย่างน้อย 2 ตัวอักษรค่ะ', 'warn'); ok.disabled = true;
      var ids = Array.from(el.querySelectorAll('input:checked')).map(function (c) { return c.value; }).slice(0, 29);
      try { var ref = CU().db.collection('groupChats').doc(); await ref.set({ name: name, ic: ic, owner: uid(), mem: [uid()], ts: Date.now() }); await invite(ref.id, ids); el.remove(); openGroup(ref.id, { id: ref.id, name: name, ic: ic, owner: uid(), mem: [uid()].concat(ids) }); }
      catch (err) { ok.disabled = false; denied(err); }
    });
  }

  var open = null;
  function closeGroup() { if (!open) return; try { open.un && open.un(); } catch (e) {} open.el.remove(); open = null; }
  function openGroup(gid, g0) {
    var g = groups.find(function (x) { return x.id === gid; }) || g0; if (!g || !CU()) return; closeGroup();
    var el = document.createElement('div'); el.className = 'gfull'; el.innerHTML = '<div class="top"><button type="button" class="gbt" data-a="back">‹</button><button type="button" data-a="info" style="flex:1;min-width:0;text-align:left;color:#fff"><b style="display:block;font-size:15px">' + E(g.ic) + ' ' + E(g.name) + '</b><small style="color:#94a3b8">' + g.mem.length + ' คน • แตะดูสมาชิก</small></button><button type="button" class="gbt" data-a="cal">📅 แผนงาน</button></div><div class="body" data-list><p style="text-align:center;color:#94a3b8;font-size:12px;margin-top:30px">กำลังโหลด…</p></div><div class="ft"><button type="button" class="gbt" data-a="img" aria-label="ส่งรูป">📷</button><button type="button" class="gbt" data-a="mic" aria-label="อัดเสียง">🎤</button><input type="file" accept="image/*" style="display:none"><input type="text" maxlength="1000" placeholder="พิมพ์ข้อความ…"><button type="button" class="gbt pri" data-a="send">➤</button></div>';
    document.body.appendChild(el); var list = el.querySelector('[data-list]'); sticky(list); list.__bottom();
    open = { id: gid, el: el, g: g, un: null };
    var col = CU().db.collection('groupChats').doc(gid);
    open.un = col.collection('messages').orderBy('ts', 'desc').limit(80).onSnapshot(function (s) {
      var rows = s.docs.map(function (d) { return d.data(); }).reverse();
      list.innerHTML = rows.length ? rows.map(function (m) {
        var mine = m.from === uid(), u = userOf(m.from), body = E(m.text || '');
        if (m.murl && OK.test(m.murl)) body += m.mkind === 'audio' ? ((window.rwAudio && window.rwAudio.bubble(m.murl, m.dur, m.peaks)) || '') : '<img class="wcm-img" src="' + E(m.murl) + '" data-wcimg="' + E(m.murl) + '" alt="">';
        return '<div class="gm' + (mine ? ' me' : '') + '">' + (mine ? '' : '<div class="nm">' + E((u && u.displayName) || m.fn) + '</div>') + '<div class="bb">' + body + '</div><small>' + new Date(m.ts).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }) + '</small></div>';
      }).join('') : '<p style="text-align:center;color:#94a3b8;font-size:12px;margin-top:30px">ทักทายกลุ่มกันเลย 👋</p>';
      list.__bottom();
      try { var seen = JSON.parse(localStorage.getItem('rw_gc_seen') || '{}'); seen[gid] = Date.now(); localStorage.setItem('rw_gc_seen', JSON.stringify(seen)); } catch (e) {}
    }, function (e) { list.innerHTML = '<p style="text-align:center;color:#fca5a5;font-size:12px">โหลดไม่ได้</p>'; denied(e); });
    var inp = el.querySelector('input[type=text]'), file = el.querySelector('input[type=file]');
    async function send(extra, text) {
      var body = Object.assign({ from: uid(), fn: myName(), text: String(text || '').slice(0, 1000), ts: Date.now() }, extra || {});
      await col.collection('messages').add(body);
      col.update({ lastTs: body.ts, lastFrom: body.from, lastText: (body.fn + ': ' + (body.text || (body.mkind === 'audio' ? '🎤 ข้อความเสียง' : '📷 รูปภาพ'))).slice(0, 80) }).catch(function () {});
    }
    function sendText() { var t = inp.value.trim(); if (!t) return; inp.value = ''; send(null, t).catch(function (e) { inp.value = t; denied(e); }); }
    async function sendFile(kind, blob, dur, peaks) {
      try { showToast('กำลังส่ง…', 'info'); var rt = kind === 'image' ? 'image' : 'video', pid = await cldUploadRaw(blob, rt, 'yuko/chat/' + uid(), 'chat,u_' + uid()), base = 'https://res.cloudinary.com/' + CLD_CLOUD + '/' + rt + '/upload/';
        var x = { murl: kind === 'image' ? base + 'q_auto,f_auto,w_1280,c_limit/' + pid : base + 'f_mp3/' + pid + '.mp3', mkind: kind }; if (kind === 'audio') { x.dur = Math.round(dur || 0); x.peaks = peaks || ''; } await send(x, ''); }
      catch (e) { denied(e); }
    }
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) sendText(); });
    file.addEventListener('change', async function () { var f = file.files && file.files[0]; file.value = ''; if (!f) return; try { var c = await compressImageToMedia(f, 1280, 0.8); sendFile('image', await (await fetch(c.dataUrl)).blob()); } catch (e) { showToast('อ่านรูปไม่สำเร็จค่ะ', 'warn'); } });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-a]'); if (!b) return; var a = b.dataset.a;
      if (a === 'back') closeGroup(); else if (a === 'send') sendText(); else if (a === 'img') file.click();
      else if (a === 'mic') { if (window.rwAudio) window.rwAudio.record(el.querySelector('.ft'), function (blob, peaks, dur) { sendFile('audio', blob, dur, peaks); }); }
      else if (a === 'cal') calendar(open.g); else if (a === 'info') info();
    });
  }
  function info() {
    var g = groups.find(function (x) { return x.id === open.id; }) || open.g, own = g.owner === uid();
    var rows = g.mem.map(function (id) { var u = userOf(id); return '<div class="grow"><span class="tx"><b>' + E(id === uid() ? myName() + ' (คุณ)' : (u && u.displayName) || 'สมาชิก') + (id === g.owner ? ' 👑' : '') + '</b></span>' + (own && id !== uid() ? '<button type="button" class="gbt bad" data-rm="' + E(id) + '">เอาออก</button>' : '') + '</div>'; }).join('');
    var add = own ? friends().filter(function (u) { return g.mem.indexOf(u.cloudUid) < 0; }) : [];
    var el = sheet('<b style="font-size:16px">' + E(g.ic) + ' ' + E(g.name) + '</b>' + rows + (add.length ? '<div style="font-size:12px;font-weight:800;margin-top:12px">เชิญเพิ่ม</div>' + pickRows(add) + '<button type="button" class="gbt pri" data-add style="width:100%;margin-top:8px">เชิญ</button>' : '') + '<div style="display:flex;gap:8px;margin-top:12px"><button type="button" class="gbt bad" data-leave style="flex:1">' + (own ? 'ลบกลุ่ม' : 'ออกจากกลุ่ม') + '</button><button type="button" class="gbt" data-x style="flex:1">ปิด</button></div>', async function (e) {
      try {
        var ref = CU().db.collection('groupChats').doc(g.id), rm = e.target.closest('[data-rm]');
        if (rm) { await ref.update({ mem: FV().arrayRemove(rm.dataset.rm) }); el.remove(); return; }
        if (e.target.closest('[data-add]')) { await invite(g.id, Array.from(el.querySelectorAll('input:checked')).map(function (c) { return c.value; })); el.remove(); return; }
        if (e.target.closest('[data-leave]')) { if (!(await yukoConfirm(own ? 'ลบกลุ่มนี้สำหรับทุกคนใช่ไหมคะ?' : 'ออกจากกลุ่มนี้ใช่ไหมคะ?', own ? 'ลบกลุ่ม' : 'ออก'))) return; if (own) await ref.delete(); else await ref.update({ mem: FV().arrayRemove(uid()) }); el.remove(); closeGroup(); }
      } catch (err) { denied(err); }
    });
  }

  /* ---------- ปฏิทิน ---------- */
  async function loadEvents(g) {
    var C = CU(); if (!C) return [];
    if (g) { var s = await C.db.collection('groupChats').doc(g.id).collection('events').limit(200).get(); return s.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }); }
    var p = await C.db.collection('users').doc(C.user.uid).collection('private').get();
    return p.docs.filter(function (d) { return d.id.indexOf('cal_') === 0; }).map(function (d) { return Object.assign({ id: d.id }, d.data()); });
  }
  function evRef(g, id) { var C = CU(); if (g) { var c = C.db.collection('groupChats').doc(g.id).collection('events'); return id ? c.doc(id) : c.doc(); } var p = C.db.collection('users').doc(C.user.uid).collection('private'); return p.doc(id || 'cal_' + Date.now()); }
  async function calendar(g) {
    if (!CU()) return showToast('เข้าสู่ระบบ Cloud ก่อนค่ะ', 'warn');
    var events = []; try { events = await loadEvents(g); } catch (e) { return denied(e); }
    var today = new Date(), view = new Date(today.getFullYear(), today.getMonth(), 1), sel = ymd(today), adding = false;
    var el = sheet('', async function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.dataset.m) { view = new Date(view.getFullYear(), view.getMonth() + Number(t.dataset.m), 1); draw(); }
      else if (t.dataset.d) { sel = t.dataset.d; adding = false; draw(); }
      else if (t.hasAttribute('data-new')) { adding = true; draw(); }
      else if (t.hasAttribute('data-save')) {
        var v = function (k) { return el.querySelector('[data-f="' + k + '"]').value.trim(); };
        if (!v('title')) return showToast('ใส่ชื่อแผนงานก่อนค่ะ', 'warn'); t.disabled = true;
        var d = { title: v('title').slice(0, 80), date: v('date') || sel, time: v('time'), note: v('note').slice(0, 300), by: uid(), byName: myName(), ts: Date.now() }; if (g) d.going = {};
        try { var ref = evRef(g); await ref.set(d); events.push(Object.assign({ id: ref.id }, d)); sel = d.date; view = new Date(Number(sel.slice(0, 4)), Number(sel.slice(5, 7)) - 1, 1); adding = false; draw(); showToast('เพิ่มแผนงานแล้ว', 'success'); } catch (err) { t.disabled = false; denied(err); }
      } else if (t.dataset.del) { try { await evRef(g, t.dataset.del).delete(); events = events.filter(function (x) { return x.id !== t.dataset.del; }); draw(); } catch (err) { denied(err); } }
      else if (t.dataset.go) { var x = events.find(function (q) { return q.id === t.dataset.id; }); if (!x) return; var yes = t.dataset.go === '1', patch = {}; patch['going.' + uid()] = yes; try { await evRef(g, x.id).update(patch); x.going = x.going || {}; x.going[uid()] = yes; draw(); } catch (err) { denied(err); } }
    });
    function draw() {
      var y = view.getFullYear(), m = view.getMonth(), first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate(), has = {}; events.forEach(function (x) { has[x.date] = 1; });
      var grid = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'].map(function (d) { return '<i>' + d + '</i>'; }).join(''); for (var i = 0; i < first; i++) grid += '<span></span>';
      for (var d = 1; d <= days; d++) { var k = y + '-' + two(m + 1) + '-' + two(d); grid += '<button type="button" data-d="' + k + '" class="' + (k === sel ? 'on ' : '') + (k === ymd(today) ? 'td ' : '') + (has[k] ? 'ev' : '') + '">' + d + '</button>'; }
      var list = events.filter(function (x) { return x.date === sel; }).sort(function (a, b) { return String(a.time).localeCompare(String(b.time)); });
      el.querySelector('.sh').innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:16px">📅 ' + (g ? 'แผนงาน ' + E(g.name) : 'ปฏิทินของฉัน') + '</b><button type="button" class="gbt" data-x>✕</button></div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px"><button type="button" class="gbt" data-m="-1">‹</button><b>' + ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'][m] + ' ' + (y + 543) + '</b><button type="button" class="gbt" data-m="1">›</button></div><div class="cal">' + grid + '</div>' +
        (list.length ? list.map(function (x) { var go = x.going || {}, yes = Object.keys(go).filter(function (k) { return go[k]; }).length, mine = x.by === uid() || (g && g.owner === uid()); return '<div class="cev"><b>' + (x.time ? E(x.time) + ' • ' : '') + E(x.title) + '</b>' + (x.note ? '<div style="color:#cbd5e1;margin-top:2px;white-space:pre-wrap">' + E(x.note) + '</div>' : '') + (g ? '<div style="margin-top:6px;display:flex;gap:6px;align-items:center;flex-wrap:wrap"><button type="button" class="gbt' + (go[uid()] === true ? ' pri' : '') + '" data-go="1" data-id="' + E(x.id) + '">ไป</button><button type="button" class="gbt' + (go[uid()] === false ? ' bad' : '') + '" data-go="0" data-id="' + E(x.id) + '">ไม่ไป</button><small style="color:#94a3b8">ไป ' + yes + ' คน • โดย ' + E(x.byName) + '</small></div>' : '') + (mine ? '<button type="button" class="gbt" data-del="' + E(x.id) + '" style="margin-top:6px">🗑️ ลบ</button>' : '') + '</div>'; }).join('') : '<p style="text-align:center;color:#94a3b8;font-size:12px;margin-top:12px">วันนี้ยังไม่มีแผนงาน</p>') +
        (adding ? '<input type="text" data-f="title" maxlength="80" placeholder="ชื่อแผนงาน"><div style="display:flex;gap:8px"><input type="date" data-f="date" value="' + sel + '"><input type="time" data-f="time"></div><textarea data-f="note" rows="2" maxlength="300" placeholder="รายละเอียด"></textarea><button type="button" class="gbt pri" data-save style="width:100%;margin-top:8px">บันทึกแผนงาน</button>' : '<button type="button" class="gbt pri" data-new style="width:100%;margin-top:12px">＋ เพิ่มแผนงานวันนี้</button>');
    }
    draw();
  }
  window.rwCalendar = function () { calendar(null); };

  /* เตือนแผนงานของฉัน/กลุ่ม ภายใน 1 ชั่วโมง (ขณะเปิดแอป ครั้งเดียวต่อรายการ) */
  var lastRem = 0;
  async function remind() {
    if (!CU() || document.hidden || Date.now() - lastRem < 10 * 60000) return; lastRem = Date.now();
    try {
      var all = await loadEvents(null); for (var i = 0; i < Math.min(groups.length, 8); i++) { try { (await loadEvents(groups[i])).forEach(function (x) { if (!x.going || x.going[uid()] !== false) all.push(x); }); } catch (e) {} }
      var now = Date.now(); all.forEach(function (x) { if (!x.time) return; var at = new Date(x.date + 'T' + x.time + ':00').getTime(); if (at > now && at - now < 3600000 && window.rwSeen) window.rwSeen.once('cal:' + x.id, function () { window.rwUiNotice && window.rwUiNotice({ key: 'cal' + x.id, kind: 'tag', title: '⏰ อีก ' + Math.max(1, Math.round((at - now) / 60000)) + ' นาที: ' + x.title, body: x.time + (x.note ? ' • ' + x.note : ''), hold: 8000 }); }); });
    } catch (e) {}
  }
  setInterval(function () { try { listen(); drawBox(); remind(); } catch (e) {} }, 4000); setTimeout(drawBox, 800);
})();
