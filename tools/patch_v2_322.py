p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.321.0';","const APP_VERSION = '2.322.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.322.0', date: '2026-12-21', pub: ['🎁 (เจ้าของระบบ) เมนูใหม่ "แจกเหรียญ/ของขวัญ": มอบ RW ให้สมาชิกคนไหนก็ได้ไม่จำกัดจำนวน ใส่เองหรือเลือกปุ่มลัด / "ตั้งยอดเหรียญเป็นค่าที่กำหนด" / ส่งไอเทมจากตลาดสัตว์เลี้ยงเป็นของขวัญ — ทำกับตัวเองได้ด้วย', 'ผู้รับจะเห็นป๊อปอัปของขวัญทันที (หรือตอนเปิดแอปครั้งถัดไปถ้าออฟไลน์) พร้อมข้อความจากพี่ และมีแจ้งเตือนในระบบ'], dev: ['คอลเลกชันใหม่ gifts/{cloudUid}/items/{id} {from,t:rw|rwset|item,amt,item,n,note,ts}: create ได้เฉพาะ ownerAcct() (อีเมลเจ้าของ+verified), ผู้รับอ่าน/ลบของตัวเอง; ผู้รับ onSnapshot → rwPetGrant(g) → ลบเอกสาร + บันทึก id ที่ใช้แล้วใน rw_gift_done (กันซ้ำ); ถ้าแค็ตตาล็อกยังไม่โหลดจะรอแล้วลองใหม่; module rwGift (UI เจ้าของ #rwGfCard เฉพาะ myRole==owner); firestore.rules + เคสทดสอบ — ต้องวางกฎใหม่'], items: [] },
""")
rep("      window.rwPetItem = function (id) { return MK_ALL[id] || null; };","""      window.rwPetItem = function (id) { return MK_ALL[id] || null; };
      window.rwPetCatLoad = function () { return catLoad(); }; window.rwPetAllItems = function () { return Object.keys(MK_ALL).map(function (k) { return MK_ALL[k]; }); };
      window.rwPetGrant = function (g) {
        try {
          const u = uid(); if (!u) return false; if (g.t === 'item' && !MK_ALL[g.item]) return false;
          if (!S || S.__id !== u) { S = load(); if (!S) return false; S.__id = u; delete S.__csync; cSig = impSig(S); setTimeout(cloudSync, 2500); }
          const amt = Math.max(-1e9, Math.min(1e9, Math.floor(Number(g.amt) || 0)));
          if (g.t === 'rw') S.coins = Math.max(0, Math.floor((S.coins || 0) + amt)); else if (g.t === 'rwset') S.coins = Math.max(0, amt);
          else if (g.t === 'item') { const it = MK_ALL[g.item], n = Math.max(1, Math.min(99, g.n | 0 || 1)); if (!it.s && it.g !== 'chr' && it.g !== 'deco') { if (!S.inv) S.inv = {}; S.inv[g.item] = (S.inv[g.item] || 0) + n; } else { if (!S.owned) S.owned = []; if (S.owned.indexOf(g.item) < 0) S.owned.push(g.item); } } else return false;
          save(); try { cloudPush(true); } catch (e) {} try { render(); } catch (e) {} return true;
        } catch (e) { return false; }
      };""")
mod = r'''
    // ===== v2.322 ของขวัญจากเจ้าของระบบ: แจก RW / ตั้งยอด / ส่งไอเทมตลาด → ผู้รับเห็นป๊อปอัป + แจ้งเตือน =====
    (function () {
      const DK = 'rw_gift_done';
      const done = function () { try { return JSON.parse(localStorage.getItem(DK) || '[]'); } catch (e) { return []; } };
      const mark = function (id) { try { const a = done(); a.push(id); localStorage.setItem(DK, JSON.stringify(a.slice(-200))); } catch (e) {} };
      const esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
      let unsub = null, subUid = '', busy = {};
      function describe(g) { if (g.t === 'rw') return (g.amt >= 0 ? '🪙 +' : '🪙 ') + Number(g.amt).toLocaleString() + ' RW'; if (g.t === 'rwset') return '🪙 ปรับยอดเหรียญเป็น ' + Number(g.amt).toLocaleString() + ' RW'; const it = window.rwPetItem && window.rwPetItem(g.item); return '🎁 ' + (it ? it.ic + ' ' + it.n : g.item) + ' ×' + (g.n || 1); }
      async function handle(docSnap, ref) {
        const id = docSnap.id; if (busy[id]) return; busy[id] = 1; const g = docSnap.data();
        try {
          if (done().indexOf(id) < 0) {
            if (g.t === 'item' && window.rwPetCatLoad) await window.rwPetCatLoad();
            if (!(window.rwPetGrant && window.rwPetGrant(g))) { busy[id] = 0; setTimeout(function () { handle(docSnap, ref); }, 20000); return; }
            mark(id);
            const body = describe(g) + (g.note ? '\n“' + g.note + '”' : '');
            try { pushSystemNotification({ type: 'system', title: '🎁 ของขวัญจากพี่แบงค์', body: body.replace(/\n/g, ' ') }); } catch (e) {}
            try { if (window.rwMagic) window.rwMagic.open({ title: '🎁 ของขวัญจากพี่แบงค์!', color: '#f472b6', html: '<div style="text-align:center;padding:6px 4px"><div style="font-size:54px;line-height:1.1">🎁</div><div style="font-weight:800;font-size:18px;margin-top:10px">' + esc(describe(g)) + '</div>' + (g.note ? '<div style="margin-top:10px;font-size:13px;color:#cbd5e1">“' + esc(g.note) + '”</div>' : '') + '<div style="margin-top:12px;font-size:11px;color:#94a3b8">เข้ากระเป๋าสัตว์เลี้ยงแล้ว</div></div>' }); else showToast('🎁 ได้รับของขวัญจากพี่แบงค์: ' + describe(g)); } catch (e) {}
          }
          await ref.doc(id).delete().catch(function () {});
        } catch (e) { busy[id] = 0; }
      }
      function listen() {
        const C = window.YukoCloud; if (!(C && C.ready && C.user && C.db)) return; if (subUid === C.user.uid) return; if (unsub) { try { unsub(); } catch (e) {} } subUid = C.user.uid;
        const ref = C.db.collection('gifts').doc(C.user.uid).collection('items');
        unsub = ref.onSnapshot(function (sn) { sn.docChanges().forEach(function (ch) { if (ch.type === 'added') handle(ch.doc, ref); }); }, function () { subUid = ''; });
      }
      window.addEventListener('yukocloud:auth', function () { subUid = ''; setTimeout(listen, 2500); }); setInterval(listen, 15000); setTimeout(listen, 4000);
      /* ---------- UI เจ้าของ ---------- */
      const isOwner = function () { try { const C = window.YukoCloud; return !!(C && C.ready && C.user && C.myRole === 'owner'); } catch (e) { return false; } };
      let R = null, T = 'rw', MD = 'rw', IT = null;
      const IS = 'width:100%;padding:11px 13px;border-radius:12px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);color:#fff;font-size:14px;outline:none;margin-top:6px';
      const chip = function (on, a, v, t) { return '<button type="button" ' + a + '="' + v + '" style="padding:8px 13px;border-radius:999px;font-weight:700;font-size:12.5px;border:1px solid ' + (on ? '#f472b6' : 'rgba(255,255,255,.14)') + ';background:' + (on ? 'rgba(244,114,182,.22)' : 'rgba(255,255,255,.05)') + ';color:' + (on ? '#fce7f3' : '#cbd5e1') + '">' + t + '</button>'; };
      function users(q) { q = (q || '').trim().toLowerCase(); return (state.users || []).filter(function (u) { return u.cloudUid && (!q || String(u.displayName || '').toLowerCase().indexOf(q) >= 0 || String(u.username || '').toLowerCase().indexOf(q) >= 0); }).slice(0, 8); }
      function open() {
        if (!isOwner()) { showToast('เมนูนี้สำหรับเจ้าของระบบเท่านั้น'); return; }
        document.getElementById('rwGfPanel')?.remove(); if (window.rwPetCatLoad) window.rwPetCatLoad();
        const d = document.createElement('div'); d.id = 'rwGfPanel'; d.style.cssText = 'position:fixed;inset:0;z-index:9890;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:12px';
        const draw = function () {
          const me = (function () { try { return window.YukoCloud.user.uid; } catch (e) { return ''; } })();
          const q = (d.querySelector('#gfQ') || {}).value || '', iq = (d.querySelector('#gfIq') || {}).value || '';
          const ul = users(q).map(function (u) { return '<button type="button" data-gu="' + esc(u.cloudUid) + '" data-gn="' + esc(u.displayName || u.username) + '" style="display:block;width:100%;text-align:left;padding:8px 10px;margin-top:5px;border-radius:10px;background:' + (R && R.uid === u.cloudUid ? 'rgba(244,114,182,.25)' : 'rgba(255,255,255,.05)') + ';font-size:13px">' + esc(u.displayName || u.username) + ' <span style="color:#94a3b8;font-size:11px">@' + esc(u.username || '') + '</span></button>'; }).join('');
          const items = T === 'item' ? (window.rwPetAllItems ? window.rwPetAllItems() : []).filter(function (it) { return it && it.id && (!iq || String(it.n).toLowerCase().indexOf(iq.toLowerCase()) >= 0); }).slice(0, 24).map(function (it) { return '<button type="button" data-gi="' + esc(it.id) + '" style="padding:7px 10px;margin:4px 4px 0 0;border-radius:10px;font-size:12px;border:1px solid ' + (IT === it.id ? '#f472b6' : 'rgba(255,255,255,.14)') + ';background:' + (IT === it.id ? 'rgba(244,114,182,.22)' : 'rgba(255,255,255,.05)') + '">' + esc(it.ic || '🎁') + ' ' + esc(it.n) + '</button>'; }).join('') : '';
          d.innerHTML = '<div style="width:100%;max-width:520px;max-height:94vh;overflow:auto;background:#17181d;border:1px solid rgba(255,255,255,.14);border-radius:24px;padding:16px 16px 20px;color:#fff">'
            + '<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">🎁 แจกเหรียญ / ของขวัญ</b><button type="button" id="gfX" style="width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.08)">✕</button></div>'
            + '<div style="font-size:11px;color:#94a3b8;margin-top:3px">เฉพาะเจ้าของระบบ • ผู้รับเห็นป๊อปอัป + แจ้งเตือนทันที</div>'
            + '<div style="margin-top:12px;font-weight:700;font-size:13px">👤 ผู้รับ: <span style="color:#f9a8d4">' + (R ? esc(R.name) : 'ยังไม่ได้เลือก') + '</span></div>'
            + '<div style="margin-top:6px"><button type="button" id="gfMe" style="padding:8px 13px;border-radius:999px;font-weight:700;font-size:12.5px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.05)">⭐ ตัวเอง</button></div>'
            + '<input id="gfQ" placeholder="ค้นหาชื่อ/@username สมาชิก" value="' + esc(q) + '" style="' + IS + '">' + ul
            + '<div style="display:flex;gap:8px;margin-top:14px">' + chip(T === 'rw', 'data-gt', 'rw', '🪙 เหรียญ RW') + chip(T === 'item', 'data-gt', 'item', '🎁 ไอเทมตลาด') + '</div>'
            + (T === 'rw' ? '<div style="display:flex;gap:8px;margin-top:10px">' + chip(MD === 'rw', 'data-gm', 'rw', '➕ เพิ่ม/หัก') + chip(MD === 'rwset', 'data-gm', 'rwset', '🎯 ตั้งยอดเป็น') + '</div><input id="gfAmt" type="number" inputmode="numeric" placeholder="จำนวน RW (ใส่ติดลบ = หัก)" style="' + IS + '"><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">' + [100, 500, 1000, 5000, 10000, 100000].map(function (n) { return '<button type="button" data-ga="' + n + '" style="padding:6px 11px;border-radius:999px;font-size:12px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14)">' + n.toLocaleString() + '</button>'; }).join('') + '</div>'
              : '<input id="gfIq" placeholder="ค้นหาไอเทมในตลาด" value="' + esc(iq) + '" style="' + IS + '"><div style="margin-top:4px">' + (items || '<span style="font-size:12px;color:#94a3b8">กำลังโหลดแค็ตตาล็อก… พิมพ์ค้นหาอีกครั้ง</span>') + '</div><input id="gfN" type="number" min="1" max="99" value="1" style="' + IS + '" placeholder="จำนวนชิ้น">')
            + '<input id="gfNote" maxlength="120" placeholder="ข้อความถึงผู้รับ (ไม่ใส่ก็ได้)" style="' + IS + '">'
            + '<button type="button" id="gfGo" style="margin-top:16px;width:100%;padding:13px;border-radius:14px;font-weight:800;font-size:15px;background:linear-gradient(90deg,#f472b6,#a78bfa);color:#fff">🎁 ส่งเลย</button></div>';
          const a = d.querySelector('#gfAmt'); if (a && d.__amt != null) a.value = d.__amt;
        };
        draw(); document.body.appendChild(d);
        d.addEventListener('input', function (e) { if (e.target.id === 'gfQ' || e.target.id === 'gfIq') { const id = e.target.id, v = e.target.value, p = e.target.selectionStart; const amt = (d.querySelector('#gfAmt') || {}).value; d.__amt = amt; draw(); const n = d.querySelector('#' + id); if (n) { n.focus(); try { n.setSelectionRange(p, p); } catch (x) {} } } });
        d.addEventListener('click', async function (e) {
          if (e.target === d || e.target.closest('#gfX')) { d.remove(); return; }
          const amt = d.querySelector('#gfAmt'); if (amt) d.__amt = amt.value; let b;
          if ((b = e.target.closest('[data-gu]'))) { R = { uid: b.dataset.gu, name: b.dataset.gn }; draw(); }
          else if (e.target.closest('#gfMe')) { try { R = { uid: window.YukoCloud.user.uid, name: 'ตัวเอง' }; } catch (x) {} draw(); }
          else if ((b = e.target.closest('[data-gt]'))) { T = b.dataset.gt; draw(); }
          else if ((b = e.target.closest('[data-gm]'))) { MD = b.dataset.gm; draw(); }
          else if ((b = e.target.closest('[data-ga]'))) { d.__amt = b.dataset.ga; draw(); }
          else if ((b = e.target.closest('[data-gi]'))) { IT = b.dataset.gi; draw(); }
          else if (e.target.closest('#gfGo')) {
            if (!R) { showToast('เลือกผู้รับก่อนนะ'); return; }
            const C = window.YukoCloud, note = (d.querySelector('#gfNote').value || '').trim().slice(0, 120); let g;
            if (T === 'rw') { const v = parseInt((d.querySelector('#gfAmt') || {}).value, 10); if (!isFinite(v) || (MD === 'rw' && v === 0) || Math.abs(v) > 1e8 || (MD === 'rwset' && v < 0)) { showToast('ใส่จำนวนให้ถูกต้องก่อน'); return; } g = { from: C.user.uid, t: MD, amt: v, note: note, ts: Date.now() }; }
            else { if (!IT) { showToast('เลือกไอเทมก่อนนะ'); return; } g = { from: C.user.uid, t: 'item', item: IT, n: Math.max(1, Math.min(99, parseInt((d.querySelector('#gfN') || {}).value, 10) || 1)), note: note, ts: Date.now() }; }
            try { await C.db.collection('gifts').doc(R.uid).collection('items').add(g); showToast('🎁 ส่งให้ ' + R.name + ' แล้ว: ' + describe(g)); d.querySelector('#gfNote').value = ''; }
            catch (er) { showToast('ส่งไม่สำเร็จ: ' + ((er && er.code) || 'error') + (er && er.code === 'permission-denied' ? ' (ต้องวางกฎ Firestore ใหม่)' : '')); }
          }
        });
      }
      window.rwGiftOpen = open;
      function addCard() {
        const ref = document.querySelector('button[data-menu-go="invite"]'); const ex = document.getElementById('rwGfCard');
        if (!isOwner()) { if (ex) ex.remove(); return; } if (!ref || ex) return;
        const b = document.createElement('button'); b.type = 'button'; b.id = 'rwGfCard'; b.className = ref.className.split('hidden').join('');
        b.innerHTML = '<span style="font-size:22px;line-height:1">🎁</span><span class="block"><span class="block text-sm font-semibold text-white leading-tight">แจกเหรียญ/ของขวัญ</span><span class="block text-[11px] text-slate-400 leading-tight mt-0.5">เจ้าของระบบ • RW • ไอเทมตลาด</span></span>';
        b.addEventListener('click', open); ref.parentNode.appendChild(b);
      }
      addCard(); const rm2 = renderMenuHub; renderMenuHub = function () { rm2(); try { addCard(); } catch (e) {} }; setInterval(function () { try { addCard(); } catch (e) {} }, 5000);
    })();
'''
rep("    // ===== v2.236.1 ปุ่ม ✕ โปรไฟล์สมาชิก", mod + "    // ===== v2.236.1 ปุ่ม ✕ โปรไฟล์สมาชิก")
open(p,'w',encoding='utf8').write(s)

r=open('firestore.rules',encoding='utf8').read()
a="    match /slips/{h} {"
assert r.count(a)==1
r=r.replace(a,"""    // v2.322 ของขวัญจากเจ้าของระบบ: เจ้าของ (อีเมลยืนยันแล้ว) สร้างได้ / ผู้รับอ่าน-ลบของตัวเอง / แก้ไม่ได้
    match /gifts/{ruid}/items/{gid} {
      allow read, delete: if isOwner(ruid);
      allow create: if ownerAcct() && inc().from == request.auth.uid && inc().ts is int && inc().t in ['rw', 'rwset', 'item']
        && inc().keys().hasOnly(['from', 't', 'amt', 'item', 'n', 'note', 'ts'])
        && (!('amt' in inc()) || (inc().amt is int && inc().amt >= -100000000 && inc().amt <= 100000000))
        && (!('item' in inc()) || (inc().item is string && inc().item.size() <= 40))
        && (!('n' in inc()) || (inc().n is int && inc().n >= 1 && inc().n <= 99))
        && (!('note' in inc()) || (inc().note is string && inc().note.size() <= 120));
      allow update: if false;
    }
"""+a)
open('firestore.rules','w',encoding='utf8').write(r)

t=open('tools/rules_test_loyalty.js',encoding='utf8').read()
a="  await env.cleanup();"
assert t.count(a)==1
t=t.replace(a,"""  // v2.322 gifts: เจ้าของเท่านั้นที่ส่งได้
  const OWN = env.authenticatedContext('OWN', { email: 'tetsuyatabasa@gmail.com', email_verified: true }).firestore();
  await yes('เจ้าของส่ง RW ให้ U1', setDoc(doc(OWN, 'gifts/U1/items', 'g1'), { from: 'OWN', t: 'rw', amt: 5000, note: 'hi', ts: 1 }));
  await yes('เจ้าของส่งไอเทม', setDoc(doc(OWN, 'gifts/U1/items', 'g2'), { from: 'OWN', t: 'item', item: 'f_bread', n: 3, ts: 1 }));
  await yes('เจ้าของส่งให้ตัวเอง (ตั้งยอด)', setDoc(doc(OWN, 'gifts/OWN/items', 'g3'), { from: 'OWN', t: 'rwset', amt: 999999, ts: 1 }));
  await no('สมาชิกทั่วไปส่งของขวัญให้ตัวเองไม่ได้', setDoc(doc(U1, 'gifts/U1/items', 'x1'), { from: 'U1', t: 'rw', amt: 99999, ts: 1 }));
  await no('สมาชิกทั่วไปส่งให้คนอื่นไม่ได้', setDoc(doc(PM, 'gifts/U1/items', 'x2'), { from: 'PM', t: 'rw', amt: 10, ts: 1 }));
  await no('เจ้าของใส่ฟิลด์แปลก', setDoc(doc(OWN, 'gifts/U1/items', 'g4'), { from: 'OWN', t: 'rw', amt: 1, ts: 1, evil: 1 }));
  await no('เจ้าของใส่ amt เกินเพดาน', setDoc(doc(OWN, 'gifts/U1/items', 'g5'), { from: 'OWN', t: 'rw', amt: 999999999, ts: 1 }));
  await yes('ผู้รับอ่านของขวัญตัวเองได้', getDoc(doc(U1, 'gifts/U1/items', 'g1')));
  await no('คนอื่นอ่านของขวัญไม่ได้', getDoc(doc(PM, 'gifts/U1/items', 'g1')));
  await yes('ผู้รับลบหลังรับแล้ว', require('/tmp/yfb/node_modules/firebase/firestore').deleteDoc(doc(U1, 'gifts/U1/items', 'g1')));
  await no('ผู้รับแก้ของขวัญไม่ได้', updateDoc(doc(U1, 'gifts/U1/items', 'g2'), { amt: 1 }));
  await env.cleanup();""")
open('tools/rules_test_loyalty.js','w',encoding='utf8').write(t)
