"""v2.134.0 Cosplay Hub: แกลเลอรี + ตลาดซื้อขาย (ชุด/วิก/พร็อพ/อุปกรณ์) บน Firestore market + Cloudinary"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.131.0';", "const APP_VERSION = '2.134.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.134.0', date: '2026-12-20', pub: ['คอมมูนิตี้คอสเพลย์ใหม่: แกลเลอรีภาพสวยๆ และตลาดลงขายชุด วิก พร็อพ อุปกรณ์ พร้อมทักผู้ขายและรายงานได้'], items: ['Cosplay Hub (#cosplayModal): แท็บแกลเลอรี (โพสต์แท็ก 🎭 คอสเพลย์/#cosplay จัด masonry, เรียงใหม่/ยอดนิยม) • ตลาด market/{uid_ts} (หมวด ชุด/วิก/พร็อพ/อุปกรณ์/อื่นๆ, ราคา, สภาพ, รูป ≤3 ขึ้น Cloudinary yuko/market/<uid>) • ปิดการขาย/ลบประกาศ (Worker op=market ลบรูป) • รายงานประกาศ • แท็กโพสต์ 🎭 คอสเพลย์ • Rules: market'] },\n")
# แท็กโพสต์
rep("""                  <option value="ทั่วไป">💬 ทั่วไป</option>
                </select>""", """                  <option value="ทั่วไป">💬 ทั่วไป</option>
                  <option value="คอสเพลย์">🎭 คอสเพลย์</option>
                </select>""")
rep("      { id: 'anime', n: '🎌 อนิเมะ/มังงะ',", "      { id: 'cosplay', n: '🎭 คอสเพลย์', kw: ['คอสเพลย์', 'cosplay', 'คอส', 'วิก', 'พร็อพ', 'prop'] },\n      { id: 'anime', n: '🎌 อนิเมะ/มังงะ',")
# ปุ่มเข้า
rep("""            <button type="button" id="btnOpenGroups" class="px-3 py-1.5 rounded-full text-[11px] font-bold bg-violet-500/25 border border-violet-400/50 text-violet-100 shrink-0 transition">👥 กลุ่ม</button>""",
    """            <button type="button" id="btnOpenCosplay" class="px-3 py-1.5 rounded-full text-[11px] font-bold bg-gradient-to-r from-fuchsia-500/35 to-rose-500/35 border border-fuchsia-300/60 text-fuchsia-50 shrink-0 transition">🎭 คอสเพลย์</button>
            <button type="button" id="btnOpenGroups" class="px-3 py-1.5 rounded-full text-[11px] font-bold bg-violet-500/25 border border-violet-400/50 text-violet-100 shrink-0 transition">👥 กลุ่ม</button>""")
rep("""          <button type="button" data-ld-action="friends" class="p-3 rounded-xl bg-[#242526] hover:bg-[#3a3b3c] text-left transition">""",
    """          <button type="button" id="ldCosplayBtn" class="p-3 rounded-xl bg-gradient-to-br from-fuchsia-600/40 to-rose-500/30 hover:from-fuchsia-600/60 text-left transition">
            <div class="text-lg">🎭</div>
            <div class="text-xs font-bold text-white mt-1">คอสเพลย์ & ตลาด</div>
          </button>
          <button type="button" data-ld-action="friends" class="p-3 rounded-xl bg-[#242526] hover:bg-[#3a3b3c] text-left transition">""")
# modal HTML
rep("""  <div id="cloudAdminModal" class="hidden fixed inset-0 z-[9000]""", """  <div id="cosplayModal" class="hidden fixed inset-0 z-[9100] flex flex-col" style="background: radial-gradient(900px 480px at 15% -8%, rgba(168, 85, 247, .55), transparent 60%), radial-gradient(800px 460px at 95% 0%, rgba(244, 63, 94, .45), transparent 55%), #0b0614">
    <div class="shrink-0 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] pb-2">
      <div class="flex items-center gap-2">
        <button type="button" id="cpClose" class="w-10 h-10 rounded-full bg-white/10 text-white text-lg">‹</button>
        <div class="min-w-0 flex-1"><div class="text-lg font-extrabold text-white leading-tight">🎭 Cosplay Hub <span class="cp-spark">✨</span></div><div class="text-[11px] text-fuchsia-200/80">แกลเลอรีสวยๆ • ตลาดชุด วิก พร็อพ อุปกรณ์</div></div>
        <button type="button" id="cpPost" class="px-3 h-9 rounded-full bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white text-xs font-bold shadow-lg">📸 ลงรูป</button>
      </div>
      <div class="flex gap-1.5 mt-3" id="cpTabs"></div>
    </div>
    <div id="cpBody" class="flex-1 overflow-y-auto px-3 pb-24"></div>
  </div>
  <div id="cloudAdminModal" class="hidden fixed inset-0 z-[9000]""")
