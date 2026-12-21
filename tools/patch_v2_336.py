import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.335.0';","const APP_VERSION = '2.336.0';")
rep("{ v: '2.335.0'", "{ v: '2.336.0', date: '2026-12-21', pub: ['🍙 แก้ให้อาหารน้องไม่ได้: ตอนน้องซนก็ยังให้อาหารได้ (น้องจะกินแบบงอนๆ) และถ้าปันส่วนหมดจะหยิบอาหารที่ซื้อไว้ในกระเป๋ามาให้อัตโนมัติ', '⌛ ของกินมีวันหมดอายุ: อาหาร/ขนม/ยาเก็บได้จำกัดวัน หมดอายุแล้วจะหายไปจากกระเป๋า ดูวันหมดอายุได้ในกระเป๋าและหน้าข้อมูลของ', '📜 ประวัติของใช้ในหน้าสถานะน้อง: ซื้ออะไร ใช้กับอะไร หมดอายุหายไปเมื่อไหร่', '🎒 แตะของในกระเป๋าแล้วจะเห็นสรรพคุณ + ปุ่มใช้ (ไม่มีปุ่มซื้อแล้ว)', '🖼️ รูปในแชตแตะแล้วเปิดเป็นหน้าต่างป๊อปอัป ลากย้าย/ปรับขนาดได้ มีแอนิเมชันและเสียงเปิด-ปิด'], dev: ['feed(): naughty ไม่บล็อก (gain ครึ่ง), have=0 → feedAuto() mkUse อาหารที่อิ่มสุด; mkUse food ตอนซนไม่ return', 'S.lots{id:[ts]} FIFO + lotSweep(now) ใน tick (pad/trim ตาม inv, หมดอายุตาม shelfOf: food_basic 7, food 4, treat 7, med 30 วัน หรือ it.sh) + note แจ้ง', 'S.hist (60 รายการ) logH(buy/use/feed/exp) แสดงใน statusHtml <details>', 'mkPreview(id,bag): bag แสดงปุ่ม ใช้ แทน ซื้อ; mkInfo มีแถว เก็บได้/ชิ้นใกล้หมดอายุ; bag cell แสดงเวลาหมดอายุ', 'rwChatImg: capture click img ใน #dmMessagesList/#rwflBody → popup ลากหัว/มุมปรับขนาด/ดับเบิลแตะขยาย, WebAudio เสียงเปิด/ปิด/ขยายต่างกัน'], items: [] },\n      { v: '2.335.0'")

# ---- helpers before feed()
rep("      function feed() {\n        if (S.naughty) { bubble('ไม่เอา! ซนอยู่~ ขอขนมก่อน 😼', 2600); fx('💢', 2); beep(300, 200); return; }",
"""      /* v2.336 อายุของกิน + ประวัติของใช้ */
      function shelfOf(it) { if (!it) return 0; if (it.sh >= 0) return it.sh; if (it.id === 'food_basic') return 7; return it.g === 'food' ? 4 : it.g === 'treat' ? 7 : it.g === 'med' ? 30 : 0; }
      function logH(ev, id, n, x) { try { S.hist = Array.isArray(S.hist) ? S.hist : []; S.hist.push({ t: Date.now(), ev: ev, id: id, n: n || 1, x: String(x || '').slice(0, 90) }); if (S.hist.length > 60) S.hist.splice(0, S.hist.length - 60); } catch (e) {} }
      function lotSweep(now) {
        try {
          if (!S || !S.inv) return; S.lots = S.lots && typeof S.lots === 'object' ? S.lots : {};
          Object.keys(S.inv).forEach(function (k) {
            const it = MK_ALL[k] || (k === 'food_basic' ? { id: k, g: 'food', ic: '🍙', n: 'อาหารพื้นฐาน' } : null); const sl = shelfOf(it); if (!sl) { delete S.lots[k]; return; }
            const n = Math.max(0, S.inv[k] | 0); let L = Array.isArray(S.lots[k]) ? S.lots[k].filter(function (t) { return t > 0; }) : []; if (L.length > n) L = L.slice(L.length - n); while (L.length < n) L.push(now);
            let ex = 0; while (L.length && now - L[0] > sl * 86400000) { L.shift(); ex++; }
            if (ex) { S.inv[k] = n - ex; logH('exp', k, ex, 'หมดอายุ (เก็บได้ ' + sl + ' วัน) จึงหายไปจากกระเป๋า'); note('info', '⌛ ' + it.ic + ' ' + it.n + ' x' + ex + ' หมดอายุแล้ว หายไปจากกระเป๋า (ดูประวัติในสถานะน้อง)'); }
            if (L.length) S.lots[k] = L; else delete S.lots[k];
          });
        } catch (e) {}
      }
      function expLeft(k) { try { const L = S.lots && S.lots[k], sl = shelfOf(MK_ALL[k] || (k === 'food_basic' ? { id: k } : null)); if (!sl || !L || !L.length) return ''; const ms = L[0] + sl * 86400000 - Date.now(); if (ms <= 0) return 'หมดอายุแล้ว'; return ms > 86400000 ? 'อีก ' + Math.floor(ms / 86400000) + ' วัน ' + Math.floor(ms % 86400000 / 3600000) + ' ชม.' : 'อีก ' + Math.max(1, Math.floor(ms / 3600000)) + ' ชม.'; } catch (e) { return ''; } }
      function feedAuto() { const ks = Object.keys(S.inv || {}).filter(function (k) { const it = MK_ALL[k]; return it && it.g === 'food' && S.inv[k] > 0; }); if (!ks.length) return false; ks.sort(function (a, b) { const la = (S.lots && S.lots[a] && S.lots[a][0]) || 9e15, lb = (S.lots && S.lots[b] && S.lots[b][0]) || 9e15; return la - lb; }); mkUse(ks[0]); return true; }
      function feed() {
        const ng = !!S.naughty; if (ng) { bubble('ฮึ่ม... กินก็ได้ แต่ยังงอนอยู่นะ 😼', 2400); }""")
