import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
ap='tools/arena_v2_345.js'; a_=open(ap,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
def arep(a,b):
    global s,a_
    assert s.count(a)==1, 'idx anchor %d: %s'%(s.count(a),a[:100]); assert a_.count(a)==1, 'file anchor: '+a[:100]
    s=s.replace(a,b); a_=a_.replace(a,b)
rep("const APP_VERSION = '2.351.0';","const APP_VERSION = '2.352.0';")
rep("{ v: '2.351.0'", "{ v: '2.352.0', date: '2026-12-21', pub: ['🧑 ตัวละครคนช่วยน้องสู้ในสนามฝึกซ้อมแล้ว! มีปุ่มซัปพอร์ตตามอาชีพ (คูลดาวน์ 20 วิ): 🧑‍⚕️หมอ ฟื้น HP ~28% • 🧑‍🍳พ่อครัว บัฟโจมตี +35% 8 วิ • 🛡️ผู้พิทักษ์ โล่ลดดาเมจ 60% 6 วิ • 🎲นักพนัน โอกาสคริเพิ่ม 8 วิ','🎩 ชุดตัวละครคนเพิ่มพลังโจมตี/HP ของน้องสูงสุด +15% ในสนามฝึกซ้อม และตัวละครคนได้ EXP เลเวลเพิ่มซัปพอร์ตแรงขึ้นทุกเลเวล (คอม: กด H)'], dev: ['rwPetArena.info() คืน hu {cls,ic,n,sup,pw}; finish() ให้ EXP S.hu (lv*50) คืน hux/hulv; arena: act.hu, me.shT/luckT, cds.hu','แก้ทั้ง tools/arena_v2_345.js และสำเนาฝังใน index.html'], items: [] },\n      { v: '2.351.0'")
rep("plv: plvOf(), items: items,","plv: plvOf(), hu: (function () { const h = window.rwPetHuman && window.rwPetHuman.info(); return h && h.cls && h.c ? { cls: h.cls, ic: h.c.ic, n: h.c.n, sup: h.sup, pw: 1 + (h.lv - 1) * 0.1, lv: h.lv } : null; })(), items: items,")
rep("return { exp: exp, lv: b.lv, up: up }; } catch (e) { return {}; }","let hux = 0, hulv = 0; try { const hh = S.hu; if (hh && hh.cls) { hux = r.win ? 15 : 5; hh.exp = (hh.exp || 0) + hux; while (hh.exp >= hh.lv * 50) { hh.exp -= hh.lv * 50; hh.lv++; } hulv = hh.lv; save(); } } catch (e) {} return { exp: exp, lv: b.lv, up: up, hux: hux, hulv: hulv }; } catch (e) { return {}; }")
# arena
arep("const hpM = Math.round(320 + P0.plv * 6 + st.def * 24), mpM","const HU = P0.hu || null, supM = 1 + (HU ? HU.sup / 100 : 0); const hpM = Math.round((320 + P0.plv * 6 + st.def * 24) * (1 + (HU ? HU.sup / 200 : 0))), mpM")
arep("atkB = 12 + st.atk * 2.4 + P0.plv * .4,","atkB = (12 + st.atk * 2.4 + P0.plv * .4) * supM,")
arep("const cds = { s1: 0, s2: 0, s3: 0 };","const cds = { s1: 0, s2: 0, s3: 0, hu: 0 };")
arep("|| me.crit > 0; const dm = Math.round(atkB","|| me.crit > 0 || (me.luckT > 0 && Math.random() < .4); const dm = Math.round(atkB")
arep("const dm = Math.round(base * L.dmg * defF * (.9 + Math.random() * .2)); me.hp","const dm = Math.round(base * L.dmg * defF * (me.shT > 0 ? .4 : 1) * (.9 + Math.random() * .2)); me.hp")
arep("if (me.spdB > 0) me.spdB -= dt;","if (me.spdB > 0) me.spdB -= dt; if (me.shT > 0) me.shT -= dt; if (me.luckT > 0) me.luckT -= dt; if (cds.hu > 0) cds.hu = Math.max(0, cds.hu - dt);")
arep("      sk: function (k) {","""      hu: function () { if (over || startT > 0) return; if (!HU) { pop(me.x, me.y - 46, 'เลือกอาชีพตัวละครคนในตลาดก่อน', '#fca5a5'); return; } if (cds.hu > 0) { pop(me.x, me.y - 46, 'รออีก ' + Math.ceil(cds.hu) + ' วิ', '#93c5fd'); return; }
        cds.hu = 20; S0.skills++; snd('heal'); const pw = HU.pw;
        if (HU.cls === 'med') { const h = Math.round(me.hpM * .28 * pw); me.hp = Math.min(me.hpM, me.hp + h); pop(me.x, me.y - 46, '🧑‍⚕️ +' + h, '#4ade80', true); burst(me.x, me.y, '#4ade80', 24); }
        else if (HU.cls === 'chef') { me.buffM = Math.max(me.buffM, 1 + .35 * pw); me.buffT = 8; pop(me.x, me.y - 46, '🧑‍🍳 บัฟโจมตี!', '#fdba74', true); burst(me.x, me.y, '#fb923c', 24); }
        else if (HU.cls === 'guard') { me.shT = 6; pop(me.x, me.y - 46, '🛡️ โล่ป้องกัน!', '#93c5fd', true); burst(me.x, me.y, '#60a5fa', 24); }
        else { me.luckT = 8; me.crit = 1; pop(me.x, me.y - 46, '🎲 โชคมาแล้ว!', '#d8b4fe', true); burst(me.x, me.y, '#c084fc', 24); } },
      sk: function (k) {""")
arep("<div class=\"ctl\"><button type=\"button\" class=\"bf\" data-ar=\"bf\">🌟<small>0/3</small></button>","<div class=\"ctl\"><button type=\"button\" class=\"bf\" data-ar=\"bf\">🌟<small>0/3</small></button><button type=\"button\" class=\"huB\" data-ar=\"hu\">' + (HU ? HU.ic : '🧑') + '<small>ซัปพอร์ต</small></button>")
arep("#rwAr .ctl .bf{right:6px;bottom:172px;","#rwAr .ctl .huB{right:72px;bottom:172px;width:56px;height:56px;font-size:22px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#67e8f9,#0e7490);position:absolute;color:#fff;border:2px solid rgba(255,255,255,.4)}#rwAr .ctl .huB small{display:block;font-size:8px;font-weight:800}#rwAr .ctl .huB.no{filter:grayscale(1) brightness(.6)}#rwAr .ctl .bf{right:6px;bottom:172px;")
arep("else if (k === 'it') act.it(i);","else if (k === 'it') act.it(i); else if (k === 'hu') act.hu();")
arep("else if (c === 'u') act.bf();","else if (c === 'u') act.bf(); else if (c === 'h') act.hu();")
arep("const dg = w.querySelector('[data-ar=dg]');","const hb = w.querySelector('[data-ar=hu]'); if (hb) { hb.classList.toggle('no', !HU || cds.hu > 0); hb.querySelector('small').textContent = !HU ? 'ไม่มีอาชีพ' : cds.hu > 0 ? Math.ceil(cds.hu) + ' วิ' : 'ซัปพอร์ต'; }\n      const dg = w.querySelector('[data-ar=dg]');")
arep("R('🩸 ดาเมจที่โดน', S0.taken)","R('🩸 ดาเมจที่โดน', S0.taken) + (r.hux ? R('🧑 EXP ตัวละครคน', '+' + r.hux + ' (Lv ' + r.hulv + ')') : '')")
open(path,'w',encoding='utf-8').write(s); open(ap,'w',encoding='utf-8').write(a_)
