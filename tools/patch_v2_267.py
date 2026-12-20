p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,c=1):
    global s
    assert s.count(a)==c,(s.count(a),a[:70]); s=s.replace(a,b)
gen = r"""      /* v2.267 ไอเท็มพรีเมียม 100 ชิ้น (10 ธีมเวทมนตร์ × 10 แบบ) — ซื้อด้วย RW ที่หาได้ในแอปเท่านั้น ราคาคงที่ */
      const PTH = [
        ['fire', 'เพลิงมังกร', '#fb923c', 0, 1.3, '🔥'], ['ice', 'น้ำแข็งนิรันดร์', '#67e8f9', 170, 1.2, '❄️'], ['star', 'ดวงดาว', '#fde047', 40, 1.25, '⭐'],
        ['sakura', 'ซากุระ', '#f9a8d4', 300, 1.0, '🌸'], ['thunder', 'สายฟ้า', '#a78bfa', 230, 1.3, '⚡'], ['gold', 'ทองคำราชันย์', '#fbbf24', 20, 1.5, '✨'],
        ['void', 'เงามืดนิรันดร์', '#8b5cf6', 250, 1.4, '🌑'], ['rainbow', 'สายรุ้งเทวา', '#f472b6', 0, 1.6, '🌈'], ['forest', 'ป่าเวทมนตร์', '#4ade80', 90, 1.0, '🍃'], ['moon', 'จันทรา', '#c7d2fe', 200, 1.15, '🌙']
      ];
      const PTY = [
        ['crown', 'มงกุฎ', 'head', '👑', 900, 0], ['hat', 'หมวกจอมเวท', 'head', '🎩', 600, 0], ['halo', 'รัศมีศักดิ์สิทธิ์', 'head', '💫', 2400, 1],
        ['spec', 'แว่นเวทมนตร์', 'face', '👓', 500, 0], ['goggle', 'แว่นคริสตัล', 'face', '🥽', 800, 0], ['mask', 'หน้ากากวิญญาณ', 'face', '🎭', 1200, 0],
        ['armor', 'ชุดเกราะ', 'body', '🛡️', 1500, 0], ['gem', 'สร้อยคริสตัล', 'body', '💎', 700, 0], ['wing', 'ปีก', 'back', '🪽', 3000, 1], ['cloak', 'ผ้าคลุมจอมเวท', 'back', '🌌', 1800, 1]
      ];
      const PRAR = [null, ['💠', 'หายาก', '#38bdf8'], ['💜', 'มหากาพย์', '#a855f7'], ['🌟', 'ตำนาน', '#f59e0b'], ['🔱', 'เทพนิยาย', '#f43f5e']];
      PTH.forEach(function (th) { PTY.forEach(function (ty) { const p = Math.round(ty[4] * th[4] / 10) * 10; const rar = p < 700 ? 1 : (p < 1500 ? 2 : (p < 3000 ? 3 : 4)); MK.cos.push({ id: 'p_' + th[0] + '_' + ty[0], ic: ty[3], n: ty[1] + th[1], p: p, s: ty[2], big: ty[5] || undefined, pr: 1, rar: rar, fx: th[0], col: th[2], hue: th[3], pt: th[5] }); }); });
      const premFilter = function (it) { return 'hue-rotate(' + (it.hue || 0) + 'deg) saturate(1.3) drop-shadow(0 0 6px ' + it.col + ')'; };
"""
rep("      const MK_ALL = {}; Object.keys(MK).forEach(", gen+"      const MK_ALL = {}; Object.keys(MK).forEach(")
# premium stat boost: ×1.5
rep("if (!it || !it.s) return {}; const v = Math.max(1, Math.ceil(it.p / 40));","if (!it || !it.s) return {}; const v = Math.max(1, Math.ceil(it.p / 40 * (it.pr ? 1.5 : 1)));")
# deco spans with premium filter (main pet + profile)
rep("h += '<span style=\"' + pos[sl] + (it.big && sl === 'head' ? ';font-size:44px;top:-24px' : '') + '\">' + it.ic + '</span>'; });",
    "h += '<span style=\"' + pos[sl] + (it.big && sl === 'head' ? ';font-size:44px;top:-24px' : '') + (it.pr ? ';filter:' + premFilter(it) : '') + '\">' + it.ic + '</span>'; }); h += auraHtml();")
