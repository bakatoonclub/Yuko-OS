"""v2.115.0 — ไทม์ไลน์โปรไฟล์ตัวเอง ใช้การ์ดโพสต์แบบเดียวกับฟีด (รีแอค/คอมเมนต์/แชร์/ลบพร้อมยืนยัน)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.114.0';", "const APP_VERSION = '2.115.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.115.0', date: '2026-12-20', items: ['ไทม์ไลน์ในหน้าโปรไฟล์ตัวเอง: เปลี่ยนเป็นการ์ดโพสต์แบบเดียวกับฟีด — ชื่อ+รูป+เวลา+ความเป็นส่วนตัว, รีแอค, คอมเมนต์ (รวมสติกเกอร์/รูป), แชร์, บันทึก และลบโพสต์ (มีหน้าต่างยืนยันก่อนลบ) • โหลดเพิ่มเมื่อโพสต์เยอะ'] },\n")
# impl parametrized
rep("    function _renderFeedPostsImpl() {\n      ensureFeedPosts();\n      updateFeedDriveBadge();\n      const box = document.getElementById('feedPostsList');",
    "    function _renderFeedPostsImpl(opt) {\n      opt = opt || {};\n      ensureFeedPosts();\n      updateFeedDriveBadge();\n      const box = opt.box || document.getElementById('feedPostsList');")
rep("      const filteredPosts = state.feedPosts.filter(p => {\n        if (!canViewerSeePost(p, cu)) return false;",
    "      const filteredPosts = state.feedPosts.filter(p => {\n        if (opt.mine) return Boolean(cu && (p.authorId === cu.id || p.authorHandle === cu.username));\n        if (!canViewerSeePost(p, cu)) return false;")
rep("      const rankedAll = sortFeedByAffinity(filteredPosts, cu);\n      const rankedPosts = rankedAll.slice(0, window.__feedVisible || 12);",
    "      const rankedAll = opt.mine ? filteredPosts.slice().sort((a, b) => (b.ts || 0) - (a.ts || 0)) : sortFeedByAffinity(filteredPosts, cu);\n      const rankedPosts = rankedAll.slice(0, opt.mine ? (window.__pfVisible || 10) : (window.__feedVisible || 12));")
rep("        box.innerHTML = '<div class=\"glass rounded-2xl p-6 text-center text-xs text-slate-400\">ยังไม่มีโพสต์ในหมวดนี้ค่ะ</div>';",
    "        box.innerHTML = opt.mine ? '<div class=\"glass rounded-2xl p-4 text-xs text-slate-400 text-center\">ยังไม่มีโพสต์บนไทม์ไลน์ของคุณ — ลองพิมพ์โพสต์ด้านบนได้เลยค่ะ</div>' : '<div class=\"glass rounded-2xl p-6 text-center text-xs text-slate-400\">ยังไม่มีโพสต์ในหมวดนี้ค่ะ</div>';")
rep("      const __inlinePymkHtml = buildInlinePymkCardHtml();", "      const __inlinePymkHtml = opt.mine ? '' : buildInlinePymkCardHtml();")
rep("      if (feedHasMore) {\n        box.insertAdjacentHTML('beforeend', '<div id=\"feedLoadMoreWrap\"",
    "      if (feedHasMore && opt.mine) {\n        box.insertAdjacentHTML('beforeend', '<div class=\"text-center py-3\"><button type=\"button\" data-pf-more class=\"px-4 py-2 rounded-full bg-[#3a3b3c] hover:bg-[#4e4f50] text-slate-100 text-xs font-bold\">ดูโพสต์เพิ่มเติม</button></div>');\n        box.querySelector('[data-pf-more]')?.addEventListener('click', () => { window.__pfVisible = (window.__pfVisible || 10) + 10; renderMyTimelinePosts(true); });\n      } else if (feedHasMore) {\n        box.insertAdjacentHTML('beforeend', '<div id=\"feedLoadMoreWrap\"")
rep("document.getElementById('stk_bar_' + btn.dataset.toggleStk)?.classList", "box.querySelector('[id=\"stk_bar_' + btn.dataset.toggleStk + '\"]')?.classList")
rep("document.getElementById('cimg_in_' + btn.dataset.pickCimg)?.click()", "box.querySelector('[id=\"cimg_in_' + btn.dataset.pickCimg + '\"]')?.click()")
rep("const inp = document.getElementById('cmt_in_' + pid);", "const inp = box.querySelector('[id=\"cmt_in_' + pid + '\"]');")
# renderFeedPosts: keep typed comments in both lists, also redraw own timeline
rep("document.querySelectorAll('#feedPostsList input[id^=\"cmt_in_\"]').forEach(el => { if (el.value) __keep[el.id] = el.value; });",
    "document.querySelectorAll('#feedPostsList input[id^=\"cmt_in_\"], #pfTimelinePosts input[id^=\"cmt_in_\"]').forEach(el => { if (el.value) __keep[el.id] = el.value; });")
rep("        try { _renderFeedPostsImpl(); }\n", "        try { _renderFeedPostsImpl(); const __pt = document.getElementById('tab-profile'); if (__pt && !__pt.classList.contains('hidden')) renderMyTimelinePosts(); }\n")
# replace old timeline block
a = s.index("      const tBox = document.getElementById('pfTimelinePosts');\n      if (tBox) {")
b = s.index("      // Photo Gallery Grid")
s = s[:a] + "      renderMyTimelinePosts();\n\n" + s[b:]
rep("    function renderProfileTimeline() {\n", """    function renderMyTimelinePosts(keepScroll) {
      const tBox = document.getElementById('pfTimelinePosts'); if (!tBox) return;
      const cu = (state.users || []).find(x => x.id === state.currentUserId);
      ensureFeedPosts();
      const mine = cu ? state.feedPosts.filter(p => p.authorId === cu.id || p.authorHandle === cu.username) : [];
      const st = document.getElementById('pfStatPosts'); if (st) st.textContent = mine.length;
      const sp = document.getElementById('pfStatPhotos'); if (sp) sp.textContent = mine.filter(p => p.media && p.media.type === 'image' && p.media.src).length;
      _renderFeedPostsImpl({ box: tBox, mine: true });
    }
    function renderProfileTimeline() {
""")
open(path, 'w', encoding='utf-8').write(s)
