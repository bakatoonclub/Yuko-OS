import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.379.0';","const APP_VERSION = '2.380.0';")
rep("{ v: '2.379.0'", "{ v: '2.380.0', date: '2026-12-21', pub: ['🗺️ ภารกิจผจญภัย (ใหม่!): ในหน้าต่างภารกิจมีแท็บ “🗺️ ผจญภัย” — 🌟 อีเวนต์ประจำวันสุ่ม 5 แบบ (ฝนดาวตก/เทศกาลขนม/วันประลอง/วันพบปะเพื่อน/วันดวงดี) ได้รางวัลคูณสายที่ตรงกับอีเวนต์ • ⭐ เควสต์หลัก 3 ด่านสุ่มรายวัน กดเริ่มเองแล้วเปิดหีบสมบัติตอนจบ (ได้ของให้น้องด้วย) • 📌 เควสต์ย่อย 5 ข้อสุ่ม (ผจญภัย/ต่อสู้/ดูแลน้อง/สังคม) เลือกรับได้ 3 ข้อ', '🌀 นับเควสต์จากการเล่นจริง: เก็บของในอีเทอเรีย, เข้าประตูข้ามมิติ, บันทึกแมพ, จบสนามฝึก, ส่งแชตโลก, ดูแลน้อง, ทักทายเพื่อน, คอมเมนต์'], dev: ['pet IIFE: QEV/QSIDE/QMAIN, S.q.adv {ev,main,ms,side[],acc[],cl[]} สร้างแบบ lazy ต่อวัน (ev ใช้แฮชวันที่ ทุกคนได้เหมือนกัน; main/side แฮชวัน+uid); qAdvHtml/qAdvPaint/qAdvClick; qTab; qReady รวม qAdvReady', 'progress kinds ใหม่: wd (เก็บของในโลก), wdopen, wchat, mapsave, arena (ใน rwPetArena.finish) ผ่าน window.rwQuest.add', 'ตัวคูณรางวัลตามแท็ก (อีเวนต์ 1.5/1.25) — รางวัลเป็น RW ในเครื่อง เหมือนระบบเควสต์เดิม (ยังไม่ตรวจที่ Worker)'], items: [] },\n      { v: '2.379.0'")
code=open('/tmp/claude-0/s/182934767545/scratchpad/qadv.js',encoding='utf-8').read()
rep("      function qDraw() {\n",code+"      function qDraw() {\n")
rep("const w = document.getElementById('rwQs'); if (!w) return; const Q = qDay(); const L = qList(); const done = Q.cl.length;","const w = document.getElementById('rwQs'); if (!w) return; const Q = qDay(); const L = qList(); const done = Q.cl.length; if (qTab === 'a') { qAdvPaint(w); return; }")
rep("h += '<div class=\"qb\"><div class=\"qs\">ทำครบ 6 ข้อ","h += '<div class=\"qb\">' + qTabs() + '<div class=\"qs\">ทำครบ 6 ข้อ")
rep("qClaim(b.dataset.id); else if (b.dataset.q === 'b') qBonus(); });","qClaim(b.dataset.id); else if (b.dataset.q === 'b') qBonus(); else qAdvClick(b); });")
rep("+ (!Q.bn && Q.cl.length >= 6 ? 1 : 0); }","+ (!Q.bn && Q.cl.length >= 6 ? 1 : 0) + qAdvReady(); }")
rep("            if (r.win) { S.mood = clamp(S.mood + 4); addBond(.5); }","            try { qAdd('arena'); } catch (e) {} if (r.win) { S.mood = clamp(S.mood + 4); addBond(.5); }")
for mk,fn in [("/* v2.367 โลกเปิด W1",'tools/world_v1.js'),("/* v2.369 แชตโลก",'tools/worldchat_v1.js'),("/* v2.370 ตัวสร้างแมพ",'tools/mapmaker_v1.js')]:
    a=s.index(mk); b=s.index("</script>",a); s=s[:a]+open(fn,encoding='utf-8').read()+s[b:]
open(path,'w',encoding='utf-8').write(s)
