p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.329.0';","const APP_VERSION = '2.330.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.330.0', date: '2026-12-21', pub: ['🏡 เยี่ยมบ้านมีชีวิตขึ้น: ตราบใดที่เรายังอยู่ในโปรไฟล์ของคนอื่น น้องของเราจะวนมาคุย เล่น หรือทะเลาะกับน้องเจ้าของบ้านเรื่อยๆ ตามอารมณ์ตอนนั้น (ตีกันได้ แต่ไม่เกิน 2 ยกต่อรอบที่เข้าไป) และน้องคุยกันฉลาดขึ้น ใช้ AI แต่งบทสนทนาตามบุคลิก เจ้าของ และบ้าน', '👣 เจ้าของบ้านได้แจ้งเตือนทุกครั้งที่มีคนมาเยี่ยม: ใครมา เวลากี่โมง วันนี้ครั้งที่เท่าไร พร้อมของขวัญแต้ม RW เล็กน้อย (วันละไม่เกิน 5 ครั้ง) และดูประวัติผู้มาเยี่ยมได้ที่เมนู "👣 ผู้มาเยี่ยมบ้าน"', '🎁 คนที่ไปเยี่ยมก็ได้ของขวัญตามดวง (RW หรือของกินในกระเป๋า มีโอกาสโชคดีพิเศษ) วันละ 3–5 ครั้งแรก (เลขสุ่มทุกวัน) เยี่ยมบ้านเดิมซ้ำในชั่วโมงเดียวกันไม่นับ'], dev: ['plMeet วนซ้ำ (plT(plMeet, 16–25s) หลัง el2 ถูกลบ), PL.fc จำกัดชน ≤2/รอบ, PL.vis บันทึกเยี่ยมครั้งเดียว/plStart; visitOnce→visits/{host}/items/{from_YYYY-MM-DD_h} create-only; visitReward: S.visitD{d,n,cap=3..5} 60% RW 5–15 / 30% ไอเทมกินสุ่ม / 10% RW 25–50; visitListen (onSnapshot orderBy ts limit 100 → pushSystemNotification + rwPetCredit(5) cap 5/วัน ผ่าน S.visitH); พูดคุย AI: rwAi.chat 2 บรรทัด A:/B: จำกัด 6 ครั้ง/วัน (rw_ptalk) fallback บทสำเร็จรูป; menu card #rwVlCard; rules visits + เคสทดสอบ — ต้องวางกฎใหม่'], items: [] },
""")
rep("PL.d = d; PL.host = host; PL.cu = cloudUid;","PL.d = d; PL.host = host; PL.cu = cloudUid; PL.fc = 0; PL.vis = 0;")
rep("document.body.appendChild(w); PL.el2 = w; try { duelBtn(); } catch (e) {}\n","document.body.appendChild(w); PL.el2 = w; try { duelBtn(); visitOnce(); } catch (e) {}\n          let aiHi = '', aiRe = ''; try { aiTalk(mine, theirs, function (a, b) { aiHi = a; aiRe = b; }); } catch (e) {}\n")
rep("plT(function () { say2(PL.el2, pick(TL[mine].hi)); beep(620, 900); }, 1500);\n          plT(function () { say2(PL.el, pick(TL[theirs].re)); beep(480, 700); }, 3700);","plT(function () { say2(PL.el2, aiHi || pick(TL[mine].hi)); beep(620, 900); }, 1700);\n          plT(function () { say2(PL.el, aiRe || pick(TL[theirs].re)); beep(480, 700); }, 3900);")
rep("const bad = mine === 'feisty' || theirs === 'feisty' || (S.mood < 35 && mine !== 'sweet');","const bad0 = mine === 'feisty' || theirs === 'feisty' || (S.mood < 35 && mine !== 'sweet'); const bad = bad0 && (Math.random() < .6) && ((PL.fc = (PL.fc || 0) + 1) <= 2);")
rep("          plT(function () { if (PL.el2) { PL.el2.remove(); PL.el2 = null; } }, 11000);\n","          plT(function () { if (PL.el2) { PL.el2.remove(); PL.el2 = null; } }, 11000);\n          plT(plMeet, 16000 + Math.random() * 9000);\n")
mod = r'''
      /* ===== v2.330 เยี่ยมบ้าน: บันทึก/แจ้งเตือนผู้มาเยี่ยม + ของขวัญ + น้องคุยกันด้วย AI ===== */
      const PTH = { sweet: 'อ้อนหวานขี้เล่น', playful: 'ร่าเริงซน', spicy: 'ปากจัดแต่ใจดี', feisty: 'ดุ อารมณ์ร้อน' };
      function aiTalk(mine, theirs, cb) {
        try {
          if (!(window.rwFx && window.rwFx.on('petai', true) && window.rwAi && window.rwAi.avail()) || !PL.d || !S) return;
          const dk = new Date().toDateString(); let q = {}; try { q = JSON.parse(localStorage.getItem('rw_ptalk') || '{}'); } catch (e) {} if (q.d !== dk) q = { d: dk, n: 0 }; if (q.n >= 6 || PL.talked) return; PL.talked = 1; q.n++; try { localStorage.setItem('rw_ptalk', JSON.stringify(q)); } catch (e) {}
          const me = uname() || 'เจ้าของ', host = String(PL.d.owner || 'เจ้าของบ้าน').slice(0, 30);
          const sys = 'เขียนบทสนทนาสั้นๆ ของสัตว์เลี้ยงวิญญาณ 2 ตัวที่เจอกัน: A ชื่อ "' + S.name + '" นิสัย' + PTH[mine] + ' (เจ้าของชื่อ ' + me + ') มาเยี่ยมบ้านของ B ชื่อ "' + String(PL.d.name || 'น้อง').slice(0, 20) + '" นิสัย' + PTH[theirs] + ' (เจ้าของชื่อ ' + host + ') ให้ A ทัก 1 ประโยค แล้ว B ตอบ 1 ประโยค ตามนิสัย อาจพูดถึงเจ้าของ บ้าน หรืออารมณ์ตอนนี้ ภาษาไทย ไม่เกิน 45 ตัวอักษรต่อประโยค ตอบเป็น 2 บรรทัดเท่านั้น ขึ้นต้นด้วย "A:" และ "B:" ห้ามมีอย่างอื่น';
          window.rwAi.chat([{ role: 'system', content: sys }, { role: 'user', content: 'เริ่มเลย' }], null, 110).then(function (r) {
            const t = String((r && r.text) || ''), a = /A\s*[:：]\s*(.+)/.exec(t), b = /B\s*[:：]\s*(.+)/.exec(t);
            if (a && b) cb(a[1].trim().slice(0, 60), b[1].trim().slice(0, 60));
          }).catch(function () {});
        } catch (e) {}
      }
      function dayKey(dt) { dt = dt || new Date(); return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0'); }
      function visitReward() {
        try {
          if (!S) return; const d = new Date().toDateString(); if (!S.visitD || S.visitD.d !== d) S.visitD = { d: d, n: 0, cap: 3 + Math.floor(Math.random() * 3) };
          if (S.visitD.n >= S.visitD.cap) { toast('วันนี้เยี่ยมบ้านครบโควตารางวัลแล้ว พรุ่งนี้มาใหม่ 🌙'); return; } S.visitD.n++;
          const r = Math.random(); let msg = '';
          if (r < .6) { const v = 5 + Math.floor(Math.random() * 11); S.coins = (S.coins || 0) + v; msg = '🪙 +' + v + ' RW'; }
          else if (r < .9) { const pool = (MK.treat || []).concat(MK.food || []).filter(function (x) { return x && x.id; }); if (pool.length) { const it = pool[Math.floor(Math.random() * pool.length)]; if (!S.inv) S.inv = {}; S.inv[it.id] = (S.inv[it.id] || 0) + 1; msg = '🎁 ' + (it.ic || '') + ' ' + it.n; } else { S.coins = (S.coins || 0) + 8; msg = '🪙 +8 RW'; } }
          else { const v = 25 + Math.floor(Math.random() * 26); S.coins = (S.coins || 0) + v; msg = '🍀 โชคดี! +' + v + ' RW'; }
          save(); try { render(); } catch (e) {} toast('👣 ของขวัญเยี่ยมบ้าน (' + S.visitD.n + '/' + S.visitD.cap + '): ' + msg); beep(660, 900);
        } catch (e) {}
      }
      function visitOnce() {
        if (PL.vis) return; PL.vis = 1; const C = window.YukoCloud; if (!(C && C.ready && C.user && C.db && S && PL.cu)) return;
        const now = new Date(), d = dayKey(now), h = now.getHours(), id = C.user.uid + '_' + d + '_' + h, lk = 'rw_vs_' + PL.cu + '_' + id; try { if (localStorage.getItem(lk)) return; } catch (e) {}
        const cu = getCurrentUser() || {};
        C.db.collection('visits').doc(PL.cu).collection('items').doc(id).set({ from: C.user.uid, fn: String(cu.displayName || cu.username || 'ผู้เล่น').slice(0, 40), pn: String(S.name || 'น้อง').slice(0, 30), d: d, h: h, ts: Date.now() })
          .then(function () { try { localStorage.setItem(lk, '1'); } catch (e) {} visitReward(); }).catch(function () {});
      }
      let vUid = '', VL = [];
      function visitListen() {
        const C = window.YukoCloud; if (!(C && C.ready && C.user && C.db && S)) return; if (vUid === C.user.uid) return; vUid = C.user.uid; const me = C.user.uid, sk = 'rw_vis_seen_' + me; let seen = 0; try { seen = parseInt(localStorage.getItem(sk) || '0', 10) || 0; } catch (e) {}
        C.db.collection('visits').doc(me).collection('items').orderBy('ts', 'desc').limit(100).onSnapshot(function (sn) {
          VL = sn.docs.map(function (x) { return x.data(); }); const fresh = VL.filter(function (x) { return x.ts > seen; }).sort(function (a, b) { return a.ts - b.ts; });
          if (!fresh.length) return; const dk = dayKey(); let today = VL.filter(function (x) { return x.d === dk; }).length - fresh.filter(function (x) { return x.d === dk; }).length;
          fresh.forEach(function (x) {
            if (x.d === dk) today++; const t = new Date(x.ts), hm = String(t.getHours()).padStart(2, '0') + ':' + String(t.getMinutes()).padStart(2, '0');
            if (!S.visitH || S.visitH.d !== new Date().toDateString()) S.visitH = { d: new Date().toDateString(), n: 0 }; let gift = '';
            if (S.visitH.n < 5 && window.rwPetCredit && window.rwPetCredit(5)) { S.visitH.n++; gift = ' • ได้ของขวัญ +5 RW'; try { save(); } catch (e) {} }
            try { pushSystemNotification({ type: 'system', title: '👣 มีคนมาเยี่ยมบ้านคุณ', body: x.fn + ' พาน้อง “' + x.pn + '” มาเยี่ยม เวลา ' + hm + ' น. • วันนี้ครั้งที่ ' + today + gift }); } catch (e) {}
            seen = Math.max(seen, x.ts);
          });
          try { localStorage.setItem(sk, String(seen)); } catch (e) {} toast('👣 มีคนมาเยี่ยมบ้านคุณ ' + fresh.length + ' ครั้ง ดูที่การแจ้งเตือน');
        }, function () { vUid = ''; });
      }
      window.addEventListener('yukocloud:auth', function () { vUid = ''; setTimeout(visitListen, 3500); }); setInterval(visitListen, 15000); setTimeout(visitListen, 6000);
      function visitLog() {
        const by = {}; VL.forEach(function (x) { (by[x.d] = by[x.d] || []).push(x); }); const days = Object.keys(by).sort().reverse();
        const h = days.length ? days.map(function (d) { return '<div style="margin-top:12px;font-weight:800">📅 ' + dEsc(d) + ' <span style="color:#a5b4fc;font-weight:600">(' + by[d].length + ' ครั้ง)</span></div>' + by[d].sort(function (a, b) { return b.ts - a.ts; }).map(function (x) { const t = new Date(x.ts); return '<div style="font-size:13px;margin-top:4px;color:#cbd5e1">' + String(t.getHours()).padStart(2, '0') + ':' + String(t.getMinutes()).padStart(2, '0') + ' น. — ' + dEsc(x.fn) + ' <span style="color:#94a3b8">(น้อง ' + dEsc(x.pn) + ')</span></div>'; }).join(''); }).join('') : '<div style="text-align:center;color:#94a3b8;padding:18px">ยังไม่มีใครมาเยี่ยมบ้าน ลองแชร์โปรไฟล์ให้เพื่อนดูนะ 🏡</div>';
        try { window.rwMagic.open({ title: '👣 ผู้มาเยี่ยมบ้าน', color: '#38bdf8', html: '<div style="max-height:60vh;overflow:auto;padding:2px 4px">' + h + '</div>' }); } catch (e) { toast('ยังเปิดประวัติไม่ได้'); }
      }
      function vlCard() {
        const ref = document.querySelector('button[data-menu-go="invite"]'); if (!ref || document.getElementById('rwVlCard')) return;
        const b = document.createElement('button'); b.type = 'button'; b.id = 'rwVlCard'; b.className = ref.className.split('hidden').join('');
        b.innerHTML = '<span style="font-size:22px;line-height:1">👣</span><span class="block"><span class="block text-sm font-semibold text-white leading-tight">ผู้มาเยี่ยมบ้าน</span><span class="block text-[11px] text-slate-400 leading-tight mt-0.5">ใคร • วันไหน • กี่โมง</span></span>';
        b.addEventListener('click', visitLog); ref.parentNode.appendChild(b);
      }
      try { vlCard(); const rm3 = renderMenuHub; renderMenuHub = function () { rm3(); try { vlCard(); } catch (e) {} }; } catch (e) {}
'''
rep("      async function plStart(host, cloudUid, key) {", mod + "      async function plStart(host, cloudUid, key) {")
open(p,'w',encoding='utf8').write(s)

r=open('firestore.rules',encoding='utf8').read()
a="    match /slips/{h} {"
assert r.count(a)==1
r=r.replace(a,"""    // v2.330 ประวัติผู้มาเยี่ยมบ้าน: ผู้เยี่ยมสร้างได้ (1 ครั้ง/ชั่วโมง/บ้าน ตาม id, แก้ไม่ได้) / เจ้าของบ้านอ่าน-ลบ
    match /visits/{huid}/items/{vid} {
      allow read, delete: if isOwner(huid);
      allow create: if signedIn() && !blocked() && huid != request.auth.uid && inc().from == request.auth.uid
        && inc().keys().hasOnly(['from', 'fn', 'pn', 'd', 'h', 'ts'])
        && inc().d is string && inc().d.size() == 10 && inc().h is int && inc().h >= 0 && inc().h <= 23
        && vid == request.auth.uid + '_' + inc().d + '_' + string(inc().h)
        && inc().fn is string && inc().fn.size() <= 40 && inc().pn is string && inc().pn.size() <= 30 && inc().ts is int;
      allow update: if false;
    }
