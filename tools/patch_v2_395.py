import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.394.0';","const APP_VERSION = '2.395.0';")
rep("{ v: '2.394.0'", "{ v: '2.395.0', date: '2026-12-21', pub: ['🐾 โปรไฟล์น้อง: แท็บใหม่ “คอลเลกชัน” รวมสัตว์เลี้ยงทุกตัวที่ซื้อมา แตะตัวไหนก็เปลี่ยนมาโชว์ตัวนั้นทันที (เปลี่ยนฟรีไม่จำกัด) • แต่ละตัวมีของของตัวเอง: เสื้อผ้า/หน้า-ผม/หลัง + ของตกแต่ง 3 ช่อง + ช่องไอเท็มพก (บัฟ) 2 ช่อง — สลับตัวแล้วชุดและของตกแต่งของตัวนั้นกลับมาเอง', '🧩 ช่องข้างตัวน้อง: ซ้ายคือช่องสวมใส่ (หัว/หน้า/ชุด/หลัง) ขวาคือของตกแต่ง 3 ช่อง และช่องไอเท็มพก 2 ช่อง (ยาที่ใส่ไว้จะถูกจัดไว้ลำดับแรกในสนามฝึกซ้อม) แตะช่องเพื่อเลือกของ'], dev: ['pet IIFE: switchPet(id) เก็บ/คืนบันเดิลต่อสัตว์ใน S.eqBy[skin] = {eq, props, bf, scene}; ตลาด action skin เรียก switchPet (เลิกค่าเปลี่ยน 200 RW); pfSide() ช่องข้างเวที; tab pets; S.bf[2] ช่องพก; rwPetArena.info เรียงยา bf ก่อน', 'ยังไม่ครอบคลุม: ชื่อ/อายุ/ความสนิทยังใช้ร่วมกันทุกตัว; ช่อง “บัฟ” เป็นยา (group med) ก่อน — บัฟตามแผน PLAN_CATALOG_POWER มาทีหลัง'], items: [] },\n      { v: '2.394.0'")
rep("      function pfStage() {","""      (function () { if (document.getElementById('rwPfSdCss')) return; const c = document.createElement('style'); c.id = 'rwPfSdCss'; c.textContent = '#rwPf .sd{position:absolute;top:8px;z-index:4;display:flex;flex-direction:column;gap:4px}#rwPf .sd.l{left:8px}#rwPf .sd.r{right:8px}#rwPf .sd button{width:34px;height:34px;border-radius:11px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:15px;line-height:1;color:#fff;background:rgba(15,23,42,.55);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.28);box-shadow:0 4px 12px rgba(0,0,0,.35);transition:transform .15s,border-color .2s}#rwPf .sd button:hover{transform:scale(1.08);border-color:#c4b5fd}#rwPf .sd button.on{border-color:#a78bfa;box-shadow:0 0 14px rgba(167,139,250,.7)}#rwPf .sd button.em{opacity:.65}#rwPf .sd small{font-size:7px;opacity:.8;margin-top:0}#rwPf .pcol{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}#rwPf .pcol button{padding:10px 6px;border-radius:14px;color:#fff;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);font-size:11.5px;font-weight:700;position:relative}#rwPf .pcol button span{display:block;font-size:30px;line-height:1.1}#rwPf .pcol button.a{border-color:#a78bfa;background:rgba(139,92,246,.28)}#rwPf .pcol button i{position:absolute;right:6px;top:4px;font-style:normal;font-size:9px;padding:1px 6px;border-radius:99px;background:#a78bfa;color:#1e1b4b;font-weight:900}'; document.head.appendChild(c); })();
      /* v2.395 สลับสัตว์เลี้ยงโดยเก็บของของแต่ละตัวแยกกัน */
      function switchPet(id) {
        if (!S || !MK_ALL[id] || S.owned.indexOf(id) < 0 || S.skin === id) return false;
        S.eqBy = S.eqBy || {}; S.eqBy[S.skin] = { eq: Object.assign({}, S.eq), props: (S.props || []).slice(0, 3), bf: (S.bf || []).slice(0, 2), scene: S.scene || 'room' };
        const nb = S.eqBy[id] || {}; S.eq = Object.assign({ head: '', face: '', body: '', back: '' }, nb.eq || {}); S.props = (nb.props || []).slice(0, 3); S.bf = (nb.bf || []).slice(0, 2); S.scene = nb.scene || S.scene || 'room'; S.skin = id; S.skinPicks = (S.skinPicks || 0) + 1; save(); return true;
      }
      function pfSide() {
        const SL = [['head', '👒', 'หัว'], ['face', '😎', 'หน้า'], ['body', '👕', 'ชุด'], ['back', '🪽', 'หลัง']];
        const L = SL.map(function (x) { const it = MK_ALL[S.eq[x[0]]]; return '<button type="button" data-pf="side" data-sl="' + x[0] + '" class="' + (it ? 'on' : 'em') + '" title="' + x[2] + '">' + (it ? it.ic : x[1]) + '<small>' + x[2] + '</small></button>'; }).join('');
        const pr = (S.props || []).filter(function (id) { return MK_ALL[id]; }); let R = '';
        for (let i = 0; i < 3; i++) { const it = MK_ALL[pr[i]]; R += '<button type="button" data-pf="side" data-sl="deco" class="' + (it ? 'on' : 'em') + '" title="ของตกแต่ง">' + (it ? it.ic : '🪴') + '<small>ตกแต่ง</small></button>'; }
        for (let i = 0; i < 2; i++) { const it = MK_ALL[(S.bf || [])[i]]; R += '<button type="button" data-pf="side" data-sl="bf' + i + '" class="' + (it ? 'on' : 'em') + '" title="ไอเท็มพก (บัฟ)">' + (it ? it.ic : '🧪') + '<small>บัฟ</small></button>'; }
        return '<div class="sd l">' + L + '</div><div class="sd r">' + R + '</div>';
      }
      function pfStage() {""")
