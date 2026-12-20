p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# ---- groups
rep("""      const card = (g) => `<button type="button" data-grop="${g.id}" class="w-full text-left rounded-2xl bg-slate-900/70 border border-slate-800 p-3 hover:border-violet-400/50">
        <div class="flex items-center gap-2"><div class="text-2xl">${g.privacy === 'public' ? '🌐' : '🔒'}</div>""","""      const gAv = (g) => g.avatar ? `<img src="${escapeHtml(g.avatar)}" class="w-11 h-11 rounded-2xl object-cover border border-white/15 shrink-0" />` : `<div class="text-2xl">${g.privacy === 'public' ? '🌐' : '🔒'}</div>`;
      const card = (g) => `<button type="button" data-grop="${g.id}" class="w-full text-left rounded-2xl bg-slate-900/70 border border-slate-800 p-3 hover:border-violet-400/50">
        <div class="flex items-center gap-2">${gAv(g)}""")
rep("""        let head = `<div class="rounded-2xl bg-slate-900/70 border border-slate-800 p-3"><div class="font-bold text-white">${g.privacy === 'public' ? '🌐' : '🔒'} ${escapeHtml(g.name || '')}</div><div class="text-[11px] text-slate-400">${(g.memberUids || []).length} สมาชิก • เจ้าของ ${escapeHtml(nameOf(g.ownerUid))}</div>""","""        let head = `<div class="rounded-2xl bg-slate-900/70 border border-slate-800 overflow-hidden">${g.cover ? `<img src="${escapeHtml(g.cover)}" class="w-full h-32 object-cover" />` : '<div class="h-14 bg-gradient-to-r from-violet-600/50 via-fuchsia-500/40 to-sky-500/40"></div>'}<div class="p-3"><div class="flex items-center gap-2.5">${g.avatar ? `<img src="${escapeHtml(g.avatar)}" class="w-14 h-14 rounded-2xl object-cover border-2 border-slate-950 -mt-9 bg-slate-900" />` : ''}<div class="min-w-0"><div class="font-bold text-white">${g.privacy === 'public' ? '🌐' : '🔒'} ${escapeHtml(g.name || '')}</div><div class="text-[11px] text-slate-400">${(g.memberUids || []).length} สมาชิก • เจ้าของ ${escapeHtml(nameOf(g.ownerUid))}${isMem ? ' • คุณเป็น ' + (isOwner ? '👑 เจ้าของ' : isAdm ? '🛡️ ผู้ดูแล' : 'สมาชิก') : ''}</div></div></div>""")
rep("""          ${isMem ? '<button data-gract="members" class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs">👥 สมาชิก' + (isAdm && (g.pending || []).length ? ` (${g.pending.length} รออนุมัติ)` : '') + '</button>' : ''}""","""          ${isMem ? '<button data-gract="members" class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs">👥 สมาชิก' + (isAdm && (g.pending || []).length ? ` (${g.pending.length} รออนุมัติ)` : '') + '</button>' : ''}
          ${isMem ? '<button data-gract="invite" class="px-3 py-1.5 rounded-lg bg-sky-500/25 text-sky-100 text-xs">➕ ชวนเพื่อน</button>' : ''}
          ${isAdm ? '<button data-gract="edit" class="px-3 py-1.5 rounded-lg bg-violet-500/25 text-violet-100 text-xs">✏️ ตั้งค่ากลุ่ม</button>' : ''}""")
