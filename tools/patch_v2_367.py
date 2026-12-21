import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.366.0';","const APP_VERSION = '2.367.0';")
rep("{ v: '2.366.0'", "{ v: '2.367.0', date: '2026-12-21', pub: ['🌲 โลกเปิด (เบต้า W1): เมนูใหม่ “โลกเปิด” — เดินเล่นในป่าพร้อมน้องที่เดินตาม ลากนิ้วเพื่อเดิน (คอม WASD) เดินชนของเพื่อเก็บเข้ากระเป๋า มีอาหาร/ขนมและเหรียญ RW สุ่มเกิด (จำกัดวันละ 20 ชิ้น / 30 RW) และมีร้านตลาดสัตว์เลี้ยงในโลกให้เดินเข้าไปกดได้'], dev: ['tools/world_v1.js → <script> หลังสนามฝึก: window.rwWorld {open,close}; canvas 2D, dpr≤1.5, ไม่แตะระบบเดิม', 'ใช้ rwPetArena.info() (ชื่อ/ไอคอน/อาชีพคน), rwPetGrant (ของ/RW), rwPetMarket; pet IIFE เพิ่ม window.rwPetPool() คืน food+treat', 'เพดานต่อวันเก็บใน localStorage rw_world_d (ฝั่งไคลเอนต์ ยังไม่ตรวจที่ Worker)'], items: [] },\n      { v: '2.366.0'")
rep("      window.rwPetItem = function (id) { return MK_ALL[id] || null; };","      window.rwPetItem = function (id) { return MK_ALL[id] || null; };\n      window.rwPetPool = function () { try { mkInit(); return (MK.food || []).concat(MK.treat || []).filter(function (x) { return x && x.id; }).map(function (x) { return { id: x.id, ic: x.ic, n: x.n }; }); } catch (e) { return []; } };")
rep("window.rwArenaTrain = menu; window.rwArenaStart = start;\n})();\n</script>","window.rwArenaTrain = menu; window.rwArenaStart = start;\n})();\n</script>\n<script>\n"+open('tools/world_v1.js',encoding='utf-8').read()+"</script>")
open(path,'w',encoding='utf-8').write(s)
