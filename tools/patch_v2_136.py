"""v2.136.0 ผู้ช่วยอัจฉริยะ (Orb กลางแถบล่าง): สั่งงานในแอปด้วยภาษาไทย + เรียนรู้จากการใช้งาน (เก็บในเครื่อง)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.135.0';", "const APP_VERSION = '2.136.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.136.0', date: '2026-12-20', pub: ['ผู้ช่วยอัจฉริยะ: ปุ่มวงกลมกลางแถบล่าง สั่งงานด้วยภาษาไทย (เปิดหน้า โพสต์ ส่งข้อความ ตั้งโน้ต สรุปวันนี้) และเรียนรู้สิ่งที่คุณใช้บ่อย'], items: ['Orb #yukoOrb กลางแถบล่าง (nav เป็น 6 คอลัมน์) + #aiAssistModal • ตัวแปลคำสั่งไทยแบบ local (rule-based) → เรียกฟังก์ชันของแอปโดยตรง • การกระทำที่ส่งออกภายนอก (โพสต์/ส่งข้อความ/โน้ต) ต้องกดยืนยันก่อน • เรียนรู้: นับการใช้ฟีเจอร์/ชั่วโมงที่ใช้/เพื่อนที่คุยบ่อย + จำวลีใหม่ (alias) จากการที่ผู้ใช้กดไปหน้านั้นเอง — เก็บ localStorage yuko_ai_learn_v1_<uid> เท่านั้น ล้างได้ • ไม่ใช้ LLM ภายนอก'] },\n")
rep('<nav class="lg:hidden fb-floating-nav grid grid-cols-5 gap-0.5 items-center">', '<nav class="lg:hidden fb-floating-nav grid grid-cols-6 gap-0.5 items-center">')
rep("""      <button data-tab="menu" class="nav-btn touch-target flex flex-col items-center justify-center py-2 text-slate-300" title="เมนู">""", """      <button type="button" id="yukoOrb" class="relative flex items-center justify-center h-11" title="ผู้ช่วยอัจฉริยะ" aria-label="ผู้ช่วยอัจฉริยะ"><span class="orb-aura"></span><span class="orb"><span class="orb-in">✦</span></span></button>
      <button data-tab="menu" class="nav-btn touch-target flex flex-col items-center justify-center py-2 text-slate-300" title="เมนู">""")
rep("""  <div id="cloudAdminModal" class="hidden fixed inset-0 z-[9000]""", """  <div id="aiAssistModal" class="hidden fixed inset-0 z-[9150] bg-black/60 flex items-end justify-center">
    <div class="w-full max-w-lg h-[82dvh] flex flex-col rounded-t-3xl border border-white/15 overflow-hidden" style="background: radial-gradient(700px 320px at 20% -10%, rgba(168, 85, 247, .45), transparent 60%), radial-gradient(600px 300px at 100% 0%, rgba(56, 189, 248, .35), transparent 55%), #0e0a1c; padding-bottom: env(safe-area-inset-bottom, 0px)">
      <div class="shrink-0 flex items-center gap-3 px-4 pt-4 pb-2"><span class="orb orb-sm"><span class="orb-in">✦</span></span><div class="min-w-0 flex-1"><div class="text-white font-extrabold leading-tight">ผู้ช่วยยูโกะ</div><div id="aiSub" class="text-[11px] text-violet-200/80 truncate">สั่งงานด้วยภาษาไทย • เรียนรู้จากการใช้งานของคุณ</div></div><button type="button" id="aiMenuBtn" class="w-9 h-9 rounded-full bg-white/10 text-white">⚙️</button><button type="button" id="aiClose" class="w-9 h-9 rounded-full bg-white/10 text-white">✕</button></div>
      <div id="aiLog" class="flex-1 overflow-y-auto px-4 py-2 space-y-2"></div>
      <div id="aiChips" class="shrink-0 flex gap-1.5 overflow-x-auto no-scrollbar px-4 py-2"></div>
      <div class="shrink-0 flex items-center gap-2 px-3 pb-3"><button type="button" id="aiMic" class="w-11 h-11 rounded-full bg-white/10 text-white text-lg hidden">🎤</button><input id="aiInput" type="text" enterkeyhint="send" autocomplete="off" placeholder="พิมพ์สั่งงาน เช่น เปิดแชท / โพสต์ว่า สวัสดี" class="flex-1 min-w-0 h-11 rounded-2xl bg-white/10 border border-white/15 px-4 text-sm text-white outline-none"><button type="button" id="aiSend" class="h-11 px-4 rounded-2xl bg-gradient-to-r from-violet-500 to-sky-500 text-white font-bold text-sm">ส่ง</button></div>
    </div>
  </div>
  <div id="cloudAdminModal" class="hidden fixed inset-0 z-[9000]""")
