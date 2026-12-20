p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("        b.style.scrollBehavior = 'auto'; b.innerHTML = mkBody(); b.scrollTop = keep ? st : 0; b.style.scrollBehavior = '';\n      }\n      function mkBuy(id, ev) {",
"""        b.style.scrollBehavior = 'auto'; b.innerHTML = mkBody(); b.scrollTop = keep ? st : 0; b.style.scrollBehavior = '';
        const cn = S.coins || 0; b.querySelectorAll('[data-mk="buy"]').forEach(function (x) { const it = MK_ALL[x.getAttribute('data-id')]; if (it && it.p > cn) { x.classList.add('no'); x.insertAdjacentHTML('beforeend', '<small style="display:block;font-size:9.5px;font-weight:700;opacity:.9">ขาด ' + (it.p - cn) + '</small>'); } });
      }
      /* v2.271 ยืนยันก่อนซื้อ + เตือนเงินไม่พอ */
      function mkAsk(id, ev) {
        const it = MK_ALL[id]; if (!it || !(it.p >= 0) || !S) return; mkInit();
        const cons = it.g === 'food' || it.g === 'treat' || it.g === 'med' || it.g === 'toy' || it.g === 'tool';
        if (!cons && S.owned.indexOf(id) >= 0) { toast('มีของชิ้นนี้แล้วค่ะ'); return; }
        if (cons && S.dayBuy.n >= DAY_CAP) { toast('วันนี้ซื้อของใช้ครบ ' + DAY_CAP + ' ชิ้นแล้ว พรุ่งนี้มาใหม่นะ'); return; }
        const old = document.getElementById('rwMkCf'); if (old) old.remove();
        const cn = S.coins || 0, lack = it.p - cn, ok = lack <= 0;
        const w = document.createElement('div'); w.id = 'rwMkCf'; w.style.cssText = 'position:fixed;inset:0;z-index:9700;display:flex;align-items:center;justify-content:center;background:rgba(2,6,23,.72);backdrop-filter:blur(8px);opacity:0;transition:opacity .25s;padding:16px';
        const box = 'width:min(340px,100%);padding:18px 16px calc(16px + env(safe-area-inset-bottom));border-radius:24px;background:linear-gradient(170deg,#1e1b4b,#0f172a);border:1px solid ' + (ok ? 'rgba(165,180,252,.3)' : 'rgba(251,113,133,.5)') + ';text-align:center;color:#e2e8f0;scale:.92;transition:scale .3s cubic-bezier(.2,1.2,.3,1)';
        const row = function (a, b, c) { return '<div style="display:flex;justify-content:space-between;padding:6px 2px;font-size:13px;' + (c || '') + '"><span style="color:#94a3b8">' + a + '</span><b>' + b + '</b></div>'; };
        w.innerHTML = '<div style="' + box + '"><div style="font-size:46px;line-height:1.1">' + it.ic + '</div><div style="font-weight:900;font-size:16px;margin-top:4px">' + it.n + '</div><div style="font-size:12px;color:#a5b4fc;margin:2px 0 8px">' + (it.s ? statTxt(statOf(it)) : (it.d || '')) + '</div><div style="border-top:1px solid rgba(255,255,255,.1);margin-top:6px">' + row('ราคา', 'RW ' + it.p) + row('เหรียญที่มี', 'RW ' + cn) + (ok ? row('เหลือหลังซื้อ', 'RW ' + (cn - it.p), 'color:#86efac') : row('ขาดอีก', 'RW ' + lack, 'color:#fda4af')) + '</div>' + (ok ? '' : '<div style="margin-top:8px;padding:9px 10px;border-radius:12px;background:rgba(244,63,94,.14);font-size:12px;color:#fecdd3">เหรียญไม่พอค่ะ ดูแลน้อง เล่นกับน้อง และทำภารกิจประจำวันเพื่อสะสมเพิ่มนะ</div>') + '<div style="display:flex;gap:8px;margin-top:12px"><button type="button" data-cf="x" style="flex:1;padding:10px;border-radius:14px;background:rgba(255,255,255,.1);font-weight:800">' + (ok ? 'ยกเลิก' : 'ปิด') + '</button>' + (ok ? '<button type="button" data-cf="ok" style="flex:1.4;padding:10px;border-radius:14px;background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;font-weight:900">ยืนยันซื้อ</button>' : '<button type="button" data-cf="coin" style="flex:1.4;padding:10px;border-radius:14px;background:linear-gradient(135deg,#6366f1,#ec4899);color:#fff;font-weight:900">วิธีหาเหรียญ</button>') + '</div></div>';
        document.body.appendChild(w); if (!ok) beep(300, 200);
        requestAnimationFrame(function () { w.style.opacity = '1'; w.firstChild.style.scale = '1'; });
        let busy = false; const close = function () { w.style.opacity = '0'; setTimeout(function () { w.remove(); }, 260); };
        w.addEventListener('click', function (e) {
          const b = e.target.closest('[data-cf]'); if (e.target === w || (b && b.getAttribute('data-cf') === 'x')) { close(); return; } if (!b || busy) return; busy = true;
          const k = b.getAttribute('data-cf');
          if (k === 'ok') { mkBuy(id, e); const pv = document.getElementById('rwMkPv'); if (pv) pv.remove(); close(); } else if (k === 'coin') { close(); coinInfo(); }
        });
      }
      function mkBuy(id, ev) {""")
