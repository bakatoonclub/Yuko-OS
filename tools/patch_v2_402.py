p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b,cnt=1):
    global s
    assert s.count(a)==cnt,(s.count(a),a[:80]);s=s.replace(a,b)
POS="const pos = { head: 'top:-14px;left:50%;translate:-50% 0;font-size:30px', face: 'top:34px;left:50%;translate:-50% 0;font-size:26px', body: 'top:66px;left:50%;translate:-50% 0;font-size:26px', back: 'top:22px;left:50%;translate:-50% 0;font-size:62px;z-index:-1;opacity:.92' };"
assert s.count(POS)==4, s.count(POS)
s=s.replace(POS,"const pos = dPos();")
# helpers near statOf
rep("      function statOf(it) {\n        if (!it || !it.s) return {};",
"""      /* v2.402 ตำแหน่งของที่สวม (รวมช่องเท้า) + ปรับตำแหน่ง/ขนาด/หมุนรายชิ้นต่อสัตว์ (S.adj[skin][slot]) */
      function dPos() { return { head: 'top:-14px;left:50%;translate:-50% 0;font-size:30px', face: 'top:34px;left:50%;translate:-50% 0;font-size:26px', body: 'top:66px;left:50%;translate:-50% 0;font-size:26px', back: 'top:22px;left:50%;translate:-50% 0;font-size:62px;z-index:-1;opacity:.92', feet: 'top:88px;left:50%;translate:-50% 0;font-size:22px' }; }
      function dOrd() { return ['back', 'body', 'feet', 'face', 'head']; }
      function adjNum(v, lo, hi, d) { v = Number(v); if (!isFinite(v)) return d; return Math.max(lo, Math.min(hi, Math.round(v * 100) / 100)); }
      function adjClean(a) { if (!a || typeof a !== 'object') return null; return { x: adjNum(a.x, -90, 90, 0), y: adjNum(a.y, -90, 90, 0), r: adjNum(a.r, -180, 180, 0), s: adjNum(a.s, .3, 3, 1) }; }
      function dAdj(sl, A) { const a = adjClean(A && A[sl]); if (!a) return ''; return ';transform:translate(' + a.x + 'px,' + a.y + 'px) rotate(' + a.r + 'deg) scale(' + a.s + ')'; }
      function myAdj() { return (S && S.adj && S.adj[S.skin]) || null; }
      function statOf(it) {
        if (!it || !it.s) return {};""")
rep("if (it.s === 'body') return { def: v, cha: Math.ceil(v / 2) }; return { atk: v, def: Math.ceil(v / 2) };",
    "if (it.s === 'body') return { def: v, cha: Math.ceil(v / 2) }; if (it.s === 'feet') return { luk: v, atk: Math.ceil(v / 2) }; return { atk: v, def: Math.ceil(v / 2) };")
# deco props stats
rep("Object.keys(S.eq).forEach(function (k) { const st = statOf(MK_ALL[S.eq[k]]); Object.keys(st).forEach(function (a) { t[a] += st[a]; }); }); return t; }",
    "Object.keys(S.eq).forEach(function (k) { const st = statOf(MK_ALL[S.eq[k]]); Object.keys(st).forEach(function (a) { t[a] += st[a]; }); }); (S.props || []).slice(0, 3).forEach(function (id) { if (S.owned.indexOf(id) < 0) return; const st = decoStat(MK_ALL[id]); Object.keys(st).forEach(function (a) { t[a] += st[a]; }); }); return t; }\n      function decoStat(it) { if (!it || it.s || !(it.p > 0) || it.g !== 'deco') return {}; const v = Math.max(1, Math.ceil((it.p0 || it.p) / 60)); return { cha: v, luk: Math.ceil(v / 2) }; }")
