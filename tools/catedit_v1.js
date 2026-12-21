/* v2.389 แก้การ์ดไอเท็ม/สัตว์ในตลาดเอง (ชื่อ/รายละเอียด/ไอคอนอิโมจิ/รูป) — เฉพาะเจ้าของ/แอดมิน/ผู้ดูแลที่ถูกติ๊กสิทธิ์ editCatalog • เก็บเป็นตัวทับ catalogOverrides/{id} ไม่แตะแคตตาล็อกหลัก (รีเซ็ตกลับได้) */
(function () {
  const esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const CU = function () { try { const C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; } catch (e) { return null; } };
  const sfx = function (n) { try { window.rwMagic && window.rwMagic.sfx && window.rwMagic.sfx[n](); } catch (e) {} };
  let OV = {}, un = null; const MOD = {};
  const can = function () { try { const C = window.YukoCloud; if (!C || !C.ready || !C.user) return false; return C.myRole === 'owner' || C.myRole === 'admin' || (C.myRole === 'moderator' && !!(C.myPerms && C.myPerms.editCatalog)); } catch (e) { return false; } };
  const tf = function (u) { return String(u || '').replace('/image/upload/', '/image/upload/c_limit,w_240,q_auto,f_auto/'); };
  function listen() { const C = CU(); if (!C || un) return; try { un = C.db.collection('catalogOverrides').onSnapshot(function (sn) { const o = {}; sn.forEach(function (d) { o[d.id] = d.data(); }); OV = o; apply(); }, function () { un = null; }); } catch (e) { un = null; } }
  function apply() {
    if (!window.rwPetItem) return;
    Object.keys(OV).forEach(function (id) { const it = window.rwPetItem(id); if (!it) return; const o = OV[id]; if (!it.__o) it.__o = { n: it.n, d: it.d, ic: it.ic, story: it.story }; if (o.n) it.n = o.n; if (o.d) { it.d = o.d; if (it.story != null || it.g === 'chr') it.story = o.d; } if (o.ic) it.ic = o.ic; MOD[id] = 1; });
    Object.keys(MOD).forEach(function (id) { if (OV[id]) return; const it = window.rwPetItem(id); if (it && it.__o) { it.n = it.__o.n; it.d = it.__o.d; it.ic = it.__o.ic; it.story = it.__o.story; delete it.__o; } delete MOD[id]; });
  }
  const st = document.createElement('style'); st.id = 'rwCeCss';
  st.textContent = '.mkc .mki{position:relative}.mkc .mki .rwEd{position:absolute;right:4px;top:4px;z-index:3;width:24px;height:24px;border-radius:8px;font-size:12px;background:rgba(0,0,0,.55);color:#fff;border:1px solid rgba(255,255,255,.3)}.mkc .mki .rwEd:hover{background:#7c3aed}#rwCe .f{display:block;margin-top:10px;font-size:12px;color:#cbd5e1}#rwCe input[type=text],#rwCe textarea{width:100%;margin-top:4px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:13px;outline:0}#rwCe textarea{height:80px;resize:none}#rwCe .pv{display:flex;align-items:center;gap:10px;margin-top:6px}#rwCe .pv img{width:72px;height:72px;object-fit:contain;border-radius:14px;background:rgba(255,255,255,.08)}#rwCe .pv button{padding:8px 12px;border-radius:12px;background:rgba(255,255,255,.12);color:#fff;font-size:12px}';
  document.head.appendChild(st);
  function editor(id) {
    const it = window.rwPetItem && window.rwPetItem(id); if (!it) return; const o0 = it.__o || { n: it.n, d: it.d, ic: it.ic }; const cur = OV[id] || {}; let img = cur.img || '';
    const html = '<div id="rwCe"><div style="font-size:11px;color:#94a3b8">รหัส: ' + esc(id) + ' • แก้ได้เฉพาะที่แสดง (ค่าพลัง/ราคาไม่เปลี่ยน) • เว้นว่าง = ใช้ค่าเดิม</div>'
      + '<label class="f">ชื่อ<input type="text" id="edN" maxlength="40" value="' + esc(cur.n || it.n) + '"></label><label class="f">รายละเอียด<textarea id="edD" maxlength="160">' + esc(cur.d || it.d || it.story || '') + '</textarea></label>'
      + '<label class="f">ไอคอนอิโมจิ<input type="text" id="edI" maxlength="8" value="' + esc(cur.ic || it.ic) + '"></label><div class="f">รูปการ์ด (แทนอิโมจิในตลาด)<div class="pv"><img id="edP" src="' + esc(img ? tf(img) : '') + '" alt="" style="' + (img ? '' : 'visibility:hidden') + '"><button type="button" data-ce="pick">📷 เลือกรูป</button><button type="button" data-ce="clr">ลบรูป</button><input type="file" id="edF" accept="image/*" style="display:none"></div></div></div>';
    window.rwMagic.open({ title: '✏️ แก้การ์ด: ' + esc(o0.n), color: '#a78bfa', html: html, footer: '<button type="button" class="rw-slime" data-ce="save">💾 บันทึก</button><button type="button" class="rw-slime" data-ce="reset">↩️ กลับค่าเดิม</button><button type="button" class="rw-slime" data-ce="x">ปิด</button>',
      onClick: async function (ev, close) {
        const b = ev.target.closest('[data-ce]'); if (!b) return; const a = b.getAttribute('data-ce'), C = CU(); if (a === 'x') return close();
        if (a === 'pick') { document.getElementById('edF').click(); return; } if (a === 'clr') { img = ''; const p = document.getElementById('edP'); if (p) p.style.visibility = 'hidden'; return; }
        if (!C || !can()) { try { showToast('ไม่มีสิทธิ์แก้การ์ด', 'warn'); } catch (e) {} return; }
        if (a === 'reset') { try { await C.db.collection('catalogOverrides').doc(id).delete(); sfx('down'); showToast('คืนค่าเดิมแล้ว'); close(); } catch (e) { showToast('คืนค่าไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่)', 'warn'); } return; }
        if (a === 'save') { const g = function (x) { const e = document.getElementById(x); return e ? String(e.value || '').trim() : ''; }; const doc = { by: C.user.uid, ts: Date.now() }; const n = g('edN'), d = g('edD'), ic = g('edI'); if (n && n !== (o0.n || '')) doc.n = n.slice(0, 40); if (d && d !== (o0.d || '') ) doc.d = d.slice(0, 160); if (ic && ic !== (o0.ic || '')) doc.ic = ic.slice(0, 8); if (img) doc.img = img;
          try { await C.db.collection('catalogOverrides').doc(id).set(doc); sfx('bloop'); showToast('บันทึกการ์ดแล้ว ✨'); close(); } catch (e) { showToast('บันทึกไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่ / ไม่มีสิทธิ์)', 'warn'); } } } });
    setTimeout(function () { const f = document.getElementById('edF'); if (f) f.addEventListener('change', async function () { const fl = f.files && f.files[0]; if (!fl || !window.rwCmtUploadMedia) return; try { showToast('กำลังอัปโหลดรูป…'); const u = await window.rwCmtUploadMedia({ file: fl, kind: 'image' }); if (u && String(u).indexOf('https://res.cloudinary.com/') === 0) { img = String(u); const p = document.getElementById('edP'); if (p) { p.src = tf(img); p.style.visibility = 'visible'; } } else showToast('อัปโหลดไม่สำเร็จ', 'warn'); } catch (e) { showToast('อัปโหลดไม่สำเร็จ', 'warn'); } }); }, 80);
  }
  document.addEventListener('click', function (e) { const b = e.target && e.target.closest && e.target.closest('.rwEd'); if (!b) return; e.stopPropagation(); e.preventDefault(); editor(b.getAttribute('data-ed')); }, true);
  function enhance() {
    try {
      if (!OV || !document.querySelector('.mkc')) return; const ok = can();
      document.querySelectorAll('.mkc .mki').forEach(function (m) { const ic = m.querySelector('.ic[data-id]'); if (!ic) return; const id = ic.getAttribute('data-id'); const ov = OV[id];
        if (ov && ov.img && ic.getAttribute('data-rwi') !== ov.img) { ic.setAttribute('data-rwi', ov.img); ic.innerHTML = '<img src="' + esc(tf(ov.img)) + '" alt="" style="width:1.5em;height:1.5em;object-fit:contain;border-radius:8px;vertical-align:middle">'; }
        if (ok && !m.querySelector('.rwEd')) { const b = document.createElement('button'); b.type = 'button'; b.className = 'rwEd'; b.setAttribute('data-ed', id); b.title = 'แก้การ์ด (ผู้จัดการ)'; b.textContent = '✏️'; m.appendChild(b); } });
    } catch (e) {}
  }
  setInterval(function () { listen(); apply(); enhance(); }, 900);
  window.rwCatEdit = { open: editor, can: can };
})();