"""+a)
open('firestore.rules','w',encoding='utf8').write(r)

t=open('tools/rules_test_loyalty.js',encoding='utf8').read()
a="  await env.cleanup();"
assert t.count(a)==1
t=t.replace(a,"""  // v2.330 visits
  const vv = (o) => Object.assign({ from: 'U1', fn: 'a', pn: 'p', d: '2026-12-21', h: 9, ts: 1 }, o || {});
  await yes('เยี่ยมบ้าน: ผู้เยี่ยมบันทึกได้', setDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_9'), vv()));
  await no('เยี่ยมบ้าน: เยี่ยมตัวเองไม่ได้', setDoc(doc(U1, 'visits/U1/items', 'U1_2026-12-21_9'), vv()));
  await no('เยี่ยมบ้าน: ปลอมชื่อผู้เยี่ยม', setDoc(doc(U1, 'visits/PM/items', 'X_2026-12-21_9'), vv({ from: 'X' })));
  await no('เยี่ยมบ้าน: id ไม่ตรงชั่วโมง', setDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_10'), vv()));
  await no('เยี่ยมบ้าน: แก้ซ้ำ id เดิมไม่ได้ (กันฟาร์ม)', setDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_9'), vv({ ts: 2 })));
  await yes('เยี่ยมบ้าน: เจ้าของบ้านอ่านได้', getDoc(doc(PM, 'visits/PM/items', 'U1_2026-12-21_9')));
  await no('เยี่ยมบ้าน: คนอื่นอ่านไม่ได้', getDoc(doc(U1, 'visits/PM/items', 'U1_2026-12-21_9')));
  await env.cleanup();""")
open('tools/rules_test_loyalty.js','w',encoding='utf8').write(t)
