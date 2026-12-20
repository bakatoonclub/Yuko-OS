p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
mod = r"""    // ===== v2.262 ปุ่มยศบนไทม์ไลน์: กดแล้วมีเวทมนตร์ + ตารางยศทั้งหมด =====
    (function () {
      const STAFF = [
        { k: 'founder', ic: '👑', n: 'ผู้ก่อตั้ง · Founder', c: '#fbbf24', c2: '#f59e0b', d: 'ผู้สร้างและดูแล RealWorld' },
        { k: 'admin', ic: '🛡️', n: 'แอดมิน', c: '#38bdf8', c2: '#6366f1', d: 'ดูแลระบบและชุมชน' },
        { k: 'moderator', ic: '🧹', n: 'ผู้ดูแล', c: '#34d399', c2: '#14b8a6', d: 'ช่วยดูแลความเรียบร้อย' }
      ];
      const LADDER = [
        { d: 0, ic: '🌱', n: 'มือใหม่', c: '#86efac', c2: '#4ade80', t: 'เพิ่งเข้ามา ยินดีต้อนรับ' },
        { d: 3, ic: '🌿', n: 'ผู้ร่วมทาง', c: '#a3e635', c2: '#22c55e', t: 'เข้าแอปแล้ว 3 วัน' },
        { d: 10, ic: '🌸', n: 'ชาวบ้านประจำ', c: '#f9a8d4', c2: '#ec4899', t: 'เข้าแอปแล้ว 10 วัน' },
        { d: 30, ic: '🔮', n: 'นักผจญภัย', c: '#c4b5fd', c2: '#8b5cf6', t: 'เข้าแอปแล้ว 30 วัน' },
        { d: 60, ic: '⚔️', n: 'ผู้กล้า', c: '#fca5a5', c2: '#ef4444', t: 'เข้าแอปแล้ว 60 วัน' },
        { d: 120, ic: '🌟', n: 'ตำนาน', c: '#fde68a', c2: '#f59e0b', t: 'เข้าแอปแล้ว 120 วัน' }
      ];
      function days() { try { const k = 'rw_days_v1'; let a = JSON.parse(localStorage.getItem(k) || '[]'); if (!Array.isArray(a)) a = []; const t = new Date().toDateString(); if (a.indexOf(t) < 0) { a.push(t); if (a.length > 500) a = a.slice(-500); localStorage.setItem(k, JSON.stringify(a)); } return a.length; } catch (e) { return 1; } }
      function myStaff() { try { const cu = getCurrentUser(); const C = window.YukoCloud; const isOwner = cu && (cu.isSuperAdmin || (typeof OWNER_EMAIL !== 'undefined' && String(cu.email || '').toLowerCase() === OWNER_EMAIL)); if (isOwner) return STAFF[0]; const r = (C && C.myRole) || (cu && cu.role); return r === 'admin' ? STAFF[1] : (r === 'moderator' ? STAFF[2] : null); } catch (e) { return null; } }
      function myTier(n) { let t = LADDER[0]; LADDER.forEach(function (x) { if (n >= x.d) t = x; }); return t; }
      function chime(notes) { try { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const ac = new AC(); notes.forEach(function (f, i) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f; const t = ac.currentTime + i * 0.09; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.13, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + 0.55); }); setTimeout(function () { try { ac.close(); } catch (e) {} }, 1500); } catch (e) {} }
      function magic(el, rk) {
        const r = el.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2; const lite = document.documentElement.classList.contains('rw-lite');
        if (!document.getElementById('rwRkCss')) { const c = document.createElement('style'); c.id = 'rwRkCss'; c.textContent = '@keyframes rwRkR{0%{transform:translate(-50%,-50%) scale(.2) rotate(0);opacity:.95}100%{transform:translate(-50%,-50%) scale(2.6) rotate(200deg);opacity:0}}@keyframes rwRkP{0%{transform:translate(-50%,-50%) scale(1);opacity:1}100%{transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) scale(.2) rotate(var(--r));opacity:0}}@keyframes rwRkB{0%{scale:1}30%{scale:1.22;filter:brightness(1.5)}60%{scale:.96}100%{scale:1;filter:none}}.rwRkB{animation:rwRkB .6s both}.rwRkR{position:fixed;z-index:99995;pointer-events:none;width:120px;height:120px;border-radius:50%;animation:rwRkR .9s ease-out forwards}.rwRkP{position:fixed;z-index:99996;pointer-events:none;animation:rwRkP .95s ease-out forwards}#rwRk{position:fixed;inset:0;z-index:9500;background:rgba(2,6,23,.7);display:flex;align-items:flex-end;justify-content:center;animation:rwpIn .25s both}#rwRk .rp{width:100%;max-width:440px;max-height:86vh;overflow-y:auto;border-radius:24px 24px 0 0;background:linear-gradient(170deg,rgba(30,27,75,.98),rgba(15,23,42,.98));border:1px solid rgba(165,180,252,.4);color:#fff;padding:14px 14px max(16px,env(safe-area-inset-bottom))}#rwRk .ri{display:flex;align-items:center;gap:10px;padding:9px 10px;margin-top:7px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);font-size:13px}#rwRk .ri.me{border-color:var(--c);box-shadow:0 0 18px var(--c)}#rwRk .ri b{font-size:14px}#rwRk .ri small{display:block;color:#94a3b8;font-size:11px}#rwRk h4{font-size:11px;color:#a5b4fc;letter-spacing:.06em;margin:12px 0 0}'; document.head.appendChild(c); }
        el.classList.remove('rwRkB'); void el.offsetWidth; el.classList.add('rwRkB');
        const ring = document.createElement('div'); ring.className = 'rwRkR'; ring.style.left = cx + 'px'; ring.style.top = cy + 'px'; ring.style.background = 'conic-gradient(from 0deg,' + rk.c + ',transparent 30%,' + rk.c2 + ',transparent 60%,' + rk.c + ')'; ring.style.webkitMask = ring.style.mask = 'radial-gradient(circle,transparent 52%,#000 54%,#000 66%,transparent 68%)'; document.body.appendChild(ring); setTimeout(function () { ring.remove(); }, 950);
        const em = [rk.ic, '✨', '⭐', '🔮', '💫'], n = lite ? 8 : 18;
        for (let i = 0; i < n; i++) { const p = document.createElement('span'); p.className = 'rwRkP'; p.textContent = em[i % em.length]; const a = Math.PI * 2 * i / n + Math.random() * .4, d = 50 + Math.random() * 70; p.style.left = cx + 'px'; p.style.top = cy + 'px'; p.style.fontSize = (12 + Math.random() * 14) + 'px'; p.style.setProperty('--x', Math.cos(a) * d + 'px'); p.style.setProperty('--y', (Math.sin(a) * d - 20) + 'px'); p.style.setProperty('--r', (Math.random() * 360 - 180) + 'deg'); p.style.textShadow = '0 0 8px ' + rk.c; document.body.appendChild(p); setTimeout(function () { p.remove(); }, 1000); }
        chime([523.25, 659.25, 783.99, 1046.5]); try { navigator.vibrate && navigator.vibrate([12, 30, 12]); } catch (e) {}
      }
      function sheet(rk, tier, nd) {
        const o = document.getElementById('rwRk'); if (o) o.remove(); const w = document.createElement('div'); w.id = 'rwRk';
        let h = '<div class="rp"><div style="display:flex;align-items:center;gap:8px"><b style="flex:1;font-size:15px">🏅 ยศใน RealWorld</b><button type="button" data-x="1" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.1);color:#fff">✕</button></div>';
        h += '<div class="ri me" style="--c:' + rk.c + ';margin-top:10px"><span style="font-size:28px">' + rk.ic + '</span><div><b style="color:' + rk.c + '">' + rk.n + '</b><small>ยศของคุณตอนนี้ • เข้าแอปมาแล้ว ' + nd + ' วัน</small></div></div>';
        h += '<h4>ยศทีมงาน (มอบโดยเจ้าของ)</h4>'; STAFF.forEach(function (x) { h += '<div class="ri" style="--c:' + x.c + '"><span style="font-size:24px">' + x.ic + '</span><div><b style="color:' + x.c + '">' + x.n + '</b><small>' + x.d + '</small></div></div>'; });
        h += '<h4>ยศนักเดินทาง (ได้จากการเข้าแอปสะสมวัน)</h4>'; LADDER.forEach(function (x) { const got = nd >= x.d; h += '<div class="ri' + (tier === x ? ' me' : '') + '" style="--c:' + x.c + ';opacity:' + (got ? 1 : .5) + '"><span style="font-size:24px">' + x.ic + '</span><div><b style="color:' + x.c + '">' + x.n + '</b><small>' + x.t + (got ? ' ✔' : ' • อีก ' + (x.d - nd) + ' วัน') + '</small></div></div>'; });
        h += '</div>'; w.innerHTML = h; w.addEventListener('click', function (e) { if (e.target === w || e.target.closest('[data-x]')) w.remove(); }); document.body.appendChild(w);
      }
      document.addEventListener('click', function (e) {
        try {
          const b = e.target.closest && e.target.closest('#pfTimelineRoleBadge'); if (!b) return; const nd = days(); const tier = myTier(nd); const st = myStaff(); const rk = st || tier;
          magic(b, rk); setTimeout(function () { sheet(rk, tier, nd); }, 650);
        } catch (er) {}
      });
      try { days(); const bd = document.getElementById('pfTimelineRoleBadge'); if (bd) bd.style.cursor = 'pointer'; } catch (e) {}
      const st = document.createElement('style'); st.textContent = '#pfTimelineRoleBadge{cursor:pointer;-webkit-tap-highlight-color:transparent}'; document.head.appendChild(st);
    })();
"""
anchor="    // ===== v2.259 โปรไฟล์สมาชิก: เลื่อนได้ทั้งหน้า"
rep(anchor, mod+anchor)
s=s.replace("const APP_VERSION = '2.261.0';","const APP_VERSION = '2.262.0';")
k="      { v: '2.261.0',"; assert s.count(k)==1
s=s.replace(k,"      { v: '2.262.0', date: '2026-12-20', how: ['แตะป้ายยศบนไทม์ไลน์ตัวเองแล้วมีวงเวทมนตร์และประกายพุ่งออกมา พร้อมเปิดตารางยศทั้งหมด ยศทีมงาน และยศนักเดินทางที่ได้จากการเข้าแอปสะสมวัน (มือใหม่ ผู้ร่วมทาง ชาวบ้านประจำ นักผจญภัย ผู้กล้า ตำนาน)'], pub: ['แตะป้ายยศมีเอฟเฟกต์เวทมนตร์และดูยศทั้งหมดได้'], items: ['แตะป้ายยศบนไทม์ไลน์เพื่อดูเวทมนตร์และตารางยศทั้งหมด'] },\n"+k)
open(p,'w',encoding='utf-8').write(s)