rep("          + '<div class=\"mb\">' + LABEL[m] + '</div><div class=\"zb\">","          + pfSide() + '<div class=\"mb\">' + LABEL[m] + '</div><div class=\"zb\">")
rep("<button type=\"button\" data-pf=\"tab\" data-t=\"scene\">","<button type=\"button\" data-pf=\"tab\" data-t=\"pets\">🐾 คอลเลกชัน</button><button type=\"button\" data-pf=\"tab\" data-t=\"scene\">")
# pfBody: pets tab + bf chooser
rep("        } else if (pfTab === 'item') {\n          const SL = [['head', '👒', 'ศีรษะ']","""        } else if (pfTab === 'pets') {
          const own = MK.chr.filter(function (c) { return S.owned.indexOf(c.id) >= 0; });
          h += '<div style="font-size:12px;color:#a5b4fc;margin:2px 2px 8px">คอลเลกชันสัตว์เลี้ยงของคุณ ' + own.length + '/' + MK.chr.length + ' • แตะเพื่อเปลี่ยนมาโชว์ตัวนั้น (ของที่สวมแยกกันทุกตัว)</div><div class="pcol">' + own.map(function (c) { return '<button type="button" class="' + (S.skin === c.id ? 'a' : '') + '" data-pf="usepet" data-id="' + c.id + '">' + (S.skin === c.id ? '<i>ใช้อยู่</i>' : '') + '<span>' + c.ic + '</span>' + escapeHtml(String(c.n).slice(0, 14)) + '</button>'; }).join('') + '</div>';
          h += '<button type="button" data-pf="mk" style="width:100%;margin-top:14px;padding:10px;border-radius:14px;background:linear-gradient(135deg,#f59e0b,#ec4899);font-weight:800;color:#fff">🛍️ หาสัตว์เลี้ยงตัวใหม่ที่ตลาด</button>';
        } else if (pfTab === 'item' && /^bf[01]$/.test(pfSlot)) {
          const bi = +pfSlot.slice(2), cur = MK_ALL[(S.bf || [])[bi]], meds = Object.keys(S.inv || {}).filter(function (k) { return MK_ALL[k] && MK_ALL[k].g === 'med' && S.inv[k] > 0; });
          h += '<div style="font-size:12px;color:#a5b4fc;margin:2px 2px 8px">🧪 ช่องไอเท็มพก ' + (bi + 1) + ' — ยาที่ใส่ไว้จะถูกจัดไว้ลำดับแรกตอนเข้าสนามฝึกซ้อม' + (cur ? ' • ตอนนี้: ' + cur.ic + ' ' + escapeHtml(cur.n) : '') + '</div><div class="ch">' + (meds.length ? meds.map(function (k) { return '<button type="button" class="' + ((S.bf || [])[bi] === k ? 'a' : '') + '" data-pf="bfset" data-i="' + bi + '" data-id="' + k + '">' + MK_ALL[k].ic + ' ' + escapeHtml(MK_ALL[k].n) + ' x' + S.inv[k] + '</button>'; }).join('') : '<div style="font-size:12px;color:#94a3b8">ยังไม่มียาในกระเป๋า ซื้อที่ตลาดได้</div>') + (cur ? '<button type="button" data-pf="bfset" data-i="' + bi + '" data-id="">ถอด</button>' : '') + '</div>';
        } else if (pfTab === 'item') {
          const SL = [['head', '👒', 'ศีรษะ']""")
# handlers
rep("          else if (k === 'mk') { closeProfile(); openMarket(); }\n        });","""          else if (k === 'usepet') { if (switchPet(id)) { render(); pfDraw(true); beep(520, 980); try { qAdd('outfit'); } catch (e) {} } }
          else if (k === 'side') { const sl = b.getAttribute('data-sl'); if (sl === 'deco') { pfTab = 'scene'; pfSlot = ''; } else { pfTab = 'item'; pfSlot = sl; } pfDraw(false); beep(500, 640); }
          else if (k === 'bfset') { const i = +b.getAttribute('data-i'); S.bf = (S.bf || []).slice(0, 2); S.bf[i] = id || ''; if (id) S.bf = S.bf.map(function (x, j) { return j !== i && x === id ? '' : x; }); save(); pfDraw(true); beep(600, 900); }
          else if (k === 'mk') { closeProfile(); openMarket(); }
        });""")
rep("if (!s0 || e.target.closest('.zb')) return;","if (!s0 || e.target.closest('.zb') || e.target.closest('.sd')) return;")
rep("if (e.target.closest('.st') && !e.target.closest('.zb')) { pfv.s","if (e.target.closest('.st') && !e.target.closest('.zb') && !e.target.closest('.sd')) { pfv.s")
rep("if ((S.skinPicks || 0) >= 2) { if ((S.coins || 0) < 200) { toast('เปลี่ยนตัวฟรีได้ครั้งเดียวแล้ว ครั้งต่อไป 200 RW ค่ะ'); return; } S.coins -= 200; } S.skinPicks = (S.skinPicks || 0) + 1; S.skin = id; save();","switchPet(id); save();")
rep("}).sort(function (a, c) { return c.h - a.h; });","}).sort(function (a, c) { const A = (S.bf || []).indexOf(a.id) >= 0 ? 1 : 0, B = (S.bf || []).indexOf(c.id) >= 0 ? 1 : 0; return B - A || c.h - a.h; });")
open(path,'w',encoding='utf-8').write(s)
