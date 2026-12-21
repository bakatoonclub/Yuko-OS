import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.347.0';","const APP_VERSION = '2.348.0';")
rep("{ v: '2.347.0'", "{ v: '2.348.0', date: '2026-12-21', pub: ['🛍️ ตลาด: ซื้อของแล้วมีเอฟเฟกต์ใหม่ — ไอเทมลอยเข้ากระเป๋า เหรียญกระเด็น แสงวาบที่การ์ด และเสียงติ๊ง 3 โน้ต (ของหายาก/สัตว์เลี้ยงเสียงใหญ่กว่า)','🐾 แท็บ “ตัวละคร” เปลี่ยนชื่อเป็น “สัตว์เลี้ยง” แยกกลุ่มชัดเจน: ทั้งหมด / ที่มีแล้ว / ตัวเริ่มต้น / สายพันธุ์ต่างโลกแยกตามระดับความหายาก พร้อมนับว่าสะสมได้กี่ตัว'], dev: ['mkFx(it,ev,rar) แทน mkBurst ตอนซื้อ: คลาส .rwMkFly/.rwMkFl เคารพ rw-lite + prefers-reduced-motion; chime ผ่าน beep()','chr tab: ตัวกรอง mkChr (all/own/base/r0..r4) เก็บใน rw_mk_view'], items: [] },\n      { v: '2.347.0'")
# state var
rep("let mkTab = 'shop', mkEl = null, mkCat = 'all';","let mkTab = 'shop', mkEl = null, mkCat = 'all', mkChr = 'all';")
# tab label
rep('data-t="chr">🧬 ตัวละคร</button>','data-t="chr">🐾 สัตว์เลี้ยง</button>')
# fx
rep("      let mkPs = 'all';","""      /* v2.348 เอฟเฟกต์ซื้อของ */
      function mkFx(it, ev, rar) {
        try {
          const x = ev && ev.clientX || innerWidth / 2, y = ev && ev.clientY || innerHeight / 2; mkBurst(x, y, it.ic);
          const big = (rar | 0) >= 3 || it.g === 'chr'; const n0 = [660, 880, 1180]; n0.forEach(function (f, i) { setTimeout(function () { beep(f, f * 1.25); }, i * 110); }); if (big) setTimeout(function () { beep(1400, 1900); }, 360);
          if (document.documentElement.classList.contains('rw-lite') || (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches)) return;
          const tgt = mkEl && mkEl.querySelector('.mkt [data-t="bag"]'), r = tgt && tgt.getBoundingClientRect(); const tx = r ? r.left + r.width / 2 : x, ty = r ? r.top + r.height / 2 : y - 120;
          const f = document.createElement('span'); f.className = 'rwMkFly'; f.textContent = it.ic; f.style.cssText = 'left:' + x + 'px;top:' + y + 'px;--tx:' + Math.round(tx - x) + 'px;--ty:' + Math.round(ty - y) + 'px'; document.body.appendChild(f); setTimeout(function () { f.remove(); }, 800);
          const c = document.createElement('span'); c.className = 'rwMkFl'; c.textContent = '-' + it.p + ' RW'; c.style.cssText = 'left:' + x + 'px;top:' + y + 'px'; document.body.appendChild(c); setTimeout(function () { c.remove(); }, 900);
          const cd = ev && ev.target && ev.target.closest && ev.target.closest('.mki'); if (cd) { cd.classList.remove('rwMkFlash'); void cd.offsetWidth; cd.classList.add('rwMkFlash'); }
          if (tgt) { tgt.classList.remove('rwMkBump'); void tgt.offsetWidth; tgt.classList.add('rwMkBump'); }
        } catch (e) {}
      }
      let mkPs = 'all';""")