rep("    /* v2.122.0 เมนูซ้ายลื่น + เด้งตอบสนอง */\n", """    /* v2.134.0 Cosplay Hub */
    .cp-spark { display: inline-block; animation: cpTw 1.8s ease-in-out infinite; } @keyframes cpTw { 0%, 100% { transform: scale(1) rotate(0); opacity: .7; } 50% { transform: scale(1.35) rotate(18deg); opacity: 1; } }
    .cp-mas { columns: 2; column-gap: 10px; } .cp-mas > * { break-inside: avoid; margin-bottom: 10px; }
    .cp-card { border-radius: 18px; overflow: hidden; background: linear-gradient(160deg, rgba(255, 255, 255, .10), rgba(255, 255, 255, .03)); border: 1px solid rgba(255, 255, 255, .14); box-shadow: 0 10px 28px rgba(0, 0, 0, .35); transition: transform .3s cubic-bezier(.34, 1.5, .55, 1); }
    .cp-card:active { transform: scale(.97); }
    .cp-chip { padding: 6px 12px; border-radius: 9999px; font-size: 11px; font-weight: 700; white-space: nowrap; border: 1px solid rgba(255, 255, 255, .16); background: rgba(255, 255, 255, .06); color: #e9d5ff; }
    .cp-chip.on { background: linear-gradient(135deg, #d946ef, #f43f5e); color: #fff; border-color: transparent; box-shadow: 0 4px 16px rgba(217, 70, 239, .45); }
    /* v2.122.0 เมนูซ้ายลื่น + เด้งตอบสนอง */
""")
rep("      async function localUserForUid(uid, refresh) {", "      C.userByUid = (uid) => localUserForUid(uid, false);\n      async function localUserForUid(uid, refresh) {")
rep("          try { await db.collection('notes').doc(uid).delete(); } catch (e) {}", """          try { await db.collection('notes').doc(uid).delete(); } catch (e) {}
          try { const ms = await db.collection('market').where('sellerUid', '==', uid).get(); for (const d of ms.docs) { try { await d.ref.delete(); } catch (e) {} } } catch (e) {}""")
