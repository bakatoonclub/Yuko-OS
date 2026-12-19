"""v2.97.0 — พิมพ์ @ แล้วเลือกชื่อเพื่อนเพื่อแท็กในแคปชัน/คอมเมนต์/Story/แชต + ลิงก์ @ กดเปิดโปรไฟล์ + แจ้งเตือนคนที่ถูกแท็ก — python3 tools/patch_v2_97.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.96.2';", "const APP_VERSION = '2.97.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.97.0', date: '2026-12-20', items: ['พิมพ์ @ ตามด้วยตัวอักษรตัวแรกของชื่อ จะมีรายชื่อเด้งขึ้นให้เลือกแท็กทันที (แคปชันโพสต์ คอมเมนต์ Story อัลบั้ม แชต) คนที่ถูกแท็กในโพสต์ได้รับแจ้งเตือน และ @ชื่อ ในโพสต์/คอมเมนต์กดเปิดโปรไฟล์ได้'] },\n")
# mentionize + popup
rep("""    // v2.96.2 ตัวจับกลาง""", """    // v2.97.0 @mention
    function mentionize(text) {
      const html = escapeHtml(text || '');
      return html.replace(/(^|[\\s>])@([a-zA-Z0-9_.]{2,30})/g, (m, pre, un) => {
        const u = (state.users || []).find(x => String(x.username || '').toLowerCase() === un.toLowerCase());
        return u ? `${pre}<span data-view-member="${u.id}" class="text-sky-300 font-semibold cursor-pointer">@${un}</span>` : m;
      });
    }
    function notifyMentions(text, postId) {
      const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu || !text || typeof pushSystemNotification !== 'function') return;
      const seen = new Set();
      String(text).replace(/(^|\\s)@([a-zA-Z0-9_.]{2,30})/g, (m, pre, un) => {
        const u = (state.users || []).find(x => String(x.username || '').toLowerCase() === un.toLowerCase());
        if (u && u.id !== cu.id && !seen.has(u.id)) { seen.add(u.id); pushSystemNotification({ type: 'tag', toUserId: u.id, fromId: cu.id, fromName: cu.displayName || cu.username, fromAvatar: cu.avatar || '', title: `${cu.displayName || cu.username} แท็กคุณในโพสต์`, body: String(text).slice(0, 60), targetPostId: postId || '', playSound: true }); }
        return m;
      });
    }
    (function initMentionPopup() {
      const ALLOW = /^(feedComposerInput|storyTextInput|seTextInput|albumDescInput|dmChatInput|liveChatInput|cmt_in_.*|pf.*Composer.*)$/;
      let pop = null, cur = null;
      const hide = () => { if (pop) pop.classList.add('hidden'); };
      const find = (el) => {
        const v = el.value || ''; const pos = el.selectionStart == null ? v.length : el.selectionStart;
        const m = /(^|\\s)@([^\\s@]{0,20})$/.exec(v.slice(0, pos)); if (!m) return null;
        return { q: m[2].toLowerCase(), start: pos - m[2].length - 1, pos };
      };
      const cands = (q) => {
        const cu = (state.users || []).find(x => x.id === state.currentUserId); const fr = new Set((cu && cu.friends) || []);
        return (state.users || []).filter(u => u.id !== (cu && cu.id) && u.username && u.id !== 'guest').map(u => {
          const nm = String(u.displayName || '').toLowerCase(), un = String(u.username || '').toLowerCase();
          let sc = -1; if (!q) sc = 1; else if (nm.startsWith(q) || un.startsWith(q)) sc = 3; else if (nm.includes(q) || un.includes(q) || nm.split(/\\s+/).some(w => w.startsWith(q))) sc = 2;
          return { u, sc: sc < 0 ? -1 : sc + (fr.has(u.id) ? 1 : 0) };
        }).filter(x => x.sc >= 0).sort((a, b) => b.sc - a.sc).slice(0, 6).map(x => x.u);
      };
      document.addEventListener('input', (e) => {
        const el = e.target; if (!el || !el.tagName || !(el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') || !ALLOW.test(el.id || '')) return;
        const f = find(el); if (!f) { hide(); return; }
        const list = cands(f.q); if (!list.length) { hide(); return; }
        if (!pop) { pop = document.createElement('div'); pop.id = 'mentionPop'; pop.className = 'hidden fixed z-[9990] rounded-xl bg-[#242526] border border-white/15 shadow-2xl overflow-hidden text-white'; document.body.appendChild(pop); }
        cur = { el, f, list };
        pop.innerHTML = list.map((u, i) => `<div data-mn="${i}" class="flex items-center gap-2 px-3 py-2 hover:bg-white/10 cursor-pointer"><img src="${escapeHtml(u.avatar || makeInitialsAvatar(u.displayName || u.username))}" class="w-7 h-7 rounded-full object-cover bg-slate-800" /><div class="min-w-0"><div class="text-xs font-bold truncate">${escapeHtml(u.displayName || u.username)}</div><div class="text-[10px] text-slate-400">@${escapeHtml(u.username)}</div></div></div>`).join('');
        const r = el.getBoundingClientRect(); pop.style.left = Math.max(8, Math.min(r.left, innerWidth - 248)) + 'px'; pop.style.width = '240px';
        pop.classList.remove('hidden');
        const h = pop.offsetHeight; pop.style.top = (r.top - h - 6 > 8 ? r.top - h - 6 : r.bottom + 6) + 'px';
      }, true);
      const pick = (i) => {
        if (!cur) return; const { el, f, list } = cur; const u = list[i]; if (!u) return;
        const v = el.value; el.value = v.slice(0, f.start) + '@' + u.username + ' ' + v.slice(f.pos);
        const np = f.start + u.username.length + 2; try { el.setSelectionRange(np, np); } catch (e) {}
        if (el.id === 'feedComposerInput' && typeof activeFeedTaggedIds !== 'undefined' && !activeFeedTaggedIds.includes(u.id)) { activeFeedTaggedIds.push(u.id); try { renderFeedMetaChips(); } catch (e) {} }
        hide(); el.focus();
      };
      document.addEventListener('pointerdown', (e) => { const it = e.target.closest && e.target.closest('#mentionPop [data-mn]'); if (it) { e.preventDefault(); pick(Number(it.dataset.mn)); } else if (!(e.target.closest && e.target.closest('#mentionPop'))) hide(); }, true);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); }, true);
    })();

    // v2.96.2 ตัวจับกลาง""")
# แสดง @ เป็นลิงก์
rep("""            ${p.text ? `<p class="text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">${escapeHtml(p.text)}</p>` : ''}""", """            ${p.text ? `<p class="text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">${mentionize(p.text)}</p>` : ''}""")
rep("""            : `<span class="text-slate-200">${escapeHtml(c.text || '')}</span>`;""", """            : `<span class="text-slate-200">${mentionize(c.text || '')}</span>`;""")
rep("""                ${p.text ? `<p class="text-xs sm:text-sm text-slate-200 whitespace-pre-wrap">${escapeHtml(p.text)}</p>` : ''}""", """                ${p.text ? `<p class="text-xs sm:text-sm text-slate-200 whitespace-pre-wrap">${mentionize(p.text)}</p>` : ''}""")
# แจ้งเตือนคนที่ถูกแท็กตอนโพสต์
rep("""        reactions: {},
        comments: []
      });
      if (inp) inp.value = '';
      pendingFeedMedia = null;""", """        reactions: {},
        comments: []
      });
      try { notifyMentions(txt, postId); } catch (e) {}
      if (inp) inp.value = '';
      pendingFeedMedia = null;""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