rep("function bestPrem() { let b = null; ['head', 'face', 'body', 'back'].forEach(", "function bestPrem() { let b = null; ['head', 'face', 'body', 'back', 'feet'].forEach(")
# decoApply render
rep("} } ['back', 'body', 'face', 'head'].forEach(function (sl) { const it = MK_ALL[S.eq[sl]]; if (!it) return; h += '<span style=\"' + pos[sl] + (it.big && sl === 'head' ? ';font-size:44px;top:-24px' : '') + (it.pr ? ';filter:' + premFilter(it) : '') + '\">' + it.ic + '</span>'; }); h += auraHtml();",
    "} } const A0 = myAdj(); dOrd().forEach(function (sl) { const it = MK_ALL[S.eq[sl]]; if (!it) return; h += '<span style=\"' + pos[sl] + (it.big && sl === 'head' ? ';font-size:44px;top:-24px' : '') + (it.pr ? ';filter:' + premFilter(it) : '') + dAdj(sl, A0) + '\">' + it.ic + '</span>'; }); h += auraHtml();")
rep("{ const sig = ['head', 'face', 'body', 'back'].map(function (k) { return S.eq[k] || ''; }).join('|'); if (premSig !== null && sig !== premSig) { const nw = ['head', 'face', 'body', 'back'].map(",
    "{ const sig = ['head', 'face', 'body', 'back', 'feet'].map(function (k) { return S.eq[k] || ''; }).join('|'); if (premSig !== null && sig !== premSig) { const nw = ['head', 'face', 'body', 'back', 'feet'].map(")
# try-on preview
rep("let dh = ''; ['back', 'body', 'face', 'head'].forEach(function (sl) { const x = MK_ALL[eq[sl]]; if (x) dh += '<span style=\"position:absolute;line-height:1;' + pos[sl] + (x.big && sl === 'head' ? ';font-size:44px;top:-24px' : '') + '\">' + x.ic + '</span>'; });",
    "let dh = ''; const A1 = myAdj(); dOrd().forEach(function (sl) { const x = MK_ALL[eq[sl]]; if (x) dh += '<span style=\"position:absolute;line-height:1;' + pos[sl] + (x.big && sl === 'head' ? ';font-size:44px;top:-24px' : '') + dAdj(sl, A1) + '\">' + x.ic + '</span>'; });")
# pfDeco
rep("} ['back', 'body', 'face', 'head'].forEach(function (sl) { const it = MK_ALL[S.eq[sl]]; if (!it) return; h += '<span style=\"position:absolute;line-height:1;' + pos[sl] + (it.big && sl === 'head' ? ';font-size:44px;top:-24px' : '') + (it.pr ? ';filter:' + premFilter(it) : '') + '\">' + it.ic + '</span>'; }); return auraHtml() + h; }",
    "} const A2 = myAdj(); dOrd().forEach(function (sl) { const it = MK_ALL[S.eq[sl]]; if (!it) return; h += '<span data-dsl=\"' + sl + '\" class=\"' + (pfAdj === sl ? 'adjT' : '') + '\" style=\"position:absolute;line-height:1;' + pos[sl] + (it.big && sl === 'head' ? ';font-size:44px;top:-24px' : '') + (it.pr ? ';filter:' + premFilter(it) : '') + dAdj(sl, A2) + '\">' + it.ic + '</span>'; }); return auraHtml() + h; }")
# decoFor (public)
rep("function decoFor(eq, skinId) {\n        eq = eq || {};", "function decoFor(eq, skinId, A) {\n        eq = eq || {};")
rep("        ['back', 'body', 'face', 'head'].forEach(function (sl) { const it = MK_ALL[eq[sl]]; if (!it || it.s !== sl) return; if (it.pr && (!b || it.p > b.p)) b = it; h += '<span style=\"' + pos[sl] + (it.big && sl === 'head' ? ';font-size:44px;top:-24px' : '') + (it.pr ? ';filter:' + premFilter(it) : '') + '\">' + it.ic + '</span>'; });",
    "        dOrd().forEach(function (sl) { const it = MK_ALL[eq[sl]]; if (!it || it.s !== sl) return; if (it.pr && (!b || it.p > b.p)) b = it; h += '<span style=\"' + pos[sl] + (it.big && sl === 'head' ? ';font-size:44px;top:-24px' : '') + (it.pr ? ';filter:' + premFilter(it) : '') + dAdj(sl, A) + '\">' + it.ic + '</span>'; });")
