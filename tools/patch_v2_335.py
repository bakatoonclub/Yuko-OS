import sys,re
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.334.0';","const APP_VERSION = '2.335.0';")
# changelog
i=s.index("{ v: '2.334.0'"); 
rep(s[i:i+14], "{ v: '2.335.0', date: '2026-12-21', pub: ['🧠 น้องจำเจ้าของได้ข้ามวัน: ประวัติแชตกับน้องไม่หายแล้วเมื่อออกแล้วเข้ามาใหม่ และน้องเรียนรู้เรื่องของเจ้าของเองจากการคุย (ชอบ/ไม่ชอบ/เรื่องสำคัญ/นิสัย) แล้วจำไว้คุยต่อ'], dev: ['pet S.chat เก็บ 30 ข้อความล่าสุด (sync ไปกับ pet cloud) โหลดเข้า chatLog ใน load()','memExtract(): ทุก 3 ข้อความผู้ใช้ เรียก rwAi สรุป facts เป็น JSON รวมเข้า S.mem.facts (สูงสุด 30, dedupe) + S.mem.last บอกเวลาที่คุยล่าสุด','learn() ขยายเป็น 30 facts'], items: [] },\n      "+s[i:i+14])
# load chat
rep("        o.inbox = Array.isArray(o.inbox) ? o.inbox : []; o.inv = o.inv || { food_basic: 0 }; o.owned = o.owned || [];\n        return o;",
"        o.inbox = Array.isArray(o.inbox) ? o.inbox : []; o.inv = o.inv || { food_basic: 0 }; o.owned = o.owned || [];\n        chatLog = Array.isArray(o.chat) ? o.chat.filter(function (c) { return Array.isArray(c) && c.length > 1 && c[1] !== '…'; }).slice(-30) : [];\n        return o;")
rep("if (S.mem.facts.length > 14) S.mem.facts.shift();","if (S.mem.facts.length > 30) S.mem.facts.shift();")
# memExtract before ownerCard
rep("      let petBusy = false;\n      function ownerCard() {",
"""      let petBusy = false, memN = 0;
      /* v2.335 น้องเรียนรู้เองด้วย AI: สรุปเรื่องของเจ้าของจากแชตล่าสุดเก็บเป็น facts */
      async function memExtract() {
        try {
          if (!(window.rwAi && window.rwAi.avail()) || !(window.rwFx && window.rwFx.on('petai', true))) return;
          const us = chatLog.filter(function (c) { return c[0] === 'u'; }).slice(-8).map(function (c) { return String(c[1]).slice(0, 160); }); if (us.length < 2) return;
          S.mem = S.mem || { facts: [] }; const old = (S.mem.facts || []).join(' | ').slice(0, 900);
          const r = await window.rwAi.chat([{ role: 'system', content: 'สรุปข้อเท็จจริงเกี่ยวกับ "เจ้าของ" จากข้อความที่เขาพิมพ์ (ชื่อเล่น สิ่งที่ชอบ/ไม่ชอบ งาน/เรียน ครอบครัว เพื่อน สัตว์เลี้ยง เป้าหมาย อารมณ์/ปัญหาที่เล่า นิสัย) ตอบเป็น JSON array ของสตริงไทยสั้นๆ (ไม่เกิน 40 ตัวอักษรต่อข้อ, ไม่เกิน 5 ข้อ) เฉพาะข้อที่ยังไม่มีในความจำเดิม ถ้าไม่มีอะไรใหม่ตอบ [] ห้ามใส่ข้อมูลอ่อนไหว (รหัสผ่าน เลขบัตร) ห้ามมีข้อความอื่นนอกจาก JSON' }, { role: 'user', content: 'ความจำเดิม: ' + (old || '(ไม่มี)') + '\\nข้อความล่าสุดของเจ้าของ:\\n- ' + us.join('\\n- ') }], null, 200);
          const m = String(r && r.text || '').match(/\\[[\\s\\S]*\\]/); if (!m) return; const arr = JSON.parse(m[0]); if (!Array.isArray(arr)) return;
          arr.slice(0, 5).forEach(function (f) { f = String(f || '').trim().slice(0, 60); if (f.length < 3 || /รหัสผ่าน|password|\\d{9,}/i.test(f)) return; if (S.mem.facts.indexOf(f) < 0) { S.mem.facts.push(f); if (S.mem.facts.length > 30) S.mem.facts.shift(); } });
          save();
        } catch (e) {}
      }
      function ownerCard() {""")
# respond: trigger
rep("        learn(text);\n        if (/ขอบคุณ|รัก","        learn(text); if (++memN % 3 === 0) setTimeout(memExtract, 1500);\n        if (/ขอบคุณ|รัก")
# last chat time in sys prompt
rep("'\\nสิ่งที่จำได้เกี่ยวกับเจ้าของ: ' + S.mem.facts.join(' | ') : '');",
"'\\nสิ่งที่จำได้เกี่ยวกับเจ้าของ: ' + S.mem.facts.join(' | ') : '') + ((S.mem && S.mem.last && Date.now() - S.mem.last > 3600000) ? '\\nคุยกันครั้งก่อนเมื่อ ' + (Date.now() - S.mem.last > 86400000 ? Math.round((Date.now() - S.mem.last) / 86400000) + ' วันก่อน' : Math.round((Date.now() - S.mem.last) / 3600000) + ' ชั่วโมงก่อน') + ' ให้ทักถามไถ่เรื่องที่เคยเล่าตามธรรมชาติ' : '');")
# save chat
rep("if (chatLog.length > 30) chatLog.splice(0, chatLog.length - 30); save(); panel();",
"if (chatLog.length > 30) chatLog.splice(0, chatLog.length - 30); S.chat = chatLog.filter(function (c) { return c[1] !== '…'; }).map(function (c) { return [c[0], String(c[1]).slice(0, 260)]; }); S.mem = S.mem || { facts: [] }; S.mem.last = Date.now(); save(); panel();")
open(path,'w',encoding='utf-8').write(s)
