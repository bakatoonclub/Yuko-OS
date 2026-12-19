"""v2.100.0 — กลุ่มคอมมูนิตี้ (สร้างกลุ่ม ลงโพสต์/รูป จัดการสมาชิก แอดมินกลุ่ม) — python3 tools/patch_v2_100.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.99.0';", "const APP_VERSION = '2.100.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.100.0', date: '2026-12-20', items: ['กลุ่มคอมมูนิตี้บน Cloud: สร้างกลุ่ม (เปิดเสรี/ต้องขออนุมัติ) เลือกสาย โพสต์ข้อความ+รูป ในกลุ่ม', 'จัดการกลุ่ม: อนุมัติ/ปฏิเสธคำขอเข้ากลุ่ม ลบสมาชิก ตั้ง/ถอดแอดมินกลุ่ม ลบโพสต์ ลบกลุ่ม (เจ้าของกลุ่ม)', 'ต้องอัปเดต Firestore Rules (ส่วน groups) ใน Firebase Console'] },\n")
rep("""            <button type="button" data-feed-filter="following" class="feed-filter-btn""", """            <button type="button" id="btnOpenGroups" class="px-3 py-1.5 rounded-full text-[11px] font-bold bg-violet-500/25 border border-violet-400/50 text-violet-100 shrink-0 transition">👥 กลุ่ม</button>
            <button type="button" data-feed-filter="following" class="feed-filter-btn""")
rep("""  <div id="memberProfileModal" class=""", """  <div id="groupsModal" class="hidden fixed inset-0 z-[9150] bg-slate-950 flex items-stretch justify-center">
    <div class="w-full max-w-3xl flex flex-col min-h-0" style="padding-top:env(safe-area-inset-top)">
      <div class="flex items-center gap-2 px-3 py-2 border-b border-slate-800">
        <button type="button" id="grBack" class="w-9 h-9 rounded-full bg-slate-800 text-white">←</button>
        <div id="grTitle" class="flex-1 font-bold text-white text-sm truncate">👥 กลุ่มคอมมูนิตี้</div>
        <button type="button" id="grClose" class="w-9 h-9 rounded-full bg-slate-800 text-white">✕</button>
      </div>
      <div id="grBody" class="flex-1 overflow-y-auto p-3 space-y-3" style="padding-bottom:max(12px,env(safe-area-inset-bottom))"></div>
    </div>
  </div>
  <div id="memberProfileModal" class=""")
