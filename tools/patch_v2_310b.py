p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("มีหน้ารำลึก ชุบชีวิตได้ครั้งเดียวภายใน 48 ชม. (1,500 RW, ไม่รวมตายเพราะอายุ) หรือรับน้องใหม่ ชื่อเก่าอยู่ในความทรงจำ'","มีหน้ารำลึก ชุบชีวิตได้ภายใน 7 วัน (นักเวทย์ชุบชีวิต เริ่ม 1,500 RW ราคาขึ้นตามจำนวนครั้ง ถ้าตายเพราะอายุขัยแพงกว่าแต่ได้อายุเพิ่ม +15 วัน) หรือรับน้องใหม่ ชื่อเก่าอยู่ในความทรงจำ', '🏥 ตลาดมีหมวดใหม่ โรงหมอรักษาสัตว์อสูร: ตรวจร่างกาย / นักเวทย์รักษาเบื้องต้น / ขั้นสูง (สาหัส) / ชุบชีวิต'")
rep("function lifeDays() { return Math.round(lifeBase(S.skin) * (0.7 + 0.6 * careNow() / 100)); }", r'''function lifeDays() { return Math.round(lifeBase(S.skin) * (0.7 + 0.6 * careNow() / 100)) + (S.extra || 0); }
      function revivePrice() { return 1500 * (1 + (S.revived || 0)) * (S.dead && S.dead.why === 'age' ? 2 : 1); }
      function doRevive(done) {
        if (!S || !S.dead) { toast('น้องยังอยู่ดี ไม่ต้องชุบ 💚'); return false; } const hrs = (Date.now() - S.dead.ts) / 36e5; if (hrs > 168) { toast('เกิน 7 วันแล้ว ชุบไม่ได้ ขอรับน้องใหม่แทนนะ'); return false; }
        const pr = revivePrice(); if ((S.coins || 0) < pr) { toast('RW ไม่พอ (ต้องมี ' + pr.toLocaleString() + ')'); return false; }
        if (S.dead.why === 'age') S.extra = (S.extra || 0) + 15; S.coins -= pr; S.dead = null; S.revived = (S.revived || 0) + 1; S.health = 40; S.food = 50; S.mood = 40; S.sick = false; S.zeroAt = 0; S.ts = Date.now(); save(); try { cloudPush(true); } catch (x) {}
        if (done) done(); setTimeout(function () { try { render(); bubble('ขอบคุณที่ไม่ทิ้งกันนะ… 💫', 4500); } catch (x) {} }, 600); return true;
      }
      const CLINIC = [{ id: 'c_check', ic: '🩺', n: 'ตรวจร่างกาย', d: 'รายงานอายุขัย การดูแล และความเสี่ยง', p: function () { return 20; } }, { id: 'c_mage1', ic: '🧙', n: 'นักเวทย์รักษาเบื้องต้น', d: 'HP +60 และหายป่วย', p: function () { return 150; } }, { id: 'c_mage2', ic: '🧙‍♀️', n: 'นักเวทย์รักษาขั้นสูง (สาหัส)', d: 'HP เต็ม หายป่วย อารมณ์ +30', p: function () { return 400; } }, { id: 'c_rev', ic: '⚰️', n: 'นักเวทย์ชุบชีวิต', d: 'ชุบน้องที่จากไป (ภายใน 7 วัน) ราคาขึ้นตามจำนวนครั้ง', p: function () { return revivePrice(); } }];
      function clinicSvc(id) {
        const sv = CLINIC.filter(function (x) { return x.id === id; })[0]; if (!sv || !S) return; const pr = sv.p();
        if (id === 'c_rev') { if (doRevive(function () { try { mkDraw(true); } catch (e) {} })) beep(660, 990); return; }
        if (S.dead) { toast('น้องจากไปแล้ว ต้องใช้นักเวทย์ชุบชีวิตก่อน'); return; }
        if ((S.coins || 0) < pr) { toast('RW ไม่พอ (ต้องมี ' + pr + ')'); return; }
        if (id === 'c_check') { S.coins -= pr; save(); const a = ageD(), L = lifeDays(); window.rwMagic && window.rwMagic.open({ title: '🩺 ผลตรวจ ' + escapeHtml(S.name), color: '#34d399', html: '<div style="font-size:13px;line-height:1.8">⏳ อายุ ' + Math.floor(a) + ' / ' + L + ' วัน (เหลือ ~' + Math.max(0, Math.ceil(L - a)) + ' วัน)<br>🌿 การดูแล: ' + careLbl() + '<br>❤️ HP ' + Math.round(S.health) + (S.sick ? ' • 🤒 ป่วย' : '') + '<br>🍚 อิ่ม ' + Math.round(S.food) + ' • 😊 อารมณ์ ' + Math.round(S.mood) + '<br><span style="color:#fde68a">' + (S.health < 40 ? 'สาหัส! แนะนำนักเวทย์รักษาขั้นสูง' : careNow() < 50 ? 'ดูแลให้ดีขึ้นอีกหน่อย อายุจะยืนขึ้น' : 'สุขภาพดี รักษาแบบนี้ต่อไปนะ') + '</span></div>', footer: '<button type="button" class="rw-slime" data-mg="x">ปิด</button>' }); render(); try { mkDraw(true); } catch (e) {} return; }
        if (id === 'c_mage1' && S.health >= 100 && !S.sick) { toast('น้องแข็งแรงดี ไม่ต้องรักษา'); return; }
        S.coins -= pr; if (id === 'c_mage1') { S.health = clamp(S.health + 60); } else { S.health = 100; S.mood = clamp(S.mood + 30); } S.sick = false; S.zeroAt = 0; S.sickLosses = 0; save(); beep(520, 980); try { fx('💚', 4); fx('✨', 4); } catch (e) {} toast('นักเวทย์รักษาน้องเรียบร้อย 💚'); render(); try { mkDraw(true); } catch (e) {}
      }''')
