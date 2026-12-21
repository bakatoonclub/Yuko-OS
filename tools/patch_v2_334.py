p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.333.0';","const APP_VERSION = '2.334.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.334.0', date: '2026-12-21', pub: ['💬 ข้อความแชทเข้าใหม่เด้งเตือนแบบน่ารักผสมเวทมนตร์: ป๊อปอัปเด้งลงมาพร้อมออร่าเรืองแสง ประกายลอยรอบรูปคนส่ง และเสียงกระดิ่งเวทมนตร์ ตอนปิดก็มีเอฟเฟกต์ประกายสลายหายไป จะได้ไม่พลาดข้อความสำคัญ (สายเรียกเข้ายังเสียงเดิม)'], dev: ['wrap triggerIncomingAlert/playIncomingRingTone/closeIncomingAlert (ข้อความเท่านั้น): class rwChIn/rwChOut + สปาร์คเคิล .rwChSp + WebAudio chime 3 โน้ต; auto-dismiss 9 วิ; reduced-motion = ไม่มีอนุภาค'], items: [] },
""")
mod = r'''
    // ===== v2.334 ข้อความแชทเข้าใหม่: เด้งน่ารักผสมเวทมนตร์ + เสียง + ปิดแบบประกายสลาย =====
    (function () {
      const st = document.createElement('style'); st.id = 'rwChFx';
      st.textContent = '@keyframes rwChIn{0%{opacity:0;transform:translate(-50%,-140%) scale(.6) rotate(-6deg)}55%{opacity:1;transform:translate(-50%,10px) scale(1.06) rotate(2deg)}75%{transform:translate(-50%,-4px) scale(.98)}100%{transform:translate(-50%,0) scale(1) rotate(0)}}'
        + '@keyframes rwChOut{0%{opacity:1;transform:translate(-50%,0) scale(1);filter:brightness(1)}40%{transform:translate(-50%,-6px) scale(1.06);filter:brightness(1.6)}100%{opacity:0;transform:translate(-50%,-30px) scale(.4) rotate(8deg);filter:blur(4px)}}'
        + '@keyframes rwChAu{0%,100%{box-shadow:0 0 0 1.5px rgba(167,139,250,.7),0 0 26px rgba(167,139,250,.55),0 14px 40px rgba(0,0,0,.5)}50%{box-shadow:0 0 0 1.5px rgba(244,114,182,.8),0 0 40px rgba(244,114,182,.65),0 14px 40px rgba(0,0,0,.5)}}'
        + '#incomingAlertModal.rwChIn{animation:rwChIn .75s cubic-bezier(.2,1.3,.4,1) both}#incomingAlertModal.rwChIn>div{animation:rwChAu 2.4s ease-in-out infinite;border-color:rgba(196,181,253,.7)!important}'
        + '#incomingAlertModal.rwChOut{animation:rwChOut .38s ease-in both}'
        + '#incomingAlertModal .rwChSp{position:absolute;left:var(--x);top:var(--y);pointer-events:none;font-size:var(--s,14px);animation:rwChSp var(--d,1.8s) ease-in-out var(--dl,0s) infinite;filter:drop-shadow(0 0 6px rgba(253,224,71,.9))}'
        + '@keyframes rwChSp{0%{opacity:0;transform:translateY(8px) scale(.4)}40%{opacity:1;transform:translateY(-8px) scale(1.1) rotate(20deg)}100%{opacity:0;transform:translateY(-26px) scale(.5) rotate(-20deg)}}'
        + '@media (prefers-reduced-motion:reduce){#incomingAlertModal.rwChIn,#incomingAlertModal.rwChIn>div,#incomingAlertModal.rwChOut{animation:none!important}}';
      document.head.appendChild(st);
      let ac = null;
      function chime() {
        try {
          const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = ac || new AC(); if (ac.state === 'suspended') ac.resume().catch(function () {}); const t0 = ac.currentTime;
          [[784, 0], [988, .09], [1319, .18], [1568, .3]].forEach(function (n) { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = n[0]; g.gain.setValueAtTime(.0001, t0 + n[1]); g.gain.exponentialRampToValueAtTime(.12, t0 + n[1] + .02); g.gain.exponentialRampToValueAtTime(.0001, t0 + n[1] + .55); o.connect(g); g.connect(ac.destination); o.start(t0 + n[1]); o.stop(t0 + n[1] + .6); const o2 = ac.createOscillator(), g2 = ac.createGain(); o2.type = 'sine'; o2.frequency.value = n[0] * 2; g2.gain.setValueAtTime(.0001, t0 + n[1]); g2.gain.exponentialRampToValueAtTime(.04, t0 + n[1] + .02); g2.gain.exponentialRampToValueAtTime(.0001, t0 + n[1] + .35); o2.connect(g2); g2.connect(ac.destination); o2.start(t0 + n[1]); o2.stop(t0 + n[1] + .4); });
        } catch (e) {}
      }
      function sparkles(m) {
        m.querySelectorAll('.rwChSp').forEach(function (x) { x.remove(); }); if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return; const em = ['✨', '⭐', '💫', '🌟', '💖', '🫧'];
        m.style.position = m.style.position || 'fixed'; for (let i = 0; i < 9; i++) { const sp = document.createElement('span'); sp.className = 'rwChSp'; sp.textContent = em[i % em.length]; sp.style.setProperty('--x', (4 + Math.random() * 92) + '%'); sp.style.setProperty('--y', (Math.random() * 80 - 14) + '%'); sp.style.setProperty('--s', (11 + Math.random() * 12) + 'px'); sp.style.setProperty('--d', (1.4 + Math.random() * 1.2) + 's'); sp.style.setProperty('--dl', (Math.random() * 1.2) + 's'); m.appendChild(sp); }
      }
      let autoT = 0;
      try {
        const o1 = triggerIncomingAlert;
        triggerIncomingAlert = function (a) {
          const r = o1.apply(this, arguments);
          try { const call = a && (a.type === 'voice' || a.type === 'video'); const m = document.getElementById('incomingAlertModal'); if (m && !call) { m.classList.remove('rwChOut', 'rwChIn'); void m.offsetWidth; m.classList.add('rwChIn'); sparkles(m); clearTimeout(autoT); autoT = setTimeout(function () { if (pendingIncomingAlert === a) closeIncomingAlert(); }, 9000); try { navigator.vibrate && navigator.vibrate([40, 30, 40]); } catch (e) {} } } catch (e) {}
          return r;
        };
        const o2 = playIncomingRingTone;
        playIncomingRingTone = function (isCall) { if (isCall) return o2.apply(this, arguments); chime(); };
        const o3 = closeIncomingAlert; let closing = false;
        closeIncomingAlert = function () {
          const m = document.getElementById('incomingAlertModal'); clearTimeout(autoT);
          if (m && !m.classList.contains('hidden') && m.classList.contains('rwChIn') && !closing && !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) { closing = true; m.classList.remove('rwChIn'); m.classList.add('rwChOut'); setTimeout(function () { m.classList.remove('rwChOut'); closing = false; o3(); }, 380); return; }
          if (!closing) o3();
        };
      } catch (e) {}
    })();
'''
rep("    // ===== v2.236.1 ปุ่ม ✕ โปรไฟล์สมาชิก", mod + "    // ===== v2.236.1 ปุ่ม ✕ โปรไฟล์สมาชิก")
open(p,'w',encoding='utf8').write(s)
