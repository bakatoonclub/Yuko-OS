import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.348.0';","const APP_VERSION = '2.349.0';")
rep("{ v: '2.348.0'", "{ v: '2.349.0', date: '2026-12-21', pub: ['👣 แจ้งเตือนผู้มาเยี่ยมดูละเอียดขึ้น: อยู่นานแค่ไหน (เข้า–ออก) และทำอะไรบ้าง เช่น ทักทาย ตีกับน้อง แกล้งด้วยไอเทมอะไร ทั้งในแจ้งเตือนและประวัติผู้มาเยี่ยม','😈 แกล้งเพื่อนตอนไปเยี่ยมบ้าน (ใหม่!): ปุ่ม “😈 แกล้ง” ใช้ไอเทมแกล้งจากกระเป๋า — 🍌เปลือกกล้วย(ลื่นล้ม) 🧦ถุงเท้าเหม็น 🪶ขนนกจั๊กจี้ 🍋มะนาวเปรี้ยว 🫧ฟองสบู่ (ซื้อที่ตลาดหมวดของใช้พิเศษ) น้องเจ้าของบ้านติดสถานะชั่วคราวและเจ้าของได้แจ้งเตือนว่าใครแกล้ง ใช้ยาหรือรอให้หายได้ แกล้งได้ไม่เกิน 3 ครั้ง/วัน/บ้าน และแกล้งน้องที่ป่วยหรือบาดเจ็บไม่ได้'], dev: ['visits item update ได้เฉพาะ end/act โดยผู้เยี่ยม (PL.act, PL.vref, plStop เขียนทับ); VL เก็บ id; nfVisit อ่านจาก VL','คอลเลกชันใหม่ pranks/{host}/items id=from_day_n(0-2) k∈slip/smelly/tickle/sour/foam — กฎ Firestore ใหม่ + test','ไอเทม pk_* เป็น g=tool มี pk; S.prk {k,until} หมดเวลาใน tick, ล้างด้วยยา; PRK table; prkListen'], items: [] },\n      { v: '2.348.0'")
# items
rep("        add('med', { id: 'inj_band',","""        [['pk_banana', '🍌', 'เปลือกกล้วยลื่น', 30, 'slip', 'แกล้ง: น้องเพื่อนลื่นล้ม'], ['pk_sock', '🧦', 'ถุงเท้าเหม็น', 25, 'smelly', 'แกล้ง: น้องเพื่อนเหม็นหึ่ง 30 นาที'], ['pk_feather', '🪶', 'ขนนกจั๊กจี้', 20, 'tickle', 'แกล้ง: น้องเพื่อนจั๊กจี้ซน'], ['pk_lemon', '🍋', 'มะนาวเปรี้ยวจี๊ด', 20, 'sour', 'แกล้ง: น้องเพื่อนหน้าเปรี้ยว'], ['pk_foam', '🫧', 'ฟองสบู่ปุ๋งปั๊ง', 15, 'foam', 'แกล้งแบบน่ารัก: ฟองลอยติดตัวน้องเพื่อน']].forEach(function (q) { add('tool', { id: q[0], ic: q[1], n: q[2], p: q[3], p0: Math.round(q[3] / 2), pk: q[4], d: q[5] + ' • ใช้ได้ตอนไปเยี่ยมบ้านเพื่อน (ปุ่ม 😈 แกล้ง)' }); });
        add('med', { id: 'inj_band',""")
# PRK table and apply, near rfAdd definition
rep("      function rfAdd() {","""      /* v2.349 แกล้งเพื่อน */
      const PRK = { slip: { ic: '🍌', n: 'ลื่นล้ม', min: 10, mood: -10, hp: -4, say: 'โอ๊ย! ใครวางเปลือกกล้วย 😵' }, smelly: { ic: '💨', n: 'เหม็นหึ่ง', min: 30, mood: -8, hp: 0, say: 'เหม็นอะไรเนี่ย! 🤢' }, tickle: { ic: '🤪', n: 'จั๊กจี้ซน', min: 20, mood: -4, hp: 0, say: 'ฮิๆๆ จั๊กจี้ๆ 🤣', nau: 1 }, sour: { ic: '😖', n: 'หน้าเปรี้ยว', min: 20, mood: -5, hp: 0, say: 'เปรี้ยวววว 😝' }, foam: { ic: '🫧', n: 'ฟองสบู่ติดตัว', min: 15, mood: 2, hp: 0, say: 'ฟองลอยเต็มเลย~ 🫧' } };
      function prkLeft() { return S && S.prk && S.prk.until > Date.now() ? S.prk : null; }
      function prkApply(k, who) {
        const p = PRK[k]; if (!S || !p) return false; S.prk = { k: k, until: Date.now() + p.min * 60000, by: String(who || '').slice(0, 30) }; S.mood = clamp((S.mood || 0) + p.mood); if (p.hp) S.health = Math.max(3, S.health + p.hp); if (p.nau) S.naughty = true;
        try { bubble(p.say, 3200); fx(p.ic, 5); boing(); beep(300, 160); } catch (e) {} try { save(); render(); } catch (e) {} return true;
      }
      function rfAdd() {""")
