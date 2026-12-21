p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("const APP_VERSION = '2.276.0';","const APP_VERSION = '2.277.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.277.0', date: '2026-12-21', how: ['ธีมคริสต์มาส (1 ธ.ค.–7 ม.ค.): ไฟประดับสีแดงเขียวทองบนแถบเมนู หิมะตก และน้องสโนว์แมนเด้งดึ๋ง เปิด/ปิดแยกได้ที่ เมนู › 🎛️ ลูกเล่น & ธีม', 'หิมะลดจำนวนเองในเครื่องที่ช้า หยุดตอนสลับแอป และไม่แสดงถ้าเครื่องตั้งลดการเคลื่อนไหว'], pub: ['ธีมคริสต์มาส หิมะตก และน้องสโนว์แมน'], items: ['ธีมคริสต์มาส: หิมะตก ไฟประดับ และน้องสโนว์แมนบนแถบเมนู (ปิดได้ที่ 🎛️ ลูกเล่น & ธีม)'] },\n")
MOD = r"""    // ===== v2.277 ธีมคริสต์มาส: ไฟประดับ + หิมะตก (canvas เบาๆ) + น้องสโนว์แมนเด้งดึ๋ง • ทำงานเฉพาะ 1 ธ.ค.–7 ม.ค. =====
    (function () {
      const X = { force: null };
      function season() { if (X.force != null) return X.force; const d = new Date(), m = d.getMonth(), day = d.getDate(); return (m === 11) || (m === 0 && day <= 7); }
      function fx(k) { return !!(window.rwFx && window.rwFx.on(k, true)); }
      function reduced() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
      function lite() { return document.documentElement.classList.contains('rw-lite'); }
      const st = document.createElement('style'); st.id = 'rwXmasCss';
      st.textContent = 'html.rw-xmas .fb-floating-nav::before{content:"";position:absolute;left:14px;right:14px;top:-3px;height:6px;border-radius:6px;pointer-events:none;'
        + 'background:radial-gradient(circle,#ff4d5e 0 2px,transparent 3px) 0 50%/36px 6px repeat-x,radial-gradient(circle,#3ddc84 0 2px,transparent 3px) 12px 50%/36px 6px repeat-x,radial-gradient(circle,#ffd166 0 2px,transparent 3px) 24px 50%/36px 6px repeat-x;'
        + 'filter:drop-shadow(0 0 3px rgba(255,209,102,.8));animation:rwXmTw 2.4s ease-in-out infinite}'
        + '@keyframes rwXmTw{0%,100%{opacity:1}50%{opacity:.55}}'
        + '#rwSnow{position:fixed;inset:0;width:100vw;height:100dvh;pointer-events:none;z-index:9000}'
        + '#rwMan{position:fixed;z-index:41;width:34px;height:34px;display:flex;align-items:center;justify-content:center;font-size:26px;line-height:1;background:none;border:0;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent;filter:drop-shadow(0 2px 4px rgba(0,0,0,.45));animation:rwManIdle 2.8s ease-in-out infinite;transform-origin:50% 100%}'
        + '#rwMan.j{animation:rwManJ .7s cubic-bezier(.3,1.6,.5,1)}'
        + '@keyframes rwManIdle{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-3px) rotate(3deg)}}'
        + '@keyframes rwManJ{0%{transform:scale(1,1)}20%{transform:scale(1.25,.75)}45%{transform:translateY(-16px) scale(.85,1.2)}70%{transform:translateY(0) scale(1.15,.88)}100%{transform:scale(1,1)}}'
        + '.rwManP{position:fixed;z-index:42;pointer-events:none;font-size:14px;animation:rwManP 1s ease-out forwards}'
        + '@keyframes rwManP{0%{opacity:1;transform:translate(0,0) scale(.6)}100%{opacity:0;transform:translate(var(--dx),-46px) scale(1.1)}}'
        + 'html.rw-lite #rwMan{animation:none}html.rw-lite.rw-xmas .fb-floating-nav::before{animation:none}'
        + '@media (prefers-reduced-motion:reduce){#rwMan,#rwMan.j,html.rw-xmas .fb-floating-nav::before{animation:none}}';
      document.head.appendChild(st);
      /* ----- หิมะ ----- */
      let cv = null, ctx = null, flakes = [], raf = 0, last = 0, W = 0, H = 0, dpr = 1;
      function size() { if (!cv) return; dpr = Math.min(window.devicePixelRatio || 1, 2); W = window.innerWidth; H = window.innerHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
      function count() { const desk = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches; const low = window.rwDev && window.rwDev.tier === 'low'; return lite() || low ? 16 : (desk ? 60 : 36); }
      function flake(top) { return { x: Math.random() * W, y: top ? Math.random() * H : -8, r: 1 + Math.random() * 2.6, v: 18 + Math.random() * 34, w: Math.random() * 6.28, a: .45 + Math.random() * .5 }; }
      function tick(t) {
        raf = 0; if (!cv) return;
        if (document.visibilityState !== 'visible') return;
        const dt = Math.min(.1, (t - (last || t)) / 1000); last = t;
        ctx.clearRect(0, 0, W, H);
        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i]; f.y += f.v * dt; f.w += dt * 1.3; const x = f.x + Math.sin(f.w) * 12;
          if (f.y > H + 8) { flakes[i] = flake(false); continue; }
          ctx.globalAlpha = f.a; ctx.beginPath(); ctx.arc(x, f.y, f.r, 0, 6.283); ctx.fill();
        }
        raf = requestAnimationFrame(tick);
      }
      function snowOn() {
        if (cv) return; cv = document.createElement('canvas'); cv.id = 'rwSnow'; cv.setAttribute('aria-hidden', 'true'); ctx = cv.getContext('2d');
        if (!ctx) { cv = null; return; }
        document.body.appendChild(cv); size(); ctx.fillStyle = '#fff'; flakes = []; for (let i = 0, n = count(); i < n; i++) flakes.push(flake(true));
        last = 0; raf = requestAnimationFrame(tick);
      }
      function snowOff() { if (raf) cancelAnimationFrame(raf); raf = 0; if (cv) cv.remove(); cv = null; ctx = null; flakes = []; }
      window.addEventListener('resize', function () { if (cv) { size(); ctx.fillStyle = '#fff'; } }, { passive: true });
      document.addEventListener('visibilitychange', function () { if (cv && !raf && document.visibilityState === 'visible') { last = 0; raf = requestAnimationFrame(tick); } });
      /* ----- น้องสโนว์แมน ----- */
      let man = null;
      function place() {
        if (!man) return; const nav = document.querySelector('.fb-floating-nav'); const r = nav && nav.offsetParent !== null ? nav.getBoundingClientRect() : null;
        if (r && r.width) { man.style.left = Math.round(r.right - 44) + 'px'; man.style.top = Math.round(r.top - 30) + 'px'; man.style.right = ''; man.style.bottom = ''; }
        else { man.style.left = ''; man.style.top = ''; man.style.right = '18px'; man.style.bottom = 'calc(env(safe-area-inset-bottom,0px) + 18px)'; }
      }
      function puff() {
        const r = man.getBoundingClientRect(); const em = ['❄️', '✨', '🎁', '❄️'];
        for (let i = 0; i < 4; i++) { const p = document.createElement('span'); p.className = 'rwManP'; p.textContent = em[i]; p.style.left = (r.left + 10) + 'px'; p.style.top = (r.top + 4) + 'px'; p.style.setProperty('--dx', ((i - 1.5) * 18) + 'px'); document.body.appendChild(p); setTimeout(function () { p.remove(); }, 1050); }
      }
      function manOn() {
        if (man) { place(); return; }
        man = document.createElement('button'); man.type = 'button'; man.id = 'rwMan'; man.className = 'rw-nofx'; man.textContent = '⛄'; man.setAttribute('aria-label', 'น้องสโนว์แมน');
        man.addEventListener('click', function () { man.classList.remove('j'); void man.offsetWidth; man.classList.add('j'); if (!reduced()) puff(); try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {} });
        man.addEventListener('animationend', function (e) { if (e.animationName === 'rwManJ') man.classList.remove('j'); });
        document.body.appendChild(man); place();
      }
      function manOff() { if (man) man.remove(); man = null; }
      window.addEventListener('resize', place, { passive: true });
      setInterval(function () { if (man && document.visibilityState === 'visible') place(); }, 2000);
      function apply() {
        const on = season() && fx('xmas');
        document.documentElement.classList.toggle('rw-xmas', on);
        if (on && fx('snow') && !reduced()) { if (cv && flakes.length !== count()) snowOff(); snowOn(); } else snowOff();
        if (on && fx('man')) manOn(); else manOff();
      }
      window.addEventListener('rwfx', apply); window.addEventListener('rwperf', apply);
      window.rwXmas = { apply: apply, setSeason: function (v) { X.force = v; apply(); }, state: function () { return { on: document.documentElement.classList.contains('rw-xmas'), snow: !!cv, man: !!man }; } };
      if (document.body) apply(); else document.addEventListener('DOMContentLoaded', apply);
    })();
"""
rep("    // ===== v2.237.1 ปุ่ม Discord ทางการ", MOD + "    // ===== v2.237.1 ปุ่ม Discord ทางการ")
open(p,'w',encoding='utf-8').write(s); print('ok')