GROUPS = r"""
    // ===== v2.100.0 กลุ่มคอมมูนิตี้ =====
    (function () {
      const C = window.YukoCloud; const $ = (id) => document.getElementById(id);
      const meL = () => (state.users || []).find(x => x.id === state.currentUserId) || null;
      const myUid = () => { const u = meL(); return (C && C.ready && C.user && u && u.cloudUid === C.user.uid) ? C.user.uid : ''; };
      const G = { view: 'list', tab: 'mine', mine: [], disc: [], cur: null, posts: [], unsub: null, names: {}, pend: null, busy: false };
      const col = () => C.db.collection('groups');
      const saiName = (id) => ((SAI_LIST.find(x => x.id === id) || {}).n || '');
      function nameOf(uid) {
        if (G.names[uid]) return G.names[uid];
        G.names[uid] = '…';
        try { C.userForUid(uid).then(u => { G.names[uid] = (u && (u.displayName || u.username)) || 'สมาชิก'; if (!$('groupsModal').classList.contains('hidden')) draw(); }).catch(() => {}); } catch (e) {}
        return G.names[uid];
      }
      async function loadLists() {
        const uid = myUid(); if (!uid) return;
        try {
          const a = await col().where('memberUids', 'array-contains', uid).limit(50).get();
          G.mine = a.docs.map(d => ({ id: d.id, ...d.data() }));
          const b = await col().orderBy('createdAt', 'desc').limit(40).get();
          const mineIds = new Set(G.mine.map(x => x.id));
          let disc = b.docs.map(d => ({ id: d.id, ...d.data() })).filter(x => !mineIds.has(x.id));
          const sai = mySai(); disc.sort((x, y) => ((y.sai || []).filter(i => sai.includes(i)).length - (x.sai || []).filter(i => sai.includes(i)).length) || ((y.createdAt || 0) - (x.createdAt || 0)));
          G.disc = disc;
        } catch (e) { showToast('โหลดกลุ่มไม่สำเร็จ — ตรวจว่าอัปเดต Rules แล้ว', 'warn'); }
        draw();
      }
      function stopPosts() { if (G.unsub) { try { G.unsub(); } catch (e) {} G.unsub = null; } G.posts = []; }
      function openGroup(g) {
        G.cur = g; G.view = 'group'; G.pend = null; stopPosts(); draw();
        if (!(g.memberUids || []).includes(myUid()) && g.privacy !== 'public') return;
        G.unsub = col().doc(g.id).collection('posts').orderBy('ts', 'desc').limit(40).onSnapshot(sn => { G.posts = sn.docs.map(d => ({ id: d.id, ...d.data() })); if (G.view === 'group') drawPosts(); }, () => {});
        col().doc(g.id).onSnapshot(d => { if (d.exists && G.cur && G.cur.id === d.id) { G.cur = { id: d.id, ...d.data() }; if (G.view === 'group') draw(); } }, () => {});
      }
      const card = (g) => `<button type="button" data-grop="${g.id}" class="w-full text-left rounded-2xl bg-slate-900/70 border border-slate-800 p-3 hover:border-violet-400/50">
        <div class="flex items-center gap-2"><div class="text-2xl">${g.privacy === 'public' ? '🌐' : '🔒'}</div><div class="min-w-0 flex-1"><div class="font-bold text-white text-sm truncate">${escapeHtml(g.name || '')}</div>
        <div class="text-[11px] text-slate-400">${(g.memberUids || []).length} สมาชิก • ${g.privacy === 'public' ? 'เข้าร่วมได้เลย' : 'ต้องขออนุมัติ'}</div></div></div>
        ${g.desc ? `<div class="text-[12px] text-slate-300 mt-1.5 line-clamp-2">${escapeHtml(g.desc)}</div>` : ''}
        ${(g.sai || []).length ? `<div class="flex flex-wrap gap-1 mt-1.5">${g.sai.map(i => `<span class="px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-200 text-[10px]">${escapeHtml(saiName(i))}</span>`).join('')}</div>` : ''}</button>`;
      function drawList() {
        const items = G.tab === 'mine' ? G.mine : G.disc;
        $('grBody').innerHTML = `<div class="flex gap-2"><button data-grtab="mine" class="flex-1 py-2 rounded-xl text-xs font-bold ${G.tab === 'mine' ? 'bg-violet-500 text-white' : 'bg-slate-800 text-slate-300'}">กลุ่มของฉัน</button><button data-grtab="disc" class="flex-1 py-2 rounded-xl text-xs font-bold ${G.tab === 'disc' ? 'bg-violet-500 text-white' : 'bg-slate-800 text-slate-300'}">ค้นหา/แนะนำ</button><button id="grNew" class="px-3 py-2 rounded-xl text-xs font-bold bg-sky-500 text-slate-950">＋ สร้างกลุ่ม</button></div>`
          + (items.length ? items.map(card).join('') : `<div class="text-center text-slate-400 text-sm py-10">${G.tab === 'mine' ? 'ยังไม่ได้อยู่ในกลุ่มไหน — ลองค้นหาหรือสร้างกลุ่มใหม่ได้เลยค่ะ' : 'ยังไม่มีกลุ่มแนะนำ'}</div>`);
      }
      function drawCreate() {
        $('grBody').innerHTML = `<div class="space-y-2"><input id="gcName" maxlength="60" placeholder="ชื่อกลุ่ม" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-white text-sm outline-none">
          <textarea id="gcDesc" rows="3" maxlength="500" placeholder="คำอธิบายกลุ่ม / กติกา" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-white text-sm outline-none"></textarea>
          <select id="gcPriv" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-white text-sm"><option value="public">🌐 เปิดเสรี — ใครก็เข้าร่วมได้</option><option value="closed">🔒 ปิด — ต้องให้แอดมินกลุ่มอนุมัติ (โพสต์เห็นเฉพาะสมาชิก)</option></select>
          <div class="text-xs text-slate-400">สายของกลุ่ม (ช่วยให้คนสายเดียวกันเจอ)</div><div id="gcSai" class="flex flex-wrap gap-1.5">${SAI_LIST.map(x => `<button type="button" data-gcsai="${x.id}" class="px-2.5 py-1 rounded-full text-[11px] border bg-slate-900/70 border-slate-700 text-slate-300">${x.n}</button>`).join('')}</div>
          <button id="gcSave" class="w-full py-2.5 rounded-xl bg-violet-500 text-white font-bold text-sm">สร้างกลุ่ม</button></div>`;
      }
      function drawGroup() {
        const g = G.cur; const uid = myUid(); const isMem = (g.memberUids || []).includes(uid); const isAdm = (g.adminUids || []).includes(uid); const isOwner = g.ownerUid === uid; const isPend = (g.pending || []).includes(uid);
        let head = `<div class="rounded-2xl bg-slate-900/70 border border-slate-800 p-3"><div class="font-bold text-white">${g.privacy === 'public' ? '🌐' : '🔒'} ${escapeHtml(g.name || '')}</div><div class="text-[11px] text-slate-400">${(g.memberUids || []).length} สมาชิก • เจ้าของ ${escapeHtml(nameOf(g.ownerUid))}</div>${g.desc ? `<div class="text-[12px] text-slate-200 mt-1.5 whitespace-pre-wrap">${escapeHtml(g.desc)}</div>` : ''}
          <div class="flex flex-wrap gap-2 mt-2">${isMem ? (isOwner ? '' : '<button data-gract="leave" class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs">ออกจากกลุ่ม</button>') : isPend ? '<button data-gract="cancel" class="px-3 py-1.5 rounded-lg bg-slate-800 text-amber-200 text-xs">⏳ รออนุมัติ (กดเพื่อยกเลิก)</button>' : `<button data-gract="join" class="px-3 py-1.5 rounded-lg bg-violet-500 text-white text-xs font-bold">${g.privacy === 'public' ? 'เข้าร่วมกลุ่ม' : 'ขอเข้าร่วม'}</button>`}
          ${isMem ? '<button data-gract="members" class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs">👥 สมาชิก' + (isAdm && (g.pending || []).length ? ` (${g.pending.length} รออนุมัติ)` : '') + '</button>' : ''}
          ${isOwner ? '<button data-gract="delgrp" class="px-3 py-1.5 rounded-lg bg-rose-500/20 text-rose-200 text-xs">ลบกลุ่ม</button>' : ''}</div></div>`;
        if (G.pend === 'members') {
          const mem = g.memberUids || [];
          head += `<div class="rounded-2xl bg-slate-900/70 border border-slate-800 p-3 space-y-1.5">${isAdm && (g.pending || []).length ? `<div class="text-xs font-bold text-amber-200">คำขอเข้ากลุ่ม</div>${g.pending.map(u => `<div class="flex items-center gap-2 text-sm text-white"><span data-view-member="${u}" class="flex-1 truncate">${escapeHtml(nameOf(u))}</span><button data-gract="ok:${u}" class="px-2 py-1 rounded bg-emerald-500 text-slate-950 text-xs font-bold">อนุมัติ</button><button data-gract="no:${u}" class="px-2 py-1 rounded bg-slate-700 text-xs">ปฏิเสธ</button></div>`).join('')}<hr class="border-slate-800">` : ''}
            <div class="text-xs font-bold text-slate-300">สมาชิก</div>${mem.map(u => `<div class="flex items-center gap-2 text-sm text-white"><span class="flex-1 truncate">${escapeHtml(nameOf(u))} ${u === g.ownerUid ? '👑' : (g.adminUids || []).includes(u) ? '🛡️' : ''}</span>${isAdm && u !== uid && u !== g.ownerUid && !((g.adminUids || []).includes(u) && !isOwner) ? `${isOwner ? `<button data-gract="adm:${u}" class="px-2 py-1 rounded bg-slate-700 text-[11px]">${(g.adminUids || []).includes(u) ? 'ถอดแอดมิน' : 'ตั้งแอดมิน'}</button>` : ''}<button data-gract="kick:${u}" class="px-2 py-1 rounded bg-rose-500/25 text-rose-200 text-[11px]">นำออก</button>` : ''}</div>`).join('')}</div>`;
        }
        if (isMem) head += `<div class="rounded-2xl bg-slate-900/70 border border-slate-800 p-3 space-y-2"><textarea id="grText" rows="2" maxlength="3000" placeholder="เขียนโพสต์ในกลุ่ม..." class="w-full rounded-xl bg-slate-950/70 border border-slate-700 px-3 py-2 text-white text-sm outline-none"></textarea><div id="grPrev"></div><div class="flex items-center gap-2"><label class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs cursor-pointer">🖼️ รูป<input id="grFile" type="file" accept="image/*" class="hidden"></label><button data-gract="post" class="ml-auto px-4 py-1.5 rounded-lg bg-violet-500 text-white text-xs font-bold">โพสต์</button></div></div>`;
        else if (g.privacy !== 'public') head += '<div class="text-center text-slate-400 text-sm py-6">🔒 กลุ่มปิด — เข้าร่วมแล้วจึงจะเห็นโพสต์</div>';
        $('grBody').innerHTML = head + '<div id="grPosts" class="space-y-2"></div>'; drawPosts();
      }
      function drawPosts() {
        const box = $('grPosts'); if (!box) return; const g = G.cur; const uid = myUid(); const isAdm = (g.adminUids || []).includes(uid);
        box.innerHTML = G.posts.map(p => `<div class="rounded-2xl bg-slate-900/70 border border-slate-800 p-3"><div class="flex items-center gap-2 text-[11px] text-slate-400"><b data-view-member="${p.authorUid}" class="text-white">${escapeHtml(p.authorName || nameOf(p.authorUid))}</b><span>${new Date(p.ts || 0).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' })}</span>${(p.authorUid === uid || isAdm) ? `<button data-gract="delpost:${p.id}" class="ml-auto text-rose-300">ลบ</button>` : ''}</div>${p.text ? `<div class="text-sm text-slate-100 mt-1 whitespace-pre-wrap">${mentionize(p.text)}</div>` : ''}${p.msrc ? `<img src="${p.msrc}" data-lb-group="grp" class="rounded-xl mt-2 max-h-96 object-contain">` : ''}</div>`).join('') || (G.cur.privacy === 'public' || (G.cur.memberUids || []).includes(uid) ? '<div class="text-center text-slate-500 text-sm py-6">ยังไม่มีโพสต์ — เป็นคนแรกเลย!</div>' : '');
      }
      function draw() {
        $('grTitle').textContent = G.view === 'group' && G.cur ? G.cur.name : G.view === 'create' ? 'สร้างกลุ่มใหม่' : '👥 กลุ่มคอมมูนิตี้';
        if (!myUid()) { $('grBody').innerHTML = '<div class="text-center text-slate-300 text-sm py-10">ต้องเข้าสู่ระบบ Cloud ก่อนจึงจะใช้กลุ่มได้ค่ะ</div>'; return; }
        if (G.view === 'list') drawList(); else if (G.view === 'create') drawCreate(); else if (G.cur) drawGroup();
      }
      let newSai = []; let pendImg = '';
      async function act(a) {
        const g = G.cur; const uid = myUid(); if (!uid || G.busy) return; const ref = g ? col().doc(g.id) : null; const F = firebase.firestore.FieldValue;
        G.busy = true;
        try {
          if (a === 'join') { if (g.privacy === 'public') await ref.update({ memberUids: F.arrayUnion(uid) }); else { await ref.update({ pending: F.arrayUnion(uid) }); showToast('ส่งคำขอแล้ว รอแอดมินกลุ่มอนุมัติค่ะ', 'success'); } }
          else if (a === 'cancel') await ref.update({ pending: F.arrayRemove(uid) });
          else if (a === 'leave') { if (!await yukoConfirm('ออกจากกลุ่มนี้ใช่ไหม?', 'ออกจากกลุ่ม', true)) return; await ref.update({ memberUids: F.arrayRemove(uid), adminUids: F.arrayRemove(uid) }); G.view = 'list'; stopPosts(); loadLists(); }
          else if (a === 'members') { G.pend = G.pend === 'members' ? null : 'members'; draw(); }
          else if (a === 'delgrp') { if (!await yukoConfirm('ลบกลุ่มนี้ถาวรใช่ไหม? (โพสต์ในกลุ่มจะเข้าถึงไม่ได้)', 'ลบกลุ่ม', true)) return; await ref.delete(); G.view = 'list'; stopPosts(); loadLists(); }
          else if (a.startsWith('ok:')) await ref.update({ pending: F.arrayRemove(a.slice(3)), memberUids: F.arrayUnion(a.slice(3)) });
          else if (a.startsWith('no:')) await ref.update({ pending: F.arrayRemove(a.slice(3)) });
          else if (a.startsWith('kick:')) { if (!await yukoConfirm('นำสมาชิกคนนี้ออกจากกลุ่ม?', 'นำออก', true)) return; await ref.update({ memberUids: F.arrayRemove(a.slice(5)), adminUids: F.arrayRemove(a.slice(5)) }); }
          else if (a.startsWith('adm:')) { const t = a.slice(4); await ref.update({ adminUids: (g.adminUids || []).includes(t) ? F.arrayRemove(t) : F.arrayUnion(t) }); }
          else if (a.startsWith('delpost:')) { if (!await yukoConfirm('ลบโพสต์นี้?', 'ลบ', true)) return; await ref.collection('posts').doc(a.slice(8)).delete(); }
          else if (a === 'post') {
            const txt = ($('grText').value || '').trim(); if (!txt && !pendImg) return;
            const cu = meL(); const id = uid + '_' + Date.now().toString(36);
            await ref.collection('posts').doc(id).set({ authorUid: uid, authorName: (cu && (cu.displayName || cu.username)) || '', ts: Date.now(), text: txt.slice(0, 3000), mtype: pendImg ? 'image' : '', msrc: pendImg });
            pendImg = ''; $('grText').value = ''; if ($('grPrev')) $('grPrev').innerHTML = '';
            try { notifyMentions(txt, id); } catch (e) {}
          }
        } catch (e) { showToast('ทำรายการไม่สำเร็จ: ' + ((e && e.code) || 'ผิดพลาด'), 'warn'); }
        finally { G.busy = false; }
      }
      document.addEventListener('click', async (e) => {
        const t = e.target; if (!t.closest) return;
        if (t.closest('#btnOpenGroups')) { G.view = 'list'; $('groupsModal').classList.remove('hidden'); draw(); loadLists(); return; }
        if (!t.closest('#groupsModal')) return;
        if (t.closest('#grClose')) { stopPosts(); $('groupsModal').classList.add('hidden'); return; }
        if (t.closest('#grBack')) { if (G.view === 'list') { $('groupsModal').classList.add('hidden'); } else { G.view = 'list'; stopPosts(); draw(); loadLists(); } return; }
        const tab = t.closest('[data-grtab]'); if (tab) { G.tab = tab.dataset.grtab; draw(); return; }
        if (t.closest('#grNew')) { G.view = 'create'; newSai = []; draw(); return; }
        const sb = t.closest('[data-gcsai]'); if (sb) { const i = sb.dataset.gcsai; const k = newSai.indexOf(i); if (k >= 0) newSai.splice(k, 1); else newSai.push(i); sb.className = 'px-2.5 py-1 rounded-full text-[11px] border ' + (k >= 0 ? 'bg-slate-900/70 border-slate-700 text-slate-300' : 'bg-violet-500/30 border-violet-400/60 text-white font-bold'); return; }
        if (t.closest('#gcSave')) {
          const uid = myUid(); const name = ($('gcName').value || '').trim(); if (name.length < 2) { showToast('ตั้งชื่อกลุ่มอย่างน้อย 2 ตัวอักษรค่ะ', 'warn'); return; }
          try { const ref = col().doc(); await ref.set({ name, desc: ($('gcDesc').value || '').trim().slice(0, 500), privacy: $('gcPriv').value, ownerUid: uid, adminUids: [uid], memberUids: [uid], pending: [], sai: newSai.slice(0, 5), createdAt: Date.now() }); showToast('สร้างกลุ่มแล้วค่ะ 🎉', 'success'); const d = await ref.get(); openGroup({ id: ref.id, ...d.data() }); } catch (er) { showToast('สร้างกลุ่มไม่สำเร็จ: ' + ((er && er.code) || ''), 'warn'); }
          return;
        }
        const op = t.closest('[data-grop]'); if (op) { const g = G.mine.concat(G.disc).find(x => x.id === op.dataset.grop); if (g) openGroup(g); return; }
        const ac = t.closest('[data-gract]'); if (ac) { await act(ac.dataset.gract); }
      });
      document.addEventListener('change', async (e) => {
        if (e.target && e.target.id === 'grFile' && e.target.files[0]) {
          try { const r = await compressImageToMedia(e.target.files[0], 1024, 0.7); if (r.dataUrl.length > 450000) { showToast('รูปใหญ่เกินไป ลองรูปเล็กลงค่ะ', 'warn'); return; } pendImg = r.dataUrl; $('grPrev').innerHTML = `<img src="${pendImg}" class="max-h-40 rounded-lg">`; } catch (er) { showToast('อ่านรูปไม่สำเร็จ', 'warn'); }
        }
      });
    })();
"""
rep("    // v2.69.0 Auto-learn Bug/Feature Resolution", GROUPS + "\n    // v2.69.0 Auto-learn Bug/Feature Resolution")
open(path, 'w', encoding='utf-8').write(s); print('ok')
