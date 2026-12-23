      /* ===== v2.484 น้องเรากับน้องเพื่อน: วิ่งเล่นด้วยกัน คุย ทะเลาะ ตีกัน คืนดี • ความสนิทสะสมข้ามการเยี่ยม • คู่รัก (ต้องเลือกเพศทั้งคู่) =====
         โค้ดส่วนนี้อยู่ในโมดูลสัตว์เลี้ยง (ต้องใช้ S, PL) — ต้นฉบับ tools/petfriends_inner.js ฝังใน index.html */
      const PAL_RL = [[0, 'คนแปลกหน้า'], [20, 'คนรู้จัก'], [60, 'เพื่อนกัน'], [150, 'เพื่อนซี้'], [300, 'เหมือนครอบครัว']];
      const palLv = function (xp) { let i = 0; PAL_RL.forEach(function (r, k) { if (xp >= r[0]) i = k; }); return i; };
      const PAL_SEX = { m: '♂ ผู้', f: '♀ เมีย', x: '⚧ ไม่ระบุแบบ' };
      function palRel() {
        if (!S.rel) S.rel = {};
        const r = S.rel[PL.cu] || (S.rel[PL.cu] = { xp: 0, n: 0, fight: 0, day: '', got: 0, first: Date.now() });
        r.name = String((PL.d && PL.d.name) || r.name || 'น้อง').slice(0, 20); r.owner = String((PL.d && PL.d.owner) || r.owner || '').slice(0, 30); r.sex = (PL.d && PL.d.sex) || r.sex || '';
        const d = dayKey(); if (r.day !== d) { r.day = d; r.got = 0; r.n++; r.xp += 10; r.last = Date.now(); save(); }
        return r;
      }
      function palAdd(n) {
        const r = palRel(), before = palLv(r.xp);
        if (n > 0) { n = Math.min(n, Math.max(0, 40 - r.got)); r.got += n; }
        r.xp = Math.max(0, r.xp + n); r.last = Date.now(); save();
        const after = palLv(r.xp); if (after > before) { toast('💞 ' + S.name + ' กับ ' + r.name + ' เป็น “' + PAL_RL[after][1] + '” แล้ว!'); try { note('info', 'ความสัมพันธ์ของน้องเลื่อนเป็น ' + PAL_RL[after][1] + ' กับ ' + r.name); } catch (e) {} }
      }
      /* บทพูด: [ใครพูด 0=น้องเรา 1=น้องเพื่อน, ประโยค] • {a}=ชื่อน้องเรา {b}=ชื่อน้องเพื่อน {me}=เจ้าของเรา {you}=เจ้าของเขา */
      const PAL_SC = {
        hi0: [[[0, 'สวัสดี เราชื่อ {a} นะ'], [1, 'อืม… เรา {b} ยินดีที่ได้รู้จัก'], [0, 'บ้านนายน่าอยู่จัง']], [[1, 'ใครน่ะ มาบ้านเราทำไม'], [0, 'มาทำความรู้จักไง อย่าเพิ่งดุ'], [1, 'ก็ได้… นั่งก่อนสิ']], [[0, '{me} พาเรามาเดินเล่น'], [1, 'อ๋อ เจ้าของนายดูใจดีนะ'], [0, 'ใจดีตอนให้ขนมอะ']], [[1, 'เคยเจอกันไหมนะ'], [0, 'ไม่นะ ครั้งแรกเลย'], [1, 'งั้นจำหน้าไว้ก่อน']]],
        hi1: [[[1, 'มาอีกแล้วเหรอ {a}'], [0, 'คิดถึงมั้ยล่ะ'], [1, 'นิดเดียว นิดเดียวจริงๆ']], [[0, '{b}! จำเราได้ปะ'], [1, 'จำได้สิ คนที่กินขนมเราไง'], [0, 'เขาให้เองนะ!']], [[1, '{you} บอกว่านายจะมา'], [0, 'มั่วแล้ว เรามาเซอร์ไพรส์'], [1, 'เซอร์ไพรส์สำเร็จก็ได้']]],
        hi2: [[[1, 'เพื่อนมาแล้ว!! รอตั้งนาน'], [0, '{me} เพิ่งเปิดแอปอะ โทษเจ้าของนะ'], [1, 'ฝากดุ {me} ด้วย']], [[0, 'คิดถึง {b} ที่สุดในสามโลก'], [1, 'เวอร์มาก… แต่ก็คิดถึง'], [0, 'เห็นมั้ย ยอมรับแล้ว']], [[1, 'ที่ประจำของนายเราเก็บไว้ให้'], [0, 'ซึ้งอะ จะร้องแล้ว'], [1, 'อย่าร้อง พื้นเปียก']]],
        play: [[[0, 'ไล่จับกัน! นายเป็น'], [1, 'ทำไมเราเป็นตลอดเลย'], [0, 'เพราะช้าไง แบร่']], [[1, 'ซ่อนแอบมั้ย เรานับถึงสิบ'], [0, 'ห้ามแอบดูนะ'], [1, 'หนึ่ง สอง สาม… สิบ!'], [0, 'โกง!!']], [[0, 'แข่งบินรอบจอกัน'], [1, 'ใครแพ้เลี้ยงข้าวปั้น'], [0, 'งั้นเราแพ้ไม่ได้']], [[1, 'ดูท่าหมุนตัวเรา ฟิ้ว~'], [0, 'เท่อยู่ สอนหน่อย'], [1, 'ค่าเรียนหนึ่งขนม']], [[0, 'นายเคยเด้งชนขอบจอปะ'], [1, 'เคย ตอน {you} เปิดเมนู'], [0, 'เหมือนกันเลย เจ็บก้น']]],
        chat: [[[0, 'วันนี้กินอะไรมา'], [1, '{you} ให้ปลาดิบ หรูมาก'], [0, 'ของเราได้ขนมปังแห้ง… ล้อเล่น']], [[1, 'เจ้าของนายนอนดึกปะ'], [0, 'ดึกมาก บอกแล้วไม่ฟัง'], [1, 'ของเราก็เหมือนกัน เฮ้อ']], [[0, 'ถ้ามีเหรียญเยอะๆ จะซื้อหมวก'], [1, 'ใส่แล้วส่งรูปมาให้ดูนะ']], [[1, 'เราว่าวันนี้อากาศดี'], [0, 'เราอยู่ในจอ รู้ได้ไง'], [1, 'รู้สึกเอา']], [[0, 'ฝันเมื่อคืนว่าตัวใหญ่เท่าตึก'], [1, 'แล้วทำอะไร'], [0, 'กินก้อนเมฆ รสนม']], [[1, 'นายว่า {me} กับ {you} สนิทกันมั้ย'], [0, 'ถ้าไม่สนิทจะมาเยี่ยมบ่อยเหรอ']]],
        deep: [[[1, 'บางทีเราก็เหงานะ ตอน {you} ไม่เปิดแอป'], [0, 'เหงาเมื่อไหร่เรามาหาได้'], [1, '…ขอบคุณนะ']], [[0, 'เรากลัวตอน HP เหลือน้อย'], [1, 'ไม่ต้องกลัว เรามียาแบ่ง'], [0, 'เพื่อนแท้']], [[1, 'ถ้าวันหนึ่งเราไม่ได้เจอกัน'], [0, 'งั้นวันนี้เล่นให้คุ้มเลย']]],
        hungry: [[[0, 'ท้องร้องดังมาก ได้ยินมั้ย'], [1, 'ได้ยินถึงข้างบ้าน'], [1, 'เอ้า แบ่งให้ครึ่งนึง'], [0, 'รักนายที่สุด']], [[1, 'หิว…'], [0, 'บอก {you} สิ อย่ามองขนมเรา']]],
        sick: [[[0, '{b} หน้าซีดนะ เป็นอะไร'], [1, 'ไม่ค่อยสบาย แค็กๆ'], [0, 'นอนพักไป เราเฝ้าให้']], [[1, 'แค็ก… อย่าเข้าใกล้ เดี๋ยวติด'], [0, 'ไม่กลัว เป็นผีอยู่แล้ว']]],
        sleep: [[[0, '{b} หลับอยู่เหรอ'], [1, 'งืม… อีกห้านาที'], [0, 'ห้านาทีมาสามรอบแล้ว']], [[1, 'Zzz… ขนม… ของเรา…'], [0, 'ละเมออยู่ ขำมาก'], [1, 'หือ? ใครขำ']]],
        fight: [[[0, 'มองอะไร มีปัญหาเหรอ'], [1, 'มองคนมาบ้านคนอื่นแล้วทำเสียงดัง'], [0, 'ใครเสียงดัง พูดใหม่ซิ'], [1, 'นายนั่นแหละ ตัวแสบ!']], [[1, 'เมื่อกี้แย่งที่เรานะ'], [0, 'ที่ว่างเขียนชื่อไว้เหรอ'], [1, 'เขียนไว้ในใจ!'], [0, 'งั้นก็ลบออกซะ']], [[0, 'วันนี้อารมณ์ไม่ดี อย่ากวน'], [1, 'ใครกวน นายมาบ้านเราเอง'], [0, 'งั้นก็มาเลย!']], [[1, 'ขนมเราหายไปชิ้นนึง'], [0, 'อย่ามาใส่ร้ายนะ'], [1, 'เศษยังติดปากอยู่เลย!'], [0, '…นั่นของเก่า']]],
        blow: ['โป๊ก!', 'นี่แน่ะ!', 'ตุ้บ!', 'หมัดขนมปัง!', 'ท่าไม้ตายดึ๋งๆ!', 'ยอมยังๆ', 'ไม่ยอมเว้ย!', 'อย่าดึงหมวกสิ!', 'กัดเลยนะ งั่ม!', 'โอ๊ย เจ็บจริงนะ!'],
        angry: ['ฮึ่ม! ไอ้ตัวแสบ', 'กวนจริงๆ เลยเว้ย', 'ไม่คุยด้วยแล้ว!', 'เดี๋ยวฟ้อง {me} เลย', 'เดี๋ยวฟ้อง {you} เลย', 'หน้าตาแบบนี้อยากโดนสินะ', 'อย่ามาทำตาใส', 'รอบนี้ไม่ออมมือ'],
        makeup: [[[1, '…ขอโทษ เมื่อกี้แรงไป'], [0, 'เราก็ผิด ขอโทษนะ'], [1, 'ดีกันนะ'], [0, 'ดีกัน แต่ขนมหารครึ่ง']], [[0, 'เจ็บมั้ย'], [1, 'นิดหน่อย โอ๋หน่อยสิ'], [0, 'โอ๋ๆ หายนะ'], [1, 'หายงอนแล้วก็ได้']], [[1, 'ตีกันแล้วหิวเลย'], [0, 'ไปกินกันมั้ย'], [1, 'ไป! ลืมเรื่องเมื่อกี้']]],
        love: [[[1, 'มาแล้วเหรอที่รัก'], [0, 'คิดถึงจนลอยมาเลย'], [1, 'ปากหวานนะเรา']], [[0, 'วันนี้ {b} น่ารักเป็นพิเศษ'], [1, 'ทุกวันต่างหาก'], [0, 'ก็จริง']], [[1, 'จับมือหน่อย ถึงเราจะไม่มีมือ'], [0, 'เอาชายผ้าคลุมแตะกันแทน'], [1, 'เขินอะ']], [[0, 'เก็บดาวมาให้ดวงนึง'], [1, 'สวยจัง จะเก็บไว้ตลอดเลย']], [[1, 'ห้ามไปยิ้มให้น้องบ้านอื่นนะ'], [0, 'หึงเหรอ'], [1, 'เปล่า! …นิดนึง']]],
        bye: ['ไว้มาเล่นกันอีกนะ 👋', 'อย่าหายไปนานล่ะ', 'ฝากบอก {you} ว่าดูแลดีๆ', 'กลับก่อนนะ ขาไม่มีแต่เมื่อย', 'พรุ่งนี้เจอกันนะ']
      };
      let palNow = null, palLast = '';
      const palFill = function (t) { return String(t).replace(/\{a\}/g, S.name).replace(/\{b\}/g, String((PL.d && PL.d.name) || 'น้อง').slice(0, 14)).replace(/\{me\}/g, String(uname() || 'เจ้าของ').split(' ')[0].slice(0, 14)).replace(/\{you\}/g, String((PL.d && PL.d.owner) || 'เจ้าของบ้าน').split(' ')[0].slice(0, 14)); };
      function palBub(el, t, an) {
        if (!el) return; const o = el.querySelector('.bb'); if (o) o.remove();
        const b = document.createElement('div'); b.className = 'bb' + (an ? ' an' : ''); b.textContent = palFill(t); el.appendChild(b);
        const q = b.getBoundingClientRect(); if (q.left < 6) b.style.marginLeft = (6 - q.left) + 'px'; else if (q.right > innerWidth - 6) b.style.marginLeft = (innerWidth - 6 - q.right) + 'px';
        setTimeout(function () { b.remove(); }, 2700);
      }
      const palAct = function (el, cls, ms) { if (!el) return; el.classList.add(cls); setTimeout(function () { el.classList.remove(cls); }, ms || 500); };
      function palFx(el, em, n) { if (el) plBurst(el, em, n); }
      function palMove(el, x, y, slow) {
        if (!el) return; const W = innerWidth, H = innerHeight;
        x = Math.max(6, Math.min(W - 62, x)); y = Math.max(70, Math.min(H - 150, y));
        el.style.transition = 'transform ' + (slow ? 2.6 : 1.15) + 's cubic-bezier(.45,.1,.3,1)'; el.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px)';
        el.__x = x; el.__y = y;
      }
      const palMood = function () { return PL.d && PL.d.m || 'ok'; };
      /* วิ่งเล่นตลอด: น้องเพื่อนเลือกจุดใหม่ น้องเราวิ่งตาม */
      function plStep() {
        if (!PL.el || !PL.host || !PL.host.isConnected) { plStop(); return; }
        if (PL.fighting) { plT(plStep, 1500); return; }
        const slow = ['sleep', 'sick', 'sad'].indexOf(palMood()) >= 0, W = innerWidth, H = innerHeight;
        const x = 8 + Math.random() * (W - 70), y = 90 + Math.random() * (H - 260);
        palMove(PL.el, x, y, slow); if (!slow) palAct(PL.el, 'hop', 520);
        if (PL.el2) plT(function () { const side = PL.el.__x > W / 2 ? -54 : 54; palMove(PL.el2, PL.el.__x + side, PL.el.__y + (Math.random() * 30 - 15), slow); if (!slow) palAct(PL.el2, 'hop', 520); }, 420);
        plT(plStep, (slow ? 6500 : 3000) + Math.random() * 1800);
      }
      /* ทีละประโยค สลับกันพูด */
      function palPlay(lines, done) {
        palNow = lines; let i = 0;
        const next = function () {
          if (!PL.el || palNow !== lines) return;
          if (i >= lines.length) { palNow = null; if (done) done(); return; }
          const l = lines[i++], who = l[0] === 0 ? PL.el2 : PL.el; palBub(who, l[1]); palAct(who, 'hop', 420); beep(l[0] === 0 ? 620 : 470, l[0] === 0 ? 900 : 700); plT(next, 2300);
        };
        next();
      }
      function palPool(k) { let s; do { s = pick(PAL_SC[k]); } while (PAL_SC[k].length > 1 && JSON.stringify(s) === palLast); palLast = JSON.stringify(s); return s; }
      /* v2.557 พูดทีละประโยคตามบท รอเสียงพากย์จบก่อนค่อยให้อีกตัวตอบ (ไม่พูดทับกัน) */
      function palSay(o, an) {
        const mine = o.who === 0, el = mine ? PL.el2 : PL.el, sx = mine ? S.sex : PL.d.sex, sk = mine ? S.skin : PL.d.skin;
        palBub(el, o.text, an); palAct(el, 'hop', 420); let v = false; try { v = !!(window.rwPetVoiceLine && window.rwPetVoiceLine(o.text, o.mood, sx, sk, o.level, o.voice)); } catch (e) {}
        if (!v) beep(mine ? 620 : 470, mine ? 900 : 700); return v;
      }
      function palQueue(list, gap, each, done) {
        const tok = PL.tok = {}; let i = 0;
        const next = function () {
          if (!PL.el || !PL.el2 || PL.tok !== tok) return; if (i >= list.length) { if (done) done(); return; }
          const o = list[i++]; if (each) each(o); palSay(o, o.type === 'hit' || o.type === 'react'); const t0 = Date.now();
          const wait = function () { if (PL.tok !== tok) return; if (window.rwPetTalk && window.rwPetTalk.on() && Date.now() - t0 < 9000) return plT(wait, 160); next(); }; plT(wait, gap);
        };
        next();
      }
      function palFight() {
        if (!S || S.dead || PL.fighting || !PL.el2) return; PL.fighting = 1; PL.fc = (PL.fc || 0) + 1; palNow = null;
        const r = palRel(), war = window.rwPetBattle.build({ food: S.food, mood: S.mood, hostMood: palMood(), rel: palLv(r.xp), last: r.topic || '', mine: persOf(S.skin, S.name), theirs: persOf(PL.d.skin, PL.d.name),
          pool: function (type, who, level) { return window.rwPetVoicePool ? window.rwPetVoicePool('bt_' + type, who === 0 ? S.sex : PL.d.sex, level) : []; } }); PL.war = war; r.topic = war.topic; if (!war.peace) r.fight++; save();
        const stopBtn = document.createElement('button'); stopBtn.id = 'rwPlStop'; stopBtn.type = 'button'; stopBtn.textContent = '✋ ห้ามน้อง!'; document.body.appendChild(stopBtn); PL.stopBtn = stopBtn;
        const cx = Math.max(60, Math.min(innerWidth - 120, PL.el.__x || innerWidth / 2)), cy = PL.el.__y || innerHeight / 2;
        palMove(PL.el, cx + 34, cy); palMove(PL.el2, cx - 34, cy);
        const over = function () { PL.fighting = 0; PL.tok = null; if (PL.stopBtn) { PL.stopBtn.remove(); PL.stopBtn = null; } };
        const makeup = function () { palQueue(war.makeup, 1900, null, function () { over(); palAdd(6); palFx(PL.el, ['💗', '✨', '🤝'], 5); }); };
        const hurt = function () {
          const dmg = Math.max(2, 4 + war.level * 2 + Math.floor(Math.random() * 6) - Math.floor(totalStats().def * 0.8));
          S.health = Math.max(3, S.health - dmg); S.mood = clamp(S.mood - 8); S.hurtAt = Date.now(); injHit(dmg >= 12 ? 2 : 1, 'ตีกันตอนไปเยี่ยมบ้าน', 0.2); try { PL.act && PL.act.push('fight'); } catch (e) {} save(); try { render(); } catch (e) {}
          toast('น้องตีกัน HP −' + dmg + ' 🤕 ใช้ยาในกระเป๋าฟื้นฟูได้'); palAdd(-4);
        };
        stopBtn.onclick = function () {
          const p = 0.45 + Math.min(0.35, palRel().xp / 600) + Math.min(0.1, (S.bond || 0) / 1000);
          if (Math.random() < p) { toast('ห้ามได้สำเร็จ ✋'); PL.tok = null; stopBtn.remove(); PL.stopBtn = null; palBub(PL.el2, 'โอเคๆ หยุดก็ได้'); palBub(PL.el, 'ฮึ! ไว้หน้าเจ้าของนะ'); plT(makeup, 2300); } else { palBub(PL.el2, 'ไม่ฟังหรอก!', 1); toast('น้องไม่ฟัง!'); }
        };
        palQueue(war.talk, 2100, null, function () {
          if (war.peace) return makeup();
          palQueue([].concat.apply([], war.blows), 1050, function (o) {
            if (o.type !== 'hit') return; const who = o.who === 0 ? PL.el2 : PL.el, other = o.who === 0 ? PL.el : PL.el2;
            who.style.setProperty('--lx', who.__x > other.__x ? '-20px' : '20px'); palAct(who, 'lunge', 170); palFx(other, ['💢', '💥', '😵', '⭐'], 2 + war.level); beep(130, 60); try { navigator.vibrate && navigator.vibrate(20); } catch (e) {}
          }, function () { hurt(); palQueue(war.end, 1900, null, makeup); });
        });
      }
      function palChoose() {
        const r = palRel(), lv = palLv(r.xp), tm = palMood(), mine = persOf(S.skin, S.name), theirs = persOf(PL.d.skin, PL.d.name);
        if (tm === 'sleep') return 'sleep'; if (tm === 'sick' || S.sick) return 'sick';
        const cross = tm === 'angry' || tm === 'sulk' || S.mood < 35;
        const spat = cross ? 0.55 : (mine === 'feisty' || theirs === 'feisty') ? 0.14 : 0.04;
        if ((PL.fc || 0) < 2 && S.health > 25 && injLv() < 2 && Math.random() < spat * (PL.lover ? 0.35 : lv >= 3 ? 0.6 : 1)) return 'fight';
        if (S.food < 30 || tm === 'sad') return Math.random() < 0.5 ? 'hungry' : 'chat';
        if (PL.lover && Math.random() < 0.55) return 'love';
        if (lv >= 2 && Math.random() < 0.2) return 'deep';
        return Math.random() < 0.55 ? 'play' : 'chat';
      }
      function palScene() {
        if (!PL.el || !PL.el2) return; if (PL.fighting || palNow || document.hidden) { plT(palScene, 2500); return; }
        const k = palChoose(); PL.scenes = (PL.scenes || 0) + 1;
        if (k === 'fight') { palFight(); plT(palScene, 16000); return; }
        palPlay(palPool(k), function () {
          if (PL.scenes <= 8) { palAdd(k === 'play' || k === 'love' ? 3 : 2); if (k === 'play' || k === 'love') { S.mood = clamp(S.mood + 2); save(); } }
          palFx(PL.el, k === 'love' ? ['💖', '🥰', '💘'] : k === 'play' ? ['✨', '🎵', '⭐'] : ['✨'], k === 'love' ? 6 : 3);
        });
        plT(palScene, 9000 + Math.random() * 6000);
      }
      function plMeet() {
        try {
          if (!PL.el || PL.el2 || !PL.d) return;
          const tapPet = PL.el.querySelector('.rwpv'); if (tapPet) { tapPet.style.pointerEvents = 'auto'; tapPet.addEventListener('click', function () { viewPet(PL.cu, PL.d.owner, false); }); }
          if (!S || S.dead) { palBub(PL.el, 'สวัสดี! เรา {b} แตะตัวเราเพื่อดูโปรไฟล์'); return; }
          mkInit(); const lk = pubLook({ skin: S.skin, eq: S.eq }); const w = document.createElement('div'); w.id = 'rwPl2'; w.setAttribute('aria-hidden', 'true');
          w.innerHTML = '<div class="in"><div class="rwpv on" data-m="happy" style="width:92px;height:104px"><div class="au"></div><div class="rg"></div><div class="bed"></div><span class="pp"></span><span class="pp"></span><span class="pp"></span><div class="bd"' + (lk.filter ? ' style="filter:' + lk.filter + '"' : '') + '>' + svgU() + '</div><div class="rwdeco">' + lk.html + '</div></div>' + (function () { const o = huOwn(); const cu1 = getCurrentUser() || {}; return o ? window.rwHuMini(o, cu1.avatar || '') : ''; })() + '</div>';
          w.style.transition = 'none'; w.style.transform = 'translate(-80px,' + Math.round(PL.el.__y || innerHeight * 0.55) + 'px)'; document.body.appendChild(w); PL.el2 = w; palNow = null; PL.scenes = 0;
          try { duelBtn(); visitOnce(); } catch (e) {}
          const r = palRel(); palBtn(); palLove();
          setTimeout(function () { palMove(w, (PL.el && PL.el.__x || 120) - 58, PL.el && PL.el.__y || 300); }, 60);
          plT(function () { const lv = palLv(r.xp); palPlay(palPool(PL.lover ? 'love' : lv >= 2 ? 'hi2' : lv === 1 ? 'hi1' : 'hi0'), function () { palAdd(2); }); }, 1500);
          plT(palScene, 11000);
          plT(function () { if (!palNow && !PL.fighting) palBub(PL.el2, pick(PAL_SC.bye)); }, 90000);
        } catch (e) {}
      }
      /* ---------- คู่รัก: ต้องเลือกเพศทั้งสองฝั่ง สนิทระดับเพื่อนซี้ และอีกฝั่งตอบรับ ---------- */
      const palPair = function () { const me = window.YukoCloud && window.YukoCloud.user; return me && PL.cu ? [me.uid, PL.cu].sort().join('_') : ''; };
      async function palLove() {
        const C = window.YukoCloud; PL.lover = false; PL.love = null; const id = palPair(); if (!id || !C.db) return;
        try { const d = await C.db.collection('petLove').doc(id).get(); PL.love = d.exists ? d.data() : null; } catch (e) { PL.love = null; }
        PL.lover = !!(PL.love && PL.love.st === 'ok'); if (S && PL.cu) { palRel().lover = PL.lover; }
        if (PL.love && PL.love.st === 'ask' && PL.love.by === PL.cu) toast('💌 น้อง ' + PL.d.name + ' ขอเป็นแฟนกับน้องเรา กดปุ่มสายสัมพันธ์เพื่อตอบ');
      }
      async function palLoveDo(what) {
        const C = window.YukoCloud, id = palPair(); if (!id || !C.db) return; const ref = C.db.collection('petLove').doc(id), me = C.user.uid;
        try {
          if (what === 'ask') await ref.set({ u: [me, PL.cu].sort(), by: me, st: 'ask', ts: Date.now() });
          else if (what === 'ok') await ref.update({ st: 'ok', ts: Date.now() });
          else await ref.delete();
          await palLove(); toast(what === 'ask' ? '💌 ส่งคำขอแล้ว รออีกฝั่งตอบ' : what === 'ok' ? '💞 เป็นแฟนกันแล้ว!' : 'เลิกเป็นแฟนแล้ว');
          if (what === 'ok') { palFx(PL.el, ['💖', '💘', '🎉'], 10); palPlay(palPool('love')); }
        } catch (e) { toast('ทำรายการไม่สำเร็จ (ต้องอัปเดตกฎระบบก่อน)'); }
      }
      function palPanel() {
        if (!S) return; let el = document.getElementById('rwRelPn'); if (el) el.remove();
        el = document.createElement('div'); el.id = 'rwRelPn';
        const esc = escapeHtml, here = PL.cu && PL.d;
        const list = Object.keys(S.rel || {}).map(function (k) { return Object.assign({ id: k }, S.rel[k]); }).sort(function (a, b) { return b.xp - a.xp; });
        let palAct = '';
        if (here) {
          const r = palRel(), lv = palLv(r.xp), theirSex = PL.d.sex;
          if (PL.lover) palAct = '<button type="button" data-rl="end">💔 เลิกเป็นแฟน</button>';
          else if (PL.love && PL.love.st === 'ask') palAct = PL.love.by === PL.cu ? '<button type="button" data-rl="ok" class="pri">💞 ตอบรับเป็นแฟน</button><button type="button" data-rl="end">ปฏิเสธ</button>' : '<p>💌 ส่งคำขอแล้ว รออีกฝั่งตอบ</p><button type="button" data-rl="end">ยกเลิกคำขอ</button>';
          else if (!S.sex) palAct = '<p>เลือกเพศน้องของเราก่อน ถึงจะขอเป็นแฟนได้</p>';
          else if (!theirSex) palAct = '<p>น้อง ' + esc(PL.d.name) + ' ยังไม่ได้เลือกเพศ</p>';
          else if (lv < 3) palAct = '<p>ต้องสนิทระดับ “เพื่อนซี้” ก่อน (อีก ' + (PAL_RL[3][0] - r.xp) + ' แต้ม)</p>';
          else palAct = '<button type="button" data-rl="ask" class="pri">💘 ขอเป็นแฟน</button>';
        }
        el.innerHTML = '<div class="sh"><div class="hd"><b>💞 สายสัมพันธ์ของ ' + esc(S.name) + '</b><button type="button" data-rl="x">✕</button></div>' +
          '<div class="sx">เพศน้องเรา: ' + Object.keys(PAL_SEX).map(function (k) { return '<button type="button" data-sex="' + k + '"' + (S.sex === k ? ' class="on"' : '') + '>' + PAL_SEX[k] + '</button>'; }).join('') + '</div>' +
          (here ? '<div class="now"><b>ตอนนี้อยู่กับ ' + esc(PL.d.name) + (PL.d.sex ? ' ' + esc(PAL_SEX[PL.d.sex] || '') : '') + '</b>' + palAct + '</div>' : '') +
          '<div class="ls">' + (list.length ? list.map(function (r) { const lv = palLv(r.xp), nx = PAL_RL[lv + 1], pc = nx ? Math.round((r.xp - PAL_RL[lv][0]) / (nx[0] - PAL_RL[lv][0]) * 100) : 100; return '<div class="r" role="button" tabindex="0" data-pet="' + esc(r.id) + '" data-on="' + esc(r.owner) + '" aria-label="ดูโปรไฟล์ ' + esc(r.name) + '"><b>' + (r.lover ? '💞 ' : '🐾 ') + esc(r.name) + '</b><small>เจ้าของ: ' + esc(r.owner) + ' • ' + (r.lover ? 'คู่รัก' : PAL_RL[lv][1]) + ' • ' + r.xp + ' แต้ม • เจอกัน ' + r.n + ' วัน • ตีกัน ' + r.fight + ' ครั้ง</small><i><u style="width:' + pc + '%"></u></i></div>'; }).join('') : '<p>ยังไม่รู้จักใคร ลองไปเยี่ยมบ้านเพื่อนดูสิ</p>') + '</div></div>';
        el.addEventListener('click', function (e) {
          if (e.target === el) return el.remove();
          const x = e.target.closest('[data-sex]'); if (x) { setSex(S.skin, x.getAttribute('data-sex')); return palPanel(); }
          const pv = e.target.closest('[data-pet]'); if (pv) { if (pv.dataset.w) return; pv.dataset.w = 1; Promise.resolve(window.rwPetView(pv.dataset.pet, pv.dataset.on)).then(function () { delete pv.dataset.w; const v = document.getElementById('rwPetVw'); if (v) v.style.zIndex = 99996; }); return; } /* v2.599 แตะแถว = ดูโปรไฟล์น้องตัวนั้น ปิดแล้วกลับมาที่รายการเดิม */
          const b = e.target.closest('[data-rl]'); if (!b) return; const k = b.getAttribute('data-rl'); el.remove(); if (k !== 'x') palLoveDo(k).then(palPanel);
        });
        document.body.appendChild(el);
      }
      function palCss() {
        if (document.getElementById('rwRelCss')) return; const c = document.createElement('style'); c.id = 'rwRelCss';
        c.textContent = '#rwPlRel{position:fixed;right:10px;bottom:calc(64px + env(safe-area-inset-bottom));z-index:9410;padding:10px 15px;border-radius:999px;font-weight:800;font-size:13px;color:#fff;background:linear-gradient(135deg,#db2777,#7c3aed);box-shadow:0 8px 22px rgba(219,39,119,.45)}' +
          '#rwRelPn{position:fixed;inset:0;z-index:99995;background:rgba(2,6,23,.8);display:flex;align-items:flex-end;justify-content:center;color:#fff}#rwRelPn .sh{width:100%;max-width:440px;max-height:85dvh;overflow-y:auto;padding:14px 14px max(env(safe-area-inset-bottom),18px);border-radius:24px 24px 0 0;background:#171224}#rwRelPn .hd{display:flex;justify-content:space-between}#rwRelPn p{font-size:12px;color:#cbd5e1;margin-top:6px}' +
          '#rwRelPn .sx{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:10px;font-size:12px}#rwRelPn button{padding:6px 11px;border-radius:99px;background:rgba(255,255,255,.1);font-size:12px;font-weight:800}#rwRelPn button.on,#rwRelPn button.pri{background:linear-gradient(135deg,#db2777,#7c3aed)}#rwRelPn .now{margin-top:10px;padding:10px;border-radius:16px;background:rgba(219,39,119,.16)}#rwRelPn .now button{margin:8px 6px 0 0}' +
          '#rwRelPn .r{margin-top:8px;padding:9px 11px;border-radius:14px;background:rgba(255,255,255,.06)}#rwRelPn .r{position:relative;padding-right:38px;cursor:pointer;transition:transform .15s}#rwRelPn .r:active{transform:scale(.97)}#rwRelPn .r[data-w]{opacity:.6}#rwRelPn .r:after{content:"";position:absolute;right:18px;top:50%;width:9px;height:9px;margin-top:-5px;border:solid #c9ced8;border-width:2px 2px 0 0;transform:rotate(45deg)}#rwRelPn .r small{display:block;font-size:11px;color:#94a3b8}#rwRelPn .r i{display:block;height:6px;border-radius:4px;background:rgba(255,255,255,.1);margin-top:5px;overflow:hidden}#rwRelPn .r u{display:block;height:100%;background:linear-gradient(90deg,#f472b6,#a78bfa)}' +
          ':is(#rwPl,#rwPl2) .bb{white-space:normal!important;width:max-content;max-width:170px;text-align:center;line-height:1.35}';
        document.head.appendChild(c);
      }
      function palBtn() {
        palCss(); if (document.getElementById('rwPlRel')) return;
        const b = document.createElement('button'); b.id = 'rwPlRel'; b.type = 'button'; b.textContent = '💞 สายสัมพันธ์'; b.addEventListener('click', palPanel); document.body.appendChild(b);
      }
      window.rwPetRelations = function () { if (!S) return toast('ต้องเปิดน้องก่อนนะ'); palCss(); palPanel(); };

