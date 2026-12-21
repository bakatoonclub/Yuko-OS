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
rep("const APP_VERSION = '2.356.0';","const APP_VERSION = '2.357.0';")
rep("{ v: '2.356.0'", "{ v: '2.357.0', date: '2026-12-21', pub: ['⚡ Quick Play (ใหม่!): ในสนามฝึกซ้อมมีปุ่ม “⚡ Quick Play” ระบบค้นหาคู่ต่อสู้ ถ้าไม่พบใครจะจับคู่กับ 🤖 บอทให้อัตโนมัติ — บอทปรับระดับตามเลเวลนักสู้ของเรา (ง่าย/ปกติ/ยาก) พลังใกล้เคียงเรา และมีตัวละครคนช่วยสู้แบบสุ่ม (หมอฟื้นเลือดตอนใกล้แพ้ / เชฟตีแรงขึ้น / ผู้พิทักษ์ทนขึ้น / นักพนันสุ่มคริ) ติดป้าย 🤖 บอท ชัดเจน','🪙 รางวัล Quick Play: ชนะ +12 RW แพ้ +3 RW และ EXP นักสู้ 40% นับ 5 รอบต่อวัน ไม่นับ Rank','⚔️ หลังส่งคำท้าแล้วไม่มีใครตอบภายใน 20 วินาที ปุ่มจะเปลี่ยนเป็น “⚡ ไม่มีคนตอบ? Quick Play กับบอท”'], dev: ['arena start(diff, opts{qp,bot,hpS}); QP perks med/chef/guard/gamb; finish({qp}) ใช้ S.qpD (5 รอบ/วัน) EXP×0.4 + coins; window.rwQuickPlay()','ยังเป็นการจับคู่กับบอทเท่านั้น (ยังไม่มีค้นหาผู้เล่นจริงแบบเรียลไทม์ — รอระบบ P2P)'], items: [] },\n      { v: '2.356.0'")
arep("function start(diff) {","function start(diff, opts) {")
arep("css(); close(true); const L = LV[diff] || LV.normal;","const QP = opts && opts.qp ? opts : null; css(); close(true); const L0 = LV[diff] || LV.normal; const L = QP ? Object.assign({}, L0, { hp: L0.hp * (QP.hpS || 1), dmg: L0.dmg * (QP.bot.perk === 'chef' ? 1.12 : 1) }) : L0;")
arep("ic: '🤖', nm: 'บอทฝึกซ้อม (' + L.n + ')' };","ic: QP ? QP.bot.ic : '🤖', nm: QP ? '🤖 บอท ' + QP.bot.nm + ' ' + QP.bot.tag + ' (' + L.n + ')' : 'บอทฝึกซ้อม (' + L.n + ')' };")
arep("const dm = Math.round(atkB * mult * me.buffM * (cr ? 1.7 : 1)","const dm = Math.round(atkB * mult * me.buffM * (QP && QP.bot.perk === 'guard' ? .85 : 1) * (cr ? 1.7 : 1)")
arep("const dm = Math.round(base * L.dmg * defF * (me.shT > 0 ? .4 : 1)","const dm = Math.round(base * L.dmg * defF * (QP && QP.bot.perk === 'gamb' && Math.random() < .15 ? 1.6 : 1) * (me.shT > 0 ? .4 : 1)")
arep("      if (bt.wind > 0) { bt.wind -= dt;","      if (QP && QP.bot.perk === 'med' && !bt.healed && bt.hp > 0 && bt.hp < bt.hpM * .35) { bt.healed = 1; const hh = Math.round(bt.hpM * .25); bt.hp = Math.min(bt.hpM, bt.hp + hh); pop(bt.x, bt.y - 50, '🧑‍⚕️ +' + hh, '#4ade80', true); burst(bt.x, bt.y, '#4ade80', 18); }\n      if (bt.wind > 0) { bt.wind -= dt;")
arep("window.rwPetArena.finish({ win: win, hits: S0.hits, dmg: S0.dmg })","window.rwPetArena.finish({ win: win, hits: S0.hits, dmg: S0.dmg, qp: !!QP })")
arep("(win ? 'ชนะการฝึกซ้อม!' : 'แพ้… ลองใหม่นะ')","(QP ? (win ? 'ชนะ Quick Play!' : 'แพ้บอท… ลองใหม่นะ') : (win ? 'ชนะการฝึกซ้อม!' : 'แพ้… ลองใหม่นะ'))")
arep("(r.hux ? R('🧑 EXP ตัวละครคน'","(r.qrw ? R('🪙 รางวัล Quick Play', '+' + r.qrw + ' RW') : (QP ? R('🪙 รางวัล', 'ครบโควตา 5 รอบวันนี้แล้ว') : '')) + (r.hux ? R('🧑 EXP ตัวละครคน'")
arep("if (k === 'again') { start(diff); return; }","if (k === 'again') { start(diff, opts); return; }")
# menu + quick play search
arep("ยาในกระเป๋าใช้ได้ 3 ครั้ง/รอบ</div><div style=\"display:flex","ยาในกระเป๋าใช้ได้ 3 ครั้ง/รอบ</div><button type=\"button\" class=\"rw-slime\" data-qp=\"1\" style=\"width:100%;padding:11px;border-radius:14px;font-weight:800;background:linear-gradient(90deg,#f59e0b,#ec4899);margin-top:4px\">⚡ Quick Play — ค้นหาคู่ต่อสู้ (ไม่พบ = บอท)</button><div style=\"display:flex")
arep("onClick: function (ev, c) { const b = ev.target.closest && ev.target.closest('[data-tr]'); if (!b) return;","onClick: function (ev, c) { const q = ev.target.closest && ev.target.closest('[data-qp]'); if (q) { c && c(); setTimeout(quick, 350); return; } const b = ev.target.closest && ev.target.closest('[data-tr]'); if (!b) return;")
arep("  window.rwArenaTrain = menu; window.rwArenaStart = start;","""  /* v2.357 Quick Play: ค้นหาคู่ → ไม่พบ = บอท */
  const BN = ['สายฟ้า', 'เงาจันทร์', 'ไฟป่า', 'พายุทราย', 'ดาวตก', 'หมอกควัน', 'มังกรน้อย', 'ซามูไร', 'เสือโคร่ง', 'อินทรีเหล็ก'], BI = ['🐺', '🦊', '🐯', '🐲', '🦅', '🐻', '🦁', '🐙', '🦈', '🦉'], BP = [['med', '🧑‍⚕️หมอ'], ['chef', '🧑‍🍳เชฟ'], ['guard', '🛡️ผู้พิทักษ์'], ['gamb', '🎲นักพนัน']];
  function quick() {
    const P0 = window.rwPetArena && window.rwPetArena.info(); if (!P0) { try { showToast('ต้องเปิดน้องก่อนนะ', 'info'); } catch (e) {} return; } if (P0.block) { try { showToast(P0.block, 'warn'); } catch (e) {} return; }
    if (!document.getElementById('rwQpCss')) { const c = document.createElement('style'); c.id = 'rwQpCss'; c.textContent = '.rwQp{text-align:center;padding:6px}.rwQp .rd{position:relative;width:110px;height:110px;margin:6px auto;border-radius:50%;border:2px solid rgba(251,191,36,.5);overflow:hidden;background:radial-gradient(circle,rgba(251,191,36,.12),transparent 70%)}.rwQp .rd:before{content:"";position:absolute;inset:0;background:conic-gradient(from 0deg,rgba(251,191,36,.7),transparent 35%);animation:rwQpSp 1.1s linear infinite}@keyframes rwQpSp{to{transform:rotate(360deg)}}.rwQp .rd span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:38px}@media(prefers-reduced-motion:reduce){.rwQp .rd:before{animation:none}}'; document.head.appendChild(c); }
    const tier = P0.blv <= 2 ? 'easy' : P0.blv <= 5 ? 'normal' : 'hard', pk = BP[Math.floor(Math.random() * BP.length)], bi = Math.floor(Math.random() * BN.length);
    const bot = { nm: BN[bi], ic: BI[Math.floor(Math.random() * BI.length)], perk: pk[0], tag: pk[1] }, opts = { qp: 1, bot: bot, hpS: .9 + Math.random() * .2 };
    let left = 8 + Math.floor(Math.random() * 7), tm = 0, closed = false; const h = function () { return '<div class="rwQp"><div class="rd"><span>⚡</span></div><div style="font-weight:800;font-size:15px" id="rwQpT">กำลังค้นหาคู่ต่อสู้… ' + left + ' วิ</div><div style="font-size:11.5px;color:#94a3b8;margin-top:6px;line-height:1.6">ถ้าไม่พบผู้เล่นที่พร้อมสู้ ระบบจะจับคู่กับ 🤖 บอทระดับใกล้เคียงให้อัตโนมัติ<br>รางวัล: ชนะ +12 RW แพ้ +3 RW (5 รอบ/วัน • ไม่นับ Rank)' + (P0.qtoday >= 5 ? '<br><span style="color:#fda4af">วันนี้รางวัลครบแล้ว เล่นได้แต่ไม่มีรางวัล</span>' : '') + '</div></div>'; };
    const w = window.rwMagic.open({ title: '⚡ Quick Play', color: '#f59e0b', html: h(), footer: '<button type="button" class="rw-slime" data-q="x">ยกเลิก</button>', onClick: function (ev, c) { if (ev.target.closest && ev.target.closest('[data-q="x"]')) { closed = true; clearInterval(tm); c && c(); } }, onClose: function () { closed = true; clearInterval(tm); } });
    tm = setInterval(function () { if (closed) { clearInterval(tm); return; } left--; const t = document.getElementById('rwQpT'); if (left > 0) { if (t) t.textContent = 'กำลังค้นหาคู่ต่อสู้… ' + left + ' วิ'; return; } clearInterval(tm); if (t) t.innerHTML = '🤖 ไม่พบผู้เล่น — จับคู่กับ <b>' + esc(bot.nm) + ' ' + esc(bot.tag) + '</b> (' + LV[tier].n + ')'; setTimeout(function () { if (closed) return; closed = true; try { w && w.close && w.close(); } catch (e) {} setTimeout(function () { start(tier, opts); }, 450); }, 1400); }, 1000);
  }
  window.rwQuickPlay = quick;
  window.rwArenaTrain = menu; window.rwArenaStart = start;""")
