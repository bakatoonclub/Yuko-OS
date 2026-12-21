p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.314.0';","const APP_VERSION = '2.315.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.315.0', date: '2026-12-21', pub: ['🖥️ ใหม่ (เฉพาะคอม): เมนู "ปรับหน้าจอคอม" เลือกขนาดทั้งแอปได้ — อัตโนมัติ / เล็ก / กลาง / ใหญ่ / ใหญ่มาก หรือเลื่อนปรับเองละเอียด 60–160%', 'เลือกตำแหน่งเนื้อหาได้อิสระ: ชิดซ้าย / กึ่งกลาง / ชิดขวา + เลื่อนขยับซ้าย-ขวาเพิ่มได้ และเลือกความกว้างพื้นที่ (แคบ / ปกติ / กว้าง / เต็มจอ)', 'จำค่าไว้ในเครื่องนี้ มีปุ่มรีเซ็ตกลับค่าเดิม และมือถือไม่ได้รับผลกระทบ'], dev: ['module rwDeskPref: localStorage rw_deskpref_v1 {sz:auto|0.6-1.6, pos:l|c|r, dx:-30..30 (vw), w:n|s|w|f}; sz → html.style.fontSize inline (rem + --rwu scale ตาม) เฉพาะ (min-width:768px)&(pointer:fine); pos/w → data-rwpos / data-rww บน html + CSS .tab-panel:not(#_) (สเปกสูงกว่า max-width ตาม id)', 'ย้าย text-[Npx] override จาก @media(min-width:1800px) ไป (min-width:768px)&(hover:hover)&(pointer:fine) เพื่อให้สเกลตาม --rwu ทุกขนาดจอคอม', 'การ์ดเมนู #rwDpCard + เปิดจากแผงลูกเล่น window.rwDeskPrefOpen'], items: [] },
""")
rep("""}
html [class*="text-[9px]"]{""","""}
@media (min-width:768px) and (hover:hover) and (pointer:fine){
html{--rwu:calc(1rem / 16)}
html[data-rwpos="left"] .tab-panel:not(#_){margin-left:0!important;margin-right:auto!important}
html[data-rwpos="right"] .tab-panel:not(#_){margin-left:auto!important;margin-right:0!important}
html[data-rwdx] .tab-panel:not(#_){position:relative;left:calc(var(--rwdx,0) * 1vw)}
html[data-rww="s"] .tab-panel:not(#_){max-width:44rem!important}
html[data-rww="w"] .tab-panel:not(#_){max-width:min(110rem,100%)!important}
html[data-rww="f"] .tab-panel:not(#_){max-width:100%!important}
html [class*="text-[9px]"]{""")
mod = r'''
    // ===== v2.315 ปรับหน้าจอคอม: ขนาดทั้งแอป (พรีเซ็ต/สไลเดอร์) + ตำแหน่ง/ความกว้างเนื้อหา — เฉพาะเดสก์ท็อป =====
    (function () {
      const K = 'rw_deskpref_v1', DEF = { sz: 'auto', pos: 'c', dx: 0, w: 'n' };
      const mq = window.matchMedia ? matchMedia('(min-width:768px) and (pointer:fine)') : null;
      function load() { try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem(K) || '{}')); } catch (e) { return Object.assign({}, DEF); } }
      let P = load();
      function save() { try { localStorage.setItem(K, JSON.stringify(P)); } catch (e) {} }
      function apply() {
        const h = document.documentElement, ok = !mq || mq.matches;
        if (ok && typeof P.sz === 'number') h.style.fontSize = (16 * Math.max(.6, Math.min(1.6, P.sz))) + 'px'; else h.style.fontSize = '';
        if (ok && P.pos !== 'c') h.setAttribute('data-rwpos', P.pos); else h.removeAttribute('data-rwpos');
        if (ok && P.dx) { h.setAttribute('data-rwdx', '1'); h.style.setProperty('--rwdx', P.dx); } else { h.removeAttribute('data-rwdx'); h.style.removeProperty('--rwdx'); }
        if (ok && P.w !== 'n') h.setAttribute('data-rww', P.w); else h.removeAttribute('data-rww');
        try { window.dispatchEvent(new Event('resize')); } catch (e) {}
      }
      if (mq && mq.addEventListener) mq.addEventListener('change', apply);
      apply();
      const SZ = [['auto', 'อัตโนมัติ'], [.85, 'เล็ก'], [1, 'กลาง'], [1.2, 'ใหญ่'], [1.4, 'ใหญ่มาก']];
      const PS = [['l', '⬅️ ซ้าย'], ['c', '⏺️ กลาง'], ['r', 'ขวา ➡️']], WD = [['s', 'แคบ'], ['n', 'ปกติ'], ['w', 'กว้าง'], ['f', 'เต็มจอ']];
      const chip = function (on, attr, v, t) { return '<button type="button" ' + attr + '="' + v + '" style="padding:9px 14px;border-radius:999px;font-weight:700;font-size:13px;border:1px solid ' + (on ? '#38bdf8' : 'rgba(255,255,255,.14)') + ';background:' + (on ? 'rgba(56,189,248,.22)' : 'rgba(255,255,255,.05)') + ';color:' + (on ? '#e0f2fe' : '#cbd5e1') + '">' + t + '</button>'; };
      function open() {
        document.getElementById('rwDpPanel')?.remove();
        const d = document.createElement('div'); d.id = 'rwDpPanel'; d.style.cssText = 'position:fixed;inset:0;z-index:9890;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;padding:16px';
        const draw = function () {
          const pct = Math.round((typeof P.sz === 'number' ? P.sz : 1) * 100), sl = 'width:100%;accent-color:#38bdf8;margin-top:8px';
          d.innerHTML = '<div style="width:100%;max-width:520px;max-height:92vh;overflow:auto;background:#17181d;border:1px solid rgba(255,255,255,.14);border-radius:24px;padding:18px 18px 22px;color:#fff;box-shadow:0 24px 80px rgba(0,0,0,.6)">'
            + '<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">🖥️ ปรับหน้าจอคอม</b><button type="button" id="dpX" style="width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.08)">✕</button></div>'
            + '<div style="font-size:11px;color:#94a3b8;margin-top:4px">มีผลเฉพาะเครื่องคอม (หน้าจอ ≥768px + เมาส์) • จำไว้ในเครื่องนี้ • มือถือไม่เปลี่ยน</div>'
            + '<div style="margin-top:14px;font-weight:700;font-size:13px">📏 ขนาดทั้งแอป</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">' + SZ.map(function (z) { return chip(P.sz === z[0], 'data-sz', z[0], z[1]); }).join('') + '</div>'
            + '<div style="margin-top:12px;font-size:12px;color:#cbd5e1">ปรับเอง: <b id="dpPct">' + (typeof P.sz === 'number' ? pct + '%' : 'อัตโนมัติ') + '</b><input id="dpSz" type="range" min="60" max="160" step="5" value="' + pct + '" style="' + sl + '"></div>'
            + '<div style="margin-top:16px;font-weight:700;font-size:13px">📍 ตำแหน่งเนื้อหา</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">' + PS.map(function (z) { return chip(P.pos === z[0], 'data-pos', z[0], z[1]); }).join('') + '</div>'
            + '<div style="margin-top:12px;font-size:12px;color:#cbd5e1">ขยับซ้าย–ขวาเพิ่ม: <b id="dpDx">' + (P.dx > 0 ? '+' : '') + P.dx + '</b><input id="dpDxR" type="range" min="-30" max="30" step="1" value="' + P.dx + '" style="' + sl + '"></div>'
            + '<div style="margin-top:16px;font-weight:700;font-size:13px">↔️ ความกว้างพื้นที่</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">' + WD.map(function (z) { return chip(P.w === z[0], 'data-w', z[0], z[1]); }).join('') + '</div>'
            + '<button type="button" id="dpReset" style="margin-top:20px;width:100%;padding:11px;border-radius:14px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);font-weight:700;font-size:13px">↩️ รีเซ็ตกลับค่าเดิม</button></div>';
        };
        draw(); document.body.appendChild(d);
        d.addEventListener('click', function (e) {
          if (e.target === d || e.target.closest('#dpX')) { d.remove(); return; }
          let b;
          if ((b = e.target.closest('[data-sz]'))) { const v = b.dataset.sz; P.sz = v === 'auto' ? 'auto' : parseFloat(v); }
          else if ((b = e.target.closest('[data-pos]'))) { P.pos = b.dataset.pos; if (P.pos === 'c') P.dx = 0; }
          else if ((b = e.target.closest('[data-w]'))) { P.w = b.dataset.w; }
          else if (e.target.closest('#dpReset')) { P = Object.assign({}, DEF); }
          else return;
          save(); apply(); draw();
        });
        d.addEventListener('input', function (e) {
          if (e.target.id === 'dpSz') { P.sz = parseInt(e.target.value, 10) / 100; document.getElementById('dpPct').textContent = e.target.value + '%'; save(); apply(); }
          else if (e.target.id === 'dpDxR') { P.dx = parseInt(e.target.value, 10); document.getElementById('dpDx').textContent = (P.dx > 0 ? '+' : '') + P.dx; save(); apply(); }
        });
        d.addEventListener('change', function (e) { if (e.target.id === 'dpSz' || e.target.id === 'dpDxR') draw(); });
      }
      window.rwDeskPrefOpen = open;
      function addCard() {
        const ref = document.querySelector('button[data-menu-go="invite"]'); if (!ref || document.getElementById('rwDpCard')) return;
        const b = document.createElement('button'); b.type = 'button'; b.id = 'rwDpCard'; b.className = ref.className.split('hidden').join('');
        b.innerHTML = '<span style="font-size:22px;line-height:1">🖥️</span><span class="block"><span class="block text-sm font-semibold text-white leading-tight">ปรับหน้าจอคอม</span><span class="block text-[11px] text-slate-400 leading-tight mt-0.5">ขนาด • ตำแหน่ง • ความกว้าง</span></span>';
        b.addEventListener('click', open); ref.parentNode.appendChild(b);
      }
      addCard(); const rm1 = renderMenuHub; renderMenuHub = function () { rm1(); try { addCard(); } catch (e) {} };
    })();
'''
rep("    // ===== v2.236.1 ปุ่ม ✕ โปรไฟล์สมาชิก", mod + "    // ===== v2.236.1 ปุ่ม ✕ โปรไฟล์สมาชิก")
open(p,'w',encoding='utf8').write(s)
