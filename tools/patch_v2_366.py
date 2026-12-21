import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.365.0';","const APP_VERSION = '2.366.0';")
rep("{ v: '2.365.0'", "{ v: '2.366.0', date: '2026-12-21', pub: ['🎙️ ปาร์ตี้: เห็นแล้วว่าใครกำลังพูด — มีป้าย “🗣️ ชื่อ กำลังพูด” ลอยขึ้นให้เห็นทุกหน้าจอตอนเพื่อนกดไมค์ • 💬 แชตปาร์ตี้ส่งรูปได้ (ปุ่ม 📷) แตะรูปเพื่อดูใหญ่ • กดรีแอคชัน 👍❤️😂😮 ที่ข้อความได้ (ต้องวางกฎ Firestore ใหม่)'], dev: ['parties/{pid}/talk/{uid} {on,ts} (เขียนตอนกด/ปล่อย PTT + heartbeat 4 วิ, ผู้ฟังตัดทิ้งถ้า ts เก่ากว่า 9 วิ) — ไม่พึ่ง vdo.ninja', 'messages: เพิ่มฟิลด์ img (https ≤400) + rx {uid:up|love|lol|wow} แก้ได้เฉพาะคีย์ของตัวเอง; อัปรูปผ่าน rwCmtUploadMedia', 'rules test เพิ่มเคส img/rx/talk'], items: [] },\n      { v: '2.365.0'")
rep("      function msgListen() {\n        const C = CU(); if (!C) return;","      function msgListen() {\n        const C = CU(); if (!C) return; try { talkListen(); } catch (e) {}")
rep("white-space:pre-wrap;word-break:break-word\">' + esc(m.text) + '</div><div style=\"font-size:10px;color:#64748b;margin:2px 4px 0\">' + hm(m.ts) + '</div></div></div>'",
    "white-space:pre-wrap;word-break:break-word\">' + (m.img ? '<img src=\"' + esc(m.img) + '\" data-pt=\"img\" data-u=\"' + esc(m.img) + '\" loading=\"lazy\" style=\"display:block;max-width:100%;max-height:220px;border-radius:12px;cursor:zoom-in;margin-bottom:' + (m.text && m.text !== '📷 รูปภาพ' ? 6 : 0) + 'px\">' : '') + ((m.img && m.text === '📷 รูปภาพ') ? '' : esc(m.text)) + '</div>' + rxRow(m, me) + '<div style=\"font-size:10px;color:#64748b;margin:2px 4px 0\">' + hm(m.ts) + '</div></div></div>'")
rep("      function chatList() {","""      const RXE = { up: '👍', love: '❤️', lol: '😂', wow: '😮' };
      function rxRow(m, me) {
        const rx = m.rx || {}, cnt = {}; Object.keys(rx).forEach(function (u) { cnt[rx[u]] = (cnt[rx[u]] || 0) + 1; });
        return '<div style="display:flex;gap:4px;margin:3px 2px 0;' + (m.from === me ? 'justify-content:flex-end' : '') + '">' + Object.keys(RXE).map(function (k) { const on = rx[me] === k, n = cnt[k] || 0; return '<button type="button" data-pt="rx" data-m="' + esc(m.id) + '" data-e="' + k + '" style="padding:1px 7px;border-radius:999px;font-size:11px;line-height:1.6;background:' + (on ? 'rgba(167,139,250,.45)' : 'rgba(255,255,255,.06)') + ';border:1px solid ' + (on ? 'rgba(196,181,253,.8)' : 'rgba(255,255,255,.1)') + ';opacity:' + (n || on ? 1 : .55) + '">' + RXE[k] + (n ? ' ' + n : '') + '</button>'; }).join('') + '</div>';
      }
      function chatList() {""")
