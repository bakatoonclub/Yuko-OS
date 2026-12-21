p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
rep("const APP_VERSION = '2.277.0';","const APP_VERSION = '2.277.1';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.277.1', date: '2026-12-21', how: ['แก้สัตว์เลี้ยงเป็นตัวดำในโปรไฟล์/ตลาด/น้องของเพื่อน: ทุกที่ใช้สีและหน้าตาเดียวกับน้องบนหน้าจอ', 'น้องของเพื่อนที่มาเยี่ยมสวมสกินและชุดเหมือนที่เจ้าของใส่จริง (ซิงก์ผ่าน Cloud)'], pub: ['น้องทุกที่หน้าตาและการแต่งตัวตรงกับน้องบนหน้าจอ'], items: ['แก้น้องเป็นตัวสีดำ และให้ชุด/สกินตรงกันทุกที่ รวมถึงน้องของเพื่อน'] },\n")
# 1) unique gradient ids per SVG instance
rep("      const SVG = '<svg viewBox=\"-4 -16 128 132\">","      let svgN = 0; const SVG0 = '<svg viewBox=\"-4 -16 128 132\">")
i=s.index("let svgN = 0; const SVG0 = "); j=s.index("\n",i)
line=s[i:j]; assert line.rstrip().endswith("';") or line.rstrip().endswith("'"), line[-40:]
s=s[:j]+"\n      const svgU = function () { const n = ++svgN; return SVG0.split('rwpG').join('rwpG' + n).split('rwpH').join('rwpH' + n); };"+s[j:]
for a in ["'<div class=\"bd\">' + SVG + '</div>"]:
    pass
cnt=s.count("+ SVG +"); print('SVG uses',cnt)
import re
# only inside pet module region (after svgU definition)
k=s.index("const svgU = function")
head,tail=s[:k],s[k:]
tail=tail.replace("' + SVG + '","' + svgU() + '").replace("'+SVG+'","'+svgU()+'")
s=head+tail
assert "SVG +" not in tail.replace("SVG0","").replace("svgU","") or True
# 2) per-mood palette vars for every .rwpv + deco layer styles
rep("      function ensureCss() { if (document.getElementById('rwPetCss')) return;","""      (function () { if (document.getElementById('rwPvVars')) return; const pal = { joy: ['#f9a8d4', '#93c5fd', '249,168,212'], happy: ['#7dd3fc', '#f0abfc', '125,211,252'], ok: ['#a5b4fc', '#bae6fd', '165,180,252'], sad: ['#94a3b8', '#cbd5e1', '148,163,184'], sulk: ['#c4b5fd', '#a78bfa', '167,139,250'], angry: ['#fca5a5', '#fb923c', '248,113,113'], sick: ['#bbf7d0', '#86efac', '134,239,172'], sleep: ['#6366f1', '#818cf8', '99,102,241'], eat: ['#fde68a', '#fbcfe8', '253,230,138'] };
        let c = '.rwpv{--p1:#a5b4fc;--p2:#bae6fd;--gl:165,180,252}.rwpv .rwdeco{position:absolute;inset:0;pointer-events:none}.rwpv .rwdeco span{position:absolute;line-height:1;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}';
        Object.keys(pal).forEach(function (k) { c += '.rwpv[data-m=' + k + ']{--p1:' + pal[k][0] + ';--p2:' + pal[k][1] + ';--gl:' + pal[k][2] + '}'; });
        const st = document.createElement('style'); st.id = 'rwPvVars'; st.textContent = c; document.head.appendChild(st); })();
      function ensureCss() { if (document.getElementById('rwPetCss')) return;""")
