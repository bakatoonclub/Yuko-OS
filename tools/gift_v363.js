    // ===== v2.363 ของขวัญบนหน้าฟีด + ป๊อปอัปแจ้งเตือนคนรับ =====
    (function () {
      const esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
      const CU = function () { try { const C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; } catch (e) { return null; } };
      const NOW0 = Date.now(); const G = {}; let started = false, AC = null;
      function css() {
        if (document.getElementById('rwGfCss')) return; const c = document.createElement('style'); c.id = 'rwGfCss';
        c.textContent = '#rwGiftBox{display:flex;flex-direction:column;gap:10px;margin-bottom:10px}#rwGiftBox:empty{display:none}'
          + '.rwGf{position:relative;overflow:hidden;border-radius:20px;padding:14px;color:#fff;border:1px solid rgba(253,224,71,.4);background:radial-gradient(420px 160px at 0% 0%,rgba(236,72,153,.35),transparent 60%),radial-gradient(380px 160px at 100% 100%,rgba(251,191,36,.3),transparent 60%),#1a1326;box-shadow:0 0 22px rgba(251,191,36,.25);animation:rwGfIn .6s cubic-bezier(.2,1.3,.4,1) both}'
          + '@keyframes rwGfIn{from{opacity:0;transform:translateY(-14px) scale(.94)}to{opacity:1;transform:none}}'
          + '.rwGf .h{display:flex;align-items:center;gap:10px}.rwGf .h .ic{font-size:34px;animation:rwGfBob 2s ease-in-out infinite}@keyframes rwGfBob{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-4px) rotate(6deg)}}'
          + '.rwGf .t{font-weight:900;font-size:15px;line-height:1.2}.rwGf .s{font-size:11.5px;color:#fcd34d;margin-top:2px}.rwGf .m{font-size:12px;color:#e2e8f0;margin-top:8px;line-height:1.5}'
          + '.rwGf .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.rwGf .chips span{padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.15)}'
          + '.rwGf .b{margin-top:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}.rwGf button{touch-action:manipulation}.rwGf .go{flex:1;min-width:140px;padding:11px;border-radius:14px;border:0;font-weight:900;font-size:14px;color:#1c1004;background:linear-gradient(90deg,#fde047,#fb923c);box-shadow:0 0 16px rgba(251,191,36,.6);animation:rwGfPulse 1.8s ease-in-out infinite}'
          + '@keyframes rwGfPulse{0%,100%{box-shadow:0 0 10px rgba(251,191,36,.4)}50%{box-shadow:0 0 22px rgba(251,191,36,.9)}}.rwGf .done{flex:1;min-width:140px;padding:10px;border-radius:14px;text-align:center;font-weight:800;font-size:13px;background:rgba(34,197,94,.18);border:1px solid rgba(34,197,94,.5);color:#86efac}'
          + '.rwGf .lk{padding:9px 12px;border-radius:14px;font-size:12px;font-weight:700;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.15);color:#fff}.rwGf .ls{margin-top:8px;max-height:150px;overflow:auto;border-radius:12px;background:rgba(0,0,0,.28);padding:6px 10px}'
          + '.rwGf .ls div{display:flex;justify-content:space-between;gap:8px;padding:4px 0;font-size:12px;border-bottom:1px solid rgba(255,255,255,.06)}.rwGf .ls small{color:#94a3b8}'
          + '#rwGpWrap{position:fixed;z-index:9700;left:0;right:0;top:calc(env(safe-area-inset-top,0px) + 12px);display:flex;flex-direction:column;align-items:center;gap:8px;pointer-events:none}'
          + '@media(min-width:1024px){#rwGpWrap{left:auto;right:24px;top:20px;align-items:flex-end}}'
          + '.rwGp{position:relative;max-width:min(420px,92vw);display:flex;align-items:center;gap:10px;padding:10px 16px 10px 12px;border-radius:18px;color:#fff;border:1px solid rgba(253,224,71,.55);background:linear-gradient(135deg,rgba(76,29,149,.97),rgba(131,24,67,.97));box-shadow:0 10px 30px rgba(0,0,0,.5),0 0 26px rgba(251,191,36,.55);animation-duration:.5s;animation-fill-mode:both;animation-timing-function:cubic-bezier(.2,1.3,.4,1)}'
          + '.rwGp::before{content:"";position:absolute;inset:-3px;border-radius:21px;border:2px solid rgba(253,224,71,.8);opacity:0;animation:rwGpAura 1.1s ease-out .15s both}@keyframes rwGpAura{0%{opacity:.9;transform:scale(.96)}100%{opacity:0;transform:scale(1.12)}}'
          + '.rwGp .i{font-size:30px;flex:none}.rwGp b{display:block;font-size:13.5px;line-height:1.25}.rwGp small{display:block;font-size:11.5px;color:#fde68a;margin-top:1px}'
          + '@keyframes gIn0{from{opacity:0;transform:translateY(-60px) scale(.8)}to{opacity:1;transform:none}}@keyframes gOut0{to{opacity:0;transform:translateY(-60px) scale(.8)}}'
          + '@keyframes gIn1{from{opacity:0;transform:scale(.2) rotate(-12deg)}to{opacity:1;transform:none}}@keyframes gOut1{to{opacity:0;transform:scale(.2) rotate(14deg)}}'
          + '@keyframes gIn2{from{opacity:0;transform:perspective(500px) rotateX(-90deg)}to{opacity:1;transform:none}}@keyframes gOut2{to{opacity:0;transform:perspective(500px) rotateX(90deg)}}'
          + '@keyframes gIn3{from{opacity:0;transform:translateX(120px) skewX(-14deg)}to{opacity:1;transform:none}}@keyframes gOut3{to{opacity:0;transform:translateX(-120px) skewX(14deg)}}'
          + '@keyframes gIn4{from{opacity:0;filter:blur(10px);transform:translateY(30px) scale(1.2)}to{opacity:1;filter:none;transform:none}}@keyframes gOut4{to{opacity:0;filter:blur(10px);transform:translateY(-20px) scale(.9)}}'
          + '@media(prefers-reduced-motion:reduce){.rwGp,.rwGf,.rwGf .ic,.rwGf .go{animation:none!important}}html.yuko-low-spec .rwGp::before{display:none}';
        document.head.appendChild(c);
      }
      function chime() {
        try { if (window.__rwMute) return; const A = window.AudioContext || window.webkitAudioContext; if (!A) return; if (!AC) AC = new A(); if (AC.state === 'suspended') AC.resume(); const S = [659.25, 783.99, 880, 1046.5, 1318.5, 1567.98], t = AC.currentTime + 0.01, st = Math.floor(Math.random() * 3);
          for (let i = 0; i < 4; i++) { const f = S[Math.min(S.length - 1, st + i)], o = AC.createOscillator(), g = AC.createGain(); o.type = i % 2 ? 'triangle' : 'sine'; o.frequency.value = f; const t0 = t + i * 0.085; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.09, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.4); o.connect(g); g.connect(AC.destination); o.start(t0); o.stop(t0 + 0.45); } } catch (e) {}
      }
      function pop(ic, t1, t2) {
        css(); let w = document.getElementById('rwGpWrap'); if (!w) { w = document.createElement('div'); w.id = 'rwGpWrap'; document.body.appendChild(w); }
        while (w.children.length >= 3) w.firstChild.remove();
        const k = Math.floor(Math.random() * 5), e = document.createElement('div'); e.className = 'rwGp'; e.style.animationName = 'gIn' + k;
        e.innerHTML = '<span class="i">' + ic + '</span><span><b>' + t1 + '</b>' + (t2 ? '<small>' + t2 + '</small>' : '') + '</span>'; w.appendChild(e); chime(); try { navigator.vibrate && navigator.vibrate(15); } catch (x) {}
        setTimeout(function () { e.style.animationName = 'gOut' + k; e.style.animationDuration = '.45s'; e.style.animationTimingFunction = 'ease-in'; }, 2500); setTimeout(function () { e.remove(); }, 3000);
      }
      function rewards(d) {
        const a = []; if ((d.rw | 0) > 0) a.push('🪙 ' + Number(d.rw).toLocaleString() + ' RW');
        Object.keys(d.items || {}).forEach(function (id) { const it = window.rwPetItem && window.rwPetItem(id); a.push((it ? it.ic + ' ' + esc(it.n) : '🎁 ไอเทม') + ((d.items[id] | 0) > 1 ? ' ×' + (d.items[id] | 0) : '')); }); return a;
      }
      function me() { const C = CU(); return C ? C.user.uid : ''; }
      function nm() { try { const u = getCurrentUser(); return String((u && (u.displayName || u.username)) || 'ผู้ใช้').slice(0, 40); } catch (e) { return 'ผู้ใช้'; } }
      function notify(g, x) {
        const self = x.uid === me(); const ev = esc(g.d.ev || g.d.title || 'ผู้ดูแลระบบ'), r = rewards(g.d).join(' • ');
        pop(self ? '🎁' : '🎉', self ? 'คุณรับของขวัญจาก ' + ev + ' แล้ว!' : esc(x.n || 'ผู้ใช้') + ' รับของขวัญจาก ' + ev, r);
      }
      function stat(g) {
        const C = CU(); if (!C) return Promise.resolve(); if (g.stT && Date.now() - g.stT < 20000) return Promise.resolve(); g.stT = Date.now();
        return C.db.collection('codes').doc(g.code).get().then(function (s) { g.st = s.exists ? s.data() : { on: false }; }).catch(function () { g.st = g.st || null; });
      }
      function alive(g) {
        const s = g.st || g.d, n = Date.now(); if (!s || s.on === false) return false; if (s.from && n < s.from) return false; if (s.to && n > s.to) return false; if (s.max && (s.used | 0) >= s.max && !g.me) return false; return true;
      }
      function fmt(v) { try { return new Date(v).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' }); } catch (e) { return ''; } }
      function render() {
        css(); const list = document.getElementById('feedPostsList'); if (!list || !list.parentNode) return; let box = document.getElementById('rwGiftBox');
        if (!box) { box = document.createElement('div'); box.id = 'rwGiftBox'; list.parentNode.insertBefore(box, list); }
        const open = {}; box.querySelectorAll('[data-gfls]').forEach(function (e) { if (!e.hidden) open[e.getAttribute('data-gfls')] = 1; });
        const codes = Object.keys(G).filter(function (c) { return alive(G[c]); }).sort(function (a, b) { return (G[b].d.ts | 0) - (G[a].d.ts | 0); });
        const sig = codes.map(function (c) { const g = G[c]; return c + g.me + g.list.length + ((g.st || {}).used | 0) + (open[c] ? 'o' : ''); }).join('|'); if (box.__sig === sig) return; box.__sig = sig;
        box.innerHTML = codes.map(function (c) {
          const g = G[c], d = g.d, s = g.st || d, left = s.max ? Math.max(0, s.max - (s.used | 0)) : 0;
          const rl = g.list.map(function (x) { return '<div><span>' + (x.uid === me() ? '⭐ ' : '👤 ') + esc(x.n || 'ผู้ใช้') + '</span><small>' + fmt(x.ts) + '</small></div>'; }).join('');
          return '<div class="rwGf" data-gf="' + esc(c) + '"><div class="h"><span class="ic">🎁</span><div><div class="t">ของขวัญจาก ' + esc(d.ev || d.title || 'ผู้ดูแลระบบ') + '</div><div class="s">' + (s.to ? '⏳ หมดเขต ' + fmt(s.to) : '♾️ ไม่มีวันหมดเขต') + (s.max ? ' • เหลือ ' + left + ' สิทธิ์' : '') + '</div></div></div>'
            + '<div class="chips">' + rewards(d).map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' + (d.msg ? '<div class="m">“' + esc(d.msg) + '”</div>' : '')
            + '<div class="b">' + (g.me ? '<div class="done">✅ คุณรับแล้ว</div>' : '<button type="button" class="go" data-gfclaim="' + esc(c) + '">🎁 กดรับเลย</button>') + '<button type="button" class="lk" data-gflist="' + esc(c) + '">👥 ' + (g.list.length >= 60 ? '60+' : g.list.length) + ' คนรับแล้ว</button></div>'
            + '<div class="ls" data-gfls="' + esc(c) + '"' + ((g.me || open[c]) && g.list.length ? '' : ' hidden') + '>' + (rl || '<small>ยังไม่มีใครรับ</small>') + '</div></div>';
        }).join('');
      }
      function attach(code, data) {
        const C = CU(); if (!C) return; let g = G[code]; if (g) { g.d = data; return; }
        g = G[code] = { code: code, d: data, list: [], me: false, first: true, st: null, stT: 0 }; stat(g).then(render);
        g.un = C.db.collection('gifts').doc(code).collection('claimed').orderBy('ts', 'desc').limit(60).onSnapshot(function (sn) {
          sn.docChanges().forEach(function (ch) { if (ch.type !== 'added' || g.first) return; const x = ch.doc.data(); if (x.uid === me() || !x.ts || x.ts < NOW0 - 3000) return; g.stT = 0; stat(g); notify(g, x); });
          g.list = sn.docs.map(function (z) { return z.data(); }); g.me = sn.docs.some(function (z) { return z.id === me(); }); g.first = false; render();
        }, function () {});
      }
      function start() {
        if (started) return; const C = CU(); if (!C) return; started = true; css();
        C.db.collection('gifts').orderBy('ts', 'desc').limit(6).onSnapshot(function (sn) {
          sn.docChanges().forEach(function (ch) { const code = ch.doc.id; if (ch.type === 'removed') { try { G[code] && G[code].un && G[code].un(); } catch (e) {} delete G[code]; } else attach(code, ch.doc.data()); }); const b = document.getElementById('rwGiftBox'); if (b) b.__sig = ''; render();
        }, function () { started = false; });
      }
      window.rwGiftClaimed = function (code, d) {
        try { const C = CU(); if (!C) return; const u = me(); const g = G[code]; C.db.collection('gifts').doc(code).collection('claimed').doc(u).set({ uid: u, n: nm(), ts: Date.now() }).catch(function () {}); notify({ d: d }, { uid: u }); if (g) { g.me = true; g.stT = 0; stat(g).then(function () { const b = document.getElementById('rwGiftBox'); if (b) b.__sig = ''; render(); }); } } catch (e) {}
      };
      document.addEventListener('click', async function (e) {
        const t = e.target; if (!t.closest) return; const c = t.closest('[data-gfclaim]'), l = t.closest('[data-gflist]');
        if (l) { const s = document.querySelector('[data-gfls="' + l.getAttribute('data-gflist') + '"]'); if (s) s.hidden = !s.hidden; return; }
        if (!c) return; const code = c.getAttribute('data-gfclaim'); c.disabled = true; c.textContent = '⏳ กำลังรับ…';
        let ok = false; try { ok = await window.rwRedeem(code); } catch (x) {}
        if (!ok) { try { const C = CU(); const s = await C.db.collection('codes').doc(code).collection('claims').doc(me()).get(); if (s.exists) { await C.db.collection('gifts').doc(code).collection('claimed').doc(me()).set({ uid: me(), n: nm(), ts: Date.now() }); } } catch (x) {} c.disabled = false; c.textContent = '🎁 กดรับเลย'; }
      });
      setInterval(function () { try { start(); render(); } catch (e) {} }, 4000);
    })();