rep("<div style=\"display:flex;gap:8px;width:100%\"><input id=\"ptMsg\"","<div style=\"display:flex;gap:8px;width:100%\"><button type=\"button\" data-pt=\"pic\" aria-label=\"ส่งรูป\" style=\"flex:none;width:42px;border-radius:999px;background:rgba(255,255,255,.1);font-size:18px\">📷</button><input id=\"ptFile\" type=\"file\" accept=\"image/*\" style=\"display:none\"><input id=\"ptMsg\"")
rep("      act = function (k, el) { if (k === 'tab')","      act = function (k, el) { if (k === 'pic') { const f = win && win.el.querySelector('#ptFile'); if (f) f.click(); return; } if (k === 'rx') { rxToggle(el.getAttribute('data-m'), el.getAttribute('data-e')); return; } if (k === 'img') { try { window.open(el.getAttribute('data-u'), '_blank', 'noopener'); } catch (e) {} return; } if (k === 'tab')")
rep("const open0 = open; open = function () { tab = 'mem'; open0(); try { if (win) win.el.addEventListener(","const open0 = open; open = function () { tab = 'mem'; open0(); try { if (win) win.el.addEventListener('change', function (e) { if (e.target && e.target.id === 'ptFile') sendImg(e.target); }); } catch (e) {} try { if (win) win.el.addEventListener(")
rep("VO.talk = on; clearTimeout(VO.tm); vSend({ mic: on });","VO.talk = on; clearTimeout(VO.tm); vSend({ mic: on }); tkSend(on);")
rep("function vLeave() { clearInterval(VO.t);","function vLeave() { try { tkSend(false); } catch (e) {} clearInterval(VO.t);")
rep("      window.rwPartyOpen = open; window.rwPartyMine = function () { return P; };","""      async function sendImg(inp) {
        const C = CU(); const f = inp.files && inp.files[0]; inp.value = ''; if (!C || !P || !f) return;
        if (String(f.type || '').indexOf('image/') !== 0) { showToast('เลือกรูปภาพเท่านั้นนะ', 'warn'); return; } if (f.size > 25 * 1048576) { showToast('รูปใหญ่เกินไป', 'warn'); return; }
        if (Date.now() - lastSend < 800) return; lastSend = Date.now();
        const u = await window.rwCmtUploadMedia({ file: f, kind: 'image' }); if (!u || String(u).indexOf('https://') !== 0 || String(u).length > 400) { if (u) showToast('ลิงก์รูปยาวเกินไป ลองรูปอื่น', 'warn'); return; }
        try { await C.db.collection('parties').doc(P.id).collection('messages').add({ from: C.user.uid, fn: meName(), text: '📷 รูปภาพ', img: u, ts: Date.now() }); try { window.rwMagic.sfx.bloop(); } catch (e) {} } catch (e) { showToast('ส่งรูปไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่ก่อน)', 'warn'); }
      }
      async function rxToggle(mid, e) {
        const C = CU(); if (!C || !P || !RXE[e]) return; const m = M.find(function (x) { return x.id === mid; }); if (!m) return; const me = C.user.uid, rx = Object.assign({}, m.rx || {});
        if (rx[me] === e) delete rx[me]; else rx[me] = e;
        try { await C.db.collection('parties').doc(P.id).collection('messages').doc(mid).update({ rx: rx }); } catch (er) { showToast('รีแอคชันไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่ก่อน)', 'warn'); }
      }
      /* ===== v2.366 ตัวบอกว่าใครกำลังพูด (Firestore presence, ไม่พึ่ง vdo.ninja) ===== */
      const TK = {}; let tpid = '', tkTm = 0;
      function tkSend(on) {
        try { const C = CU(); if (!C || !P) return; clearInterval(tkTm); const w = function (v) { C.db.collection('parties').doc(P.id).collection('talk').doc(C.user.uid).set({ on: v, ts: Date.now() }).catch(function () {}); }; w(on); if (on) tkTm = setInterval(function () { if (VO.talk) w(true); else clearInterval(tkTm); }, 4000); } catch (e) {}
      }
      function talkListen() {
        const C = CU(); if (!C) return; if (!P) { try { UMo.tk && UMo.tk(); } catch (e) {} UMo.tk = null; tpid = ''; Object.keys(TK).forEach(function (k) { delete TK[k]; }); spkPaint(); return; } if (P.id === tpid) return; tpid = P.id; try { UMo.tk && UMo.tk(); } catch (e) {} Object.keys(TK).forEach(function (k) { delete TK[k]; });
        UMo.tk = C.db.collection('parties').doc(P.id).collection('talk').onSnapshot(function (sn) { sn.docChanges().forEach(function (c) { if (c.type === 'removed') delete TK[c.doc.id]; else TK[c.doc.id] = c.doc.data(); }); spkPaint(); }, function () { tpid = ''; });
      }
      function spkPaint() {
        try {
          const C = CU(), me = C && C.user.uid, now = Date.now(); const names = Object.keys(TK).filter(function (u) { return u !== me && TK[u] && TK[u].on && now - (TK[u].ts || 0) < 9000; }).map(function (u) { const o = uOf(u); return (o && (o.displayName || o.username)) || 'เพื่อน'; });
          let b = document.getElementById('rwPtSpk'); if (!P || !names.length) { if (b) b.style.display = 'none'; return; }
          if (!b) { b = document.createElement('div'); b.id = 'rwPtSpk'; b.style.cssText = 'position:fixed;left:12px;bottom:calc(214px + env(safe-area-inset-bottom));z-index:9400;max-width:min(260px,70vw);padding:7px 12px;border-radius:999px;color:#fff;font-size:12px;font-weight:800;background:linear-gradient(135deg,rgba(16,185,129,.95),rgba(14,165,233,.95));box-shadow:0 0 18px rgba(16,185,129,.7);pointer-events:none;animation:rwSpk 1.1s ease-in-out infinite'; document.body.appendChild(b); if (!document.getElementById('rwSpkCss')) { const st = document.createElement('style'); st.id = 'rwSpkCss'; st.textContent = '@keyframes rwSpk{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}@media(prefers-reduced-motion:reduce){#rwPtSpk{animation:none!important}}'; document.head.appendChild(st); } }
          b.style.display = 'block'; b.textContent = '🗣️ ' + names.slice(0, 3).join(', ') + ' กำลังพูด';
        } catch (e) {}
      }
      setInterval(spkPaint, 2000);
      window.rwPartyOpen = open; window.rwPartyMine = function () { return P; };""")
open(path,'w',encoding='utf-8').write(s)