rep("          else if (k === 'buy') mkBuy(id, e); else if (k === 'use') mkUse(id);","          else if (k === 'buy') mkAsk(id, e); else if (k === 'use') mkUse(id);")
rep("          const b = e.target.closest('[data-mk]'); if (!b) return; const k = b.getAttribute('data-mk'), id = b.getAttribute('data-id');",
"          let b = e.target.closest('[data-mk]'); if (!b) { const cd = e.target.closest('.mki'); const ic = cd && cd.querySelector('[data-mk=\"pv\"]'); if (ic) { mkPreview(ic.getAttribute('data-id')); } return; } const k = b.getAttribute('data-mk'), id = b.getAttribute('data-id');")
rep("          if (k === 'buy') { mkBuy(id, e); w.remove(); } else if (k === 'wear')","          if (k === 'buy') { mkAsk(id, e); } else if (k === 'wear')")
rep("'#rwMk .mkcat{position:sticky","'#rwMk .mki button.no{background:rgba(100,116,139,.35);color:#cbd5e1}' +\n          '#rwMk .mkcat{position:sticky")
rep("const APP_VERSION = '2.270.2';","const APP_VERSION = '2.271.0';")
rep("      { v: '2.270.2', date: '2026-12-20',","      { v: '2.271.0', date: '2026-12-20', how: ['ตลาดสัตว์เลี้ยง: แตะที่ไหนบนการ์ดก็เปิดดูรายละเอียดหมุน 360° ได้ กดซื้อจะมีหน้ายืนยันบอกราคา เหรียญที่มี และเหรียญที่เหลือ ถ้าเหรียญไม่พอจะเตือนชัดเจนพร้อมบอกว่าขาดอีกเท่าไรและพาไปดูวิธีหาเหรียญ', 'ภาพตัวอย่างตอนแชร์ลิงก์ไป Facebook แก้ภาษาไทยไม่เพี้ยนแล้ว'], pub: ['ตลาด: ดูรายละเอียด ยืนยันก่อนซื้อ เตือนเหรียญไม่พอ'], items: ['ตลาดน้อง: แตะดูรายละเอียดได้ ยืนยันก่อนซื้อ และเตือนชัดเมื่อเหรียญไม่พอ'] },\n      { v: '2.270.2', date: '2026-12-20',")
open(p,'w',encoding='utf-8').write(s)
