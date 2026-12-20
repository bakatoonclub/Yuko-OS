"""v2.143.0 ยังไม่ล็อกอิน: ไม่โชว์โปรไฟล์/รูปค้าง/ปุ่มแจ้งเตือน เหลือปุ่มบังคับล็อกอิน"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.142.0';", "const APP_VERSION = '2.143.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.143.0', date: '2026-12-20', pub: ['ถ้ายังไม่ได้ล็อกอิน จะไม่แสดงรูป/โปรไฟล์ค้างของคนอื่นอีก และปุ่มโปรไฟล์จะเด้งหน้าเข้าสู่ระบบแทน'], items: ['โหมดผู้เยี่ยมชม (body.y-guest): ซ่อนปุ่มแจ้งเตือน, รูปโปรไฟล์ในแถบล่าง/เมนูเปลี่ยนเป็นไอคอนล็อกอิน', 'กดปุ่มโปรไฟล์/แจ้งเตือน (capture) → openAuthModal แทนเปิดหน้า', 'switchTab profile/notifications ถูกกันเมื่อไม่ได้ล็อกอิน'] },\n")
rep("<script>\n/* v2.138.0 บังคับติดตั้ง", """<style>
/* v2.143.0 โหมดผู้เยี่ยมชม */
body.y-guest [data-tab="notifications"], body.y-guest [data-menu-go="notifications"], body.y-guest #navNotifBadge { display: none !important; }
body.y-guest .fb-floating-nav { grid-template-columns: repeat(5, minmax(0, 1fr)) !important; }
body.y-guest [data-tab="profile"] .y-guest-login { display: flex; }
.y-guest-login { display: none; flex-direction: column; align-items: center; justify-content: center; font-size: 9px; font-weight: 800; color: #fff; line-height: 1.1; }
body.y-guest [data-tab="profile"] img#navProfileMiniAvatar { display: none !important; }
</style>
<script>
/* v2.143.0 ยังไม่ล็อกอิน = ไม่มีรูป/โปรไฟล์ใครค้าง */
(function () {
  var PH = "data:image/svg+xml;charset=utf-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" fill="#334155"/><circle cx="48" cy="38" r="16" fill="#94a3b8"/><path d="M16 88c4-20 20-28 32-28s28 8 32 28z" fill="#94a3b8"/></svg>');
  function isGuest() { try { return typeof getCurrentUser === 'function' && !getCurrentUser(); } catch (e) { return false; } }
  function ensureLoginBtnLabel() {
    document.querySelectorAll('[data-tab="profile"]').forEach(function (b) {
      if (!b.querySelector('.y-guest-login')) { var d = document.createElement('span'); d.className = 'y-guest-login'; d.innerHTML = '<span style="font-size:18px">🔑</span><span>เข้าสู่ระบบ</span>'; b.appendChild(d); }
    });
  }
  function sync() {
    var g = isGuest();
    document.body.classList.toggle('y-guest', g);
    if (!g) return;
    ensureLoginBtnLabel();
    ['navProfileMiniAvatar', 'menuProfileAvatar', 'pfTimelineAvatarImg', 'pmAvatarPreviewImg'].forEach(function (id) { var el = document.getElementById(id); if (el && el.tagName === 'IMG' && el.src !== PH) el.src = PH; });
    ['quickBarUserAvatarWrap', 'setUserAvatarPreview'].forEach(function (id) { var el = document.getElementById(id); if (el && el.querySelector('img')) el.innerHTML = '<i data-lucide="user-round" class="w-4 h-4 text-sky-300"></i>'; });
  }
  document.addEventListener('click', function (e) {
    if (!isGuest()) return;
    var t = e.target.closest && e.target.closest('[data-tab="profile"],[data-tab="notifications"],[data-menu-go="profile"],[data-menu-go="notifications"]');
    if (!t) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (typeof openAuthModal === 'function') openAuthModal();
  }, true);
  var tries = 0;
  (function wrapSwitch() {
    if (typeof switchTab !== 'function') { if (tries++ < 40) setTimeout(wrapSwitch, 300); return; }
    if (switchTab.__guest) return;
    var o = switchTab;
    var w = function (tab) { if ((tab === 'profile' || tab === 'notifications') && isGuest()) { if (typeof openAuthModal === 'function') openAuthModal(); return; } return o.apply(this, arguments); };
    w.__guest = true;
    try { switchTab = w; } catch (e) {}
  })();
  setInterval(sync, 800); setTimeout(sync, 300);
})();
</script>
<script>
/* v2.138.0 บังคับติดตั้ง""")
open(path, 'w', encoding='utf-8').write(s)
