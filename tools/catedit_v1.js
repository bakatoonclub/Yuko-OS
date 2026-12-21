/* v2.389–2.390 ผู้จัดการ/แอดมินแก้การ์ดไอเท็ม-สัตว์ (ชื่อ/รายละเอียด/ไอคอน/รูป) + สร้างการ์ดไอเท็มใหม่เข้าตลาด • สิทธิ์: เจ้าของ/แอดมิน/ยศ manager หรือผู้ดูแลที่ติ๊ก editCatalog
   catalogOverrides/{id} = ตัวทับของเดิม • catalogCustom/{x_id} = ไอเท็มใหม่ (เพดานราคา 5–500 + เอฟเฟกต์จำกัดตามกฎ) */
(function () {
  const esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const CU = function () { try { const C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; } catch (e) { return null; } };
  const sfx = function (n) { try { window.rwMagic && window.rwMagic.sfx && window.rwMagic.sfx[n](); } catch (e) {} };
  let OV = {}, OC = {}, un1 = null, un2 = null; const MOD = {};
  const can = function () { try { const C = window.YukoCloud; if (!C || !C.ready || !C.user) return false; return C.myRole === 'owner' || C.myRole === 'admin' || C.myRole === 'manager' || !!(C.myPerms && C.myPerms.editCatalog === true); } catch (e) { return false; } };
  const tf = function (u) { return String(u || '').replace('/image/upload/', '/image/upload/c_limit,w_240,q_auto,f_auto/'); };
  const GL = { food: '🍽️ อาหาร', treat: '🍬 ขนม', toy: '🧸 ของเล่น', deco: '🛋️ ของตกแต่ง', cos: '👗 เสื้อผ้า/เครื่องแต่งตัว' };
  function listen() { const C = CU(); if (!C) return; try { if (!un1) un1 = C.db.collection('catalogOverrides').onSnapshot(function (sn) { const o = {}; sn.forEach(function (d) { o[d.id] = d.data(); }); OV = o; apply(); redraw(); }, function () { un1 = null; }); if (!un2) un2 = C.db.collection('catalogCustom').onSnapshot(function (sn) { const o = {}; sn.forEach(function (d) { o[d.id] = d.data(); }); OC = o; apply(); redraw(); }, function () { un2 = null; }); } catch (e) {} }
  const redraw = function () { try { window.rwPetRedraw && window.rwPetRedraw(); } catch (e) {} };
  /* บันทึกแบบ optimistic: เห็นผลทันทีในตลาด แล้วค่อยยืนยันกับ Firestore (ล้มเหลว → ย้อนกลับ + บอกสาเหตุ) */
  async function commit(coll, id, doc, close, okMsg) {
    const C = CU(); if (!C) return; const isC = coll === 'catalogCustom', store = isC ? OC : OV, prev = store[id];
    store[id] = doc; apply(); redraw(); sfx('bloop'); try { close && close(); } catch (e) {} try { showToast('กำลังบันทึก…'); } catch (e) {}
    try { await C.db.collection(coll).doc(id).set(doc); try { showToast(okMsg); } catch (e) {} setTimeout(function () { apply(); redraw(); }, 400); }
    catch (e) { if (prev) store[id] = prev; else delete store[id]; if (isC && !prev && window.rwPetUninject) window.rwPetUninject(id); apply(); redraw(); const why = e && e.code === 'permission-denied' ? 'ไม่มีสิทธิ์ (ต้องวางกฎ Firestore ล่าสุด / ต้องมีสิทธิ์ editCatalog)' : ((e && (e.code || e.message)) || 'error'); try { showToast('บันทึกไม่สำเร็จ: ' + why, 'warn'); } catch (er) {} }
  }
  async function remove(coll, id, close, okMsg) {
    const C = CU(); if (!C) return; const isC = coll === 'catalogCustom', store = isC ? OC : OV, prev = store[id];
    delete store[id]; if (isC && window.rwPetUninject) window.rwPetUninject(id); apply(); redraw(); sfx('down'); try { close && close(); } catch (e) {}
    try { await C.db.collection(coll).doc(id).delete(); try { showToast(okMsg); } catch (e) {} }
    catch (e) { if (prev) store[id] = prev; apply(); redraw(); try { showToast('ไม่สำเร็จ: ' + ((e && e.code === 'permission-denied') ? 'ไม่มีสิทธิ์ (ต้องวางกฎ Firestore ล่าสุด)' : ((e && e.code) || 'error')), 'warn'); } catch (er) {} }
  }
  function autoD(x) { const a = []; if (x.f > 0) a.push('อิ่ม +' + x.f); if (x.m > 0) a.push('อารมณ์ +' + x.m); if (x.h > 0) a.push('สุขภาพ +' + x.h); if (x.b > 0) a.push('สนิท +' + x.b); return a.join(' • '); }
  function apply() {
    if (!window.rwPetItem) return;
    /* 1) ไอเท็มใหม่ → ฉีดเข้า MK (ทำซ้ำได้ ถ้าแคตตาล็อกถูกรีโหลด) */
    if (window.rwPetInject) { const arr = []; Object.keys(OC).forEach(function (id) { const c = OC[id]; if (window.rwPetItem(id)) return; arr.push(Object.assign({ id: id, custom: 1, p0: c.p, d: c.d || autoD(c) }, c)); }); if (arr.length) window.rwPetInject(arr); }
    /* 2) ตัวทับของเดิม + ของที่สร้างเอง */
    const all = Object.assign({}, OV); Object.keys(OC).forEach(function (id) { all[id] = Object.assign({}, OC[id], OV[id] || {}); });
    Object.keys(all).forEach(function (id) { const it = window.rwPetItem(id); if (!it) return; const o = all[id]; if (!it.__o) it.__o = { n: it.n, d: it.d, ic: it.ic, story: it.story }; if (o.n) it.n = o.n; const dd = o.d || (OC[id] ? autoD(OC[id]) : ''); if (dd) { it.d = dd; if (it.story != null || it.g === 'chr') it.story = dd; } if (o.ic) it.ic = o.ic; MOD[id] = 1; });
    Object.keys(MOD).forEach(function (id) { if (all[id]) return; const it = window.rwPetItem(id); if (it && it.__o) { it.n = it.__o.n; it.d = it.__o.d; it.ic = it.__o.ic; it.story = it.__o.story; delete it.__o; } delete MOD[id]; });
  }
  const st = document.createElement('style'); st.id = 'rwCeCss';
  st.textContent = '.mkc .mki{position:relative}.mkc .mki .rwEd{position:absolute!important;right:4px!important;top:4px!important;left:auto!important;bottom:auto!important;z-index:3;width:26px!important;min-width:0!important;max-width:26px!important;height:26px!important;min-height:0!important;padding:0!important;margin:0!important;border-radius:9px!important;font-size:12px!important;line-height:1!important;display:flex!important;align-items:center;justify-content:center;flex:none!important;background:rgba(0,0,0,.6)!important;color:#fff!important;border:1px solid rgba(255,255,255,.3)!important;opacity:.85}.mkc .mki .rwEd:hover{opacity:1}.mkc .mki .rwEd:hover{background:#7c3aed}.rwCeNew{padding:6px 12px;border-radius:12px;font-size:12px;font-weight:800;color:#fff;background:linear-gradient(120deg,#6366f1,#ec4899);margin-left:6px}#rwCe .f{display:block;margin-top:10px;font-size:12px;color:#cbd5e1}#rwCe input[type=text],#rwCe input[type=number],#rwCe textarea,#rwCe select{width:100%;margin-top:4px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:13px;outline:0}#rwCe select option{color:#000}#rwCe textarea{height:70px;resize:none}#rwCe .r2{display:grid;grid-template-columns:1fr 1fr;gap:8px}#rwCe .pv{display:flex;align-items:center;gap:10px;margin-top:6px}#rwCe .pv img{width:72px;height:72px;object-fit:contain;border-radius:14px;background:rgba(255,255,255,.08)}#rwCe .pv button{padding:8px 12px;border-radius:12px;background:rgba(255,255,255,.12);color:#fff;font-size:12px}';
  document.head.appendChild(st);
  const num = function (v, a, b) { v = parseInt(v, 10); return isFinite(v) ? Math.max(a, Math.min(b, v)) : 0; };
  function editor(id) {
    const isNew = !id, cust = id && OC[id]; const it = id && window.rwPetItem ? window.rwPetItem(id) : null; if (id && !it) return;
    const o0 = it ? (it.__o || { n: it.n, d: it.d, ic: it.ic }) : { n: '', d: '', ic: '🎁' }; const cur = cust ? OC[id] : (OV[id] || {}); let img = cur.img || (OV[id] && OV[id].img) || '';
    const g0 = cust ? cust.g : 'food', tpl = isNew || cust;
    const html = '<div id="rwCe"><div style="font-size:11px;color:#94a3b8">' + (isNew ? 'สร้างการ์ดไอเท็มใหม่เข้าตลาด (ทุกคนซื้อได้) • ราคา 5–500 RW และค่าเอฟเฟกต์จำกัดเพดานกันของโกง' : 'รหัส: ' + esc(id) + (cust ? ' • การ์ดที่สร้างเอง' : ' • แก้ได้เฉพาะที่แสดง (ค่าพลัง/ราคาเดิมไม่เปลี่ยน) เว้นว่าง = ใช้ค่าเดิม') + '</div>')
      + (tpl ? '<label class="f">หมวด<select id="edG">' + Object.keys(GL).map(function (k) { return '<option value="' + k + '"' + (k === g0 ? ' selected' : '') + '>' + GL[k] + '</option>'; }).join('') + '</select></label>' : '')
      + '<label class="f">ชื่อ<input type="text" id="edN" maxlength="40" value="' + esc(cur.n || (it && it.n) || '') + '"></label><label class="f">รายละเอียด' + (tpl ? ' (เว้นว่าง = สร้างจากค่าเอฟเฟกต์)' : '') + '<textarea id="edD" maxlength="160">' + esc(cur.d || (it && (it.d || it.story)) || '') + '</textarea></label>'
      + '<label class="f">ไอคอนอิโมจิ<input type="text" id="edI" maxlength="8" value="' + esc(cur.ic || (it && it.ic) || '🎁') + '"></label>'
      + (tpl ? '<div class="r2"><label class="f">ราคา RW (5–500)<input type="number" id="edP" min="5" max="500" value="' + (cust ? cust.p : 50) + '"></label><label class="f">ช่องสวมใส่ (เฉพาะเสื้อผ้า)<select id="edS">' + [['head', 'หัว'], ['face', 'หน้า/แว่น'], ['body', 'ตัว'], ['back', 'หลัง']].map(function (s) { return '<option value="' + s[0] + '"' + (cust && cust.s === s[0] ? ' selected' : '') + '>' + s[1] + '</option>'; }).join('') + '</select></label></div><div class="r2"><label class="f">อิ่ม (0–60)<input type="number" id="edF" min="0" max="60" value="' + ((cust && cust.f) || 0) + '"></label><label class="f">อารมณ์ (0–25)<input type="number" id="edM" min="0" max="25" value="' + ((cust && cust.m) || 0) + '"></label><label class="f">สุขภาพ (0–15)<input type="number" id="edH" min="0" max="15" value="' + ((cust && cust.h) || 0) + '"></label><label class="f">สนิท (0–2)<input type="number" id="edB" min="0" max="2" value="' + ((cust && cust.b) || 0) + '"></label></div><div style="font-size:10.5px;color:#94a3b8;margin-top:4px">เอฟเฟกต์ใช้เฉพาะ อาหาร/ขนม/ของเล่น • ของตกแต่ง/เสื้อผ้าไม่มีเอฟเฟกต์ (เสื้อผ้าคำนวณค่าจากราคา+ช่อง)</div>' : '')
      + '<div class="f">รูปการ์ด (แทนอิโมจิในตลาด)<div class="pv"><img id="edP2" src="' + esc(img ? tf(img) : '') + '" alt="" style="' + (img ? '' : 'visibility:hidden') + '"><button type="button" data-ce="pick">📷 เลือกรูป</button><button type="button" data-ce="clr">ลบรูป</button><input type="file" id="edFile" accept="image/*" style="display:none"></div></div></div>';
    window.rwMagic.open({ title: isNew ? '➕ สร้างการ์ดไอเท็มใหม่' : '✏️ แก้การ์ด: ' + esc(o0.n), color: '#a78bfa', html: html, footer: '<button type="button" class="rw-slime" data-ce="save">💾 บันทึก</button>' + (isNew ? '' : '<button type="button" class="rw-slime" data-ce="reset">' + (cust ? '🗑️ ลบการ์ดนี้' : '↩️ กลับค่าเดิม') + '</button>') + '<button type="button" class="rw-slime" data-ce="x">ปิด</button>',
      onClick: async function (ev, close) {
        const b = ev.target.closest('[data-ce]'); if (!b) return; const a = b.getAttribute('data-ce'), C = CU(); if (a === 'x') return close();
        if (a === 'pick') { document.getElementById('edFile').click(); return; } if (a === 'clr') { img = ''; const p = document.getElementById('edP2'); if (p) p.style.visibility = 'hidden'; return; }
        if (!C || !can()) { try { showToast('ไม่มีสิทธิ์แก้การ์ด', 'warn'); } catch (e) {} return; }
        const g = function (x) { const e = document.getElementById(x); return e ? String(e.value || '').trim() : ''; };
        if (a === 'reset') { await remove(cust ? 'catalogCustom' : 'catalogOverrides', id, close, cust ? 'ลบการ์ดแล้ว' : 'คืนค่าเดิมแล้ว'); return; }
        if (a === 'save') {
          const base = { by: C.user.uid, ts: Date.now() };
          if (tpl) { const gr = g('edG'), n = g('edN'); if (!n) { showToast('ใส่ชื่อก่อนนะ', 'warn'); return; } const doc = Object.assign({ n: n.slice(0, 40), d: g('edD').slice(0, 160), ic: (g('edI') || '🎁').slice(0, 8), g: gr, p: num(g('edP'), 5, 500) || 50 }, base); if (img) doc.img = img; if (gr === 'cos') doc.s = g('edS') || 'head'; if (gr === 'food' || gr === 'treat' || gr === 'toy') { const f = num(g('edF'), 0, 60), m = num(g('edM'), 0, 25), h = num(g('edH'), 0, 15), bb = num(g('edB'), 0, 2); if (f) doc.f = f; if (m) doc.m = m; if (h) doc.h = h; if (bb) doc.b = bb; }
            const nid = id || ('x_' + Math.random().toString(36).slice(2, 10)); await commit('catalogCustom', nid, doc, close, isNew ? 'สร้างการ์ดแล้ว ขึ้นตลาดให้ทุกคนเห็น ✨' : 'บันทึกการ์ดแล้ว ✨'); return; }
          const doc = Object.assign({}, base); const n = g('edN'), d = g('edD'), ic = g('edI'); if (n && n !== (o0.n || '')) doc.n = n.slice(0, 40); if (d && d !== (o0.d || '')) doc.d = d.slice(0, 160); if (ic && ic !== (o0.ic || '')) doc.ic = ic.slice(0, 8); if (img) doc.img = img;
          await commit('catalogOverrides', id, doc, close, 'บันทึกการ์ดแล้ว ✨');
        }
      } });
    setTimeout(function () { const f = document.getElementById('edFile'); if (f) f.addEventListener('change', async function () { const fl = f.files && f.files[0]; if (!fl || !window.rwCmtUploadMedia) return; try { showToast('กำลังอัปโหลดรูป…'); const u = await window.rwCmtUploadMedia({ file: fl, kind: 'image', max: 640 }); if (u && String(u).indexOf('https://res.cloudinary.com/') === 0) { img = String(u); const p = document.getElementById('edP2'); if (p) { p.src = tf(img); p.style.visibility = 'visible'; } } else showToast('อัปโหลดไม่สำเร็จ', 'warn'); } catch (e) { showToast('อัปโหลดไม่สำเร็จ', 'warn'); } }); }, 80);
  }
  document.addEventListener('click', function (e) { const n = e.target && e.target.closest && e.target.closest('.rwCeNew'); if (n) { e.stopPropagation(); editor(''); return; } const b = e.target && e.target.closest && e.target.closest('.rwEd'); if (!b) return; e.stopPropagation(); e.preventDefault(); editor(b.getAttribute('data-ed')); }, true);
  function enhance() {
    try {
      if (!document.querySelector('.mkc')) return; const ok = can();
      if (ok) { const h = document.querySelector('.mkc .mkh'); if (h && !h.querySelector('.rwCeNew')) { const nb = document.createElement('button'); nb.type = 'button'; nb.className = 'rwCeNew'; nb.textContent = '➕ สร้างการ์ด'; const x = h.querySelector('.mkx'); h.insertBefore(nb, x || null); } }
      document.querySelectorAll('.mkc .mki').forEach(function (m) { const ic = m.querySelector('.ic[data-id]'); if (!ic) return; const id = ic.getAttribute('data-id'); const ov = Object.assign({}, OC[id] || {}, OV[id] || {});
        if (ov.img && ic.getAttribute('data-rwi') !== ov.img) { ic.setAttribute('data-rwi', ov.img); ic.innerHTML = '<img src="' + esc(tf(ov.img)) + '" alt="" style="width:1.5em;height:1.5em;object-fit:contain;border-radius:8px;vertical-align:middle">'; }
        if (ok && !m.querySelector('.rwEd')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'rwEd'; b.setAttribute('data-ed', id); b.title = 'แก้การ์ด (ผู้จัดการ)'; b.textContent = '✏️'; m.appendChild(b); } });
    } catch (e) {}
  }
  setInterval(function () { listen(); apply(); enhance(); }, 900);
  window.rwCatEdit = { open: editor, can: can };
})();
