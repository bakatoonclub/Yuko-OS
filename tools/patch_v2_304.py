p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
# 1) บุคลิกน้อง + บทพูด
rep("      function pick(a) { return a[Math.floor(Math.random() * a.length)]; }\n      function poke() {","""      function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
      /* v2.304 บุคลิกน้อง 4 แบบ (คำนวณจาก สกิน+ชื่อ เหมือนกันทุกเครื่อง): น่ารัก • ขี้เล่นกวนๆ • ปากแซ่บ • ก้าวร้าวขี้โมโห */
      const PERS = ['sweet', 'playful', 'spicy', 'feisty'];
      const PERSN = { sweet: '🥰 น่ารัก', playful: '😜 ขี้เล่นกวนๆ', spicy: '💅 ปากแซ่บ', feisty: '😤 ก้าวร้าวขี้โมโห' };
      function persOf(skin, name) { let h = 7; const t = String(skin || '') + '|' + String(name || ''); for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return PERS[h % 4]; }
      const TL = {
        sweet: { poke: ['ฮิๆ จั๊กจี้ 🥰', 'ชอบจังเลยที่แตะ 💖', 'กอดหน่อยๆ 🤗'], hi: ['สวัสดีจ้า~ มาเป็นเพื่อนกันนะ 🥰', 'ดีใจจังที่ได้เจอ 💖'], re: ['เย้! เพื่อนใหม่ 🎀', 'เดี๋ยวแบ่งขนมให้นะ 🍪'] },
        playful: { poke: ['จิ้มอีกสิ ไม่กลัวหรอก 😜', 'อุ๊ย! แกล้งกันนี่หว่า 555', 'ลองจับฉันให้ได้ก่อนสิ 🏃'], hi: ['โย่ว~ แวะมาป่วนป่ะ 😜', 'หน้าตาก็ไม่เบานะแก 🤭'], re: ['555 ตลกสุด เล่นอะไรดี', 'ไล่จับกันมั้ย วิ่งก่อนนะ 🏃'] },
        spicy: { poke: ['จิ้มอะไรนักหนา ว่างมากเหรอจ๊ะ 💅', 'อุ๊ย มือไวนะเรา เสียค่าจิ้มด้วย 😏', 'อย่ามาทำเนียนนะคะ 🙄'], hi: ['ว้าย มาแล้วเหรอ ขนมไม่ถือมาสักห่อ 💅', 'ตัวแค่นี้กล้ามาเขตฉันเหรอ 😏'], re: ['ปากเก่งนะเรา เดี๋ยวก็รู้ 🙄', 'ขอบคุณที่ชม แต่ไม่ได้ชมนะ 💅'] },
        feisty: { poke: ['อย่ามาจิ้ม! 💢', 'ฮึ่ม ท้าต่อยเหรอ 😤', 'ซนอีกเดี๋ยวกัดนะ 👊'], hi: ['เห้ย! ใครให้มาเขตฉัน 💢', 'มองอะไร ท้าชนมั้ย 😤'], re: ['ฮึ่ม! มาเลย ไม่กลัว 👊', 'ถอยไป๊ ก่อนจะโดนดี 💥'] }
      };
      function poke() {""")