rep("save(); beep(700, 1200); toast('ซื้อ ' + it.n + ' แล้ว ' + it.ic);\n        if (ev) mkBurst(ev.clientX, ev.clientY, it.ic); mkDraw(true); render();","save(); toast('ซื้อ ' + it.n + ' แล้ว ' + it.ic);\n        mkFx(it, ev, it.rar); mkDraw(true); render();")
rep("if (ev) mkBurst(ev.clientX, ev.clientY, it.ic); mkDraw(true); render(); return; }","mkFx(it, ev, 2); mkDraw(true); render(); return; }")
# css
rep("'#rwMk .mkcat{","'.rwMkFly{position:fixed;z-index:100001;font-size:30px;pointer-events:none;animation:rwMkFly .75s cubic-bezier(.5,-.3,.7,1) forwards}@keyframes rwMkFly{to{transform:translate(var(--tx),var(--ty)) scale(.3);opacity:.2}}.rwMkFl{position:fixed;z-index:100001;pointer-events:none;font:900 14px system-ui;color:#fbbf24;text-shadow:0 1px 6px #000;animation:rwMkFl .9s ease-out forwards}@keyframes rwMkFl{to{transform:translateY(-46px);opacity:0}}#rwMk .rwMkFlash{animation:rwMkFlash .6s ease-out}@keyframes rwMkFlash{0%{box-shadow:0 0 0 0 rgba(251,191,36,.9)}100%{box-shadow:0 0 0 18px rgba(251,191,36,0)}}#rwMk .rwMkBump{animation:rwMkBump .5s}@keyframes rwMkBump{40%{transform:scale(1.18)}}@media(prefers-reduced-motion:reduce){.rwMkFly,.rwMkFl,#rwMk .rwMkFlash,#rwMk .rwMkBump{animation:none!important}}' +\n          '#rwMk .mkcat{")
# chr tab
rep("          [4, 3, 2, 1, 0].forEach(function (rr) { const arr = MK.chr.filter(function (it) { return it.sp && it.rar === rr; });","""          const nOwn = MK.chr.filter(function (it) { return S.owned.indexOf(it.id) >= 0; }).length, nSp = MK.chr.filter(function (it) { return it.sp; }).length, nSpOwn = MK.chr.filter(function (it) { return it.sp && S.owned.indexOf(it.id) >= 0; }).length;
          h += '<div class="mks" style="margin-top:2px">🐾 สะสมแล้ว ' + nOwn + '/' + MK.chr.length + ' ตัว • สายพันธุ์ต่างโลก ' + nSpOwn + '/' + nSp + '</div><div class="mkcat" style="position:static">' + [['all', '✨ ทั้งหมด'], ['own', '✅ ที่มีแล้ว'], ['base', '🐣 ตัวเริ่มต้น']].concat([4, 3, 2, 1, 0].map(function (rr) { return ['r' + rr, SPR[rr]]; })).map(function (q) { return '<button type="button" data-mk="chrf" data-v="' + q[0] + '" class="' + (mkChr === q[0] ? 'a' : '') + '">' + q[1] + '</button>'; }).join('') + '</div>';
          const chrAll = mkChr === 'all', chrOwn = mkChr === 'own'; const showBase = chrAll || chrOwn || mkChr === 'base'; const own1 = function (it) { return !chrOwn || S.owned.indexOf(it.id) >= 0; };
          [4, 3, 2, 1, 0].forEach(function (rr) { if (!(chrAll || chrOwn || mkChr === 'r' + rr)) return; const arr = MK.chr.filter(function (it) { return it.sp && it.rar === rr && own1(it); });""")
rep("          h += '<div class=\"mks\">เลือกตัวละครน้อง (เลือกครั้งแรกฟรี + เปลี่ยนใหม่ได้ฟรีอีก 1 ครั้ง หลังจากนั้น 200 RW)</div><div class=\"mkg\">' + MK.chr.filter(function (it) { return !it.sp; })","          if (showBase) h += '<div class=\"mks\">🐣 ตัวเริ่มต้น (เลือกครั้งแรกฟรี + เปลี่ยนใหม่ได้ฟรีอีก 1 ครั้ง หลังจากนั้น 200 RW)</div><div class=\"mkg\">' + MK.chr.filter(function (it) { return !it.sp && own1(it); })")
# handler
rep("if (k === 'ps') { mkPs = b.getAttribute('data-c');","if (k === 'chrf') { mkChr = b.getAttribute('data-v') || 'all'; mkDraw(true); beep(480, 560); return; } if (k === 'ps') { mkPs = b.getAttribute('data-c');")
open(path,'w',encoding='utf-8').write(s)
