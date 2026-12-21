p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.281.0';","const APP_VERSION = '2.282.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.282.0', date: '2026-12-21', how: ['หน้าต่างเวทมนตร์ (ใช้ซ้ำได้ทั้งแอป): มีออร่ารอบหน้าต่าง ลากไปมาได้ ปุ่มเด้งดึ๋งแบบสไลม์ เปิด-ปิดด้วยเอฟเฟกต์สุ่มพร้อมเสียงเวทมนตร์ (โผล่จากใต้จอ/ป๊อป/วนหมุน • หายแบบพุ่งลง/ควันปุ๊ก/วนเป็นเกลียว/ละลายเป็นประกาย)', 'โปรไฟล์: แตะคำแนะนำตัวมีออร่าเด้ง ดับเบิลคลิก (ดับเบิลแตะ) เปิดอ่านเต็มในหน้าต่างเวทมนตร์', 'แท็บเพื่อน: การ์ดเพื่อนแสดงเพื่อนร่วม (เพื่อนที่รู้จักกัน) แตะแล้วเด้งหน้าต่างดูเพื่อนร่วมทั้งหมด', 'หน้าต่างอ่านคอมเมนต์ทั้งหมดใช้หน้าต่างเวทมนตร์'], pub: ['หน้าต่างเวทมนตร์ ออร่า ลากได้ ปุ่มสไลม์ + การ์ดเพื่อนร่วม + อ่านคำแนะนำตัวเต็ม'], items: ['หน้าต่างเวทมนตร์ใหม่ ดับเบิลคลิกอ่านคำแนะนำตัวเต็ม และการ์ดเพื่อนร่วมในแท็บเพื่อน'] },\n")
MOD = r"""    // ===== v2.282 rwMagic: หน้าต่างเวทมนตร์ (ออร่า • ลากได้ • ปุ่มสไลม์ • เปิด/ปิดสุ่มพร้อมเสียง) + คำแนะนำตัวดับเบิลคลิก + การ์ดเพื่อนร่วม =====
    (function () {
      let ac = null; const sndOn = function () { try { return !(window.rwFx && !window.rwFx.on('hsnd', true)); } catch (e) { return true; } };
      function tone(f1, f2, d, ty, v, dl) {
        if (!sndOn()) return; try {
          const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = ac || new AC(); if (ac.state === 'suspended') ac.resume();
          const t0 = ac.currentTime + (dl || 0), o = ac.createOscillator(), g = ac.createGain(); o.type = ty || 'sine'; o.frequency.setValueAtTime(f1, t0); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d);
          g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v || 0.05, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d); o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0 + d + 0.02);
        } catch (e) {}
      }
      const sfx = {
        up: function () { [523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, f * 1.01, 0.28, 'triangle', 0.045, i * 0.065); }); },
        down: [function () { [1319, 1047, 784, 523, 392].forEach(function (f, i) { tone(f, f * 0.98, 0.22, 'triangle', 0.04, i * 0.06); }); }, function () { tone(900, 140, 0.45, 'sawtooth', 0.025); tone(1400, 300, 0.4, 'sine', 0.03, 0.04); }, function () { tone(220, 880, 0.3, 'sine', 0.05); tone(880, 110, 0.35, 'triangle', 0.035, 0.18); }, function () { for (let i = 0; i < 6; i++) tone(1200 + Math.random() * 1400, 0, 0.12, 'sine', 0.025, i * 0.05); }],
        bloop: function () { tone(210, 560, 0.13, 'sine', 0.06); tone(560, 330, 0.12, 'sine', 0.035, 0.1); },
        tap: function () { tone(660, 990, 0.14, 'sine', 0.05); tone(990, 1480, 0.18, 'triangle', 0.03, 0.06); }
      };
      const st = document.createElement('style'); st.id = 'rwMgCss';
      st.textContent = '.rwMg{position:fixed;inset:0;z-index:9450;display:flex;align-items:center;justify-content:center;padding:14px;touch-action:none}.rwMg .bd{position:absolute;inset:0;background:rgba(2,6,23,.66);backdrop-filter:blur(3px);animation:rwMgBd .3s both}.rwMg.out .bd{animation:rwMgBdO .45s both}'
        + '.rwMg .win{position:relative;width:min(92vw,420px);max-height:82dvh;transform:translate3d(var(--tx,0px),var(--ty,0px),0)}.rwMg .au{position:absolute;inset:-14px;border-radius:34px;background:conic-gradient(from 0deg,var(--mgc,#a78bfa),#f472b6,#38bdf8,#34d399,var(--mgc,#a78bfa));filter:blur(18px);opacity:.75;animation:rwMgSp 5s linear infinite;pointer-events:none}'
        + '.rwMg .cd{position:relative;display:flex;flex-direction:column;max-height:82dvh;border-radius:26px;background:linear-gradient(165deg,rgba(35,31,80,.97),rgba(15,23,42,.98));border:1px solid rgba(196,181,253,.45);color:#fff;box-shadow:0 20px 60px rgba(0,0,0,.55);overflow:hidden}'
        + '.rwMg .hd{display:flex;align-items:center;gap:8px;padding:13px 14px 8px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}.rwMg .hd:active{cursor:grabbing}.rwMg .hd b{flex:1;font-size:15px}.rwMg .hd small{font-size:10px;color:#a5b4fc;opacity:.8}'
        + '.rwMg .x{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.12);color:#fff;font-size:14px}.rwMg .bdy{overflow-y:auto;padding:4px 16px 12px;overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch;font-size:14px;line-height:1.7;white-space:pre-wrap;word-break:break-word}.rwMg .ft{display:flex;gap:8px;padding:6px 14px 14px}'
        + '.rw-slime{position:relative;transition:filter .15s;-webkit-tap-highlight-color:transparent}.rw-slime.sq{animation:rwSlime .5s cubic-bezier(.3,1.6,.5,1)}'
        + '.rwMg .ft .rw-slime{flex:1;height:42px;border-radius:999px;font-weight:800;font-size:13px;color:#fff;background:linear-gradient(135deg,#8b5cf6,#ec4899);box-shadow:0 6px 16px rgba(139,92,246,.4)}'
        + '.rwMg.in1 .cd{animation:rwMgIn1 .65s cubic-bezier(.2,1.25,.4,1) both}.rwMg.in2 .cd{animation:rwMgIn2 .6s cubic-bezier(.3,1.6,.5,1) both}.rwMg.in3 .cd{animation:rwMgIn3 .7s cubic-bezier(.2,1.1,.4,1) both}'
        + '.rwMg.out1 .win{animation:rwMgO1 .5s cubic-bezier(.5,0,.8,.4) both}.rwMg.out2 .win{animation:rwMgO2 .55s cubic-bezier(.5,0,.9,.5) both}.rwMg.out3 .win{animation:rwMgO3 .6s ease-in both}.rwMg.out4 .win{animation:rwMgO4 .6s ease-in both}'
        + '.rwMgP{position:fixed;z-index:9460;pointer-events:none;font-size:18px;animation:rwMgP 1s ease-out forwards}'
        + '@keyframes rwMgBd{from{opacity:0}to{opacity:1}}@keyframes rwMgBdO{to{opacity:0}}@keyframes rwMgSp{to{transform:rotate(360deg)}}@keyframes rwSlime{0%{transform:scale(1)}20%{transform:scale(1.28,.68)}45%{transform:scale(.82,1.25)}70%{transform:scale(1.1,.92)}100%{transform:scale(1)}}'
        + '@keyframes rwMgIn1{0%{transform:translateY(75vh) scale(.9);opacity:0}100%{transform:none;opacity:1}}@keyframes rwMgIn2{0%{transform:scale(.2) rotate(-10deg);opacity:0}100%{transform:none;opacity:1}}@keyframes rwMgIn3{0%{transform:rotate(200deg) scale(.1);opacity:0;filter:blur(8px)}100%{transform:none;opacity:1;filter:none}}'
        + '@keyframes rwMgO1{0%{transform:translate3d(var(--tx,0px),var(--ty,0px),0) scale(1)}35%{transform:translate3d(var(--tx,0px),var(--ty,0px),0) scale(1.18);filter:brightness(1.6)}100%{transform:translate3d(var(--tx,0px),var(--ty,0px),0) scale(0);opacity:0;filter:blur(10px)}}'
        + '@keyframes rwMgO2{to{transform:translate3d(var(--tx,0px),calc(var(--ty,0px) + 90vh),0) rotate(14deg);opacity:0}}@keyframes rwMgO3{to{transform:translate3d(var(--tx,0px),var(--ty,0px),0) rotate(540deg) scale(0);opacity:0}}@keyframes rwMgO4{to{transform:translate3d(var(--tx,0px),calc(var(--ty,0px) - 60px),0) scale(1.1);opacity:0;filter:blur(14px) brightness(2)}}'
        + '@keyframes rwMgP{0%{opacity:1;transform:translate(0,0) scale(.6)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(1.3) rotate(120deg)}}'
        + '@media (prefers-reduced-motion:reduce){.rwMg .au,.rwMg .cd,.rwMg .win,.rw-slime{animation:none!important}}'
        /* คำแนะนำตัว + การ์ดเพื่อน */
        + '.rw-bio{cursor:pointer;position:relative;transition:filter .2s}.rw-bio.pu{animation:rwBioPu .7s ease-out}@keyframes rwBioPu{0%{text-shadow:0 0 0 rgba(167,139,250,0);transform:scale(1)}30%{text-shadow:0 0 18px rgba(167,139,250,.95),0 0 32px rgba(244,114,182,.6);transform:scale(1.035)}100%{text-shadow:0 0 0 rgba(167,139,250,0);transform:scale(1)}}'
        + '.rw-bio-h{display:block;margin-top:2px;font-size:10px;color:#a5b4fc;opacity:.75}'
        + '#rwFrHub{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:10px}.rw-fc{position:relative;padding:12px 10px;border-radius:20px;text-align:center;cursor:pointer;background:linear-gradient(160deg,rgba(49,46,129,.55),rgba(15,23,42,.85));border:1px solid rgba(165,180,252,.28);box-shadow:0 8px 20px rgba(0,0,0,.3);transition:transform .2s,box-shadow .2s;animation:rwFcIn .5s both}.rw-fc:active{transform:scale(.96)}.rw-fc:hover{box-shadow:0 10px 26px rgba(139,92,246,.35)}'
        + '.rw-fc .av{position:relative;width:62px;height:62px;margin:0 auto 6px}.rw-fc .av img{width:100%;height:100%;border-radius:50%;object-fit:cover;border:2px solid rgba(196,181,253,.7);background:#0f172a}.rw-fc .nm{font-weight:800;font-size:13px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rw-fc small{display:block;font-size:10.5px;color:#94a3b8}'
        + '.rw-fc .mu{display:flex;align-items:center;justify-content:center;gap:4px;margin-top:8px;font-size:11px;color:#c7d2fe}.rw-fc .mu img{width:20px;height:20px;border-radius:50%;object-fit:cover;border:1.5px solid #1e1b4b;margin-left:-7px;background:#0f172a}.rw-fc .mu img:first-child{margin-left:0}'
        + '.rw-fh{grid-column:1/-1;font-weight:800;font-size:13px;color:#e2e8f0;padding:2px 2px 0}@keyframes rwFcIn{from{opacity:0;transform:translateY(12px) scale(.95)}to{opacity:1;transform:none}}'
        + '.rwMg .mrow{display:flex;align-items:center;gap:10px;padding:8px 10px;margin-top:6px;border-radius:14px;background:rgba(255,255,255,.07);cursor:pointer;white-space:normal}.rwMg .mrow img{width:36px;height:36px;border-radius:50%;object-fit:cover;background:#0f172a}.rwMg .mrow b{font-size:13px}.rwMg .mrow small{display:block;font-size:11px;color:#94a3b8}';
      document.head.appendChild(st);
      const rnd = function (a) { return a[Math.floor(Math.random() * a.length)]; };
      function burst(el) {
        try { if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; const r = el.getBoundingClientRect(); const em = ['✨', '⭐', '💫', '🔮', '✨', '🪄'];
          for (let i = 0; i < 10; i++) { const p = document.createElement('span'); p.className = 'rwMgP'; p.textContent = rnd(em); const a = Math.random() * 6.283, d = 60 + Math.random() * 110; p.style.left = (r.left + r.width / 2) + 'px'; p.style.top = (r.top + r.height / 2) + 'px'; p.style.setProperty('--dx', Math.round(Math.cos(a) * d) + 'px'); p.style.setProperty('--dy', Math.round(Math.sin(a) * d) + 'px'); document.body.appendChild(p); setTimeout(function () { p.remove(); }, 1050); } } catch (e) {}
      }
      document.addEventListener('pointerdown', function (e) { const b = e.target && e.target.closest && e.target.closest('.rw-slime'); if (!b) return; b.classList.remove('sq'); void b.offsetWidth; b.classList.add('sq'); sfx.bloop(); }, true);
      document.addEventListener('animationend', function (e) { if (e.animationName === 'rwSlime') e.target.classList.remove('sq'); }, true);
      function open(o) {
        o = o || {}; const old = document.getElementById('rwMg'); if (old) old.remove();
        const w = document.createElement('div'); w.id = 'rwMg'; w.className = 'rwMg ' + rnd(['in1', 'in2', 'in3']); if (o.color) w.style.setProperty('--mgc', o.color);
        w.innerHTML = '<div class="bd"></div><div class="win"><i class="au"></i><div class="cd"><div class="hd"><b>' + (o.title || '') + '</b><small>ลากได้ ✦</small><button type="button" class="x rw-slime" data-mg="x" aria-label="ปิด">✕</button></div><div class="bdy">' + (o.html || '') + '</div>' + (o.footer ? '<div class="ft">' + o.footer + '</div>' : '') + '</div></div>';
        document.body.appendChild(w); const win = w.querySelector('.win'), hd = w.querySelector('.hd'); let tx = 0, ty = 0, d = null, closing = false;
        sfx.up(); setTimeout(function () { burst(win); }, 120);
        function close() {
          if (closing) return; closing = true; const k = 1 + Math.floor(Math.random() * 4); w.classList.add('out', 'out' + k); const sf = sfx.down[Math.floor(Math.random() * sfx.down.length)]; sf(); burst(win);
          let done = false; const fin = function () { if (done) return; done = true; w.remove(); if (o.onClose) try { o.onClose(); } catch (e) {} }; win.addEventListener('animationend', fin); setTimeout(fin, 750);
        }
        hd.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; d = { x: e.clientX - tx, y: e.clientY - ty }; try { hd.setPointerCapture(e.pointerId); } catch (x) {} });
        hd.addEventListener('pointermove', function (e) { if (!d) return; tx = e.clientX - d.x; ty = e.clientY - d.y; win.style.setProperty('--tx', tx + 'px'); win.style.setProperty('--ty', ty + 'px'); });
        const up = function () { d = null; }; hd.addEventListener('pointerup', up); hd.addEventListener('pointercancel', up);
        w.addEventListener('click', function (e) { if (e.target.classList.contains('bd') || e.target.closest('[data-mg="x"]')) { close(); return; } if (o.onClick) o.onClick(e, close); });
        const esc = function (e) { if (e.key === 'Escape') { document.removeEventListener('keydown', esc); close(); } }; document.addEventListener('keydown', esc);
        return { el: w, close: close };
      }
      window.rwMagic = { open: open, sfx: sfx, burst: burst };
      /* ----- คำแนะนำตัว: แตะ = ออร่าเด้ง • ดับเบิลคลิก/ดับเบิลแตะ = อ่านเต็มในหน้าต่างเวทมนตร์ ----- */
      let lastTap = 0, lastEl = null;
      function bioOpen(el) {
        const full = (el.dataset.full || el.textContent || '').trim(); if (!full) return; const mp = el.id === 'mpAbout';
        window.rwMagic.open({ title: '✨ แนะนำตัว', color: '#f472b6', html: escapeHtml(full), footer: '<button type="button" class="rw-slime" data-mg="x">ปิด</button>' });
      }
      document.addEventListener('click', function (e) {
        const el = e.target && e.target.closest && e.target.closest('#pfTimelineBio,#mpAbout,[data-rw-bio]'); if (!el) return;
        el.classList.add('rw-bio'); el.classList.remove('pu'); void el.offsetWidth; el.classList.add('pu'); sfx.tap();
        const n = Date.now(); if (lastEl === el && n - lastTap < 340) { lastTap = 0; bioOpen(el); return; } lastEl = el; lastTap = n;
      });
      document.addEventListener('dblclick', function (e) { const el = e.target && e.target.closest && e.target.closest('#pfTimelineBio,#mpAbout,[data-rw-bio]'); if (el && Date.now() - lastTap > 0) { /* ถูกจัดการโดย click คู่แล้ว */ } });
      /* ----- แท็บเพื่อน: การ์ดเพื่อน + เพื่อนร่วม ----- */
      const av = function (u) { return (u && u.avatar) || (typeof makeInitialsAvatar === 'function' ? makeInitialsAvatar((u && (u.displayName || u.username)) || '?') : ''); };
      function mutualOf(cu, u) { const a = Array.isArray(cu.friends) ? cu.friends : [], b = Array.isArray(u.friends) ? u.friends : []; return a.filter(function (id) { return b.indexOf(id) >= 0; }).map(function (id) { return (state.users || []).find(function (x) { return x.id === id; }); }).filter(Boolean); }
      function frHub() {
        const panel = document.getElementById('pfPanelFriends'); if (!panel) return; const cu = (state.users || []).find(function (x) { return x.id === state.currentUserId; }); let hub = document.getElementById('rwFrHub');
        if (!hub) { hub = document.createElement('div'); hub.id = 'rwFrHub'; panel.insertBefore(hub, panel.firstChild); }
        if (!cu) { hub.innerHTML = ''; return; }
        const fr = (cu.friends || []).map(function (id) { return (state.users || []).find(function (x) { return x.id === id; }); }).filter(Boolean);
        if (!fr.length) { hub.innerHTML = '<div class="rw-fh">🤝 เพื่อนของคุณ</div><div style="grid-column:1/-1;padding:18px;border-radius:18px;text-align:center;font-size:12px;color:#94a3b8;background:rgba(255,255,255,.05)">ยังไม่มีเพื่อน — เพิ่มเพื่อนจากรายชื่อด้านล่างหรือกด "ชวนเพื่อน" ได้เลยค่ะ ✨</div>'; return; }
        hub.innerHTML = '<div class="rw-fh">🤝 เพื่อนของคุณ (' + fr.length + ')</div>' + fr.map(function (u, i) { const mu = mutualOf(cu, u); return '<div class="rw-fc" data-fc="' + u.id + '" style="animation-delay:' + Math.min(i, 8) * 50 + 'ms"><div class="av"><img src="' + escapeHtml(av(u)) + '" alt=""></div><div class="nm">' + escapeHtml(u.displayName || u.username) + '</div><small>@' + escapeHtml(u.username || '') + '</small><div class="mu">' + (mu.length ? mu.slice(0, 3).map(function (m) { return '<img src="' + escapeHtml(av(m)) + '" alt="">'; }).join('') + '<span>เพื่อนร่วม ' + mu.length + '</span>' : '<span style="opacity:.7">ยังไม่มีเพื่อนร่วม</span>') + '</div></div>'; }).join('') + '<div class="rw-fh" style="margin-top:6px">👥 สมาชิกในระบบ</div>';
      }
      document.addEventListener('click', function (e) {
        const c = e.target && e.target.closest && e.target.closest('.rw-fc'); if (!c) return; const cu = (state.users || []).find(function (x) { return x.id === state.currentUserId; }); const u = (state.users || []).find(function (x) { return x.id === c.dataset.fc; }); if (!cu || !u) return;
        const mu = mutualOf(cu, u); sfx.tap();
        const html = '<div style="text-align:center"><img src="' + escapeHtml(av(u)) + '" style="width:84px;height:84px;border-radius:50%;object-fit:cover;border:3px solid rgba(196,181,253,.8);margin:0 auto 6px;display:block" alt=""><b style="font-size:16px">' + escapeHtml(u.displayName || u.username) + '</b><div style="font-size:12px;color:#a5b4fc">เพื่อนร่วมกัน ' + mu.length + ' คน</div></div>'
          + (mu.length ? mu.map(function (m) { return '<div class="mrow" data-mrow="' + m.id + '"><img src="' + escapeHtml(av(m)) + '" alt=""><div><b>' + escapeHtml(m.displayName || m.username) + '</b><small>@' + escapeHtml(m.username || '') + '</small></div></div>'; }).join('') : '<div style="text-align:center;font-size:12px;color:#94a3b8;margin-top:10px">ยังไม่มีเพื่อนร่วมกัน</div>');
        window.rwMagic.open({ title: '🤝 เพื่อนร่วม', color: '#818cf8', html: html, footer: '<button type="button" class="rw-slime" data-mg-go="dm:' + u.id + '">💬 แชท</button><button type="button" class="rw-slime" data-mg-go="pf:' + u.id + '" style="background:linear-gradient(135deg,#0ea5e9,#6366f1)">👤 โปรไฟล์</button>',
          onClick: function (ev, close) { const g = ev.target.closest('[data-mg-go]'), r = ev.target.closest('[data-mrow]'); if (g) { const x = g.dataset.mgGo.split(':'); close(); setTimeout(function () { try { if (x[0] === 'dm') openPrivateChat(x[1]); else openMemberProfile(x[1]); } catch (er) {} }, 380); } else if (r) { close(); setTimeout(function () { try { openMemberProfile(r.dataset.mrow); } catch (er) {} }, 380); } } });
      });
      const sw0 = switchPfSubtab; switchPfSubtab = function (t) { const r = sw0(t); if (t === 'friends') { try { frHub(); } catch (e) {} } return r; };
      if (typeof renderProfileTimeline === 'function') { const rt0 = renderProfileTimeline; renderProfileTimeline = function () { const r = rt0.apply(this, arguments); try { const b = document.getElementById('pfTimelineBio'); if (b) { b.classList.add('rw-bio'); b.dataset.full = (state.settings && state.settings.userLikes) ? state.settings.userLikes : ''; } if (activePfSubtab === 'friends') frHub(); } catch (e) {} return r; }; }
    })();
"""
rep("    // ===== v2.237.1 ปุ่ม Discord ทางการ", MOD + "    // ===== v2.237.1 ปุ่ม Discord ทางการ")
# comments popup -> magic window
rep("const list = b.previousElementSibling; if (!list) return; document.getElementById('rwCmtPop')?.remove();","const list = b.previousElementSibling; if (!list) return; if (window.rwMagic) { const mg = window.rwMagic.open({ title: '💬 คอมเมนต์ทั้งหมด (' + (list.__n || 0) + ')', color: '#38bdf8', html: '<div class=\"cb\" style=\"white-space:normal\">' + list.innerHTML.replace(/ yc-new/g, '') + '</div>' }); mg.el.classList.add('rw-cmtwin'); return; } document.getElementById('rwCmtPop')?.remove();")
rep("#rwCmtPop [data-eng],#rwCmtPop [data-cpick-row]{display:none!important}","#rwCmtPop [data-eng],#rwCmtPop [data-cpick-row],.rw-cmtwin [data-eng],.rw-cmtwin [data-cpick-row]{display:none!important}.rw-cmtwin .cb>*+*{margin-top:8px}")
open(p,'w',encoding='utf-8').write(s); print('ok')