rep("const d = S.dead, hrs = (Date.now() - d.ts) / 36e5, canRev = d.why !== 'age' && hrs <= 48 && !S.revived; const rv = canRev && (S.coins || 0) >= 1500;","const d = S.dead, hrs = (Date.now() - d.ts) / 36e5, canRev = hrs <= 168; const rv = canRev && (S.coins || 0) >= revivePrice();")
rep("💫 ชุบชีวิต 1,500 RW (เหลือ ' + Math.max(0, Math.ceil(48 - hrs)) + ' ชม. • ครั้งเดียว)</button>' : '')","💫 นักเวทย์ชุบชีวิต ' + revivePrice().toLocaleString() + ' RW (เหลือ ' + Math.max(0, Math.ceil(7 - hrs / 24)) + ' วัน' + (d.why === 'age' ? ' • อายุ +15 วัน' : '') + ')</button>' : '')")
rep("if (e.target.closest('[data-rev]')) { if (!rv) { toast('RW ไม่พอ (ต้องมี 1,500)'); return; } S.coins -= 1500; S.dead = null; S.revived = 1; S.health = 40; S.food = 50; S.mood = 40; S.sick = false; S.zeroAt = 0; S.ts = Date.now(); save(); try { cloudPush(true); } catch (x) {} close(); setTimeout(function () { try { render(); bubble('ขอบคุณที่ไม่ทิ้งกันนะ… 💫', 4500); } catch (x) {} }, 600); }","if (e.target.closest('[data-rev]')) { doRevive(close); }")
rep("['box', '📦 กล่อง'], ['tool', '🏷️ พิเศษ']].map(","['box', '📦 กล่อง'], ['tool', '🏷️ พิเศษ'], ['clinic', '🏥 โรงหมอ']].map(")
rep("          h += '<div class=\"mkn\">ซื้อของใช้ได้วันละ '", r'''          if (showC('clinic')) h += '<div class="mks">🏥 โรงหมอรักษาสัตว์อสูร (นักเวทย์รักษา — ไม่นับโควตาซื้อรายวัน)</div><div class="mkn" style="margin:4px 0">' + (S.dead ? '🕯️ น้องจากไปแล้ว — จ้างนักเวทย์ชุบชีวิตได้ภายใน 7 วัน' : (S.health < 40 ? '🚨 น้องอาการหนัก! แนะนำนักเวทย์รักษาขั้นสูง' : 'ดูแลน้องให้ดี อายุจะยืนขึ้น • ยาธรรมดาอยู่หมวด 💊 ยา')) + '</div><div class="mkg">' + CLINIC.map(function (sv) { return cell({ id: sv.id, ic: sv.ic, n: sv.n, d: sv.d }, '<button type="button" data-mk="svc" data-id="' + sv.id + '"><span class="rwc">RW</span> ' + sv.p().toLocaleString() + '</button>'); }).join('') + '</div>';
          h += '<div class="mkn">ซื้อของใช้ได้วันละ \'''')
rep("          else if (k === 'buy') mkAsk(id, e); else if (k === 'use') mkUse(id);","          else if (k === 'svc') clinicSvc(id); else if (k === 'buy') mkAsk(id, e); else if (k === 'use') mkUse(id);")
open(p,'w',encoding='utf8').write(s)
