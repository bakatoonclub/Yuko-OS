from pathlib import Path
p=Path('index.html'); s=p.read_text()
def rep(a,b):
 global s
 assert s.count(a)==1, (a[:100],s.count(a))
 s=s.replace(a,b)
def block(a,b,new):
 global s
 assert s.count(a)==s.count(b)==1
 start=s.index(a); end=s.index(b,start)
 s=s[:start]+new+s[end:]
rep("const APP_VERSION = '2.424.0';", "const APP_VERSION = '2.425.0';")
rep('const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      { v: '2.425.0', date: '2026-12-22', pub: ['ฟีดใหม่พร้อมสตอรี่แนวตั้ง ปัดดูได้ โพสต์ใหม่ขึ้นก่อนและค้นพบโพสต์เก่า', 'ปรับภาพแนวตั้ง 4:5 ปุ่มคอมเมนต์ และชื่อเจ้าของโพสต์แชร์ที่กดดูโปรไฟล์ได้', 'แถบมือถือใหม่ Feed · Reels · ผู้ช่วย · แชท · แจ้งเตือน · โปรไฟล์'], dev: ['Shared renderer with visibility checks for Reels; stable fresh-first ranking; live story ribbons; responsive assistant grid'], items: [] },""")
# Exactly six navigation destinations; retain badges and existing click handlers.
start=s.index('    <!-- Mobile Floating Pill Bottom Navigation')
end=s.index('    </nav>',start)+len('    </nav>')
nav=s[start:end]
nav=nav.replace('grid-cols-6', 'grid-cols-6')
a=nav.index('      <button data-tab="chat"'); b=nav.index('      <button type="button" id="yukoOrb"',a)
nav=nav[:a]+nav[b:]
a=nav.index('      <button data-tab="menu"'); b=nav.index('      <button data-tab="notifications"',a)
nav=nav[:a]+nav[b:]
a=nav.index('      <button data-tab="friends-chat"'); b=nav.index('      <button type="button" id="yukoOrb"',a)
chat=nav[a:b]; nav=nav[:a]+nav[b:]
b=nav.index('      <button data-tab="notifications"'); nav=nav[:b]+chat+nav[b:]
reel='''      <button data-tab="reels" class="nav-btn touch-target" title="Reels" aria-label="Reels"><i data-lucide="clapperboard" class="w-5 h-5"></i><small>Reels</small></button>
'''
b=nav.index('      <button type="button" id="yukoOrb"'); nav=nav[:b]+reel+nav[b:]
nav=nav.replace('<i data-lucide="home" class="w-5 h-5"></i>', '<i data-lucide="home" class="w-5 h-5"></i><small>Feed</small>')
nav=nav.replace('<i data-lucide="messages-square" class="w-5 h-5"></i>', '<i data-lucide="messages-square" class="w-5 h-5"></i><small>แชท</small>')
nav=nav.replace('<i data-lucide="bell" class="w-5 h-5"></i>', '<i data-lucide="bell" class="w-5 h-5"></i><small>แจ้งเตือน</small>')
nav=nav.replace('alt="Me"', 'alt="โปรไฟล์ของฉัน"').replace('bg-slate-900" />','bg-slate-900" /><small>โปรไฟล์</small>')
nav=nav.replace('class="relative flex items-center justify-center h-11"','class="relative flex flex-col items-center justify-center h-14" aria-expanded="false"').replace('<span class="orb-in">✦</span></span></button>','<span class="orb-in">✦</span></span><small>ผู้ช่วย</small></button>')
s=s[:start]+nav+s[end:]
rep("      if (tabName === 'home') renderHomeHub();", """      document.querySelectorAll('#tab-reels video').forEach(v => v.pause());
      if (tabName === 'reels') renderReelsFeed();
      if (tabName === 'home') renderHomeHub();""")
rep('    // ---- Memory Modal ----', '''    function renderReelsFeed() {
      const box = document.getElementById('rwReelsList');
      if (box) _renderFeedPostsImpl({ box, reels: true });
    }

    // ---- Memory Modal ----''')
rep('        <!-- Stories & Notes Bar (Facebook / Messenger Style) -->', '        <!-- Stories & Notes Bar (Facebook / Messenger Style) -->')
rep('<span>สตอรี่ &amp; โน้ต (Stories &amp; Notes)</span>', '<span>สตอรี่</span>')
# A separate tab reuses post actions, authors, and access checks.
rep('  <!-- Modal: Add / Edit Memory -->', '''  <section id="tab-reels" class="tab-panel hidden" aria-label="Reels">
    <div class="rw-reels-head"><h2>Reels</h2><button type="button" data-tab="home">กลับไป Feed</button></div>
    <div id="rwReelsList"></div>
  </section>

  <!-- Modal: Add / Edit Memory -->''')
rep("      const rankedAll = opt.mine ? window.rwPinSort(filteredPosts) : sortFeedByAffinity(filteredPosts, cu);", """      const eligible = opt.reels ? filteredPosts.filter(p => p.media && p.media.type === 'video' && p.media.src) : filteredPosts;
      const rankedAll = (opt.mine || opt.author || opt.reels) ? eligible.slice().sort((a,b) => Number(b.ts || 0) - Number(a.ts || 0)) : sortFeedByAffinity(eligible, cu);""")
rep("        if (activeFeedFilter === 'media')", "        if (opt.reels) return true;\n        if (activeFeedFilter === 'media')")
rep("const __redraw = () => { try { renderFeedPosts(); } catch (e) {}", "const __redraw = () => { if (opt.reels) { renderReelsFeed(); return; } try { renderFeedPosts(); } catch (e) {}")
rep("const __inlinePymkHtml = opt.mine ? '' : buildInlinePymkCardHtml();", "const __inlinePymkHtml = (opt.mine || opt.author || opt.reels) ? '' : buildInlinePymkCardHtml();")
old="` + ((__inlinePymkHtml && ((__pIdx === 4) || (__pIdx > 4 && (__pIdx - 4) % 12 === 0) || (rankedPosts.length < 5 && __pIdx === rankedPosts.length - 1))) ? __inlinePymkHtml : '');"
rep(old,"""` + ((!opt.mine && !opt.author && !opt.reels && (__pIdx === 3 || (__pIdx > 3 && (__pIdx - 3) % 10 === 0))) ? rwInlineStories(__pIdx) : '')
          + ((__inlinePymkHtml && (__pIdx === 4 || (__pIdx > 4 && (__pIdx - 4) % 10 === 0) || (rankedPosts.length < 5 && __pIdx === rankedPosts.length - 1))) ? __inlinePymkHtml : '');""")
# Scope story binding to the box, without duplicate IDs across ribbons.
rep("      const rxApply = (pid, rk) => {", """      box.querySelectorAll('[data-view-story]').forEach(b => b.addEventListener('click', () => openStoryViewer(b.dataset.viewStory)));
      box.querySelectorAll('[data-comment-post]').forEach(b => b.addEventListener('click', () => {
        const article = b.closest('article');
        const input = article.querySelector('.rw-comp input[type="text"], [data-eng="cin"], input[placeholder*="คอมเมนต์"]');
        if (input) { input.scrollIntoView({ block: 'center', behavior: 'smooth' }); input.focus({ preventScroll: true }); }
      }));
      rwFitFeedImages(box);
      const rxApply = (pid, rk) => {""")
rep('<div class="rw-act"><div>${reactionsHtml}</div>', '''<div class="rw-act"><div>${reactionsHtml}<button type="button" data-comment-post="${escapeHtml(p.id)}" class="rw-comment-action" aria-label="คอมเมนต์">💬 <span>คอมเมนต์</span>${(p.comments || []).length ? ' ' + p.comments.length : ''}</button></div>''')
rep('<div class="y-media1 rounded-xl overflow-hidden bg-slate-950 border border-slate-800 cursor-zoom-in"><img', '<div class="y-media1 rw-feed-photo rounded-xl overflow-hidden bg-slate-950 border border-slate-800 cursor-zoom-in"><img')
# Keep recent posts strictly chronological; only older posts are diversified.
block('    function sortFeedByAffinity(posts, cu) {','    function sortFeedByAffinity0(posts, cu) {', '''    function sortFeedByAffinity(posts, cu) {
      const cutoff = Date.now() - 86400000;
      const fresh = posts.filter(p => Number(p.ts || 0) >= cutoff).slice().sort((a,b) => Number(b.ts || 0) - Number(a.ts || 0));
      const old = sortFeedByAffinity0(posts.filter(p => Number(p.ts || 0) < cutoff), cu);
      const res = fresh.slice();
      while (old.length) {
        let i = old.findIndex(p => !res.length || p.authorId !== res[res.length-1].authorId);
        if (i < 0) i = 0;
        res.push(old.splice(i, 1)[0]);
      }
      return res;
    }
''')
# Author timeline links inside a shared post's nested header.
rep("'<b>' + esc(name || 'ผู้ใช้') + '</b>'", "'<b>' + esc(name || 'ผู้ใช้') + '</b>'") if False else None
rep("<b>' + esc(name || 'ผู้ใช้') + '</b>", "<b ' + (sf.authorId ? 'data-view-member=\"' + esc(sf.authorId) + '\" tabindex=\"0\" role=\"button\"' : '') + '>' + esc(name || 'ผู้ใช้') + '</b>")
# Replace story renderer, preserving all existing entrypoints.
block('    function renderStoriesAndNotes() {','    // v2.98.0 จัดกลุ่ม Story ต่อคน', Path('tools/feed_v2425_helpers.js').read_text()+'\n')
rep("if (ch) { try { saveState(); } catch (e) {} try { renderStoriesAndNotes(); } catch (e) {} }", "if (ch) { try { saveState(); } catch (e) {} try { renderStoriesAndNotes(); renderFeedPosts(); } catch (e) {} }")
# Assistant menu becomes a compact, scrollable grid on phones instead of a tall off-screen stack.
rep("    var FAN = [", "    var FAN = [\n      { ic: '☰', t: 'ทางลัดทั้งหมด', d: 'เมนูและกิจกรรม', ok: function () { return true; }, go: function () { switchTab('menu'); } },\n      { ic: '🎬', t: 'Reels', d: 'คลิปจากชุมชน', ok: function () { return true; }, go: function () { switchTab('reels'); } },")
rep("m.style.top = '0'; m.style.height = '0'; m.style.bottom = 'auto';", "m.style.top = 'auto'; m.style.height = 'auto'; m.style.bottom = (window.innerHeight - r.top + 12) + 'px';")
rep("      m.style.height = '0';", "      m.style.height = 'auto';")
rep("if (v) { build(); try", "if (o) o.setAttribute('aria-expanded', String(v));\n      if (v) { build(); try")
rep('box.innerHTML = __rwH; box.__rwH = __rwH;', 'box.innerHTML = opt.reels ? __rwH.replace(/\\bid="([^"]+)"/g, (_, id) => \'id="\' + id + \'_reels"\') : __rwH; box.__rwH = __rwH;')
rep('box.querySelector(\'[id="stk_bar_\' + btn.dataset.toggleStk + \'"]\')', 'box.querySelector(\'[id="stk_bar_\' + btn.dataset.toggleStk + (opt.reels ? \'_reels\' : \'\') + \'"]\')')
rep('box.querySelector(\'[id="cimg_in_\' + btn.dataset.pickCimg + \'"]\')', 'box.querySelector(\'[id="cimg_in_\' + btn.dataset.pickCimg + (opt.reels ? \'_reels\' : \'\') + \'"]\')')
rep('box.querySelector(\'[id="cmt_in_\' + pid + \'"]\')', 'box.querySelector(\'[id="cmt_in_\' + pid + (opt.reels ? \'_reels\' : \'\') + \'"]\')')
rep("document.getElementById('btnFeedLoadMore')?.addEventListener('click', _loadMore);", "box.querySelector('[data-feed-more]')?.addEventListener('click', _loadMore);")
rep('id="btnFeedLoadMore" class=', 'data-feed-more class=')
rep('id="feedLoadMoreWrap" class=', 'data-feed-more-wrap class=')
rep("document.getElementById('feedLoadMoreWrap')", "box.querySelector('[data-feed-more-wrap]')")
rep('function cards(box) {', 'function cards(box) {\n    if (box.id === "feedPostsList") { box.querySelectorAll(".rwFc").forEach(c => c.remove()); return; }')
rep("${mine ? mine.label : 'ไลก์'}</span></button>", "${mine ? mine.label : 'ไลก์'} ${tot}</span></button>")
rep('          <span>Home</span>\n        </button>', '          <span>Feed</span>\n        </button>\n        <button data-tab="reels" class="nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-slate-300 hover:bg-slate-800/70"><i data-lucide="clapperboard" class="w-4 h-4"></i><span>Reels</span></button>')
rep('</head>', '<style id="rwFeed425Styles">\n'+Path('tools/feed_v2425.css').read_text()+'\n</style>\n</head>')
p.write_text(s)