rep("h += '<span style=\"position:absolute;line-height:1;' + pos[sl] + (it.big && sl === 'head' ? ';font-size:44px;top:-24px' : '') + '\">' + it.ic + '</span>'; }); return h; }",
    "h += '<span style=\"position:absolute;line-height:1;' + pos[sl] + (it.big && sl === 'head' ? ';font-size:44px;top:-24px' : '') + (it.pr ? ';filter:' + premFilter(it) : '') + '\">' + it.ic + '</span>'; }); return auraHtml() + h; }")
# trigger premium equip effect in decoApply
rep("        if (L.getAttribute('data-h') !== h) { L.innerHTML = h; L.setAttribute('data-h', h); }",
    "        if (L.getAttribute('data-h') !== h) { L.innerHTML = h; L.setAttribute('data-h', h); }\n        { const sig = ['head', 'face', 'body', 'back'].map(function (k) { return S.eq[k] || ''; }).join('|'); if (premSig !== null && sig !== premSig) { const nw = ['head', 'face', 'body', 'back'].map(function (k) { return MK_ALL[S.eq[k]]; }).filter(function (it) { return it && it.pr && premSig.split('|').indexOf(it.id) < 0; })[0]; if (nw) premFx(nw); } premSig = sig; }")
# helpers before decoApply
helpers = r"""      let premSig = null;
      function bestPrem() { let b = null; ['head', 'face', 'body', 'back'].forEach(function (k) { const it = MK_ALL[S && S.eq && S.eq[k]]; if (it && it.pr && (!b || it.p > b.p)) b = it; }); return b; }
      function premCss() {
        if (document.getElementById('rwPremCss')) return; const c = document.createElement('style'); c.id = 'rwPremCss';
        c.textContent = '.rwaura{position:absolute;left:50%;top:52%;width:150px;height:150px;translate:-50% -50%;border-radius:50%;pointer-events:none;z-index:-2;background:conic-gradient(from 0deg,var(--ac),transparent 25%,var(--ac) 50%,transparent 75%,var(--ac));-webkit-mask:radial-gradient(circle,transparent 42%,#000 46%,#000 58%,transparent 70%);mask:radial-gradient(circle,transparent 42%,#000 46%,#000 58%,transparent 70%);opacity:.75;animation:rwAuR 6s linear infinite;filter:blur(1px)}'
          + '.rwaura::after{content:"";position:absolute;inset:18%;border-radius:50%;background:radial-gradient(circle,var(--ac),transparent 70%);opacity:.35;animation:rwAuP 2.4s ease-in-out infinite}'
          + '.rwaura.r4{width:180px;height:180px;opacity:.95}.rwapt{position:absolute;left:50%;top:50%;pointer-events:none;font-size:13px;opacity:0;animation:rwAuF 3.2s ease-in infinite}'
          + '@keyframes rwAuR{to{rotate:360deg}}@keyframes rwAuP{50%{scale:1.15;opacity:.55}}@keyframes rwAuF{0%{opacity:0;translate:var(--x) 30px}20%{opacity:1}100%{opacity:0;translate:calc(var(--x)*1.4) -70px}}'
          + '.rw-lite .rwaura,.rw-lite .rwaura::after{animation:none}.rw-lite .rwapt{display:none}@media(prefers-reduced-motion:reduce){.rwaura,.rwaura::after,.rwapt{animation:none}.rwapt{display:none}}'
          + '#rwMk .mki.pr{background:linear-gradient(160deg,rgba(255,255,255,.07),rgba(15,23,42,.6));border:1px solid var(--rc);box-shadow:0 0 18px -6px var(--rc),inset 0 0 22px -12px var(--rc);overflow:hidden}'
          + '#rwMk .mki.pr::before{content:"";position:absolute;inset:-40%;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.16) 50%,transparent 60%);animation:rwSheen 3.6s ease-in-out infinite;pointer-events:none}'
          + '#rwMk .mki.pr .ic{filter:var(--pf);display:inline-block;animation:rwPrB 3s ease-in-out infinite}#rwMk .mki.pr .rb{position:absolute;top:6px;left:6px;font-size:10px;font-weight:800;padding:2px 7px;border-radius:99px;background:rgba(0,0,0,.45);color:var(--rc);border:1px solid var(--rc)}'
          + '@keyframes rwSheen{0%,60%{translate:-60% 0}100%{translate:60% 0}}@keyframes rwPrB{50%{translate:0 -4px;scale:1.06}}.rw-lite #rwMk .mki.pr::before,.rw-lite #rwMk .mki.pr .ic{animation:none}'
          + '#rwMk .mkpt{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 2px}#rwMk .mkpt button{padding:5px 10px;border-radius:99px;font-size:11.5px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);color:#e2e8f0}#rwMk .mkpt button.a{background:linear-gradient(135deg,#a855f7,#ec4899);border-color:transparent;color:#fff}'
          + '.rwPfx{position:fixed;inset:0;z-index:99990;pointer-events:none;display:flex;align-items:center;justify-content:center}.rwPfx .rg{width:60px;height:60px;border-radius:50%;border:4px solid var(--ac);box-shadow:0 0 40px var(--ac),inset 0 0 30px var(--ac);animation:rwPfxR 1.1s ease-out forwards}.rwPfx .tx{position:absolute;top:38%;font-weight:900;font-size:22px;color:#fff;text-shadow:0 0 16px var(--ac),0 2px 4px #000;animation:rwPfxT 2.2s ease-out forwards;text-align:center}.rwPfx .pp{position:absolute;font-size:22px;animation:rwPfxP 1.3s ease-out forwards}'
          + '@keyframes rwPfxR{0%{scale:.2;opacity:1}100%{scale:9;opacity:0}}@keyframes rwPfxT{0%{scale:.4;opacity:0}15%{scale:1.15;opacity:1}25%{scale:1}80%{opacity:1}100%{opacity:0;translate:0 -30px}}@keyframes rwPfxP{0%{translate:0 0;opacity:1}100%{translate:var(--x) var(--y);opacity:0;rotate:var(--r)}}';
        document.head.appendChild(c);
      }
      function auraHtml() { const b = bestPrem(); if (!b) return ''; premCss(); let h = '<div class="rwaura' + (b.rar >= 4 ? ' r4' : '') + '" style="--ac:' + b.col + '"></div>'; const n = b.rar >= 3 ? 5 : 3; for (let i = 0; i < n; i++) h += '<span class="rwapt" style="--x:' + Math.round((i - (n - 1) / 2) * 22) + 'px;animation-delay:' + (i * 0.6) + 's">' + b.pt + '</span>'; return h; }
      function premFx(it) {
        try {
          premCss(); const lite = document.documentElement.classList.contains('rw-lite'); const w = document.createElement('div'); w.className = 'rwPfx'; w.style.setProperty('--ac', it.col);
          const st = statOf(it); let h = '<div class="rg"></div><div class="tx">' + PRAR[it.rar][0] + ' ' + it.n + '<div style="font-size:14px;margin-top:4px;color:' + it.col + '">' + statTxt(st) + '</div></div>';
          const n = lite ? 8 : 22; for (let i = 0; i < n; i++) { const a = Math.PI * 2 * i / n, d = 90 + Math.random() * 120; h += '<span class="pp" style="--x:' + Math.round(Math.cos(a) * d) + 'px;--y:' + Math.round(Math.sin(a) * d) + 'px;--r:' + Math.round(Math.random() * 360) + 'deg">' + (i % 3 ? it.pt : it.ic) + '</span>'; }
          w.innerHTML = h; document.body.appendChild(w); setTimeout(function () { w.remove(); }, 2300);
          try { beep(523, 1046); setTimeout(function () { beep(784, 1568); }, 160); } catch (e) {} try { navigator.vibrate && navigator.vibrate([20, 40, 20, 40, 60]); } catch (e) {}
        } catch (e) {}
      }
"""
rep("      function decoApply() {", helpers+"      function decoApply() {")
# market: premium chip + section, exclude premium from normal cos
rep("[['all', '✨ ทั้งหมด'], ['food', '🍽️ อาหาร'],","[['all', '✨ ทั้งหมด'], ['prem', '💎 พรีเมียม'], ['food', '🍽️ อาหาร'],")
rep("const cosShow = MK.cos.filter(function (it) { return mkCat === 'all' || mkCat === it.s; });",
    "const cosShow = MK.cos.filter(function (it) { return !it.pr && (mkCat === 'all' || mkCat === it.s); });\n          premSec();")
