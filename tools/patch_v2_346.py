import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.345.0';","const APP_VERSION = '2.346.0';")
rep("{ v: '2.345.0'", "{ v: '2.346.0', date: '2026-12-21', pub: ['🛍️ ตลาดสวยและใช้ง่ายขึ้น: เรียงของได้ตามต้องการ — จัดตามหมวดหมู่ / ราคาน้อย→มาก / ราคามาก→น้อย / ชื่อ ก-ฮ', '🔎 ช่องค้นหาชื่อของ + ปุ่ม “💰 ซื้อได้เลย” โชว์เฉพาะของที่ RW พอซื้อ (จำค่าที่เลือกไว้ให้)', '✨ การ์ดสินค้าสวยขึ้น: ป้ายราคา เรืองแสงเมื่อแตะ/ชี้ ขอบไล่สีตามความหายาก ปุ่มซื้อเรืองแสง และในกระเป๋าเรียงตามจำนวน/ชื่อ/ใกล้หมดอายุได้'], dev: ['mkSort/mkQ/mkAff (localStorage rw_mk_view); mkBody → ครอบ mkBody0 แล้วฉีด toolbar + โหมดแบน (flat) เมื่อเรียง/ค้นหา; handler data-mk=sort/aff + input .mkq debounce','CSS rwMkCss2 ปรับการ์ด .mki, ป้ายราคา .pt, แถบ .mkv'], items: [] },\n      { v: '2.345.0'")
rep("let mkTab = 'shop', mkEl = null, mkCat = 'all';",
"""let mkTab = 'shop', mkEl = null, mkCat = 'all';
      let mkSort = 'cat', mkQ = '', mkAff = false, mkBagSort = 'qty'; try { const v = JSON.parse(localStorage.getItem('rw_mk_view') || '{}'); if (['cat', 'asc', 'desc', 'name'].indexOf(v.s) >= 0) mkSort = v.s; mkAff = !!v.a; if (['qty', 'name', 'exp'].indexOf(v.b) >= 0) mkBagSort = v.b; } catch (e) {}
      function mkSaveView() { try { localStorage.setItem('rw_mk_view', JSON.stringify({ s: mkSort, a: mkAff, b: mkBagSort })); } catch (e) {} }""")