rep("        save(); render();\n      }\n      function feed() {","        try { if (!S.sick && Math.random() < 0.45) bubble(pick(TL[persOf(S.skin, S.name)].poke), 2800); } catch (e) {}\n        save(); render();\n      }\n      function feed() {")
# 2) น้องเราวิ่งไปทักน้องเจ้าของโปรไฟล์
rep("      function plStop() { PL.timers.forEach(clearTimeout); PL.timers = []; if (PL.el) PL.el.remove(); PL.el = null; PL.key = ''; PL.host = null; }","      function plStop() { PL.timers.forEach(clearTimeout); PL.timers = []; if (PL.el) PL.el.remove(); if (PL.el2) PL.el2.remove(); PL.el = null; PL.el2 = null; PL.key = ''; PL.host = null; }")
rep("      function plGo(x, y) { if (!PL.el) return; PL.el.style.transform","      function plGo(x, y) { if (!PL.el) return; PL.px = x; PL.py = y; PL.el.style.transform")
rep("          plT(function () { plSay('สวัสดี! ฉันชื่อ ' + String(d.name || '').slice(0, 12) + ' 👋'); }, 500); plT(plStep, 1800);","          plT(function () { plSay('สวัสดี! ฉันชื่อ ' + String(d.name || '').slice(0, 12) + ' 👋'); }, 500); plT(plStep, 1800); plT(plMeet, 2600);")
rep("      function plStep() {\n        if (!PL.el || !PL.host","""      /* v2.304 น้องเราวิ่งเข้าไปทักน้องของเจ้าของโปรไฟล์ ทักกันตามบุคลิก (หน้าตาใช้สกินที่แต่ละคนเลือกจริง) */
      function plMeet() {
        try {
          if (!PL.el || PL.el2 || !S || !PL.d) return; mkInit(); const lk = pubLook({ skin: S.skin, eq: S.eq }); const W = innerWidth, H = innerHeight;
          const w = document.createElement('div'); w.id = 'rwPl2'; w.setAttribute('aria-hidden', 'true');
          w.innerHTML = '<div class="in"><div class="rwpv on" data-m="happy" style="width:92px;height:104px"><div class="au"></div><div class="rg"></div><div class="bed"></div><span class="pp"></span><span class="pp"></span><span class="pp"></span><div class="bd"' + (lk.filter ? ' style="filter:' + lk.filter + '"' : '') + '>' + svgU() + '</div><div class="rwdeco">' + lk.html + '</div></div></div>';
          const y0 = Math.max(10, Math.min(H - 80, (PL.py || 200))); w.style.transition = 'none'; w.style.transform = 'translate(' + (-70) + 'px,' + Math.round(y0) + 'px)'; document.body.appendChild(w); PL.el2 = w;
          const mine = persOf(S.skin, S.name), theirs = persOf(PL.d.skin, PL.d.name);
          const say2 = function (el, t) { if (!el) return; const o = el.querySelector('.bb'); if (o) o.remove(); const b = document.createElement('div'); b.className = 'bb'; b.textContent = t; el.appendChild(b); setTimeout(function () { b.remove(); }, 2400); };
          const burst2 = function (em, n) { try { if (PL.host) plBurst(PL.host, em, n); } catch (e) {} };
          setTimeout(function () { if (!PL.el2) return; w.style.transition = ''; w.style.transform = 'translate(' + Math.round(Math.max(4, Math.min(W - 60, (PL.px || 120) - 62))) + 'px,' + Math.round(PL.py || y0) + 'px)'; beep(560, 800); }, 60);
          plT(function () { say2(PL.el2, pick(TL[mine].hi)); beep(620, 900); }, 1500);
          plT(function () { say2(PL.el, pick(TL[theirs].re)); beep(480, 700); }, 3700);
          plT(function () {
            if (!PL.el2) return; const bad = mine === 'feisty' || theirs === 'feisty';
            if (bad) { PL.el2.classList.add('lunge'); PL.el.classList.add('lunge'); burst2(['💢', '💥', '😤'], 5); beep(150, 90); setTimeout(function () { PL.el2 && PL.el2.classList.remove('lunge'); PL.el && PL.el.classList.remove('lunge'); }, 260); }
            else { PL.el2.classList.add('hop'); PL.el.classList.add('hop'); burst2(mine === 'sweet' && theirs === 'sweet' ? ['💖', '🥰', '✨'] : ['✨', '🎵', '😜'], 6); beep(700, 1000); setTimeout(function () { PL.el2 && PL.el2.classList.remove('hop'); PL.el && PL.el.classList.remove('hop'); }, 560); }
          }, 5600);
          plT(function () { say2(PL.el2, mine === 'spicy' || theirs === 'spicy' ? 'โอเค~ ไว้เจอกันใหม่นะ แต่ไม่ได้คิดถึงนะ 💅' : 'ไว้มาเล่นกันอีกนะ บ๊ายบาย 👋'); }, 7200);
          plT(function () { if (!PL.el2) return; PL.el2.style.transform = 'translate(-90px,' + Math.round(PL.py || y0) + 'px)'; }, 9600);
          plT(function () { if (PL.el2) { PL.el2.remove(); PL.el2 = null; } }, 11000);
        } catch (e) {}
      }
      function plStep() {
        if (!PL.el || !PL.host""")
rep("c.textContent = '#rwPl{position:fixed;","c.textContent = ('#rwPl{position:fixed;")
open(p,'w',encoding='utf8').write(s)
