p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("const APP_VERSION = '2.278.0';","const APP_VERSION = '2.279.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.279.0', date: '2026-12-21', how: ['🏅 Rank สมาชิกตัวยง: สะสม LP จากการเข้าใช้ทุกวัน สตรีค อายุบัญชี และปฏิสัมพันธ์ (รวมเล่นกับน้อง) ยศ บรอนซ์→ไดมอนด์ ขึ้นยศรับ RW และ LP ทุก 10 แต้มแลกเป็น 1 RW อัตโนมัติ', 'ชวนเพื่อนผ่านลิงก์ของคุณ เมื่อเพื่อนใช้งานจริง ≥3 วัน รับ 100/50/20 RW ลดหลั่นตามจำนวนคน (เพดาน 1,500 RW/เดือน) เพื่อนใหม่ได้ต้อนรับ 50 RW', 'คะแนนถูกคุมด้วยกฎฝั่งเซิร์ฟเวอร์ (เพิ่มได้ตามเพดานต่อวัน ลดไม่ได้) พร้อมอันดับ Top 20', 'กันระบบถูกถล่ม: Worker จำกัดต่อ IP/ผู้ใช้ ตอบ 429 และแอปหน่วงเวลาลองใหม่เอง (การดูรูป/วิดีโอไม่ผ่านตัวจำกัด)'], pub: ['Rank สมาชิกตัวยง + ชวนเพื่อนรับแต้ม + อันดับ'], items: ['Rank สมาชิกตัวยงและแต้มชวนเพื่อน แลกเป็นเหรียญ RW ในตลาดน้อง'] },\n")
# hook into quest events
rep("          const cur = Q.p[k] || 0; Q.p[k] = Math.min(999, cur + n); save(); qBadge();","          const cur = Q.p[k] || 0; Q.p[k] = Math.min(999, cur + n); try { lyEvent(k); } catch (e) {} save(); qBadge();")
MOD = r"""
      /* ===== v2.279 Rank สมาชิกตัวยง (LP) + ชวนเพื่อน: คะแนนอยู่ใน Firestore loyalty/{uid} ถูกคุมด้วยกฎฝั่งเซิร์ฟเวอร์ (ดู firestore.rules) ===== */
      try { const m = /[?&]ref=([A-Za-z0-9]{20,40})/.exec(location.search); if (m && !localStorage.getItem('rw_ref_by')) localStorage.setItem('rw_ref_by', m[1]); } catch (e) {}
      const LYR = [['🥉', 'บรอนซ์', 0, 0], ['🥈', 'ซิลเวอร์', 500, 100], ['🥇', 'โกลด์', 2000, 300], ['💎', 'แพลทินัม', 6000, 700], ['👑', 'ไดมอนด์', 15000, 1500]];
      const LYP = { feed: [2, 10], play: [2, 10], pat: [1, 5], chat: [1, 10], market: [1, 3], profile: [1, 2], react: [1, 10], save: [1, 4], comment: [3, 15], view: [2, 8], post: [5, 15], story: [4, 8], share: [2, 6], outfit: [1, 2], buy: [2, 6], checkin: [2, 2] }; /* [LP ต่อครั้ง, เพดานต่อวัน] รวมทั้งวัน ≤ 60 */
      const lyD = function () { return Math.floor(Date.now() / 864e5); };
      const LY = { d: null, busy: 0, t: 0, lb: null, lbAt: 0, refs: null };
      const lyIdx = function (lp) { let i = 0; LYR.forEach(function (r, j) { if (lp >= r[2]) i = j; }); return i; };
      const lyBon = function (lp) { let b = 0; LYR.forEach(function (r) { if (lp >= r[2]) b += r[3]; }); return b; };
      const lyEnt = function (d) { return Math.floor(d.lp / 10) + lyBon(d.lp) + (d.refRw || 0) + (d.welcome ? 50 : 0); };
      function lyEvent(k) {
        if (!S) return; const c = LYP[k]; if (!c) return; const dn = lyD(); if (!S.ly || S.ly.d !== dn) S.ly = { d: dn, act: 0, k: {} }; const L = S.ly; if (L.act >= 60) return;
        const used = L.k[k] || 0; if (used >= c[1]) return; const g = Math.min(c[0], c[1] - used, 60 - L.act); L.k[k] = used + g; L.act += g; lySoon(60000);
      }
      function lySoon(ms) { if (LY.t) return; LY.t = setTimeout(function () { LY.t = 0; lySync(); }, ms || 60000); }
      async function lyRefInit(C) {
        let by = ''; try { by = localStorage.getItem('rw_ref_by') || ''; } catch (e) {} if (!by || localStorage.getItem('rw_ref_done') === '1') return;
        if (by === C.user.uid) { localStorage.setItem('rw_ref_done', '1'); return; }
        try { await C.db.collection('referrals').doc(C.user.uid).set({ by: by, ts: Date.now() }); localStorage.setItem('rw_ref_ok', '1'); localStorage.setItem('rw_ref_done', '1'); }
        catch (e) { if (e && e.code === 'permission-denied') localStorage.setItem('rw_ref_done', '1'); }
      }
      async function lySync() {
        const C = window.YukoCloud; if (!(C && C.ready && C.user && C.db && S) || LY.busy) return; LY.busy = 1;
        try {
          const uid = C.user.uid, ref = C.db.collection('loyalty').doc(uid), dn = lyD(), now = Date.now(); const cu = getCurrentUser(); const nm = String((cu && (cu.displayName || cu.username)) || '').slice(0, 30);
          if (!S.ly || S.ly.d !== dn) S.ly = { d: dn, act: 0, k: {} }; const L = S.ly;
          const sn = await ref.get(); let d = sn.exists ? sn.data() : null;
          if (!d) {
            await lyRefInit(C);
            d = { lp: 10 + L.act, days: 1, streak: 1, last: dn, act: L.act, acts: L.act, age: 0, joined: firebase.firestore.FieldValue.serverTimestamp(), taken: 0, welcome: false, refN: 0, refRw: 0, refM: 0, refMRw: 0, refLast: '', nm: nm, ts: now };
            await ref.set(d); const s2 = await ref.get(); d = s2.data();
          } else if (d.last < dn) {
            const jd = Math.floor((d.joined && d.joined.toMillis ? d.joined.toMillis() : now) / 864e5); const age = Math.max(d.age || 0, Math.floor((dn - jd) / 30)); const stk = d.last === dn - 1 ? d.streak + 1 : 1; const act = Math.min(60, L.act);
            const up = { last: dn, days: d.days + 1, streak: stk, age: age, act: act, acts: d.acts + act, lp: d.lp + 10 + (stk % 7 === 0 ? 50 : 0) + 30 * (age - (d.age || 0)) + act, nm: nm, ts: now };
            await ref.update(up); d = Object.assign({}, d, up);
          } else if (L.act > d.act) {
            const dl = L.act - d.act; const up = { lp: d.lp + dl, act: L.act, acts: d.acts + dl, nm: nm, ts: now }; await ref.update(up); d = Object.assign({}, d, up);
          } else if (d.act > L.act) { L.act = d.act; L.k = L.k || {}; }
          if (!d.welcome) { let ok = false; try { ok = localStorage.getItem('rw_ref_ok') === '1'; } catch (e) {} if (ok) { try { await ref.update({ welcome: true, ts: now }); d.welcome = true; } catch (e) {} } }
          const ent = lyEnt(d);
          if (ent > d.taken) { const delta = ent - d.taken; await ref.update({ taken: ent, ts: now }); d.taken = ent; S.coins = (S.coins || 0) + delta; save(); try { toast('🏅 Rank: ได้รับ +' + delta + ' RW'); } catch (e) {} }
          LY.d = d; save(); const w = document.getElementById('rwLy'); if (w) lyDraw();
        } catch (e) { if (e && e.code === 'permission-denied') { window.__rwLyErr = 'rules'; } } finally { LY.busy = 0; }
      }
      async function lyLoadRefs() {
        const C = window.YukoCloud; if (!(C && C.ready && C.user && C.db)) return; const uid = C.user.uid;
        try {
          const q = await C.db.collection('referrals').where('by', '==', uid).limit(30).get(); const out = [];
          for (const x of q.docs) { const inv = x.id; let l = null, paid = false; try { const a = await C.db.collection('loyalty').doc(inv).get(); l = a.exists ? a.data() : null; } catch (e) {} try { const b = await C.db.collection('refPaid').doc(inv).get(); paid = b.exists; } catch (e) {} out.push({ id: inv, nm: (l && l.nm) || 'เพื่อน', days: (l && l.days) || 0, acts: (l && l.acts) || 0, paid: paid }); }
          LY.refs = out; lyDraw();
        } catch (e) { LY.refs = LY.refs || []; }
      }
      async function lyLoadLb() {
        if (LY.lb && Date.now() - LY.lbAt < 600000) return; const C = window.YukoCloud; if (!(C && C.ready && C.db)) return;
        try { const q = await C.db.collection('loyalty').orderBy('lp', 'desc').limit(20).get(); LY.lb = q.docs.map(function (x) { const v = x.data(); return { id: x.id, nm: v.nm || 'สมาชิก', lp: v.lp || 0 }; }); LY.lbAt = Date.now(); lyDraw(); } catch (e) {}
      }
      async function lyClaimRef(inv) {
        const C = window.YukoCloud; const d = LY.d; if (!(C && C.user && d)) return; const dn = lyD(), m = Math.floor(dn / 30), rate = d.refN < 5 ? 100 : (d.refN < 20 ? 50 : 20); const mrw = d.refM === m ? (d.refMRw || 0) + rate : rate;
        if (mrw > 1500) { toast('ครบเพดานแต้มชวนเพื่อนของช่วง 30 วันนี้แล้ว (1,500 RW)'); return; }
        try {
          const b = C.db.batch(); b.set(C.db.collection('refPaid').doc(inv), { by: C.user.uid, ts: Date.now() }); b.update(C.db.collection('loyalty').doc(C.user.uid), { refN: d.refN + 1, refRw: d.refRw + rate, refM: m, refMRw: mrw, refLast: inv, ts: Date.now() });
          await b.commit(); try { beep(660, 990); } catch (e) {} toast('🎉 ชวนเพื่อนสำเร็จ +' + rate + ' RW'); await lySync(); lyLoadRefs();
        } catch (e) { toast('รับแต้มชวนเพื่อนยังไม่ได้ ลองใหม่อีกครั้งนะคะ'); }
      }
      function lyCss() {
        if (document.getElementById('rwLyCss')) return; const c = document.createElement('style'); c.id = 'rwLyCss';
        c.textContent = '#rwLy{position:fixed;inset:0;z-index:9300;background:rgba(2,6,23,.7);display:flex;align-items:flex-end;justify-content:center;animation:rwpIn .25s both}#rwLy .lp{width:100%;max-width:460px;max-height:90vh;max-height:90dvh;overflow:auto;border-radius:24px 24px 0 0;background:linear-gradient(170deg,rgba(30,27,75,.98),rgba(15,23,42,.98));border:1px solid rgba(165,180,252,.4);color:#fff;padding:14px 14px max(18px,env(safe-area-inset-bottom))}'
          + '#rwLy .lh{display:flex;align-items:center;gap:8px;font-size:15px}#rwLy .lh b{flex:1}#rwLy .lx{width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.1);color:#fff}'
          + '#rwLy .rk{margin-top:10px;padding:14px;border-radius:18px;text-align:center;background:linear-gradient(135deg,rgba(99,102,241,.35),rgba(236,72,153,.25));border:1px solid rgba(255,255,255,.14)}#rwLy .rk .e{font-size:44px;line-height:1.1}#rwLy .rk .n{font-weight:900;font-size:18px}#rwLy .rk .lpn{font-size:12px;color:#c7d2fe}'
          + '#rwLy .bar{height:8px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden;margin-top:8px}#rwLy .bar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#fde047,#f472b6)}'
          + '#rwLy .g4{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:10px}#rwLy .g4>div{padding:8px 4px;border-radius:12px;background:rgba(255,255,255,.07);text-align:center;font-size:10.5px;color:#cbd5e1}#rwLy .g4 b{display:block;font-size:16px;color:#fff}'
          + '#rwLy .sc{margin-top:14px;font-weight:800;font-size:13px}#rwLy .it{display:flex;align-items:center;gap:8px;margin-top:6px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.06);font-size:12.5px}#rwLy .it span.k{flex:1;min-width:0}'
          + '#rwLy .bt{padding:6px 12px;border-radius:99px;background:#6366f1;color:#fff;font-weight:800;font-size:12px}#rwLy .bt:disabled{opacity:.4}#rwLy .sm{font-size:11px;color:#94a3b8;margin-top:4px;line-height:1.5}#rwLy .lk{word-break:break-all;font-size:11px;padding:8px 10px;border-radius:10px;background:rgba(0,0,0,.35);color:#a5b4fc;margin-top:6px}';
        document.head.appendChild(c);
      }
      function lyDraw() {
        const w = document.getElementById('rwLy'); if (!w) return; const d = LY.d; const p = w.querySelector('.lp'); const C = window.YukoCloud; const uid = C && C.user ? C.user.uid : '';
        if (!d) { p.innerHTML = '<div class="lh"><b>🏅 สมาชิกตัวยง</b><button type="button" class="lx" data-ly="x">✕</button></div><div class="sm" style="text-align:center;padding:30px 10px">' + (uid ? (window.__rwLyErr === 'rules' ? 'ระบบ Rank กำลังเปิดใช้งาน รออัปเดตจากทีมงานอีกนิดนะคะ 🏅' : 'กำลังโหลด…') : 'ล็อกอิน Cloud ก่อนนะคะ จึงจะสะสมแต้มได้ 🏅') + '</div>'; return; }
        const i = lyIdx(d.lp), r = LYR[i], nx = LYR[i + 1]; const pg = nx ? Math.round((d.lp - r[2]) / (nx[2] - r[2]) * 100) : 100; const L = S && S.ly && S.ly.d === lyD() ? S.ly : { act: 0 }; const ageD = Math.max(0, lyD() - Math.floor((d.joined && d.joined.toMillis ? d.joined.toMillis() : Date.now()) / 864e5));
        let h = '<div class="lh"><b>🏅 สมาชิกตัวยง</b><button type="button" class="lx" data-ly="x">✕</button></div>';
        h += '<div class="rk"><div class="e">' + r[0] + '</div><div class="n">' + r[1] + '</div><div class="lpn">' + d.lp.toLocaleString() + ' LP' + (nx ? ' • อีก ' + (nx[2] - d.lp).toLocaleString() + ' LP ถึง ' + nx[1] + ' (+' + nx[3] + ' RW)' : ' • ยศสูงสุดแล้ว') + '</div><div class="bar"><i style="width:' + pg + '%"></i></div></div>';
        h += '<div class="g4"><div><b>' + d.days + '</b>วันที่เข้าใช้</div><div><b>' + d.streak + '🔥</b>สตรีค</div><div><b>' + Math.min(60, Math.max(L.act, d.act || 0)) + '/60</b>วันนี้</div><div><b>' + ageD + '</b>อายุบัญชี(วัน)</div></div>';
        h += '<div class="sm">รับ RW แล้วรวม ' + (d.taken || 0).toLocaleString() + ' • ทุก 10 LP = 1 RW อัตโนมัติ • ขึ้นยศรับโบนัสทันที</div>';
        h += '<div class="sc">✨ วิธีสะสม LP</div><div class="sm">เข้าใช้วันใหม่ +10 • สตรีคครบทุก 7 วัน +50 • ทุก 30 วันของอายุบัญชี +30 • เล่นกับน้อง โพสต์ คอมเมนต์ รีแอคชั่น ฯลฯ รวมไม่เกิน 60 LP/วัน</div>';
        h += '<div class="sc">🤝 ชวนเพื่อน</div><div class="sm">เพื่อนสมัครจากลิงก์นี้และใช้งานจริง ≥3 วัน คุณได้ 100 RW (คนที่ 1–5) • 50 RW (6–20) • 20 RW (21+) เพดาน 1,500 RW/30 วัน • เพื่อนใหม่ได้ต้อนรับ 50 RW</div>';
        const lk = uid ? location.origin + location.pathname + '?ref=' + uid : ''; h += '<div class="lk">' + escapeHtml(lk) + '</div><div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="bt" data-ly="copy">คัดลอกลิงก์</button><button type="button" class="bt" data-ly="share" style="background:#ec4899">แชร์</button></div>';
        h += '<div class="sm">ชวนสำเร็จแล้ว ' + (d.refN || 0) + ' คน • ได้ ' + (d.refRw || 0).toLocaleString() + ' RW</div>';
        if (LY.refs && LY.refs.length) LY.refs.forEach(function (x) { const ok = x.days >= 3 && x.acts >= 10; h += '<div class="it"><span class="k">' + escapeHtml(x.nm) + '<br><small style="color:#94a3b8">เข้าใช้ ' + x.days + '/3 วัน • ปฏิสัมพันธ์ ' + Math.min(x.acts, 10) + '/10</small></span>' + (x.paid ? '<span>✔ รับแล้ว</span>' : '<button type="button" class="bt" data-ly="claim" data-id="' + x.id + '"' + (ok ? '' : ' disabled') + '>รับแต้ม</button>') + '</div>'; });
        h += '<div class="sc">🏆 อันดับ Top 20</div>';
        if (LY.lb) LY.lb.forEach(function (x, j) { h += '<div class="it"' + (x.id === uid ? ' style="outline:1px solid #a5b4fc"' : '') + '><span style="width:26px;font-weight:900">' + (j < 3 ? ['🥇', '🥈', '🥉'][j] : (j + 1)) + '</span><span class="k">' + escapeHtml(x.nm) + '</span><span>' + LYR[lyIdx(x.lp)][0] + ' ' + x.lp.toLocaleString() + '</span></div>'; }); else h += '<div class="sm">กำลังโหลด…</div>';
        p.innerHTML = h;
      }
      function lyOpen() {
        if (!S) { toast('เปิดน้องสัตว์เลี้ยงก่อนนะคะ'); return; } lyCss(); let w = document.getElementById('rwLy'); if (w) w.remove(); w = document.createElement('div'); w.id = 'rwLy'; w.innerHTML = '<div class="lp"></div>';
        w.addEventListener('click', function (e) {
          if (e.target === w || e.target.closest('[data-ly="x"]')) { w.remove(); return; } const b = e.target.closest('[data-ly]'); if (!b) return; const k = b.dataset.ly; const C = window.YukoCloud; const lk = C && C.user ? location.origin + location.pathname + '?ref=' + C.user.uid : '';
          if (k === 'copy') { try { navigator.clipboard.writeText(lk).then(function () { toast('คัดลอกลิงก์ชวนเพื่อนแล้ว 🤝'); }); } catch (x) { toast(lk); } }
          else if (k === 'share') { if (navigator.share) { navigator.share({ title: 'มาเล่น Yuko OS ด้วยกัน', text: 'เข้ามาเลี้ยงน้อง แชต โพสต์ รับแต้มกัน!', url: lk }).catch(function () {}); } else { try { navigator.clipboard.writeText(lk); toast('คัดลอกลิงก์ชวนเพื่อนแล้ว 🤝'); } catch (x) {} } }
          else if (k === 'claim') lyClaimRef(b.dataset.id);
        });
        document.body.appendChild(w); lyDraw(); lySync().then(function () { lyLoadRefs(); lyLoadLb(); });
      }
      window.rwLoyalty = { open: lyOpen, sync: lySync, state: function () { return { d: LY.d, ent: LY.d ? lyEnt(LY.d) : 0 }; }, _ev: lyEvent, _ent: lyEnt, _idx: lyIdx };
      setInterval(function () { if (document.visibilityState !== 'visible') return; const C = window.YukoCloud; if (!(C && C.ready && C.user && S)) return; if (!LY.d || LY.d.last < lyD()) lySync(); }, 20000);
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && LY.d && S && S.ly && S.ly.act > (LY.d.act || 0)) lySync(); });
"""
rep("      window.rwQuestOrb = {", MOD + "      window.rwQuestOrb = {")
# menu card
rep("ref.parentNode.appendChild(q); try { if (window.rwQuest) window.rwQuest.ready(); } catch (e) {} }","ref.parentNode.appendChild(q); try { if (window.rwQuest) window.rwQuest.ready(); } catch (e) {} }\n        if (!document.getElementById('rwLyCard')) { const y = document.createElement('button'); y.type = 'button'; y.id = 'rwLyCard'; y.className = ref.className; y.style.cssText = 'background:linear-gradient(135deg,rgba(234,179,8,.4),rgba(236,72,153,.35))'; y.innerHTML = '<span style=\"font-size:24px;line-height:1\">🏅</span><span class=\"block\"><span class=\"block text-sm font-semibold text-white leading-tight\">สมาชิกตัวยง & ชวนเพื่อน</span><span class=\"block text-[11px] text-amber-100/80 mt-0.5\">สะสม LP ขึ้นยศ รับ RW</span></span>'; y.addEventListener('click', function () { if (window.rwLoyalty) window.rwLoyalty.open(); }); ref.parentNode.appendChild(y); }")
# client backoff for Worker 429
rep("      post: async function (body) {\n        const t = await window.YukoCloud.user.getIdToken();","      post: async function (body) {\n        if (Date.now() < (window.__rwRlUntil || 0)) { const e0 = new Error('rate'); e0.code = 'rate'; throw e0; } /* v2.279 หน่วงเวลาหลังโดนจำกัด ไม่ยิงซ้ำถี่ */\n        const t = await window.YukoCloud.user.getIdToken();")
rep("        if (!res.ok) { let j = {}; try { j = await res.json(); } catch (e) {} const er = new Error(j.error || ('HTTP ' + res.status));","        if (res.status === 429) { const ra = Number(res.headers.get('Retry-After')) || 60; window.__rwRlUntil = Date.now() + Math.min(900, ra) * 1000 + Math.floor(Math.random() * 3000); }\n        if (!res.ok) { let j = {}; try { j = await res.json(); } catch (e) {} const er = new Error(j.error || ('HTTP ' + res.status));")
open(p,'w',encoding='utf-8').write(s); print('ok')
