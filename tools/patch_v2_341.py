import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.340.0';","const APP_VERSION = '2.341.0';")
rep("{ v: '2.340.0'", "{ v: '2.341.0', date: '2026-12-21', pub: ['🩹 ระบบบาดเจ็บ: น้องที่แพ้ท้าตี/ประลอง/ตีกันตอนเยี่ยมบ้านอาจ “บาดเจ็บ” (ระดับ 1–3) และอาจป่วยตามมา พลังสู้ลดลงตามระดับ ถ้าเจ็บหนัก (ระดับ 2 ขึ้นไป) จะลงสนามไม่ได้จนกว่าจะรักษา', '💊 รักษาได้ด้วยไอเท็มในตลาดหมวดยา: 🩹 ผ้าพันแผล • 🧴 ยาสมานแผล • 🧪 โพชั่นฟื้นฟูสมบูรณ์ (หายทุกอย่าง) และยาฟื้นพลังเดิมก็ช่วยลดระดับได้ หรือพักเอง ระดับจะลดลงทีละขั้นตามเวลา', '📜 ดูอาการบาดเจ็บและเวลาหายเองได้ในหน้าสถานะน้อง พร้อมประวัติว่าบาดเจ็บเพราะอะไร/รักษาด้วยอะไร'], dev: ['S.inj={lv,t,why}; injHit(lv,why,sickP) หลังแพ้ (arena/duelApply/PL hurt); injHeal(n); lotSweep: ลดระดับเองทุก 10 ชม.×lv','myPow × (1-0.12*lv); เงื่อนไขห้ามสู้เมื่อ lv>=2 (arena/duel accept/PL fight)','rfAdd: ไอเท็ม inj_band/inj_salve/inj_elixir (med, ij); med เดิม h>=60 ลด 1 ระดับ; mkInfo/mkUse/statusHtml รองรับ'], items: [] },\n      { v: '2.340.0'")
# helpers + myPow
rep("      function myPow() { const t = totalStats(); return t.atk * 3 + t.def * 2 + t.luk + t.cha + Math.floor(plvOf() / 2); }",
"""      /* v2.341 บาดเจ็บหลังแพ้ */
      function injLv() { return S && S.inj && S.inj.lv > 0 ? S.inj.lv : 0; }
      function injName(l) { return ['', '🩹 บาดเจ็บเล็กน้อย', '🤕 บาดเจ็บปานกลาง', '🚑 บาดเจ็บสาหัส'][l] || ''; }
      function injHit(lv, why, sickP) {
        try {
          if (!S) return; const l = Math.max(1, Math.min(3, lv | 0)); if (Math.random() > 0.85 && l < 3) return; const was = injLv(); const nl = Math.max(was, l); S.inj = { lv: nl, t: Date.now(), why: String(why || '').slice(0, 40) };
          let sk = ''; if (!S.sick && Math.random() < (sickP == null ? 0.3 : sickP) + (nl >= 2 ? 0.15 : 0)) { S.sick = true; S.lastSickLoss = Date.now(); S.sickLosses = 0; sk = ' และป่วยตามมา 🤒'; }
          logH('injury', 'inj', 1, why + ' → ' + injName(nl) + sk); note('sick', injName(nl) + ' (' + why + ')' + sk + ' รักษาด้วยผ้าพันแผล/ยา/โพชั่นในตลาด หรือพักให้หายเอง'); try { toast('น้องได้รับบาดเจ็บ: ' + injName(nl).replace(/^\\S+ /, '') + sk); } catch (e) {}
        } catch (e) {}
      }
      function injHeal(n, by) { if (!injLv()) return false; const nl = S.inj.lv - Math.max(1, n | 0); logH('heal', 'inj', 1, (by || 'รักษา') + ' → ' + (nl > 0 ? injName(nl) : 'หายดีแล้ว')); if (nl <= 0) { S.inj = null; try { note('info', 'น้องหายบาดเจ็บแล้ว 💚'); } catch (e) {} } else { S.inj.lv = nl; S.inj.t = Date.now(); } return true; }
      function injLeft() { try { if (!injLv()) return ''; const ms = S.inj.t + S.inj.lv * 10 * 3600000 - Date.now(); if (ms <= 0) return 'ใกล้หายแล้ว'; const h = Math.floor(ms / 3600000); return 'หายเองลดอีก 1 ระดับใน ' + (h ? h + ' ชม. ' : '') + Math.max(1, Math.floor(ms % 3600000 / 60000)) + ' นาที'; } catch (e) { return ''; } }
      function myPow() { const t = totalStats(); return Math.max(1, Math.round((t.atk * 3 + t.def * 2 + t.luk + t.cha + Math.floor(plvOf() / 2)) * (1 - 0.12 * injLv()))); }""")
