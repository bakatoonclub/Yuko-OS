import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.343.0';","const APP_VERSION = '2.344.0';")
rep("{ v: '2.343.0'", "{ v: '2.344.0', date: '2026-12-21', pub: ['🩹 ท้าตีน้องที่ป่วย/บาดเจ็บ: ระบบบอกว่า “ยังไม่พร้อม อยู่ในระหว่างการรักษา” แล้วให้ส่งคำขอทิ้งไว้ก่อนได้', '⚔️ ฝั่งที่ถูกท้า: ถ้าน้องยังไม่พร้อม คำท้าจะไม่ถูกปฏิเสธอัตโนมัติแล้ว แต่เก็บไว้ในเมนู “⚔️ คำท้าที่รอ” (นาน 3 วัน) พอรักษาหายกด “พร้อมแล้ว! ยอมรับ” แล้วเลือกน้องที่จะออกสู้ได้'], dev: ['pushPub d2.inj=injLv() (กฎ pets เพิ่ม inj int 0–3; ถ้ากฎยังไม่อัปเดต fallback เดิม)','duelBtn: ถ้า PL.d.m==sick หรือ PL.d.inj>0 → ถามส่งคำขอทิ้งไว้','duelListen: not ready → popup เก็บไว้ก่อน (ไม่ decline); duelAccept(ref,g,id,close) แยกฟังก์ชัน + petPick (ช่อง 5 ตัว, ตอนนี้มี 1 ตัว อีก 4 ล็อกรอระบบหลายตัว)','window.rwDuelInbox + เมนู #rwDiCard; listener ยอมรับคำท้าอายุ ≤3 วัน'], items: [] },\n      { v: '2.343.0'")
rep("d2.skin = String(S.skin || '').slice(0, 24); d2.eq = {};","d2.skin = String(S.skin || '').slice(0, 24); d2.inj = injLv(); d2.eq = {};")
# challenger side
rep("if (S.health < 30) { toast('น้องเหนื่อยเกินไป (HP ต่ำ) พักก่อนนะ 😮‍💨'); return; }\n          const to = PL.cu,",
"""if (S.health < 30) { toast('น้องเหนื่อยเกินไป (HP ต่ำ) พักก่อนนะ 😮‍💨'); return; } if (injLv() >= 2) { toast('น้องเราบาดเจ็บอยู่ รักษาก่อนค่อยไปท้าตีนะ 🩹'); return; }
          if (PL.d && (PL.d.m === 'sick' || (PL.d.inj | 0) > 0) && !b.__ok) { try { window.rwMagic.open({ title: '🩹 น้องเขายังไม่พร้อม', color: '#f472b6', html: '<div style="text-align:center;padding:4px"><div style="font-size:44px">🏥</div><div style="font-weight:800;margin-top:6px">น้อง “' + dEsc(PL.d.name || '') + '” อยู่ในระหว่างการรักษา</div><div style="font-size:12.5px;color:#cbd5e1;margin-top:6px;line-height:1.6">ส่งคำท้าทิ้งไว้ก่อนได้ พอเจ้าของรักษาน้องหายแล้วจะกด “พร้อมแล้ว” เพื่อสู้กับเรา (คำท้าเก็บไว้ 3 วัน)</div></div>', footer: '<button type="button" class="rw-slime" data-dw="x">ไว้ก่อน</button><button type="button" class="rw-slime" data-dw="go">📨 ส่งคำขอไว้ก่อน</button>', onClick: function (ev, close) { const q = ev.target.closest && ev.target.closest('[data-dw]'); if (!q) return; close && close(); if (q.getAttribute('data-dw') === 'go') { b.__ok = 1; setTimeout(function () { b.onclick(); }, 250); } } }); } catch (e) {} return; }
          b.__ok = 0;
          const to = PL.cu,""")
