"""v2.83.0 patch — run: python3 tools/patch_v2_83.py index.html"""
import sys
path = sys.argv[1]
s = open(path, encoding='utf-8').read()

def rep(old, new):
    global s
    n = s.count(old)
    assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'
    s = s.replace(old, new)

# 1) Feed crash: getFriendshipStatus was never defined
rep("""    function ensureFriendArrays(u) {""",
"""    // v2.83.0 Fix: renderFeedPosts → buildInlinePymkCardHtml เรียกชื่อนี้ แต่ไม่เคยถูกสร้าง ทำให้ฟีดพังทั้งหน้า
    function getFriendshipStatus(otherId) {
      const cu = (state.users || []).find(x => x.id === state.currentUserId);
      return getFriendStatus(cu, otherId);
    }

    function ensureFriendArrays(u) {""")

# 2) Hide device-seeded owner placeholder (u_nakanochan never logged in on this device)
rep("""    function isLegacyOwnerPlaceholder(u) {
      return Boolean(u && u.id === 'u_bank' && String(u.username || '').toLowerCase() === 'bank' && !u.email);
    }""",
"""    function isLegacyOwnerPlaceholder(u) {
      if (!u) return false;
      if (u.id === 'u_bank' && String(u.username || '').toLowerCase() === 'bank' && !u.email) return true;
      // v2.83.0: บัญชี nakanochan ที่ระบบสร้างไว้ล่วงหน้าในเครื่องคนอื่น (ยังไม่เคยล็อกอินจริง/ยังไม่ได้เป็นเพื่อน) ไม่ต้องโชว์เป็น "พี่แบงค์"
      if (u.id === 'u_nakanochan' && !u.lastLoginAt && u.id !== state.currentUserId) {
        const cu = (state.users || []).find(x => x.id === state.currentUserId);
        const linked = (Array.isArray(u.friends) && u.friends.length) || (cu && Array.isArray(cu.friends) && cu.friends.includes(u.id));
        return !linked;
      }
      return false;
    }""")

# 2b) mark real logins
rep("""      const userObj = (state.users || []).find(u => u.id === targetUserId) || { id: targetUserId, username: targetUserId, displayName: targetUserId };
      if (!state.userSpaces[targetUserId]) {""",
"""      const userObj = (state.users || []).find(u => u.id === targetUserId) || { id: targetUserId, username: targetUserId, displayName: targetUserId };
      userObj.lastLoginAt = Date.now(); // v2.83.0 ใช้แยกบัญชีที่ล็อกอินจริงออกจากบัญชีที่ระบบสร้างไว้ล่วงหน้า
      if (!state.userSpaces[targetUserId]) {""")

# 3) Google login must NOT silently bind to whoever is currently logged in
rep("""    function linkOrLoginExternalAccount({ provider, providerId, email, name, avatar }) {""",
"""    function linkOrLoginExternalAccount({ provider, providerId, email, name, avatar, linkCurrent }) {""")
rep("""      // 2. Else match currently logged-in user (bind directly to active account!)
      if (!u && state.currentUserId) {
        u = state.users.find(x => x.id === state.currentUserId);
        if (u) mode = 'linked_current';
      }""",
"""      // 2. v2.83.0: ผูกเข้าบัญชีที่ล็อกอินอยู่ เฉพาะเมื่อกด "เชื่อม Google" ในหน้าตั้งค่า หรืออีเมลตรงกันเท่านั้น
      //    (เดิมผูกเสมอ → เพื่อนที่ล็อกอิน Google บนเครื่องที่ค้างบัญชีพี่แบงค์ จะกลายเป็นพี่แบงค์)
      if (!u && state.currentUserId) {
        const _cur = state.users.find(x => x.id === state.currentUserId);
        if (_cur && (linkCurrent === true || (_cur.email && String(_cur.email).toLowerCase() === normEmail))) {
          u = _cur;
          mode = 'linked_current';
        }
      }""")
rep("""    async function startGoogleAccountLogin() {""",
"""    async function startGoogleAccountLogin(linkCurrentOpt) {
      const __linkCurrent = linkCurrentOpt === true;""")
rep("""                avatar: prof.picture || ''
              });""",
"""                avatar: prof.picture || '',
                linkCurrent: __linkCurrent
              });""")
rep("""      if (typeof startGoogleAccountLogin === 'function') startGoogleAccountLogin();
    });""",
"""      if (typeof startGoogleAccountLogin === 'function') startGoogleAccountLogin(true);
    });""")