rep("        const have = (S.inv.food_basic || 0) + (S.ration || 0); if (have <= 0) { toast('อาหารหมดแล้ว รอปันส่วนพรุ่งนี้ หรือไปซื้อที่ตลาด 🛍️'); return; }",
"        const have = (S.inv.food_basic || 0) + (S.ration || 0); if (have <= 0) { if (feedAuto()) return; toast('อาหารหมดแล้ว รอปันส่วนพรุ่งนี้ หรือไปซื้อที่ตลาด 🛍️'); return; }")
rep("        if ((S.ration || 0) > 0) S.ration--; else S.inv.food_basic--;\n        S.food = clamp(S.food + PET_CFG.feedGain); S.mood = clamp(S.mood + 6);",
"        const fromR = (S.ration || 0) > 0; if (fromR) S.ration--; else S.inv.food_basic--;\n        logH('feed', 'food_basic', 1, (fromR ? 'ปันส่วนรายวัน' : 'อาหารพื้นฐานในกระเป๋า') + ' → ให้น้องกิน อิ่ม +' + Math.round(PET_CFG.feedGain * (ng ? 0.5 : 1)));\n        S.food = clamp(S.food + PET_CFG.feedGain * (ng ? 0.5 : 1)); S.mood = clamp(S.mood + (ng ? 2 : 6));")
# mkUse naughty food
rep("else if (it.g === 'food') { if (S.naughty && fav === 1) { bubble('ไม่เอาาา~ อยากกินขนม 😼', 2400); return; }",
"else if (it.g === 'food') { if (S.naughty && fav === 1) { bubble('กินก็ได้... แต่ยังงอนอยู่นะ 😼', 2400); }")
rep("        S.inv[id]--; act(); fx(it.ic, 4);",
"        S.inv[id]--; logH('use', id, 1, it.g === 'food' ? 'ให้น้องกิน → อิ่ม +' + it.f + (it.h ? ' สุขภาพ +' + it.h : '') : it.g === 'treat' ? 'ให้ขนมน้อง → อารมณ์/ความสนิทเพิ่ม' : it.g === 'med' ? 'ให้ยาน้อง → สุขภาพ +' + it.h : it.g === 'toy' ? 'เล่นกับน้อง → อารมณ์ +' + it.m : 'ใช้กับน้อง'); act(); fx(it.ic, 4);")
rep("        save(); beep(700, 1200); toast('ซื้อ ' + it.n + ' แล้ว ' + it.ic);",
"        if (cons) { S.lots = S.lots || {}; if (shelfOf(it)) { const L = Array.isArray(S.lots[id]) ? S.lots[id] : []; while (L.length < (S.inv[id] || 0) - 1) L.unshift(Date.now()); L.push(Date.now()); S.lots[id] = L; } logH('buy', id, 1, 'ซื้อจากตลาด RW ' + it.p + (shelfOf(it) ? ' • เก็บได้ ' + shelfOf(it) + ' วัน' : '')); }\n        save(); beep(700, 1200); toast('ซื้อ ' + it.n + ' แล้ว ' + it.ic);")
# tick sweep
rep("        if (deathCheck(now)) { save(); return; }\n", "        if (deathCheck(now)) { save(); return; }\n        lotSweep(now);\n")
# mkInfo shelf
rep("        h += R('ราคา', 'RW ' + it.p);", "        h += R('ราคา', 'RW ' + it.p);\n        if (shelfOf(it)) { h += R('⏳ เก็บได้', shelfOf(it) + ' วันหลังได้รับ', '#fde68a'); const el = S.inv && S.inv[it.id] > 0 ? expLeft(it.id) : ''; if (el) h += R('🕒 ชิ้นที่ใกล้หมดอายุ', el, '#fda4af'); h += '<div style=\"font-size:10.5px;color:#94a3b8;margin-top:3px\">หมดอายุแล้วของจะหายไปจากกระเป๋าเอง ใช้ชิ้นเก่าก่อนเสมอ ดูประวัติได้ที่ 🐾 สถานะน้อง</div>'; }")
# bag cell show expiry
rep("return cell(it, '<button type=\"button\" class=\"o\" data-mk=\"use\"", "const el = expLeft(k); return cell(el ? Object.assign({}, it, { d: '⏳ หมดอายุ' + el.replace('อีก', 'ใน') }) : it, '<button type=\"button\" class=\"o\" data-mk=\"use\"")
# preview bag mode
rep("if (ic) { mkPreview(ic.getAttribute('data-id')); }", "if (ic) { mkPreview(ic.getAttribute('data-id'), mkTab === 'bag'); }")
rep("if (k === 'pv') { mkPreview(id); return; }", "if (k === 'pv') { mkPreview(id, mkTab === 'bag'); return; }")
rep("      function mkPreview(id) {", "      function mkPreview(id, bag) {")
rep("+ mkInfo(it) + '<div class=\"pvb\"><button type=\"button\" data-pv=\"x\">ปิด</button>' + (own && !cons",
    "+ mkInfo(it) + '<div class=\"pvb\"><button type=\"button\" data-pv=\"x\">ปิด</button>' + (bag && cons ? ((S.inv[id] || 0) > 0 && it.g !== 'tool' ? '<button type=\"button\" class=\"p\" data-pv=\"use\">ใช้กับน้อง (x' + S.inv[id] + ')</button>' : '') : own && !cons")