# listener
rep("if (dDone().indexOf(id + g.ts) >= 0 || Date.now() - (g.ts || 0) > 864e5 || document.getElementById('rwDuelQ')) return;",
    "if (dDone().indexOf(id + g.ts) >= 0 || Date.now() - (g.ts || 0) > 3 * 864e5 || document.getElementById('rwDuelQ')) return; if (!duelReady()) { dMark(id + g.ts); try { window.rwMagic.open({ title: '⚔️ มีคนท้าตี (เก็บไว้ก่อน)', color: '#f472b6', html: '<div id=\"rwDuelQ\" style=\"text-align:center;padding:4px\"><div style=\"font-size:44px\">🩹</div><div style=\"font-weight:800;margin-top:6px\">' + dEsc(g.fn) + ' ส่งน้อง “' + dEsc(g.fname) + '” มาท้าตี</div><div style=\"font-size:12.5px;color:#cbd5e1;margin-top:6px;line-height:1.6\">น้อง “' + dEsc(S.name) + '” ยังไม่พร้อม อยู่ในระหว่างการรักษา คำท้าถูกเก็บไว้ที่เมนู ⚔️ คำท้าที่รอ (3 วัน) รักษาหายแล้วค่อยกดยอมรับนะ</div></div>', footer: '<button type=\"button\" class=\"rw-slime\" data-mg=\"x\">รับทราบ</button><button type=\"button\" class=\"rw-slime\" data-dq2=\"1\">⚔️ ดูคำท้าที่รอ</button>', onClick: function (ev, close) { if (ev.target.closest && ev.target.closest('[data-dq2]')) { close && close(); setTimeout(function () { window.rwDuelInbox(); }, 300); } } }); } catch (e) {} return; }")