rep("function pubLook(d) { const eq = {}; ['head', 'face', 'body', 'back'].forEach(function (k) { const v = d && d.eq && d.eq[k]; if (typeof v === 'string' && MK_ALL[v]) eq[k] = v; }); return decoFor(eq, d && typeof d.skin === 'string' ? d.skin : ''); }",
    "function pubLook(d) { const eq = {}; ['head', 'face', 'body', 'back', 'feet'].forEach(function (k) { const v = d && d.eq && d.eq[k]; if (typeof v === 'string' && MK_ALL[v]) eq[k] = v; }); return decoFor(eq, d && typeof d.skin === 'string' ? d.skin : '', d && d.adj && typeof d.adj === 'object' ? d.adj : null); }")
rep("S.eq = Object.assign({ head: '', face: '', body: '', back: '' }, nb.eq || {});", "S.eq = Object.assign({ head: '', face: '', body: '', back: '', feet: '' }, nb.eq || {});")
# publish
rep("['head', 'face', 'body', 'back'].forEach(function (k) { d2.eq[k] = String(S.eq && S.eq[k] || '').slice(0, 24); });",
    "['head', 'face', 'body', 'back', 'feet'].forEach(function (k) { d2.eq[k] = String(S.eq && S.eq[k] || '').slice(0, 24); }); { const A3 = myAdj(); const ad = {}; if (A3) ['head', 'face', 'body', 'back', 'feet'].forEach(function (k) { const c = adjClean(A3[k]); if (c && S.eq[k]) ad[k] = c; }); if (Object.keys(ad).length) d2.adj = ad; else delete d2.adj; }")
# side slots + item tab slots
rep("const SL = [['head', '👒', 'หัว'], ['face', '😎', 'หน้า'], ['body', '👕', 'ชุด'], ['back', '🪽', 'หลัง']];", "const SL = [['head', '👒', 'หัว'], ['face', '😎', 'หน้า'], ['body', '👕', 'ชุด'], ['feet', '👟', 'เท้า'], ['back', '🪽', 'หลัง']];")
rep("const SL = [['head', '👒', 'ศีรษะ'], ['face', '😎', 'ใบหน้า'], ['body', '👕', 'ชุด'], ['ba", "const SL = [['head', '👒', 'ศีรษะ'], ['face', '😎', 'ใบหน้า'], ['body', '👕', 'ชุด'], ['feet', '👟', 'รองเท้า'], ['ba")
rep("(S.eq[pfSlot] ? '<button type=\"button\" data-pf=\"strip\">ถอดออก</button>' : '') + '</div>'; }",
    "'</div>' + (S.eq[pfSlot] ? '<div class=\"adjq\"><button type=\"button\" data-pf=\"strip\">❌ ถอดออก</button><button type=\"button\" data-pf=\"adj\" data-sl=\"' + pfSlot + '\">✋ จัดตำแหน่ง/ขนาด</button></div>' : ''); }")
# item tab grid 4 -> 5 columns
rep("#rwPf .sl{display:grid;grid-template-columns:repeat(4,1fr);", "#rwPf .sl{display:grid;grid-template-columns:repeat(5,1fr);")
# stage: adjust mode class + toolbar
rep("          + pfSide() + '<div class=\"mb\">' + LABEL[m] + '</div><div class=\"zb\">",
    "          + pfSide() + (pfAdj ? '<div class=\"adjb\"><span>✋ ลากชิ้นที่กะพริบ • บีบ/ล้อเมาส์ = ขนาด</span><div><button type=\"button\" data-pf=\"adjs\" data-v=\"-1\">➖</button><button type=\"button\" data-pf=\"adjs\" data-v=\"1\">➕</button><button type=\"button\" data-pf=\"adjr\" data-v=\"-1\">⟲</button><button type=\"button\" data-pf=\"adjr\" data-v=\"1\">⟳</button><button type=\"button\" data-pf=\"adj0\">ค่าเดิม</button><button type=\"button\" data-pf=\"adjok\" class=\"ok\">✓ เสร็จ</button></div></div>' : '') + '<div class=\"mb\">' + LABEL[m] + '</div><div class=\"zb\">")