rep("if (k === 'buy') { mkAsk(id, e); } else if (k === 'wear')", "if (k === 'use') { mkUse(id); w.classList.remove('on'); setTimeout(function () { w.remove(); }, 350); } else if (k === 'buy') { mkAsk(id, e); } else if (k === 'wear')")
# status history
rep("        return h;\n      }\n      let stWin = null;",
"""        try {
          const EVN = { buy: '🛒 ซื้อ', use: '✅ ใช้', feed: '🍙 ให้อาหาร', exp: '⌛ หมดอายุ' }; const HS = (Array.isArray(S.hist) ? S.hist : []).slice(-25).reverse();
          h += '<details style="margin-top:12px"><summary style="cursor:pointer;font-size:11px;letter-spacing:.06em;color:#94a3b8;font-weight:800">📜 ประวัติของใช้ (ซื้อ / ใช้กับอะไร / หมดอายุ)</summary>' + (HS.length ? HS.map(function (e) { const it = MK_ALL[e.id] || (e.id === 'food_basic' ? { ic: '🍙', n: 'อาหารพื้นฐาน' } : { ic: '📦', n: e.id }); return '<div style="font-size:11.5px;padding:6px 2px;border-bottom:1px solid rgba(255,255,255,.06)"><b style="color:' + (e.ev === 'exp' ? '#fda4af' : '#fde68a') + '">' + (EVN[e.ev] || e.ev) + '</b> ' + it.ic + ' ' + escapeHtml(String(it.n || '')) + ' x' + (e.n || 1) + ' <span style="color:#94a3b8;font-size:10.5px">• ' + new Date(e.t).toLocaleString('th-TH', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + '</span><br><span style="color:#cbd5e1">' + escapeHtml(e.x || '') + '</span></div>'; }).join('') : '<div style="font-size:11.5px;color:#94a3b8;padding:8px 2px">ยังไม่มีประวัติ</div>') + '</details>';
        } catch (e) {}
        return h;
      }
      let stWin = null;""")

