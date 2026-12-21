p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.309.0';","const APP_VERSION = '2.310.0';")
rep("APP_CHANGELOG = [\n","APP_CHANGELOG = [\n      { v: '2.310.0', date: '2026-12-21', pub: ['ชีวิตน้อง: น้องมีอายุขัยตามสายพันธุ์ (ธรรมดา 60 วัน • หายาก 90 • มหากาพย์ 120 • ตำนาน 180 • เทพนิยาย 240) ยิ่งเลี้ยงดี อาหารครบ อารมณ์ดี สุขภาพดี ยิ่งอยู่ได้นานขึ้นสูงสุด +30% ดูแลแย่ลดลงได้ −30%', 'ตอนไปเยี่ยมบ้านคนอื่น น้องอารมณ์ไม่ดีหรือเจอน้องก้าวร้าวอาจตีกัน! กดปุ่ม ✋ ห้ามน้อง ได้ (บางตัวไม่ฟัง) ถ้าออกจากหน้าต่างทันจะไม่เจ็บ ถ้าไม่ทันน้องจะบาดเจ็บ HP ลด ใช้ยา/โพชั่นในกระเป๋าฟื้นฟูได้', 'ถ้าดูแลแย่จน HP เป็น 0 นานเกิน 3 วัน หรือครบอายุขัย น้องจะจากไป — มีหน้ารำลึก ชุบชีวิตได้ครั้งเดียวภายใน 48 ชม. (1,500 RW, ไม่รวมตายเพราะอายุ) หรือรับน้องใหม่ ชื่อเก่าอยู่ในความทรงจำ', 'หน้ารายละเอียดตัวละครในร้านบอกอายุเฉลี่ยและปัจจัยที่ทำให้แข็งแรง/อายุยืน'], dev: ['pet: LIFE_D=[60,90,120,180,240] ตาม rar; S.care EMA(0.003/15นาที) → lifeDays=base*(0.7+0.6*care/100); S.zeroAt (HP=0) → ตายเมื่อ ≥72ชม.; S.dead={ts,why,age}; memorial(); newPet() เก็บ coins/inv/owned/eq/legacy; isDefaultPet/load() กันกู้ชื่อเก่าเมื่อมี legacy', 'plMeet.fightStart: ปุ่ม #rwPlStop ความสำเร็จ sweet .92/playful .75/spicy .5/feisty .3 (+bond/1000 สูงสุด .15), resolve 3.2 วิ → HP −(8..19)(+4 ถ้าคู่ต่อสู้ feisty) ขั้นต่ำเหลือ 3; plStop เคลียร์ = หนีทัน'], items: [] },\n")
# helpers after clamp
rep("      function clamp(v) { return Math.max(0, Math.min(100, v)); }\n","""      function clamp(v) { return Math.max(0, Math.min(100, v)); }
      /* v2.310 ชีวิตน้อง: อายุขัย/การดูแล/ตาย/รำลึก */
      const LIFE_D = [60, 90, 120, 180, 240];
      function rarOf(id) { const it = MK_ALL[id]; return it && it.rar > 0 ? Math.min(4, it.rar) : 0; }
      function lifeBase(skin) { return LIFE_D[rarOf(skin)]; }
      function careNow() { return S.care == null ? 70 : S.care; }
      function lifeDays() { return Math.round(lifeBase(S.skin) * (0.7 + 0.6 * careNow() / 100)); }
      function ageD() { return (Date.now() - (S.born || Date.now())) / 864e5; }
      function careLbl() { const c = careNow(); return c >= 80 ? 'ยอดเยี่ยม 🌟' : c >= 60 ? 'ดี 🙂' : c >= 40 ? 'พอใช้ 😐' : 'ต้องปรับปรุง 😟'; }
      let memShown = false;
      (function () { if (document.getElementById('rwPetLifeCss')) return; const st = document.createElement('style'); st.id = 'rwPetLifeCss'; st.textContent = '#rwPet[data-m=dead]{filter:grayscale(1) brightness(.75);opacity:.65}#rwPet[data-m=dead]::after{content:"🕯️";position:absolute;right:-6px;bottom:-4px;font-size:26px;animation:rwpDeadC 1.8s ease-in-out infinite}@keyframes rwpDeadC{50%{transform:translateY(-4px) scale(1.12)}}#rwPlStop{position:fixed;left:50%;bottom:calc(120px + env(safe-area-inset-bottom));translate:-50% 0;z-index:9420;padding:14px 26px;border-radius:999px;font-weight:900;font-size:16px;color:#fff;background:linear-gradient(135deg,#ef4444,#f97316);box-shadow:0 10px 30px rgba(239,68,68,.6);animation:rwPlStopA .45s ease-in-out infinite alternate}@keyframes rwPlStopA{to{transform:scale(1.1)}}'; document.head.appendChild(st); })();
      function die(why) {
        if (!S || S.dead) return; const now = Date.now(); S.dead = { ts: now, why: why, age: Math.floor(ageD()) }; try { note('info', '🕯️ ' + S.name + ' จากไปแล้ว'); } catch (e) {} save(); try { cloudPush(true); } catch (e) {} try { render(); } catch (e) {} setTimeout(function () { memorial(); }, 800);
      }
      function deathCheck(now) {
        if (S.dead) return true; const a = ageD(), L = lifeDays();
        if (a >= L) { die('age'); return true; }
        if (S.health <= 0 && S.zeroAt && now - S.zeroAt >= 72 * 3600000) { die('neglect'); return true; }
        if (L - a <= 3 && now - (S.oldWarn || 0) > 864e5) { S.oldWarn = now; note('info', 'น้องใกล้ครบอายุขัยแล้ว (เหลือประมาณ ' + Math.max(0, Math.ceil(L - a)) + ' วัน) อยู่ด้วยกันให้คุ้มนะ 💞'); }
        return false;
      }
      function newPet() {
        const id = uid(); const legacy = (S.legacy || []).concat([{ n: S.name, d: S.dead ? S.dead.age : 0, at: Date.now(), why: S.dead && S.dead.why }]).slice(-10);
        const keep = { coins: S.coins, inv: S.inv, owned: S.owned, wear: S.wear, deco: S.deco, eq: S.eq, props: S.props, scene: S.scene, pages: S.pages }; const cu1 = cuid();
        try { localStorage.removeItem(KEY0 + id); if (cu1) localStorage.removeItem('rw_pet_cu_' + cu1); localStorage.removeItem('rw_pet_name_' + id); if (cu1) localStorage.removeItem('rw_pet_name_' + cu1); } catch (e) {}
        const o = load(); Object.keys(keep).forEach(function (k) { if (keep[k] !== undefined) o[k] = keep[k]; }); o.legacy = legacy; o.__id = id; S = o; cSig = ''; S.__csync = 1; memShown = false; pactT0 = 0; save(); try { cloudPush(true); } catch (e) {} try { render(); } catch (e) {} setTimeout(function () { try { pactCheck(); } catch (e) {} }, 700);
      }
      function memorial() {
        if (!S || !S.dead || !window.rwMagic) return; const d = S.dead, hrs = (Date.now() - d.ts) / 36e5, canRev = d.why !== 'age' && hrs <= 48 && !S.revived; const rv = canRev && (S.coins || 0) >= 1500;
        const why = d.why === 'age' ? 'ครบอายุขัยตามสายพันธุ์' : 'ขาดการดูแลนานเกินไป'; const lg = (S.legacy || []).map(function (x) { return '🕯️ ' + escapeHtml(x.n) + ' (' + x.d + ' วัน)'; }).join(' • ');
        window.rwMagic.open({ title: '🕯️ รำลึกถึง ' + escapeHtml(S.name), color: '#94a3b8', html: '<div style="text-align:center"><div style="font-size:46px;animation:rwpDeadC 1.8s ease-in-out infinite">🕯️</div><div style="font-weight:900;font-size:16px;margin-top:4px">' + escapeHtml(S.name) + ' จากไปแล้ว</div><div style="font-size:12.5px;color:#cbd5e1;line-height:1.6;margin:6px 0">อยู่ด้วยกัน ' + d.age + ' วัน • ' + why + '<br>ขอบคุณที่ดูแลน้องมาตลอด 💞</div>' + (lg ? '<div style="font-size:11px;color:#94a3b8">ความทรงจำ: ' + lg + '</div>' : '')
          + (canRev ? '<button type="button" data-rev style="width:100%;height:46px;margin-top:10px;border-radius:999px;font-weight:800;color:#fff;background:' + (rv ? 'linear-gradient(135deg,#a78bfa,#38bdf8)' : '#374151') + '">💫 ชุบชีวิต 1,500 RW (เหลือ ' + Math.max(0, Math.ceil(48 - hrs)) + ' ชม. • ครั้งเดียว)</button>' : '')
          + '<button type="button" data-new style="width:100%;height:46px;margin-top:8px;border-radius:999px;font-weight:800;color:#fff;background:linear-gradient(135deg,#f472b6,#a78bfa)">🥚 รับน้องใหม่ (ของและ RW ยังอยู่)</button></div>',
          onClick: function (e, close) {
            if (e.target.closest('[data-rev]')) { if (!rv) { toast('RW ไม่พอ (ต้องมี 1,500)'); return; } S.coins -= 1500; S.dead = null; S.revived = 1; S.health = 40; S.food = 50; S.mood = 40; S.sick = false; S.zeroAt = 0; S.ts = Date.now(); save(); try { cloudPush(true); } catch (x) {} close(); setTimeout(function () { try { render(); bubble('ขอบคุณที่ไม่ทิ้งกันนะ… 💫', 4500); } catch (x) {} }, 600); }
            else if (e.target.closest('[data-new]')) { if (!confirm('รับน้องใหม่? น้องตัวเดิมจะอยู่ในความทรงจำเท่านั้น')) return; close(); newPet(); }
          } });
      }
""")
# isDefaultPet + load restore
rep("function isDefaultPet(o) { return !o || (o.name === 'น้องแสง' && !o.renames","function isDefaultPet(o) { return !o || (o.name === 'น้องแสง' && !o.renames && !(o.legacy && o.legacy.length) && !o.dead")
rep("if (o.name === 'น้องแสง' && !o.renames) { const cu1 = cuid();","if (o.name === 'น้องแสง' && !o.renames && !(o.legacy && o.legacy.length)) { const cu1 = cuid();")
# decay
rep("      function decay() {\n        const now = Date.now();","      function decay() {\n        if (S.dead) return; const now = Date.now();")
rep("            if (S.food < 10) S.health = clamp(S.health - 6 * hrs); else if (!S.sick && S.food > 40) S.health = clamp(S.health + 3 * hrs);\n","            if (S.food < 10) S.health = clamp(S.health - 6 * hrs); else if (!S.sick && S.food > 40) S.health = clamp(S.health + 3 * hrs);\n            S.care = careNow() * (1 - 0.003 * (sl / 900000)) + 0.003 * (sl / 900000) * ((S.food + S.mood + S.health) / 3);\n")
rep("          t0 += sl;\n        }\n","          if (S.health <= 0) { if (!S.zeroAt) S.zeroAt = t0 + sl; } else S.zeroAt = 0;\n          t0 += sl;\n        }\n")
rep("        const ds = new Date().toDateString(); if (S.lastRation !== ds)","        if (deathCheck(now)) { save(); return; }\n        const ds = new Date().toDateString(); if (S.lastRation !== ds)")
# mood
rep("        if (now < annoyedUntil) return 'angry';\n        if (S.sick) return 'sick';","        if (S.dead) return 'dead';\n        if (now < annoyedUntil) return 'angry';\n        if (S.sick) return 'sick';")
# pactCheck memorial trigger
rep("        if (!S || S.pact || pactOpenF) return; if (!pactT0) pactT0 = Date.now();","        if (S && S.dead && !memShown) { memShown = true; setTimeout(memorial, 1500); return; }\n        if (!S || S.pact || pactOpenF || S.dead) return; if (!pactT0) pactT0 = Date.now();")
# dead taps
rep("        el.addEventListener('dblclick', function (e) { e.preventDefault(); });","        ['pointerdown', 'pointerup', 'mouseenter', 'dblclick'].forEach(function (t) { el.addEventListener(t, function (e) { if (S && S.dead) { e.stopImmediatePropagation(); if (t === 'pointerup') memorial(); } }, true); });\n        el.addEventListener('dblclick', function (e) { e.preventDefault(); });")
# status chips
rep("chip('📅 อยู่ด้วยกัน', age + ' วัน')","chip('📅 อยู่ด้วยกัน', age + ' วัน') + chip('⏳ อายุขัย', age + ' / ' + lifeDays() + ' วัน') + chip('🌿 การดูแล', careLbl())")
# shop detail
rep("        if (it.g === 'box') { h += H('สรรพคุณ');","""        if (it.g === 'chr') { const rr = it.rar > 0 ? Math.min(4, it.rar) : 0; h += H('🧬 อายุขัยและการเลี้ยงดู'); h += R('⏳ อายุเฉลี่ย', LIFE_D[rr] + ' วัน', '#fde68a'); h += R('📈 ถ้าเลี้ยงดีมาก', 'สูงสุด ~' + Math.round(LIFE_D[rr] * 1.3) + ' วัน', '#86efac'); h += R('📉 ถ้าละเลย', 'เหลือ ~' + Math.round(LIFE_D[rr] * 0.7) + ' วัน', '#fda4af'); h += '<div style="font-size:11.5px;color:#cbd5e1;line-height:1.5;margin-top:4px">• ความแข็งแรงขึ้นกับคนเลี้ยง: ให้อาหารตรงเวลา เล่นด้วย ดูแลอารมณ์ และให้ยาเมื่อป่วย<br>• ถ้า HP เป็น 0 เกิน 3 วันน้องจะจากไป • ไปเยี่ยมบ้านแล้วน้องอาจตีกันจนบาดเจ็บ ใช้ยาฟื้นฟูได้<br>• ครบอายุขัยแล้วน้องจะจากไป แต่รับน้องใหม่ได้ ของและ RW ยังอยู่</div>'; }
        if (it.g === 'box') { h += H('สรรพคุณ');""")
