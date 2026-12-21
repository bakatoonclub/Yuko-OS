p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("const APP_VERSION = '2.277.1';","const APP_VERSION = '2.278.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.278.0', date: '2026-12-21', how: ['ปุ่มภารกิจประจำวันลอยบนหน้าจอ: มีออร่าเรืองแสงเมื่อมีภารกิจใหม่/รับรางวัลได้ ลากไปวางที่ไหนก็ได้ ปล่อยแล้วดีดเกาะขอบจออย่างนุ่มนวล', 'ถ้าไม่ได้แตะ ปุ่มจะแอบซ่อนครึ่งตัวที่ขอบจอ (อีสเตอร์เอ้ก) ชี้/แตะเพื่อให้โผล่ออกมา', 'ทำครบทุกภารกิจแล้วปุ่มเด้งดีด ออร่าดับ และเลื่อนไปเก็บที่มุมจอ • ปิดได้ที่ เมนู › 🎛️ ลูกเล่น & ธีม'], pub: ['ปุ่มภารกิจประจำวันลอยบนจอ ลากเล่นได้ แอบซ่อนที่ขอบจอ'], items: ['ปุ่มภารกิจลอย: ลากได้ มีออร่า ซ่อนที่ขอบจอเมื่อไม่ใช้ และเก็บเข้ามุมเมื่อทำครบ'] },\n")
rep("      function qBadge() { const b = document.getElementById('rwQsBd');","      function qBadge() { try { qOrbSync(); } catch (e) {} const b = document.getElementById('rwQsBd');")
rep("['xmas', '🎄 ธีมคริสต์มาส'","['qorb', '📜 ปุ่มภารกิจลอย', 'ปุ่มเรืองแสงลากได้ ซ่อนที่ขอบจอเมื่อไม่ใช้ เก็บเข้ามุมเมื่อทำครบทุกภารกิจ', true],\n        ['xmas', '🎄 ธีมคริสต์มาส'")
ORB = r"""      window.rwQuest = { open: qOpen, add: qAdd, ready: qReady };
      /* ===== v2.278 ปุ่มภารกิจลอย: ออร่า • ลากได้ • ดีดเกาะขอบจอ • ซ่อนครึ่งตัวเมื่อไม่แตะ • ครบแล้วเด้งเก็บมุมจอ ===== */
      const QO = { el: null, s: 'r', fy: .5, x: 0, y: 0, dr: null, tuck: true, tm: 0, bt: 0, lastReady: -1, day: '', done: false };
      const qoSz = function () { return QO.done ? 40 : 58; };
      const qoRm = function () { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); };
      function qoCss() {
        if (document.getElementById('rwQoCss')) return; const c = document.createElement('style'); c.id = 'rwQoCss';
        c.textContent = '#rwQOrb{position:fixed;left:0;top:0;z-index:8100;width:58px;height:58px;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;transition:transform .42s cubic-bezier(.2,1.35,.4,1),opacity .3s,width .3s,height .3s;will-change:transform;-webkit-tap-highlight-color:transparent}'
          + '#rwQOrb.d40{width:40px;height:40px}#rwQOrb.dr{transition:width .3s,height .3s,opacity .3s;cursor:grabbing}#rwQOrb.tk{opacity:.62}'
          + '#rwQOrb .ao{position:absolute;inset:-10px;border-radius:50%;background:conic-gradient(from 0deg,#fde047,#f472b6,#60a5fa,#34d399,#fde047);filter:blur(8px);opacity:0;transition:opacity .5s;animation:rwQoSp 3.2s linear infinite;pointer-events:none}'
          + '#rwQOrb.att .ao{opacity:.9}#rwQOrb.att .rg{opacity:1}'
          + '#rwQOrb .rg{position:absolute;inset:-2px;border-radius:50%;border:2px solid rgba(253,224,71,.85);opacity:0;pointer-events:none;animation:rwQoPl 1.8s ease-out infinite}'
          + '#rwQOrb .ic{position:absolute;inset:0;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:27px;line-height:1;background:radial-gradient(circle at 35% 28%,#6366f1,#312e81 70%);border:1.5px solid rgba(253,224,71,.8);box-shadow:0 4px 14px rgba(0,0,0,.5);transition:font-size .3s}'
          + '#rwQOrb.d40 .ic{font-size:18px;background:radial-gradient(circle at 35% 28%,#475569,#1e293b 70%);border-color:rgba(148,163,184,.6)}'
          + '#rwQOrb .bd{position:absolute;right:-3px;top:-3px;min-width:19px;height:19px;padding:0 5px;border-radius:999px;background:#ef4444;color:#fff;font:800 11px/19px system-ui,sans-serif;text-align:center;display:none;box-shadow:0 2px 6px rgba(0,0,0,.4)}'
          + '#rwQOrb .bb{position:absolute;top:50%;translate:0 -50%;white-space:nowrap;padding:7px 12px;border-radius:14px;background:rgba(15,23,42,.96);border:1px solid rgba(165,180,252,.5);color:#fff;font-size:12px;font-weight:700;opacity:0;pointer-events:none;transition:opacity .25s}'
          + '#rwQOrb.sr .bb{right:calc(100% + 8px)}#rwQOrb.sl .bb{left:calc(100% + 8px)}#rwQOrb .bb.sh{opacity:1}'
          + '#rwQOrb.bn .ic{animation:rwQoBn .8s cubic-bezier(.3,1.6,.5,1)}'
          + '@keyframes rwQoSp{to{transform:rotate(360deg)}}@keyframes rwQoPl{0%{transform:scale(1);opacity:.9}100%{transform:scale(1.7);opacity:0}}'
          + '@keyframes rwQoBn{0%{transform:scale(1)}25%{transform:scale(1.35,.7)}50%{transform:translateY(-18px) scale(.9,1.15)}75%{transform:scale(1.12,.9)}100%{transform:scale(1)}}'
          + 'html.rw-lite #rwQOrb .ao,html.rw-lite #rwQOrb .rg{animation:none}@media (prefers-reduced-motion:reduce){#rwQOrb,#rwQOrb .ao,#rwQOrb .rg,#rwQOrb.bn .ic{animation:none;transition:none}}';
        document.head.appendChild(c);
      }
      function qoPos() {
        const el = QO.el; if (!el || QO.dr) return; const W = window.innerWidth, H = window.innerHeight, z = qoSz();
        const y = Math.max(72, Math.min(H - 120 - z, QO.fy * H)); const x = QO.s === 'l' ? 6 : W - z - 6;
        const peek = QO.done ? .6 : (el.classList.contains('att') ? .4 : .58); const off = QO.tuck ? (QO.s === 'l' ? -z * peek : z * peek) : 0;
        QO.x = x; QO.y = y; el.style.transform = 'translate3d(' + Math.round(x + off) + 'px,' + Math.round(y) + 'px,0)';
        el.classList.toggle('tk', QO.tuck); el.classList.toggle('sl', QO.s === 'l'); el.classList.toggle('sr', QO.s !== 'l'); el.classList.toggle('d40', QO.done);
      }
      function qoWake(ms) { clearTimeout(QO.tm); QO.tuck = false; qoPos(); QO.tm = setTimeout(function () { if (QO.dr) return; QO.tuck = true; qoPos(); }, ms || 3500); }
      function qoSay(t, ms) { const el = QO.el; if (!el) return; const b = el.querySelector('.bb'); b.textContent = t; b.classList.add('sh'); clearTimeout(QO.bt); QO.bt = setTimeout(function () { b.classList.remove('sh'); }, ms || 3800); qoWake((ms || 3800) + 600); }
      function qoBurst() {
        if (qoRm() || !QO.el) return; const r = QO.el.getBoundingClientRect(); const em = ['✨', '⭐', '✨', '🎁', '✨'];
        for (let i = 0; i < 5; i++) { const p = document.createElement('span'); p.className = 'rwManP'; p.textContent = em[i]; p.style.left = (r.left + r.width / 2 - 7) + 'px'; p.style.top = (r.top + 6) + 'px'; p.style.setProperty('--dx', ((i - 2) * 20) + 'px'); document.body.appendChild(p); setTimeout(function () { p.remove(); }, 1050); }
      }
      function qoMake() {
        qoCss(); let sv = {}; try { sv = JSON.parse(localStorage.getItem('rw_qorb') || '{}'); } catch (e) {}
        QO.s = sv.s === 'l' ? 'l' : 'r'; QO.fy = typeof sv.fy === 'number' ? Math.max(.1, Math.min(.9, sv.fy)) : .55;
        const el = document.createElement('div'); el.id = 'rwQOrb'; el.setAttribute('role', 'button'); el.setAttribute('aria-label', 'ภารกิจประจำวัน');
        el.innerHTML = '<i class="ao"></i><i class="rg"></i><span class="ic">📜</span><b class="bd"></b><span class="bb"></span>'; document.body.appendChild(el); QO.el = el; QO.tuck = true;
        el.style.transform = 'translate3d(' + (QO.s === 'l' ? -80 : window.innerWidth + 40) + 'px,' + Math.round(QO.fy * window.innerHeight) + 'px,0)'; /* เริ่มนอกจอ แล้วพุ่งเข้ามา */
        requestAnimationFrame(function () { requestAnimationFrame(function () { qoWake(4200); }); });
        el.addEventListener('pointerdown', function (e) { if (e.button > 0) return; QO.dr = { sx: e.clientX, sy: e.clientY, ox: QO.x, oy: QO.y, mv: false }; clearTimeout(QO.tm); try { el.setPointerCapture(e.pointerId); } catch (x) {} });
        el.addEventListener('pointermove', function (e) {
          const d = QO.dr; if (!d) return; const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
          if (!d.mv && Math.hypot(dx, dy) > 6) { d.mv = true; el.classList.add('dr'); el.classList.remove('tk'); QO.tuck = false; }
          if (d.mv) { const W = window.innerWidth, H = window.innerHeight, z = qoSz(); QO.x = Math.max(0, Math.min(W - z, d.ox + dx)); QO.y = Math.max(60, Math.min(H - 100 - z, d.oy + dy)); el.style.transform = 'translate3d(' + Math.round(QO.x) + 'px,' + Math.round(QO.y) + 'px,0) scale(1.1)'; e.preventDefault(); }
        });
        const up = function (e) {
          const d = QO.dr; if (!d) return; QO.dr = null; el.classList.remove('dr'); try { el.releasePointerCapture(e.pointerId); } catch (x) {}
          if (d.mv) { const W = window.innerWidth, H = window.innerHeight; QO.s = QO.x + qoSz() / 2 < W / 2 ? 'l' : 'r'; QO.fy = QO.y / H; try { localStorage.setItem('rw_qorb', JSON.stringify({ s: QO.s, fy: QO.fy })); } catch (x) {} qoWake(2600); return; }
          const Q = qDay(); if (Q && !Q.acc) { Q.acc = 1; save(); qOrbSync(); } qoBurst(); try { beep(660, 990); } catch (x) {} qOpen(); qoWake(2600);
        };
        el.addEventListener('pointerup', up); el.addEventListener('pointercancel', function (e) { if (QO.dr) { QO.dr = null; el.classList.remove('dr'); qoPos(); } });
        el.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && !QO.dr) qoWake(2600); });
        qoPos();
      }
      function qoRemove() { clearTimeout(QO.tm); clearTimeout(QO.bt); if (QO.el) QO.el.remove(); QO.el = null; QO.day = ''; QO.lastReady = -1; QO.done = false; }
      function qOrbSync() {
        const want = !!(S && window.rwFx && window.rwFx.on('qorb', true) && window.rwFx.on('pet', true)); const Q = want ? qDay() : null;
        if (!want || !Q) { qoRemove(); return; }
        const ready = qReady(), done = !!Q.bn; const fresh = !QO.el; if (fresh) qoMake(); const el = QO.el;
        el.classList.toggle('att', !done && (ready > 0 || !Q.acc));
        const bd = el.querySelector('.bd'); bd.textContent = ready || ''; bd.style.display = !done && ready ? 'inline-block' : 'none';
        el.querySelector('.ic').textContent = done ? '✅' : '📜';
        if (done && !QO.done) { QO.done = true; QO.s = 'r'; QO.fy = 1; el.classList.remove('att'); el.classList.add('bn'); setTimeout(function () { el.classList.remove('bn'); }, 900); qoBurst(); qoSay('ครบทุกภารกิจแล้ว! 🎉', 2600); setTimeout(function () { QO.tuck = true; qoPos(); }, 3200); }
        else if (!done && QO.done) { QO.done = false; qoPos(); }
        if (QO.day !== Q.d) { QO.day = Q.d; if (!done) setTimeout(function () { qoSay(Q.acc ? '📜 ภารกิจวันนี้พร้อมแล้ว' : '📜 ภารกิจใหม่มาแล้ว! แตะเพื่อรับ', 4200); }, fresh ? 900 : 100); }
        else if (!done && ready > QO.lastReady && ready > 0) qoSay('🎁 รับรางวัลได้แล้ว!', 3200);
        QO.lastReady = ready; qoPos();
      }
      window.addEventListener('resize', function () { qoPos(); }, { passive: true }); window.addEventListener('rwfx', function () { try { qOrbSync(); } catch (e) {} });
      setInterval(function () { if (document.visibilityState === 'visible') { try { qOrbSync(); } catch (e) {} } }, 30000); setTimeout(function () { try { qOrbSync(); } catch (e) {} }, 2500);
      window.rwQuestOrb = { sync: qOrbSync, state: function () { return { on: !!QO.el, done: QO.done, tuck: QO.tuck, s: QO.s, att: !!(QO.el && QO.el.classList.contains('att')) }; } };
"""
rep("      window.rwQuest = { open: qOpen, add: qAdd, ready: qReady };\n", ORB)
open(p,'w',encoding='utf-8').write(s); print('ok')
