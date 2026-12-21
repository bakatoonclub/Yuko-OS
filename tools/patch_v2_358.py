import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.357.0';","const APP_VERSION = '2.358.0';")
rep("{ v: '2.357.0'", "{ v: '2.358.0', date: '2026-12-21', pub: ['💬 แชตปาร์ตี้ (ใหม่!): ในเมนู 👥 ปาร์ตี้ มีแท็บ “💬 แชต” ห้องรวมคุยกันได้ทุกคนในตี้ ข้อความแสดงชื่อ เวลา ของเราชิดขวา ของเพื่อนชิดซ้าย มีเสียงและแจ้งเตือนเมื่อมีข้อความใหม่ตอนไม่ได้เปิดห้อง และเลขจำนวนข้อความที่ยังไม่อ่านบนแท็บและการ์ดเมนู','🎙️ ไมค์กดค้างพูดจะตามมาในขั้นถัดไป'], dev: ['parties/{pid}/messages/{mid} {from,fn,text≤500,ts} — กฎ Firestore: สมาชิกอ่าน/เขียน (get parties.mem), ลบของตัวเองได้, แก้ไม่ได้ + rules test','listener orderBy ts desc limit 50 ผูกกับ P.id; ครอบ body/footer/act ของ IIFE ปาร์ตี้ (tab mem/chat)'], items: [] },\n      { v: '2.357.0'")
rep("(P ? P.mem : []).forEach(petLoad); redraw(); }, function () { lsUid = ''; });","(P ? P.mem : []).forEach(petLoad); try { msgListen(); } catch (e) {} redraw(); }, function () { lsUid = ''; });")
rep("      window.rwPartyOpen = open; window.rwPartyMine","""      /* ===== v2.358 แชตปาร์ตี้ ===== */
      let M = [], UM = null, mpid = '', mInit = false, tab = 'mem', lastSend = 0;
      const seenK = function () { return 'rw_pchat_seen_' + (P ? P.id : ''); };
      const seenTs = function () { try { return parseInt(localStorage.getItem(seenK()) || '0', 10) || 0; } catch (e) { return 0; } };
      const markSeen = function () { try { if (P && M.length) localStorage.setItem(seenK(), String(M[M.length - 1].ts)); } catch (e) {} badge(); };
      const unread = function () { const me = (CU() || {}).user && CU().user.uid, st = seenTs(); return P ? M.filter(function (m) { return m.ts > st && m.from !== me; }).length : 0; };
      const chatOn = function () { return !!(win && document.body.contains(win.el) && tab === 'chat'); };
      function badge() { try { const n = unread(), c = document.getElementById('rwPtCard'); if (c) { let d = c.querySelector('.rwPtB'); if (n && !d) { d = document.createElement('span'); d.className = 'rwPtB'; d.style.cssText = 'margin-left:auto;min-width:20px;height:20px;border-radius:99px;background:#ef4444;color:#fff;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;padding:0 5px'; c.appendChild(d); } if (d) { if (n) d.textContent = n > 99 ? '99+' : n; else d.remove(); } } const t = win && win.el.querySelector('[data-pt="tab"][data-v="chat"]'); if (t) t.textContent = '💬 แชต' + (n && tab !== 'chat' ? ' (' + n + ')' : ''); } catch (e) {} }
      function msgListen() {
        const C = CU(); if (!C) return; if (!P) { try { UM && UM(); } catch (e) {} UM = null; mpid = ''; M = []; badge(); return; } if (P.id === mpid) return; mpid = P.id; try { UM && UM(); } catch (e) {} M = []; mInit = false; const me = C.user.uid, pid = P.id;
        UM = C.db.collection('parties').doc(pid).collection('messages').orderBy('ts', 'desc').limit(50).onSnapshot(function (sn) {
          const prev = M; M = sn.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }).reverse();
          if (mInit) { const fresh = M.filter(function (m) { return m.from !== me && !prev.some(function (p) { return p.id === m.id; }); }); if (fresh.length && !chatOn()) { const f = fresh[fresh.length - 1]; try { showToast('💬 ' + f.fn + ': ' + String(f.text).slice(0, 40), 'info'); window.rwMagic.sfx.bloop(); } catch (e) {} } else if (fresh.length) { try { window.rwMagic.sfx.bloop(); } catch (e) {} } }
          mInit = true; if (chatOn()) { markSeen(); chatPaint(); } else badge();
        }, function () { mpid = ''; });
      }
      const hm = function (ts) { const t = new Date(ts); return String(t.getHours()).padStart(2, '0') + ':' + String(t.getMinutes()).padStart(2, '0'); };
      function chatList() {
        const me = (CU() || {}).user && CU().user.uid;
        return M.length ? M.map(function (m) { const mine = m.from === me, u = uOf(m.from); return '<div style="display:flex;gap:6px;margin-top:8px;' + (mine ? 'flex-direction:row-reverse' : '') + '">' + (mine ? '' : '<img src="' + esc((u && u.avatar) || 'icons/icon-192.png') + '" style="width:28px;height:28px;border-radius:50%;object-fit:cover;flex:none;align-self:flex-end">') + '<div style="max-width:78%;' + (mine ? 'text-align:right' : '') + '">' + (mine ? '' : '<div style="font-size:11px;color:#a5b4fc;font-weight:700;margin:0 0 2px 4px">' + esc(m.fn) + (P && m.from === P.lead ? ' 👑' : '') + '</div>') + '<div style="display:inline-block;text-align:left;padding:8px 12px;border-radius:16px;' + (mine ? 'background:linear-gradient(135deg,#7c3aed,#db2777);border-bottom-right-radius:4px' : 'background:rgba(255,255,255,.1);border-bottom-left-radius:4px') + ';font-size:13.5px;line-height:1.45;white-space:pre-wrap;word-break:break-word">' + esc(m.text) + '</div><div style="font-size:10px;color:#64748b;margin:2px 4px 0">' + hm(m.ts) + '</div></div></div>'; }).join('') : '<div style="text-align:center;color:#94a3b8;font-size:12.5px;padding:26px 0">ยังไม่มีข้อความ ทักทายเพื่อนในตี้ได้เลย 👋</div>';
      }
      function chatPaint() { try { const l = win && win.el.querySelector('#ptList'); if (!l) return; const near = l.scrollHeight - l.scrollTop - l.clientHeight < 80; l.innerHTML = chatList(); if (near || !l.__init) { l.scrollTop = l.scrollHeight; l.__init = 1; } } catch (e) {} }
      async function sendMsg() {
        const C = CU(); if (!C || !P) return; const inp = win && win.el.querySelector('#ptMsg'); if (!inp) return; const t = inp.value.trim(); if (!t) return; if (Date.now() - lastSend < 500) return; lastSend = Date.now(); inp.value = '';
        try { await C.db.collection('parties').doc(P.id).collection('messages').add({ from: C.user.uid, fn: meName(), text: t.slice(0, 500), ts: Date.now() }); try { window.rwMagic.sfx.bloop(); } catch (e) {} } catch (e) { inp.value = t; showToast('ส่งข้อความไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่ก่อน)', 'warn'); }
      }
      const body0 = body, footer0 = footer, act0 = act;
      const tabsHtml = function () { const n = unread(); return '<div style="display:flex;gap:6px;margin:2px 0 8px"><button type="button" data-pt="tab" data-v="mem" style="flex:1;padding:8px;border-radius:12px;font-weight:800;font-size:12.5px;background:' + (tab === 'mem' ? 'rgba(167,139,250,.4)' : 'rgba(255,255,255,.07)') + '">👥 สมาชิก</button><button type="button" data-pt="tab" data-v="chat" style="flex:1;padding:8px;border-radius:12px;font-weight:800;font-size:12.5px;background:' + (tab === 'chat' ? 'rgba(167,139,250,.4)' : 'rgba(255,255,255,.07)') + '">💬 แชต' + (n && tab !== 'chat' ? ' (' + n + ')' : '') + '</button></div>'; };
      body = function () { if (!P) return body0(); if (tab === 'chat') return tabsHtml() + '<div id="ptList" style="height:44vh;max-height:380px;overflow-y:auto;overscroll-behavior:contain;padding:2px 2px 6px;scroll-behavior:smooth">' + chatList() + '</div>'; return tabsHtml() + body0(); };
      footer = function () { if (!P) return footer0(); if (tab === 'chat') return '<div style="display:flex;gap:8px;width:100%"><input id="ptMsg" maxlength="500" autocomplete="off" placeholder="พิมพ์ข้อความถึงเพื่อนในตี้…" style="flex:1;min-width:0;padding:11px 14px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:14px;outline:none"><button type="button" class="rw-slime" data-pt="sendm" style="flex:none;padding:0 18px;border-radius:999px;font-weight:800">ส่ง</button></div>'; return footer0(); };
      act = function (k, el) { if (k === 'tab') { tab = el.getAttribute('data-v'); if (tab === 'chat') markSeen(); redraw(); if (tab === 'chat') { const l = win && win.el.querySelector('#ptList'); if (l) { l.scrollTop = l.scrollHeight; l.__init = 1; } setTimeout(function () { const i = win && win.el.querySelector('#ptMsg'); if (i) i.focus(); }, 60); } return; } if (k === 'sendm') { sendMsg(); return; } return act0(k, el); };
      const open0 = open; open = function () { tab = 'mem'; open0(); try { if (win) win.el.addEventListener('keydown', function (e) { if (e.target && e.target.id === 'ptMsg' && e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); sendMsg(); } }); } catch (e) {} };
      window.rwPartyOpen = open; window.rwPartyMine""")
open(path,'w',encoding='utf-8').write(s)