# close the extra div: delete button closes `</div></div>`; add one more </div>
rep("""          ${isOwner ? '<button data-gract="delgrp" class="px-3 py-1.5 rounded-lg bg-rose-500/20 text-rose-200 text-xs">ลบกลุ่ม</button>' : ''}</div></div>`;""","""          ${isOwner ? '<button data-gract="delgrp" class="px-3 py-1.5 rounded-lg bg-rose-500/20 text-rose-200 text-xs">ลบกลุ่ม</button>' : ''}</div></div></div>`;
        if (G.pend === 'edit' && isAdm) {
          head += `<div class="rounded-2xl bg-slate-900/70 border border-violet-500/30 p-3 space-y-2"><div class="text-xs font-bold text-violet-200">✏️ ตั้งค่ากลุ่ม (คอมมูนิตี้ของคุณ)</div>
            <input id="geName" maxlength="60" value="${escapeHtml(g.name || '')}" class="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-white text-sm outline-none" />
            <textarea id="geDesc" rows="3" maxlength="500" placeholder="คำอธิบาย / กติกากลุ่ม" class="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-white text-sm outline-none">${escapeHtml(g.desc || '')}</textarea>
            <select id="gePriv" class="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-white text-sm"><option value="public" ${g.privacy === 'public' ? 'selected' : ''}>🌐 เปิดเสรี — ใครก็เข้าร่วมได้</option><option value="closed" ${g.privacy !== 'public' ? 'selected' : ''}>🔒 ปิด — ต้องให้ผู้ดูแลอนุมัติ</option></select>
            <div class="flex gap-2"><label class="flex-1 text-center px-3 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs cursor-pointer">🖼️ รูปกลุ่ม<input id="geAv" type="file" accept="image/*" class="hidden"></label><label class="flex-1 text-center px-3 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs cursor-pointer">🌄 รูปปก<input id="geCv" type="file" accept="image/*" class="hidden"></label></div>
            <div id="gePrev" class="text-[11px] text-emerald-300"></div>
            <button data-gract="saveedit" class="w-full py-2.5 rounded-xl bg-violet-500 text-white font-bold text-sm">บันทึก</button></div>`;
        }
        if (G.pend === 'invite' && isMem) {
          const cuI = meL(); const fr = (state.users || []).filter(u => cuI && Array.isArray(cuI.friends) && cuI.friends.includes(u.id) && u.cloudUid && !(g.memberUids || []).includes(u.cloudUid));
          head += `<div class="rounded-2xl bg-slate-900/70 border border-sky-500/30 p-3 space-y-1.5"><div class="text-xs font-bold text-sky-200">➕ ชวนเพื่อนเข้ากลุ่ม (ส่งข้อความเข้าแชต)</div>${fr.length ? fr.map(u => `<div class="flex items-center gap-2 text-sm text-white"><img src="${escapeHtml(u.avatar || '')}" class="w-8 h-8 rounded-full object-cover bg-slate-800" /><span class="flex-1 truncate">${escapeHtml(u.displayName || u.username)}</span><button data-gract="inv:${u.id}" class="px-3 py-1 rounded-lg bg-sky-500 text-white text-[11px] font-bold">ชวน</button></div>`).join('') : '<div class="text-[12px] text-slate-400">ไม่มีเพื่อนที่ยังไม่ได้อยู่ในกลุ่มนี้</div>'}</div>`;
        }""")
rep("${(g.adminUids || []).includes(u) ? 'ถอดแอดมิน' : 'ตั้งแอดมิน'}","${(g.adminUids || []).includes(u) ? 'ถอดผู้ดูแล' : '🛡️ ตั้งเป็นผู้ดูแล'}")
rep("          else if (a === 'members') { G.pend = G.pend === 'members' ? null : 'members'; draw(); }","""          else if (a === 'members') { G.pend = G.pend === 'members' ? null : 'members'; draw(); }
          else if (a === 'edit') { G.pend = G.pend === 'edit' ? null : 'edit'; G.edit = {}; draw(); }
          else if (a === 'invite') { G.pend = G.pend === 'invite' ? null : 'invite'; draw(); }
          else if (a.startsWith('inv:')) { const pid = a.slice(4); const ok = rwSendReply(pid, 'ชวนเข้ากลุ่ม', 'ชวนเข้ากลุ่ม "' + (g.name || '') + '" 👥 เปิดโปรไฟล์ > กลุ่ม > ค้นหาชื่อกลุ่มนี้แล้วกดเข้าร่วมได้เลย'); if (ok) { const b0 = document.querySelector('[data-gract="' + a + '"]'); if (b0) { b0.textContent = 'ส่งแล้ว ✓'; b0.disabled = true; } } }
          else if (a === 'saveedit') {
            const nm = ($('geName').value || '').trim(); if (nm.length < 2) { showToast('ชื่อกลุ่มอย่างน้อย 2 ตัวอักษรค่ะ', 'warn'); return; }
            const up = { name: nm.slice(0, 60), desc: ($('geDesc').value || '').trim().slice(0, 500), privacy: $('gePriv').value };
            if (G.edit && G.edit.av) up.avatar = G.edit.av; if (G.edit && G.edit.cv) up.cover = G.edit.cv;
            await ref.update(up); G.pend = null; G.edit = {}; showToast('บันทึกการตั้งค่ากลุ่มแล้ว ✨', 'success');
          }""")
rep("""      document.addEventListener('change', async (e) => {
        if (e.target && e.target.id === 'grFile' && e.target.files[0]) {""","""      document.addEventListener('change', async (e) => {
        if (e.target && (e.target.id === 'geAv' || e.target.id === 'geCv') && e.target.files[0]) {
          try { const isAv = e.target.id === 'geAv'; const r = await compressImageToMedia(e.target.files[0], isAv ? 256 : 900, isAv ? 0.75 : 0.7); if (r.dataUrl.length > 200000) { showToast('รูปใหญ่เกินไป ลองรูปเล็กลงค่ะ', 'warn'); return; } G.edit = G.edit || {}; G.edit[isAv ? 'av' : 'cv'] = r.dataUrl; const pv = $('gePrev'); if (pv) pv.textContent = (G.edit.av ? '✓ เลือกรูปกลุ่มแล้ว ' : '') + (G.edit.cv ? '✓ เลือกรูปปกแล้ว' : '') + ' (กดบันทึก)'; } catch (er) { showToast('อ่านรูปไม่สำเร็จ', 'warn'); }
          return;
        }
        if (e.target && e.target.id === 'grFile' && e.target.files[0]) {""")