# 4) Guests must not see owner's private default memories
rep("""      let items = [...state.memories];
      if (cat !== 'all') items = items.filter(m => m.category === cat);""",
"""      const __isGuest = Boolean(state.loggedOut || !state.currentUserId);
      let items = __isGuest ? [] : [...state.memories]; // v2.83.0 ไม่โชว์ความจำส่วนตัวของเจ้าของให้ผู้เยี่ยมชม
      if (cat !== 'all') items = items.filter(m => m.category === cat);""")
rep("""      if (!items.length) {
        grid.innerHTML = `<div class="md:col-span-2 glass rounded-2xl p-8 text-center text-sm text-slate-400">ไม่พบความจำ""",
"""      if (__isGuest) {
        grid.innerHTML = `<div class="md:col-span-2 glass rounded-2xl p-8 text-center text-sm text-slate-400">เข้าสู่ระบบหรือสมัครสมาชิกเพื่อดูและสร้างความจำส่วนตัวของคุณค่ะ</div>`;
        return;
      }
      if (!items.length) {
        grid.innerHTML = `<div class="md:col-span-2 glass rounded-2xl p-8 text-center text-sm text-slate-400">ไม่พบความจำ""")

# 5) QR: the QR carries the person's latest name/avatar → update the local copy
rep("""        if (name && (!target.displayName || target.displayName === target.username)) target.displayName = name;
        if (bio && !target.bio) target.bio = bio;
        if (avUrl && /^https?:\\/\\//i.test(avUrl) && !target.avatar) target.avatar = avUrl;""",
"""        // v2.83.0: ชื่อใน QR คือชื่อล่าสุดของเจ้าของ QR เสมอ → อัปเดตสำเนาในเครื่องนี้ (เดิมค้างเป็น "พี่แบงค์")
        if (name && name !== target.displayName) {
          target.displayName = name;
          target.userCall = name;
          target.nameUpdatedAt = Date.now();
          target.lastNameChangeTs = Date.now();
          if (typeof savePermanentNameEntry === 'function') savePermanentNameEntry(target.id, name, name, target.nameUpdatedAt);
        }
        if (bio) target.bio = bio;
        if (avUrl && /^https?:\\/\\//i.test(avUrl)) target.avatar = avUrl;""")

# 6) About subtab → renderRelationshipUi (#pfSubtabAbout never existed)
rep("""    document.getElementById('pfSubtabAbout')?.addEventListener('click', renderRelationshipUi);""",
"""    document.querySelectorAll('[data-pf-subtab="about"]').forEach(b => b.addEventListener('click', () => setTimeout(renderRelationshipUi, 0)));""")

# version
rep("""    const APP_VERSION = '2.82.0';""", """    const APP_VERSION = '2.83.0';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.83.0', date: '2026-12-19', items: ['แก้ฟีดข่าวพังทั้งหน้าเมื่อล็อกอิน (เรียก getFriendshipStatus ที่ไม่มีอยู่จริง) — โพสต์รูป/อัลบั้ม/แชร์ไลฟ์กลับมาแสดงในฟีดแล้ว', 'แก้ชื่อ "พี่แบงค์" โผล่ในเครื่องคนอื่น: ซ่อนบัญชีเจ้าของที่ระบบสร้างไว้ล่วงหน้า (ยังไม่เคยล็อกอินจริง) จาก "คนที่คุณอาจรู้จัก"/รายชื่อ และสแกน QR จะอัปเดตชื่อ/รูปล่าสุดของเจ้าของ QR เสมอ', 'แก้ล็อกอินด้วย Google บนเครื่องที่ค้างบัญชีคนอื่น ถูกผูกเข้าบัญชีนั้น (กลายเป็นพี่แบงค์) → ตอนนี้ผูกเฉพาะเมื่อกด "เชื่อม Google" ในตั้งค่า หรืออีเมลตรงกัน', 'ผู้เยี่ยมชมที่ยังไม่ล็อกอินไม่เห็นความจำส่วนตัวของเจ้าของระบบแล้ว', 'แท็บ "เกี่ยวกับ" ในโปรไฟล์เรียก renderRelationshipUi() ถูกต้อง (เดิมผูกกับ #pfSubtabAbout ที่ไม่มีอยู่)'] },
""")

open(path, 'w', encoding='utf-8').write(s)
print('OK patched')
