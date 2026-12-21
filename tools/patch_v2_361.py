import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.360.0';","const APP_VERSION = '2.361.0';")
rep("{ v: '2.360.0'", "{ v: '2.361.0', date: '2026-12-21', pub: ['✨ เมนูลัดผู้ช่วย ✦ มีเสียงฟรุ้งฟริ้งแบบสุ่มทุกครั้งที่เปิด/ปิด/แตะเมนู + เอฟเฟกต์วงแหวนออร่า ประกายลอย และเมนูเด้งเข้า-ออกแบบสมูท แต่ละครั้งไม่ซ้ำกัน (ปิดเสียงได้ตามการตั้งค่าเสียงของแอป)'], dev: ['rwFan: WebAudio sparkle สุ่มโน้ตเพนทาโทนิก (เปิดขึ้น/ปิดลง/แตะ) เคารพ window.__rwMute, ออร่า .rwFx ring+spark, สุ่ม --rot/--dx jitter ต่อรอบ, ออร่าเรืองที่ไอเทม', 'prefers-reduced-motion/yuko-low-spec: ปิด particle'], items: [] },\n      { v: '2.360.0'")
rep("    html.yuko-low-spec #rwFanBg { backdrop-filter: none; }","""    html.yuko-low-spec #rwFanBg { backdrop-filter: none; }
    .rwFx { position: fixed; z-index: 9102; pointer-events: none; border-radius: 50%; }
    .rwFx.ring { border: 2px solid #c4b5fd; box-shadow: 0 0 18px #a855f7, inset 0 0 14px rgba(168,85,247,.6); animation: rwRing .85s ease-out forwards; }
    .rwFx.sp { width: 8px; height: 8px; background: radial-gradient(circle, #fff, #fbbf24 55%, transparent 70%); animation: rwSp var(--t) ease-out forwards; }
    @keyframes rwRing { from { transform: scale(.2); opacity: .95; } to { transform: scale(5); opacity: 0; } }
    @keyframes rwSp { 0% { transform: translate(0,0) scale(.4); opacity: 1; } 100% { transform: translate(var(--x), var(--y)) scale(1.1) rotate(180deg); opacity: 0; } }
    #rwFanM.on .rwFi { animation: rwGlow 2.6s ease-in-out infinite; animation-delay: calc(var(--i) * 140ms); rotate: 0deg; }
    #rwFanM .rwFi { rotate: var(--rot, 0deg); transition-property: transform, opacity, rotate; }
    #rwFanM.on .rwFi { rotate: 0deg; }
    @keyframes rwGlow { 0%, 100% { box-shadow: 0 8px 24px rgba(0,0,0,.45), 0 0 0 1px rgba(168,85,247,.25); } 50% { box-shadow: 0 8px 24px rgba(0,0,0,.45), 0 0 18px 2px rgba(168,85,247,.65); } }
    #rwFanP .rwFi { animation: rwPIn .4s cubic-bezier(.2,1.3,.4,1) both; animation-delay: calc(var(--i) * 40ms); }
    @keyframes rwPIn { from { opacity: 0; transform: translateY(14px) scale(.8); } to { opacity: 1; transform: none; } }
    html.yuko-low-spec .rwFx.sp { display: none; } @media (prefers-reduced-motion: reduce) { .rwFx.sp, #rwFanM.on .rwFi { animation: none; } }""")
rep("    var isOn = false, last = 0;","""    var isOn = false, last = 0;
    var AC0 = null, SC = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5, 1567.98];
    function ping(f, t, d, v, ty) { try { var c = AC0, o = c.createOscillator(), g = c.createGain(); o.type = ty || 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + 0.05); } catch (e) {} }
    function snd(kind) {
      try {
        if (window.__rwMute) return; var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; if (!AC0) AC0 = new AC(); if (AC0.state === 'suspended') AC0.resume();
        var t = AC0.currentTime + 0.01, n = kind === 'tap' ? 2 : 5 + Math.floor(Math.random() * 3), st = Math.floor(Math.random() * 4), dir = kind === 'close' ? -1 : 1;
        for (var i = 0; i < n; i++) { var k = dir > 0 ? st + i + (Math.random() < .3 ? 1 : 0) : st + n - i; k = Math.max(0, Math.min(SC.length - 1, k)); var f = SC[k] * (kind === 'close' ? 0.5 : 1); ping(f, t + i * (0.055 + Math.random() * 0.03), 0.28 + Math.random() * 0.2, 0.07, i % 2 ? 'triangle' : 'sine'); ping(f * 2.01, t + i * 0.06 + 0.01, 0.16, 0.025, 'sine'); }
      } catch (e) {}
    }
    function fx(x, y, burst) {
      try {
        var low = document.documentElement.classList.contains('yuko-low-spec');
        [0, 140].forEach(function (dl) { var r = document.createElement('div'); r.className = 'rwFx ring'; r.style.cssText = 'left:' + (x - 20) + 'px;top:' + (y - 20) + 'px;width:40px;height:40px;animation-delay:' + dl + 'ms'; document.body.appendChild(r); setTimeout(function () { r.remove(); }, 1100 + dl); });
        if (low || !burst) return;
        for (var i = 0; i < 14; i++) { var s = document.createElement('div'); s.className = 'rwFx sp'; var a = Math.random() * Math.PI * 2, d = 50 + Math.random() * 130; s.style.cssText = 'left:' + x + 'px;top:' + y + 'px;--x:' + Math.round(Math.cos(a) * d) + 'px;--y:' + Math.round(Math.sin(a) * d - 40) + 'px;--t:' + (0.7 + Math.random() * 0.7) + 's;animation-delay:' + Math.round(Math.random() * 160) + 'ms'; document.body.appendChild(s); setTimeout(function () { s.remove(); }, 1700); }
      } catch (e) {}
    }
    function orbXY() { var o = mobile() ? qs('yukoOrb') : qs('rwFanD'); var r = o ? o.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight - 40, width: 0, height: 0 }; return [r.left + r.width / 2, r.top + r.height / 2 - (mobile() ? 14 : 0)]; }""")
rep("b.addEventListener('click', function () { setOn(false); setTimeout(","b.addEventListener('click', function (ev) { snd('tap'); fx(ev.clientX || 0, ev.clientY || 0, false); setOn(false, true); setTimeout(")
rep("    function setOn(v) {\n      isOn = v;","    function setOn(v, quiet) {\n      isOn = v; if (!quiet) { snd(v ? 'open' : 'close'); var xy = orbXY(); fx(xy[0], xy[1], v); }")
rep("b.style.top = (window.innerHeight) + 'px';","b.style.setProperty('--rot', (Math.random() * 40 - 20).toFixed(1) + 'deg'); b.style.top = (window.innerHeight) + 'px';")
open(path,'w',encoding='utf-8').write(s)
