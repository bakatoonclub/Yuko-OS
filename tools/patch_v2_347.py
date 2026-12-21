import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.346.0';","const APP_VERSION = '2.347.0';")
rep("{ v: '2.346.0'", "{ v: '2.347.0', date: '2026-12-21', pub: ['👗 เยี่ยมบ้าน: เจ้าของบ้านเห็นหน้าตา+ชุดของน้องที่มาเยี่ยมแล้ว (ในหน้าแจ้งเตือนผู้มาเยี่ยม) ส่วนฝั่งคนไปเยี่ยมเห็นชุดของทั้งสองตัวเหมือนเดิม'], dev: ['visits item เพิ่ม sk (สกิน) + eq {head,face,body,back}; กฎ Firestore อนุญาต key เพิ่ม; ถ้ากฎยังไม่อัปเดต fallback ส่งแบบเดิม','window.rwPetMini(d) คืน HTML น้องจาก pubLook ใช้ในหน้าแจ้งเตือน nfVisit'], items: [] },\n      { v: '2.346.0'")
rep("""C.db.collection('visits').doc(PL.cu).collection('items').doc(id).set({ from: C.user.uid, fn: String(cu.displayName || cu.username || 'ผู้เล่น').slice(0, 40), pn: String(S.name || 'น้อง').slice(0, 30), d: d, h: h, ts: Date.now() })
          .then(""","""const vd = { from: C.user.uid, fn: String(cu.displayName || cu.username || 'ผู้เล่น').slice(0, 40), pn: String(S.name || 'น้อง').slice(0, 30), d: d, h: h, ts: Date.now() }, vr = C.db.collection('visits').doc(PL.cu).collection('items').doc(id), v2 = Object.assign({ sk: String(S.skin || '').slice(0, 24), eq: {} }, vd); ['head', 'face', 'body', 'back'].forEach(function (k) { v2.eq[k] = String(S.eq && S.eq[k] || '').slice(0, 24); });
        vr.set(v2).catch(function (e1) { if (e1 && e1.code === 'permission-denied') return vr.set(vd); throw e1; })
          .then(""")
rep("x: { fn: x.fn, pn: x.pn, av:","x: { sk: x.sk || '', eq: x.eq || null, fn: x.fn, pn: x.pn, av:")
rep("      let vUid = '', VL = [];","""      window.rwPetMini = function (d) { try { mkInit(); const lk = pubLook(d || {}); return '<div class="rwpv on" data-m="ok" style="width:92px;height:104px;margin:0 auto"><div class="au"></div><div class="rg"></div><div class="bed"></div><div class="bd"' + (lk.filter ? ' style="filter:' + lk.filter + '"' : '') + '>' + svgU() + '</div><div class="rwdeco">' + lk.html + '</div></div>'; } catch (e) { return ''; } };
      let vUid = '', VL = [];""")
rep("<span style=\"position:absolute;right:-6px;bottom:-4px;font-size:26px\">🐾</span></div><div style=\"font-weight:800;font-size:16px;margin-top:10px\">","<span style=\"position:absolute;right:-6px;bottom:-4px;font-size:26px\">🐾</span></div>' + (x.eq || x.sk ? '<div style=\"margin-top:14px\">' + (window.rwPetMini ? window.rwPetMini({ skin: x.sk, eq: x.eq }) : '') + '</div>' : '') + '<div style=\"font-weight:800;font-size:16px;margin-top:10px\">")
rep("&& inc().keys().hasOnly(['from', 'fn', 'pn', 'd', 'h', 'ts'])","&& inc().keys().hasOnly(['from', 'fn', 'pn', 'd', 'h', 'ts', 'sk', 'eq'])\n        && (!('sk' in inc()) || (inc().sk is string && inc().sk.size() <= 24)) && (!('eq' in inc()) || (inc().eq is map && inc().eq.keys().hasOnly(['head', 'face', 'body', 'back'])))") if False else None
open(path,'w',encoding='utf-8').write(s)