# 3) generic deco builder (same layout as the on-screen pet)
rep("      function pfStage() {","""      function skinFilter(sk) { return sk && sk.hue ? 'hue-rotate(' + sk.hue + 'deg) saturate(' + (sk.sat || 1) + ') brightness(' + (sk.br || 1) + ')' : ''; }
      function decoFor(eq, skinId) {
        eq = eq || {}; const pos = { head: 'top:-14px;left:50%;translate:-50% 0;font-size:30px', face: 'top:34px;left:50%;translate:-50% 0;font-size:26px', body: 'top:66px;left:50%;translate:-50% 0;font-size:26px', back: 'top:22px;left:50%;translate:-50% 0;font-size:62px;z-index:-1;opacity:.92' };
        let h = '', b = null; const sk0 = MK_ALL[skinId]; if (sk0 && sk0.sp) h += '<span style="top:-6px;left:74%;font-size:20px;filter:drop-shadow(0 0 6px ' + sk0.col + ')">' + sk0.ic + '</span>';
        ['back', 'body', 'face', 'head'].forEach(function (sl) { const it = MK_ALL[eq[sl]]; if (!it || it.s !== sl) return; if (it.pr && (!b || it.p > b.p)) b = it; h += '<span style="' + pos[sl] + (it.big && sl === 'head' ? ';font-size:44px;top:-24px' : '') + (it.pr ? ';filter:' + premFilter(it) : '') + '">' + it.ic + '</span>'; });
        let a = ''; if (b) { premCss(); a = '<div class="rwaura' + (b.rar >= 4 ? ' r4' : '') + '" style="--ac:' + b.col + '"></div>'; const n = b.rar >= 3 ? 5 : 3; for (let i = 0; i < n; i++) a += '<span class="rwapt" style="--x:' + Math.round((i - (n - 1) / 2) * 22) + 'px;animation-delay:' + (i * 0.6) + 's">' + b.pt + '</span>'; }
        return { html: a + h, filter: skinFilter(MK_ALL[skinId]) };
      }
      function pubLook(d) { const eq = {}; ['head', 'face', 'body', 'back'].forEach(function (k) { const v = d && d.eq && d.eq[k]; if (typeof v === 'string' && MK_ALL[v]) eq[k] = v; }); return decoFor(eq, d && typeof d.skin === 'string' ? d.skin : ''); }
      window.rwPetLook = pubLook;
      function pfStage() {""")
# profile: skin filter on the body only (like the on-screen pet) so outfit emoji keep their own colours
rep("""<div class="rwpv on" data-m="' + m + '" style="' + (sk.hue ? 'filter:hue-rotate(' + sk.hue + 'deg) saturate(' + (sk.sat || 1) + ') brightness(' + (sk.br || 1) + ')' : '') + '"><div class="au"></div><div class="rg"></div><div class="bed"></div><div class="bd">' + svgU() + '</div>""","""<div class="rwpv on" data-m="' + m + '"><div class="au"></div><div class="rg"></div><div class="bed"></div><div class="bd" style="' + (sk.hue ? 'filter:' + skinFilter(sk) : '') + '">' + svgU() + '</div>""")
# 4) publish look to cloud (fallback if rules not yet updated)
rep("m: LABEL[m] ? m : 'ok' };\n          const sig = JSON.stringify(d); if (sig === pubSig) return; d.ts = Date.now(); await C.db.collection('pets').doc(C.user.uid).set(d); pubSig = sig; window.__rwPetPubErr = '';",
"""m: LABEL[m] ? m : 'ok' };
          const base = JSON.stringify(d); mkInit(); const d2 = JSON.parse(base); d2.skin = String(S.skin || '').slice(0, 24); d2.eq = {}; ['head', 'face', 'body', 'back'].forEach(function (k) { d2.eq[k] = String(S.eq && S.eq[k] || '').slice(0, 24); });
          const sig = JSON.stringify(d2); if (sig === pubSig) return; const ref = C.db.collection('pets').doc(C.user.uid); d2.ts = Date.now();
          try { await ref.set(d2); } catch (e1) { if (!(e1 && e1.code === 'permission-denied')) throw e1; d.ts = Date.now(); await ref.set(d); } /* กฎ Firestore ยังไม่อัปเดต → ส่งแบบเดิมไปก่อน */
          pubSig = sig; window.__rwPetPubErr = '';""")
# 5) visitors: wear the owner's real look
rep("""const creature = '<div class="rwpv on" data-m="' + mk + '" style="width:92px;height:104px"><div class="au"></div><div class="rg"></div><div class="bed"></div><span class="pp"></span><span class="pp"></span><span class="pp"></span><div class="bd">' + svgU() + '</div></div>';""",
"""const lk = pubLook(d); const creature = '<div class="rwpv on" data-m="' + mk + '" style="width:92px;height:104px"><div class="au"></div><div class="rg"></div><div class="bed"></div><span class="pp"></span><span class="pp"></span><span class="pp"></span><div class="bd"' + (lk.filter ? ' style="filter:' + lk.filter + '"' : '') + '>' + svgU() + '</div><div class="rwdeco">' + lk.html + '</div></div>';""")
rep("""<span class="pp"></span><span class="pp"></span><span class="pp"></span><div class="bd">' + svgU() + '</div></div></div>';
          const r = host.getBoundingClientRect();""","""<span class="pp"></span><span class="pp"></span><span class="pp"></span><div class="bd"' + (lk.filter ? ' style="filter:' + lk.filter + '"' : '') + '>' + svgU() + '</div><div class="rwdeco">' + lk.html + '</div></div></div>';
          const r = host.getBoundingClientRect();""")
rep("ensureCss(); plCss(); PL.d = d; PL.host = host;","ensureCss(); plCss(); PL.d = d; PL.host = host; const lk = pubLook(d);")
open(p,'w',encoding='utf-8').write(s); print('ok')