rep("    /* v2.122.0 เมนูซ้ายลื่น + เด้งตอบสนอง */\n", """    /* v2.136.0 Orb ผู้ช่วย */
    .fb-floating-nav { overflow: visible !important; }
    #yukoOrb { -webkit-tap-highlight-color: transparent; }
    .orb { position: relative; width: 56px; height: 56px; border-radius: 50%; margin-top: -26px; display: inline-flex; align-items: center; justify-content: center; box-shadow: 0 10px 26px rgba(139, 92, 246, .6), 0 0 0 4px rgba(18, 12, 32, .95); }
    .orb::before { content: ''; position: absolute; inset: 0; border-radius: 50%; background: conic-gradient(from 0deg, #38bdf8, #a855f7, #f43f5e, #fbbf24, #38bdf8); animation: orbSpin 5s linear infinite; }
    .orb-in { position: relative; width: 46px; height: 46px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 22px; color: #fff; background: radial-gradient(circle at 32% 28%, #4c3a8a, #150d2b 70%); animation: orbBreath 3s ease-in-out infinite; text-shadow: 0 0 10px #c4b5fd; }
    .orb-aura { position: absolute; width: 78px; height: 78px; border-radius: 50%; top: -42px; background: radial-gradient(circle, rgba(167, 139, 250, .5), transparent 65%); animation: orbPulse 2.4s ease-in-out infinite; pointer-events: none; }
    .orb-sm { margin-top: 0; width: 44px; height: 44px; box-shadow: 0 6px 18px rgba(139, 92, 246, .5); } .orb-sm .orb-in { width: 36px; height: 36px; font-size: 18px; }
    #yukoOrb:active .orb { scale: .86; } #yukoOrb.orb-go .orb::after { content: ''; position: absolute; inset: 0; border-radius: 50%; border: 3px solid #c4b5fd; animation: orbRing .7s ease-out forwards; }
    @keyframes orbSpin { to { transform: rotate(360deg); } } @keyframes orbBreath { 0%, 100% { scale: 1; } 50% { scale: 1.07; } } @keyframes orbPulse { 0%, 100% { transform: scale(.85); opacity: .6; } 50% { transform: scale(1.15); opacity: 1; } } @keyframes orbRing { to { transform: scale(2.4); opacity: 0; } }
    html.yuko-low-spec .orb::before, html.yuko-low-spec .orb-aura { animation: none; }
    @media (prefers-reduced-motion: reduce) { .orb::before, .orb-in, .orb-aura { animation: none !important; } }
    .ai-b { max-width: 86%; padding: 9px 13px; border-radius: 18px; font-size: 13px; line-height: 1.5; white-space: pre-wrap; animation: yRise .35s cubic-bezier(.22, 1, .36, 1) both; }
    .ai-b.me { margin-left: auto; background: linear-gradient(135deg, #7c3aed, #0ea5e9); color: #fff; border-bottom-right-radius: 6px; }
    .ai-b.bot { background: rgba(255, 255, 255, .09); border: 1px solid rgba(255, 255, 255, .12); color: #f1f5f9; border-bottom-left-radius: 6px; }
    .ai-chip { padding: 7px 12px; border-radius: 9999px; font-size: 12px; font-weight: 700; white-space: nowrap; background: rgba(255, 255, 255, .08); border: 1px solid rgba(255, 255, 255, .16); color: #ddd6fe; }
    /* v2.122.0 เมนูซ้ายลื่น + เด้งตอบสนอง */
""")
JS = r"""    // ===== v2.136.0 ผู้ช่วยอัจฉริยะ (Orb) =====
    (function () {
      const $ = (id) => document.getElementById(id);
      const meU = () => (state.users || []).find(x => x.id === state.currentUserId) || null;
      const KEY = () => 'yuko_ai_learn_v1_' + (state.currentUserId || 'guest');
      const L = { d: null };
      function load() { if (L.d && L.k === KEY()) return L.d; L.k = KEY(); try { L.d = JSON.parse(localStorage.getItem(L.k) || '{}'); } catch (e) { L.d = {}; } L.d.f = L.d.f || {}; L.d.h = L.d.h || {}; L.d.peers = L.d.peers || {}; L.d.alias = L.d.alias || {}; L.d.cmds = L.d.cmds || 0; return L.d; }
      function save() { try { localStorage.setItem(L.k, JSON.stringify(L.d)); } catch (e) {} }
      let assistRun = false, unknown = null;
      function logUse(key) {
        const d = load(); const f = d.f[key] = d.f[key] || { n: 0, t: 0 }; f.n++; f.t = Date.now();
        const h = new Date().getHours(); d.h[h] = d.h[h] || {}; d.h[h][key] = (d.h[h][key] || 0) + 1; save();
        if (!assistRun && unknown && Date.now() - unknown.t < 40000 && FEAT[key] && !['home'].includes(key)) { d.alias[unknown.q] = key; unknown = null; save(); showToast('🧠 ผู้ช่วยจำแล้ว: ต่อไปพิมพ์ "' + Object.keys(d.alias).slice(-1)[0] + '" จะพาไป ' + FEAT[key].l + ' เอง', 'success'); }
      }
      const clk = (id) => () => { const b = $(id); if (b) b.click(); };
      const FEAT = {
        home: { l: '🏠 ฟีด', kw: ['ฟีด', 'หน้าแรก', 'ข่าว', 'home'], run: () => switchTab('home') },
        chats: { l: '💬 แชตเพื่อน', kw: ['แชท', 'แชต', 'ข้อความ', 'inbox'], run: () => switchTab('friends-chat') },
        profile: { l: '👤 โปรไฟล์ฉัน', kw: ['โปรไฟล์ฉัน', 'โปรไฟล์ของฉัน', 'โปรไฟล์', 'ไทม์ไลน์', 'หน้าฉัน'], run: () => switchTab('profile') },
        notifications: { l: '🔔 แจ้งเตือน', kw: ['แจ้งเตือน', 'กระดิ่ง', 'noti'], run: () => switchTab('notifications') },
        menu: { l: '☰ เมนู', kw: ['เมนู'], run: () => switchTab('menu') },
        settings: { l: '⚙️ ตั้งค่า', kw: ['ตั้งค่า', 'setting'], run: () => switchTab('settings') },
        groups: { l: '👥 กลุ่ม', kw: ['กลุ่ม'], run: clk('btnOpenGroups') },
        pages: { l: '📄 เพจ', kw: ['เพจ', 'page'], run: clk('btnOpenPages') },
        cosplay: { l: '🎭 คอสเพลย์/ตลาด', kw: ['คอสเพลย์', 'cosplay', 'ตลาด', 'ซื้อขาย', 'ขายของ', 'วิก', 'พร็อพ'], run: clk('btnOpenCosplay') },
        friends: { l: '🤝 เพื่อน/สมาชิก', kw: ['เพื่อน', 'สมาชิก'], run: () => openAllMembersModal('all') },
        qr: { l: '🔳 QR เพิ่มเพื่อน', kw: ['qr', 'คิวอาร์'], run: () => openQrFriendModal('myqr') },
        story: { l: '📸 ลง Story', kw: ['สตอรี่', 'สตอรี', 'story'], run: () => openStoryEditor() },
        note: { l: '💭 โน้ต', kw: ['โน้ต', 'note'], run: clk('btnOpenCreateNote') },
        update: { l: '⬆️ เช็กอัปเดต', kw: ['อัปเดต', 'เวอร์ชัน', 'update'], run: () => checkForNewVersion(true) },
        theme: { l: '🌗 สลับโหมดมืด/สว่าง', kw: ['โหมดมืด', 'โหมดสว่าง', 'ธีม', 'dark'], run: () => { const b = document.querySelector('[data-ld-action="darkmode"]'); if (b) b.click(); } },
        admin: { l: '👑 จัดการผู้ใช้', kw: ['แอดมิน', 'จัดการผู้ใช้', 'admin'], run: () => { const c = window.YukoCloud; if (c && c.openAdminPanel) c.openAdminPanel(); } }
      };
      // log การใช้งานจริงของผู้ใช้
      const TABKEY = { home: 'home', 'friends-chat': 'chats', profile: 'profile', notifications: 'notifications', menu: 'menu', settings: 'settings' };
      const _st = switchTab; switchTab = function (n) { try { if (TABKEY[n]) logUse(TABKEY[n]); } catch (e) {} return _st.apply(this, arguments); };
      const _opc = openPrivateChat; openPrivateChat = function (id) { try { const d = load(); d.peers[id] = (d.peers[id] || 0) + 1; save(); logUse('chats'); } catch (e) {} return _opc.apply(this, arguments); };
      document.addEventListener('click', (e) => { const t = e.target; if (!t.closest) return; const m = [['#btnOpenGroups', 'groups'], ['#btnOpenPages', 'pages'], ['#btnOpenCosplay,#ldCosplayBtn', 'cosplay'], ['#snAddStoryCard', 'story'], ['#btnOpenCreateNote,#btnPfNoteBubble', 'note']]; for (const [sel, k] of m) if (t.closest(sel)) { logUse(k); break; } }, true);

      // ---------- UI ----------
      function bot(html, extra) { const d = document.createElement('div'); d.className = 'ai-b bot'; d.innerHTML = html; if (extra) { const w = document.createElement('div'); w.className = 'flex gap-1.5 mt-2 flex-wrap'; extra.forEach(([lbl, fn]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'ai-chip'; b.textContent = lbl; b.onclick = () => { w.remove(); fn(); }; w.appendChild(b); }); d.appendChild(w); } $('aiLog').appendChild(d); $('aiLog').scrollTop = 1e6; return d; }
      function me(t) { const d = document.createElement('div'); d.className = 'ai-b me'; d.textContent = t; $('aiLog').appendChild(d); $('aiLog').scrollTop = 1e6; }
      function topFeats(n) {
        const d = load(); const h = new Date().getHours();
        return Object.entries(d.f).filter(([k]) => FEAT[k]).map(([k, v]) => { const age = (Date.now() - v.t) / 86400000; const hb = ((d.h[h] || {})[k] || 0) * 2; return [k, v.n * Math.exp(-age / 14) + hb]; }).sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]);
      }
      function peerNames(n) { const d = load(); return Object.entries(d.peers).sort((a, b) => b[1] - a[1]).slice(0, n).map(([id]) => (state.users || []).find(u => u.id === id)).filter(Boolean); }
      function chips() {
        const out = []; topFeats(3).forEach(k => out.push([FEAT[k].l, () => runFeat(k, true)]));
        peerNames(2).forEach(u => out.push(['💬 ' + (u.displayName || u.username), () => { close(); openPrivateChat(u.id); }]));
        ['home', 'chats', 'cosplay', 'notifications'].forEach(k => { if (out.length < 6 && !topFeats(3).includes(k)) out.push([FEAT[k].l, () => runFeat(k, true)]); });
        out.push(['📊 สรุปวันนี้', () => handle('สรุป')]); out.push(['❓ ทำอะไรได้บ้าง', () => handle('ช่วย')]);
        $('aiChips').innerHTML = ''; out.forEach(([l, fn]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'ai-chip'; b.textContent = l; b.onclick = () => { me(l.replace(/^\S+\s/, '')); fn(); }; $('aiChips').appendChild(b); });
      }
      function greet() {
        const cu = meU(); const h = new Date().getHours(); const g = h < 5 ? 'ดึกแล้วนะคะ' : h < 12 ? 'อรุณสวัสดิ์ค่ะ' : h < 17 ? 'สวัสดีตอนบ่ายค่ะ' : h < 21 ? 'สวัสดีตอนเย็นค่ะ' : 'ราตรีสวัสดิ์ค่ะ';
        const nm = cu ? (cu.displayName || cu.username) : 'ผู้มาเยือน'; const hints = [];
        try { const n = document.getElementById('navNotifBadge'); if (n && !n.classList.contains('hidden') && n.textContent) hints.push('🔔 มีแจ้งเตือนใหม่ ' + n.textContent + ' รายการ'); } catch (e) {}
        try { const d = (document.getElementById('dmUnreadBadge') || {}).textContent; if (d && d !== '0' && !document.getElementById('dmUnreadBadge').classList.contains('hidden')) hints.push('💬 มีข้อความแชตที่ยังไม่ได้อ่าน ' + d); } catch (e) {}
        try { const mine = (state.feedPosts || []).filter(p => cu && p.authorId === cu.id).sort((a, b) => (b.ts || 0) - (a.ts || 0))[0]; if (!mine || Date.now() - mine.ts > 3 * 86400000) hints.push('✍️ ผ่านมาหลายวันแล้วที่ยังไม่ได้โพสต์ ลองพิมพ์ "โพสต์ว่า ..." ดูไหมคะ'); } catch (e) {}
        const lr = load(); const learned = Object.keys(lr.f).length;
        bot(`${g} คุณ${escapeHtml(nm)} 💜\nสั่งงานได้เลยค่ะ เช่น <b>เปิดแชท</b>, <b>โพสต์ว่า สวัสดี</b>, <b>ส่งข้อความหา ชื่อเพื่อน ว่า ...</b>, <b>สรุปวันนี้</b>${hints.length ? '\n\n' + hints.join('\n') : ''}${learned ? '\n\n🧠 ฉันกำลังเรียนรู้สิ่งที่คุณใช้บ่อย — ปุ่มด้านล่างปรับตามเวลาและพฤติกรรมของคุณค่ะ' : ''}`);
      }
      function open() { try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} const o = $('yukoOrb'); if (o) { o.classList.add('orb-go'); setTimeout(() => o.classList.remove('orb-go'), 750); } $('aiAssistModal').classList.remove('hidden'); if (!$('aiLog').children.length) greet(); chips(); setTimeout(() => $('aiInput') && $('aiInput').focus(), 380); }
      function close() { $('aiAssistModal').classList.add('hidden'); }
      function runFeat(k, said) { const f = FEAT[k]; if (!f) return; assistRun = true; try { logUse(k); } catch (e) {} bot('ได้ค่ะ กำลังเปิด ' + f.l); setTimeout(() => { try { close(); f.run(); } catch (e) { showToast('เปิดไม่สำเร็จค่ะ', 'warn'); } assistRun = false; }, 380); }
      function findPeer(q) { q = String(q || '').trim().toLowerCase().replace(/^@/, ''); if (!q) return null; const cu = meU(); const pool = (cu && cu.friends ? cu.friends.map(id => (state.users || []).find(u => u.id === id)).filter(Boolean) : []).concat((state.users || []).filter(u => cu && u.id !== cu.id)); const m = (u) => [u.displayName, u.username].some(v => v && String(v).toLowerCase().includes(q)); return pool.find(u => (u.displayName || '').toLowerCase() === q || (u.username || '').toLowerCase() === q) || pool.find(m) || null; }
      function confirmAct(text, fn) { bot(text, [['✅ ยืนยัน', async () => { try { await fn(); } catch (e) { bot('ทำไม่สำเร็จค่ะ: ' + escapeHtml((e && e.message) || 'ผิดพลาด')); } }], ['ยกเลิก', () => bot('ยกเลิกแล้วค่ะ')]]); }
      function stats() {
        const cu = meU(); const posts = (state.feedPosts || []).filter(p => cu && p.authorId === cu.id); const today = posts.filter(p => Date.now() - p.ts < 86400000).length; const fr = cu && cu.friends ? cu.friends.length : 0; const d = load();
        const top = topFeats(3).map(k => FEAT[k].l).join(', ') || 'ยังไม่มีข้อมูล'; const stOn = (typeof getActiveStoriesList === 'function') ? getActiveStoriesList().length : 0;
        return `📊 สรุปของคุณ\n• โพสต์ทั้งหมด ${posts.length} (วันนี้ ${today})\n• เพื่อน ${fr} คน\n• Story ที่กำลังแสดงในแอป ${stOn}\n• ฟีเจอร์ที่คุณใช้บ่อย: ${top}\n• สั่งงานผ่านผู้ช่วยแล้ว ${d.cmds} ครั้ง`;
      }
      async function handle(raw) {
        const q0 = String(raw || '').trim(); if (!q0) return; const q = q0.toLowerCase().replace(/\s+/g, ' '); const d = load(); d.cmds++; save();
        if (d.alias[q] && FEAT[d.alias[q]]) { runFeat(d.alias[q]); return; }
        let m;
        if ((m = q0.match(/^(?:ลง)?โพสต์(?:ว่า)?\s*[:：]?\s*([\s\S]{1,2000})$/))) { const t = m[1].trim(); return confirmAct('จะโพสต์แบบ <b>สาธารณะ</b>:\n“' + escapeHtml(t) + '”', async () => { const i = $('feedComposerInput'), p = $('feedComposerPrivacy'); if (!i) throw new Error('ไม่พบช่องโพสต์'); i.value = t; if (p) p.value = 'public'; $('btnPublishFeedPost').click(); logUse('post'); bot('โพสต์แล้วค่ะ ✅'); setTimeout(() => { close(); switchTab('home'); }, 700); }); }
        if ((m = q0.match(/^(?:ตั้ง)?(?:โน้ต|note)(?:ว่า)?\s*[:：]?\s*(.{1,150})$/i)) && !/^(โน้ต|note)$/i.test(q0)) { const t = m[1].trim(); return confirmAct('จะตั้งโน้ต 24 ชม.:\n“' + escapeHtml(t) + '”', async () => { const cu = meU(); if (!cu) throw new Error('ยังไม่ได้เข้าสู่ระบบ'); ensureSocialExtras(); state.notes[cu.id] = { text: t, ts: Date.now(), expiresAt: Date.now() + 86400000 }; saveState(); renderStoriesAndNotes(); try { window.YukoCloud && window.YukoCloud.mirrorNote && window.YukoCloud.mirrorNote(); } catch (e) {} bot('ตั้งโน้ตแล้วค่ะ 💭'); }); }
        if ((m = q0.match(/^(?:ส่งข้อความ|ส่งแชท|ทัก|บอก|พิมพ์หา|แชทหา)\s*(?:หา|ถึง)?\s*(\S+)\s*(?:ว่า|:|：)\s*([\s\S]+)$/))) { const u = findPeer(m[1]); if (!u) { bot('ไม่พบ “' + escapeHtml(m[1]) + '” ในรายชื่อค่ะ'); return; } const t = m[2].trim(); return confirmAct('จะส่งถึง <b>' + escapeHtml(u.displayName || u.username) + '</b>:\n“' + escapeHtml(t) + '”', async () => { openPrivateChat(u.id); const inp = $('dmChatInput'); if (!inp) throw new Error('เปิดห้องแชตไม่ได้'); inp.value = t; await sendPrivateMessage(); bot('ส่งแล้วค่ะ ✅'); setTimeout(close, 600); }); }
        if ((m = q0.match(/^(?:เปิดแชท(?:กับ)?|แชทกับ|คุยกับ|ไปแชทกับ)\s*(.+)$/))) { const u = findPeer(m[1]); if (u) { bot('เปิดแชตกับ ' + escapeHtml(u.displayName || u.username) + ' ค่ะ'); setTimeout(() => { close(); openPrivateChat(u.id); }, 350); return; } }
        if ((m = q0.match(/^(?:ดูโปรไฟล์|โปรไฟล์ของ|เปิดโปรไฟล์|หา)\s*(.+)$/))) { const u = findPeer(m[1]); if (u) { bot('เปิดโปรไฟล์ ' + escapeHtml(u.displayName || u.username) + ' ค่ะ'); setTimeout(() => { close(); openMemberProfile(u.id); }, 350); return; } else if (!/โปรไฟล์ฉัน|ของฉัน/.test(q)) { bot('ไม่พบ “' + escapeHtml(m[1]) + '” ค่ะ'); return; } }
        if (/(สรุป|สถิติ|วันนี้ทำอะไร|รายงาน)/.test(q)) { bot(stats()); return; }
        if (/(ช่วย|ทำอะไรได้|help|วิธีใช้)/.test(q)) { bot('ฉันทำได้ค่ะ:\n• พาไปหน้าต่างๆ: เปิดฟีด / แชท / โปรไฟล์ / แจ้งเตือน / กลุ่ม / เพจ / คอสเพลย์ / ตั้งค่า\n• โพสต์ว่า ...\n• ตั้งโน้ต ...\n• ส่งข้อความหา <ชื่อเพื่อน> ว่า ...\n• เปิดแชทกับ <ชื่อ> / ดูโปรไฟล์ <ชื่อ>\n• สรุปวันนี้\n• สลับโหมดมืด/สว่าง, เช็กอัปเดต\n\n🧠 ถ้าฉันไม่เข้าใจคำไหน แล้วคุณกดไปหน้านั้นเอง ฉันจะจำคำนั้นไว้ให้ค่ะ'); return; }
        if (/^(สวัสดี|หวัดดี|hello|hi|ดี)/.test(q)) { greet(); return; }
        // นำทางด้วยคีย์เวิร์ด (เรียงยาวก่อน)
        const cand = []; Object.entries(FEAT).forEach(([k, f]) => f.kw.forEach(w => { if (q.includes(w.toLowerCase())) cand.push([w.length, k]); })); cand.sort((a, b) => b[0] - a[0]);
        if (cand.length && q.length <= 40) { runFeat(cand[0][1]); return; }
        unknown = { q, t: Date.now() };
        bot('ยังไม่เข้าใจคำว่า “' + escapeHtml(q0) + '” ค่ะ 🙈\nลองกดไปหน้าที่ต้องการด้วยตัวเองภายใน 40 วินาที ฉันจะจำคำนี้ไว้ให้ หรือเลือกจากปุ่มด้านล่างได้เลย');
      }
      function go() { const i = $('aiInput'); const t = i.value.trim(); if (!t) return; i.value = ''; me(t); handle(t); }
      document.addEventListener('click', (e) => {
        const t = e.target; if (!t.closest) return;
        if (t.closest('#yukoOrb')) { open(); return; }
        if (!t.closest('#aiAssistModal')) return;
        if (t.id === 'aiAssistModal' || t.closest('#aiClose')) { close(); return; }
        if (t.closest('#aiSend')) { go(); return; }
        if (t.closest('#aiMenuBtn')) { bot('🧠 ความจำของผู้ช่วย (อยู่ในเครื่องนี้เท่านั้น ไม่ส่งออก):\nฟีเจอร์ที่เรียนรู้ ' + Object.keys(load().f).length + ' อย่าง • คำที่จำไว้ ' + Object.keys(load().alias).length + ' คำ • เพื่อนที่คุยบ่อย ' + Object.keys(load().peers).length + ' คน', [['🗑 ล้างความจำทั้งหมด', () => { L.d = { f: {}, h: {}, peers: {}, alias: {}, cmds: 0 }; save(); chips(); bot('ล้างความจำแล้วค่ะ เริ่มเรียนรู้ใหม่ 🌱'); }], ['ปิด', () => {}]]); }
      });
      document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target && e.target.id === 'aiInput') { e.preventDefault(); go(); } });
      try { const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (SR) { const mic = $('aiMic'); mic.classList.remove('hidden'); mic.onclick = () => { try { const r = new SR(); r.lang = 'th-TH'; r.interimResults = false; mic.textContent = '🎙️'; r.onresult = (ev) => { $('aiInput').value = ev.results[0][0].transcript; go(); }; r.onend = () => { mic.textContent = '🎤'; }; r.onerror = () => { mic.textContent = '🎤'; }; r.start(); } catch (e) {} }; } } catch (e) {}
      window.yukoAssistant = { open, handle, learn: load };
    })();

    // v2.65.0 Facebook-style Left Side Menu Drawer + Swipe Gestures
"""
rep("    // v2.65.0 Facebook-style Left Side Menu Drawer + Swipe Gestures\n", JS)
open(path, 'w', encoding='utf-8').write(s)