# ---- profile story ring
js=r'''    // v2.191 ไทม์ไลน์ส่วนตัว: วงแหวน Story รอบรูปโปรไฟล์ + ปุ่มดู Story ของฉัน
    function rwProfRing() {
      try {
        const wrap = document.getElementById('pfAvatarRingWrap'); if (!wrap) return;
        const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu) return;
        const my = typeof getActiveStoriesList === 'function' ? getActiveStoriesList().filter(x => x.authorId === cu.id).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0)) : [];
        let chip = document.getElementById('pfStoryChip');
        if (!my.length) { wrap.style.backgroundImage = ''; wrap.style.boxShadow = ''; if (chip) chip.remove(); return; }
        wrap.style.backgroundImage = 'linear-gradient(45deg,#fbbf24,#fb7185,#a855f7,#38bdf8)'; wrap.style.boxShadow = '0 0 28px rgba(251,113,133,.55)';
        if (!chip) { chip = document.createElement('button'); chip.type = 'button'; chip.id = 'pfStoryChip'; chip.className = 'mt-2 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-400/90 via-rose-400/90 to-violet-500/90 text-white text-[11px] font-extrabold shadow-lg active:scale-95 transition'; wrap.insertAdjacentElement('afterend', chip); chip.addEventListener('click', () => { const l = getActiveStoriesList().filter(x => x.authorId === state.currentUserId).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0)); if (l.length) openStoryViewer(l[0].id); }); }
        chip.textContent = '▶ ดู Story ของฉัน' + (my.length > 1 ? ' (' + my.length + ' เรื่อง)' : '') + ' · ' + formatRemaining(my[my.length - 1].expiresAt);
      } catch (e) {}
    }
    ['renderProfileTimeline', 'renderAvatars', 'renderStoriesAndNotes'].forEach(fn => { const o = window[fn]; if (typeof o === 'function' && !o.__rwr) { const w = function () { const r = o.apply(this, arguments); rwProfRing(); return r; }; w.__rwr = 1; window[fn] = w; } });
    setTimeout(rwProfRing, 1200); setInterval(rwProfRing, 30000);
'''
k=s.index("    // v2.119.0 วิดีโอเล่นอัตโนมัติตอนเลื่อน")
s=s[:k]+js+s[k:]
rep("const APP_VERSION = '2.190.0';","const APP_VERSION = '2.191.0';")
rep("      { v: '2.190.0',","      { v: '2.191.0', date: '2026-12-20', how: ['สร้างกลุ่มได้ที่ โปรไฟล์ > กลุ่ม > สร้างกลุ่มใหม่ ผู้สร้างเป็นเจ้าของและผู้ดูแลอัตโนมัติ', 'ในกลุ่ม: ปุ่ม ✏️ ตั้งค่ากลุ่ม (ชื่อ/คำอธิบาย/รูปกลุ่ม/รูปปก/เปิด-ปิด), ➕ ชวนเพื่อน, 👥 สมาชิก (ตั้งเป็นผู้ดูแล/นำออก/อนุมัติคำขอ)', 'ถ้าลง Story ไว้ รูปโปรไฟล์ในไทม์ไลน์จะมีวงแหวนสีและปุ่ม ▶ ดู Story ของฉัน'], pub: ['กลุ่มคอมมูนิตี้ของตัวเอง: รูปกลุ่ม รูปปก แก้ไขตั้งค่า ชวนเพื่อนเข้ากลุ่ม ตั้งผู้ดูแลกลุ่ม', 'หน้าโปรไฟล์ส่วนตัวมีวงแหวน Story และปุ่มดู Story ของฉัน พร้อมเวลาที่เหลือ'], items: ['groups: edit panel (avatar/cover/privacy/name/desc) ผ่าน rules เดิม, invite ผ่าน rwSendReply, labels ผู้ดูแล', 'rwProfRing: wrap renderProfileTimeline/renderAvatars/renderStoriesAndNotes'] },\n      { v: '2.190.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.190.0**","**v2.191.0**",1).rstrip('\n')+"\n- v2.191: กลุ่ม: ตั้งค่า (รูป/ปก/ชื่อ/เปิดปิด), ชวนเพื่อน, ผู้ดูแล; ไทม์ไลน์: วงแหวน Story + ปุ่มดู Story ของฉัน\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
