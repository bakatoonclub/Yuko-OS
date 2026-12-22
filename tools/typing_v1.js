/* v2.572 "กำลังพิมพ์…" ในแชตส่วนตัว (หน้าแชตและแชตลอย) ทั้งสองฝ่าย: มีข้อความค้างในช่อง = ขึ้น • ลบหมด/ส่งแล้ว/ปิดแชต = หาย • พิมพ์ใหม่ = ขึ้นอีก
   ส่งผ่าน WebSocket ของ Worker (Durable Object) ไม่ใช้โควตา Firestore ส่งแค่ 1/0 ไม่ส่งเนื้อหา • ใช้กับช่องใหม่: rwTyping.bind(inputEl, () => localPeerId, (on) => วาด) • ตรวจ: tools/typing_check.js + tools/room_check.js */
(function () {
  if (window.rwTyping) return;
  var URL0 = 'wss://yuko-media-app.tetsuyatabasa.workers.dev/', R = {}, $ = function (i) { return document.getElementById(i); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.user.getIdToken ? C : null; }, peer = function (id) { return (state.users || []).find(function (u) { return u.id === id; }); };
  /* หนึ่งห้องต่อหนึ่งคู่สนทนา ใช้ร่วมกันได้หลายช่องพิมพ์ */
  function room(uid) {
    if (R[uid]) return R[uid]; var o = { uid: uid, on: 0, mine: 0, want: 1, tries: 0, ws: null, subs: new Set(), inp: new Set() }; R[uid] = o; join(o); return o;
  }
  function set(o, v) { v = v ? 1 : 0; if (o.on === v) return; o.on = v; o.subs.forEach(function (f) { try { f(!!v); } catch (e) {} }); }
  async function join(o) {
    var C = CU(); if (!o.want || o.ws || document.hidden || !C || C.user.uid === o.uid || window.__rwViewAs || o.off) return; var a = C.user.uid, b = o.uid; o.ws = 1; var tok; try { tok = await C.user.getIdToken(); } catch (e) { o.ws = null; return later(o); } if (!o.want) { o.ws = null; return; }
    var w; try { w = new WebSocket(URL0 + '?room=' + (a < b ? a + '_' + b : b + '_' + a), ['rw1', tok]); } catch (e) { o.ws = null; return later(o); } o.ws = w; var opened = 0;
    w.onopen = function () { opened = 1; o.tries = 0; if (o.mine) w.send('1'); clearInterval(o.hb); o.hb = setInterval(function () { if (w.readyState === 1) w.send('p'); }, 45000); };
    w.onmessage = function (e) { if (e.data === '1' || e.data === '0') set(o, e.data === '1'); };
    w.onclose = function () { clearInterval(o.hb); if (o.ws !== w) return; o.ws = null; set(o, 0); if (!opened && ++o.fail > 4) o.off = 1; /* Worker ยังไม่พร้อม: เลิกลอง ไม่รบกวนแชต */ later(o); }; o.fail = o.fail || 0;
  }
  function later(o) { clearTimeout(o.rt); if (o.want && !o.off) o.rt = setTimeout(function () { join(o); }, Math.min(30000, 1500 * Math.pow(2, o.tries++))); }
  function leave(o) { o.want = 0; clearTimeout(o.rt); clearInterval(o.hb); set(o, 0); var w = o.ws; o.ws = null; if (w && w.close) try { w.close(); } catch (e) {} delete R[o.uid]; }
  function tell(o) { var v = [].some.call(Array.from(o.inp), function (b) { return b.typed && b.el.isConnected && b.el.value.trim(); }) ? 1 : 0; if (o.mine === v) return; o.mine = v; if (o.ws && o.ws.readyState === 1) o.ws.send(v ? '1' : '0'); }
  function bind(el, who, draw) {
    if (!el || el.__ty) return; var b = el.__ty = { el: el, who: who, draw: draw, typed: 0, o: null }; el.addEventListener('input', function () { b.typed = 1; if (b.o) tell(b.o); }); B.push(b); sync(b);
  }
  var B = [];
  function sync(b) {
    var id = b.el.isConnected && !document.hidden ? b.who() : '', u = id && peer(id), uid = (u && u.cloudUid) || ''; if (b.uid !== uid) { if (b.o) { b.o.inp.delete(b); b.o.subs.delete(b.draw); tell(b.o); if (!b.o.inp.size) leave(b.o); b.draw(false, null); } b.o = null; b.uid = uid; b.typed = 0; if (uid && CU()) { b.o = room(uid); b.o.inp.add(b); b.o.subs.add(b.draw); b.draw(!!b.o.on, u); } else b.uid = uid && !CU() ? null : uid; }
    else if (b.o) { if (!b.el.value.trim()) b.typed = b.el === document.activeElement ? b.typed : 0; tell(b.o); }
  }
  setInterval(function () { B = B.filter(function (b) { if (b.el.isConnected) return true; sync(b); return false; }); B.forEach(sync); }, 400); document.addEventListener('visibilitychange', function () { B.forEach(sync); });
  /* ---- หน้าแชต ---- */
  var vis = function (e) { return !!e && !e.classList.contains('hidden'); }, dots = '<i></i><i></i><i></i>';
  function chip(before, id) { var c = $(id); if (!c) { c = document.createElement('div'); c.id = id; c.className = 'rwTy'; c.hidden = true; c.setAttribute('aria-live', 'polite'); before.parentNode.insertBefore(c, before); } return c; }
  function paint(c, on, u) { if (u) c.__u = u; u = c.__u; if (on && u) c.innerHTML = '<span class="av">' + (u.avatar ? '<img src="' + escapeHtml(u.avatar) + '" alt="">' : escapeHtml(String(u.displayName || u.username || '?').slice(0, 1))) + '</span><span class="bb">' + dots + '</span><small>' + escapeHtml(u.displayName || u.username) + ' กำลังพิมพ์…</small>'; c.hidden = !on; }
  window.rwTyping = { bind: bind, rooms: function () { return R; }, chip: chip, paint: paint };
  function init() {
    var i = $('dmChatInput'), st = $('dmPeerStatus'), m = $('privateChatModal'); if (i && m) { var c = chip(i.parentNode, 'rwTyDm'), h = document.createElement('div'); h.id = 'rwTySt'; h.hidden = true; h.innerHTML = 'พิมพ์อยู่ <span class="rwTyD">' + dots + '</span>'; if (st) st.insertAdjacentElement('afterend', h);
      bind(i, function () { return vis(m) && typeof activeDmPeerId !== 'undefined' ? activeDmPeerId || '' : ''; }, function (on, u) { var l = $('dmMessagesList'), end = l && l.scrollHeight - l.scrollTop - l.clientHeight < 60; paint(c, on, u); h.hidden = !on; if (st) st.hidden = on; if (on && end) l.scrollTop = l.scrollHeight; }); }
    var f = $('rwflIn'), p = $('rwFlPop'); if (f && p) { var c2 = chip(f.parentNode, 'rwTyFl'); bind(f, function () { var n = $('rwflNm'); return vis(p) && n ? n.getAttribute('data-view-member') || '' : ''; }, function (on, u) { paint(c2, on, u); }); }
  }
  init(); setTimeout(function () { if (!$('rwTyFl')) init(); }, 4000);
  var c = document.createElement('style'); c.id = 'rwTyCss'; c.textContent = '.rwTy{flex:none;display:flex;align-items:center;gap:8px;padding:4px 14px 8px;animation:rwTyI .22s cubic-bezier(.2,1.3,.4,1)}.rwTy[hidden],#rwTySt[hidden],#dmPeerStatus[hidden]{display:none!important}@keyframes rwTyI{from{opacity:0;transform:translateY(10px)}}.rwTy .av{flex:none;display:flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:50%;overflow:hidden;font-size:12px;font-weight:900;color:#fff;background:linear-gradient(135deg,#7c3aed,#db2777)}.rwTy .av img{width:100%;height:100%;object-fit:cover}.rwTy .bb{display:flex;align-items:center;gap:4px;height:30px;padding:0 13px;border-radius:16px 16px 16px 5px;background:rgba(255,255,255,.12)}.rwTy .bb i,.rwTyD i{width:7px;height:7px;border-radius:50%;background:#a5b4fc;animation:rwTyB 1.1s ease-in-out infinite}.rwTy i:nth-child(2),.rwTyD i:nth-child(2){animation-delay:.16s}.rwTy i:nth-child(3),.rwTyD i:nth-child(3){animation-delay:.32s}@keyframes rwTyB{0%,60%,100%{transform:none;opacity:.45}30%{transform:translateY(-5px);opacity:1}}.rwTy small{font-size:12.5px;color:#b8b3d6}#rwTySt{white-space:nowrap;display:flex;align-items:center;gap:5px;font-size:12px;font-weight:700;color:#7dd3fc}.rwTyD{display:inline-flex;gap:3px}.rwTyD i{width:5px;height:5px}'; document.head.appendChild(c);
})();
