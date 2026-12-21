p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.310.0';","const APP_VERSION = '2.311.0';")
rep("APP_CHANGELOG = [\n","APP_CHANGELOG = [\n      { v: '2.311.0', date: '2026-12-21', pub: ['แก้ปุ่มเควสรายวันกะพริบรัวเวลาเอาเมาส์ไปวาง (คอมและมือถือ) — ตอนนี้นิ่ง ไม่เด้งหนี', 'เอฟเฟกต์ใหม่ตอนวางเมาส์: ไอคอนโยกเบาๆ วงแสงหมุนเร็วขึ้น ประกายลอยขึ้น และขึ้นข้อความเควสวันนี้', 'แตะบนมือถือมีเอฟเฟกต์กดยุบและเด้งกลับ'], dev: ['rwQOrb: ต้นเหตุ = easing overshoot (1.35) ทำให้ element เด้งผ่านเมาส์ → pointerenter/leave วนลูป + qoWake ซ้ำ; แก้: QO.hv (hover state) ไม่ตั้งเวลา tuck ขณะ hover, ::before ขยาย hit area 16px, transition .hv ไม่ overshoot, burst จำกัด 1.5 วิ'], items: [] },\n")
rep("          + '#rwQOrb.bn .ic{animation:rwQoBn .8s cubic-bezier(.3,1.6,.5,1)}'","""          + '#rwQOrb.bn .ic{animation:rwQoBn .8s cubic-bezier(.3,1.6,.5,1)}'
          + '#rwQOrb::before{content:"";position:absolute;inset:-16px;border-radius:50%}#rwQOrb .ic{transition:font-size .3s,transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s}'
          + '#rwQOrb.hv{transition:transform .3s cubic-bezier(.22,1,.36,1),opacity .3s,width .3s,height .3s;opacity:1}#rwQOrb.hv .ic{transform:scale(1.13);box-shadow:0 0 0 3px rgba(253,224,71,.35),0 0 26px rgba(253,224,71,.65);animation:rwQoWg 1.1s ease-in-out infinite}#rwQOrb.hv .ao{opacity:.95;animation-duration:1.4s}#rwQOrb.hv .rg{opacity:1}'
          + '#rwQOrb:active .ic{transform:scale(.88)}@keyframes rwQoWg{0%,100%{rotate:0deg}30%{rotate:-9deg}60%{rotate:7deg}}'""")
rep("function qoWake(ms) { clearTimeout(QO.tm); QO.tuck = false; qoPos(); QO.tm = setTimeout(function () { if (QO.dr) return; QO.tuck = true; qoPos(); }, ms || 3500); }","function qoWake(ms) { clearTimeout(QO.tm); QO.tuck = false; qoPos(); QO.tm = setTimeout(function () { if (QO.dr || QO.hv) return; QO.tuck = true; qoPos(); }, ms || 3500); }")
rep("        el.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse' && !QO.dr) qoWake(2600); });","""        el.addEventListener('pointerenter', function (e) {
          if (e.pointerType !== 'mouse' || QO.dr || QO.hv) return; QO.hv = true; el.classList.add('hv'); qoWake(2600);
          if (Date.now() - (QO.hb || 0) > 1500) { QO.hb = Date.now(); qoBurst(); try { const Q = qDay(); if (Q) qoSay('📜 เควสวันนี้ — แตะเพื่อดู', 2200); } catch (x) {} }
        });
        el.addEventListener('pointerleave', function (e) { if (!QO.hv) return; QO.hv = false; el.classList.remove('hv'); if (!QO.dr) qoWake(1800); });""")
open(p,'w',encoding='utf8').write(s)
