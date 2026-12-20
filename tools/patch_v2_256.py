p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
# decor items in market
rep("        chr: [","""        deco: [
          { id: 'd_plant', ic: '🪴', n: 'กระถางต้นไม้', p: 30 }, { id: 'd_candle', ic: '🕯️', n: 'เทียนหอม', p: 40 }, { id: 'd_balloon', ic: '🎈', n: 'ลูกโป่งลอย', p: 45 },
          { id: 'd_chair', ic: '🪑', n: 'เก้าอี้ไม้', p: 60 }, { id: 'd_rainbow', ic: '🌈', n: 'สายรุ้ง', p: 120 }, { id: 'd_fountain', ic: '⛲', n: 'น้ำพุ', p: 180 },
          { id: 'd_tent', ic: '⛺', n: 'เต็นท์ปิกนิก', p: 150 }, { id: 'd_lamp', ic: '🏮', n: 'โคมไฟ', p: 80 }, { id: 'd_star', ic: '🌟', n: 'ดาวประดับ', p: 100 }
        ],
        chr: [""")
rep("h += '<div class=\"mkn\">ซื้อของใช้ได้วันละ","h += '<div class=\"mks\">🪴 ของตกแต่งฉาก (เอาไปวางในโปรไฟล์น้อง)</div><div class=\"mkg\">' + MK.deco.map(function (it) { const own = S.owned.indexOf(it.id) >= 0; return cell(it, own ? '<button type=\"button\" class=\"g\" disabled>มีแล้ว ✓</button>' : '<button type=\"button\" data-mk=\"buy\" data-id=\"' + it.id + '\"><span class=\"rwc\">RW</span> ' + it.p + '</button>'); }).join('') + '</div>';\n          h += '<div class=\"mkn\">ซื้อของใช้ได้วันละ")
prof = r"""      /* ===== โปรไฟล์น้อง v2.256: หมุน/ซูมดูตัวละคร ท่าทางตามอารมณ์เรียลไทม์ เลือกฉาก/ของตกแต่ง สเตตัส และช่องไอเท็ม ===== */
      const SCENES = [
        { id: 'room', n: '🏠 ห้องนุ่ม', bg: 'linear-gradient(180deg,#312e81,#4c1d95 60%,#701a75)', fl: 'linear-gradient(#5b21b6,#3b0764)' },
        { id: 'park', n: '🌳 สวนสาธารณะ', bg: 'linear-gradient(180deg,#38bdf8,#bae6fd 55%,#86efac)', fl: 'linear-gradient(#4ade80,#15803d)' },
        { id: 'sea', n: '🌊 ชายทะเล', bg: 'linear-gradient(180deg,#0ea5e9,#67e8f9 50%,#fde68a)', fl: 'linear-gradient(#fcd34d,#f59e0b)' },
        { id: 'space', n: '🌌 อวกาศ', bg: 'radial-gradient(circle at 30% 20%,#4338ca,#0f172a 70%)', fl: 'linear-gradient(#1e1b4b,#020617)' },
        { id: 'sakura', n: '🌸 ซากุระ', bg: 'linear-gradient(180deg,#fbcfe8,#fce7f3 60%,#fde68a)', fl: 'linear-gradient(#f9a8d4,#ec4899)' }
      ];
      const POSE = { joy: 'pz-joy', happy: 'pz-happy', ok: 'pz-ok', sad: 'pz-sad', sulk: 'pz-sad', angry: 'pz-angry', sick: 'pz-sick', sleep: 'pz-sleep', eat: 'pz-joy' };
      let pfEl = null, pfT = 0, pfTab = 'info', pfSlot = '';
      function pfCss() {
        if (document.getElementById('rwPfCss')) return; const c = document.createElement('style'); c.id = 'rwPfCss';
        c.textContent = '#rwPf{position:fixed;inset:0;z-index:9300;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,23,0);backdrop-filter:blur(0);transition:background .35s,backdrop-filter .35s}#rwPf.on{background:rgba(2,6,23,.7);backdrop-filter:blur(8px)}' +
          '#rwPf .pc{width:min(520px,100%);max-height:calc(100dvh - var(--rw-top,56px) - 8px);display:flex;flex-direction:column;border-radius:26px 26px 0 0;background:#0f172a;border:1px solid rgba(165,180,252,.25);color:#e2e8f0;translate:0 100%;opacity:.4;transition:translate .5s cubic-bezier(.2,1.1,.3,1),opacity .35s;overflow:hidden}#rwPf.on .pc{translate:0 0;opacity:1}' +
          '@media(min-width:700px){#rwPf{align-items:center}#rwPf .pc{border-radius:26px}}' +
          '#rwPf .ph{display:flex;align-items:center;gap:8px;padding:12px 14px;flex:none}#rwPf .ph b{flex:1;font-size:16px;font-weight:900}#rwPf .px{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.08)}' +
          '#rwPf .st{position:relative;flex:none;height:min(44vh,330px);overflow:hidden;touch-action:none;cursor:grab;perspective:700px;user-select:none;-webkit-user-select:none}#rwPf .st:active{cursor:grabbing}' +
          '#rwPf .fl{position:absolute;left:-10%;right:-10%;bottom:0;height:30%;transform:rotateX(62deg);transform-origin:50% 100%}' +
          '#rwPf .pz{position:absolute;left:50%;top:50%;width:92px;height:104px;margin:-60px 0 0 -46px;transform-style:preserve-3d;will-change:transform}' +
          '#rwPf .pr{position:absolute;font-size:34px;filter:drop-shadow(0 4px 4px rgba(0,0,0,.4));animation:pfBob 3.4s ease-in-out infinite}@keyframes pfBob{50%{translate:0 -5px}}' +
          '#rwPf .rwpv{position:absolute!important;inset:0;width:92px!important;height:104px!important;transform-style:preserve-3d;animation:none}#rwPf .rwpv .bd{transform:translateZ(0)}#rwPf .rwpv .au,#rwPf .rwpv .rg{transform:translateZ(-30px)}#rwPf .rwdeco{transform:translateZ(22px)}' +
          '#rwPf .pzi{width:100%;height:100%;transform-style:preserve-3d}' +
          '#rwPf .pz-joy .pzi{animation:pfJoy .8s ease-in-out infinite}@keyframes pfJoy{50%{translate:0 -14px;scale:1.05}}' +
          '#rwPf .pz-happy .pzi{animation:pfJoy 1.6s ease-in-out infinite}#rwPf .pz-ok .pzi{animation:pfBr 3.2s ease-in-out infinite}@keyframes pfBr{50%{scale:1.03 .98}}' +
          '#rwPf .pz-sad .pzi{translate:0 8px;scale:1 .93;animation:pfBr 4s ease-in-out infinite}#rwPf .pz-angry .pzi{animation:pfAn .22s linear infinite}@keyframes pfAn{25%{translate:-3px 0}75%{translate:3px 0}}' +
          '#rwPf .pz-sick .pzi{animation:pfSk 1.4s ease-in-out infinite}@keyframes pfSk{50%{rotate:6deg}}#rwPf .pz-sleep .pzi{animation:pfSl 5s ease-in-out infinite}@keyframes pfSl{50%{rotate:-4deg;translate:0 4px}}' +
          '#rwPf .zb{position:absolute;right:10px;bottom:10px;display:flex;flex-direction:column;gap:6px}#rwPf .zb button{padding:6px 10px;border-radius:12px;background:rgba(15,23,42,.7);border:1px solid rgba(255,255,255,.2);font-size:12px;font-weight:700;color:#fff;transition:scale .2s}#rwPf .zb button:active{scale:.9}' +
          '#rwPf .mb{position:absolute;left:10px;bottom:10px;padding:5px 12px;border-radius:999px;background:rgba(15,23,42,.7);font-size:12px;font-weight:700;color:#fff}' +
          '#rwPf .pt{display:flex;gap:6px;padding:10px 14px 4px;flex:none}#rwPf .pt button{flex:1;padding:8px 0;border-radius:12px;background:rgba(255,255,255,.06);font-size:12.5px;font-weight:800;transition:background .25s,scale .2s}#rwPf .pt button.a{background:linear-gradient(135deg,#6366f1,#ec4899);color:#fff}#rwPf .pt button:active{scale:.94}' +
          '#rwPf .pb{overflow-y:auto;scroll-behavior:smooth;overscroll-behavior:contain;padding:8px 14px calc(18px + env(safe-area-inset-bottom));flex:1 1 auto;min-height:0}' +
          '#rwPf .sg{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:8px}#rwPf .sc{padding:10px;border-radius:14px;background:rgba(255,255,255,.06);font-size:12px;text-align:center}#rwPf .sc b{display:block;font-size:20px;color:#fde68a}' +
          '#rwPf .sl{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:8px}#rwPf .sl button{aspect-ratio:1;border-radius:16px;background:rgba(255,255,255,.07);border:1px dashed rgba(255,255,255,.25);font-size:26px;display:flex;flex-direction:column;align-items:center;justify-content:center;transition:scale .2s,border-color .2s}#rwPf .sl button small{font-size:10px;color:#94a3b8}#rwPf .sl button.a{border-color:#f472b6;scale:1.04}#rwPf .sl button:active{scale:.92}' +
          '#rwPf .ch{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}#rwPf .ch button{padding:8px 12px;border-radius:12px;background:rgba(255,255,255,.08);font-size:13px;transition:scale .2s,background .2s}#rwPf .ch button.a{background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff}#rwPf .ch button:active{scale:.92}' +
          '@media(prefers-reduced-motion:reduce){#rwPf .pzi,#rwPf .pr{animation:none!important}#rwPf .pc{transition:none}}';
        document.head.appendChild(c);
      }
      function pfDeco() { mkInit(); const pos = { head: 'top:-14px;left:50%;translate:-50% 0;font-size:30px', face: 'top:34px;left:50%;translate:-50% 0;font-size:26px', body: 'top:66px;left:50%;translate:-50% 0;font-size:26px', back: 'top:22px;left:50%;translate:-50% 0;font-size:62px;z-index:-1;opacity:.92' }; let h = ''; ['back', 'body', 'face', 'head'].forEach(function (sl) { const it = MK_ALL[S.eq[sl]]; if (!it) return; h += '<span style="position:absolute;line-height:1;' + pos[sl] + (it.big && sl === 'head' ? ';font-size:44px;top:-24px' : '') + '">' + it.ic + '</span>'; }); return h; }
      function pfStage() {
        mkInit(); const sc = SCENES.filter(function (x) { return x.id === (S.scene || 'room'); })[0] || SCENES[0]; const m = mood(); const sk = MK_ALL[S.skin] || MK.chr[0];
        const props = (S.props || []).filter(function (id) { return S.owned.indexOf(id) >= 0 && MK_ALL[id]; }).slice(0, 3); const px = ['6%', '78%', '40%'];
        return '<div class="st" style="background:' + sc.bg + '"><div class="fl" style="background:' + sc.fl + '"></div>'
          + props.map(function (id, i) { return '<span class="pr" style="left:' + px[i] + ';bottom:' + (i === 2 ? '6%' : '14%') + ';animation-delay:' + (i * 0.6) + 's">' + MK_ALL[id].ic + '</span>'; }).join('')
          + '<div class="pz ' + (POSE[m] || 'pz-ok') + '" id="rwPfPz"><div class="pzi"><div class="rwpv on" data-m="' + m + '" style="' + (sk.hue ? 'filter:hue-rotate(' + sk.hue + 'deg) saturate(' + (sk.sat || 1) + ') brightness(' + (sk.br || 1) + ')' : '') + '"><div class="au"></div><div class="rg"></div><div class="bed"></div><div class="bd">' + SVG + '</div><div class="rwdeco">' + pfDeco() + '</div></div></div></div>'
          + '<div class="mb">' + LABEL[m] + '</div><div class="zb"><button type="button" data-pf="zf">🔍 หน้า/ผม</button><button type="button" data-pf="zb">👕 ชุด</button><button type="button" data-pf="za">↺ ทั้งตัว</button></div></div>';
      }
      const pfv = { ry: 0, s: 1, x: 0, y: 0, vr: 0 };
      function pfApply() { const z = document.getElementById('rwPfPz'); if (z) z.style.transform = 'translate(' + pfv.x + 'px,' + pfv.y + 'px) scale(' + pfv.s + ') rotateY(' + pfv.ry + 'deg)'; }
      function pfBody() {
        mkInit(); const t = totalStats(), l = lvl(); let h = '';
        if (pfTab === 'info') {
          h += '<div style="display:flex;justify-content:space-between;align-items:center"><div style="font-weight:900;font-size:17px">' + escapeHtml(S.name) + '</div><div class="mkco" style="padding:4px 12px;border-radius:999px;background:rgba(251,191,36,.15);border:1px solid rgba(251,191,36,.4);font-weight:800;font-size:13px"><span class="rwc">RW</span> ' + (S.coins || 0) + '</div></div>';
          h += '<div style="font-size:12px;color:#a5b4fc;margin-top:2px">' + LVN[l] + ' • ' + LABEL[mood()] + (S.naughty ? ' • 😼 กำลังซน' : '') + '</div>' + bars();
          h += '<div class="sg"><div class="sc">⚔️ โจมตี<b>' + t.atk + '</b></div><div class="sc">🛡️ ป้องกัน<b>' + t.def + '</b></div><div class="sc">💖 เสน่ห์<b>' + t.cha + '</b></div><div class="sc">🍀 โชค<b>' + t.luk + '</b></div></div>';
          h += '<div style="font-size:11px;color:#64748b;margin-top:10px;text-align:center">สเตตัสมาจากของที่น้องสวมใส่ เท่ากันทุกคน ไม่มี pay-to-win</div>';
        } else if (pfTab === 'item') {
          const SL = [['head', '👒', 'ศีรษะ'], ['face', '😎', 'ใบหน้า'], ['body', '👕', 'ชุด'], ['back', '🪽', 'หลัง']];
          h += '<div class="sl">' + SL.map(function (x) { const it = MK_ALL[S.eq[x[0]]]; return '<button type="button" data-pf="slot" data-sl="' + x[0] + '" class="' + (pfSlot === x[0] ? 'a' : '') + '">' + (it ? it.ic : x[1]) + '<small>' + (it ? it.n.slice(0, 8) : x[2]) + '</small></button>'; }).join('') + '</div>';
          if (pfSlot) { const own = MK.cos.filter(function (it) { return it.s === pfSlot && S.owned.indexOf(it.id) >= 0; }); h += '<div class="ch">' + (own.length ? own.map(function (it) { return '<button type="button" class="' + (S.eq[pfSlot] === it.id ? 'a' : '') + '" data-pf="wear" data-id="' + it.id + '">' + it.ic + ' ' + it.n + ' <small style="opacity:.7">' + statTxt(statOf(it)) + '</small></button>'; }).join('') : '<div style="font-size:12px;color:#94a3b8">ยังไม่มีของช่องนี้ ไปซื้อที่ตลาดนะ</div>') + (S.eq[pfSlot] ? '<button type="button" data-pf="strip">ถอดออก</button>' : '') + '</div>'; }
          const ks = Object.keys(S.inv).filter(function (k) { return MK_ALL[k] && S.inv[k] > 0; });
          h += '<div style="font-size:11px;letter-spacing:.1em;color:#94a3b8;margin:14px 2px 4px;font-weight:800">🎒 ของใช้ (แตะเพื่อใช้กับน้อง)</div><div class="ch">' + (ks.length ? ks.map(function (k) { return '<button type="button" data-pf="use" data-id="' + k + '">' + MK_ALL[k].ic + ' x' + S.inv[k] + '</button>'; }).join('') : '<div style="font-size:12px;color:#94a3b8">กระเป๋าว่าง</div>') + '</div>';
          h += '<button type="button" data-pf="mk" style="width:100%;margin-top:14px;padding:10px;border-radius:14px;background:linear-gradient(135deg,#f59e0b,#ec4899);font-weight:800;color:#fff">🛍️ ไปตลาด</button>';
        } else {
          h += '<div style="font-size:11px;letter-spacing:.1em;color:#94a3b8;margin:4px 2px;font-weight:800">ฉาก</div><div class="ch">' + SCENES.map(function (x) { return '<button type="button" class="' + ((S.scene || 'room') === x.id ? 'a' : '') + '" data-pf="scene" data-id="' + x.id + '">' + x.n + '</button>'; }).join('') + '</div>';
          const dv = MK.deco.filter(function (it) { return S.owned.indexOf(it.id) >= 0; });
          h += '<div style="font-size:11px;letter-spacing:.1em;color:#94a3b8;margin:14px 2px 4px;font-weight:800">ของตกแต่งในฉาก (เลือกได้ 3 ชิ้น)</div><div class="ch">' + (dv.length ? dv.map(function (it) { return '<button type="button" class="' + ((S.props || []).indexOf(it.id) >= 0 ? 'a' : '') + '" data-pf="prop" data-id="' + it.id + '">' + it.ic + ' ' + it.n + '</button>'; }).join('') : '<div style="font-size:12px;color:#94a3b8">ยังไม่มีของตกแต่ง ซื้อได้ที่ตลาด</div>') + '</div>';
        }
        return h;
      }
      function pfDraw(full) {
        if (!pfEl) return; const pc = pfEl.querySelector('.pc');
        if (full) { const old = pfEl.querySelector('.st'); const nw = document.createElement('div'); nw.innerHTML = pfStage(); old.replaceWith(nw.firstChild); pfApply(); }
        pfEl.querySelectorAll('.pt button').forEach(function (b) { b.classList.toggle('a', b.getAttribute('data-t') === pfTab); });
        const pb = pfEl.querySelector('.pb'); const st = pb.scrollTop; pb.style.scrollBehavior = 'auto'; pb.innerHTML = pfBody(); pb.scrollTop = st; pb.style.scrollBehavior = '';
      }
      function pfMood() {
        if (!pfEl) return; const z = document.getElementById('rwPfPz'); if (!z) return; const m = mood();
        z.className = 'pz ' + (POSE[m] || 'pz-ok'); const v = z.querySelector('.rwpv'); if (v) v.setAttribute('data-m', m); const mb = pfEl.querySelector('.mb'); if (mb) mb.textContent = LABEL[m];
      }
      function openProfile() {
        if (!S) { try { tick(); } catch (e) {} } if (!S) { toast('ต้องเปิดน้องก่อนนะ (เมนู → เอฟเฟกต์ → สัตว์เลี้ยง)'); return; }
        ensureCss(); mkCss(); pfCss(); mkInit(); closeProfile(true); pfTab = 'info'; pfSlot = ''; pfv.ry = 0; pfv.s = 1; pfv.x = 0; pfv.y = 0; act();
        pfEl = document.createElement('div'); pfEl.id = 'rwPf';
        pfEl.innerHTML = '<div class="pc"><div class="ph"><b>🐾 โปรไฟล์น้อง</b><button type="button" class="px" data-pf="x">✕</button></div>' + pfStage() + '<div class="pt"><button type="button" data-pf="tab" data-t="info">📋 ข้อมูล</button><button type="button" data-pf="tab" data-t="item">🎒 ไอเท็ม</button><button type="button" data-pf="tab" data-t="scene">🏞️ ฉาก</button></div><div class="pb"></div></div>';
        document.body.appendChild(pfEl); pfDraw(false); pfApply();
        requestAnimationFrame(function () { requestAnimationFrame(function () { if (pfEl) pfEl.classList.add('on'); }); });
        clearInterval(pfT); pfT = setInterval(function () { try { pfMood(); if (pfTab === 'info') { const pb = pfEl && pfEl.querySelector('.pb'); if (pb && !pb.matches(':hover')) pfDraw(false); } } catch (e) {} }, 4000);
        let dn = null, inertia = 0;
        const st = function () { return pfEl && pfEl.querySelector('.st'); };
        pfEl.addEventListener('pointerdown', function (e) { const s0 = e.target.closest('.st'); if (!s0 || e.target.closest('.zb')) return; dn = { x: e.clientX, y: e.clientY, ry: pfv.ry, px: pfv.x, py: pfv.y }; cancelAnimationFrame(inertia); try { s0.setPointerCapture(e.pointerId); } catch (x) {} });
        pfEl.addEventListener('pointermove', function (e) { if (!dn) return; const dx = e.clientX - dn.x, dy = e.clientY - dn.y; if (pfv.s > 1.25) { pfv.x = dn.px + dx; pfv.y = dn.py + dy; } else { pfv.vr = dx * 0.6 + dn.ry - pfv.ry; pfv.ry = dn.ry + dx * 0.6; } pfApply(); });
        const up = function () { if (!dn) return; dn = null; if (pfv.s <= 1.25) { const spin = function () { if (!pfEl || dn || Math.abs(pfv.vr) < 0.3) return; pfv.ry += pfv.vr; pfv.vr *= 0.94; pfApply(); inertia = requestAnimationFrame(spin); }; spin(); } };
        pfEl.addEventListener('pointerup', up); pfEl.addEventListener('pointercancel', up);
        pfEl.addEventListener('wheel', function (e) { if (!e.target.closest('.st')) return; e.preventDefault(); pfv.s = Math.max(1, Math.min(3, pfv.s * (e.deltaY < 0 ? 1.12 : 0.89))); if (pfv.s <= 1.02) { pfv.x = 0; pfv.y = 0; } pfApply(); }, { passive: false });
        let pinch = null;
        pfEl.addEventListener('touchstart', function (e) { if (e.touches.length === 2 && e.target.closest('.st')) pinch = { d: Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY), s: pfv.s }; }, { passive: true });
        pfEl.addEventListener('touchmove', function (e) { if (pinch && e.touches.length === 2) { const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); pfv.s = Math.max(1, Math.min(3, pinch.s * d / pinch.d)); dn = null; pfApply(); } }, { passive: true });
        pfEl.addEventListener('touchend', function () { pinch = null; }, { passive: true });
        pfEl.addEventListener('click', function (e) {
          if (e.target === pfEl) { closeProfile(); return; } const b = e.target.closest('[data-pf]'); if (!b) return; const k = b.getAttribute('data-pf'), id = b.getAttribute('data-id');
          if (k === 'x') closeProfile(); else if (k === 'tab') { pfTab = b.getAttribute('data-t'); pfDraw(false); beep(500, 600); }
          else if (k === 'zf') { pfv.s = 2.4; pfv.x = 0; pfv.y = 70; pfApply(); } else if (k === 'zb') { pfv.s = 2; pfv.x = 0; pfv.y = -20; pfApply(); } else if (k === 'za') { pfv.s = 1; pfv.x = 0; pfv.y = 0; pfv.ry = 0; pfApply(); }
          else if (k === 'slot') { pfSlot = pfSlot === b.getAttribute('data-sl') ? '' : b.getAttribute('data-sl'); pfDraw(false); }
          else if (k === 'wear') { const it = MK_ALL[id]; if (it && S.owned.indexOf(id) >= 0) { S.eq[it.s] = id; save(); render(); pfDraw(true); beep(600, 900); } }
          else if (k === 'strip') { S.eq[pfSlot] = ''; save(); render(); pfDraw(true); }
          else if (k === 'use') { mkUse(id); pfDraw(true); }
          else if (k === 'scene') { S.scene = id; save(); pfDraw(true); beep(500, 800); }
          else if (k === 'prop') { S.props = S.props || []; const i = S.props.indexOf(id); if (i >= 0) S.props.splice(i, 1); else if (S.props.length < 3) S.props.push(id); else toast('วางได้ 3 ชิ้น ถอดอันอื่นก่อนนะ'); save(); pfDraw(true); }
          else if (k === 'mk') { closeProfile(); openMarket(); }
        });
      }
      function closeProfile(now) { clearInterval(pfT); if (!pfEl) return; const m = pfEl; pfEl = null; if (now) { m.remove(); return; } m.classList.remove('on'); setTimeout(function () { m.remove(); }, 450); }
      window.rwPetProfile = openProfile;
"""
rep("      function openPanel() { const wasAway", prof+"      function openPanel() { const wasAway")
# panel button
rep("""<button type="button" class="tb" data-pa="market">🛍️ ตลาด</button>""","""<button type="button" class="tb" data-pa="profile">🐾 โปรไฟล์</button><button type="button" class="tb" data-pa="market">🛍️ ตลาด</button>""")
rep("else if (k === 'market') openMarket();","else if (k === 'market') openMarket(); else if (k === 'profile') openProfile();")
# mood-based refresh when market closes? n/a. menu card
rep("      add(); const rm2 = renderMenuHub; renderMenuHub = function () { rm2(); try { add(); } catch (e) {} };\n      setTimeout(add, 1500);","""      function addPf() {
        const ref = document.querySelector('button[data-menu-go="invite"]'); if (!ref || document.getElementById('rwPfCard')) return;
        const c = document.createElement('button'); c.type = 'button'; c.id = 'rwPfCard'; c.className = ref.className; c.style.cssText = 'background:linear-gradient(135deg,rgba(99,102,241,.45),rgba(14,165,233,.4))';
        c.innerHTML = '<span style="font-size:24px;line-height:1">🐾</span><span class="block"><span class="block text-sm font-semibold text-white leading-tight">โปรไฟล์น้อง</span><span class="block text-[11px] text-sky-100/80 mt-0.5">หมุนดู • สเตตัส • ไอเท็ม</span></span>';
        c.addEventListener('click', function () { if (window.rwPetProfile) window.rwPetProfile(); }); ref.parentNode.appendChild(c);
      }
      add(); addPf(); const rm2 = renderMenuHub; renderMenuHub = function () { rm2(); try { add(); addPf(); } catch (e) {} };
      setTimeout(function () { add(); addPf(); }, 1500);""")