# natural recovery in lotSweep
rep("          if (!S || !S.inv) return; S.lots = S.lots && typeof S.lots === 'object' ? S.lots : {};",
    "          if (!S || !S.inv) return; if (injLv() && now - S.inj.t > S.inj.lv * 10 * 3600000) injHeal(1, 'พักผ่อนตามธรรมชาติ'); S.lots = S.lots && typeof S.lots === 'object' ? S.lots : {};")
# arena
rep("if (S.health < 35) { toast('น้องเหนื่อย/เจ็บอยู่ (HP ต่ำกว่า 35) พักหรือใช้ยาก่อน'); return; }",
    "if (S.health < 35) { toast('น้องเหนื่อย/เจ็บอยู่ (HP ต่ำกว่า 35) พักหรือใช้ยาก่อน'); return; } if (injLv() >= 2) { toast(injName(injLv()) + ' ลงสนามไม่ได้ รักษาก่อนนะ (ผ้าพันแผล/ยา/โพชั่นในตลาด)'); return; }")
rep("if (win) { S.coins = (S.coins || 0) + op[4]; S.mood = clamp(S.mood + 6); addBond(1); } else { S.mood = clamp(S.mood - 8); }",
    "if (win) { S.coins = (S.coins || 0) + op[4]; S.mood = clamp(S.mood + 6); addBond(1); } else { S.mood = clamp(S.mood - 8); injHit(dmg >= 25 ? 3 : dmg >= 14 ? 2 : 1, 'แพ้การประลอง ' + op[2]); }")
# duel
rep("S.mood = clamp((S.mood || 50) - 6); S.hurtAt = Date.now(); }\n        save(); try { render(); } catch (e) {} return { rw: rw, dmg: dmg };",
    "S.mood = clamp((S.mood || 50) - 6); S.hurtAt = Date.now(); injHit(dmg >= 11 ? 2 : 1, 'แพ้การท้าตีกับ ' + String(oppName || '').slice(0, 14)); }\n        save(); try { render(); } catch (e) {} return { rw: rw, dmg: dmg };")
rep("if (!S || S.dead || S.health < 30) { ref.update({ st: 'declined', ts2: Date.now() }).catch(function () {}); close && close(); toast('น้องยังไม่พร้อมสู้ (HP ต่ำ) ปฏิเสธให้แล้ว'); return; }",
    "if (!S || S.dead || S.health < 30 || injLv() >= 2) { ref.update({ st: 'declined', ts2: Date.now() }).catch(function () {}); close && close(); toast('น้องยังไม่พร้อมสู้ (HP ต่ำ/บาดเจ็บ) ปฏิเสธให้แล้ว'); return; }")
# visit fight hurt
rep("S.hurtAt = Date.now(); save(); try { render(); } catch (e) {}\n              say2(PL.el2, '🤕 โอ๊ย!');",
    "S.hurtAt = Date.now(); injHit(dmg >= 14 ? 2 : 1, 'ตีกันตอนไปเยี่ยมบ้าน', 0.2); save(); try { render(); } catch (e) {}\n              say2(PL.el2, '🤕 โอ๊ย!');")
