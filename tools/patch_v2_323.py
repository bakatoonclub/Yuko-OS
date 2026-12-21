p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.322.0';","const APP_VERSION = '2.323.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.323.0', date: '2026-12-21', pub: ['⚔️ ท้าตีแบบทางการ! ตอนไปเยี่ยมบ้านเพื่อน จะมีปุ่ม "⚔️ ท้าตี" ส่งคำท้าให้เจ้าของน้องอีกฝั่ง เขาจะเห็นป๊อปอัปให้ กดยอมรับ หรือ ปฏิเสธ ถ้ายอมรับ ระบบตัดสินจากพลังสู้ของน้องทั้งคู่ + โชค ทั้งสองฝ่ายเห็นผลทันที', 'ผู้ชนะได้ RW เล็กน้อย (วันละไม่เกิน 3 ครั้ง) + ความผูกพัน ผู้แพ้เสีย HP นิดหน่อย • ส่วนที่น้องเราไปตีน้องเขาเองตามอารมณ์ยังตีได้เลยไม่ต้องขออนุญาตเหมือนเดิม'], dev: ['คอลเลกชันใหม่ duels/{from_to}: create โดยผู้ท้า (st=pending), ผู้ถูกท้าอัปเดตเป็น declined|done (tp,tname,win,ts2) ครั้งเดียว, ทั้งสองฝ่ายอ่าน/ลบ; onSnapshot 2 ตัว (to==me&&pending → popup ตอบรับ, from==me → ผลลัพธ์) ; ผลคำนวณฝั่งผู้ถูกท้า logistic((fp-tp)/6); ใช้ซ้ำไม่ได้ผ่าน rw_duel_done; รางวัลจำกัด S.duelD{d,n}<=3; ต้องวางกฎ firestore.rules ใหม่'], items: [] },
""")
rep("          ensureCss(); plCss(); PL.d = d; PL.host = host;","          ensureCss(); plCss(); PL.d = d; PL.host = host; PL.cu = cloudUid;")
rep("function plStop() { PL.timers.forEach(clearTimeout);","function plStop() { try { const db0 = document.getElementById('rwPlDuel'); if (db0) db0.remove(); } catch (e) {} PL.timers.forEach(clearTimeout);")
rep("document.body.appendChild(w); PL.el2 = w;\n","document.body.appendChild(w); PL.el2 = w; try { duelBtn(); } catch (e) {}\n")
duel = r'''
      /* ===== v2.323 ท้าตีแบบทางการ: ท้า → เจ้าของอีกฝั่งกดยอมรับ → ตัดสินจากพลังสู้ ===== */
      const DDK = 'rw_duel_done';
      const dDone = function () { try { return JSON.parse(localStorage.getItem(DDK) || '[]'); } catch (e) { return []; } };
      const dMark = function (id) { try { const a = dDone(); a.push(id); localStorage.setItem(DDK, JSON.stringify(a.slice(-100))); } catch (e) {} };
      const dEsc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
      function dCu() { try { return window.YukoCloud.user.uid; } catch (e) { return ''; } }
      function duelBtn() {
        if (document.getElementById('rwPlDuel') || !PL.cu) return;
        if (!document.getElementById('rwDuelCss')) { const c = document.createElement('style'); c.id = 'rwDuelCss'; c.textContent = '#rwPlDuel{position:fixed;left:50%;bottom:calc(64px + env(safe-area-inset-bottom));translate:-50% 0;z-index:9410;padding:10px 20px;border-radius:999px;font-weight:800;font-size:14px;color:#fff;background:linear-gradient(135deg,#6366f1,#ec4899);box-shadow:0 8px 24px rgba(99,102,241,.55);border:1px solid rgba(255,255,255,.35)}#rwPlDuel:disabled{opacity:.65;background:#475569}'; document.head.appendChild(c); }
        const b = document.createElement('button'); b.id = 'rwPlDuel'; b.type = 'button'; b.textContent = '⚔️ ท้าตีแบบทางการ'; document.body.appendChild(b);
        b.onclick = async function () {
          const C = window.YukoCloud; if (!(C && C.ready && C.user && C.db)) { toast('ต้องล็อกอินก่อนนะ'); return; } if (!S || S.dead) { toast('น้องยังสู้ไม่ได้ตอนนี้'); return; } if (S.health < 30) { toast('น้องเหนื่อยเกินไป (HP ต่ำ) พักก่อนนะ 😮‍💨'); return; }
          const to = PL.cu, id = C.user.uid + '_' + to, ref = C.db.collection('duels').doc(id); b.disabled = true; b.textContent = '⏳ กำลังส่งคำท้า…';
          try {
            await ref.delete().catch(function () {}); const cu = getCurrentUser() || {};
            await ref.set({ from: C.user.uid, fn: String(cu.displayName || cu.username || 'ผู้เล่น').slice(0, 40), fname: String(S.name || 'น้อง').slice(0, 30), fp: Math.min(1000, myPow()), to: to, tn: String((PL.d && PL.d.name) || '').slice(0, 30), st: 'pending', ts: Date.now() });
            b.textContent = '⏳ รอเจ้าของกดยอมรับ…'; toast('ส่งคำท้าแล้ว ⚔️ รอเจ้าของอีกฝั่งตอบรับนะ');
          } catch (e) { b.disabled = false; b.textContent = '⚔️ ท้าตีแบบทางการ'; toast('ส่งคำท้าไม่สำเร็จ' + (e && e.code === 'permission-denied' ? ' (ต้องวางกฎ Firestore ใหม่)' : '')); }
        };
      }
      function duelApply(win, oppName) {
        if (!S) return { rw: 0, dmg: 0 }; const d = new Date().toDateString(); if (!S.duelD || S.duelD.d !== d) S.duelD = { d: d, n: 0 }; let rw = 0, dmg = 0;
        if (win) { if (S.duelD.n < 3) { rw = 20; S.duelD.n++; S.coins = (S.coins || 0) + rw; } S.bond = (S.bond || 0) + 2; S.mood = clamp((S.mood || 50) + 10); }
        else { dmg = Math.max(2, 6 + Math.floor(Math.random() * 9) - Math.floor(totalStats().def * .5)); S.health = Math.max(3, (S.health || 50) - dmg); S.mood = clamp((S.mood || 50) - 6); S.hurtAt = Date.now(); }
        save(); try { render(); } catch (e) {} return { rw: rw, dmg: dmg };
      }
      function duelResult(win, me, opp, oppName, mp, op) {
        const r = duelApply(win, oppName);
        try { window.rwMagic.open({ title: win ? '🏆 ชนะการท้าตี!' : '💥 แพ้การท้าตี', color: win ? '#fbbf24' : '#60a5fa', html: '<div style="text-align:center;padding:6px 4px"><div style="font-size:50px">' + (win ? '🏆' : '🤕') + '</div><div style="font-weight:800;font-size:16px;margin-top:8px">' + dEsc(me) + ' (พลัง ' + mp + ') vs ' + dEsc(opp) + ' (พลัง ' + op + ')</div><div style="margin-top:8px;font-size:13px;color:#cbd5e1">เจ้าของ ' + dEsc(oppName) + '</div><div style="margin-top:10px;font-size:14px;font-weight:700">' + (win ? '🪙 +' + r.rw + ' RW' + (r.rw ? '' : ' (ครบโควตารางวัลวันนี้แล้ว)') + ' • 💖 ผูกพัน +2' : '🩹 HP −' + r.dmg + ' ใช้ยาในกระเป๋าฟื้นฟูได้') + '</div></div>' }); } catch (e) { toast((win ? '🏆 ชนะ! ' : '💥 แพ้… ') + (win ? '+' + r.rw + ' RW' : 'HP −' + r.dmg)); }
      }
      let dUnsub = [], dUid = '';
      function duelListen() {
        const C = window.YukoCloud; if (!(C && C.ready && C.user && C.db && S)) return; if (dUid === C.user.uid) return; dUnsub.forEach(function (f) { try { f(); } catch (e) {} }); dUnsub = []; dUid = C.user.uid; const col = C.db.collection('duels'), me = C.user.uid;
        dUnsub.push(col.where('to', '==', me).where('st', '==', 'pending').onSnapshot(function (sn) {
          sn.docChanges().forEach(function (ch) {
            if (ch.type !== 'added') return; const g = ch.doc.data(), id = ch.doc.id; if (dDone().indexOf(id + g.ts) >= 0 || Date.now() - (g.ts || 0) > 864e5 || document.getElementById('rwDuelQ')) return;
            const mine = myPow(); try { window.rwMagic.open({ title: '⚔️ มีคนท้าตี!', color: '#ec4899', html: '<div id="rwDuelQ" style="text-align:center;padding:4px"><div style="font-size:46px">⚔️</div><div style="font-weight:800;font-size:16px;margin-top:8px">' + dEsc(g.fn) + ' ส่งน้อง “' + dEsc(g.fname) + '” มาท้าตีน้อง “' + dEsc(S.name) + '”</div><div style="margin-top:6px;font-size:12px;color:#94a3b8">พลังสู้ฝั่งเขา ' + g.fp + ' • ฝั่งเรา ' + mine + '</div><div style="display:flex;gap:10px;margin-top:16px"><button type="button" data-dq="no" style="flex:1;padding:12px;border-radius:14px;background:rgba(255,255,255,.08);font-weight:700">ปฏิเสธ</button><button type="button" data-dq="ok" style="flex:1;padding:12px;border-radius:14px;background:linear-gradient(90deg,#6366f1,#ec4899);font-weight:800">⚔️ ยอมรับ!</button></div></div>', onClick: function (e, close) {
              const b = e.target.closest && e.target.closest('[data-dq]'); if (!b) return; dMark(id + g.ts); const ref = col.doc(id);
              if (b.dataset.dq === 'no') { ref.update({ st: 'declined', ts2: Date.now() }).catch(function () {}); close && close(); toast('ปฏิเสธคำท้าแล้ว'); return; }
              if (!S || S.dead || S.health < 30) { ref.update({ st: 'declined', ts2: Date.now() }).catch(function () {}); close && close(); toast('น้องยังไม่พร้อมสู้ (HP ต่ำ) ปฏิเสธให้แล้ว'); return; }
              const tp = Math.min(1000, mine), win = Math.random() < 1 / (1 + Math.exp(-(g.fp - tp) / 6)) ? 'from' : 'to';
              ref.update({ st: 'done', tp: tp, tname: String(S.name || '').slice(0, 30), win: win, ts2: Date.now() }).then(function () { close && close(); duelResult(win === 'to', S.name, g.fname, g.fn, tp, g.fp); }).catch(function () { toast('ตอบรับไม่สำเร็จ ลองใหม่อีกครั้ง'); });
            } }); } catch (e) {}
          });
        }, function () { dUid = ''; }));
        dUnsub.push(col.where('from', '==', me).onSnapshot(function (sn) {
          sn.docChanges().forEach(function (ch) {
            if (ch.type === 'removed') return; const g = ch.doc.data(), id = ch.doc.id; if (g.st === 'pending' || dDone().indexOf(id + g.ts + 'r') >= 0) return; dMark(id + g.ts + 'r');
            if (g.st === 'declined') toast('เจ้าของน้อง “' + (g.tn || 'อีกฝั่ง') + '” ปฏิเสธคำท้า'); else if (g.st === 'done') duelResult(g.win === 'from', g.fname, g.tname || g.tn, g.tn || 'อีกฝั่ง', g.fp, g.tp);
            const bt = document.getElementById('rwPlDuel'); if (bt) { bt.disabled = false; bt.textContent = '⚔️ ท้าตีแบบทางการ'; }
            ch.doc.ref.delete().catch(function () {});
          });
        }, function () {}));
      }
      window.addEventListener('yukocloud:auth', function () { dUid = ''; setTimeout(duelListen, 3000); }); setInterval(duelListen, 15000); setTimeout(duelListen, 5000);
'''
rep("      async function plStart(host, cloudUid, key) {", duel + "      async function plStart(host, cloudUid, key) {")
open(p,'w',encoding='utf8').write(s)

r=open('firestore.rules',encoding='utf8').read()
a="    match /slips/{h} {"
assert r.count(a)==1
r=r.replace(a,"""    // v2.323 ท้าตีแบบทางการ: ผู้ท้าสร้าง (1 คำท้าต่อคู่) / ผู้ถูกท้าตอบรับ-ปฏิเสธได้ครั้งเดียว / ทั้งสองฝ่ายอ่าน-ลบได้
    match /duels/{did} {
      allow read: if signedIn() && (resource.data.from == request.auth.uid || resource.data.to == request.auth.uid);
      allow create: if signedIn() && !blocked() && inc().from == request.auth.uid && inc().to is string && inc().to != request.auth.uid
        && did == request.auth.uid + '_' + inc().to && inc().st == 'pending'
        && inc().keys().hasOnly(['from', 'fn', 'fname', 'fp', 'to', 'tn', 'st', 'ts'])
        && inc().fp is int && inc().fp >= 0 && inc().fp <= 1000 && inc().ts is int
        && inc().fn is string && inc().fn.size() <= 40 && inc().fname is string && inc().fname.size() <= 30 && inc().tn is string && inc().tn.size() <= 30;
      allow update: if signedIn() && resource.data.to == request.auth.uid && resource.data.st == 'pending'
        && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['st', 'tp', 'tname', 'win', 'ts2'])
        && request.resource.data.st in ['declined', 'done']
        && (request.resource.data.st == 'declined' || (request.resource.data.win in ['from', 'to'] && request.resource.data.tp is int && request.resource.data.tp >= 0 && request.resource.data.tp <= 1000));
      allow delete: if signedIn() && (resource.data.from == request.auth.uid || resource.data.to == request.auth.uid);
    }