# plStop
rep("      function plStop() { PL.timers.forEach(clearTimeout); PL.timers = [];","      function plStop() { PL.timers.forEach(clearTimeout); PL.timers = []; clearTimeout(PL.fightT); PL.fight = 0; if (PL.stopBtn) { PL.stopBtn.remove(); PL.stopBtn = null; }")
# fight
rep("          plT(function () { say2(PL.el2, pick(TL[mine].hi)); beep(620, 900); }, 1500);","""          const fightStart = function () {
            if (!S || S.dead || PL.fight || !PL.el2) return; PL.fight = 1;
            if (S.health <= 25) { say2(PL.el2, 'ไม่มีแรงสู้… 😮‍💨'); return; }
            const b = document.createElement('button'); b.id = 'rwPlStop'; b.type = 'button'; b.textContent = '✋ ห้ามน้อง!'; document.body.appendChild(b); PL.stopBtn = b; let done = false;
            const hurt = function () {
              if (done) return; done = true; if (PL.stopBtn) { PL.stopBtn.remove(); PL.stopBtn = null; } if (!PL.el2 || !S) return;
              const dmg = 8 + Math.floor(Math.random() * 12) + (theirs === 'feisty' ? 4 : 0); S.health = Math.max(3, S.health - dmg); S.mood = clamp(S.mood - 8); S.hurtAt = Date.now(); save(); try { render(); } catch (e) {}
              say2(PL.el2, '🤕 โอ๊ย!'); burst2(['🩹', '💥', '😵'], 5); beep(120, 70); try { navigator.vibrate && navigator.vibrate([60, 40, 90]); } catch (e) {} toast('น้องบาดเจ็บ HP −' + dmg + ' 🤕 ใช้ยา/โพชั่นในกระเป๋าฟื้นฟูได้'); try { note('info', 'น้องตีกันตอนไปเยี่ยมบ้านเพื่อน HP −' + dmg + ' ใช้ยาฟื้นฟูนะ'); } catch (e) {}
            };
            b.onclick = function () {
              if (done) return; const pr = ({ sweet: .92, playful: .75, spicy: .5, feisty: .3 })[mine] + Math.min(.15, (S.bond || 0) / 1000); clearTimeout(PL.fightT);
              if (Math.random() < pr) { done = true; b.remove(); PL.stopBtn = null; say2(PL.el2, 'โอเคๆ ก็ได้… 😮‍💨'); say2(PL.el, 'ฮึ! วันนี้ไว้หน้าเจ้าของนะ 😤'); burst2(['🕊️', '💤', '✨'], 5); beep(520, 380); toast('ห้ามได้สำเร็จ ✋ น้องไม่เจ็บ'); }
              else { say2(PL.el2, 'ไม่ฟังหรอก! 💢'); toast('น้องไม่ฟัง!'); PL.fightT = setTimeout(hurt, 900); }
            };
            PL.fightT = setTimeout(hurt, 3200);
          };
          plT(function () { say2(PL.el2, pick(TL[mine].hi)); beep(620, 900); }, 1500);""")
rep("const bad = mine === 'feisty' || theirs === 'feisty';","const bad = mine === 'feisty' || theirs === 'feisty' || (S.mood < 35 && mine !== 'sweet');")
rep("beep(150, 90); setTimeout(function () { PL.el2 && PL.el2.classList.remove('lunge');","beep(150, 90); fightStart(); setTimeout(function () { PL.el2 && PL.el2.classList.remove('lunge');")
open(p,'w',encoding='utf8').write(s)
