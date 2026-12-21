p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.284.0';","const APP_VERSION = '2.285.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.285.0', date: '2026-12-21', how: ['แตะน้อง 1 ที = จิ้มตามปกติ • 2 ที = เปิดแชต • 3 ที = เปิดหน้าต่างสถานะของน้อง (เลเวล ความสนิท อายุ ของโปรด ค่าสถานะจากชุด ฯลฯ) และให้อาหาร/ยา/ของเล่นจากช่องเก็บของได้ทันที', 'แผงน้องมีแสงออร่ารอบหน้าต่างและมีแอนิเมชันตอนปิด'], pub: ['แตะน้อง 2 ทีแชต 3 ทีเมนูสถานะ + ให้อาหารจากกระเป๋าได้ทันที + ออร่ารอบแผง'], items: ['แตะน้อง 3 ทีเปิดสถานะ ให้อาหารจากกระเป๋าได้'] },\n")
# gestures
rep("if (d.long) return; if (d.mouse) { if (document.getElementById('rwPetPnl')) closePanel(); else openPanel(); } else poke(); });","if (d.long) return; tapN(); });")
rep("        el.addEventListener('dblclick', function (e) { e.preventDefault(); poke(); });\n","        el.addEventListener('dblclick', function (e) { e.preventDefault(); });\n")
rep("      function closePanel() { const p = document.getElementById('rwPetPnl'); if (p) p.remove(); }",
r"""      function closePanel() { const p = document.getElementById('rwPetPnl'); if (!p || p.classList.contains('cl')) return; p.classList.add('cl'); setTimeout(function () { if (p.parentNode) p.remove(); }, 230); }
      /* v2.285 แตะ 1 = จิ้ม • 2 = แชต • 3 = สถานะ */
      let tapC = 0, tapT = 0;
      function tapN() {
        const now = Date.now(); if (now - tapT > 380) tapC = 0; tapC++; tapT = now;
        if (tapC === 1) { poke(); return; }
        if (tapC === 2) { act(); tab = 'chat'; closePanel(); setTimeout(function () { panel(); }, 60); try { window.rwMagic && window.rwMagic.sfx.tap(); } catch (e) {} return; }
        if (tapC === 3) { tapC = 0; const p = document.getElementById('rwPetPnl'); if (p) p.remove(); statusWin(); }
      }
      function statusHtml() {
        const l = lvl(), have = (S.inv.food_basic || 0) + (S.ration || 0), md = S.sick ? 'sick' : curMood, st = totalStats();
        const age = Math.max(0, Math.floor((Date.now() - (S.born || Date.now())) / 86400000));
        const fv = S.fav && S.favKnown && S.favKnown[S.fav.f] ? MK_ALL[S.fav.f] : null;
        const chip = function (a, b) { return '<div style="flex:1 1 45%;min-width:0;padding:7px 9px;border-radius:12px;background:rgba(255,255,255,.07)"><div style="font-size:10px;color:#a5b4fc">' + a + '</div><div style="font-size:13px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + b + '</div></div>'; };
        let h = '<div data-stbox style="white-space:normal;line-height:1.4"><div style="font-size:12px;color:#fde68a;margin-bottom:4px">' + escapeHtml(LABEL[md] || '') + (S.naughty ? ' • ซนอยู่' : '') + '</div>' + bars();
        h += '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">' + chip('⭐ เลเวล', 'Lv.' + plvOf()) + chip('💞 ความสนิท', LVN[l]) + chip('📅 อยู่ด้วยกัน', age + ' วัน') + chip('🪙 RW', String(S.coins || 0)) + chip('🍽️ ของโปรด', fv ? fv.ic + ' ' + escapeHtml(fv.n) : 'ยังไม่รู้ (ลองให้หลายอย่าง)') + chip('🧩 ชุดที่ใส่', Object.keys(S.eq || {}).filter(function (k) { return S.eq[k]; }).length + ' ชิ้น') + '</div>';
        h += '<div style="display:flex;gap:6px;margin-top:8px">' + Object.keys(STN).map(function (a) { return '<div style="flex:1;text-align:center;padding:6px 2px;border-radius:12px;background:rgba(124,58,237,.25);font-size:11px">' + STN[a].split(' ')[0] + '<br><b style="font-size:14px">' + st[a] + '</b></div>'; }).join('') + '</div>';
        const ks = Object.keys(S.inv).filter(function (k) { return MK_ALL[k] && S.inv[k] > 0 && ['food', 'treat', 'med', 'toy'].indexOf(MK_ALL[k].g) >= 0; });
        h += '<div style="font-size:11px;letter-spacing:.08em;color:#94a3b8;margin:12px 2px 4px;font-weight:800">🎒 ช่องเก็บของ (แตะเพื่อให้น้อง)</div><div style="display:flex;flex-wrap:wrap;gap:6px">'
          + '<button type="button" class="rw-slime" data-st="feed" style="padding:7px 10px;border-radius:12px;background:rgba(251,191,36,.2);border:1px solid rgba(251,191,36,.5);font-size:12px;font-weight:700">🍙 ปันส่วน x' + have + '</button>'
          + ks.map(function (k) { const it = MK_ALL[k]; return '<button type="button" class="rw-slime" data-st="use" data-id="' + k + '" style="padding:7px 10px;border-radius:12px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);font-size:12px;font-weight:700">' + it.ic + ' ' + escapeHtml(it.n.slice(0, 10)) + ' x' + S.inv[k] + (FAVM(k) && S.favKnown && S.favKnown[k] ? ' 💖' : '') + '</button>'; }).join('') + '</div></div>';
        return h;
      }
      let stWin = null;
      function statusWin() {
        if (!S || !window.rwMagic) { openPanel(); return; } act();
        const foot = '<button type="button" class="rw-slime" data-st="chat">💬 แชต</button><button type="button" class="rw-slime" data-st="market">🛍️ ตลาด</button><button type="button" class="rw-slime" data-mg="x">ปิด</button>';
        stWin = window.rwMagic.open({ title: '🐾 ' + escapeHtml(S.name) + ' • สถานะ', color: '#fbbf24', html: statusHtml(), footer: foot, onClose: function () { stWin = null; }, onClick: function (e, close) {
          const b = e.target.closest && e.target.closest('[data-st]'); if (!b) return; const k = b.getAttribute('data-st');
          if (k === 'feed') feed(); else if (k === 'use') mkUse(b.getAttribute('data-id')); else if (k === 'chat') { close(); tab = 'chat'; setTimeout(panel, 500); return; } else if (k === 'market') { close(); setTimeout(openMarket, 450); return; }
          const bd = stWin && stWin.el.querySelector('.bdy'); if (bd) bd.innerHTML = statusHtml();
        } });
      }
      window.rwPetStatus = statusWin;""")
# css
rep("color:#fff;padding:14px;animation:rwpIn .25s both}","color:#fff;padding:14px;animation:rwpIn .25s both,rwpAu 3s ease-in-out .3s infinite}#rwPetPnl.cl{animation:rwpOut .23s both}@keyframes rwpAu{0%,100%{box-shadow:0 18px 50px rgba(0,0,0,.6),0 0 0 1.5px rgba(167,139,250,.55),0 0 28px rgba(167,139,250,.5)}50%{box-shadow:0 18px 50px rgba(0,0,0,.6),0 0 0 1.5px rgba(244,114,182,.7),0 0 40px rgba(244,114,182,.55)}}@keyframes rwpOut{to{opacity:0;transform:translateY(14px) scale(.88)}}")
open(p,'w',encoding='utf-8').write(s)
