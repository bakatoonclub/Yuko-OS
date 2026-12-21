p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
rep("const APP_VERSION = '2.406.0';","const APP_VERSION = '2.407.0';")
rep("const APP_CHANGELOG = [\n","const APP_CHANGELOG = [\n      { v: '2.407.0', date: '2026-12-21', pub: ['🎨 ธีมและสี: เพิ่มแถบเลื่อนเลือกสีอิสระ — 🌈 เฉดสีเน้น (ทุกสีรุ้ง) • 💡 ความสว่างของสีเน้น • 🌓 ความมืด↔สว่างของพื้นหลัง (เลื่อนได้ต่อเนื่อง ไม่ต้องเลือกแค่มืด/สว่าง) • 🎨 โทนสีพื้นหลัง — เห็นผลทันทีขณะเลื่อน และยังเลือกสีสำเร็จรูปได้เหมือนเดิม'], dev: ['yukoThemeJs: hsl2hex + data-tsl (ah/al สีเน้น, bl/bh พื้นหลัง → mode custom) เก็บค่าใน yuko_theme_v2 {ah,al,bl,bh}; input = apply(t,false) สด, change = บันทึก'], items: [] },\n")
rep("  function load() {\n    var t = null;","  function hsl2hex(h, s2, l) { s2 /= 100; l /= 100; var k = function (n) { return (n + h / 30) % 12; }, a = s2 * Math.min(l, 1 - l), f = function (n) { return l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); }; return toHex([f(0) * 255, f(8) * 255, f(4) * 255]); }\n  function load() {\n    var t = null;")
rep("      '<div class=\"rounded-2xl border border-slate-700 bg-slate-800 p-3 mb-3\"><div class=\"text-sm font-bold text-white mb-1\">ตัวอย่างการ์ด</div>",
"""      (function () { var ah = t.ah == null ? 199 : t.ah, al = t.al == null ? 60 : t.al, bl = t.bl == null ? 6 : t.bl, bh = t.bh == null ? 222 : t.bh;
        var row = function (id, ic, lb, min, max, v, grad, unit) { return '<div class="mb-3"><div class="flex justify-between text-xs font-bold text-slate-300 mb-1"><span>' + ic + ' ' + lb + '</span><span id="' + id + 'V" class="text-slate-400">' + v + unit + '</span></div><input type="range" data-tsl="' + id + '" min="' + min + '" max="' + max + '" value="' + v + '" class="thSl" style="background:' + grad + '"></div>'; };
        return '<style>#themeModal .thSl{-webkit-appearance:none;appearance:none;width:100%;height:14px;border-radius:999px;outline:none;border:1px solid rgba(255,255,255,.15)}#themeModal .thSl::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;border-radius:50%;background:#fff;border:3px solid rgba(15,23,42,.6);box-shadow:0 2px 8px rgba(0,0,0,.5);cursor:pointer}#themeModal .thSl::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:#fff;border:3px solid rgba(15,23,42,.6)}</style>'
          + '<div class="rounded-2xl border border-slate-700 bg-slate-800/60 p-3 mb-3"><div class="text-xs font-bold text-slate-200 mb-2">🎚️ เลื่อนปรับสีเอง</div>'
          + row('ah', '🌈', 'เฉดสีเน้น', 0, 360, ah, 'linear-gradient(90deg,hsl(0,85%,60%),hsl(60,85%,60%),hsl(120,85%,60%),hsl(180,85%,60%),hsl(240,85%,60%),hsl(300,85%,60%),hsl(360,85%,60%))', '°')
          + row('al', '💡', 'ความสว่างสีเน้น', 35, 80, al, 'linear-gradient(90deg,hsl(' + ah + ',85%,35%),hsl(' + ah + ',85%,80%))', '%')
          + row('bl', '🌓', 'พื้นหลัง มืด ↔ สว่าง', 0, 97, bl, 'linear-gradient(90deg,#000,hsl(' + bh + ',25%,50%),#fff)', '%')
          + row('bh', '🎨', 'โทนสีพื้นหลัง', 0, 360, bh, 'linear-gradient(90deg,hsl(0,40%,30%),hsl(60,40%,30%),hsl(120,40%,30%),hsl(180,40%,30%),hsl(240,40%,30%),hsl(300,40%,30%),hsl(360,40%,30%))', '°')
          + '</div>'; })() +
      '<div class="rounded-2xl border border-slate-700 bg-slate-800 p-3 mb-3"><div class="text-sm font-bold text-white mb-1">ตัวอย่างการ์ด</div>""")
rep("    wrap.addEventListener('change', function (ev) {\n      var t2 = load();",
"""    function slv(id, d) { var e = wrap.querySelector('[data-tsl="' + id + '"]'); return e ? +e.value : d; }
    function slT(t2) { var ah = slv('ah', 199), al = slv('al', 60), bl = slv('bl', 6), bh = slv('bh', 222); t2.ah = ah; t2.al = al; t2.bl = bl; t2.bh = bh; return t2; }
    wrap.addEventListener('input', function (ev) {
      var id = ev.target.getAttribute && ev.target.getAttribute('data-tsl'); if (!id) return; var t2 = slT(load());
      if (id === 'ah' || id === 'al') { t2.accent = hsl2hex(t2.ah, 85, t2.al); var a2 = wrap.querySelector('[data-tsl="al"]'); if (a2) a2.style.background = 'linear-gradient(90deg,hsl(' + t2.ah + ',85%,35%),hsl(' + t2.ah + ',85%,80%))'; }
      else { t2.mode = 'custom'; t2.bg = hsl2hex(t2.bh, t2.bl > 85 || t2.bl < 4 ? 12 : 25, t2.bl); var b2 = wrap.querySelector('[data-tsl="bl"]'); if (b2) b2.style.background = 'linear-gradient(90deg,#000,hsl(' + t2.bh + ',25%,50%),#fff)'; }
      var v = wrap.querySelector('#' + id + 'V'); if (v) v.textContent = ev.target.value + (id === 'ah' || id === 'bh' ? '°' : '%');
      wrap.__pend = t2; apply(t2, false);
    });
    wrap.addEventListener('change', function (ev) {
      if (ev.target.getAttribute && ev.target.getAttribute('data-tsl') && wrap.__pend) { apply(wrap.__pend, true); wrap.__pend = null; return; }
      var t2 = load();""")
open(p,'w',encoding='utf-8').write(s)