JS = r"""    // ===== v2.134.0 Cosplay Hub =====
    (function () {
      const $ = (id) => document.getElementById(id);
      const CATS = [['all', '✨ ทั้งหมด'], ['costume', '👗 ชุด'], ['wig', '💇 วิก'], ['prop', '⚔️ พร็อพ'], ['gear', '🎒 อุปกรณ์'], ['other', '📦 อื่นๆ']];
      const COND = { new: 'ใหม่', like: 'สภาพดีมาก', used: 'มือสอง' };
      const CP = { tab: 'gallery', cat: 'all', q: '', sort: 'new', items: [], unsub: null, imgs: [], busy: false };
      const C = () => window.YukoCloud; const uid = () => { const c = C(); return (c && c.ready && c.user) ? c.user.uid : ''; };
      const baht = (n) => '฿' + Number(n || 0).toLocaleString('th-TH');
      function isCos(p) { return p && p.media && p.media.type === 'image' && p.media.src && (p.tag === 'คอสเพลย์' || /(#?cosplay|#?คอสเพลย์)/i.test(p.text || '')); }
      function score(p) { return Object.values(p.reactions || {}).reduce((a, b) => a + (Array.isArray(b) ? b.length : 0), 0) * 2 + (p.comments || []).length; }
      function tabs() { const t = [['gallery', '📸 แกลเลอรี'], ['market', '🛍️ ตลาด'], ['sell', '➕ ลงขาย']]; $('cpTabs').innerHTML = t.map(([k, l]) => `<button type="button" data-cptab="${k}" class="cp-chip ${CP.tab === k ? 'on' : ''}">${l}</button>`).join(''); }
      function stopSub() { if (CP.unsub) { try { CP.unsub(); } catch (e) {} CP.unsub = null; } }
      function open() {
        $('cosplayModal').classList.remove('hidden'); CP.tab = 'gallery'; draw();
      }
      function close() { stopSub(); $('cosplayModal').classList.add('hidden'); }
      function startMarket() {
        stopSub(); const c = C(); if (!uid() || !c.db) { CP.items = []; return; }
        CP.unsub = c.db.collection('market').orderBy('ts', 'desc').limit(80).onSnapshot(sn => { CP.items = sn.docs.map(d => ({ id: d.id, ...d.data() })); if (CP.tab === 'market') drawMarket(); }, () => {});
      }
      function draw() {
        tabs(); const b = $('cpBody'); if (!b) return;
        if (CP.tab === 'gallery') { stopSub(); drawGallery(); } else if (CP.tab === 'market') { startMarket(); drawMarket(); } else { stopSub(); drawSell(); }
      }
      function drawGallery() {
        const list = (state.feedPosts || []).filter(isCos); if (CP.sort === 'hot') list.sort((a, b) => score(b) - score(a)); else list.sort((a, b) => (b.ts || 0) - (a.ts || 0));
        const hero = `<div class="rounded-3xl p-4 mb-3 text-white" style="background:linear-gradient(135deg,rgba(217,70,239,.35),rgba(244,63,94,.25));border:1px solid rgba(255,255,255,.18)"><div class="text-sm font-extrabold">ยินดีต้อนรับชาวคอสเพลย์ 💜</div><div class="text-[11px] text-fuchsia-100/85 mt-1 leading-relaxed">โพสต์รูปคอสเพลย์ของคุณโดยเลือกแท็ก <b>🎭 คอสเพลย์</b> หรือใส่ #cosplay แล้วภาพจะมาอวดที่นี่ • มีของจะขาย ไปแท็บ 🛍️ ตลาด ได้เลย</div></div>`;
        const bar = `<div class="flex gap-1.5 mb-3"><button type="button" data-cpsort="new" class="cp-chip ${CP.sort === 'new' ? 'on' : ''}">🕒 ล่าสุด</button><button type="button" data-cpsort="hot" class="cp-chip ${CP.sort === 'hot' ? 'on' : ''}">🔥 ยอดนิยม</button></div>`;
        const cards = list.map(p => { const u = (state.users || []).find(x => x.id === p.authorId); const nm = (u && (u.displayName || u.username)) || p.authorName || 'สมาชิก'; const sc = score(p);
          return `<div class="cp-card" data-cpimg="${escapeHtml(p.media.src)}"><img src="${escapeHtml(p.media.src)}" loading="lazy" class="w-full block" style="-webkit-touch-callout:none"><div class="p-2.5"><div class="text-[12px] text-white font-semibold line-clamp-2">${escapeHtml(p.text || '')}</div><div class="flex items-center justify-between mt-1.5 text-[10px] text-fuchsia-100/80"><span class="truncate">${escapeHtml(nm)}</span><span>❤️ ${sc}</span></div></div></div>`; }).join('');
        $('cpBody').innerHTML = hero + bar + (cards ? `<div class="cp-mas">${cards}</div>` : '<div class="text-center text-fuchsia-100/70 text-sm py-12">ยังไม่มีรูปคอสเพลย์ — กด "📸 ลงรูป" เป็นคนแรกเลย!</div>');
      }
      function drawMarket() {
        const q = CP.q.trim().toLowerCase();
        const list = CP.items.filter(x => (CP.cat === 'all' || x.cat === CP.cat) && (!q || String(x.title || '').toLowerCase().includes(q) || String(x.text || '').toLowerCase().includes(q)));
        const head = `<input id="cpSearch" value="${escapeHtml(CP.q)}" placeholder="ค้นหาชุด วิก พร็อพ..." class="w-full h-10 rounded-2xl bg-white/10 border border-white/15 px-4 text-sm text-white outline-none mb-2"><div class="flex gap-1.5 overflow-x-auto no-scrollbar mb-3">${CATS.map(([k, l]) => `<button type="button" data-cpcat="${k}" class="cp-chip ${CP.cat === k ? 'on' : ''}">${l}</button>`).join('')}</div>
          <div class="rounded-2xl bg-amber-500/10 border border-amber-400/30 text-amber-100 text-[11px] p-2.5 mb-3 leading-relaxed">⚠️ แอปนี้ไม่ได้รับชำระเงินแทน ตกลงราคา/ส่งของกับผู้ขายเอง ควรดูโปรไฟล์ผู้ขาย ระวังมิจฉาชีพและอย่าโอนมัดจำให้คนไม่รู้จัก พบประกาศผิดปกติกด 🚩 รายงานได้</div>`;
        const cards = list.map(x => `<div class="cp-card" data-cpitem="${escapeHtml(x.id)}"><div class="relative">${(x.imgs || [])[0] ? `<img src="${escapeHtml(x.imgs[0])}" loading="lazy" class="w-full block" style="-webkit-touch-callout:none">` : '<div class="h-32 flex items-center justify-center text-4xl bg-white/5">🎭</div>'}${x.status === 'sold' ? '<div class="absolute inset-0 bg-black/55 flex items-center justify-center text-white font-extrabold tracking-widest">ขายแล้ว</div>' : ''}<span class="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/55 text-white">${escapeHtml(COND[x.cond] || '')}</span></div><div class="p-2.5"><div class="text-[12px] text-white font-semibold line-clamp-2">${escapeHtml(x.title || '')}</div><div class="text-sm font-extrabold text-fuchsia-300 mt-0.5">${baht(x.price)}</div><div class="text-[10px] text-fuchsia-100/70 truncate">${escapeHtml(x.sellerName || '')}</div></div></div>`).join('');
        $('cpBody').innerHTML = head + (cards ? `<div class="cp-mas">${cards}</div>` : `<div class="text-center text-fuchsia-100/70 text-sm py-12">${uid() ? 'ยังไม่มีประกาศ — เป็นคนแรกที่ลงขายได้เลย' : 'ต้องเข้าสู่ระบบ Cloud ก่อนจึงจะดูตลาดได้ค่ะ'}</div>`);
      }
      function drawSell() {
        if (!uid()) { $('cpBody').innerHTML = '<div class="text-center text-fuchsia-100/80 text-sm py-12">ต้องเข้าสู่ระบบ Cloud ก่อนจึงจะลงขายได้ค่ะ</div>'; return; }
        const inp = 'w-full rounded-xl bg-white/10 border border-white/15 px-3 py-2 text-sm text-white outline-none';
        $('cpBody').innerHTML = `<div class="space-y-2.5 max-w-md mx-auto"><div class="text-white font-extrabold">➕ ลงขายของคอสเพลย์</div>
          <input id="cpTitle" maxlength="80" placeholder="ชื่อสินค้า เช่น ชุด Mikasa ไซซ์ M" class="${inp}">
          <div class="grid grid-cols-2 gap-2"><select id="cpCat" class="${inp}">${CATS.slice(1).map(([k, l]) => `<option value="${k}" class="text-black">${l}</option>`).join('')}</select><select id="cpCond" class="${inp}">${Object.entries(COND).map(([k, l]) => `<option value="${k}" class="text-black">${l}</option>`).join('')}</select></div>
          <input id="cpPrice" type="number" inputmode="numeric" min="0" max="10000000" placeholder="ราคา (บาท)" class="${inp}">
          <textarea id="cpText" rows="4" maxlength="1000" placeholder="รายละเอียด ไซซ์ สภาพ ค่าส่ง วิธีรับของ" class="${inp}"></textarea>
          <div><div class="text-[11px] text-fuchsia-100/80 mb-1">รูปสินค้า (สูงสุด 3 รูป)</div><div id="cpThumbs" class="flex gap-2 mb-2"></div><label class="inline-block px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-white text-xs font-bold cursor-pointer">📷 เลือกรูป<input id="cpFile" type="file" accept="image/*" multiple class="hidden"></label></div>
          <button type="button" id="cpSubmit" class="w-full h-11 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white font-extrabold shadow-lg">ลงประกาศ</button>
          <div class="text-[10px] text-fuchsia-100/60 leading-relaxed">ห้ามลงของผิดกฎหมาย/ลิขสิทธิ์เถื่อน/อาวุธจริง ผู้ดูแลลบประกาศและระงับบัญชีได้ การซื้อขายเป็นความรับผิดชอบของผู้ซื้อและผู้ขาย</div></div>`;
        thumbs();
      }
      function thumbs() { const t = $('cpThumbs'); if (t) t.innerHTML = CP.imgs.map((x, i) => `<div class="relative"><img src="${x.dataUrl}" class="w-16 h-16 rounded-xl object-cover"><button type="button" data-cprm="${i}" class="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px]">✕</button></div>`).join(''); }
      async function submit() {
        if (CP.busy) return; const c = C(); const u = uid(); if (!u) return;
        const title = ($('cpTitle').value || '').trim(), price = Number($('cpPrice').value); const text = ($('cpText').value || '').trim();
        if (title.length < 2) { showToast('ตั้งชื่อสินค้าอย่างน้อย 2 ตัวอักษรค่ะ', 'warn'); return; }
        if (!(price >= 0) || price > 10000000 || $('cpPrice').value === '') { showToast('ใส่ราคาให้ถูกต้องค่ะ (0–10,000,000)', 'warn'); return; }
        CP.busy = true; const btn = $('cpSubmit'); btn.textContent = 'กำลังอัปโหลด...';
        try {
          const imgs = [], pids = [];
          for (const im of CP.imgs.slice(0, 3)) { const pid = await cldUploadRaw(im.blob, 'image', 'yuko/market/' + u, 'market,u_' + u); pids.push(pid); imgs.push(`https://res.cloudinary.com/${CLD_CLOUD}/image/upload/q_auto,f_auto,w_900,c_limit/${pid}`); }
          const me = (state.users || []).find(x => x.id === state.currentUserId) || {}; const id = u + '_' + Date.now().toString(36);
          await c.db.collection('market').doc(id).set({ sellerUid: u, sellerName: me.displayName || me.username || '', ts: Date.now(), title, cat: $('cpCat').value, cond: $('cpCond').value, price, text: text.slice(0, 1000), imgs, pids, status: 'open' });
          CP.imgs = []; showToast('ลงประกาศแล้วค่ะ 🎉', 'success'); CP.tab = 'market'; draw();
        } catch (e) { showToast('ลงประกาศไม่สำเร็จ: ' + ((e && (e.code || e.message)) || ''), 'warn'); btn.textContent = 'ลงประกาศ'; }
        finally { CP.busy = false; }
      }
      function item(id) {
        const x = CP.items.find(v => v.id === id); if (!x) return; const mine = x.sellerUid === uid();
        let d = $('cpItemDlg'); if (d) d.remove(); d = document.createElement('div'); d.id = 'cpItemDlg'; d.className = 'fixed inset-0 z-[9300] bg-black/75 flex items-end sm:items-center justify-center';
        d.innerHTML = `<div class="w-full max-w-md max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#17102a] border border-white/15 p-3 space-y-2.5" style="padding-bottom:max(.75rem,env(safe-area-inset-bottom))">
          <div class="flex gap-2 overflow-x-auto snap-x">${(x.imgs || []).map(s => `<img src="${escapeHtml(s)}" data-cpimg="${escapeHtml(s)}" class="h-64 rounded-2xl snap-center object-cover shrink-0" style="-webkit-touch-callout:none">`).join('') || '<div class="h-32 w-full flex items-center justify-center text-5xl">🎭</div>'}</div>
          <div class="text-white font-extrabold text-lg leading-tight">${escapeHtml(x.title || '')}</div>
          <div class="flex items-center gap-2"><span class="text-2xl font-extrabold text-fuchsia-300">${baht(x.price)}</span><span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/10 text-white">${escapeHtml(COND[x.cond] || '')}</span><span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/10 text-white">${escapeHtml((CATS.find(c => c[0] === x.cat) || [0, ''])[1])}</span>${x.status === 'sold' ? '<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white">ขายแล้ว</span>' : ''}</div>
          <div class="text-sm text-slate-200 whitespace-pre-wrap">${escapeHtml(x.text || '')}</div>
          <div class="text-[11px] text-fuchsia-100/70">ผู้ขาย: <b class="text-white">${escapeHtml(x.sellerName || '')}</b> • ${new Date(x.ts || 0).toLocaleDateString('th-TH')}</div>
          <div class="grid grid-cols-2 gap-2">${mine ? `<button data-cpa="sold" class="h-10 rounded-xl bg-emerald-500/25 border border-emerald-400/40 text-emerald-100 text-xs font-bold">${x.status === 'sold' ? '↩️ เปิดขายอีกครั้ง' : '✅ ขายแล้ว'}</button><button data-cpa="del" class="h-10 rounded-xl bg-rose-500/25 border border-rose-400/40 text-rose-100 text-xs font-bold">🗑 ลบประกาศ</button>` : `<button data-cpa="seller" class="h-10 rounded-xl bg-gradient-to-r from-fuchsia-500 to-rose-500 text-white text-xs font-bold">👤 ดูโปรไฟล์/ทักผู้ขาย</button><button data-cpa="rep" class="h-10 rounded-xl bg-white/10 border border-white/15 text-amber-200 text-xs font-bold">🚩 รายงาน</button>`}</div>
          <button data-cpa="x" class="w-full h-9 rounded-xl bg-white/10 text-white text-xs">ปิด</button></div>`;
        document.body.appendChild(d);
        d.addEventListener('click', async (e) => {
          if (e.target === d) { d.remove(); return; } const im = e.target.closest('[data-cpimg]'); if (im) { openPhotoLightbox(im.dataset.cpimg); return; }
          const a = e.target.closest('[data-cpa]'); if (!a) return; const k = a.dataset.cpa; const c = C();
          try {
            if (k === 'x') d.remove();
            else if (k === 'sold') { await c.db.collection('market').doc(x.id).update({ status: x.status === 'sold' ? 'open' : 'sold' }); d.remove(); }
            else if (k === 'del') { if (!await yukoConfirm('ลบประกาศนี้? (รูปจะถูกลบจาก Cloud ด้วย)', 'ลบ', true)) return;
              if (CLD_WORKER && (x.pids || []).length) { const tok = await c.user.getIdToken(); const r = await fetch(CLD_WORKER, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ op: 'market', id: x.id }) }); if (!r.ok) { showToast('ลบรูปไม่สำเร็จ ลองใหม่อีกครั้งค่ะ', 'warn'); return; } }
              await c.db.collection('market').doc(x.id).delete(); d.remove(); }
            else if (k === 'rep') { d.remove(); window.openReport && window.openReport({ type: 'market', id: 'market/' + x.id, uid: x.sellerUid, label: 'ประกาศขาย "' + String(x.title || '').slice(0, 40) + '"' }); }
            else if (k === 'seller') { const u = await c.userByUid(x.sellerUid); if (u) { d.remove(); close(); openMemberProfile(u.id); } else showToast('เปิดโปรไฟล์ผู้ขายไม่ได้ค่ะ', 'warn'); }
          } catch (er) { showToast('ทำรายการไม่สำเร็จ: ' + ((er && er.code) || ''), 'warn'); }
        });
      }
      document.addEventListener('click', async (e) => {
        const t = e.target; if (!t.closest) return;
        if (t.closest('#btnOpenCosplay') || t.closest('#ldCosplayBtn')) { try { closeLeftDrawer(); } catch (er) {} open(); return; }
        if (!t.closest('#cosplayModal')) return;
        if (t.closest('#cpClose')) { close(); return; }
        if (t.closest('#cpPost')) { close(); switchTab('home'); const tag = $('feedComposerTag'); if (tag) tag.value = 'คอสเพลย์'; window.scrollTo({ top: 0, behavior: 'smooth' }); showToast('เลือกรูป + เขียนแคปชัน แล้วโพสต์ได้เลยค่ะ (แท็ก 🎭 ตั้งให้แล้ว)', 'info'); return; }
        let b = t.closest('[data-cptab]'); if (b) { CP.tab = b.dataset.cptab; draw(); return; }
        b = t.closest('[data-cpsort]'); if (b) { CP.sort = b.dataset.cpsort; drawGallery(); return; }
        b = t.closest('[data-cpcat]'); if (b) { CP.cat = b.dataset.cpcat; drawMarket(); return; }
        b = t.closest('[data-cprm]'); if (b) { CP.imgs.splice(Number(b.dataset.cprm), 1); thumbs(); return; }
        if (t.closest('#cpSubmit')) { submit(); return; }
        b = t.closest('[data-cpitem]'); if (b) { item(b.dataset.cpitem); return; }
        b = t.closest('[data-cpimg]'); if (b) { openPhotoLightbox(b.dataset.cpimg); return; }
      });
      document.addEventListener('input', (e) => { if (e.target && e.target.id === 'cpSearch') { CP.q = e.target.value; const pos = e.target.selectionStart; drawMarket(); const n = $('cpSearch'); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (er) {} } } });
      document.addEventListener('change', async (e) => {
        if (!e.target || e.target.id !== 'cpFile') return;
        for (const f of [...e.target.files]) { if (CP.imgs.length >= 3) break; try { const c = await compressImageToMedia(f, 1280, 0.8); CP.imgs.push({ dataUrl: c.dataUrl, blob: c.blob }); } catch (er) { showToast('อ่านรูปไม่สำเร็จค่ะ', 'warn'); } }
        e.target.value = ''; thumbs();
      });
    })();

    // v2.65.0 Facebook-style Left Side Menu Drawer + Swipe Gestures
"""
rep("    // v2.65.0 Facebook-style Left Side Menu Drawer + Swipe Gestures\n", JS)
open(path, 'w', encoding='utf-8').write(s)