# tick expiry
rep("        lotSweep(now);","        lotSweep(now); if (S.prk && S.prk.until <= now) { S.prk = null; }",)
# status icon
rep("const ic = (S.sick ? '🤒' : '') + (il ?","const pk0 = prkLeft(); const ic = (pk0 ? PRK[pk0.k].ic : '') + (S.sick ? '🤒' : '') + (il ?")
# tool use msg
rep("else if (it.g === 'tool') { toast('ใช้ตอนกดปุ่ม ✏️ เปลี่ยนชื่อ ในแผงน้อง'); return; }","else if (it.g === 'tool') { toast(it.pk ? 'ไอเทมแกล้ง ใช้ตอนไปเยี่ยมบ้านเพื่อน กดปุ่ม 😈 แกล้ง' : 'ใช้ตอนกดปุ่ม ✏️ เปลี่ยนชื่อ ในแผงน้อง'); return; }")
rep("if (!S.sick && S.health >= 100 && !(injLv() && ijd)) { bubble('น้องแข็งแรงดี ไม่ต้องกินยา', 2200); return; }","if (!S.sick && S.health >= 100 && !(injLv() && ijd) && !prkLeft()) { bubble('น้องแข็งแรงดี ไม่ต้องกินยา', 2200); return; } S.prk = null;")
# visit tracking
rep("PL.fc = 0; PL.vis = 0;","PL.fc = 0; PL.vis = 0; PL.act = []; PL.t0 = Date.now(); PL.vref = null;")
rep("injHit(dmg >= 14 ? 2 : 1, 'ตีกันตอนไปเยี่ยมบ้าน', 0.2);","injHit(dmg >= 14 ? 2 : 1, 'ตีกันตอนไปเยี่ยมบ้าน', 0.2); try { PL.act && PL.act.push('fight'); } catch (e) {}")
rep("      function plStop() { try {","""      function plStop() { try { if (PL.vref && PL.t0) { const ac = (PL.act || []).filter(function (v, i, a) { return a.indexOf(v) === i; }).slice(0, 8); PL.vref.update({ end: Date.now(), act: ac }).catch(function () {}); PL.vref = null; } const pb = document.getElementById('rwPlPk'); if (pb) pb.remove(); } catch (e) {} try {""")
rep("""          .then(function () { try { localStorage.setItem(lk, '1'); } catch (e) {} visitReward(); })""","""          .then(function () { try { localStorage.setItem(lk, '1'); } catch (e) {} PL.vref = vr; visitReward(); })""")
# VL id
rep("VL = sn.docs.map(function (x) { return x.data(); });","VL = sn.docs.map(function (x) { return Object.assign({ id: x.id }, x.data()); });")
rep("x: { sk: x.sk || '', eq: x.eq || null,","x: { vid: x.id, sk: x.sk || '', eq: x.eq || null,")
# visit log durations
rep("""' <span style="color:#94a3b8">(น้อง ' + dEsc(x.pn) + ')</span></div>'; }).join('');""","""' <span style="color:#94a3b8">(น้อง ' + dEsc(x.pn) + ')</span>' + visitMeta(x) + '</div>'; }).join('');""")
rep("      function visitLog() {","""      function visitDur(x) { if (!x || !x.end || !x.ts) return ''; const m = Math.max(0, Math.round((x.end - x.ts) / 60000)); return m < 1 ? 'ไม่ถึงนาที' : m < 60 ? m + ' นาที' : Math.floor(m / 60) + ' ชม. ' + (m % 60) + ' นาที'; }
      function visitActs(x) { return (x && Array.isArray(x.act) ? x.act : []).map(function (a) { if (a === 'fight') return '⚔️ ตีกับน้องเรา'; if (a.indexOf('pk:') === 0) { const p = PRK[a.slice(3)]; const q = MK_ALL['pk_' + ({ slip: 'banana', smelly: 'sock', tickle: 'feather', sour: 'lemon', foam: 'foam' })[a.slice(3)]]; return p ? (q ? q.ic + ' ' : '') + 'แกล้ง: ' + p.n : ''; } return ''; }).filter(Boolean); }
      function visitMeta(x) { const d = visitDur(x), a = visitActs(x); if (!d && !a.length) return ''; return '<div style="font-size:11.5px;color:#94a3b8;margin:2px 0 0 10px">' + (d ? '⏱️ อยู่ ' + dEsc(d) : '') + (a.length ? (d ? ' • ' : '') + dEsc(a.join(' • ')) : '') + '</div>'; }
      window.rwVisitInfo = function (vid) { const x = VL.find(function (v) { return v.id === vid; }); return x ? { dur: visitDur(x), acts: visitActs(x), end: x.end || 0 } : null; };
      function visitLog() {""")
