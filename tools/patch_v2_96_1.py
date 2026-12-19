"""v2.96.1 — ถามยืนยันก่อนลบโพสต์ / ลบ Story / เลิกเป็นเพื่อน — python3 tools/patch_v2_96_1.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.96.0';", "const APP_VERSION = '2.96.1';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.96.1', date: '2026-12-20', items: ['ถามยืนยันก่อนลบโพสต์ ลบ Story และเลิกเป็นเพื่อน (กันกดพลาด)'] },\n")
rep("""    function performFriendAction(action, targetId) {
      const cu = (state.users || []).find(x => x.id === state.currentUserId);
      const target = (state.users || []).find(x => x.id === targetId);""", """    // v2.96.1 กล่องยืนยันในแอป (คืน Promise<boolean>)
    function yukoConfirm(msg, okLabel, danger) {
      return new Promise((resolve) => {
        const w = document.createElement('div');
        w.className = 'fixed inset-0 z-[9950] bg-black/70 flex items-center justify-center p-4';
        w.innerHTML = `<div class="w-full max-w-xs rounded-2xl bg-[#242526] border border-white/10 p-5 text-white space-y-4 shadow-2xl"><div class="text-sm font-semibold text-center whitespace-pre-wrap">${escapeHtml(msg)}</div><div class="flex gap-2"><button type="button" data-c="0" class="flex-1 py-2.5 rounded-xl bg-white/15 text-sm font-bold">ยกเลิก</button><button type="button" data-c="1" class="flex-1 py-2.5 rounded-xl ${danger === false ? 'bg-[#0866FF]' : 'bg-rose-600'} text-sm font-bold">${escapeHtml(okLabel || 'ยืนยัน')}</button></div></div>`;
        const done = (v) => { w.remove(); resolve(v); };
        w.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) done(b.dataset.c === '1'); else if (e.target === w) done(false); });
        document.body.appendChild(w);
      });
    }
    function performFriendAction(action, targetId, confirmed) {
      if (action === 'unfriend' && !confirmed) {
        const t0 = (state.users || []).find(x => x.id === targetId);
        yukoConfirm(`ยืนยันเลิกเป็นเพื่อนกับ ${t0 ? (t0.displayName || t0.username) : 'คนนี้'} ใช่ไหมคะ?`, 'เลิกเป็นเพื่อน').then(ok => { if (ok) performFriendAction(action, targetId, true); });
        return;
      }
      const cu = (state.users || []).find(x => x.id === state.currentUserId);
      const target = (state.users || []).find(x => x.id === targetId);""")
rep("""        btn.addEventListener('click', () => {
          state.feedPosts = state.feedPosts.filter(x => x.id !== btn.dataset.delPost);
          saveState();
          renderFeedPosts();
          showToast('ลบโพสต์เรียบร้อยค่ะ', 'info');
        });""", """        btn.addEventListener('click', async () => {
          if (!(await yukoConfirm('ยืนยันลบโพสต์นี้ใช่ไหมคะ?\\nลบแล้วกู้คืนไม่ได้', 'ลบโพสต์'))) return;
          state.feedPosts = state.feedPosts.filter(x => x.id !== btn.dataset.delPost);
          saveState();
          renderFeedPosts();
          showToast('ลบโพสต์เรียบร้อยค่ะ', 'info');
        });""")
rep("""    document.getElementById('btnDeleteStory')?.addEventListener('click', () => {
      if (!viewingStoryId) return;""", """    document.getElementById('btnDeleteStory')?.addEventListener('click', async () => {
      if (!viewingStoryId) return;
      if (!(await yukoConfirm('ยืนยันลบ Story นี้ใช่ไหมคะ?', 'ลบ Story'))) return;""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
