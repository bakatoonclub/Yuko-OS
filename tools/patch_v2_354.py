import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.353.0';","const APP_VERSION = '2.354.0';")
rep("{ v: '2.353.0'", "{ v: '2.354.0', date: '2026-12-21', pub: ['🧑 ตัวละครคนโชว์ให้คนอื่นเห็นแล้ว (ขั้น 3): ตอนเยี่ยมบ้าน เห็นเจ้าของยืนข้างน้อง ทั้งของเราและของเจ้าของบ้าน — รูปโปรไฟล์ อาชีพ เลเวล และชุดที่ใส่ (หมวก/เสื้อ/ของถือ) และเจ้าของบ้านเห็นตัวละครคนของผู้มาเยี่ยมในแจ้งเตือนด้วย'], dev: ['pets/{uid}.hu {c,l,hat,coat,acc} และ visits item.hu (กฎ Firestore เพิ่ม) • pushPub fallback 3 ชั้น (เต็ม → ไม่มี hu → แบบเดิม)','window.rwHuMini(h, avatar) วาดตัวละครคน; ใช้ใน plScan/plMeet/nfVisit'], items: [] },\n      { v: '2.353.0'")
# publish
rep("d2.inj = injLv(); d2.eq = {};","d2.inj = injLv(); d2.eq = {}; const hu0 = huPub(); if (hu0) d2.hu = hu0;")
rep("try { await ref.set(d2); } catch (e1) { if (!(e1 && e1.code === 'permission-denied')) throw e1; d.ts = Date.now(); await ref.set(d); }","try { await ref.set(d2); } catch (e1) { if (!(e1 && e1.code === 'permission-denied')) throw e1; if (d2.hu) { delete d2.hu; try { await ref.set(d2); pubSig = sig; window.__rwPetPubErr = ''; return; } catch (e2) { if (!(e2 && e2.code === 'permission-denied')) throw e2; } } d.ts = Date.now(); await ref.set(d); }")
# helpers next to rwPetHuman
rep("      function huBody(cell) {","""      function huPub() { try { const h = huInit(); if (!h || !h.cls || !HUC[h.cls]) return null; const o = { c: h.cls, l: Math.min(99, h.lv | 0 || 1) }; ['hat', 'coat', 'acc'].forEach(function (k) { const it = MK_ALL[h.eq[k]]; if (it && it.g === 'hu' && S.owned.indexOf(it.id) >= 0) o[k] = String(it.id).slice(0, 24); }); return o; } catch (e) { return null; } }
      function huCss() { if (document.getElementById('rwHuCss')) return; const c = document.createElement('style'); c.id = 'rwHuCss'; c.textContent = '.rwHu{position:absolute;right:-56px;bottom:0;width:52px;text-align:center;pointer-events:none;animation:rwHuIn .6s cubic-bezier(.2,1.4,.3,1) both}@keyframes rwHuIn{from{opacity:0;transform:translateX(-14px) scale(.7)}}.rwHu .hh{font-size:20px;line-height:1;height:16px;margin-bottom:-4px;position:relative;z-index:2}.rwHu .av{position:relative;width:40px;height:40px;margin:0 auto}.rwHu .av img,.rwHu .av b{width:40px;height:40px;border-radius:50%;object-fit:cover;display:flex;align-items:center;justify-content:center;background:#334155;font-size:20px;box-shadow:0 0 0 2px var(--hc,#94a3b8),0 0 12px var(--hc,#94a3b8)}.rwHu .av i{position:absolute;right:-6px;bottom:-4px;font-style:normal;font-size:15px}.rwHu .gr{font-size:14px;line-height:1.1;margin-top:1px}.rwHu small{display:block;font-size:9.5px;font-weight:800;color:#e2e8f0;text-shadow:0 1px 3px #000}'; document.head.appendChild(c); }
      window.rwHuMini = function (h, av) { try { if (!h || !HUC[h.c]) return ''; huCss(); mkInit(); const c = HUC[h.c], g = function (k) { const it = MK_ALL[h[k]]; return it && it.g === 'hu' ? it.ic : ''; }; return '<div class="rwHu" style="--hc:' + c.col + '"><div class="hh">' + g('hat') + '</div><div class="av">' + (av ? '<img src="' + escapeHtml(av) + '" alt="">' : '<b>🧑</b>') + '<i>' + c.ic + '</i></div><div class="gr">' + g('coat') + g('acc') + '</div><small>Lv ' + (h.l | 0 || 1) + '</small></div>'; } catch (e) { return ''; } };
      function huOwn() { const o = huPub(); return o; }
      function huAvOf(cu0) { try { const u = (state.users || []).find(function (x) { return x && x.cloudUid === cu0; }); return (u && u.avatar) || ''; } catch (e) { return ''; } }
      function huBody(cell) {""")
# host pet in plScan
rep("""'</div><div class="rwdeco">' + lk.html + '</div></div></div>';
          const r = host.getBoundingClientRect();""","""'</div><div class="rwdeco">' + lk.html + '</div></div>' + (d.hu ? window.rwHuMini(d.hu, huAvOf(cloudUid)) : '') + '</div>';
          const r = host.getBoundingClientRect();""")
# own pet in plMeet
rep("""<div class="rwdeco">' + lk.html + '</div></div></div>';
          const y0 =""","""<div class="rwdeco">' + lk.html + '</div></div>' + (function () { const o = huOwn(); const cu1 = getCurrentUser() || {}; return o ? window.rwHuMini(o, cu1.avatar || '') : ''; })() + '</div>';
          const y0 =""")
# visit doc
rep("v2 = Object.assign({ sk: String(S.skin || '').slice(0, 24), eq: {} }, vd);","v2 = Object.assign({ sk: String(S.skin || '').slice(0, 24), eq: {} }, vd); const hv = huPub(); if (hv) v2.hu = hv;")
rep("vr.set(v2).catch(function (e1) { if (e1 && e1.code === 'permission-denied') return vr.set(vd); throw e1; })","vr.set(v2).catch(function (e1) { if (e1 && e1.code === 'permission-denied') { if (v2.hu) { delete v2.hu; return vr.set(v2).catch(function (e2) { if (e2 && e2.code === 'permission-denied') return vr.set(vd); throw e2; }); } return vr.set(vd); } throw e1; })")
rep("x: { vid: x.id, sk: x.sk || '',","x: { hu: x.hu || null, vid: x.id, sk: x.sk || '',")
rep("(window.rwPetMini ? window.rwPetMini({ skin: x.sk, eq: x.eq }) : '') + '</div>' : '')","(window.rwPetMini ? window.rwPetMini({ skin: x.sk, eq: x.eq }) : '') + '</div>' : '') + (x.hu && window.rwHuMini ? '<div style=\"position:relative;height:96px;margin:-86px auto 0;width:170px;pointer-events:none\"><div style=\"position:absolute;left:100px;top:34px\">' + window.rwHuMini(x.hu, x.av || '') + '</div></div>' : '')")
open(path,'w',encoding='utf-8').write(s)
