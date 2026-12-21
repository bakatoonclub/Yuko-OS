p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.288.0';","const APP_VERSION = '2.289.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.289.0', date: '2026-12-21', how: ['ชวนเพื่อนได้แต้มทันที: เพื่อนสมัครสำเร็จจากลิงก์ของคุณ → ได้ RW อัตโนมัติ (คนที่ 1–5 ของวัน = 500 RW, คนที่ 6–20 = 250 RW) สูงสุด 20 คน/วัน (เกินรับพรุ่งนี้อัตโนมัติ)', 'หน้าต่างแชร์แอป: ลิงก์สมัคร/หน้าแรกแนบรหัสชวนของคุณให้เอง + ป้ายบอกรางวัล'], pub: ['ชวนเพื่อนสมัครผ่านลิงก์ รับสูงสุด 500 RW ทันที จำกัด 20 คน/วัน'], items: ['ชวนเพื่อนรับ RW ทันที (สูงสุด 500/คน, 20 คน/วัน)'] },\n")
# share link carries ref
rep("      const url = params.length ? `${BASE_PUBLIC_APP_URL}?${params.join('&')}` : BASE_PUBLIC_APP_URL;",
"      try { const _u = window.YukoCloud && window.YukoCloud.user && window.YukoCloud.user.uid; if (_u && m !== 'login') params.push('ref=' + _u); } catch (e) {}\n      const url = params.length ? `${BASE_PUBLIC_APP_URL}?${params.join('&')}` : BASE_PUBLIC_APP_URL;")
rep("""      <div class="p-5 space-y-4">
        <!-- Link target tabs -->""","""      <div class="p-5 space-y-4">
        <div class="rounded-2xl p-3 text-[11.5px] leading-relaxed text-amber-100" style="background:linear-gradient(135deg,rgba(245,158,11,.22),rgba(236,72,153,.18));border:1px solid rgba(251,191,36,.45)">🎁 เพื่อนสมัครสำเร็จจากลิงก์นี้ คุณได้ <b>สูงสุด 500 RW</b> ทันที (คนที่ 1–5 ของวัน 500 • คนที่ 6–20 = 250) จำกัด 20 คน/วัน</div>
        <!-- Link target tabs -->""")