rep("return '<div class=\"st\" style=\"background:' + sc.bg + '\">", "return '<div class=\"st' + (pfAdj ? ' adjm' : '') + '\" style=\"background:' + sc.bg + '\">")
# state var + reset when opening
rep("closeProfile(true); pfTab = 'info'; pfSlot = '';", "closeProfile(true); pfTab = 'info'; pfSlot = ''; pfAdj = '';")
rep("      const pfv = { ry: 0, rx: 0, s: 1, x: 0, y: 0, vr: 0 };", "      const pfv = { ry: 0, rx: 0, s: 1, x: 0, y: 0, vr: 0 }; let pfAdj = '';\n      function adjGet() { S.adj = S.adj || {}; const a = S.adj[S.skin] = S.adj[S.skin] || {}; return a[pfAdj] = adjClean(a[pfAdj]) || { x: 0, y: 0, r: 0, s: 1 }; }\n      function adjPaint() { const el = pfEl && pfEl.querySelector('.adjT'); if (!el) return; const a = adjGet(); el.style.transform = 'translate(' + a.x + 'px,' + a.y + 'px) rotate(' + a.r + 'deg) scale(' + a.s + ')'; }\n      function adjSave() { const a = adjGet(); const c = adjClean(a); Object.assign(a, c); save(); try { render(); } catch (e) {} }")
# css for adjust mode
rep("'#rwPf .ch{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}",
    "'#rwPf .st.adjm .rwdeco{pointer-events:auto}#rwPf .st.adjm .rwdeco span{pointer-events:none}#rwPf .st.adjm .rwdeco .adjT{pointer-events:auto;cursor:move;touch-action:none;outline:2px dashed #f472b6;outline-offset:3px;border-radius:10px;animation:rwAdjB 1.2s ease-in-out infinite}@keyframes rwAdjB{50%{outline-color:#fde047}}' +\n          '#rwPf .adjb{position:absolute;left:50%;bottom:10px;translate:-50% 0;z-index:6;display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 10px;border-radius:18px;background:rgba(15,23,42,.82);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid rgba(244,114,182,.45);max-width:94%}#rwPf .adjb span{font-size:11px;color:#fbcfe8;font-weight:700;text-align:center}#rwPf .adjb div{display:flex;gap:5px;flex-wrap:wrap;justify-content:center}#rwPf .adjb button{min-width:34px;height:32px;padding:0 9px;border-radius:12px;background:rgba(255,255,255,.12);color:#fff;font-weight:800;font-size:13px;transition:scale .15s}#rwPf .adjb button:active{scale:.9}#rwPf .adjb button.ok{background:linear-gradient(135deg,#22c55e,#06b6d4)}#rwPf .st.adjm .zb,#rwPf .st.adjm .mb{display:none}' +\n          '#rwPf .adjq{display:flex;gap:8px;margin-top:10px}#rwPf .adjq button{flex:1;padding:10px;border-radius:14px;font-weight:800;font-size:13px;background:rgba(255,255,255,.08)}#rwPf .adjq button[data-pf=\"adj\"]{background:linear-gradient(135deg,#6366f1,#ec4899);color:#fff}' +\n          '#rwPf .ch{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}")
# click handlers
rep("          else if (k === 'strip') { S.eq[pfSlot] = ''; save(); render(); pfDraw(true); }",
"""          else if (k === 'strip') { S.eq[pfSlot] = ''; if (pfAdj === pfSlot) pfAdj = ''; save(); render(); pfDraw(true); beep(700, 420); }
          else if (k === 'adj') { pfAdj = b.getAttribute('data-sl') || pfSlot; pfv.s = 1; pfv.x = 0; pfv.y = 0; pfv.ry = 0; pfv.rx = 0; pfDraw(true); beep(500, 760); }
          else if (k === 'adjs') { const a = adjGet(); a.s = adjNum(a.s * (+b.getAttribute('data-v') > 0 ? 1.1 : 0.9), .3, 3, 1); adjPaint(); adjSave(); }
          else if (k === 'adjr') { const a = adjGet(); a.r = adjNum(a.r + (+b.getAttribute('data-v') > 0 ? 10 : -10), -180, 180, 0); adjPaint(); adjSave(); }
          else if (k === 'adj0') { if (S.adj && S.adj[S.skin]) delete S.adj[S.skin][pfAdj]; save(); render(); pfDraw(true); }
          else if (k === 'adjok') { pfAdj = ''; save(); render(); pfDraw(true); beep(600, 990); }""")
