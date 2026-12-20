p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("      const MK_ALL = {}; Object.keys(MK).forEach(function (g) { MK[g].forEach(function (x) { x.g = g; MK_ALL[x.id] = x; }); });",
"""      const MK_ALL = {}; Object.keys(MK).forEach(function (g) { MK[g].forEach(function (x) { x.g = g; MK_ALL[x.id] = x; }); });
      /* v2.273 ปรับราคาตลาดให้แพงขึ้น (ออนไลน์ได้เหรียญทุกวัน) — เก็บราคาเดิมไว้ใน p0 เพื่อให้สเตตัสไม่พองตามราคา */
      Object.keys(MK_ALL).forEach(function (id) { const x = MK_ALL[id]; if (!(x.p > 0) || x.p0) return; const m = (x.g === 'cos' || x.g === 'deco') ? (x.pr ? 2 : 2.5) : 2; x.p0 = x.p; x.p = Math.max(5, Math.round(x.p * m / 5) * 5); });""")
rep("const v = Math.max(1, Math.ceil(it.p / 40 * (it.pr ? 1.5 : 1)));","const v = Math.max(1, Math.ceil((it.p0 || it.p) / 40 * (it.pr ? 1.5 : 1)));")
rep("plv: Math.min(999, 1 + Math.floor((S.bond || 0) / 10))","plv: Math.min(1000, 1 + Math.floor((S.bond || 0) / 10))")
rep("      function addBond(v) {","""      /* v2.273 เลเวลสูงสุด 1000 (1 เลเวล = 10 ความสนิท) • ป่วยแล้วเลเวลลด มีคำเตือนก่อน */
      const plvOf = function () { return Math.min(1000, 1 + Math.floor((S.bond || 0) / 10)); };
      function sickDrop(why) {
        if (!S || (S.bond || 0) < 50) return; const loss = Math.max(10, Math.floor(S.bond * 0.01)); const a = plvOf(); S.bond = Math.max(0, S.bond - loss); const b = plvOf();
        note('sick', '🤒 ' + why + ' เลเวลลดจาก Lv.' + a + ' เหลือ Lv.' + b + ' ให้ยาด่วน!'); try { toast('เลเวลน้องลด Lv.' + a + ' → Lv.' + b + ' เพราะน้องป่วย'); } catch (e) {}
      }
      function addBond(v) {""")
rep("        if (!S.sick && S.health <= PET_CFG.sickBelow) { S.sick = true; note('sick', 'น้องไม่สบายแล้ว 🤒 ต้องให้ยานะ'); }",
"""        if (!S.sick && S.health <= PET_CFG.sickBelow) { S.sick = true; S.lastSickLoss = now; note('sick', 'น้องไม่สบายแล้ว 🤒 ต้องให้ยานะ'); sickDrop('น้องป่วยแล้ว'); }
        else if (S.sick) { let g = 0; while (now - (S.lastSickLoss || now) >= 6 * 3600000 && g++ < 4) { S.lastSickLoss = (S.lastSickLoss || now) + 6 * 3600000; sickDrop('น้องป่วยมานานแล้ว'); } }
        else if (S.health <= 50 && now - (S.warnAt || 0) > 6 * 3600000) { S.warnAt = now; note('sick', '⚠️ สุขภาพน้องต่ำแล้ว ถ้าป่วยเลเวลจะลดทันที ให้อาหารและดูแลด่วน'); }""")
rep("""LABEL[mood()] + ' • <span data-coin="1\"""","""LABEL[mood()] + ' • Lv.' + plvOf() + (S.sick ? ' <span style="color:#fda4af">⚠️ ป่วยอยู่ เลเวลกำลังลด!</span>' : (S.health <= 50 ? ' <span style="color:#fde68a">⚠️ สุขภาพต่ำ ระวังป่วย</span>' : '')) + ' • <span data-coin="1\"""")
rep("const APP_VERSION = '2.272.2';","const APP_VERSION = '2.273.0';")
rep("      { v: '2.272.2', date: '2026-12-20',","      { v: '2.273.0', date: '2026-12-20', how: ['ตลาดสัตว์เลี้ยงปรับราคาให้แพงขึ้น เพราะเหรียญหาได้จากการออนไลน์ทุกวัน (สเตตัสของไอเทมไม่เปลี่ยน)', 'เลเวลน้องสูงสุด 1000 แสดง Lv. ในแผงน้อง', 'ถ้าน้องป่วย เลเวลจะลดทันที (และลดต่อทุก 6 ชั่วโมงถ้าไม่ให้ยา) โดยมีคำเตือนตอนสุขภาพต่ำก่อน'], pub: ['ราคาตลาดแพงขึ้น • เลเวลสูงสุด 1000 • น้องป่วยเลเวลลด'], items: ['ตลาดแพงขึ้น เลเวลน้องสูงสุด 1000 และถ้าน้องป่วยเลเวลจะลด ดูแลน้องดีๆ นะ'] },\n      { v: '2.272.2', date: '2026-12-20',")
open(p,'w',encoding='utf-8').write(s)
r=open('firestore.rules',encoding='utf-8').read()
a="request.resource.data.plv is int && request.resource.data.plv >= 1 && request.resource.data.plv <= 999"
assert r.count(a)==1; open('firestore.rules','w',encoding='utf-8').write(r.replace(a,a.replace('999','1000')))
