"""v2.88.0 — หน้าเมนูรวม (การ์ดทางลัด + ค้นหา + หมวดพับได้ + รายชื่อแชทด้านขวาบน iPad/คอม) — python3 tools/patch_v2_88.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

def card(key, icon, label, sub, color, extra=''):
    return f'''            <button type="button" data-menu-go="{key}" data-menu-label="{label} {sub}" class="menu-card {extra} min-h-[76px] p-3.5 rounded-2xl bg-[#242526] hover:bg-[#3a3b3c] active:scale-[0.98] border border-white/10 text-left flex flex-col justify-between gap-2 transition">
              <i data-lucide="{icon}" class="w-6 h-6 {color}"></i>
              <span class="block"><span class="block text-sm font-semibold text-white leading-tight">{label}</span><span class="block text-[11px] text-slate-400 leading-tight mt-0.5">{sub}</span></span>
            </button>
'''
def row(key, icon, label):
    return f'''              <button type="button" data-menu-go="{key}" data-menu-label="{label}" class="menu-card w-full flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/5 text-left text-sm text-slate-100 transition"><i data-lucide="{icon}" class="w-5 h-5 text-slate-300 shrink-0"></i>{label}</button>
'''
CARDS = ''.join([
    card('friends', 'users', 'เพื่อน', 'ค้นหา / คำขอเป็นเพื่อน', 'text-sky-400'),
    card('qr', 'qr-code', 'QR เพิ่มเพื่อน', 'สแกนครั้งเดียวเป็นเพื่อนกัน', 'text-emerald-400'),
    card('dm', 'messages-square', 'แชทเพื่อน', 'คุยกับเพื่อนในแอป', 'text-violet-400'),
    card('ai', 'sparkles', 'ยูโกะ AI', 'ผู้ช่วยส่วนตัว', 'text-pink-400'),
    card('live', 'radio', 'ไลฟ์สด', 'ออกอากาศในแอปทันที', 'text-rose-400'),
    card('story', 'circle-plus', 'สร้างสตอรี่', 'รูป / วิดีโอ 24 ชม.', 'text-amber-400'),
    card('album', 'images', 'อัลบั้มรูป', 'สร้างอัลบั้มใหม่', 'text-cyan-400'),
    card('saved', 'bookmark', 'ที่บันทึกไว้', 'โพสต์ที่เก็บไว้', 'text-fuchsia-400'),
    card('memory', 'brain', 'ความจำ', 'สิ่งที่ยูโกะจำได้', 'text-sky-300'),
    card('tasks', 'layout-grid', 'งานและฟีเจอร์', 'รายการสิ่งที่ต้องทำ', 'text-lime-400'),
    card('invite', 'user-plus', 'ชวนเพื่อน', 'ส่งลิงก์สมัคร', 'text-teal-400'),
    card('admin', 'shield-check', 'จัดการผู้ใช้', 'บทบาทและสิทธิ์', 'text-amber-300', 'hidden'),
])
HELP = ''.join([row('feedback', 'bug', 'แจ้งปัญหา / เสนอฟีเจอร์'), row('changelog', 'history', 'ประวัติการอัปเดต'), row('checkupdate', 'refresh-cw', 'เช็กเวอร์ชันใหม่'), row('install', 'smartphone', 'ติดตั้งเป็นแอปบนหน้าจอโฮม')])
SETT = ''.join([row('settings', 'settings', 'การตั้งค่า (ชื่อ รูป เสียง ยูโกะ)'), row('notifications', 'bell', 'การแจ้งเตือน'), row('terms', 'file-text', 'ข้อกำหนดและความเป็นส่วนตัว')])

MENU = f'''      <!-- v2.88.0 หน้าเมนูรวม -->
      <section id="tab-menu" class="tab-panel hidden max-w-6xl w-full mx-auto p-4 safe-x sm:p-6 pb-28 lg:pb-12">
        <div class="flex items-center justify-between mb-3"><h2 class="text-2xl font-extrabold text-white">เมนู</h2></div>
        <div class="md:grid md:grid-cols-[minmax(0,1fr)_280px] md:gap-5">
          <div class="space-y-3 min-w-0">
            <div class="flex flex-col sm:flex-row gap-2">
              <button type="button" id="menuProfileCard" class="flex-1 min-w-0 flex items-center gap-3 p-3 rounded-2xl bg-[#242526] hover:bg-[#3a3b3c] border border-white/10 text-left transition">
                <img id="menuProfileAvatar" src="" alt="" class="w-11 h-11 rounded-full object-cover bg-slate-800 shrink-0">
                <span class="min-w-0"><span id="menuProfileName" class="block text-base font-bold text-white truncate">ผู้เยี่ยมชม</span><span id="menuProfileSub" class="block text-[11px] text-slate-400 truncate">ดูโปรไฟล์ของคุณ</span></span>
              </button>
              <label class="sm:w-64 flex items-center gap-2 px-3 h-12 rounded-2xl bg-[#3a3b3c] text-slate-300"><i data-lucide="search" class="w-4 h-4 shrink-0"></i><input id="menuSearch" type="search" autocomplete="off" placeholder="ค้นหาเมนู" class="flex-1 min-w-0 bg-transparent outline-none text-base text-white placeholder:text-slate-400"></label>
            </div>
            <div id="menuCardGrid" class="grid grid-cols-2 lg:grid-cols-3 gap-2.5">
{CARDS}            </div>
            <p id="menuNoResult" class="hidden text-center text-sm text-slate-400 py-4">ไม่พบเมนูที่ค้นหา</p>
            <details class="menu-group rounded-2xl bg-[#242526] border border-white/10 px-2"><summary class="flex items-center gap-3 px-2 py-3.5 cursor-pointer text-sm font-semibold text-white list-none"><i data-lucide="circle-help" class="w-5 h-5 text-slate-300"></i><span class="flex-1">ความช่วยเหลือและการสนับสนุน</span><i data-lucide="chevron-down" class="w-4 h-4 text-slate-400"></i></summary><div class="pb-2">
{HELP}            </div></details>
            <details class="menu-group rounded-2xl bg-[#242526] border border-white/10 px-2"><summary class="flex items-center gap-3 px-2 py-3.5 cursor-pointer text-sm font-semibold text-white list-none"><i data-lucide="settings" class="w-5 h-5 text-slate-300"></i><span class="flex-1">การตั้งค่าและความเป็นส่วนตัว</span><i data-lucide="chevron-down" class="w-4 h-4 text-slate-400"></i></summary><div class="pb-2">
{SETT}            </div></details>
            <button type="button" id="menuLogoutBtn" class="w-full h-12 rounded-2xl bg-[#3a3b3c] hover:bg-[#4e4f50] text-white text-sm font-semibold transition">ออกจากระบบ</button>
            <button type="button" id="menuLoginBtn" class="hidden w-full h-12 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold transition">เข้าสู่ระบบ / สมัครสมาชิก</button>
            <p id="menuVersionLabel" class="text-center text-[11px] text-slate-500 pt-1"></p>
          </div>
          <aside class="hidden md:block">
            <div class="sticky top-4 rounded-2xl bg-[#242526] border border-white/10 p-3">
              <div class="flex items-center justify-between mb-2"><h3 class="text-base font-bold text-white">แชท</h3><button type="button" data-menu-go="dm" class="w-8 h-8 rounded-full hover:bg-white/10 text-slate-300 flex items-center justify-center" title="เปิดแชท"><i data-lucide="square-pen" class="w-4 h-4"></i></button></div>
              <input id="menuChatSearch" type="search" autocomplete="off" placeholder="ค้นหาเพื่อน" class="w-full h-10 px-3 mb-2 rounded-full bg-[#3a3b3c] outline-none text-base text-white placeholder:text-slate-400">
              <div id="menuChatList" class="space-y-0.5 max-h-[65vh] overflow-y-auto"></div>
            </div>
          </aside>
        </div>
      </section>

      <section id="tab-notifications" '''
rep('''      <section id="tab-notifications" ''', MENU)

# แถบล่าง: ปุ่ม "งาน" → "เมนู" (งานยังเข้าได้จากการ์ดในเมนู)
rep('''      <button data-tab="tasks" class="nav-btn touch-target flex flex-col items-center justify-center py-2 text-slate-300" title="งาน &amp; ฟีเจอร์">
        <i data-lucide="layout-grid" class="w-5 h-5"></i>
      </button>''', '''      <button data-tab="menu" class="nav-btn touch-target flex flex-col items-center justify-center py-2 text-slate-300" title="เมนู">
        <i data-lucide="menu" class="w-5 h-5"></i>
      </button>''')
# แถบซ้ายบนคอม
rep('''          <span>Home</span>
        </button>''', '''          <span>Home</span>
        </button>
        <button data-tab="menu" class="nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border border-transparent text-sm text-slate-300 hover:bg-slate-800/70 transition">
          <i data-lucide="menu" class="w-4 h-4 shrink-0"></i>
          <span>เมนู</span>
        </button>''')
rep("""      if (tabName === 'home') renderHomeHub();""", """      if (tabName === 'home') renderHomeHub();
      if (tabName === 'menu' && typeof renderMenuHub === 'function') renderMenuHub(); // v2.88.0""")