rep("""              if (!S || S.dead || S.health < 30 || injLv() >= 2) { ref.update({ st: 'declined', ts2: Date.now() }).catch(function () {}); close && close(); toast('น้องยังไม่พร้อมสู้ (HP ต่ำ/บาดเจ็บ) ปฏิเสธให้แล้ว'); return; }
              const tp = Math.min(1000, mine), win = Math.random() < 1 / (1 + Math.exp(-(g.fp - tp) / 6)) ? 'from' : 'to';
              ref.update({ st: 'done', tp: tp, tname: String(S.name || '').slice(0, 30), win: win, ts2: Date.now() }).then(function () { close && close(); duelResult(win === 'to', S.name, g.fname, g.fn, tp, g.fp, g.from); }).catch(function () { toast('ตอบรับไม่สำเร็จ ลองใหม่อีกครั้ง'); });""",
"""              close && close(); setTimeout(function () { duelAccept(ref, g); }, 280);""")
# helpers before duelListen
rep("      let dUnsub = [], dUid = '';\n      function duelListen() {",
r"""      function duelReady() { return !!(S && !S.dead && !S.sick && S.health >= 30 && injLv() < 1); }
      function duelWhy() { return !S ? 'ยังไม่มีน้อง' : S.dead ? 'น้องจากไปแล้ว' : S.sick ? 'น้องป่วยอยู่ 🤒' : injLv() ? injName(injLv()) : S.health < 30 ? 'HP ต่ำกว่า 30' : ''; }
      /* เลือกน้องที่จะออกสู้: ช่อง 5 ตัว (ตอนนี้มีน้องหลัก 1 ตัว อีก 4 ช่องรอระบบเลี้ยงหลายตัว) */
      function petPick(cb) {
        const sk = MK_ALL[S.skin]; let h = '<div style="font-size:12px;color:#cbd5e1;margin-bottom:8px">เลือกน้อง 1 ตัวจากทีม (สูงสุด 5 ตัว) เพื่อออกสู้</div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">';
        h += '<button type="button" data-pk="0" style="padding:8px 2px;border-radius:14px;background:rgba(99,102,241,.3);border:2px solid #a5b4fc;font-size:11px;font-weight:700"><div style="font-size:26px">' + ((sk && sk.ic) || '🐾') + '</div>' + dEsc(String(S.name).slice(0, 8)) + '<div style="color:#fde68a">พลัง ' + myPow() + '</div></button>';
        for (let i = 1; i < 5; i++) h += '<div style="padding:8px 2px;border-radius:14px;background:rgba(255,255,255,.05);border:1px dashed rgba(255,255,255,.2);font-size:10.5px;color:#64748b;text-align:center"><div style="font-size:22px">🔒</div>ช่องว่าง</div>';
        h += '</div><div style="font-size:10.5px;color:#94a3b8;margin-top:8px">ช่องที่เหลือจะเปิดเมื่อมีระบบเลี้ยงน้องหลายตัว</div>';
        window.rwMagic.open({ title: '🐾 เลือกน้องออกสู้', color: '#a78bfa', html: h, onClick: function (ev, close) { const b = ev.target.closest && ev.target.closest('[data-pk]'); if (!b) return; close && close(); setTimeout(cb, 260); } });
      }
      function duelAccept(ref, g) {
        if (!duelReady()) { toast('น้องยังไม่พร้อม: ' + duelWhy() + ' — รักษาก่อนนะ'); return; }
        petPick(function () {
          const tp = Math.min(1000, myPow()), win = Math.random() < 1 / (1 + Math.exp(-(g.fp - tp) / 6)) ? 'from' : 'to';
          ref.update({ st: 'done', tp: tp, tname: String(S.name || '').slice(0, 30), win: win, ts2: Date.now() }).then(function () { duelResult(win === 'to', S.name, g.fname, g.fn, tp, g.fp, g.from); }).catch(function () { toast('ตอบรับไม่สำเร็จ (คำท้าอาจถูกยกเลิกแล้ว)'); });
        });
      }
      window.rwDuelInbox = async function () {
        const C = window.YukoCloud; if (!(C && C.ready && C.user && C.db && S)) { toast('ต้องล็อกอินก่อนนะ'); return; }
        let L = []; try { const sn = await C.db.collection('duels').where('to', '==', C.user.uid).where('st', '==', 'pending').get(); sn.forEach(function (d) { const g = d.data(); if (Date.now() - (g.ts || 0) <= 3 * 864e5) L.push({ id: d.id, g: g, ref: d.ref }); }); } catch (e) { toast('โหลดคำท้าไม่สำเร็จ'); return; }
        const rd = duelReady(); const h = (rd ? '' : '<div style="padding:8px 10px;border-radius:12px;background:rgba(244,63,94,.15);border:1px solid rgba(244,63,94,.4);font-size:12px;margin-bottom:8px">🩹 น้องยังไม่พร้อม: ' + dEsc(duelWhy()) + ' — รักษาให้หายก่อนถึงจะกดยอมรับได้</div>') + (L.length ? L.map(function (x, i) { const t = new Date(x.g.ts); return '<div style="padding:10px;border-radius:14px;background:rgba(255,255,255,.06);margin-bottom:8px"><div style="font-weight:800;font-size:13px">⚔️ ' + dEsc(x.g.fn) + ' • น้อง “' + dEsc(x.g.fname) + '” (พลัง ' + x.g.fp + ')</div><div style="font-size:11px;color:#94a3b8">ส่งเมื่อ ' + t.toLocaleDateString('th-TH', { day: 'numeric', month: 'short' }) + ' ' + String(t.getHours()).padStart(2, '0') + ':' + String(t.getMinutes()).padStart(2, '0') + ' น.</div><div style="display:flex;gap:8px;margin-top:8px"><button type="button" data-di="no" data-i="' + i + '" style="flex:1;padding:8px;border-radius:12px;background:rgba(255,255,255,.08);font-weight:700;font-size:12px">ปฏิเสธ</button><button type="button" data-di="ok" data-i="' + i + '" style="flex:1;padding:8px;border-radius:12px;font-weight:800;font-size:12px;' + (rd ? 'background:linear-gradient(90deg,#6366f1,#ec4899)' : 'background:rgba(255,255,255,.08);opacity:.5') + '">' + (rd ? '⚔️ พร้อมแล้ว! ยอมรับ' : '🩹 รอรักษาก่อน') + '</button></div></div>'; }).join('') : '<div style="text-align:center;color:#94a3b8;padding:20px 0">ยังไม่มีคำท้าที่รออยู่</div>');
        window.rwMagic.open({ title: '⚔️ คำท้าที่รอ', color: '#ec4899', html: '<div style="max-height:60vh;overflow:auto">' + h + '</div>', onClick: function (ev, close) { const b = ev.target.closest && ev.target.closest('[data-di]'); if (!b) return; const x = L[+b.getAttribute('data-i')]; if (!x) return; if (b.getAttribute('data-di') === 'no') { x.ref.update({ st: 'declined', ts2: Date.now() }).catch(function () {}); close && close(); toast('ปฏิเสธคำท้าแล้ว'); return; } if (!duelReady()) { toast('น้องยังไม่พร้อม: ' + duelWhy()); return; } close && close(); setTimeout(function () { duelAccept(x.ref, x.g); }, 280); } });
      };
      function diCard() {
        const ref = document.getElementById('rwVlCard'); if (!ref || document.getElementById('rwDiCard')) return;
        const b = document.createElement('button'); b.type = 'button'; b.id = 'rwDiCard'; b.className = ref.className;
        b.innerHTML = '<span style="font-size:22px;line-height:1">⚔️</span><span class="block"><span class="block text-sm font-semibold text-white leading-tight">คำท้าที่รอ</span><span class="block text-[11px] text-slate-400 leading-tight mt-0.5">รักษาหายแล้วกดยอมรับได้</span></span>';
        b.addEventListener('click', function () { window.rwDuelInbox(); }); ref.parentNode.insertBefore(b, ref.nextSibling);
      }
      setTimeout(function () { try { diCard(); const rm4 = renderMenuHub; renderMenuHub = function () { rm4(); try { diCard(); } catch (e) {} }; } catch (e) {} }, 0);
      let dUnsub = [], dUid = '';
      function duelListen() {""")
open(path,'w',encoding='utf-8').write(s)
