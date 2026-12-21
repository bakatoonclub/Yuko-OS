import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.359.0';","const APP_VERSION = '2.360.0';")
rep("{ v: '2.359.0'", "{ v: '2.360.0', date: '2026-12-21', pub: ['✦ เมนูลัดผู้ช่วย (ใหม่!): แตะปุ่ม ✦ กลางแถบล่าง (มือถือ) แล้วเมนูจะกางออกเป็นพัด มีชื่อ+คำอธิบายสั้นๆ ของแต่ละระบบ — ตลาด สนามฝึก Quick Play ปาร์ตี้ โค้ดรับของ ภารกิจ น้องสัตว์เลี้ยง และแชตผู้ช่วย แตะแล้วเข้าได้ทันที • บนคอมมีปุ่ม ✦ ลอยมุมขวาล่าง กดแล้วเปิดเป็นแผงการ์ด 2 คอลัมน์ • ข้อมูลเป็นชุดเดียวกับบัญชีของคุณทุกอุปกรณ์'], dev: ['#rwFan: launcher ใหม่ — มือถือ (<lg) พัดแนวตั้งโค้งจาก #yukoOrb, คอม (>=lg) ปุ่ม #rwFanD + แผง #rwFanP แยก CSS/DOM คนละชุด', 'รายการเมนู FAN[] ชุดเดียว เรียก window.rwPetMarket/rwArenaTrain/rwQuickPlay/rwPartyOpen/rwRedeemOpen/rwPetStatus + คลิก #rwQsCard; ซ่อนอัตโนมัติถ้า API ยังไม่โหลด', 'window.rwAiOpen เปิดแชตผู้ช่วยเดิม; คลิก orb เปลี่ยนจาก open() เป็น toggle พัด', 'ไม่มีข้อมูลใหม่/ไม่มี rules ใหม่ — อ่านผ่าน API เดิมที่ผูกกับ uid'], items: [] },\n      { v: '2.359.0'")
rep("function close() { $('aiAssistModal').classList.add('hidden'); }","function close() { $('aiAssistModal').classList.add('hidden'); }\n      window.rwAiOpen = open;")
rep("if (t.closest('#yukoOrb')) { open(); return; }","if (t.closest('#yukoOrb')) { if (window.rwFanToggle) window.rwFanToggle(); else open(); return; }")
rep("    html.yuko-low-spec .orb::before, html.yuko-low-spec .orb-aura { animation: none; }","""    html.yuko-low-spec .orb::before, html.yuko-low-spec .orb-aura { animation: none; }
    /* v2.360 เมนูลัดผู้ช่วย: มือถือ=พัดโค้งจากปุ่ม ✦ / คอม=ปุ่มลอย+แผงการ์ด (แยกกันชัดเจน) */
    #rwFanBg { position: fixed; inset: 0; z-index: 9100; background: rgba(8, 5, 20, .55); backdrop-filter: blur(3px); opacity: 0; pointer-events: none; transition: opacity .25s; }
    #rwFanBg.on { opacity: 1; pointer-events: auto; }
    #rwFanM { position: fixed; left: 0; right: 0; z-index: 9101; pointer-events: none; }
    .rwFi { position: absolute; left: 50%; bottom: 0; width: min(300px, 82vw); display: flex; align-items: center; gap: 10px; padding: 8px 14px 8px 8px; border-radius: 18px; color: #fff; text-align: left; border: 1px solid rgba(255,255,255,.18); background: linear-gradient(135deg, rgba(76,58,138,.96), rgba(21,13,43,.97)); box-shadow: 0 8px 24px rgba(0,0,0,.45), 0 0 0 1px rgba(168,85,247,.25); opacity: 0; transform: translate(-50%, 0) scale(.3); transition: transform .42s cubic-bezier(.2,1.3,.4,1), opacity .22s; transition-delay: calc(var(--i) * 38ms); pointer-events: none; }
    #rwFanM.on .rwFi { opacity: 1; transform: translate(calc(-50% + var(--dx)), calc(var(--dy) * -1)) scale(1); pointer-events: auto; }
    #rwFanM:not(.on) .rwFi { transition-delay: calc((8 - var(--i)) * 14ms); }
    .rwFi:active { scale: .96; }
    .rwFi .ic { width: 40px; height: 40px; border-radius: 14px; display: flex; align-items: center; justify-content: center; font-size: 22px; background: rgba(255,255,255,.12); flex: none; }
    .rwFi b { display: block; font-size: 13px; font-weight: 800; line-height: 1.15; }
    .rwFi small { display: block; font-size: 10.5px; color: #c4b5fd; line-height: 1.2; margin-top: 2px; }
    #yukoOrb.fan-on .orb { transform: rotate(135deg); transition: transform .35s cubic-bezier(.2,1.3,.4,1); }
    #yukoOrb .orb { transition: transform .35s cubic-bezier(.2,1.3,.4,1); }
    #rwFanD { position: fixed; right: 22px; bottom: 22px; z-index: 9101; width: 58px; height: 58px; border-radius: 50%; border: 0; background: none; display: none; align-items: center; justify-content: center; cursor: pointer; }
    #rwFanD .orb { margin-top: 0; transition: transform .35s cubic-bezier(.2,1.3,.4,1); } #rwFanD:hover .orb { transform: scale(1.08); } #rwFanD.fan-on .orb { transform: rotate(135deg); }
    #rwFanP { position: fixed; right: 22px; bottom: 94px; z-index: 9101; width: 420px; max-width: calc(100vw - 44px); padding: 14px; border-radius: 22px; border: 1px solid rgba(255,255,255,.16); background: radial-gradient(500px 240px at 10% -10%, rgba(168,85,247,.4), transparent 60%), #0e0a1f; box-shadow: 0 20px 60px rgba(0,0,0,.6); display: none; grid-template-columns: 1fr 1fr; gap: 8px; transform-origin: 100% 100%; }
    #rwFanP.on { display: grid; animation: rwFanPop .3s cubic-bezier(.2,1.3,.4,1); }
    #rwFanP .hd { grid-column: 1 / -1; color: #fff; font-weight: 900; font-size: 14px; padding: 2px 4px 4px; }
    #rwFanP .rwFi { position: static; width: auto; opacity: 1; transform: none; pointer-events: auto; transition: background .2s, transform .2s; cursor: pointer; }
    #rwFanP .rwFi:hover { transform: translateY(-2px); border-color: rgba(196,181,253,.6); }
    @keyframes rwFanPop { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: none; } }
    @media (min-width: 1024px) { #rwFanD { display: flex; } }
    @media (max-width: 1023px) { #rwFanP, #rwFanD { display: none !important; } }
    @media (min-width: 1024px) { #rwFanM, #rwFanBg.m { display: none !important; } }
    html.yuko-low-spec #rwFanBg { backdrop-filter: none; }""")
