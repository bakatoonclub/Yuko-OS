import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.355.0';","const APP_VERSION = '2.356.0';")
rep("{ v: '2.355.0'", "{ v: '2.356.0', date: '2026-12-21', pub: ['👥 ระบบปาร์ตี้ (ใหม่!): เมนู “👥 ปาร์ตี้” สร้างปาร์ตี้ตั้งชื่อ+สัญลักษณ์ ชวนเพื่อนได้สูงสุด 5 คนรวมหัวตี้ เพื่อนจะเห็นคำเชิญเด้งขึ้นมาและกดยอมรับ/ปฏิเสธได้ ในเมนูปาร์ตี้ดูสมาชิก รูป ชื่อน้อง เลเวล สถานะออนไลน์ หัวตี้เตะสมาชิก/เปลี่ยนชื่อ/ยุบตี้ได้ สมาชิกกดออกเองได้ (ถ้าหัวตี้ออก ตำแหน่งส่งต่อให้คนถัดไปอัตโนมัติ)','🗺️ ขั้นถัดไป: แชตปาร์ตี้ + ไมค์กดค้างพูด + ลงสนามด้วยกัน'], dev: ['คอลเลกชัน parties/{pid} {name,ic,lead,mem[≤5],ts} + partyInvites/{to_pid} — กฎ Firestore ใหม่ (สร้าง/ออก/เตะ/ยุบ/เข้าด้วยคำเชิญที่ถูกต้อง) + rules test','window.rwPartyOpen/rwPartyMine; listener parties array-contains + invites to==me; รับเข้าใช้ runTransaction ตรวจ ≤5'], items: [] },\n      { v: '2.355.0'")
rep("    // ===== v2.325 แชท: กัน Enter","""    // ===== v2.356 ระบบปาร์ตี้ (สูงสุด 5 คน) =====
    (function () {
      const MAXP = 5, esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
      const CU = function () { try { const C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; } catch (e) { return null; } };
      const ICONS = ['🛡️', '⚔️', '🔥', '🌟', '🐉', '🦄', '🍀', '👑', '🌈', '🚀'];
      let P = null, INV = [], unsubP = null, unsubI = null, lsUid = '', win = null, view = '', draft = { name: '', ic: '🛡️', q: '' }, petC = {}, busy = false;
      const uOf = function (uid) { try { return (state.users || []).find(function (u) { return u && u.cloudUid === uid; }) || null; } catch (e) { return null; } };
      const meName = function () { const cu = getCurrentUser() || {}; return String(cu.displayName || cu.username || 'ผู้เล่น').slice(0, 40); };
      function listen() {
        const C = CU(); if (!C) return; if (lsUid === C.user.uid) return; lsUid = C.user.uid; const me = C.user.uid;
        try { unsubP && unsubP(); unsubI && unsubI(); } catch (e) {}
        unsubP = C.db.collection('parties').where('mem', 'array-contains', me).limit(1).onSnapshot(function (sn) { P = sn.docs.length ? Object.assign({ id: sn.docs[0].id }, sn.docs[0].data()) : null; (P ? P.mem : []).forEach(petLoad); redraw(); }, function () { lsUid = ''; });
        const seenK = 'rw_pinv_seen_' + me; let seen = {}; try { seen = JSON.parse(localStorage.getItem(seenK) || '{}'); } catch (e) {}
        unsubI = C.db.collection('partyInvites').where('to', '==', me).onSnapshot(function (sn) {
          INV = sn.docs.map(function (x) { return Object.assign({ id: x.id }, x.data()); }).filter(function (x) { return Date.now() - x.ts < 3 * 86400000; }); redraw();
          INV.forEach(function (iv) { if (seen[iv.id]) return; seen[iv.id] = 1; try { localStorage.setItem(seenK, JSON.stringify(seen)); } catch (e) {} try { pushSystemNotification({ type: 'system', kind: 'party', fromName: iv.fn, title: '👥 ' + iv.fn + ' ชวนเข้าปาร์ตี้ “' + iv.pname + '”', body: 'เปิดเมนู 👥 ปาร์ตี้ เพื่อยอมรับคำเชิญ' }); } catch (e) {} if (!P) invitePopup(iv); });
        }, function () { lsUid = ''; });
      }
      function petLoad(uid) { const C = CU(); if (!C || petC[uid] !== undefined) return; petC[uid] = null; C.db.collection('pets').doc(uid).get().then(function (d) { petC[uid] = d.exists ? d.data() : null; redraw(); }).catch(function () {}); }
      function invitePopup(iv) { try { window.rwMagic.open({ title: '👥 คำเชิญเข้าปาร์ตี้', color: '#a78bfa', html: '<div style="text-align:center;padding:6px"><div style="font-size:48px">' + esc(iv.pic || '🛡️') + '</div><div style="font-weight:900;font-size:16px;margin-top:6px">' + esc(iv.pname) + '</div><div style="font-size:12.5px;color:#cbd5e1;margin-top:6px">' + esc(iv.fn) + ' ชวนคุณเข้าปาร์ตี้</div></div>', footer: '<button type="button" class="rw-slime" data-pv="no">ไว้ก่อน</button><button type="button" class="rw-slime" data-pv="ok">✅ ยอมรับ</button>', onClick: function (ev, close) { const b = ev.target.closest && ev.target.closest('[data-pv]'); if (!b) return; close && close(); if (b.getAttribute('data-pv') === 'ok') accept(iv); } }); } catch (e) {} }
      async function accept(iv) {
        const C = CU(); if (!C || busy) return; if (P) { showToast('ต้องออกจากปาร์ตี้เดิมก่อนนะ', 'warn'); return; } busy = true; const me = C.user.uid, ref = C.db.collection('parties').doc(iv.pid);
        try { await C.db.runTransaction(async function (tx) { const d = await tx.get(ref); if (!d.exists) throw new Error('gone'); const m = d.data().mem || []; if (m.indexOf(me) >= 0) return; if (m.length >= MAXP) throw new Error('full'); tx.update(ref, { mem: m.concat([me]) }); }); try { await C.db.collection('partyInvites').doc(iv.id).delete(); } catch (e) {} showToast('เข้าร่วมปาร์ตี้ “' + iv.pname + '” แล้ว 🎉', 'success'); try { window.rwMagic && window.rwMagic.sfx && window.rwMagic.sfx.bloop(); } catch (e) {} setTimeout(open, 400); }
        catch (e) { showToast(String(e && e.message) === 'full' ? 'ปาร์ตี้เต็มแล้ว (สูงสุด ' + MAXP + ' คน)' : String(e && e.message) === 'gone' ? 'ปาร์ตี้นี้ถูกยุบไปแล้ว' : 'เข้าร่วมไม่สำเร็จ', 'warn'); try { await C.db.collection('partyInvites').doc(iv.id).delete(); } catch (x) {} }
        busy = false;
      }
      async function decline(iv) { const C = CU(); if (!C) return; try { await C.db.collection('partyInvites').doc(iv.id).delete(); } catch (e) {} }
      function memRow(uid, lead, amLead) {
        const u = uOf(uid), pt = petC[uid], me = (CU() || {}).user && CU().user.uid === uid; const name = (u && (u.displayName || u.username)) || (pt && pt.owner) || 'สมาชิก'; const on = u ? isUserOnline(u) : false;
        return '<div style="display:flex;align-items:center;gap:10px;padding:8px 6px;margin-top:6px;border-radius:14px;background:rgba(255,255,255,.06)"><div style="position:relative;flex:none"><img src="' + esc((u && u.avatar) || 'icons/icon-192.png') + '" style="width:42px;height:42px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px ' + (on ? '#34d399' : '#475569') + '">' + (lead ? '<span style="position:absolute;left:50%;top:-12px;transform:translateX(-50%);font-size:16px">👑</span>' : '') + '</div><div style="flex:1;min-width:0"><div style="font-weight:800;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(name) + (me ? ' <span style="color:#a5b4fc;font-weight:600">(คุณ)</span>' : '') + '</div><div style="font-size:11.5px;color:#94a3b8">' + (pt ? '🐾 ' + esc(pt.name || '') + ' • Lv ' + (pt.plv || 1) + (pt.hu && pt.hu.c ? ' • ' + ({ med: '🧑‍⚕️', chef: '🧑‍🍳', guard: '🛡️', gamb: '🎲' })[pt.hu.c] : '') : (petC[uid] === undefined ? '…' : 'ยังไม่มีข้อมูลน้อง')) + ' • ' + (on ? '🟢 ออนไลน์' : '⚪ ออฟไลน์') + '</div></div>' + (amLead && !me ? '<button type="button" data-pt="kick" data-u="' + esc(uid) + '" style="padding:6px 10px;border-radius:10px;background:rgba(248,113,113,.18);color:#fca5a5;font-size:12px">เตะ</button>' : '') + '</div>';
      }
      function body() {
        const C = CU(); if (!C) return '<div style="padding:16px;text-align:center;color:#94a3b8">ต้องล็อกอินก่อนนะ</div>'; const me = C.user.uid;
        const IS = 'width:100%;margin-top:8px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);color:#fff;font-size:13px;outline:none';
        if (!P) {
          const iv = INV.map(function (x) { return '<div style="display:flex;align-items:center;gap:8px;padding:8px 10px;margin-top:6px;border-radius:14px;background:rgba(167,139,250,.14)"><span style="font-size:24px">' + esc(x.pic || '🛡️') + '</span><div style="flex:1;min-width:0;font-size:12.5px"><b>' + esc(x.pname) + '</b><br><span style="color:#94a3b8">จาก ' + esc(x.fn) + '</span></div><button type="button" data-pt="acc" data-i="' + esc(x.id) + '" style="padding:6px 10px;border-radius:10px;background:#7c3aed;font-size:12px;font-weight:700">ยอมรับ</button><button type="button" data-pt="dec" data-i="' + esc(x.id) + '" style="padding:6px 10px;border-radius:10px;background:rgba(255,255,255,.1);font-size:12px">ไม่</button></div>'; }).join('');
          return (iv ? '<div style="font-weight:800;font-size:13px">📨 คำเชิญที่ได้รับ</div>' + iv : '') + '<div style="font-weight:800;font-size:13px;margin-top:14px">➕ สร้างปาร์ตี้ใหม่ (สูงสุด ' + MAXP + ' คน)</div><input id="ptName" maxlength="20" placeholder="ชื่อปาร์ตี้" value="' + esc(draft.name) + '" style="' + IS + '"><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">' + ICONS.map(function (e) { return '<button type="button" data-pt="ic" data-v="' + e + '" style="width:40px;height:40px;border-radius:12px;font-size:22px;background:' + (draft.ic === e ? 'rgba(167,139,250,.45)' : 'rgba(255,255,255,.07)') + ';border:1px solid ' + (draft.ic === e ? '#a78bfa' : 'transparent') + '">' + e + '</button>'; }).join('') + '</div>';
        }
        const amLead = P.lead === me, inP = {}; P.mem.forEach(function (m) { inP[m] = 1; });
        let h = '<div style="text-align:center"><div style="font-size:42px;line-height:1">' + esc(P.ic || '🛡️') + '</div><div style="font-weight:900;font-size:17px;margin-top:4px">' + esc(P.name) + '</div><div style="font-size:12px;color:#a5b4fc">สมาชิก ' + P.mem.length + '/' + MAXP + '</div></div>' + P.mem.map(function (m) { return memRow(m, m === P.lead, amLead); }).join('');
        if (view === 'inv' && amLead) {
          const cu = getCurrentUser() || {}, q = (draft.q || '').toLowerCase(); const pend = {}; /* คำเชิญที่ส่งแล้วเช็กตอนกดส่ง */
          const us = (state.users || []).filter(function (u) { return u && u.cloudUid && u.cloudUid !== me && !inP[u.cloudUid] && getFriendStatus(cu, u.id) === 'friends' && (!q || String(u.displayName || u.username || '').toLowerCase().indexOf(q) >= 0); }).slice(0, 20);
          h += '<div style="font-weight:800;font-size:13px;margin-top:14px">เลือกเพื่อนที่จะชวน</div><input id="ptQ" placeholder="ค้นหาเพื่อน" value="' + esc(draft.q) + '" style="' + IS + '"><div style="max-height:34vh;overflow:auto">' + (us.map(function (u) { return '<div style="display:flex;align-items:center;gap:8px;padding:7px 6px;margin-top:5px;border-radius:12px;background:rgba(255,255,255,.05)"><img src="' + esc(u.avatar || 'icons/icon-192.png') + '" style="width:34px;height:34px;border-radius:50%;object-fit:cover"><span style="flex:1;font-size:13px;font-weight:700">' + esc(u.displayName || u.username) + '</span><button type="button" data-pt="send" data-u="' + esc(u.cloudUid) + '" style="padding:6px 12px;border-radius:10px;background:#7c3aed;font-size:12px;font-weight:700">ชวน</button></div>'; }).join('') || '<div style="font-size:12px;color:#94a3b8;margin-top:8px">ไม่พบเพื่อนที่ชวนได้ (ต้องเป็นเพื่อนกันและสมัครเชื่อมคลาวด์แล้ว)</div>') + '</div>';
        }
        return h;
      }
      function footer() {
        const C = CU(); if (!C) return ''; if (!P) return '<button type="button" class="rw-slime" data-pt="create">🎉 สร้างปาร์ตี้</button>';
        const amLead = P.lead === C.user.uid; return (amLead && P.mem.length < MAXP ? '<button type="button" class="rw-slime" data-pt="inv">' + (view === 'inv' ? '⬅️ กลับ' : '➕ ชวนเพื่อน') + '</button>' : '') + (amLead ? '<button type="button" class="rw-slime" data-pt="ren">✏️ เปลี่ยนชื่อ</button>' : '') + '<button type="button" class="rw-slime" data-pt="leave">' + (amLead && P.mem.length === 1 ? '🗑️ ยุบปาร์ตี้' : '🚪 ออก') + '</button>';
      }
      function redraw() { try { if (!win || !document.body.contains(win.el)) { win = null; return; } const b = win.el.querySelector('.bdy'), f = win.el.querySelector('.ft'); if (!b) return; const keep = {}; ['ptName', 'ptQ'].forEach(function (i) { const e = win.el.querySelector('#' + i); if (e && document.activeElement === e) keep[i] = [e.selectionStart, e.value]; }); b.innerHTML = body(); if (f) f.innerHTML = footer(); Object.keys(keep).forEach(function (i) { const e = win.el.querySelector('#' + i); if (e) { e.focus(); try { e.setSelectionRange(keep[i][0], keep[i][0]); } catch (x) {} } }); } catch (e) {} }
      async function act(k, el) {
        const C = CU(); if (!C) return; const me = C.user.uid;
        if (k === 'ic') { draft.ic = el.getAttribute('data-v'); redraw(); return; }
        if (k === 'create') { const nm = (draft.name || '').trim(); if (nm.length < 2) { showToast('ตั้งชื่อปาร์ตี้ก่อนนะ (อย่างน้อย 2 ตัวอักษร)', 'warn'); return; } if (P) return; try { await C.db.collection('parties').add({ name: nm.slice(0, 20), ic: draft.ic, lead: me, mem: [me], ts: Date.now() }); draft.name = ''; showToast('สร้างปาร์ตี้ “' + nm + '” แล้ว 🎉', 'success'); try { window.rwMagic.sfx.bloop(); } catch (e) {} } catch (e) { showToast('สร้างไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่ก่อน)', 'warn'); } return; }
        if (k === 'acc') { const iv = INV.find(function (x) { return x.id === el.getAttribute('data-i'); }); if (iv) accept(iv); return; }
        if (k === 'dec') { const iv = INV.find(function (x) { return x.id === el.getAttribute('data-i'); }); if (iv) decline(iv); return; }
        if (!P) return; const ref = C.db.collection('parties').doc(P.id), amLead = P.lead === me;
        if (k === 'inv') { view = view === 'inv' ? '' : 'inv'; draft.q = ''; redraw(); return; }
        if (k === 'send') { const to = el.getAttribute('data-u'); if (!amLead || P.mem.length >= MAXP || P.mem.indexOf(to) >= 0) return; try { await C.db.collection('partyInvites').doc(to + '_' + P.id).set({ pid: P.id, pname: P.name, pic: P.ic || '🛡️', from: me, fn: meName(), to: to, ts: Date.now() }); el.textContent = '✓ ส่งแล้ว'; el.disabled = true; showToast('ส่งคำเชิญแล้ว 📨', 'success'); } catch (e) { showToast('ส่งคำเชิญไม่สำเร็จ', 'warn'); } return; }
        if (k === 'kick') { const u = el.getAttribute('data-u'); if (!amLead || u === me) return; try { await ref.update({ mem: P.mem.filter(function (x) { return x !== u; }) }); showToast('เตะออกจากปาร์ตี้แล้ว'); } catch (e) { showToast('เตะไม่สำเร็จ', 'warn'); } return; }
        if (k === 'ren') { const nm = prompt('ชื่อปาร์ตี้ใหม่', P.name); if (nm && nm.trim().length >= 2) { try { await ref.update({ name: nm.trim().slice(0, 20) }); } catch (e) { showToast('เปลี่ยนชื่อไม่สำเร็จ', 'warn'); } } return; }
        if (k === 'leave') { const rest = P.mem.filter(function (x) { return x !== me; }); try { if (!rest.length) await ref.delete(); else await ref.update(amLead ? { mem: rest, lead: rest[0] } : { mem: rest }); showToast(rest.length ? 'ออกจากปาร์ตี้แล้ว' : 'ยุบปาร์ตี้แล้ว'); view = ''; } catch (e) { showToast('ออกไม่สำเร็จ', 'warn'); } return; }
      }
      function open() {
        const C = CU(); if (!C) { showToast('ต้องล็อกอินก่อนนะ', 'warn'); return; } listen(); view = '';
        win = window.rwMagic.open({ title: '👥 ปาร์ตี้', color: '#a78bfa', html: body(), footer: footer(), onClick: function (ev) { const b = ev.target.closest && ev.target.closest('[data-pt]'); if (b) act(b.getAttribute('data-pt'), b); }, onClose: function () { win = null; } });
        win.el.addEventListener('input', function (e) { if (e.target.id === 'ptName') draft.name = e.target.value; else if (e.target.id === 'ptQ') { draft.q = e.target.value; redraw(); } });
      }
      window.rwPartyOpen = open; window.rwPartyMine = function () { return P; };
      window.addEventListener('yukocloud:auth', function () { lsUid = ''; setTimeout(listen, 3200); }); setInterval(listen, 15000); setTimeout(listen, 5200);
      function card() {
        const ref = document.querySelector('button[data-menu-go="invite"]'); if (!ref || document.getElementById('rwPtCard')) return;
        const b = document.createElement('button'); b.type = 'button'; b.id = 'rwPtCard'; b.className = ref.className.split('hidden').join('');
        b.innerHTML = '<span style="font-size:22px;line-height:1">👥</span><span class="block"><span class="block text-sm font-semibold text-white leading-tight">ปาร์ตี้</span><span class="block text-[11px] text-slate-400 leading-tight mt-0.5">รวมทีมสูงสุด 5 คน</span></span>'; b.addEventListener('click', open); ref.parentNode.appendChild(b);
      }
      card(); const rm4 = renderMenuHub; renderMenuHub = function () { rm4(); try { card(); } catch (e) {} }; setInterval(function () { try { card(); } catch (e) {} }, 5000);
    })();

    // ===== v2.325 แชท: กัน Enter""")
open(path,'w',encoding='utf-8').write(s)