rep("      function mkBody() {\n        mkInit(); let h = '', i = 0;","      function mkBody0() {\n        mkInit(); let h = '', i = 0;")
rep("      function mkDraw(keep) {",
r"""      /* v2.346 เรียง/ค้นหา/ตัวกรองราคา */
      function mkBody() {
        let h = mkBody0(); mkInit();
        const e = function (t) { return escapeHtml(String(t == null ? '' : t)); };
        const chip = function (k, l, on, extra) { return '<button type="button" data-mk="' + k + '"' + (extra || '') + ' class="' + (on ? 'a' : '') + '">' + l + '</button>'; };
        if (mkTab === 'bag') {
          const bar = '<div class="mkv">' + [['qty', '🔢 จำนวน'], ['name', '🔤 ชื่อ'], ['exp', '⌛ ใกล้หมดอายุ']].map(function (c) { return chip('bsort', c[1], mkBagSort === c[0], ' data-v="' + c[0] + '"'); }).join('') + '</div>';
          const ks = Object.keys(S.inv).filter(function (k) { return MK_ALL[k] && S.inv[k] > 0; }); if (!ks.length) return bar + h;
          ks.sort(function (a, b) { if (mkBagSort === 'name') return String(MK_ALL[a].n).localeCompare(String(MK_ALL[b].n), 'th'); if (mkBagSort === 'exp') { const la = (S.lots && S.lots[a] && S.lots[a][0]) || 9e15, lb = (S.lots && S.lots[b] && S.lots[b][0]) || 9e15; return la - lb; } return S.inv[b] - S.inv[a]; });
          let i = 0; const cells = ks.map(function (k) { const it = MK_ALL[k], el = expLeft(k); return '<div class="mki" style="--i:' + (i++) + '"><span class="ic" data-mk="pv" data-id="' + k + '">' + it.ic + '</span><div class="nm">' + e(it.n) + '</div><div class="ds">' + (el ? '⏳ หมดอายุ' + e(el.replace('อีก', 'ใน')) : e(it.d || '')) + '</div><button type="button" class="o" data-mk="use" data-id="' + k + '">ใช้ (x' + S.inv[k] + ')</button></div>'; }).join('');
          return bar + h.slice(0, h.indexOf('<div class="mkg"') >= 0 ? h.indexOf('<div class="mkg"') : 0) + '<div class="mkg" style="margin-top:10px">' + cells + '</div>';
        }
        if (mkTab !== 'shop') return h;
        const cn = S.coins || 0;
        const bar = '<div class="mkv"><div class="mkq-w"><span>🔎</span><input class="mkq" type="search" placeholder="ค้นหาชื่อของ…" value="' + e(mkQ) + '" autocomplete="off" enterkeyhint="search"></div><div class="mkv-r">' + [['cat', '🗂️ หมวดหมู่'], ['asc', '⬆️ ราคาน้อย→มาก'], ['desc', '⬇️ ราคามาก→น้อย'], ['name', '🔤 ชื่อ ก-ฮ']].map(function (c) { return chip('sort', c[1], mkSort === c[0], ' data-v="' + c[0] + '"'); }).join('') + chip('aff', '💰 ซื้อได้เลย', mkAff) + '</div></div>';
        const ci = h.indexOf('<div class="mkcat">'); let head = h, rest = '';
        if (ci >= 0) { const ce = h.indexOf('</div>', ci) + 6; head = h.slice(0, ce); rest = h.slice(ce); }
        const flat = mkSort !== 'cat' || mkQ.trim() || mkAff;
        if (!flat || mkCat === 'dojo' || mkCat === 'clinic') return head + bar + rest;
        const G = { food: MK.food, treat: MK.treat, med: MK.med, toy: MK.toy, deco: MK.deco, box: MK.box, tool: MK.tool }; let pool = [];
        if (mkCat === 'all') pool = [].concat(MK.food, MK.treat, MK.med, MK.toy, MK.cos, MK.deco, MK.box, MK.tool); else if (mkCat === 'prem') pool = MK.cos.filter(function (x) { return x.pr; }); else if (G[mkCat]) pool = G[mkCat]; else pool = MK.cos.filter(function (x) { return x.s === mkCat; });
        const q = mkQ.trim().toLowerCase(); pool = pool.filter(function (x) { return x && x.p >= 0 && (!q || String(x.n).toLowerCase().indexOf(q) >= 0) && (!mkAff || x.p <= cn); });
        pool.sort(function (a, b) { return mkSort === 'desc' ? b.p - a.p : mkSort === 'name' ? String(a.n).localeCompare(String(b.n), 'th') : a.p - b.p || String(a.n).localeCompare(String(b.n), 'th'); });
        let i = 0; const buy = function (it) { return '<button type="button" data-mk="buy" data-id="' + it.id + '"><span class="rwc">RW</span> ' + it.p + '</button>'; };
        const cells = pool.slice(0, 160).map(function (it) {
          let btn; if (it.s) { const own = S.owned.indexOf(it.id) >= 0; btn = own ? '<button type="button" class="g" data-mk="eq" data-id="' + it.id + '">' + (S.eq[it.s] === it.id ? 'ถอด' : 'ใส่เลย') + '</button>' : buy(it); } else if (it.g === 'deco') { btn = S.owned.indexOf(it.id) >= 0 ? '<button type="button" class="g" disabled>มีแล้ว ✓</button>' : buy(it); } else btn = buy(it);
          const rc = it.rar && SPC && SPC[it.rar] ? SPC[it.rar] : ''; const lack = it.p > cn;
          return '<div class="mki" style="--i:' + (i++) + ';' + (rc ? 'border-color:' + rc + '55;' : '') + '"><span class="pt' + (lack ? ' lk' : '') + '">' + it.p + '</span><span class="ic" data-mk="pv" data-id="' + it.id + '">' + it.ic + '</span><div class="nm">' + e(it.n) + '</div><div class="ds">' + e(it.d || (it.s ? statTxt(statOf(it)) : '')) + '</div>' + btn + '</div>';
        }).join('');
        const sl = { asc: 'ราคาน้อย→มาก', desc: 'ราคามาก→น้อย', name: 'ชื่อ ก-ฮ', cat: 'หมวดหมู่' }[mkSort];
        return head + bar + '<div class="mks">เรียง: ' + sl + (q ? ' • ค้นหา “' + e(mkQ.trim()) + '”' : '') + (mkAff ? ' • ซื้อได้เลย' : '') + ' (' + pool.length + ' รายการ)</div>' + (cells ? '<div class="mkg">' + cells + '</div>' : '<div class="mkn" style="margin:36px 0">😿 ไม่พบของที่ตรงเงื่อนไข ลองเปลี่ยนคำค้นหรือหมวดดูนะ</div>');
      }
      (function () { if (document.getElementById('rwMkCss2')) return; const c = document.createElement('style'); c.id = 'rwMkCss2';
        c.textContent = '#rwMk .mkv{display:flex;flex-direction:column;gap:6px;margin:4px 0 2px}#rwMk .mkq-w{display:flex;align-items:center;gap:8px;padding:0 12px;border-radius:14px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12)}#rwMk .mkq{flex:1;min-width:0;padding:9px 0;background:transparent;color:#fff;font-size:16px;outline:none;border:0}#rwMk .mkq-w:focus-within{border-color:#a5b4fc;box-shadow:0 0 0 3px rgba(129,140,248,.25)}'
          + '#rwMk .mkv-r,#rwMk .mkv{scrollbar-width:none}#rwMk .mkv-r{display:flex;gap:6px;overflow-x:auto;padding:2px 0}#rwMk .mkv button{flex:none;padding:6px 11px;border-radius:999px;background:rgba(255,255,255,.07);font-size:11.5px;font-weight:700;color:#cbd5e1;border:1px solid transparent;transition:background .25s,scale .2s}#rwMk .mkv button.a{background:linear-gradient(135deg,#6366f1,#ec4899);color:#fff;box-shadow:0 4px 14px rgba(236,72,153,.35)}#rwMk .mkv button:active{scale:.93}'
          + '#rwMk .mki{background:linear-gradient(160deg,rgba(255,255,255,.08),rgba(255,255,255,.03));box-shadow:0 6px 18px -10px rgba(0,0,0,.6)}#rwMk .mki:hover,#rwMk .mki:focus-within{translate:0 -2px;box-shadow:0 10px 26px -10px rgba(236,72,153,.55);border-color:rgba(244,114,182,.55)}#rwMk .mki .pt{position:absolute;top:8px;right:8px;padding:2px 8px;border-radius:999px;font-size:10.5px;font-weight:900;background:rgba(251,191,36,.18);border:1px solid rgba(251,191,36,.45);color:#fde68a}#rwMk .mki .pt.lk{background:rgba(244,63,94,.16);border-color:rgba(244,63,94,.45);color:#fda4af}#rwMk .mki button:not(.g):not(.o):not(.no){box-shadow:0 4px 14px -4px rgba(245,158,11,.6)}#rwMk .mki .ic{filter:drop-shadow(0 4px 8px rgba(0,0,0,.45))}@media(min-width:520px){#rwMk .mkg{grid-template-columns:repeat(3,1fr)}}'
          + '@media(prefers-reduced-motion:reduce){#rwMk .mki .ic{animation:none}}'; document.head.appendChild(c); })();
      function mkDraw(keep) {""")