# pointer handling for adjust target (capture, before stage gestures)
rep("        pfEl.addEventListener('pointerdown', function (e) { const s0 = e.target.closest('.st');",
"""        const aP = new Map(); let aG = null;
        const aSnap = function () { const v = Array.from(aP.values()); const o = { n: v.length, cx: 0, cy: 0, d: 0, ang: 0 }; v.forEach(function (q) { o.cx += q.x / v.length; o.cy += q.y / v.length; }); if (v.length >= 2) { o.d = Math.hypot(v[0].x - v[1].x, v[0].y - v[1].y); o.ang = Math.atan2(v[1].y - v[0].y, v[1].x - v[0].x) * 180 / Math.PI; } return o; };
        const aK = function () { const pv = pfEl && pfEl.querySelector('#rwPf .rwpv'); const r = pv ? pv.getBoundingClientRect() : null; return r && r.width ? r.width / 92 : 1; };
        const aReset = function () { const a = adjGet(), sn = aSnap(); aG = { n: sn.n, cx: sn.cx, cy: sn.cy, d: sn.d, ang: sn.ang, x: a.x, y: a.y, s: a.s, r: a.r, k: aK() }; };
        pfEl.addEventListener('pointerdown', function (e) { if (!pfAdj || !e.target.closest('.adjT')) return; e.stopImmediatePropagation(); e.preventDefault(); aP.set(e.pointerId, { x: e.clientX, y: e.clientY }); try { e.target.closest('.adjT').setPointerCapture(e.pointerId); } catch (x) {} aReset(); }, true);
        pfEl.addEventListener('pointermove', function (e) { if (!aP.has(e.pointerId)) return; e.stopImmediatePropagation(); aP.set(e.pointerId, { x: e.clientX, y: e.clientY }); const sn = aSnap(); if (!aG || sn.n !== aG.n) { aReset(); return; } const a = adjGet(); a.x = adjNum(aG.x + (sn.cx - aG.cx) / aG.k, -90, 90, 0); a.y = adjNum(aG.y + (sn.cy - aG.cy) / aG.k, -90, 90, 0); if (sn.n >= 2) { a.s = adjNum(aG.s * sn.d / Math.max(1, aG.d), .3, 3, 1); a.r = adjNum(aG.r + (sn.ang - aG.ang), -180, 180, 0); } adjPaint(); }, true);
        const aUp = function (e) { if (!aP.has(e.pointerId)) return; e.stopImmediatePropagation(); aP.delete(e.pointerId); if (aP.size) { aReset(); return; } aG = null; adjSave(); };
        pfEl.addEventListener('pointerup', aUp, true); pfEl.addEventListener('pointercancel', aUp, true);
        pfEl.addEventListener('wheel', function (e) { if (!pfAdj || !e.target.closest('.adjT')) return; e.preventDefault(); e.stopImmediatePropagation(); const a = adjGet(); if (e.shiftKey) a.r = adjNum(a.r + (e.deltaY > 0 ? 6 : -6), -180, 180, 0); else a.s = adjNum(a.s * (e.deltaY < 0 ? 1.08 : 0.93), .3, 3, 1); adjPaint(); clearTimeout(aG && aG.t); adjSave(); }, { passive: false, capture: true });
        pfEl.addEventListener('pointerdown', function (e) { const s0 = e.target.closest('.st');""")
open(p,'w',encoding='utf-8').write(s)
print('ok')