# JS
rep("""    // Settings 2-column Facebook Menu Shortcuts""", r"""    // v2.88.0 หน้าเมนูรวม
    function renderMenuHub() {
      const cu = (state.users || []).find(x => x.id === state.currentUserId);
      const nm = cu ? (cu.displayName || cu.username) : 'ผู้เยี่ยมชม';
      const av = (cu && (cu.avatar || (state.settings && state.settings.userAvatar))) || makeInitialsAvatar(nm);
      const set = (id, fn) => { const el = document.getElementById(id); if (el) fn(el); };
      set('menuProfileAvatar', el => { el.src = av; });
      set('menuProfileName', el => { el.textContent = nm; });
      set('menuProfileSub', el => { el.textContent = cu ? `@${cu.username} • ดูโปรไฟล์ของคุณ` : 'แตะเพื่อเข้าสู่ระบบ'; });
      set('menuLogoutBtn', el => el.classList.toggle('hidden', !cu));
      set('menuLoginBtn', el => el.classList.toggle('hidden', !!cu));
      set('menuVersionLabel', el => { el.textContent = `Yuko OS v${APP_VERSION}`; });
      const C = window.YukoCloud;
      const isAdmin = Boolean(cu && ((cu.perms && cu.perms.isAdmin) || cu.role === 'admin' || (C && ['owner', 'admin', 'moderator'].includes(C.myRole))));
      document.querySelector('[data-menu-go="admin"]')?.classList.toggle('hidden', !isAdmin);
      renderMenuChatList();
    }

    function renderMenuChatList() {
      const box = document.getElementById('menuChatList');
      if (!box) return;
      const cu = (state.users || []).find(x => x.id === state.currentUserId);
      if (!cu) { box.innerHTML = '<p class="text-xs text-slate-400 px-2 py-3">เข้าสู่ระบบเพื่อแชทกับเพื่อน</p>'; return; }
      const q = String(document.getElementById('menuChatSearch')?.value || '').trim().toLowerCase();
      const friends = (Array.isArray(cu.friends) ? cu.friends : []).map(id => (state.users || []).find(x => x.id === id)).filter(Boolean)
        .filter(f => !q || String(f.displayName || '').toLowerCase().includes(q) || String(f.username || '').toLowerCase().includes(q));
      if (!friends.length) { box.innerHTML = `<p class="text-xs text-slate-400 px-2 py-3">${q ? 'ไม่พบเพื่อน' : 'ยังไม่มีเพื่อน — สแกน QR เพื่อเพิ่มเพื่อนได้เลย'}</p>`; return; }
      box.innerHTML = friends.map(f => `<button type="button" data-menu-chat="${escapeHtml(f.id)}" class="w-full flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-white/5 text-left"><img src="${escapeHtml(f.avatar || makeInitialsAvatar(f.displayName || f.username))}" alt="" class="w-9 h-9 rounded-full object-cover shrink-0"><span class="text-sm text-white truncate">${escapeHtml(f.displayName || f.username)}</span></button>`).join('');
    }

    function runMenuAction(k) {
      const click = (id) => document.getElementById(id)?.click();
      const needLogin = ['friends', 'qr', 'dm', 'live', 'story', 'album', 'saved', 'invite'];
      if (needLogin.includes(k) && !state.currentUserId) { if (typeof openAuthModal === 'function') openAuthModal(); return; }
      if (k === 'friends') { if (typeof openAllMembersModal === 'function') openAllMembersModal(); else click('btnPymkSeeAll'); }
      else if (k === 'qr') openQrFriendModal('myqr');
      else if (k === 'dm') switchTab('friends-chat');
      else if (k === 'ai') switchTab('chat');
      else if (k === 'live') click('btnOpenLiveStream');
      else if (k === 'story') click('btnOpenCreateStory');
      else if (k === 'album') click('btnOpenCreateAlbum');
      else if (k === 'saved') { switchTab('home'); document.querySelector('[data-feed-filter="saved"]')?.click(); }
      else if (k === 'memory') switchTab('memory');
      else if (k === 'tasks') switchTab('tasks');
      else if (k === 'invite') click('btnOpenInviteModal');
      else if (k === 'admin') {
        const C = window.YukoCloud;
        if (C && C.openAdminPanel && ['owner', 'admin', 'moderator'].includes(C.myRole)) C.openAdminPanel(); else switchTab('users');
      }
      else if (k === 'feedback') click('btnOpenFeedbackModal');
      else if (k === 'changelog') { if (typeof openChangelogModal === 'function') openChangelogModal(); }
      else if (k === 'checkupdate') checkForNewVersion(true);
      else if (k === 'install') click('btnShowInstallTip');
      else if (k === 'settings') switchTab('settings');
      else if (k === 'notifications') switchTab('notifications');
      else if (k === 'terms') click('btnOpenTermsFromSettings');
    }

    document.getElementById('tab-menu')?.addEventListener('click', (ev) => {
      const t = ev.target && ev.target.closest ? ev.target : null;
      if (!t) return;
      const go = t.closest('[data-menu-go]');
      if (go) { runMenuAction(go.dataset.menuGo); return; }
      const ch = t.closest('[data-menu-chat]');
      if (ch) { switchTab('friends-chat'); if (typeof openPrivateChat === 'function') openPrivateChat(ch.dataset.menuChat); }
    });
    document.getElementById('menuProfileCard')?.addEventListener('click', () => {
      if (!state.currentUserId) { if (typeof openAuthModal === 'function') openAuthModal(); return; }
      switchTab('profile');
    });
    document.getElementById('menuLoginBtn')?.addEventListener('click', () => { if (typeof openAuthModal === 'function') openAuthModal(); });
    document.getElementById('menuLogoutBtn')?.addEventListener('click', () => {
      if (window.confirm('ออกจากระบบใช่ไหมคะ?')) performUserLogout();
    });
    document.getElementById('menuChatSearch')?.addEventListener('input', renderMenuChatList);
    document.getElementById('menuSearch')?.addEventListener('input', () => {
      const q = String(document.getElementById('menuSearch').value || '').trim().toLowerCase();
      let shown = 0;
      document.querySelectorAll('#tab-menu .menu-card').forEach(el => {
        if (el.dataset.menuGo === 'admin' && el.dataset.adminHidden === undefined) el.dataset.adminHidden = el.classList.contains('hidden') ? '1' : '0';
        const match = !q || String(el.dataset.menuLabel || '').toLowerCase().includes(q);
        const adminOff = el.dataset.menuGo === 'admin' && el.dataset.adminHidden === '1';
        el.classList.toggle('hidden', !match || adminOff);
        if (match && !adminOff) shown++;
      });
      document.querySelectorAll('#tab-menu details.menu-group').forEach(d => { if (q) d.open = true; });
      document.getElementById('menuNoResult')?.classList.toggle('hidden', shown > 0);
    });
    window.addEventListener('yukocloud:role', () => { if (getCurrentTabName && getCurrentTabName() === 'menu') renderMenuHub(); });

    // Settings 2-column Facebook Menu Shortcuts""")

rep("""    const APP_VERSION = '2.87.0';""", """    const APP_VERSION = '2.88.0';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.88.0', date: '2026-12-19', items: ['หน้า "เมนู" ใหม่ (ปุ่ม ☰ แถบล่าง): โปรไฟล์ + ค้นหาเมนู + การ์ดทางลัด เพื่อน / QR / แชท / ยูโกะ AI / ไลฟ์สด / สตอรี่ / อัลบั้ม / ที่บันทึกไว้ / ความจำ / งาน / ชวนเพื่อน / จัดการผู้ใช้ (แอดมิน)', 'หมวดพับได้: ความช่วยเหลือ (แจ้งปัญหา ประวัติอัปเดต เช็กเวอร์ชัน ติดตั้งแอป) และการตั้งค่าและความเป็นส่วนตัว + ปุ่มออกจากระบบ', 'บน iPad และคอม มีรายชื่อแชทเพื่อนด้านขวา แตะเพื่อคุยได้ทันที'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.88.0')
