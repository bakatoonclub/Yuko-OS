p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.315.0';","const APP_VERSION = '2.316.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.316.0', date: '2026-12-21', pub: ['🥚 มีของลับซ่อนอยู่ที่โลโก้ "RealWorld"! เมื่อโลโก้เรืองแสงเป็นออร่า = วันนี้ยังไม่ได้รับ ลองกดสองครั้งติดดู (มือถือ: แตะสองที) ของรางวัลจะเด้งลงมาให้กดเก็บ', 'รางวัลสุ่ม: แต้ม RW หรือไอเทมในตลาดสัตว์เลี้ยง และมีโอกาสน้อยมากที่จะแจ็กพอต 🎰 • รับได้วันละครั้ง ต้องล็อกอิน'], dev: ['module rwEgg: dblclick/double-pointerup (350ms) บน #sidebarPersonaName/#mobilePersonaName; ออร่า = class rw-egg-ready (เช็คทุก 4 วิ จาก localStorage rw_egg_<uid>=toDateString); สุ่มตอนกดเก็บ: jackpot 1% (500 RW + ไอเทมหายาก) / ไอเทม 35% / RW 15–40; เรียก window.rwPetCredit + window.rwPetGift(id,n) ใหม่ (ใส่กระเป๋าโดยไม่ติดเพดานช่อง)'], items: [] },
""")
rep("      window.rwPetCredit = function (n) {","""      window.rwPetGift = function (id, n) { try { const u = uid(); if (!u || !MK_ALL[id]) return false; if (!S || S.__id !== u) { S = load(); if (!S) return false; S.__id = u; delete S.__csync; cSig = impSig(S); setTimeout(cloudSync, 2500); } if (!S.inv) S.inv = {}; S.inv[id] = (S.inv[id] || 0) + Math.max(1, n | 0); save(); return true; } catch (e) { return false; } };
      window.rwPetCredit = function (n) {""")
mod = r'''
    // ===== v2.316 Easter Egg โลโก้ RealWorld: ออร่าเมื่อพร้อม • ดับเบิลคลิก/แตะสองที → ของรางวัลเด้งลงมา กดเก็บ • วันละครั้ง =====
    (function () {
      const SEL = '#sidebarPersonaName,#mobilePersonaName';
      function me() { try { const u = getCurrentUser(); return u && u.id ? u.id : ''; } catch (e) { return ''; } }
      function key() { return 'rw_egg_' + (me() || 'g'); }
      function ready() { if (!me()) return false; try { return localStorage.getItem(key()) !== new Date().toDateString(); } catch (e) { return false; } }
      const st = document.createElement('style'); st.id = 'rwEggCss';
      st.textContent = '@keyframes rwEggAura{0%,100%{filter:drop-shadow(0 0 4px rgba(255,214,102,.7)) drop-shadow(0 0 10px rgba(125,170,255,.6))}50%{filter:drop-shadow(0 0 10px rgba(255,214,102,1)) drop-shadow(0 0 24px rgba(236,120,255,.85))}}'
        + '.rw-egg-ready{animation:rwEggAura 2.2s ease-in-out infinite}'
        + '@keyframes rwEggFall{0%{transform:translate(-50%,-30px) scale(.4) rotate(-20deg);opacity:0}15%{opacity:1}60%{transform:translate(-50%,var(--fy)) scale(1) rotate(8deg)}75%{transform:translate(-50%,calc(var(--fy) - 34px)) rotate(-5deg)}90%{transform:translate(-50%,var(--fy)) rotate(2deg)}100%{transform:translate(-50%,var(--fy)) rotate(0)}}'
        + '@keyframes rwEggBob{0%,100%{margin-top:0}50%{margin-top:-8px}}'
        + '.rw-egg-box{position:fixed;z-index:9500;font-size:46px;line-height:1;cursor:pointer;animation:rwEggFall 1.1s cubic-bezier(.3,.7,.4,1) forwards;filter:drop-shadow(0 0 14px rgba(255,214,102,.95));user-select:none;-webkit-tap-highlight-color:transparent}'
        + '.rw-egg-box i{display:block;font-style:normal;animation:rwEggBob 1.2s ease-in-out 1.2s infinite}'
        + '.rw-egg-tip{position:fixed;z-index:9501;transform:translateX(-50%);font-size:12px;font-weight:700;color:#fff;background:rgba(15,23,42,.9);border:1px solid rgba(255,214,102,.6);border-radius:999px;padding:4px 12px;pointer-events:none;white-space:nowrap}'
        + '@keyframes rwEggPop{0%{transform:translate(-50%,-50%) scale(.3);opacity:1}100%{transform:translate(calc(-50% + var(--ex)),calc(-50% + var(--ey))) scale(1.1) rotate(var(--er));opacity:0}}'
        + '.rw-egg-p{position:fixed;z-index:9502;pointer-events:none;font-size:22px;animation:rwEggPop 1.2s ease-out forwards}';
      document.head.appendChild(st);
      function mark() { const on = ready(); document.querySelectorAll(SEL).forEach(function (e) { e.classList.toggle('rw-egg-ready', on); }); }
      setInterval(mark, 4000); setTimeout(mark, 1500);
      function burst(x, y, em, n) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, r = 50 + Math.random() * 110, p = document.createElement('div'); p.className = 'rw-egg-p'; p.textContent = em[i % em.length]; p.style.left = x + 'px'; p.style.top = y + 'px'; p.style.setProperty('--ex', Math.cos(a) * r + 'px'); p.style.setProperty('--ey', Math.sin(a) * r + 'px'); p.style.setProperty('--er', (Math.random() * 360 - 180) + 'deg'); document.body.appendChild(p); setTimeout(function () { p.remove(); }, 1300); } }
      function squish(el) { el.classList.remove('rw-squish'); void el.offsetWidth; el.classList.add('rw-squish'); setTimeout(function () { el.classList.remove('rw-squish'); }, 600); }
      function roll() {
        const r = Math.random();
        if (r < .01) return { j: 1, rw: 500, items: ['rm_recover', 'rb_ginseng'], t: '🎰 แจ็กพอต!! ได้ 500 RW + ยาฟื้นพลัง + ชาโสม' };
        if (r < .36) { const pool = ['rb_egg', 'rb_corn', 'rb_honey', 'rb_ginseng', 'rm_aloe', 'rm_wound', 'rf_paddy'].filter(function (k) { return true; }); return { items: [pool[Math.floor(Math.random() * pool.length)]], pick: 1 }; }
        const rw = 15 + Math.floor(Math.random() * 26); return { rw: rw, t: '🪙 ได้ ' + rw + ' RW' };
      }
      function collect(box) {
        if (!ready()) { box.remove(); return; }
        const x = box.getBoundingClientRect().left + 23, y = box.getBoundingClientRect().top + 23, g = roll(); let msg = g.t || '';
        let ok = true;
        if (g.rw) ok = (window.rwPetCredit ? window.rwPetCredit(g.rw) : false) && ok;
        if (g.items) { const got = []; g.items.forEach(function (id) { if (window.rwPetGift && window.rwPetGift(id, 1)) { got.push(id); } }); if (g.pick) { if (got.length) { const mk = window.rwPetItem ? window.rwPetItem(got[0]) : null; msg = '🎁 ได้ไอเทม: ' + (mk ? mk.ic + ' ' + mk.n : got[0]) + ' (ดูในกระเป๋าสัตว์เลี้ยง)'; } else { ok = window.rwPetCredit ? window.rwPetCredit(25) : false; msg = '🪙 ได้ 25 RW'; } } }
        if (!ok) { box.remove(); try { showToast('เก็บไม่สำเร็จ ลองใหม่อีกครั้งนะ'); } catch (e) {} return; }
        try { localStorage.setItem(key(), new Date().toDateString()); } catch (e) {}
        box.remove(); document.querySelectorAll('.rw-egg-tip').forEach(function (t) { t.remove(); }); burst(x, y, g.j ? ['🎰', '💎', '✨', '🪙', '⭐'] : ['✨', '🪙', '⭐', '🎉'], g.j ? 26 : 14); mark();
        try { showToast(msg); } catch (e) {}
      }
      function drop(logo) {
        document.querySelectorAll('.rw-egg-box,.rw-egg-tip').forEach(function (e) { e.remove(); });
        const r = logo.getBoundingClientRect(), cx = r.left + r.width / 2, b = document.createElement('div'); b.className = 'rw-egg-box'; b.style.left = cx + 'px'; b.style.top = (r.bottom + 6) + 'px';
        b.style.setProperty('--fy', Math.min(window.innerHeight * .35, 260) + 'px'); b.innerHTML = '<i>🎁</i>'; document.body.appendChild(b);
        const tip = document.createElement('div'); tip.className = 'rw-egg-tip'; tip.textContent = 'แตะเพื่อเก็บ!'; tip.style.left = cx + 'px'; tip.style.top = (r.bottom + 6 + Math.min(window.innerHeight * .35, 260) + 56) + 'px'; setTimeout(function () { if (b.isConnected) document.body.appendChild(tip); }, 1000);
        b.addEventListener('click', function (e) { e.stopPropagation(); collect(b); tip.remove(); });
        setTimeout(function () { if (b.isConnected) { b.remove(); tip.remove(); } }, 60000);
      }
      function trigger(logo) {
        const r = logo.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; squish(logo);
        if (!me()) { burst(x, y, ['✨'], 6); try { showToast('ล็อกอินก่อนนะ แล้วโลโก้จะมีของลับให้ ✨'); } catch (e) {} return; }
        if (!ready()) { burst(x, y, ['💤', '✨'], 6); try { showToast('วันนี้รับของลับไปแล้ว พรุ่งนี้มาลองใหม่นะ 🌙'); } catch (e) {} return; }
        burst(x, y, ['✨', '⭐', '💫', '🎉'], 18); setTimeout(function () { drop(logo); }, 350);
      }
      document.addEventListener('dblclick', function (e) { const l = e.target.closest && e.target.closest(SEL); if (l) { e.preventDefault(); trigger(l); } }, true);
      let lt = 0, ll = null;
      document.addEventListener('pointerup', function (e) { if (e.pointerType === 'mouse') return; const l = e.target.closest && e.target.closest(SEL); if (!l) { lt = 0; return; } const n = Date.now(); if (ll === l && n - lt < 350) { lt = 0; trigger(l); } else { lt = n; ll = l; } }, true);
    })();
'''
rep("    // ===== v2.236.1 ปุ่ม ✕ โปรไฟล์สมาชิก", mod + "    // ===== v2.236.1 ปุ่ม ✕ โปรไฟล์สมาชิก")
# expose item lookup for message
rep("      window.rwPetGift = function (id, n) {","      window.rwPetItem = function (id) { return MK_ALL[id] || null; };\n      window.rwPetGift = function (id, n) {")
open(p,'w',encoding='utf8').write(s)