# client: loyalty fields + claim
rep("refM: 0, refMRw: 0, refLast: '', nm: nm, ts: now };","refM: 0, refMRw: 0, refD: 0, refDN: 0, refLast: '', nm: nm, ts: now };")
i=s.index("      async function lyClaimRef(inv) {"); j=s.index("      function lyCss() {")
NEW = r"""      /* v2.289 ชวนเพื่อนรับทันที: เพื่อนสมัครสำเร็จ (referrals/{เพื่อน}) → ผู้ชวนรับอัตโนมัติ 500 RW (คนที่ 1–5/วัน) • 250 RW (6–20) สูงสุด 20 คน/วัน */
      const lyRate = function (n) { return n < 5 ? 500 : 250; };
      const LYQ = { q: [], run: 0, un: null, paid: {} };
      async function lyClaimRef(inv, silent) {
        const C = window.YukoCloud; if (!(C && C.user && C.db)) return 'x'; const uid = C.user.uid, dn = lyD();
        try {
          if (LYQ.paid[inv]) return 'dup'; const pd = await C.db.collection('refPaid').doc(inv).get(); if (pd.exists) { LYQ.paid[inv] = 1; return 'dup'; }
          const ls = await C.db.collection('loyalty').doc(uid).get(); if (!ls.exists) return 'x'; const d = ls.data(); const n = d.refD === dn ? (d.refDN || 0) : 0;
          if (n >= 20) { if (!silent) toast('วันนี้ได้รางวัลชวนเพื่อนครบ 20 คนแล้ว ระบบจะรับให้พรุ่งนี้อัตโนมัติ'); return 'cap'; }
          const rate = lyRate(n); const b = C.db.batch(); b.set(C.db.collection('refPaid').doc(inv), { by: uid, ts: Date.now() }); b.update(C.db.collection('loyalty').doc(uid), { refN: (d.refN || 0) + 1, refRw: (d.refRw || 0) + rate, refD: dn, refDN: n + 1, refLast: inv, ts: Date.now() });
          await b.commit(); LYQ.paid[inv] = 1; try { beep(660, 990); setTimeout(function () { beep(990, 1480); }, 130); } catch (e) {} toast('🎉 เพื่อนสมัครสำเร็จ! +' + rate + ' RW'); await lySync(); lyLoadRefs(); return 'ok';
        } catch (e) { return 'err'; }
      }
      async function lyDrain() {
        if (LYQ.run) return; LYQ.run = 1;
        try { while (LYQ.q.length) { const inv = LYQ.q[0]; const r = await lyClaimRef(inv, true); if (r === 'cap') break; if (r === 'err') { LYQ.q.shift(); continue; } LYQ.q.shift(); } } finally { LYQ.run = 0; }
      }
      function lyWatch() {
        const C = window.YukoCloud; if (LYQ.un || !(C && C.ready && C.user && C.db)) return;
        try { LYQ.un = C.db.collection('referrals').where('by', '==', C.user.uid).limit(60).onSnapshot(function (sn) { sn.docChanges().forEach(function (ch) { if (ch.type === 'added' && LYQ.q.indexOf(ch.doc.id) < 0 && !LYQ.paid[ch.doc.id]) LYQ.q.push(ch.doc.id); }); lyDrain(); }, function () {}); } catch (e) {}
      }
      setInterval(function () { try { lyWatch(); if (LYQ.q.length && document.visibilityState === 'visible') lyDrain(); } catch (e) {} }, 20000);
"""
s=s[:i]+NEW+s[j:]
rep("          const ent = lyEnt(d);\n","          try { lyWatch(); } catch (e) {}\n          const ent = lyEnt(d);\n")
# panel text + paid button
rep("เพื่อนสมัครจากลิงก์นี้และใช้งานจริง ≥3 วัน คุณได้ 100 RW (คนที่ 1–5) • 50 RW (6–20) • 20 RW (21+) เพดาน 1,500 RW/30 วัน • เพื่อนใหม่ได้ต้อนรับ 50 RW","เพื่อนสมัครสำเร็จจากลิงก์นี้ คุณได้ทันทีอัตโนมัติ: คนที่ 1–5 ของวัน = 500 RW • คนที่ 6–20 = 250 RW • สูงสุด 20 คน/วัน • เพื่อนใหม่ได้ต้อนรับ 50 RW")
open(p,'w',encoding='utf-8').write(s)

# rules
r=open('firestore.rules',encoding='utf-8').read()
def rr(a,b):
    global r
    assert r.count(a)==1,(r.count(a),a[:70]); r=r.replace(a,b)
rr("    function lyRate(n) { return n < 5 ? 100 : (n < 20 ? 50 : 20); }","    function lyRate(n) { return n < 5 ? 500 : 250; } // v2.289 ชวนเพื่อนรับทันที: 1–5 ของวัน 500, 6–20 = 250, สูงสุด 20/วัน\n    function lyN(o) { return ('refD' in o && o.refD == lyDay()) ? o.refDN : 0; }")
rr("'refN', 'refRw', 'refM', 'refMRw', 'refLast', 'nm', 'ts'])\n        && nd().days == 1","'refN', 'refRw', 'refM', 'refMRw', 'refD', 'refDN', 'refLast', 'nm', 'ts'])\n        && (!('refD' in nd()) || (nd().refD == 0 && nd().refDN == 0))\n        && nd().days == 1")
a=r.index("        // P5 รับแต้มชวนเพื่อน"); b=r.index("      );\n      allow delete: if false;",a)
r=r[:a]+"""        // P5 รับแต้มชวนเพื่อน 1 คน (ทันที • 500/250 • สูงสุด 20 คน/วัน) ต้องเขียนคู่กับ refPaid ใน batch เดียว
        || (chg().hasOnly(['refN', 'refRw', 'refD', 'refDN', 'refLast', 'ts']) && nd().refN == od().refN + 1 && nd().refLast is string && nd().refLast != ''
          && nd().refD == lyDay() && nd().refDN == lyN(od()) + 1 && nd().refDN <= 20
          && nd().refRw == od().refRw + lyRate(lyN(od()))
          && existsAfter(/databases/$(database)/documents/refPaid/$(nd().refLast)))
"""+r[b:]
rr("        && get(/databases/$(database)/documents/loyalty/$(inv)).data.days >= 3 && get(/databases/$(database)/documents/loyalty/$(inv)).data.acts >= 10\n","")
rr("— เพื่อนต้องใช้งานจริง ≥3 วัน และมีปฏิสัมพันธ์ ≥10 LP","— v2.289 จ่ายทันทีเมื่อเพื่อนสมัคร (ไม่ต้องรอใช้งาน) จำกัด 20 คน/วัน คุมที่ loyalty")
open('firestore.rules','w',encoding='utf-8').write(r)

