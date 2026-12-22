/* v2.543 รีเฟรชเฉพาะ Story: ปิดตัวดู / กลับหน้าแรก / กลับเข้าแอป / ปุ่ม 🔄 → ดึงของใหม่จาก Cloud ทันที (ไม่รอสำเนาแคช) */
(function () {
  if (window.__rwStFresh) return; window.__rwStFresh = 1;
  var at = 0, busy = false;
  async function refresh(force) {
    var C = window.YukoCloud; if (!C || !C.user || !C.db || !C.pullStories || busy || Date.now() - at < (force ? 4000 : 30000)) return 0;
    busy = true; at = Date.now(); var b = document.getElementById('storiesNotesCarousel'); if (b) b.style.opacity = '.65';
    var n = 0; try { n = await C.pullStories(); } catch (e) {}
    busy = false; if (b) b.style.opacity = '';
    if (n && typeof showToast === 'function') showToast('✨ มี Story ใหม่', 'info');
    return n;
  }
  window.rwStoryRefresh = refresh;
  var was = {};
  function watch(id, onShow, onHide) {
    var el = document.getElementById(id); if (!el) return; was[id] = !el.classList.contains('hidden');
    new MutationObserver(function () { var v = !el.classList.contains('hidden'); if (v === was[id]) return; was[id] = v; if (v && onShow) refresh(false); if (!v && onHide) refresh(false); }).observe(el, { attributes: true, attributeFilter: ['class'] });
  }
  watch('storyViewerModal', false, true); watch('tab-home', true, false);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) refresh(false); });
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#btnSnRefresh')) refresh(true); }, true);
})();