# index.html pet module
rep("let exp = 0, up = false;","let exp = 0, up = false, qrw = 0;")
rep("if (S.trD.n < 5) { S.trD.n++; exp = (r.win ? 30 : 10) + Math.min(20, Math.floor((r.hits || 0) / 3));","const TD = r.qp ? (S.qpD && S.qpD.d === d ? S.qpD : (S.qpD = { d: d, n: 0 })) : S.trD; if (TD.n < 5) { TD.n++; exp = Math.round(((r.win ? 30 : 10) + Math.min(20, Math.floor((r.hits || 0) / 3))) * (r.qp ? .4 : 1)); if (r.qp) { qrw = r.win ? 12 : 3; S.coins = (S.coins || 0) + qrw; }")
rep("return { exp: exp, lv: b.lv, up: up, hux: hux, hulv: hulv };","return { exp: exp, lv: b.lv, up: up, hux: hux, hulv: hulv, qrw: qrw };")
rep("today: td, block:","today: td, qtoday: (S.qpD && S.qpD.d === d ? S.qpD.n : 0), block:")
rep("b.textContent = '⏳ รอเจ้าของกดยอมรับ…'; toast('ส่งคำท้าแล้ว ⚔️ รอเจ้าของอีกฝั่งตอบรับนะ');","b.textContent = '⏳ รอเจ้าของกดยอมรับ…'; toast('ส่งคำท้าแล้ว ⚔️ รอเจ้าของอีกฝั่งตอบรับนะ'); setTimeout(function () { try { if (b.isConnected) { b.disabled = false; b.textContent = '⚡ ไม่มีคนตอบ? Quick Play กับบอท'; b.onclick = function () { plStop(); window.rwQuickPlay && window.rwQuickPlay(); }; } } catch (e) {} }, 20000);")
open(path,'w',encoding='utf-8').write(s); open(ap,'w',encoding='utf-8').write(a_)