rep("if (S.health <= 25) { say2(PL.el2, 'ไม่มีแรงสู้… 😮‍💨'); return; }","if (S.health <= 25 || injLv() >= 2) { say2(PL.el2, 'ไม่มีแรงสู้… 😮‍💨'); return; }")
# items
rep("        add('med', { id: 'rm_aloe',",
"""        add('med', { id: 'inj_band', ic: '🩹', n: 'ผ้าพันแผล', p: 40, p0: 20, d: 'รักษาบาดเจ็บ −1 ระดับ • HP +10', h: 10, m: 1, ij: 1 });
        add('med', { id: 'inj_salve', ic: '🧴', n: 'ยาสมานแผล', p: 110, p0: 55, d: 'รักษาบาดเจ็บ −2 ระดับ • HP +25', h: 25, m: 3, ij: 2 });
        add('med', { id: 'inj_elixir', ic: '🧪', n: 'โพชั่นฟื้นฟูสมบูรณ์', p: 260, p0: 130, d: 'หายบาดเจ็บทุกระดับ + หายป่วย • HP +50', h: 50, m: 8, ij: 9 });
        add('med', { id: 'rm_aloe',""")
# mkUse med
rep("else if (it.g === 'med') { if (!S.sick && S.health >= 100) { bubble('น้องแข็งแรงดี ไม่ต้องกินยา', 2200); return; } S.health = clamp(S.health + it.h); S.mood = clamp(S.mood + it.m); S.sick = false; }",
    "else if (it.g === 'med') { const ijd = it.ij != null ? it.ij : (it.h >= 60 ? 1 : 0); if (!S.sick && S.health >= 100 && !(injLv() && ijd)) { bubble('น้องแข็งแรงดี ไม่ต้องกินยา', 2200); return; } S.health = clamp(S.health + it.h); S.mood = clamp(S.mood + it.m); S.sick = false; if (injLv() && ijd) injHeal(ijd, 'ใช้ ' + it.n); }")
# mkInfo
rep("h += R('🤒 อาการป่วย', 'หายทันที', '#86efac');","h += R('🤒 อาการป่วย', 'หายทันที', '#86efac'); { const ijd = it.ij != null ? it.ij : (it.h >= 60 ? 1 : 0); if (ijd) h += R('🩹 รักษาบาดเจ็บ', ijd >= 3 ? 'หายทุกระดับ' : '−' + ijd + ' ระดับ', '#86efac'); }")
# status html
rep("        const ks = Object.keys(S.inv).filter(function (k) { return MK_ALL[k] && S.inv[k] > 0 && ['food', 'treat', 'med', 'toy'].indexOf(MK_ALL[k].g) >= 0; });",
    "        if (injLv()) h += '<div style=\"margin-top:10px;padding:8px 10px;border-radius:12px;background:rgba(244,63,94,.15);border:1px solid rgba(244,63,94,.45);font-size:12px\"><b>' + injName(injLv()) + '</b> • พลังสู้ −' + (injLv() * 12) + '%' + (injLv() >= 2 ? ' • ลงสนามไม่ได้' : '') + '<br><span style=\"color:#fda4af\">สาเหตุ: ' + escapeHtml(S.inj.why || '-') + ' • ' + injLeft() + '</span><br><span style=\"color:#cbd5e1\">รักษา: ใช้ผ้าพันแผล/ยา/โพชั่นจากช่องเก็บของด้านล่าง หรือซื้อในตลาดหมวด 💊 ยา</span></div>';\n        const ks = Object.keys(S.inv).filter(function (k) { return MK_ALL[k] && S.inv[k] > 0 && ['food', 'treat', 'med', 'toy'].indexOf(MK_ALL[k].g) >= 0; });")
rep("const EVN = { buy: '🛒 ซื้อ', use: '✅ ใช้', feed: '🍙 ให้อาหาร', exp: '⌛ หมดอายุ' };","const EVN = { buy: '🛒 ซื้อ', use: '✅ ใช้', feed: '🍙 ให้อาหาร', exp: '⌛ หมดอายุ', injury: '🩹 บาดเจ็บ', heal: '💚 รักษา' };")
rep("const it = MK_ALL[e.id] || (e.id === 'food_basic' ? { ic: '🍙', n: 'อาหารพื้นฐาน' } : { ic: '📦', n: e.id });","const it = MK_ALL[e.id] || (e.id === 'food_basic' ? { ic: '🍙', n: 'อาหารพื้นฐาน' } : e.id === 'inj' ? { ic: '🩹', n: 'อาการบาดเจ็บ' } : { ic: '📦', n: e.id });")
open(path,'w',encoding='utf-8').write(s)