rep("  <div id=\"aiAssistModal\" class=\"hidden fixed inset-0 z-[9150]","""  <div id="rwFanBg"></div><div id="rwFanM"></div>
  <button type="button" id="rwFanD" title="เมนูลัดผู้ช่วย" aria-label="เมนูลัดผู้ช่วย"><span class="orb-aura" style="top:-10px"></span><span class="orb"><span class="orb-in">✦</span></span></button>
  <div id="rwFanP"></div>
  <div id="aiAssistModal" class="hidden fixed inset-0 z-[9150]""")
js = r"""
  /* ===== v2.360 เมนูลัดผู้ช่วย (มือถือ=พัด / คอม=แผงการ์ด) ===== */
  (function () {
    function qs(id) { return document.getElementById(id); }
    function cl(sel) { var b = typeof sel === 'string' ? qs(sel) : null; if (b) b.click(); }
    var FAN = [
      { ic: '✦', t: 'คุยกับผู้ช่วย', d: 'สั่งงาน โพสต์ ส่งข้อความ', ok: function () { return !!window.rwAiOpen; }, go: function () { window.rwAiOpen(); } },
      { ic: '🐾', t: 'น้องสัตว์เลี้ยง', d: 'ดูสถานะ ป้อนอาหาร แชต', ok: function () { return !!window.rwPetStatus; }, go: function () { window.rwPetStatus(); } },
      { ic: '🛍️', t: 'ตลาด', d: 'อาหาร ยา ชุดแต่งตัว', ok: function () { return !!window.rwPetMarket; }, go: function () { window.rwPetMarket(); } },
      { ic: '🥊', t: 'สนามฝึกซ้อม', d: 'บังคับน้องสู้ เก็บ EXP', ok: function () { return !!window.rwArenaTrain; }, go: function () { window.rwArenaTrain(); } },
      { ic: '⚡', t: 'Quick Play', d: 'จับคู่ด่วน สู้เอารางวัล', ok: function () { return !!window.rwQuickPlay; }, go: function () { window.rwQuickPlay(); } },
      { ic: '👥', t: 'ปาร์ตี้', d: 'รวมทีม 5 คน แชต+ไมค์', ok: function () { return !!window.rwPartyOpen; }, go: function () { window.rwPartyOpen(); } },
      { ic: '🎟️', t: 'ใส่โค้ดรับของ', d: 'รับเหรียญ ไอเทม สัตว์', ok: function () { return !!window.rwRedeemOpen; }, go: function () { window.rwRedeemOpen(); } },
      { ic: '📜', t: 'ภารกิจประจำวัน', d: 'ทำภารกิจ รับรางวัล', ok: function () { return !!qs('rwQsCard'); }, go: function () { cl('rwQsCard'); } }
    ];
    var isOn = false, last = 0;
    function mk(f, i) { var b = document.createElement('button'); b.type = 'button'; b.className = 'rwFi'; b.style.setProperty('--i', i); b.innerHTML = '<span class="ic">' + f.ic + '</span><span><b>' + f.t + '</b><small>' + f.d + '</small></span>'; b.addEventListener('click', function () { setOn(false); setTimeout(function () { try { f.go(); } catch (e) {} }, 260); }); return b; }
    function mobile() { return window.innerWidth < 1024; }
    function build() {
      var list = FAN.filter(function (f) { try { return f.ok(); } catch (e) { return false; } });
      var m = qs('rwFanM'), p = qs('rwFanP'); if (!m || !p) return;
      m.innerHTML = ''; p.innerHTML = '<div class="hd">✦ เมนูลัดผู้ช่วย</div>';
      var o = qs('yukoOrb'), r = o ? o.getBoundingClientRect() : { top: window.innerHeight - 70 };
      m.style.top = '0'; m.style.height = '0'; m.style.bottom = 'auto';
      var base = window.innerHeight - r.top + 8, n = list.length;
      list.forEach(function (f, i) {
        var b = mk(f, i); var t = i / Math.max(1, n - 1);
        b.style.setProperty('--dy', (base + i * 54) + 'px'); b.style.setProperty('--dx', Math.round(Math.sin(t * Math.PI) * -22 + (t - .5) * 26) + 'px');
        b.style.top = (window.innerHeight) + 'px'; b.style.bottom = 'auto'; m.appendChild(b); p.appendChild(mk(f, i));
      });
      m.style.height = '0';
    }
    function setOn(v) {
      isOn = v; var bg = qs('rwFanBg'), m = qs('rwFanM'), p = qs('rwFanP'), o = qs('yukoOrb'), d = qs('rwFanD');
      if (v) { build(); try { navigator.vibrate && navigator.vibrate(10); } catch (e) {} }
      bg.classList.toggle('on', v); bg.classList.toggle('m', mobile());
      if (mobile()) { m.classList.toggle('on', v); if (o) o.classList.toggle('fan-on', v); }
      else { p.classList.toggle('on', v); if (d) d.classList.toggle('fan-on', v); }
      if (!v) { m.classList.remove('on'); p.classList.remove('on'); if (o) o.classList.remove('fan-on'); if (d) d.classList.remove('fan-on'); }
    }
    window.rwFanToggle = function () { if (Date.now() - last < 250) return; last = Date.now(); setOn(!isOn); };
    document.addEventListener('click', function (e) { var t = e.target; if (!t || !t.closest) return; if (t.closest('#rwFanD')) { window.rwFanToggle(); return; } if (isOn && (t.id === 'rwFanBg')) setOn(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOn) setOn(false); });
    window.addEventListener('resize', function () { if (isOn) setOn(false); });
  })();
"""
rep("</script>\n</body>", "</script>\n<script>"+js+"</script>\n</body>")
open(path,'w',encoding='utf-8').write(s)
