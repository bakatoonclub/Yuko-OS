p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
mod = r"""window.rwPetView = viewPet;
      /* ===== v2.260 ภารกิจประจำวัน (Daily Quest) รับเหรียญ RW ===== */
      const QP = [
        { id: 'feed1', ic: '🍙', t: 'ให้อาหารน้อง 1 ครั้ง', k: 'feed', n: 1, r: 2, l: 1 }, { id: 'play1', ic: '🎾', t: 'เล่นกับน้อง 1 ครั้ง', k: 'play', n: 1, r: 2, l: 1 },
        { id: 'pat3', ic: '👆', t: 'แตะทักทายน้อง 3 ครั้ง', k: 'pat', n: 3, r: 2, l: 1 }, { id: 'chat1', ic: '💬', t: 'คุยกับน้อง 1 ข้อความ', k: 'chat', n: 1, r: 2, l: 1 },
        { id: 'mk1', ic: '🛍️', t: 'แวะตลาดสัตว์เลี้ยง', k: 'market', n: 1, r: 2, l: 1 }, { id: 'pf1', ic: '🐾', t: 'เปิดโปรไฟล์น้อง', k: 'profile', n: 1, r: 2, l: 1 },
        { id: 'ck1', ic: '📅', t: 'เช็คอินรายวัน', k: 'checkin', n: 1, r: 3, l: 1 }, { id: 'rx3', ic: '👍', t: 'กดรีแอคชั่น 3 โพสต์', k: 'react', n: 3, r: 3, l: 1 },
        { id: 'on5', ic: '⏱️', t: 'อยู่ในแอป 5 นาที', k: 'online', n: 5, r: 3, l: 1 }, { id: 'sv1', ic: '🔖', t: 'บันทึกโพสต์ที่ชอบ 1 โพสต์', k: 'save', n: 1, r: 2, l: 1 },
        { id: 'feed3', ic: '🍱', t: 'ให้อาหารน้อง 3 ครั้ง', k: 'feed', n: 3, r: 4, l: 2 }, { id: 'play3', ic: '⚽', t: 'เล่นกับน้อง 3 ครั้ง', k: 'play', n: 3, r: 4, l: 2 },
        { id: 'chat5', ic: '🗨️', t: 'คุยกับน้อง 5 ข้อความ', k: 'chat', n: 5, r: 4, l: 2 }, { id: 'rx8', ic: '💖', t: 'กดรีแอคชั่น 8 โพสต์', k: 'react', n: 8, r: 5, l: 2 },
        { id: 'cm2', ic: '✍️', t: 'คอมเมนต์ 2 โพสต์', k: 'comment', n: 2, r: 5, l: 2 }, { id: 'on15', ic: '🕒', t: 'อยู่ในแอป 15 นาที', k: 'online', n: 15, r: 6, l: 2 },
        { id: 'vw1', ic: '🚪', t: 'ไปทักทายน้องของเพื่อน 1 คน', k: 'view', n: 1, r: 5, l: 2 }, { id: 'ps1', ic: '📝', t: 'โพสต์ลงฟีด 1 โพสต์', k: 'post', n: 1, r: 6, l: 2 },
        { id: 'st1', ic: '📸', t: 'ลง Story 1 รายการ', k: 'story', n: 1, r: 5, l: 2 }, { id: 'sh1', ic: '🔗', t: 'แชร์โพสต์ 1 ครั้ง', k: 'share', n: 1, r: 4, l: 2 },
        { id: 'eq1', ic: '👗', t: 'เปลี่ยนชุดให้น้อง', k: 'outfit', n: 1, r: 4, l: 2 }, { id: 'by1', ic: '🛒', t: 'ซื้อของในตลาด 1 ชิ้น', k: 'buy', n: 1, r: 4, l: 2 },
        { id: 'on30', ic: '🌙', t: 'อยู่ในแอป 30 นาที', k: 'online', n: 30, r: 8, l: 3 }, { id: 'chat10', ic: '🎙️', t: 'คุยกับน้อง 10 ข้อความ', k: 'chat', n: 10, r: 8, l: 3 },
        { id: 'cm5', ic: '🗣️', t: 'คอมเมนต์ 5 โพสต์', k: 'comment', n: 5, r: 8, l: 3 }, { id: 'rx15', ic: '🔥', t: 'กดรีแอคชั่น 15 โพสต์', k: 'react', n: 15, r: 8, l: 3 },
        { id: 'vw4', ic: '🌍', t: 'ไปทักทายน้องของเพื่อน 4 คน', k: 'view', n: 4, r: 9, l: 3 }, { id: 'ps2', ic: '📚', t: 'โพสต์ลงฟีด 2 โพสต์', k: 'post', n: 2, r: 9, l: 3 },
        { id: 'feed6', ic: '🍖', t: 'ให้อาหารน้อง 6 ครั้ง', k: 'feed', n: 6, r: 7, l: 3 }, { id: 'play6', ic: '🏃', t: 'เล่นกับน้อง 6 ครั้ง', k: 'play', n: 6, r: 7, l: 3 }
      ];
      const QBONUS = 10;
      function qDay() { const d = new Date().toDateString(); if (!S) return null; if (!S.q || S.q.d !== d) { const prev = S.q; const ydy = new Date(Date.now() - 864e5).toDateString(); const keep = prev && prev.d === ydy && prev.done ? (S.qStreak || 0) : 0; S.qStreak = keep; S.q = { d: d, p: {}, ids: {}, cl: [], bn: 0, done: 0, ps: null, ids2: qPick(d) }; } return S.q; }
      function qPick(d) {
        let h = 0; const sd = d + '|' + (uid() || ''); for (let i = 0; i < sd.length; i++) h = (h * 31 + sd.charCodeAt(i)) >>> 0; const rnd = function () { h = (h * 1664525 + 1013904223) >>> 0; return h / 4294967296; };
        const out = [], used = {}; const take = function (lv, n) { const pool = QP.filter(function (q) { return q.l === lv && !used[q.k]; }); for (let i = 0; i < n && pool.length; i++) { const x = pool.splice(Math.floor(rnd() * pool.length), 1)[0]; if (used[x.k]) { i--; continue; } used[x.k] = 1; out.push(x.id); for (let j = pool.length - 1; j >= 0; j--) if (pool[j].k === x.k) pool.splice(j, 1); } };
        take(1, 2); take(2, 3); take(3, 1); return out;
      }
      function qAdd(k, key, n) {
        try {
          const Q = qDay(); if (!Q) return; n = n || 1;
          if (key) { Q.sets = Q.sets || {}; const a = Q.sets[k] = Q.sets[k] || []; if (a.indexOf(key) >= 0) return; if (a.length > 60) return; a.push(key); }
          const cur = Q.p[k] || 0; Q.p[k] = Math.min(999, cur + n); save(); qBadge();
        } catch (e) {}
      }
      function qList() { const Q = qDay(); return Q ? Q.ids2.map(function (id) { return QP.filter(function (q) { return q.id === id; })[0]; }).filter(Boolean) : []; }
      function qReady() { const Q = qDay(); if (!Q) return 0; return qList().filter(function (q) { return (Q.p[q.k] || 0) >= q.n && Q.cl.indexOf(q.id) < 0; }).length + (!Q.bn && Q.cl.length >= 6 ? 1 : 0); }
      function qBadge() { const b = document.getElementById('rwQsBd'); if (!b) return; const n = qReady(); b.textContent = n; b.style.display = n ? 'inline-block' : 'none'; }
      function qClaim(id) {
        const Q = qDay(); if (!Q) return; const q = QP.filter(function (x) { return x.id === id; })[0]; if (!q || Q.ids2.indexOf(id) < 0 || Q.cl.indexOf(id) >= 0 || (Q.p[q.k] || 0) < q.n) return;
        Q.cl.push(id); S.coins = (S.coins || 0) + q.r; save(); try { beep(660, 880); } catch (e) {} qDraw(); if (!(Q.bn) && Q.cl.length >= 6) { qBonus(); }
      }
      function qBonus() { const Q = qDay(); if (!Q || Q.bn || Q.cl.length < 6) return; const st = Math.min(5, (S.qStreak || 0) + 1); Q.bn = QBONUS + st; Q.done = 1; S.qStreak = st; S.coins = (S.coins || 0) + Q.bn; save(); toast('🎁 ทำครบทุกภารกิจ! โบนัส +' + Q.bn + ' RW (ต่อเนื่อง ' + st + ' วัน)'); qDraw(); }
      function qDraw() {
        const w = document.getElementById('rwQs'); if (!w) return; const Q = qDay(); const L = qList(); const done = Q.cl.length;
        let h = '<div class="qh"><b>📜 ภารกิจประจำวัน</b><span class="mkco" data-coin="1">' + (S.coins || 0) + ' RW</span><button type="button" data-q="x" class="qx">✕</button></div>';
        h += '<div class="qb"><div class="qs">ทำครบ 6 ข้อ รับโบนัส +' + QBONUS + ' RW และยิ่งทำต่อเนื่องหลายวันยิ่งได้เพิ่ม (สูงสุด +5) • รีเซ็ตทุกเที่ยงคืน • ต่อเนื่อง ' + (S.qStreak || 0) + ' วัน</div>';
        h += '<div class="qbar"><i style="width:' + Math.round(done / 6 * 100) + '%"></i></div>';
        L.forEach(function (q) { const v = Math.min(q.n, Q.p[q.k] || 0), ok = v >= q.n, cl = Q.cl.indexOf(q.id) >= 0; h += '<div class="qi' + (cl ? ' cl' : '') + '"><span class="qic">' + q.ic + '</span><div class="qt"><div>' + q.t + '</div><div class="qpg"><i style="width:' + Math.round(v / q.n * 100) + '%"></i></div><small>' + v + '/' + q.n + ' • ' + ['', 'ง่าย', 'กลาง', 'ยาก'][q.l] + '</small></div>' + (cl ? '<span class="qd">✔</span>' : '<button type="button" data-q="c" data-id="' + q.id + '" class="qc' + (ok ? ' on' : '') + '"' + (ok ? '' : ' disabled') + '>+' + q.r + ' RW</button>') + '</div>'; });
        h += '<div class="qi' + (Q.bn ? ' cl' : '') + '"><span class="qic">🎁</span><div class="qt"><div>โบนัสครบทุกภารกิจ</div><small>' + done + '/6</small></div>' + (Q.bn ? '<span class="qd">✔ +' + Q.bn + '</span>' : '<button type="button" data-q="b" class="qc' + (done >= 6 ? ' on' : '') + '"' + (done >= 6 ? '' : ' disabled') + '>+' + QBONUS + ' RW</button>') + '</div></div>';
        w.querySelector('.qp').innerHTML = h; qBadge();
      }
      function qOpen() {
        if (!S) { toast('เปิดน้องสัตว์เลี้ยงก่อนนะคะ'); return; } if (!document.getElementById('rwQsCss')) { const c = document.createElement('style'); c.id = 'rwQsCss'; c.textContent = '#rwQs{position:fixed;inset:0;z-index:9300;background:rgba(2,6,23,.7);display:flex;align-items:flex-end;justify-content:center;animation:rwpIn .25s both}#rwQs .qp{width:100%;max-width:440px;max-height:88vh;display:flex;flex-direction:column;border-radius:24px 24px 0 0;background:linear-gradient(170deg,rgba(30,27,75,.98),rgba(15,23,42,.98));border:1px solid rgba(165,180,252,.4);color:#fff;padding-bottom:max(14px,env(safe-area-inset-bottom))}#rwQs .qh{display:flex;align-items:center;gap:8px;padding:14px 14px 6px;font-size:15px}#rwQs .qh b{flex:1}#rwQs .qx{width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.1);color:#fff}#rwQs .qb{overflow-y:auto;-webkit-overflow-scrolling:touch;padding:4px 14px 10px;flex:1 1 auto;min-height:0}#rwQs .qs{font-size:11px;color:#a5b4fc;margin-bottom:8px;line-height:1.5}#rwQs .qbar,#rwQs .qpg{height:6px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}#rwQs .qbar{margin-bottom:10px}#rwQs .qbar i,#rwQs .qpg i{display:block;height:100%;background:linear-gradient(90deg,#818cf8,#f0abfc);transition:width .4s}#rwQs .qi{display:flex;align-items:center;gap:10px;padding:9px 10px;margin-bottom:7px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);font-size:13px}#rwQs .qi.cl{opacity:.55}#rwQs .qic{font-size:24px}#rwQs .qt{flex:1;min-width:0}#rwQs .qt small{color:#94a3b8;font-size:10.5px}#rwQs .qpg{margin:4px 0 2px;height:5px}#rwQs .qc{flex:none;padding:7px 11px;border-radius:999px;font-weight:800;font-size:12px;background:rgba(255,255,255,.1);color:#94a3b8}#rwQs .qc.on{background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;animation:rwpIn .3s both}#rwQs .qd{color:#86efac;font-weight:800;font-size:12px}'; document.head.appendChild(c); }
        let w = document.getElementById('rwQs'); if (w) w.remove(); w = document.createElement('div'); w.id = 'rwQs'; w.innerHTML = '<div class="qp"></div>';
        w.addEventListener('click', function (e) { if (e.target === w || e.target.closest('[data-q="x"]')) { w.remove(); return; } const b = e.target.closest('[data-q]'); if (!b) return; if (b.dataset.q === 'c') qClaim(b.dataset.id); else if (b.dataset.q === 'b') qBonus(); });
        document.body.appendChild(w); qDraw();
      }
      window.rwQuest = { open: qOpen, add: qAdd, ready: qReady };
      document.addEventListener('click', function (e) {
        try {
          const t = e.target; if (!t || !t.closest || !S) return; let x;
          if (t.closest('#rwPet') && !t.closest('#rwPetPnl')) { qAdd('pat'); return; }
          if ((x = t.closest('[data-rx]'))) { qAdd('react', 'r' + (x.dataset.rx || '').split(':')[0] + (x.closest('[data-pid]') ? x.closest('[data-pid]').dataset.pid : '')); return; }
          if (t.closest('[data-save-post]')) { x = t.closest('[data-save-post]'); qAdd('save', x.dataset.savePost || String(Date.now())); return; }
          if (t.closest('[data-share-post]')) { x = t.closest('[data-share-post]'); qAdd('share', x.dataset.sharePost || String(Date.now())); return; }
          if ((x = t.closest('[data-add-cmt]'))) { const inp = document.getElementById('cmt_in_' + x.dataset.addCmt); if (inp && inp.value.trim().length >= 2) qAdd('comment', x.dataset.addCmt); return; }
          if (t.closest('#btnFeedCheckin')) { qAdd('checkin', 'c'); return; }
          if (t.closest('#btnPublishFeedPost')) { const q = Date.now(); if (!window.__rwQp || q - window.__rwQp > 20000) { window.__rwQp = q; setTimeout(function () { qAdd('post', 'p' + q); }, 2500); } return; }
          if (t.closest('#btnPublishStory')) { const q = Date.now(); if (!window.__rwQs || q - window.__rwQs > 20000) { window.__rwQs = q; setTimeout(function () { qAdd('story', 's' + q); }, 2500); } }
        } catch (er) {}
      }, true);
      setInterval(function () {
        try {
          if (!S || document.hidden) return; const Q = qDay(); if (!Q) return; let ch = 0;
          const ds = (S.dayBuy && S.dayBuy.n || 0) + (S.owned ? S.owned.length : 0); if (Q.ps === null || Q.ps === undefined) Q.ps = ds; else if (ds > Q.ps) { Q.p.buy = Math.min(999, (Q.p.buy || 0) + (ds - Q.ps)); Q.ps = ds; ch = 1; }
          const eq = JSON.stringify(S.eq || {}); if (Q.eq === undefined) Q.eq = eq; else if (eq !== Q.eq) { Q.eq = eq; Q.p.outfit = (Q.p.outfit || 0) + 1; ch = 1; }
          if (Date.now() - (window.__rwLastIn || 0) < 120000 || Date.now() - lastInput < 120000) { Q.ms = (Q.ms || 0) + 5; if (Q.ms >= 60) { Q.ms -= 60; Q.p.online = (Q.p.online || 0) + 1; ch = 1; } }
          if (ch) { save(); qBadge(); const o = document.getElementById('rwQs'); if (o) qDraw(); }
        } catch (er) {}
      }, 5000);
      setTimeout(function () {
        try {
          if (window.rwPetMarket && !window.rwPetMarket.__q) { const m0 = window.rwPetMarket; window.rwPetMarket = function () { qAdd('market'); return m0.apply(this, arguments); }; window.rwPetMarket.__q = 1; }
          if (window.rwPetProfile && !window.rwPetProfile.__q) { const p0 = window.rwPetProfile; window.rwPetProfile = function () { qAdd('profile'); return p0.apply(this, arguments); }; window.rwPetProfile.__q = 1; }
          const v0 = window.rwPetView; window.rwPetView = function (u, n, mini) { if (!mini && u) qAdd('view', String(u)); return v0.apply(this, arguments); };
        } catch (er) {}
      }, 4000);
"""
rep("window.rwPetView = viewPet;", mod)
rep("earnDay().fed = 1;","earnDay().fed = 1; qAdd('feed');")
rep("earnDay().played = 1;","earnDay().played = 1; qAdd('play');")
rep("chatLog.push(['u', t]);","chatLog.push(['u', t]); qAdd('chat');")
# menu card
rep("c.addEventListener('click', function () { if (window.rwPetMarket) window.rwPetMarket(); }); ref.parentNode.appendChild(c);",
"c.addEventListener('click', function () { if (window.rwPetMarket) window.rwPetMarket(); }); ref.parentNode.appendChild(c);\n        if (!document.getElementById('rwQsCard')) { const q = document.createElement('button'); q.type = 'button'; q.id = 'rwQsCard'; q.className = ref.className; q.style.cssText = 'background:linear-gradient(135deg,rgba(99,102,241,.45),rgba(236,72,153,.4))'; q.innerHTML = '<span style=\"font-size:24px;line-height:1\">📜</span><span class=\"block\"><span class=\"block text-sm font-semibold text-white leading-tight\">ภารกิจประจำวัน <span id=\"rwQsBd\" style=\"display:none;background:#ef4444;border-radius:99px;padding:0 6px;font-size:10px\"></span></span><span class=\"block text-[11px] text-indigo-100/80 mt-0.5\">ทำภารกิจรับเหรียญ RW</span></span>'; q.addEventListener('click', function () { if (window.rwQuest) window.rwQuest.open(); }); ref.parentNode.appendChild(q); try { if (window.rwQuest) window.rwQuest.ready(); } catch (e) {} }")
s=s.replace("const APP_VERSION = '2.259.2';","const APP_VERSION = '2.260.0';")
a="      { v: '2.259.2',"; assert s.count(a)==1
s=s.replace(a,"      { v: '2.260.0', date: '2026-12-20', how: ['เมนู › ภารกิจประจำวัน: ทุกวันมีภารกิจใหม่ 6 ข้อ (ง่าย 2 กลาง 3 ยาก 1) เช่น ให้อาหาร เล่น คุยกับน้อง รีเอ็กชั่น คอมเมนต์ โพสต์ ไปทักทายน้องเพื่อน อยู่ในแอป ทำเสร็จกดรับเหรียญ RW ได้เลย', 'ทำครบทั้ง 6 ข้อรับโบนัสเพิ่ม และทำต่อเนื่องหลายวันโบนัสยิ่งเพิ่ม'], pub: ['เพิ่มภารกิจประจำวันรับเหรียญ RW'], items: ['เพิ่มภารกิจประจำวัน ทำภารกิจเสร็จแล้วรับเหรียญ RW ได้ทุกวัน'] },\n"+a)
open(p,'w',encoding='utf-8').write(s)