# ---- chat image popup viewer (append before </body>)
JS = r"""
<script>
/* v2.336 rwChatImg: ดูรูปในแชตเป็นหน้าต่างป๊อปอัป ลากย้าย/ปรับขนาดได้ + แอนิเมชันและเสียงเปิด/ปิด */
(function () {
  let ac = null;
  function snd(kind) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ac = ac || new AC(); if (ac.state === 'suspended') ac.resume(); const t = ac.currentTime;
      const N = kind === 'open' ? [[660, 'triangle', 0], [990, 'triangle', .07], [1320, 'sine', .14]] : kind === 'close' ? [[880, 'sine', 0], [620, 'sine', .08], [440, 'sine', .16]] : [[740, 'square', 0], [1110, 'square', .05]];
      N.forEach(function (n) { const o = ac.createOscillator(), g = ac.createGain(); o.type = n[1]; o.frequency.value = n[0]; g.gain.setValueAtTime(0.0001, t + n[2]); g.gain.exponentialRampToValueAtTime(kind === 'max' ? 0.03 : 0.07, t + n[2] + .02); g.gain.exponentialRampToValueAtTime(0.0001, t + n[2] + .28); o.connect(g); g.connect(ac.destination); o.start(t + n[2]); o.stop(t + n[2] + .3); });
    } catch (e) {}
  }
  function css() {
    if (document.getElementById('rwCivCss')) return; const c = document.createElement('style'); c.id = 'rwCivCss';
    c.textContent = '#rwCiv{position:fixed;inset:0;z-index:9800;background:rgba(2,6,23,0);transition:background .3s}#rwCiv.on{background:rgba(2,6,23,.55);backdrop-filter:blur(3px)}'
      + '#rwCiv .w{position:absolute;display:flex;flex-direction:column;border-radius:20px;overflow:hidden;background:linear-gradient(170deg,#1e1b4b,#0f172a);border:1px solid rgba(165,180,252,.35);box-shadow:0 0 0 1px rgba(255,255,255,.05),0 20px 60px rgba(0,0,0,.6),0 0 40px rgba(139,92,246,.35);opacity:0;transform:scale(.6) rotate(-4deg);filter:blur(6px);transition:opacity .35s,transform .45s cubic-bezier(.2,1.3,.3,1),filter .35s}'
      + '#rwCiv.on .w{opacity:1;transform:none;filter:none}#rwCiv.out .w{opacity:0;transform:scale(.5) translateY(30px);filter:blur(8px);transition:opacity .3s,transform .32s ease-in,filter .3s}'
      + '#rwCiv .hd{display:flex;align-items:center;gap:6px;padding:8px 10px;cursor:grab;touch-action:none;user-select:none;color:#e2e8f0;font-size:12px;font-weight:800;background:rgba(255,255,255,.05)}#rwCiv .hd span{flex:1}#rwCiv .hd button{width:30px;height:30px;border-radius:10px;background:rgba(255,255,255,.1);color:#fff;font-size:14px}'
      + '#rwCiv .bd{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;background:#020617}#rwCiv .bd img{max-width:100%;max-height:100%;object-fit:contain;user-select:none;-webkit-user-drag:none}'
      + '#rwCiv .rz{position:absolute;right:0;bottom:0;width:28px;height:28px;cursor:nwse-resize;touch-action:none;background:linear-gradient(135deg,transparent 50%,rgba(165,180,252,.7) 50%);border-bottom-right-radius:20px}'
      + '#rwCiv .sp{position:absolute;pointer-events:none;font-size:14px;animation:rwCivSp .9s ease-out forwards}@keyframes rwCivSp{from{opacity:1;transform:translate(0,0) scale(.6)}to{opacity:0;transform:translate(var(--x),var(--y)) scale(1.2)}}';
    document.head.appendChild(c);
  }
  function open(src) {
    if (!src) return; css(); const old = document.getElementById('rwCiv'); if (old) old.remove();
    const vw = innerWidth, vh = innerHeight; let W = Math.min(vw - 24, 560), H = Math.min(vh - 120, 620); let X = (vw - W) / 2, Y = Math.max(12, (vh - H) / 2), max = false, sv = null;
    const v = document.createElement('div'); v.id = 'rwCiv';
    v.innerHTML = '<div class="w"><div class="hd"><span>🖼️ รูปภาพ • ลากเพื่อย้าย</span><button type="button" data-c="max" title="ขยาย/ย่อ">⤢</button><a data-c="dl" href="' + String(src).replace(/"/g, '&quot;') + '" target="_blank" rel="noopener" style="width:30px;height:30px;border-radius:10px;background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;text-decoration:none">⬇️</a><button type="button" data-c="x" title="ปิด">✕</button></div><div class="bd"><img alt=""></div><div class="rz" title="ลากเพื่อปรับขนาด"></div></div>';
    v.querySelector('img').src = src; document.body.appendChild(v);
    const w = v.querySelector('.w');
    const place = function () { W = Math.max(200, Math.min(W, innerWidth)); H = Math.max(180, Math.min(H, innerHeight)); X = Math.min(Math.max(X, -W + 80), innerWidth - 80); Y = Math.min(Math.max(Y, 0), innerHeight - 50); w.style.left = X + 'px'; w.style.top = Y + 'px'; w.style.width = W + 'px'; w.style.height = H + 'px'; };
    place(); snd('open');
    requestAnimationFrame(function () { requestAnimationFrame(function () { v.classList.add('on'); }); });
    for (let i = 0; i < 10; i++) { const s = document.createElement('i'); s.className = 'sp'; s.textContent = ['✨', '💫', '⭐'][i % 3]; const a = i / 10 * Math.PI * 2; s.style.cssText = 'left:' + (X + W / 2) + 'px;top:' + (Y + H / 2) + 'px;--x:' + Math.cos(a) * (W / 2 + 30) + 'px;--y:' + Math.sin(a) * (H / 2 + 30) + 'px'; v.appendChild(s); setTimeout(function () { s.remove(); }, 950); }
    let closing = false;
    const close = function () { if (closing) return; closing = true; snd('close'); v.classList.remove('on'); v.classList.add('out'); setTimeout(function () { v.remove(); }, 340); document.removeEventListener('keydown', kd); };
    const kd = function (e) { if (e.key === 'Escape') close(); }; document.addEventListener('keydown', kd);
    const toggleMax = function () { snd('max'); if (!max) { sv = [X, Y, W, H]; X = 0; Y = 0; W = innerWidth; H = innerHeight; } else { X = sv[0]; Y = sv[1]; W = sv[2]; H = sv[3]; } max = !max; w.style.transition = 'left .3s,top .3s,width .3s,height .3s,opacity .35s,transform .45s'; place(); setTimeout(function () { w.style.transition = ''; }, 320); };
    v.addEventListener('click', function (e) { if (e.target === v) { close(); return; } const b = e.target.closest('[data-c]'); if (!b) return; const k = b.getAttribute('data-c'); if (k === 'x') close(); else if (k === 'max') toggleMax(); });
    let lastTap = 0; v.querySelector('.bd').addEventListener('click', function () { const n = Date.now(); if (n - lastTap < 320) { toggleMax(); lastTap = 0; } else lastTap = n; });
    let dr = null;
    const down = function (mode) { return function (e) { if (mode === 'mv' && e.target.closest('[data-c]')) return; e.preventDefault(); dr = { m: mode, x: e.clientX, y: e.clientY, X: X, Y: Y, W: W, H: H }; max = false; try { e.target.setPointerCapture(e.pointerId); } catch (x) {} }; };
    v.querySelector('.hd').addEventListener('pointerdown', down('mv')); v.querySelector('.rz').addEventListener('pointerdown', down('rz'));
    v.addEventListener('pointermove', function (e) { if (!dr) return; const dx = e.clientX - dr.x, dy = e.clientY - dr.y; if (dr.m === 'mv') { X = dr.X + dx; Y = dr.Y + dy; } else { W = dr.W + dx; H = dr.H + dy; } place(); });
    const up = function () { dr = null; }; v.addEventListener('pointerup', up); v.addEventListener('pointercancel', up);
  }
  window.rwChatImg = open;
  document.addEventListener('click', function (e) {
    const im = e.target && e.target.closest ? e.target.closest('#dmMessagesList img, #rwflBody img') : null; if (!im) return;
    if (im.closest('a,button') || im.width < 40) return; const src = im.getAttribute('data-lightbox-src') || im.currentSrc || im.src; if (!src) return;
    e.stopImmediatePropagation(); e.preventDefault(); open(src);
  }, true);
})();
</script>
</body>"""
assert s.count('</body>')==1
s=s.replace('</body>', JS.lstrip('\n'),1)
open(path,'w',encoding='utf-8').write(s)