premsec = r"""      let mkPs = 'all';
      function premCell(it, i) {
        const own = S.owned.indexOf(it.id) >= 0; const r = PRAR[it.rar];
        return '<div class="mki pr" style="--i:' + Math.min(i, 14) + ';--rc:' + r[2] + ';--pf:' + premFilter(it) + '"><span class="rb">' + r[0] + ' ' + r[1] + '</span><span class="ic" data-mk="pv" data-id="' + it.id + '" title="แตะเพื่อหมุนดู 360°">' + it.ic + '</span><div class="nm">' + it.n + '</div><div class="ds">' + statTxt(statOf(it)) + '</div>'
          + (own ? '<button type="button" class="g" data-mk="eq" data-id="' + it.id + '">' + (S.eq[it.s] === it.id ? 'ถอด' : 'ใส่เลย') + '</button>' : '<button type="button" data-mk="buy" data-id="' + it.id + '"><span class="rwc">RW</span> ' + it.p + '</button>') + '</div>';
      }
"""
rep("      function mkBody() {", premsec+"      function mkBody() {")
# premSec defined inside mkBody (needs h) — implement as closure via string building
rep("        mkInit(); let h = '', i = 0;",
    "        mkInit(); let h = '', i = 0;\n        const premSec = function () {\n          if (mkCat !== 'prem' && mkCat !== 'all') return; premCss(); const all = MK.cos.filter(function (it) { return it.pr; });\n          if (mkCat === 'all') { h += '<div class=\"mks\">💎 พรีเมียมโลกเวทมนตร์ (100 ชิ้น • ใส่แล้วมีออร่าและสเตตัสสูง)</div><div class=\"mkg\">' + all.filter(function (it) { return it.rar >= 3; }).slice(0, 6).map(premCell).join('') + '</div><div class=\"mkn\"><button type=\"button\" data-mk=\"cat\" data-c=\"prem\" style=\"padding:7px 14px;border-radius:99px;background:linear-gradient(135deg,#a855f7,#ec4899);color:#fff;font-weight:800\">ดูพรีเมียมทั้งหมด 100 ชิ้น ›</button></div>'; return; }\n          h += '<div class=\"mkpt\">' + [['all', 'ทุกช่อง'], ['head', '👑 ศีรษะ'], ['face', '👓 แว่น/หน้า'], ['body', '🛡️ ชุด'], ['back', '🪽 หลัง']].map(function (c) { return '<button type=\"button\" data-mk=\"ps\" data-c=\"' + c[0] + '\" class=\"' + (mkPs === c[0] ? 'a' : '') + '\">' + c[1] + '</button>'; }).join('') + '</div>';\n          [4, 3, 2, 1].forEach(function (rr) { const arr = all.filter(function (it) { return it.rar === rr && (mkPs === 'all' || it.s === mkPs); }); if (!arr.length) return; h += '<div class=\"mks\" style=\"color:' + PRAR[rr][2] + '\">' + PRAR[rr][0] + ' ' + PRAR[rr][1] + ' (' + arr.length + ')</div><div class=\"mkg\">' + arr.map(premCell).join('') + '</div>'; });\n        };")
# handler for ps chips: find cat handler
open(p,'w',encoding='utf-8').write(s)
print('ok')
