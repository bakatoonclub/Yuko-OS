p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.312.0';","const APP_VERSION = '2.313.0';")
rep("APP_CHANGELOG = [\n","APP_CHANGELOG = [\n      { v: '2.313.0', date: '2026-12-21', pub: ['🐓 สัตว์เลี้ยงสายใหม่ \"ไก่ชน\" 7 สายพันธุ์ในตลาด: ไก่โลก, ไก่ดาวอังคาร, ไก่ดาวนาเมก, ไก่ดาวพฤหัส, ไก่ดาวเสาร์, ไก่อวกาศ, ไก่ดาวพลูโต — หงอน จะงอยปาก หางสีเฉพาะตัว สเตตัสไม่เหมือนกัน', 'ตลาดมีหมวดใหม่ 🥊 สนามไก่ชน: ฝึกสกิล 4 แบบ (จิกแรง ปีกเหล็ก ฝีเท้าไว ใจสู้) เลเวลละ +1 สเตตัส สูงสุด Lv.5 และประลองกับคู่ต่อสู้ 4 ระดับ ชนะได้ RW', 'ของใช้ไก่ชนใหม่: เกราะอก เดือยเหล็ก ผ้าพันเดือย ฯลฯ, ยาแก้ช้ำว่านหางจระเข้ ชุดทำแผล ยาฟื้นพลังหลังศึก และอาหารเสริมบัฟ (ไข่ต้มโปรตีน ข้าวโพดสมุนไพร น้ำผึ้งขมิ้น ชาโสม) ได้บัฟสเตตัสชั่วคราว 45 นาที', 'สเตตัสไก่ชนช่วยลดความเสียหายและเพิ่มโอกาสห้ามน้องตอนตีกัน'], dev: ['client-side catalog: rfAdd() ถูกเรียกใน catApply เพิ่ม MK.chr(7)/cos(8)/med(3)/treat(4 มี bf)/food(1) ไม่ต้องแก้ Worker; decoFor วาด SVG หงอน/ปาก/หาง (sk.rf)', 'S.sk{pw,gd,sp,hr} ระดับ 0–5 (+1 atk/def/luk/cha), S.buffs[{k,v,until}] → totalStats ผ่าน rfBonus; arena: อัตราชนะ logistic((my-opp)/6)+luk, จำกัด 6 ครั้ง/วัน, HP -; mkUse: it.bf → applyBuff', 'plMeet.fightStart: dmg ลดตาม def, โอกาสห้าม + cha'], items: [] },\n")
# catApply hook
rep("CATV = d.v; return true; }","try { rfAdd(); } catch (e) {} CATV = d.v; return true; }")
rf = r'''      /* v2.313 ไก่ชน: แคตตาล็อกฝั่งแอป (ไม่ต้องแก้ Worker) */
      const RF_E = { atk: '⚔️', def: '🛡️', cha: '💖', luk: '🍀' };
      function rfAdd() {
        const add = function (g, it) { if (MK_ALL[it.id]) return; it.g = g; if (!MK[g]) MK[g] = []; MK[g].push(it); MK_ALL[it.id] = it; };
        const br = [
          ['r_earth', 'ไก่โลก', -185, 0.9, 0.95, '#b45309', 1, 900, { atk: 2, def: 1, cha: 0, luk: 1 }, { c: '#dc2626', b: '#f59e0b', t: ['#92400e', '#b45309', '#dc2626'] }, 'ไก่ชนสายพันธุ์ดั้งเดิมของโลก ใจสู้ ทนทาน หางสีแดงน้ำตาลสวยสง่า', 'ใจสู้ไม่ถอย ตีสวนเก่ง', 'เลี้ยงง่าย กินเก่ง ชอบประลองเป็นประจำ'],
          ['r_mars', 'ไก่ดาวอังคาร', -190, 1.5, 0.95, '#ef4444', 2, 1800, { atk: 3, def: 1, cha: 0, luk: 1 }, { c: '#7f1d1d', b: '#fbbf24', t: ['#991b1b', '#ef4444', '#f97316'] }, 'ฟักบนดาวแดงที่พายุทรายไม่เคยสงบ เดือยแข็งเหมือนหินภูเขาไฟ', 'โจมตีรุนแรงที่สุดสายต้นๆ', 'ใจร้อน ต้องฝึกสม่ำเสมอ พักผ่อนให้พอ'],
          ['r_namek', 'ไก่ดาวนาเมก', -75, 1.2, 1.0, '#22c55e', 2, 2000, { atk: 1, def: 3, cha: 1, luk: 0 }, { c: '#15803d', b: '#fde047', t: ['#166534', '#22c55e', '#86efac'] }, 'จากดาวที่ท้องฟ้าสีเขียว หนวดเคราเขียวขจี ฟื้นตัวไวเมื่อได้พักใต้ต้นไม้', 'ป้องกันเยี่ยม ฟื้นพลังไว', 'ชอบสงบ ให้อาหารสมุนไพรจะแข็งแรงมาก'],
          ['r_jupiter', 'ไก่ดาวพฤหัส', -175, 1.3, 1.0, '#f59e0b', 3, 3600, { atk: 3, def: 3, cha: 0, luk: 1 }, { c: '#b45309', b: '#fef3c7', t: ['#92400e', '#f59e0b', '#fde68a'] }, 'ตัวใหญ่ที่สุดในสายพันธุ์ ลายแถบพายุขนาดยักษ์บนปีก แรงโน้มถ่วงสูงทำให้ตีหนักมาก', 'ตัวใหญ่ ทั้งรุกทั้งรับ', 'กินจุ ต้องให้อาหารตรงเวลา'],
          ['r_saturn', 'ไก่ดาวเสาร์', -155, 1.2, 1.1, '#fbbf24', 3, 3800, { atk: 1, def: 3, cha: 2, luk: 2 }, { c: '#d97706', b: '#fde68a', t: ['#b45309', '#fbbf24', '#fef3c7'] }, 'วงแหวนน้ำแข็งส่องประกายรอบหาง เป็นไก่ชนที่สง่างามที่สุดในกาแล็กซี', 'ป้องกันและเสน่ห์สูง โชคดี', 'ชอบถูกชม เล่นด้วยบ่อยๆ จะอายุยืน'],
          ['r_space', 'ไก่อวกาศ', 85, 1.3, 0.95, '#818cf8', 3, 4200, { atk: 3, def: 1, cha: 1, luk: 3 }, { c: '#7c3aed', b: '#c4b5fd', t: ['#4338ca', '#818cf8', '#f0abfc'] }, 'โตมาในสถานีอวกาศ ไร้แรงโน้มถ่วง กระโดดเตะได้ไกลสุดๆ หางเรืองแสงเหมือนดาวตก', 'โจมตีกับโชคสูงสุด', 'ขี้เล่น ต้องให้ของเล่นบ่อยๆ'],
          ['r_pluto', 'ไก่ดาวพลูโต', -10, 1.2, 1.1, '#7dd3fc', 4, 6000, { atk: 3, def: 3, cha: 1, luk: 1 }, { c: '#0369a1', b: '#e0f2fe', t: ['#0ea5e9', '#7dd3fc', '#f0f9ff'] }, 'ราชาแห่งดาวน้ำแข็งชายขอบระบบสุริยะ ตายาก หายาก แข็งแกร่งที่สุด', 'สเตตัสรวมสูงสุดทุกด้าน', 'ต้องดูแลดีมาก อากาศร้อนอารมณ์เสีย']
        ];
        br.forEach(function (b) { const st = b[8]; const d = Object.keys(st).filter(function (k) { return st[k]; }).map(function (k) { return RF_E[k] + '+' + st[k]; }).join(' ') + ' • ' + '★★★★★'.slice(0, Math.max(1, b[6] + 1)); add('chr', { id: b[0], ic: '🐓', n: b[1], hue: b[2], sat: b[3], br: b[4], col: b[5], p: b[7], p0: Math.round(b[7] / 2), sp: 1, rar: b[6], diff: b[6] + 1, st: st, rf: b[9], story: b[10], skill: b[11], tip: b[12], d: d }); });
        const cos = [['r_helm', '⛑️', 'หมวกนักสู้', 450, 'head'], ['r_champ', '🏆', 'มงกุฎแชมป์สนาม', 1500, 'head'], ['r_aim', '🎯', 'แว่นเล็งเป้า', 600, 'face'], ['r_lucky', '🧿', 'ตาวิเศษนำโชค', 900, 'face'], ['r_armor', '🛡️', 'เกราะอกนักสู้', 900, 'body'], ['r_wrap', '🥋', 'ผ้าพันเดือย/คาดอก', 350, 'body'], ['r_spur', '⚔️', 'เดือยเหล็กกล้า', 1300, 'back'], ['r_wing', '🪽', 'ปีกเหล็กฝึกซ้อม', 1800, 'back']];
        cos.forEach(function (c) { add('cos', { id: c[0], ic: c[1], n: c[2], p: c[3], p0: Math.round(c[3] * 0.4), s: c[4] }); });
        add('med', { id: 'rm_aloe', ic: '🌿', n: 'ยาแก้ช้ำว่านหางจระเข้', p: 35, p0: 18, d: 'HP +25 • อารมณ์ +3', h: 25, m: 3 });
        add('med', { id: 'rm_wound', ic: '🩹', n: 'ชุดทำแผลนักสู้', p: 90, p0: 45, d: 'HP +50 • อารมณ์ +4', h: 50, m: 4 });
        add('med', { id: 'rm_recover', ic: '💊', n: 'ยาฟื้นพลังหลังศึก', p: 180, p0: 90, d: 'HP +85 • อารมณ์ +8', h: 85, m: 8 });
        add('food', { id: 'rf_paddy', ic: '🌾', n: 'ข้าวเปลือกบำรุงกำลัง', p: 25, p0: 12, d: 'อิ่ม +30 • อารมณ์ +3', f: 30, m: 3 });
        const bf = [['rb_egg', '🥚', 'ไข่ต้มโปรตีน', 'atk', 'โจมตี'], ['rb_corn', '🌽', 'ข้าวโพดบดสมุนไพร', 'def', 'ป้องกัน'], ['rb_honey', '🍯', 'น้ำผึ้งป่าผสมขมิ้น', 'cha', 'ใจสู้'], ['rb_ginseng', '🍵', 'ชาโสมกระชายดำ', 'luk', 'โชค']];
        bf.forEach(function (b) { add('treat', { id: b[0], ic: b[1], n: b[2], p: 80, p0: 40, f: 10, m: 4, b: 1, bf: { k: b[3], v: 2, min: 45 }, d: 'บัฟ ' + RF_E[b[3]] + b[4] + ' +2 นาน 45 นาที' }); });
      }
      function isRoo() { const sk = S && MK_ALL[S.skin]; return !!(sk && sk.rf); }
      function rfBonus(t) {
        if (!S) return; const k = S.sk || {}; t.atk += k.pw || 0; t.def += k.gd || 0; t.luk += k.sp || 0; t.cha += k.hr || 0;
        const now = Date.now(); (S.buffs || []).forEach(function (b) { if (b.until > now && t[b.k] != null) t[b.k] += b.v; });
      }
      function applyBuff(it) { S.buffs = (S.buffs || []).filter(function (b) { return b.until > Date.now() && b.k !== it.bf.k; }); S.buffs.push({ k: it.bf.k, v: it.bf.v, until: Date.now() + it.bf.min * 60000 }); S.mood = clamp(S.mood + it.m); S.food = clamp(S.food + it.f); addBond(it.b); toast('บัฟ ' + RF_E[it.bf.k] + ' +' + it.bf.v + ' นาน ' + it.bf.min + ' นาที 💪'); }
      const SKL = [['pw', '🥊', 'จิกแรง', 'โจมตี +1 ต่อเลเวล'], ['gd', '🪽', 'ปีกเหล็ก', 'ป้องกัน +1 ต่อเลเวล'], ['sp', '👟', 'ฝีเท้าไว', 'โชค +1 ต่อเลเวล'], ['hr', '🔥', 'ใจสู้', 'เสน่ห์ +1 ต่อเลเวล']];
      const ARENA = [['a1', '🐤', 'นักสู้ฝึกหัด', 8, 12, 8], ['a2', '🐓', 'ไก่ป่าเจ้าถิ่น', 18, 30, 14], ['a3', '🏆', 'แชมป์ดาวเคราะห์', 32, 70, 20], ['a4', '👑', 'ราชาไก่จักรวาล', 50, 160, 28]];
      function myPow() { const t = totalStats(); return t.atk * 3 + t.def * 2 + t.luk + t.cha + Math.floor(plvOf() / 2); }
      function dojoSvc(id) {
        if (!S) return; if (!isRoo()) { toast('ต้องเลี้ยงไก่ชนก่อนนะ 🐓 (เลือกสายพันธุ์ในแท็บ 🧬 ตัวละคร)'); return; }
        if (S.dead) { toast('น้องจากไปแล้ว…'); return; }
        if (id.indexOf('sk_') === 0) { const k = id.slice(3); S.sk = S.sk || {}; const lv = S.sk[k] || 0; if (lv >= 5) { toast('สกิลนี้สูงสุดแล้ว 🌟'); return; } const pr = 120 * (lv + 1) * (lv + 1) / 1 > 0 ? 100 * (lv + 1) * (lv + 1) + 50 : 0; if ((S.coins || 0) < pr) { toast('RW ไม่พอ (ต้องมี ' + pr + ')'); return; } S.coins -= pr; S.sk[k] = lv + 1; save(); beep(520, 1100); try { fx('💪', 5); fx('✨', 4); } catch (e) {} toast('อัปสกิลเป็น Lv.' + (lv + 1) + ' 💪'); render(); try { mkDraw(true); } catch (e) {} return; }
        const op = ARENA.filter(function (a) { return a[0] === id; })[0]; if (!op) return; const d = new Date().toDateString(); S.arena = S.arena && S.arena.d === d ? S.arena : { d: d, n: 0 };
        if (S.arena.n >= 6) { toast('วันนี้ประลองครบ 6 ครั้งแล้ว พรุ่งนี้มาใหม่นะ'); return; } if (S.health < 35) { toast('น้องเหนื่อย/เจ็บอยู่ (HP ต่ำกว่า 35) พักหรือใช้ยาก่อน'); return; }
        const my = myPow(), t = totalStats(); const pw = 1 / (1 + Math.exp((op[3] - my) / 6)) + t.luk * 0.004; const win = Math.random() < Math.min(0.95, pw); S.arena.n++;
        const dmgBase = op[5] * (win ? 1 : 1.8) * (1 - Math.min(0.5, t.def * 0.04)); const dmg = Math.max(3, Math.round(dmgBase)); S.health = Math.max(3, S.health - dmg);
        let log = ''; const em = win ? ['💥', '🥊', '⚡'] : ['😵', '💢', '🩹']; for (let i = 1; i <= 3; i++) log += '<div style="margin:2px 0">ยกที่ ' + i + ' ' + em[(i + (win ? 0 : 1)) % 3] + ' ' + (win ? pick(['ตีสวนเข้าเป้า!', 'หลบแล้วจิกเต็มแรง!', 'ปีกปัดป้องไว้ได้!']) : pick(['โดนสวนเต็มๆ', 'เสียหลักไปนิด', 'ยังสู้ต่อ…'])) + '</div>';
        if (win) { S.coins = (S.coins || 0) + op[4]; S.mood = clamp(S.mood + 6); addBond(1); } else { S.mood = clamp(S.mood - 8); }
        save(); render(); try { mkDraw(true); } catch (e) {} beep(win ? 700 : 200, win ? 1100 : 120);
        window.rwMagic && window.rwMagic.open({ title: (win ? '🏆 ชนะ! ' : '😵 แพ้… ') + op[1] + ' ' + op[2], color: win ? '#fbbf24' : '#94a3b8', html: '<div style="text-align:center;font-size:13px;line-height:1.7"><div style="font-size:44px">' + (win ? '🏆' : '🩹') + '</div>' + log + '<div style="margin-top:8px;color:#fde68a;font-weight:800">' + (win ? '+' + op[4] + ' RW' : 'ไม่ได้รางวัล') + ' • HP −' + dmg + '</div><div style="font-size:11px;color:#94a3b8">พลังเรา ' + my + ' vs คู่ต่อสู้ ' + op[3] + ' • วันนี้ประลอง ' + S.arena.n + '/6</div></div>', footer: '<button type="button" class="rw-slime" data-mg="x">ปิด</button>' });
      }
'''
rep("      function totalStats() { const t = { atk: 0, def: 0, cha: 0, luk: 0 }; if (!S || !S.eq) return t;","      function totalStats() { const t = { atk: 0, def: 0, cha: 0, luk: 0 }; if (!S || !S.eq) return t; rfBonus(t);")
# insert rf helper block before statOf
rep("      function statOf(it) {\n", rf + "      function statOf(it) {\n")
# decoFor overlay
rep("if (sk0 && sk0.sp) h += '<span style=\"top:-6px;left:74%;font-size:20px;filter:drop-shadow(0 0 6px ' + sk0.col + ')\">' + sk0.ic + '</span>';","if (sk0 && sk0.sp) h += '<span style=\"top:-6px;left:74%;font-size:20px;filter:drop-shadow(0 0 6px ' + sk0.col + ')\">' + sk0.ic + '</span>'; if (sk0 && sk0.rf) { const q = sk0.rf; h += '<span style=\"left:0;top:0;width:100%;height:100%\"><svg viewBox=\"0 0 92 104\" width=\"100%\" height=\"100%\" style=\"overflow:visible\"><g opacity=\".95\"><path d=\"M70 66 C86 62 98 46 96 24 C90 40 82 46 72 50Z\" fill=\"' + q.t[0] + '\"/><path d=\"M70 70 C90 70 104 58 106 38 C98 52 88 58 72 58Z\" fill=\"' + q.t[1] + '\"/><path d=\"M68 76 C86 80 102 72 108 56 C98 66 86 68 70 66Z\" fill=\"' + q.t[2] + '\"/></g><path d=\"M36 16 C34 6 40 2 43 9 C44 1 50 1 51 9 C54 3 60 6 56 16Z\" fill=\"' + q.c + '\"/><path d=\"M42 52 L50 52 L46 60Z\" fill=\"' + q.b + '\"/><path d=\"M44 59 C40 66 52 66 48 59Z\" fill=\"' + q.c + '\"/></svg></span>'; }",2)
# mkUse buff
rep("        if (it.g === 'treat') { S.food = clamp(S.food + it.f); S.mood","        if (it.bf) { applyBuff(it); S.naughty = false; }\n        else if (it.g === 'treat') { S.food = clamp(S.food + it.f); S.mood")
# market tab + section + handler
rep("['tool', '🏷️ พิเศษ'], ['clinic', '🏥 โรงหมอ']].map(","['tool', '🏷️ พิเศษ'], ['dojo', '🥊 สนามไก่ชน'], ['clinic', '🏥 โรงหมอ']].map(")
rep("          if (showC('clinic')) h += '<div class=\"mks\">🏥","""          if (showC('dojo')) { const roo = isRoo(); const t = totalStats(); h += '<div class="mks">🥊 สนามไก่ชน — ฝึกสกิล & ประลอง</div><div class="mkn" style="margin:4px 0">' + (roo ? '🐓 พลังสู้ตอนนี้ <b>' + myPow() + '</b> • ⚔️' + t.atk + ' 🛡️' + t.def + ' 🍀' + t.luk + ' 💖' + t.cha + ' • ประลองวันนี้ ' + ((S.arena && S.arena.d === new Date().toDateString()) ? S.arena.n : 0) + '/6' : '⚠️ ต้องใช้ไก่ชนเป็นตัวละครหลักก่อน (หมวด 🧬 ตัวละคร → ไก่โลก/ไก่ดาวต่างๆ)') + '</div><div class="mks" style="font-size:12px">💪 ฝึกสกิล (สูงสุด Lv.5)</div><div class="mkg">' + SKL.map(function (k) { const lv = (S.sk && S.sk[k[0]]) || 0; return cell({ id: 'sk_' + k[0], ic: k[1], n: k[2] + ' Lv.' + lv, d: k[3] }, lv >= 5 ? '<button type="button" class="g" disabled>สูงสุด ✓</button>' : '<button type="button" data-mk="dojo" data-id="sk_' + k[0] + '"><span class="rwc">RW</span> ' + (100 * (lv + 1) * (lv + 1) + 50) + '</button>'); }).join('') + '</div><div class="mks" style="font-size:12px">🏟️ สนามประลอง</div><div class="mkg">' + ARENA.map(function (a) { return cell({ id: a[0], ic: a[1], n: a[2], d: 'พลัง ' + a[3] + ' • รางวัล ' + a[4] + ' RW • HP −~' + a[5] }, '<button type="button" data-mk="dojo" data-id="' + a[0] + '">สู้!</button>'); }).join('') + '</div>'; }
          if (showC('clinic')) h += '<div class="mks">🏥""")
rep("          else if (k === 'svc') clinicSvc(id);","          else if (k === 'dojo') dojoSvc(id); else if (k === 'svc') clinicSvc(id);")
# fight integration
rep("const dmg = 8 + Math.floor(Math.random() * 12) + (theirs === 'feisty' ? 4 : 0); S.health","const dmg = Math.max(2, 8 + Math.floor(Math.random() * 12) + (theirs === 'feisty' ? 4 : 0) - Math.floor(totalStats().def * 0.8)); S.health")
rep("+ Math.min(.15, (S.bond || 0) / 1000); clearTimeout(PL.fightT);","+ Math.min(.15, (S.bond || 0) / 1000) + Math.min(.1, totalStats().cha * 0.02); clearTimeout(PL.fightT);")
open(p,'w',encoding='utf8').write(s)