# nfVisit: show meta
rep("""'</div>' + (x.gift ? '<div style="margin-top:8px;color:#86efac;font-weight:700;font-size""","""'</div>' + (function () { const vi = x.vid && window.rwVisitInfo ? window.rwVisitInfo(x.vid) : null; if (!vi) return ''; return '<div style="margin-top:8px;font-size:12.5px;color:#cbd5e1;line-height:1.7">' + (vi.dur ? '⏱️ อยู่นาน ' + e(vi.dur) : '⏱️ ยังอยู่ที่บ้านคุณ หรือไม่ได้บันทึกเวลาออก') + (vi.acts.length ? '<br>' + vi.acts.map(e).join('<br>') : '<br>🙂 แค่แวะมาทักทาย ไม่ได้ทำอะไรกับน้องคุณ') + '</div>'; })() + (x.gift ? '<div style="margin-top:8px;color:#86efac;font-weight:700;font-size""")
# prank button + send, appended after duelBtn definition start
rep("      function duelBtn() {\n        if (document.getElementById('rwPlDuel') || !PL.cu) return;","""      function prankBtn() {
        if (document.getElementById('rwPlPk') || !PL.cu) return;
        if (!document.getElementById('rwPkCss')) { const c = document.createElement('style'); c.id = 'rwPkCss'; c.textContent = '#rwPlPk{position:fixed;left:50%;bottom:calc(112px + env(safe-area-inset-bottom));translate:-50% 0;z-index:9410;padding:9px 18px;border-radius:999px;font-weight:800;font-size:13px;color:#fff;background:linear-gradient(135deg,#f97316,#ef4444);box-shadow:0 8px 22px rgba(249,115,22,.5);border:1px solid rgba(255,255,255,.35)}'; document.head.appendChild(c); }
        const b = document.createElement('button'); b.id = 'rwPlPk'; b.type = 'button'; b.textContent = '😈 แกล้ง'; document.body.appendChild(b);
        b.onclick = function () {
          const C = window.YukoCloud; if (!(C && C.ready && C.user && C.db) || !S) { toast('ต้องล็อกอินก่อนนะ'); return; }
          if (PL.d && (PL.d.m === 'sick' || (PL.d.inj | 0) > 0)) { toast('น้องเขาไม่สบาย/บาดเจ็บอยู่ ใจดีหน่อยนะ 🥺 แกล้งไม่ได้'); return; }
          const ks = Object.keys(S.inv || {}).filter(function (k) { return MK_ALL[k] && MK_ALL[k].pk && S.inv[k] > 0; });
          const body = ks.length ? '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px">' + ks.map(function (k) { const it = MK_ALL[k], p = PRK[it.pk]; return '<button type="button" class="rw-slime" data-pk="' + k + '" style="padding:10px 6px;text-align:center"><div style="font-size:30px">' + it.ic + '</div><div style="font-size:12px;font-weight:800">' + it.n + '</div><div style="font-size:10.5px;opacity:.75">x' + S.inv[k] + ' • ' + p.n + '</div></button>'; }).join('') + '</div><div style="font-size:11px;color:#94a3b8;margin-top:8px">แกล้งได้ไม่เกิน 3 ครั้ง/วัน/บ้าน • ผลอยู่ชั่วคราว เจ้าของใช้ยาหรือรอให้หายได้</div>' : '<div style="text-align:center;padding:14px;color:#cbd5e1">ยังไม่มีไอเทมแกล้ง 🎒<br><span style="font-size:12px;color:#94a3b8">ซื้อที่ตลาด หมวด “ของใช้พิเศษ” (🍌🧦🪶🍋🫧)</span></div>';
          try { window.rwMagic.open({ title: '😈 เลือกไอเทมแกล้ง', color: '#f97316', html: body, onClick: function (ev, close) { const q = ev.target.closest && ev.target.closest('[data-pk]'); if (!q) return; close && close(); prankSend(q.getAttribute('data-pk')); } }); } catch (e) {}
        };
      }
      async function prankSend(id) {
        try {
          const C = window.YukoCloud, it = MK_ALL[id]; if (!(S && it && it.pk && S.inv[id] > 0 && PL.cu && C && C.db && C.user)) return; const k = it.pk, d = dayKey(), lk = 'rw_pk_' + PL.cu + '_' + d; let n = 0; try { n = parseInt(localStorage.getItem(lk) || '0', 10) || 0; } catch (e) {}
          if (n >= 3) { toast('แกล้งบ้านนี้ครบ 3 ครั้งแล้ววันนี้ 😇'); return; } const cu = getCurrentUser() || {};
          try { await C.db.collection('pranks').doc(PL.cu).collection('items').doc(C.user.uid + '_' + d + '_' + n).set({ from: C.user.uid, fn: String(cu.displayName || cu.username || 'ผู้เล่น').slice(0, 40), k: k, d: d, ts: Date.now() }); }
          catch (e) { toast(e && e.code === 'permission-denied' ? 'แกล้งไม่ได้ (ครบโควตาวันนี้ หรือกฎระบบยังไม่อัปเดต)' : 'ส่งไม่สำเร็จ ลองใหม่นะ'); return; }
          try { localStorage.setItem(lk, String(n + 1)); } catch (e) {} S.inv[id]--; try { logH('use', id, 1, 'แกล้งน้อง ' + String((PL.d && PL.d.name) || '') + ' ที่บ้านเพื่อน'); } catch (e) {} save(); PL.act && PL.act.push('pk:' + k);
          try { say2p('😈 ฮิฮิ ' + PRK[k].n + '!'); if (PL.host) plBurst(PL.host, [it.ic, '😈', '✨'], 6); beep(520, 880); } catch (e) {} toast('แกล้งสำเร็จ ' + it.ic + ' น้องเขา' + PRK[k].n);
        } catch (e) {}
      }
      function say2p(t) { try { const el = PL.el2 || PL.el; if (!el) return; const o = el.querySelector('.bb'); if (o) o.remove(); const b = document.createElement('div'); b.className = 'bb'; b.textContent = t; el.appendChild(b); setTimeout(function () { b.remove(); }, 2400); } catch (e) {} }
      let prkU = '';
      function prkListen() {
        const C = window.YukoCloud; if (!(C && C.ready && C.user && C.db && S)) return; if (prkU === C.user.uid) return; prkU = C.user.uid; const me = C.user.uid, sk = 'rw_prk_seen_' + me; let seen = 0; try { seen = parseInt(localStorage.getItem(sk) || '0', 10) || 0; } catch (e) {}
        C.db.collection('pranks').doc(me).collection('items').orderBy('ts', 'desc').limit(20).onSnapshot(function (sn) {
          const fresh = sn.docs.map(function (x) { return x.data(); }).filter(function (x) { return x.ts > seen && PRK[x.k]; }).sort(function (a, b) { return a.ts - b.ts; }); if (!fresh.length) return;
          fresh.forEach(function (x) { seen = Math.max(seen, x.ts); if (Date.now() - x.ts > 6 * 3600000) return; const p = PRK[x.k]; prkApply(x.k, x.fn); try { const vu = (state.users || []).find(function (u) { return u && u.cloudUid === x.from; }); pushSystemNotification({ type: 'system', kind: 'prank', fromId: vu ? vu.id : '', fromName: x.fn, fromAvatar: (vu && vu.avatar) || '', title: '😈 ' + x.fn + ' แกล้งน้องของคุณ', body: p.ic + ' น้องติดสถานะ “' + p.n + '” นาน ' + p.min + ' นาที — ใช้ยาในกระเป๋าเพื่อหายเร็วขึ้นได้' }); } catch (e) {} });
          try { localStorage.setItem(sk, String(seen)); } catch (e) {}
        }, function () { prkU = ''; });
      }
      window.addEventListener('yukocloud:auth', function () { prkU = ''; setTimeout(prkListen, 3800); }); setInterval(prkListen, 15000); setTimeout(prkListen, 6500);
      function duelBtn() {
        try { prankBtn(); } catch (e) {}
        if (document.getElementById('rwPlDuel') || !PL.cu) return;""")
open(path,'w',encoding='utf-8').write(s)
