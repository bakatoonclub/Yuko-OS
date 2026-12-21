import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.352.0';","const APP_VERSION = '2.353.0';")
rep("{ v: '2.352.0'", "{ v: '2.353.0', date: '2026-12-21', pub: ['🎟️ โค้ดรับของ (ใหม่!): เมนู “🎟️ ใส่โค้ดรับของ” พิมพ์โค้ดที่ได้รับแล้วกดรับ จะขึ้นหน้าต่างของขวัญพร้อมอนิเมชันและเสียง บอกว่าเป็นของขวัญจากงานอะไร และได้อะไรบ้าง (เหรียญ RW / ไอเทม / สัตว์เลี้ยง / ชุด) ของเข้ากระเป๋าและคลังของเราทันที โค้ดหนึ่งรับได้ครั้งเดียวต่อบัญชี','🛠️ (เจ้าของระบบ) เมนู “🎟️ สร้างโค้ดรับของ”: ตั้งชื่อโค้ด ชื่องาน/โอกาส จำนวนเหรียญ ไอเทม/สัตว์เลี้ยงจากตลาด ข้อความ เวลาเริ่ม–หมดอายุ และจำนวนคนที่รับได้สูงสุด ดูจำนวนที่ถูกใช้ เปิด/ปิด/ลบโค้ดได้'], dev: ['คอลเลกชันใหม่ codes/{CODE} + codes/{CODE}/claims/{uid}: รับ = batch(claim create + code.used+1) ตรวจใน rules ด้วย existsAfter/getAfter (1 คน/1 ครั้ง, max, on, from/to) — rules test 102/0','window.rwRedeemOpen / rwCodeAdmin; ใช้ rwPetGrant (t=rw/item) แจกของ; IIFE ก่อน v2.325'], items: [] },\n      { v: '2.352.0'")
rep("    // ===== v2.325 แชท: กัน Enter","""    // ===== v2.353 โค้ดรับของ =====
    (function () {
      const esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
      const CU = function () { try { const C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; } catch (e) { return null; } };
      const isOwner = function () { try { const C = window.YukoCloud; return !!(C && C.ready && C.user && C.myRole === 'owner'); } catch (e) { return false; } };
      const clean = function (t) { return String(t || '').toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 24); };
      function css() {
        if (document.getElementById('rwCdCss')) return; const c = document.createElement('style'); c.id = 'rwCdCss';
        c.textContent = '.rwCd{text-align:center;padding:4px 2px}.rwCd .big{font-size:64px;line-height:1;animation:rwCdBounce 1.2s cubic-bezier(.3,1.6,.4,1) both}@keyframes rwCdBounce{0%{transform:scale(.2) rotate(-25deg);opacity:0}60%{transform:scale(1.2) rotate(8deg)}100%{transform:none;opacity:1}}'
          + '.rwCd .from{font-weight:900;font-size:17px;margin-top:8px;background:linear-gradient(90deg,#fde047,#f472b6);-webkit-background-clip:text;background-clip:text;color:transparent}.rwCd .sub{font-size:12px;color:#cbd5e1;margin-top:3px;line-height:1.5}'
          + '.rwCd .row{display:flex;align-items:center;gap:10px;padding:9px 12px;margin-top:8px;border-radius:14px;background:rgba(255,255,255,.07);border:1px solid rgba(253,224,71,.25);text-align:left;opacity:0;animation:rwCdRow .5s cubic-bezier(.2,1.3,.3,1) forwards}@keyframes rwCdRow{from{opacity:0;transform:translateX(-24px) scale(.9)}to{opacity:1;transform:none}}'
          + '.rwCd .row .ic{font-size:28px;width:38px;text-align:center}.rwCd .row b{display:block;font-size:14px}.rwCd .row small{color:#94a3b8;font-size:11px}.rwCd .row .q{margin-left:auto;font-weight:900;font-size:16px;color:#fde047}.rwCd .sum{margin-top:12px;font-size:12px;color:#a5b4fc;line-height:1.6}'
          + '.rwCdIn{width:100%;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:18px;font-weight:800;letter-spacing:.12em;text-align:center;text-transform:uppercase;outline:none}.rwCdIn:focus{border-color:#fbbf24}'
          + '@media(prefers-reduced-motion:reduce){.rwCd .big,.rwCd .row{animation:none!important;opacity:1}}';
        document.head.appendChild(c);
      }
      function popup(d, list) {
        css(); const sfx = window.rwMagic && window.rwMagic.sfx;
        const rows = list.map(function (r, i) { return '<div class="row" style="animation-delay:' + (0.5 + i * 0.22) + 's"><span class="ic">' + r.ic + '</span><div><b>' + esc(r.n) + '</b><small>' + esc(r.s) + '</small></div><span class="q">' + esc(r.q) + '</span></div>'; }).join('');
        const where = []; if (list.some(function (r) { return r.k === 'rw'; })) where.push('🪙 เข้ากระเป๋าเงินน้อง'); if (list.some(function (r) { return r.k === 'item'; })) where.push('🎒 เข้ากระเป๋าไอเทม'); if (list.some(function (r) { return r.k === 'own'; })) where.push('🐾 เข้าคลังสัตว์เลี้ยง/ชุด');
        const html = '<div class="rwCd"><div class="big">🎁</div><div class="from">ของขวัญจาก ' + esc(d.ev || d.title || 'ผู้ดูแลระบบ') + '</div>' + (d.title && d.ev && d.title !== d.ev ? '<div class="sub">' + esc(d.title) + '</div>' : '') + (d.msg ? '<div class="sub">“' + esc(d.msg) + '”</div>' : '') + rows + '<div class="sum">' + (where.length ? 'ของทั้งหมดเก็บให้แล้ว: ' + where.join(' • ') : '') + '</div></div>';
        try { window.rwMagic.open({ title: '🎉 รับของขวัญสำเร็จ', color: '#fbbf24', html: html, footer: '<button type="button" class="rw-slime" data-cd="ok">เยี่ยม! ขอบคุณ</button>', onClick: function (ev, close) { if (ev.target.closest && ev.target.closest('[data-cd]')) close && close(); } }); } catch (e) { showToast('รับของขวัญแล้ว 🎁', 'success'); }
        list.forEach(function (r, i) { setTimeout(function () { try { sfx && sfx.bloop && sfx.bloop(); } catch (e) {} }, 520 + i * 220); });
      }
      async function redeem(raw) {
        const C = CU(); if (!C) { showToast('ต้องล็อกอินก่อนนะ', 'warn'); return false; }
        const code = clean(raw); if (code.length < 3) { showToast('โค้ดไม่ถูกต้อง', 'warn'); return false; }
        try {
          const ref = C.db.collection('codes').doc(code); let snap; try { snap = await ref.get(); } catch (e) { showToast('ตรวจโค้ดไม่ได้ ลองใหม่อีกครั้งนะ', 'warn'); return false; }
          if (!snap.exists) { showToast('ไม่พบโค้ดนี้ ตรวจตัวสะกดอีกครั้งนะ', 'warn'); return false; } const d = snap.data(), now = Date.now();
          if (!d.on) { showToast('โค้ดนี้ปิดการใช้งานแล้ว', 'warn'); return false; } if (d.from && now < d.from) { showToast('โค้ดนี้ยังไม่ถึงเวลาเปิดใช้', 'warn'); return false; } if (d.to && now > d.to) { showToast('โค้ดนี้หมดอายุแล้ว', 'warn'); return false; } if (d.max && (d.used | 0) >= d.max) { showToast('โค้ดนี้ถูกใช้ครบจำนวนแล้ว', 'warn'); return false; }
          const me = C.user.uid, cref = ref.collection('claims').doc(me); const cs = await cref.get().catch(function () { return null; }); if (cs && cs.exists) { showToast('คุณรับโค้ดนี้ไปแล้ว', 'warn'); return false; }
          if (!window.rwPetGrant) { showToast('ต้องเปิดน้องสัตว์เลี้ยงก่อนถึงจะรับของได้ (เมนู → เอฟเฟกต์ → สัตว์เลี้ยง)', 'warn'); return false; }
          const ids = Object.keys(d.items || {}); if (ids.length && !(window.rwPetItem && window.rwPetItem(ids[0]))) { try { await window.rwPetCatLoad(); } catch (e) {} }
          let ok = false; for (let t = 0; t < 2 && !ok; t++) { try { const cur = t ? (await ref.get()).data() : d; const b = C.db.batch(); b.set(cref, { uid: me, ts: now }); b.update(ref, { used: (cur.used | 0) + 1 }); await b.commit(); ok = true; } catch (e) { if (t) { showToast('รับโค้ดไม่สำเร็จ (อาจครบจำนวนหรือรับไปแล้ว)', 'warn'); return false; } } }
          const list = []; if (d.rw > 0 && window.rwPetGrant({ t: 'rw', amt: d.rw })) list.push({ k: 'rw', ic: '🪙', n: 'เหรียญ RW', s: 'เข้ากระเป๋าเงินน้อง', q: '+' + Number(d.rw).toLocaleString() });
          ids.forEach(function (id) { const n = Math.max(1, Math.min(99, d.items[id] | 0 || 1)), it = window.rwPetItem && window.rwPetItem(id); if (it && window.rwPetGrant({ t: 'item', item: id, n: n })) { const own = !!(it.s || it.g === 'chr' || it.g === 'deco' || it.g === 'hu'); list.push({ k: own ? 'own' : 'item', ic: it.ic || '🎁', n: it.n || id, s: own ? 'เข้าคลังของฉัน' : 'เข้ากระเป๋าไอเทม', q: own ? '✓' : '×' + n }); } });
          try { pushSystemNotification({ type: 'system', title: '🎟️ รับโค้ด ' + code + ' สำเร็จ', body: (d.ev || d.title || 'ของขวัญ') + ': ' + list.map(function (r) { return r.ic + ' ' + r.n + ' ' + r.q; }).join(', ') }); } catch (e) {}
          popup(d, list.length ? list : [{ k: 'x', ic: '🎁', n: d.title || 'ของขวัญ', s: d.msg || '', q: '' }]); return true;
        } catch (e) { showToast('รับโค้ดไม่สำเร็จ ลองใหม่อีกครั้ง', 'warn'); return false; }
      }
      window.rwRedeem = redeem;
      function openRedeem(pre) {
        css(); if (!window.rwMagic) return;
        window.rwMagic.open({ title: '🎟️ ใส่โค้ดรับของ', color: '#fbbf24', html: '<div style="text-align:center;padding:4px 2px"><div style="font-size:44px">🎟️</div><div style="font-size:12.5px;color:#cbd5e1;margin:6px 0 10px;line-height:1.6">พิมพ์โค้ดที่ได้รับจากพี่แบงค์ (ตัวอักษรอังกฤษ/ตัวเลข)<br>โค้ดหนึ่งรับได้ครั้งเดียวต่อบัญชี</div><input id="rwCdIn" class="rwCdIn" maxlength="24" autocomplete="off" autocapitalize="characters" placeholder="เช่น SONGKRAN2027" value="' + esc(pre || '') + '"></div>', footer: '<button type="button" class="rw-slime" data-cd="go">🎁 รับของ</button>', onClick: function (ev, close) { if (!(ev.target.closest && ev.target.closest('[data-cd="go"]'))) return; const v = (document.getElementById('rwCdIn') || {}).value; redeem(v).then(function (ok) { if (ok) close && close(); }); } });
        setTimeout(function () { const i = document.getElementById('rwCdIn'); if (i) { i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { const b = document.querySelector('#rwMg [data-cd="go"]'); b && b.click(); } }); } }, 80);
      }
      window.rwRedeemOpen = openRedeem;
      try { const q = new URLSearchParams(location.search).get('code'); if (q) setTimeout(function () { openRedeem(clean(q)); }, 4000); } catch (e) {}
      /* ===== ฝั่งเจ้าของ: สร้าง/จัดการโค้ด ===== */
      function adminOpen() {
        if (!isOwner()) { showToast('เมนูนี้สำหรับเจ้าของระบบเท่านั้น', 'warn'); return; } const C = CU(); if (!C) return; css();
        const F = { items: {}, q: '' }; const IS = 'width:100%;margin-top:6px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);color:#fff;font-size:13px;outline:none';
        const d = document.createElement('div'); d.id = 'rwCdAd'; d.style.cssText = 'position:fixed;inset:0;z-index:9650;background:rgba(2,6,23,.8);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;padding:12px'; document.body.appendChild(d);
        const gen = function () { const a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < 8; i++) s += a[Math.floor(Math.random() * a.length)]; return s; };
        let LIST = [], msg = '';
        const draw = function () {
          const its = (window.rwPetAllItems ? window.rwPetAllItems() : []).filter(function (it) { return it && it.id && (!F.q || String(it.n).toLowerCase().indexOf(F.q.toLowerCase()) >= 0); }).slice(0, 18);
          const sel = Object.keys(F.items).map(function (k) { const it = window.rwPetItem && window.rwPetItem(k); return '<span style="display:inline-flex;gap:4px;align-items:center;margin:3px;padding:4px 8px;border-radius:999px;background:rgba(251,191,36,.18);font-size:12px">' + (it ? it.ic + ' ' + esc(it.n) : esc(k)) + ' ×<input type="number" min="1" max="99" value="' + F.items[k] + '" data-cq="' + esc(k) + '" style="width:40px;background:transparent;color:#fde047;font-weight:800;border-bottom:1px solid #fde047"> <button type="button" data-cx="' + esc(k) + '">✕</button></span>'; }).join('');
          const lst = LIST.map(function (c) { const t = function (v) { return v ? new Date(v).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' }) : '—'; }; const its2 = Object.keys(c.items || {}).length; return '<div style="margin-top:8px;padding:10px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1)"><div style="display:flex;gap:8px;align-items:center"><b style="font-size:15px;letter-spacing:.06em">' + esc(c.id) + '</b><span style="font-size:11px;padding:2px 8px;border-radius:99px;background:' + (c.on ? 'rgba(52,211,153,.2);color:#6ee7b7' : 'rgba(248,113,113,.2);color:#fca5a5') + '">' + (c.on ? 'เปิด' : 'ปิด') + '</span><span style="margin-left:auto;font-size:12px;color:#fde047">ใช้ ' + (c.used | 0) + (c.max ? '/' + c.max : '') + '</span></div><div style="font-size:11.5px;color:#94a3b8;margin-top:3px">' + esc(c.ev || c.title || '') + ' • 🪙 ' + (c.rw | 0) + ' • 🎁 ' + its2 + ' รายการ • ' + t(c.from) + ' → ' + t(c.to) + '</div><div style="margin-top:6px;display:flex;gap:6px"><button type="button" data-ct="' + esc(c.id) + '" style="padding:6px 12px;border-radius:10px;background:rgba(255,255,255,.1);font-size:12px">' + (c.on ? '⏸️ ปิด' : '▶️ เปิด') + '</button><button type="button" data-cc="' + esc(c.id) + '" style="padding:6px 12px;border-radius:10px;background:rgba(255,255,255,.1);font-size:12px">📋 คัดลอก</button><button type="button" data-cd2="' + esc(c.id) + '" style="padding:6px 12px;border-radius:10px;background:rgba(248,113,113,.2);color:#fca5a5;font-size:12px">🗑️ ลบ</button></div></div>'; }).join('');
          const keep = {}; ['cdCode', 'cdEv', 'cdRw', 'cdMsg', 'cdFrom', 'cdTo', 'cdMax'].forEach(function (i) { const e = d.querySelector('#' + i); if (e) keep[i] = e.value; });
          d.innerHTML = '<div style="width:100%;max-width:560px;max-height:94vh;overflow:auto;background:#17181d;border:1px solid rgba(255,255,255,.14);border-radius:24px;padding:16px 16px 22px;color:#fff"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">🎟️ สร้างโค้ดรับของ</b><button type="button" id="cdX" style="width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.08)">✕</button></div>'
            + '<div style="display:flex;gap:6px;margin-top:10px"><input id="cdCode" placeholder="โค้ด (A-Z 0-9)" maxlength="24" style="' + IS + ';margin:0;text-transform:uppercase;letter-spacing:.08em"><button type="button" id="cdGen" style="flex:none;padding:0 14px;border-radius:12px;background:rgba(255,255,255,.1);font-size:12px">🎲 สุ่ม</button></div>'
            + '<input id="cdEv" placeholder="ชื่องาน/โอกาส เช่น สงกรานต์ 2027 (แสดงในป๊อปอัป)" maxlength="60" style="' + IS + '"><input id="cdRw" type="number" min="0" placeholder="เหรียญ RW ที่แจก (0 = ไม่แจก)" style="' + IS + '">'
            + '<div style="margin-top:10px;font-size:12px;font-weight:800">🎁 ไอเทม / สัตว์เลี้ยง / ชุด จากตลาด</div><div>' + (sel || '<span style="font-size:12px;color:#94a3b8">ยังไม่ได้เลือก</span>') + '</div><input id="cdQ" placeholder="ค้นหาของในตลาด" value="' + esc(F.q) + '" style="' + IS + '"><div style="margin-top:4px;max-height:130px;overflow:auto">' + (its.map(function (it) { return '<button type="button" data-ci="' + esc(it.id) + '" style="margin:3px;padding:5px 9px;border-radius:999px;background:rgba(255,255,255,.08);font-size:12px">' + it.ic + ' ' + esc(it.n) + '</button>'; }).join('') || '<span style="font-size:12px;color:#94a3b8">กำลังโหลดแค็ตตาล็อก… เปิดตลาดสัตว์เลี้ยงหนึ่งครั้งก่อน</span>') + '</div>'
            + '<input id="cdMsg" placeholder="ข้อความถึงผู้รับ (ไม่บังคับ)" maxlength="120" style="' + IS + '"><div style="display:flex;gap:8px"><label style="flex:1;font-size:11px;color:#94a3b8;margin-top:8px">เริ่มใช้ได้ (ว่าง = ทันที)<input id="cdFrom" type="datetime-local" style="' + IS + '"></label><label style="flex:1;font-size:11px;color:#94a3b8;margin-top:8px">หมดอายุ (ว่าง = ไม่หมด)<input id="cdTo" type="datetime-local" style="' + IS + '"></label></div>'
            + '<input id="cdMax" type="number" min="0" placeholder="จำนวนคนที่รับได้สูงสุด (0/ว่าง = ไม่จำกัด) • 1 คน รับได้ 1 ครั้งเสมอ" style="' + IS + '"><div id="cdMsgOut" style="margin-top:8px;font-size:12px;color:#fca5a5;min-height:16px">' + esc(msg) + '</div><button type="button" id="cdMake" class="rw-slime" style="width:100%;margin-top:6px;padding:12px;border-radius:14px;font-weight:800;background:linear-gradient(90deg,#f59e0b,#ec4899)">➕ สร้างโค้ด</button>'
            + '<div style="margin-top:16px;font-weight:800;font-size:14px">📋 โค้ดทั้งหมด (' + LIST.length + ')</div>' + (lst || '<div style="font-size:12px;color:#94a3b8;margin-top:6px">ยังไม่มีโค้ด</div>') + '</div>';
          Object.keys(keep).forEach(function (i) { const e = d.querySelector('#' + i); if (e) e.value = keep[i]; });
        };
        const load = async function () { try { const sn = await C.db.collection('codes').get(); LIST = sn.docs.map(function (x) { return Object.assign({ id: x.id }, x.data()); }).sort(function (a, b) { return (b.ts | 0) - (a.ts | 0); }); } catch (e) { msg = 'โหลดรายการโค้ดไม่ได้ (ต้องวางกฎ Firestore ใหม่ก่อน)'; } draw(); };
        draw(); load(); try { window.rwPetCatLoad && window.rwPetCatLoad().then(draw); } catch (e) {}
        d.addEventListener('input', function (e) { const t = e.target; if (t.id === 'cdQ') { F.q = t.value; const pos = t.selectionStart; draw(); const q = d.querySelector('#cdQ'); q.focus(); q.setSelectionRange(pos, pos); } else if (t.getAttribute && t.getAttribute('data-cq')) { F.items[t.getAttribute('data-cq')] = Math.max(1, Math.min(99, parseInt(t.value, 10) || 1)); } });
        d.addEventListener('click', async function (e) {
          const b = e.target.closest('button'); if (e.target === d || (b && b.id === 'cdX')) { d.remove(); return; } if (!b) return;
          if (b.id === 'cdGen') { d.querySelector('#cdCode').value = gen(); return; } const ci = b.getAttribute('data-ci'); if (ci) { F.items[ci] = F.items[ci] || 1; draw(); return; } const cx = b.getAttribute('data-cx'); if (cx) { delete F.items[cx]; draw(); return; }
          const ct = b.getAttribute('data-ct'); if (ct) { const c = LIST.find(function (x) { return x.id === ct; }); try { await C.db.collection('codes').doc(ct).update({ on: !c.on }); c.on = !c.on; } catch (er) { msg = 'แก้ไม่สำเร็จ'; } draw(); return; }
          const cc = b.getAttribute('data-cc'); if (cc) { try { navigator.clipboard.writeText(cc); showToast('คัดลอกโค้ดแล้ว', 'success'); } catch (er) {} return; }
          const cd2 = b.getAttribute('data-cd2'); if (cd2) { if (!confirm('ลบโค้ด ' + cd2 + ' ?')) return; try { await C.db.collection('codes').doc(cd2).delete(); LIST = LIST.filter(function (x) { return x.id !== cd2; }); } catch (er) { msg = 'ลบไม่สำเร็จ'; } draw(); return; }
          if (b.id === 'cdMake') {
            const v = function (i) { return (d.querySelector('#' + i) || {}).value || ''; }; const code = clean(v('cdCode')); if (code.length < 3) { msg = 'โค้ดต้องยาว 3–24 ตัว (A-Z 0-9 - _)'; draw(); return; }
            const rw = Math.max(0, parseInt(v('cdRw'), 10) || 0), items = {}; Object.keys(F.items).forEach(function (k) { items[k] = F.items[k]; }); if (!rw && !Object.keys(items).length) { msg = 'ต้องมีเหรียญหรือไอเทมอย่างน้อย 1 อย่าง'; draw(); return; }
            const fr = v('cdFrom') ? new Date(v('cdFrom')).getTime() : 0, to = v('cdTo') ? new Date(v('cdTo')).getTime() : 0; if (to && fr && to <= fr) { msg = 'เวลาหมดอายุต้องหลังเวลาเริ่ม'; draw(); return; }
            const ev = v('cdEv').trim().slice(0, 60); try { const ex = await C.db.collection('codes').doc(code).get(); if (ex.exists) { msg = 'มีโค้ดนี้อยู่แล้ว'; draw(); return; } await C.db.collection('codes').doc(code).set({ on: true, title: ev, ev: ev, rw: rw, items: items, msg: v('cdMsg').trim().slice(0, 120), from: fr, to: to, max: Math.max(0, parseInt(v('cdMax'), 10) || 0), used: 0, ts: Date.now(), by: C.user.uid }); msg = ''; F.items = {}; showToast('สร้างโค้ด ' + code + ' แล้ว', 'success'); try { navigator.clipboard.writeText(code); } catch (er) {} await load(); d.querySelector('#cdCode').value = ''; } catch (er) { msg = 'สร้างไม่สำเร็จ: ' + ((er && er.code) || 'error') + ' (ต้องวางกฎ Firestore ใหม่ก่อน)'; draw(); }
          }
        });
      }
      window.rwCodeAdmin = adminOpen;
      function card(id, ic, t1, t2, fn, ownerOnly) {
        const ref = document.querySelector('button[data-menu-go="invite"]'); const ex = document.getElementById(id);
        if (ownerOnly && !isOwner()) { if (ex) ex.remove(); return; } if (!ref || ex) return;
        const b = document.createElement('button'); b.type = 'button'; b.id = id; b.className = ref.className.split('hidden').join('');
        b.innerHTML = '<span style="font-size:22px;line-height:1">' + ic + '</span><span class="block"><span class="block text-sm font-semibold text-white leading-tight">' + t1 + '</span><span class="block text-[11px] text-slate-400 leading-tight mt-0.5">' + t2 + '</span></span>'; b.addEventListener('click', fn); ref.parentNode.appendChild(b);
      }
      function addCards() { card('rwCdCard', '🎟️', 'ใส่โค้ดรับของ', 'รับเหรียญ/ไอเทม/สัตว์เลี้ยง', function () { openRedeem(); }, false); card('rwCdAdCard', '🛠️', 'สร้างโค้ดรับของ', 'เจ้าของระบบ • ตั้งของ/เวลา/จำนวน', adminOpen, true); }
      addCards(); const rm3 = renderMenuHub; renderMenuHub = function () { rm3(); try { addCards(); } catch (e) {} }; setInterval(function () { try { addCards(); } catch (e) {} }, 5000);
    })();

    // ===== v2.325 แชท: กัน Enter""")
open(path,'w',encoding='utf-8').write(s)