# handlers
rep("          if (k === 'boxgo') { mkTab = 'shop'; mkCat = 'box'; mkDraw(false); beep(480, 560); return; }",
    "          if (k === 'sort') { mkSort = b.getAttribute('data-v'); mkSaveView(); mkDraw(false); beep(520, 640); return; } if (k === 'aff') { mkAff = !mkAff; mkSaveView(); mkDraw(false); beep(520, 640); return; } if (k === 'bsort') { mkBagSort = b.getAttribute('data-v'); mkSaveView(); mkDraw(false); beep(520, 640); return; }\n          if (k === 'boxgo') { mkTab = 'shop'; mkCat = 'box'; mkDraw(false); beep(480, 560); return; }")
rep("        mkEl.addEventListener('click', function (e) {\n          if (e.target === mkEl) { closeMarket(); return; }",
    "        let mkQT = 0; mkEl.addEventListener('input', function (e) { if (!e.target.classList || !e.target.classList.contains('mkq')) return; const v = e.target.value; clearTimeout(mkQT); mkQT = setTimeout(function () { mkQ = v; mkDraw(false); const q = mkEl && mkEl.querySelector('.mkq'); if (q) { q.focus(); try { q.setSelectionRange(v.length, v.length); } catch (x) {} } }, 280); });\n        mkEl.addEventListener('click', function (e) {\n          if (e.target === mkEl) { closeMarket(); return; }")
open(path,'w',encoding='utf-8').write(s)
