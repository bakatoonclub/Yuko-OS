import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.344.0';","const APP_VERSION = '2.345.0';")
rep("{ v: '2.344.0'", "{ v: '2.345.0', date: '2026-12-21', pub: ['🥊 สนามฝึกซ้อม (ใหม่!): เข้าจากเมนู หรือ 🐾 สถานะน้อง → 🥊 ฝึกซ้อม เลือกระดับบอท ง่าย/ปกติ/ยาก แล้วบังคับน้องเองทั้งหมด ไม่มีออโต้', '🎮 ปุ่มควบคุม: จอยสติ๊ก (ลากนิ้วซ้าย) • ⚔️ ตีรัวเป็นคอมโบ 3 จังหวะ • 💨 หลบ (หลบตอนบอทกำลังจะตี = หลบสมบูรณ์แบบ สโลว์+ตีสวนแรง) • 🔥 ระเบิดพลัง ⚡ พุ่งชน 💚 ฟื้นพลัง ใช้มานาตามที่มี ไม่ต้องเต็มหลอด ปุ่มบอกว่าขาดอีกเท่าไหร่ • 🌟 เกจบัฟ 3 ขั้น (บัฟเล็ก/บัฟใหญ่/ไม้ตาย) • ยาในกระเป๋าใช้ได้ 3 ครั้ง/รอบ • คอม: WASD J Space K L ; U 1-3', '❤️🔷🟢 หลอด HP/มานา/สเตมิน่า มีตัวเลขบอกตลอด • จบรอบมีสรุป ตีโดน/ดาเมจ/หลบ/สกิล + EXP นักสู้ (เลเวลนักสู้แยกจากความสนิท ได้ EXP วันละ 5 รอบ)'], dev: ['tools/arena_v2_345.js → <script> ท้ายไฟล์: window.rwArenaTrain()/rwArenaStart(diff) canvas+DOM HUD, rAF dt cap .05, dpr cap (low-spec=1), particles ลดใน low-spec', 'pet IIFE: window.rwPetArena {info, useItem, finish} ค่าพลังจาก totalStats/plvOf; S.bx {exp,lv}, S.trD {d,n} (EXP วันละ 5 รอบ)', 'statusHtml footer ปุ่ม data-st=arena + เมนูการ์ด #rwArCard'], items: [] },\n      { v: '2.344.0'")
rep("      window.rwDuelLog = function () {",
r"""      /* v2.345 ข้อมูลน้องสำหรับสนามฝึกซ้อม */
      function bxOf() { S.bx = S.bx && typeof S.bx === 'object' ? S.bx : { exp: 0, lv: 1 }; return S.bx; }
      window.rwPetArena = {
        info: function () {
          try { if (!S) { try { tick(); } catch (e) {} } if (!S) return null; mkInit(); const sk = MK_ALL[S.skin], b = bxOf(), d = new Date().toDateString(); const td = S.trD && S.trD.d === d ? S.trD.n : 0;
            const items = Object.keys(S.inv || {}).filter(function (k) { const it = MK_ALL[k]; return it && it.g === 'med' && S.inv[k] > 0; }).map(function (k) { const it = MK_ALL[k]; return { id: k, ic: it.ic, name: it.n, n: S.inv[k], h: it.h || 0, m: it.m || 0 }; }).sort(function (a, c) { return c.h - a.h; });
            return { name: String(S.name || 'น้อง'), icon: (sk && sk.ic) || '✨', st: totalStats(), plv: plvOf(), items: items, blv: b.lv, bexp: b.exp, bnext: b.lv * 60, today: td, block: S.dead ? 'น้องจากไปแล้ว' : S.sick ? 'น้องป่วยอยู่ 🤒 รักษาก่อนค่อยฝึกนะ' : injLv() >= 2 ? injName(injLv()) + ' รักษาก่อนค่อยฝึกนะ' : '' }; } catch (e) { return null; }
        },
        useItem: function (id) { try { if (!S || !S.inv[id] || S.inv[id] < 1) return false; const it = MK_ALL[id]; S.inv[id]--; logH('use', id, 1, 'ใช้ในสนามฝึกซ้อม → ฟื้น HP ระหว่างสู้'); if (it && it.ij && injLv()) injHeal(it.ij, 'ใช้ ' + it.n); save(); return true; } catch (e) { return false; } },
        finish: function (r) {
          try { if (!S) return {}; const d = new Date().toDateString(); if (!S.trD || S.trD.d !== d) S.trD = { d: d, n: 0 }; const b = bxOf(); let exp = 0, up = false;
            if (S.trD.n < 5) { S.trD.n++; exp = (r.win ? 30 : 10) + Math.min(20, Math.floor((r.hits || 0) / 3)); b.exp += exp; while (b.exp >= b.lv * 60) { b.exp -= b.lv * 60; b.lv++; up = true; } }
            if (r.win) { S.mood = clamp(S.mood + 4); addBond(.5); } else S.mood = clamp(S.mood - 2); S.food = clamp(S.food - 4); save(); try { render(); } catch (e) {} return { exp: exp, lv: b.lv, up: up }; } catch (e) { return {}; }
        }
      };
      function arCard() {
        const ref = document.getElementById('rwDiCard') || document.getElementById('rwVlCard'); if (!ref || document.getElementById('rwArCard')) return;
        const b = document.createElement('button'); b.type = 'button'; b.id = 'rwArCard'; b.className = ref.className;
        b.innerHTML = '<span style="font-size:22px;line-height:1">🥊</span><span class="block"><span class="block text-sm font-semibold text-white leading-tight">สนามฝึกซ้อม</span><span class="block text-[11px] text-slate-400 leading-tight mt-0.5">บังคับน้องสู้เอง • เก็บ EXP</span></span>';
        b.addEventListener('click', function () { window.rwArenaTrain && window.rwArenaTrain(); }); ref.parentNode.insertBefore(b, ref.nextSibling);
      }
      setTimeout(function () { try { arCard(); const rm5 = renderMenuHub; renderMenuHub = function () { rm5(); try { arCard(); } catch (e) {} }; } catch (e) {} }, 0);
      window.rwDuelLog = function () {""")
rep("const foot = '<button type=\"button\" class=\"rw-slime\" data-st=\"chat\">💬 แชต</button>","const foot = '<button type=\"button\" class=\"rw-slime\" data-st=\"arena\">🥊 ฝึกซ้อม</button><button type=\"button\" class=\"rw-slime\" data-st=\"chat\">💬 แชต</button>")
rep("if (k === 'feed') feed(); else if (k === 'use') mkUse(b.getAttribute('data-id'));","if (k === 'arena') { close(); setTimeout(function () { window.rwArenaTrain && window.rwArenaTrain(); }, 420); return; } if (k === 'feed') feed(); else if (k === 'use') mkUse(b.getAttribute('data-id'));")
js=open('tools/arena_v2_345.js',encoding='utf-8').read()
assert s.count('</body>')==1
s=s.replace('</body>','<script>\n'+js+'</script>\n</body>',1)
open(path,'w',encoding='utf-8').write(s)