"""+a)
open('firestore.rules','w',encoding='utf8').write(r)

t=open('tools/rules_test_loyalty.js',encoding='utf8').read()
a="  await env.cleanup();"
assert t.count(a)==1
t=t.replace(a,"""  // v2.323 duels
  const dv = (o) => Object.assign({ from: 'U1', fn: 'a', fname: 'p', fp: 30, to: 'PM', tn: 'b', st: 'pending', ts: 1 }, o || {});
  await yes('ท้าตี: สร้างคำท้า', setDoc(doc(U1, 'duels', 'U1_PM'), dv()));
  await no('ท้าตี: ปลอมเป็นผู้ท้าคนอื่น', setDoc(doc(U1, 'duels', 'PM_U1'), dv({ from: 'PM', to: 'U1' })));
  await no('ท้าตี: id ไม่ตรงรูปแบบ', setDoc(doc(U1, 'duels', 'zzz'), dv()));
  await no('ท้าตี: fp เกินเพดาน', setDoc(doc(U1, 'duels', 'U1_X'), dv({ to: 'X', fp: 5000 })));
  await no('ท้าตี: สร้างโดยมี st=done', setDoc(doc(U1, 'duels', 'U1_Y'), dv({ to: 'Y', st: 'done' })));
  await no('ท้าตี: ผู้ท้าแก้ผลเองไม่ได้', updateDoc(doc(U1, 'duels', 'U1_PM'), { st: 'done', win: 'from', tp: 1 }));
  await no('ท้าตี: บุคคลที่สามอ่านไม่ได้', getDoc(doc(mkc('Z3'), 'duels', 'U1_PM')));
  await no('ท้าตี: ผู้ถูกท้าแก้ฟิลด์ fp ไม่ได้', updateDoc(doc(PM, 'duels', 'U1_PM'), { st: 'done', win: 'to', tp: 5, fp: 1 }));
  await yes('ท้าตี: ผู้ถูกท้าตอบรับ/ตัดสิน', updateDoc(doc(PM, 'duels', 'U1_PM'), { st: 'done', win: 'to', tp: 25, tname: 'b', ts2: 2 }));
  await no('ท้าตี: ตัดสินซ้ำไม่ได้', updateDoc(doc(PM, 'duels', 'U1_PM'), { st: 'done', win: 'from', tp: 25, ts2: 3 }));
  await yes('ท้าตี: ผู้ท้าอ่านผลได้', getDoc(doc(U1, 'duels', 'U1_PM')));
  await yes('ท้าตี: ผู้ท้าลบหลังรับผล', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(U1, 'duels', 'U1_PM')));
  await env.cleanup();""")
open('tools/rules_test_loyalty.js','w',encoding='utf8').write(t)
