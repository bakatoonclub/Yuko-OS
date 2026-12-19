"""v2.102.0 — เพจ (สร้างเพจ โพสต์ในนามเพจ ติดตาม ทีมงานเพจ) — python3 tools/patch_v2_102.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.101.0';", "const APP_VERSION = '2.102.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.102.0', date: '2026-12-20', items: ['เพจ: สร้างเพจ (ชื่อ คำอธิบาย รูปเพจ สาย) โพสต์ข้อความ+รูปในนามเพจ ผู้ใช้กดติดตาม/เลิกติดตามได้ เจ้าของเพจตั้ง/ถอดทีมงานเพจและลบเพจได้ • หน้าค้นหาเพจเรียงตามสายที่ตรงกับคุณ', 'ต้องอัปเดต Firestore Rules (ส่วน pages)'] },\n")
rep("""<button type="button" id="btnOpenGroups" """, """<button type="button" id="btnOpenPages" class="px-3 py-1.5 rounded-full text-[11px] font-bold bg-pink-500/25 border border-pink-400/50 text-pink-100 shrink-0 transition">📄 เพจ</button>
            <button type="button" id="btnOpenGroups" """)
rep("""  <div id="groupsModal" class=""", """  <div id="pagesModal" class="hidden fixed inset-0 z-[9150] bg-slate-950 flex items-stretch justify-center">
    <div class="w-full max-w-3xl flex flex-col min-h-0" style="padding-top:env(safe-area-inset-top)">
      <div class="flex items-center gap-2 px-3 py-2 border-b border-slate-800">
        <button type="button" id="pgBack" class="w-9 h-9 rounded-full bg-slate-800 text-white">←</button>
        <div id="pgTitle" class="flex-1 font-bold text-white text-sm truncate">📄 เพจ</div>
        <button type="button" id="pgClose" class="w-9 h-9 rounded-full bg-slate-800 text-white">✕</button>
      </div>
      <div id="pgBody" class="flex-1 overflow-y-auto p-3 space-y-3" style="padding-bottom:max(12px,env(safe-area-inset-bottom))"></div>
    </div>
  </div>
  <div id="groupsModal" class=""")
PAGES = r"""
    // ===== v2.102.0 เพจ =====
    (function () {
      const C = window.YukoCloud; const $ = (id) => document.getElementById(id);
      const meL = () => (state.users || []).find(x => x.id === state.currentUserId) || null;
      const myUid = () => { const u = meL(); return (C && C.ready && C.user && u && u.cloudUid === C.user.uid) ? C.user.uid : ''; };
      const P = { view: 'list', tab: 'mine', mine: [], disc: [], cur: null, posts: [], unsub: null, unsubDoc: null, names: {}, pend: null, busy: false };
      const col = () => C.db.collection('pages');
      const saiName = (id) => ((SAI_LIST.find(x => x.id === id) || {}).n || '');
      const initials = (n) => (typeof makeInitialsAvatar === 'function') ? makeInitialsAvatar(n || '?') : '';
      function nameOf(uid) {
        if (P.names[uid]) return P.names[uid]; P.names[uid] = '…';
        try { C.userForUid(uid).then(u => { P.names[uid] = (u && (u.displayName || u.username)) || 'สมาชิก'; if (!$('pagesModal').classList.contains('hidden')) draw(); }).catch(() => {}); } catch (e) {}
        return P.names[uid];
      }
      async function loadLists() {
        const uid = myUid(); if (!uid) return;
        try {
          const a = await col().where('adminUids', 'array-contains', uid).limit(30).get();
          const f = await col().where('followerUids', 'array-contains', uid).limit(50).get();
          const seen = new Set(); P.mine = [];
          a.docs.concat(f.docs).forEach(d => { if (!seen.has(d.id)) { seen.add(d.id); P.mine.push({ id: d.id, ...d.data() }); } });
          const b = await col().orderBy('createdAt', 'desc').limit(40).get();
          const sai = mySai();
          P.disc = b.docs.map(d => ({ id: d.id, ...d.data() })).filter(x => !seen.has(x.id)).sort((x, y) => ((y.sai || []).filter(i => sai.includes(i)).length - (x.sai || []).filter(i => sai.includes(i)).length) || ((y.createdAt || 0) - (x.createdAt || 0)));
        } catch (e) { showToast('โหลดเพจไม่สำเร็จ — ตรวจว่าอัปเดต Rules แล้ว', 'warn'); }
        draw();
      }
      function stop() { ['unsub', 'unsubDoc'].forEach(k => { if (P[k]) { try { P[k](); } catch (e) {} P[k] = null; } }); P.posts = []; }
      function openPage(g) {
        P.cur = g; P.view = 'page'; P.pend = null; stop(); draw();
        P.unsub = col().doc(g.id).collection('posts').orderBy('ts', 'desc').limit(40).onSnapshot(sn => { P.posts = sn.docs.map(d => ({ id: d.id, ...d.data() })); if (P.view === 'page') drawPosts(); }, () => {});
        P.unsubDoc = col().doc(g.id).onSnapshot(d => { if (d.exists && P.cur && P.cur.id === d.id) { P.cur = { id: d.id, ...d.data() }; if (P.view === 'page') draw(); } }, () => {});
      }
      const avatarOf = (g) => g.avatar || initials(g.name);
      const card = (g) => `<button type="button" data-pgop="${g.id}" class="w-full text-left rounded-2xl bg-slate-900/70 border border-slate-800 p-3 hover:border-pink-400/50"><div class="flex items-center gap-3"><img src="${escapeHtml(avatarOf(g))}" class="w-11 h-11 rounded-full object-cover bg-slate-800"><div class="min-w-0 flex-1"><div class="font-bold text-white text-sm truncate">${escapeHtml(g.name || '')}</div><div class="text-[11px] text-slate-400">${(g.followerUids || []).length} ผู้ติดตาม</div></div></div>${g.desc ? `<div class="text-[12px] text-slate-300 mt-1.5 line-clamp-2">${escapeHtml(g.desc)}</div>` : ''}${(g.sai || []).length ? `<div class="flex flex-wrap gap-1 mt-1.5">${g.sai.map(i => `<span class="px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-200 text-[10px]">${escapeHtml(saiName(i))}</span>`).join('')}</div>` : ''}</button>`;
      function drawList() {
        const items = P.tab === 'mine' ? P.mine : P.disc;
        $('pgBody').innerHTML = `<div class="flex gap-2"><button data-pgtab="mine" class="flex-1 py-2 rounded-xl text-xs font-bold ${P.tab === 'mine' ? 'bg-pink-500 text-white' : 'bg-slate-800 text-slate-300'}">เพจของฉัน/ที่ติดตาม</button><button data-pgtab="disc" class="flex-1 py-2 rounded-xl text-xs font-bold ${P.tab === 'disc' ? 'bg-pink-500 text-white' : 'bg-slate-800 text-slate-300'}">ค้นหา/แนะนำ</button><button id="pgNew" class="px-3 py-2 rounded-xl text-xs font-bold bg-sky-500 text-slate-950">＋ สร้างเพจ</button></div>`
          + (items.length ? items.map(card).join('') : `<div class="text-center text-slate-400 text-sm py-10">${P.tab === 'mine' ? 'ยังไม่มีเพจ — ลองค้นหาเพจที่น่าสนใจ หรือสร้างเพจของคุณเลยค่ะ' : 'ยังไม่มีเพจแนะนำ'}</div>`);
      }
      let newSai = []; let newAvatar = '';
      function drawCreate() {
        $('pgBody').innerHTML = `<div class="space-y-2"><div class="flex items-center gap-3"><img id="pcAvPrev" src="${initials('เพจ')}" class="w-14 h-14 rounded-full object-cover bg-slate-800"><label class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs cursor-pointer">เลือกรูปเพจ<input id="pcAvatar" type="file" accept="image/*" class="hidden"></label></div>
          <input id="pcName" maxlength="60" placeholder="ชื่อเพจ" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-white text-sm outline-none">
          <textarea id="pcDesc" rows="3" maxlength="500" placeholder="เกี่ยวกับเพจนี้" class="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-white text-sm outline-none"></textarea>
          <div class="text-xs text-slate-400">สายของเพจ</div><div class="flex flex-wrap gap-1.5">${SAI_LIST.map(x => `<button type="button" data-pcsai="${x.id}" class="px-2.5 py-1 rounded-full text-[11px] border bg-slate-900/70 border-slate-700 text-slate-300">${x.n}</button>`).join('')}</div>
          <button id="pcSave" class="w-full py-2.5 rounded-xl bg-pink-500 text-white font-bold text-sm">สร้างเพจ</button></div>`;
      }
      function drawPage() {
        const g = P.cur; const uid = myUid(); const isAdm = (g.adminUids || []).includes(uid); const isOwner = g.ownerUid === uid; const fol = (g.followerUids || []).includes(uid);
        let h = `<div class="rounded-2xl bg-slate-900/70 border border-slate-800 p-3"><div class="flex items-center gap-3"><img src="${escapeHtml(avatarOf(g))}" class="w-16 h-16 rounded-full object-cover bg-slate-800"><div class="min-w-0"><div class="font-bold text-white">${escapeHtml(g.name || '')}</div><div class="text-[11px] text-slate-400">${(g.followerUids || []).length} ผู้ติดตาม • เจ้าของ ${escapeHtml(nameOf(g.ownerUid))}</div></div></div>${g.desc ? `<div class="text-[12px] text-slate-200 mt-2 whitespace-pre-wrap">${escapeHtml(g.desc)}</div>` : ''}
          <div class="flex flex-wrap gap-2 mt-2">${isAdm ? '' : `<button data-pgact="${fol ? 'unfollow' : 'follow'}" class="px-3 py-1.5 rounded-lg text-xs font-bold ${fol ? 'bg-slate-800 text-slate-200' : 'bg-pink-500 text-white'}">${fol ? '✓ ติดตามอยู่' : '＋ ติดตาม'}</button>`}
          ${isAdm ? '<button data-pgact="team" class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs">🛡️ ทีมงานเพจ</button>' : ''}${isOwner ? '<button data-pgact="delpage" class="px-3 py-1.5 rounded-lg bg-rose-500/20 text-rose-200 text-xs">ลบเพจ</button>' : ''}</div></div>`;
        if (P.pend === 'team' && isAdm) {
          h += `<div class="rounded-2xl bg-slate-900/70 border border-slate-800 p-3 space-y-1.5"><div class="text-xs font-bold text-slate-300">ทีมงานเพจ ${isOwner ? '(ผู้ติดตามที่ตั้งเป็นทีมงานได้)' : ''}</div>${(g.adminUids || []).map(u => `<div class="flex items-center gap-2 text-sm text-white"><span class="flex-1 truncate">${escapeHtml(nameOf(u))} ${u === g.ownerUid ? '👑' : '🛡️'}</span>${isOwner && u !== g.ownerUid ? `<button data-pgact="rm:${u}" class="px-2 py-1 rounded bg-rose-500/25 text-rose-200 text-[11px]">ถอด</button>` : ''}</div>`).join('')}
            ${isOwner ? `<hr class="border-slate-800"><div class="text-[11px] text-slate-400">ผู้ติดตาม</div>${(g.followerUids || []).filter(u => !(g.adminUids || []).includes(u)).slice(0, 30).map(u => `<div class="flex items-center gap-2 text-sm text-white"><span class="flex-1 truncate">${escapeHtml(nameOf(u))}</span><button data-pgact="add:${u}" class="px-2 py-1 rounded bg-slate-700 text-[11px]">ตั้งเป็นทีมงาน</button></div>`).join('')}` : ''}</div>`;
        }
        if (isAdm) h += `<div class="rounded-2xl bg-slate-900/70 border border-slate-800 p-3 space-y-2"><div class="text-[11px] text-pink-200">โพสต์ในนาม “${escapeHtml(g.name || '')}”</div><textarea id="pgText" rows="2" maxlength="3000" placeholder="เขียนโพสต์ของเพจ..." class="w-full rounded-xl bg-slate-950/70 border border-slate-700 px-3 py-2 text-white text-sm outline-none"></textarea><div id="pgPrev"></div><div class="flex items-center gap-2"><label class="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs cursor-pointer">🖼️ รูป<input id="pgFile" type="file" accept="image/*" class="hidden"></label><button data-pgact="post" class="ml-auto px-4 py-1.5 rounded-lg bg-pink-500 text-white text-xs font-bold">โพสต์</button></div></div>`;
        $('pgBody').innerHTML = h + '<div id="pgPosts" class="space-y-2"></div>'; drawPosts();
      }
      function drawPosts() {
        const box = $('pgPosts'); if (!box) return; const g = P.cur; const isAdm = (g.adminUids || []).includes(myUid());
        box.innerHTML = P.posts.map(p => `<div class="rounded-2xl bg-slate-900/70 border border-slate-800 p-3"><div class="flex items-center gap-2 text-[11px] text-slate-400"><img src="${escapeHtml(avatarOf(g))}" class="w-6 h-6 rounded-full object-cover"><b class="text-white">${escapeHtml(g.name || '')}</b><span>${new Date(p.ts || 0).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' })}</span>${isAdm ? `<button data-pgact="delpost:${p.id}" class="ml-auto text-rose-300">ลบ</button>` : ''}</div>${p.text ? `<div class="text-sm text-slate-100 mt-1 whitespace-pre-wrap">${mentionize(p.text)}</div>` : ''}${p.msrc ? `<img src="${p.msrc}" data-lb-group="pgp" class="rounded-xl mt-2 max-h-96 object-contain">` : ''}</div>`).join('') || '<div class="text-center text-slate-500 text-sm py-6">ยังไม่มีโพสต์</div>';
      }
      function draw() {
        $('pgTitle').textContent = P.view === 'page' && P.cur ? P.cur.name : P.view === 'create' ? 'สร้างเพจใหม่' : '📄 เพจ';
        if (!myUid()) { $('pgBody').innerHTML = '<div class="text-center text-slate-300 text-sm py-10">ต้องเข้าสู่ระบบ Cloud ก่อนจึงจะใช้เพจได้ค่ะ</div>'; return; }
        if (P.view === 'list') drawList(); else if (P.view === 'create') drawCreate(); else if (P.cur) drawPage();
      }
      let pendImg = '';
      async function act(a) {
        const g = P.cur; const uid = myUid(); if (!uid || P.busy) return; const ref = col().doc(g.id); const F = firebase.firestore.FieldValue; P.busy = true;
        try {
          if (a === 'follow') await ref.update({ followerUids: F.arrayUnion(uid) });
          else if (a === 'unfollow') await ref.update({ followerUids: F.arrayRemove(uid) });
          else if (a === 'team') { P.pend = P.pend === 'team' ? null : 'team'; draw(); }
          else if (a === 'delpage') { if (!await yukoConfirm('ลบเพจนี้ถาวรใช่ไหม?', 'ลบเพจ', true)) return; await ref.delete(); P.view = 'list'; stop(); loadLists(); }
          else if (a.startsWith('add:')) await ref.update({ adminUids: F.arrayUnion(a.slice(4)) });
          else if (a.startsWith('rm:')) await ref.update({ adminUids: F.arrayRemove(a.slice(3)) });
          else if (a.startsWith('delpost:')) { if (!await yukoConfirm('ลบโพสต์นี้?', 'ลบ', true)) return; await ref.collection('posts').doc(a.slice(8)).delete(); }
          else if (a === 'post') {
            const txt = ($('pgText').value || '').trim(); if (!txt && !pendImg) return;
            const id = uid + '_' + Date.now().toString(36);
            await ref.collection('posts').doc(id).set({ authorUid: uid, ts: Date.now(), text: txt.slice(0, 3000), mtype: pendImg ? 'image' : '', msrc: pendImg });
            pendImg = ''; $('pgText').value = ''; if ($('pgPrev')) $('pgPrev').innerHTML = '';
          }
        } catch (e) { showToast('ทำรายการไม่สำเร็จ: ' + ((e && e.code) || 'ผิดพลาด'), 'warn'); }
        finally { P.busy = false; }
      }
      document.addEventListener('click', async (e) => {
        const t = e.target; if (!t.closest) return;
        if (t.closest('#btnOpenPages')) { P.view = 'list'; $('pagesModal').classList.remove('hidden'); draw(); loadLists(); return; }
        if (!t.closest('#pagesModal')) return;
        if (t.closest('#pgClose')) { stop(); $('pagesModal').classList.add('hidden'); return; }
        if (t.closest('#pgBack')) { if (P.view === 'list') $('pagesModal').classList.add('hidden'); else { P.view = 'list'; stop(); draw(); loadLists(); } return; }
        const tab = t.closest('[data-pgtab]'); if (tab) { P.tab = tab.dataset.pgtab; draw(); return; }
        if (t.closest('#pgNew')) { P.view = 'create'; newSai = []; newAvatar = ''; draw(); return; }
        const sb = t.closest('[data-pcsai]'); if (sb) { const i = sb.dataset.pcsai; const k = newSai.indexOf(i); if (k >= 0) newSai.splice(k, 1); else newSai.push(i); sb.className = 'px-2.5 py-1 rounded-full text-[11px] border ' + (k >= 0 ? 'bg-slate-900/70 border-slate-700 text-slate-300' : 'bg-pink-500/30 border-pink-400/60 text-white font-bold'); return; }
        if (t.closest('#pcSave')) {
          const uid = myUid(); const name = ($('pcName').value || '').trim(); if (name.length < 2) { showToast('ตั้งชื่อเพจอย่างน้อย 2 ตัวอักษรค่ะ', 'warn'); return; }
          try { const ref = col().doc(); await ref.set({ name, desc: ($('pcDesc').value || '').trim().slice(0, 500), avatar: newAvatar, ownerUid: uid, adminUids: [uid], followerUids: [], sai: newSai.slice(0, 5), createdAt: Date.now() }); showToast('สร้างเพจแล้วค่ะ 🎉', 'success'); const d = await ref.get(); openPage({ id: ref.id, ...d.data() }); } catch (er) { showToast('สร้างเพจไม่สำเร็จ: ' + ((er && er.code) || ''), 'warn'); }
          return;
        }
        const op = t.closest('[data-pgop]'); if (op) { const g = P.mine.concat(P.disc).find(x => x.id === op.dataset.pgop); if (g) openPage(g); return; }
        const ac = t.closest('[data-pgact]'); if (ac) await act(ac.dataset.pgact);
      });
      document.addEventListener('change', async (e) => {
        const f = e.target && e.target.files && e.target.files[0]; if (!f) return;
        if (e.target.id === 'pcAvatar') { try { const r = await compressImageToMedia(f, 256, 0.75); newAvatar = r.dataUrl; $('pcAvPrev').src = newAvatar; } catch (er) { showToast('อ่านรูปไม่สำเร็จ', 'warn'); } }
        else if (e.target.id === 'pgFile') { try { const r = await compressImageToMedia(f, 1024, 0.7); if (r.dataUrl.length > 450000) { showToast('รูปใหญ่เกินไป ลองรูปเล็กลงค่ะ', 'warn'); return; } pendImg = r.dataUrl; $('pgPrev').innerHTML = `<img src="${pendImg}" class="max-h-40 rounded-lg">`; } catch (er) { showToast('อ่านรูปไม่สำเร็จ', 'warn'); } }
      });
    })();
"""
rep("    // v2.69.0 Auto-learn Bug/Feature Resolution", PAGES + "\n    // v2.69.0 Auto-learn Bug/Feature Resolution")
open(path, 'w', encoding='utf-8').write(s); print('ok')