# tests
t=open('tools/rules_test_loyalty.js',encoding='utf-8').read()
a=t.index("  const pay = (db"); b=t.index("  await yes('ผู้ถูกชวนรับต้อนรับ")
t=t[:a]+"""  const pay = (db, uid, inv, n, rw, extra) => { const b = writeBatch(db); b.set(doc(db, 'refPaid', inv), { by: uid, ts: 1 }); b.update(doc(db, 'loyalty', uid), Object.assign({ refN: n + 1, refRw: rw, refD: day(), refDN: n + 1, refLast: inv, ts: 3 }, extra || {})); return b.commit(); };
  await yes('A รับแต้มชวน B ทันที 500 (คนที่ 1 ของวัน)', pay(A, 'A', 'B', 0, 500));
  await no('รับซ้ำ B ไม่ได้ (create-only)', pay(A, 'A', 'B', 1, 1000));
  await no('คนอื่นรับแทน A ไม่ได้', pay(B, 'B', 'B', 0, 500));
  await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); await setDoc(doc(d, 'loyalty', 'N'), base({ days: 1, acts: 0 })); await setDoc(doc(d, 'referrals', 'N'), { by: 'A', ts: 1 }); });
  await yes('เพื่อนเพิ่งสมัคร (ใช้งาน 1 วัน) รับได้ทันที 500', pay(A, 'A', 'N', 1, 1000));
  await no('โกง: ขอ 5000 ต่อคน', (async () => { await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); await setDoc(doc(d, 'referrals', 'N2'), { by: 'A', ts: 1 }); }); return pay(A, 'A', 'N2', 2, 6000); })());
  await env.withSecurityRulesDisabled(async (c) => { const d = c.firestore(); await setDoc(doc(d, 'loyalty', 'Z'), base({ refN: 5, refRw: 2500, refD: day(), refDN: 5 })); await setDoc(doc(d, 'referrals', 'Z1'), { by: 'Z', ts: 1 }); await setDoc(doc(d, 'referrals', 'Z2'), { by: 'Z', ts: 1 }); await setDoc(doc(d, 'loyalty', 'W'), base({ refN: 19, refRw: 5000, refD: day(), refDN: 19 })); await setDoc(doc(d, 'referrals', 'W1'), { by: 'W', ts: 1 }); await setDoc(doc(d, 'referrals', 'W2'), { by: 'W', ts: 1 }); });
  const Zc = mkc('Z'), Wc = mkc('W');
  await yes('คนที่ 6 ของวัน ได้ 250', pay(Zc, 'Z', 'Z1', 5, 2750));
  await no('คนที่ 6 ขอ 500 ไม่ได้', pay(Zc, 'Z', 'Z2', 6, 3250));
  await yes('คนที่ 20 ของวัน รับได้', pay(Wc, 'W', 'W1', 19, 5250));
  await no('คนที่ 21 ของวันเกินเพดาน 20', pay(Wc, 'W', 'W2', 20, 5500));
"""+t[b:]
open('tools/rules_test_loyalty.js','w',encoding='utf-8').write(t)