# online earning display + guide
rep("          h += '<div style=\"font-size:11px;color:#64748b;margin-top:10px;text-align:center\">สเตตัสมาจาก","          const E = earnDay(), nxt = Math.max(0, Math.ceil((600 - (E.sec || 0)) / 60)); h += '<div class=\"sc\" style=\"margin-top:8px;text-align:left\">⏱ ออนไลน์วันนี้ได้ <span class=\"rwc\">RW</span> <b style=\"display:inline;font-size:15px\">' + (E.online || 0) + '/30</b>' + ((E.online || 0) >= 30 ? ' (ครบเพดานวันนี้ 🎉)' : ' • อีกประมาณ ' + nxt + ' นาทีได้ +1') + '<div style=\"font-size:11px;color:#94a3b8;margin-top:4px\">อยู่ในแอปและใช้งานจริงทุก 10 นาที = +1 RW • เช็กอินรายวัน +5 • เล่นกับน้อง +1 • ดูแลครบ +3</div></div>';\n          h += '<div style=\"font-size:11px;color:#64748b;margin-top:10px;text-align:center\">สเตตัสมาจาก")
rep("        { id: 'view', ic: '🐾', t: 'ให้คนอื่นเห็นน้อง'","        { id: 'rw', ic: '🪙', t: 'หา RW ได้จากไหน', b: ['อยู่ในแอปและใช้งานจริง ทุก 10 นาที +1 RW (วันละไม่เกิน 30)', 'เช็กอินรายวัน +5 • เล่นกับน้อง +1 ต่อครั้ง (วันละไม่เกิน 10) • ดูแลครบ (ให้อาหาร+เล่น) +3', 'ยิ่งอยู่ในแอปนานยิ่งได้ RW ดูเวลาและยอดสะสมวันนี้ได้ที่ เมนู → โปรไฟล์น้อง', 'มีเพดานต่อวันเพื่อความยุติธรรมและกันบั๊ก RW ใช้ซื้อของในตลาดเท่านั้น'] },\n        { id: 'view', ic: '🐾', t: 'ให้คนอื่นเห็นน้อง'")
s=s.replace("const APP_VERSION = '2.255.2';","const APP_VERSION = '2.256.0';")
a="      { v: '2.255.2',"; assert s.count(a)==1
s=s.replace(a,"      { v: '2.256.0', date: '2026-12-20', how: ['เมนู → 🐾 โปรไฟล์น้อง: ลากหมุนดูรอบตัว บีบ/เลื่อนล้อเมาส์ซูมดูหน้า ผม และชุด น้องทำท่าตามอารมณ์ปัจจุบันแบบเรียลไทม์', 'แท็บข้อมูล: ความสนิท อารมณ์ สเตตัส | แท็บไอเท็ม: ช่องสวมใส่ 4 ช่อง + ของใช้ | แท็บฉาก: เลือกฉาก 5 แบบ และของตกแต่งในฉาก 3 ชิ้น', 'ตลาดมีของตกแต่งฉากเพิ่ม'], pub: ['เพิ่มโปรไฟล์น้องหมุน/ซูมดูได้ มีฉากและช่องไอเท็ม'], items: ['เพิ่มโปรไฟล์น้อง หมุนและซูมดูตัวละคร เปลี่ยนฉาก ใส่ไอเท็ม ดูสเตตัส'] },\n"+a)
open(p,'w',encoding='utf-8').write(s)
