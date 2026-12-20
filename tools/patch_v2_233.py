p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
# helpers + sort
rep("      const shown = (fcFilterMode === 'online' ? onlineUsers : candidates.slice()).sort((a, b) => ((Number((state.dmUnread || {})[b.id]) || 0) > 0)",
"""      const PIN_META = { partner: ['💖', 'แฟน/คนสำคัญ', 0], close: ['⭐', 'เพื่อนสนิท', 1], fav: ['🔖', 'คนโปรด', 2] };
      const pins = (state.settings && state.settings.chatPins) || {};
      const since = Date.now() - 14 * 86400000;
      const heat = (u) => { const m = (cu && state.directChats && state.directChats[dmRoomKey(cu.id, u.id)]) || []; let n = 0; for (let i = m.length - 1; i >= 0; i--) { const t = Number(m[i] && (m[i].ts || m[i].t || m[i].time) || 0); if (t && t < since) break; n++; } return n; };
      const heatTop = new Set(candidates.map(u => [u.id, heat(u)]).filter(x => x[1] >= 8 && !pins[x[0]]).sort((a, b) => b[1] - a[1]).slice(0, 3).map(x => x[0]));
      const pinRank = (u) => pins[u.id] && PIN_META[pins[u.id]] ? PIN_META[pins[u.id]][2] : (heatTop.has(u.id) ? 3 : 9);
      const shown = (fcFilterMode === 'online' ? onlineUsers : candidates.slice()).sort((a, b) => (pinRank(a) - pinRank(b)) || ((Number((state.dmUnread || {})[b.id]) || 0) > 0)""")
rep("        const note = state.notes[u.id];\n        return `\n          <div class=\"glass rounded-2xl px-4 py-3 flex items-center justify-between gap-3 border border-slate-800/90 hover:border-emerald-400/40 transition\">",
"""        const note = state.notes[u.id];
        const pk = pins[u.id] && PIN_META[pins[u.id]] ? pins[u.id] : '';
        const hot = !pk && heatTop.has(u.id);
        const pinBtn = `<button type="button" data-fc-pin="${u.id}" title="ปักหมุด: แฟน / เพื่อนสนิท / คนโปรด" class="w-8 h-8 rounded-full text-sm ${pk ? 'bg-amber-400/20 border border-amber-300/50' : 'bg-white/5 border border-white/10 opacity-80'}">${pk ? PIN_META[pk][0] : '📌'}</button>`;
        return `
          <div class="glass rounded-2xl px-4 py-3 flex items-center justify-between gap-3 border ${pk ? 'border-amber-300/40' : 'border-slate-800/90'} hover:border-emerald-400/40 transition">""")
rep("""                  <span class="text-sm font-bold text-white truncate">${escapeHtml(u.displayName || u.username)}</span>
                  ${on ?""","""                  <span class="text-sm font-bold text-white truncate">${escapeHtml(u.displayName || u.username)}</span>
                  ${pk ? `<span class="text-[10px] px-1.5 py-0.5 rounded-full bg-amber-400/20 text-amber-200 font-bold">${PIN_META[pk][0]} ${PIN_META[pk][1]}</span>` : (hot ? '<span class="text-[10px] px-1.5 py-0.5 rounded-full bg-orange-500/20 text-orange-200 font-bold">🔥 คุยบ่อย</span>' : '')}
                  ${on ?""")
rep("""              ${unread > 0 ? `<span class="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold">${unread}</span>` : ''}
              <button type="button" data-fc-dm="${u.id}" class="px-3""","""              ${unread > 0 ? `<span class="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold">${unread}</span>` : ''}
              ${pinBtn}
              <button type="button" data-fc-dm="${u.id}" class="px-3""")
rep("""      list.querySelectorAll('[data-fc-dm]').forEach(el => {
        el.addEventListener('click', () => openPrivateChat(el.dataset.fcDm));
      });
    }""","""      list.querySelectorAll('[data-fc-dm]').forEach(el => {
        el.addEventListener('click', () => openPrivateChat(el.dataset.fcDm));
      });
      list.querySelectorAll('[data-fc-pin]').forEach(b => b.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = b.dataset.fcPin; if (!state.settings) state.settings = {}; if (!state.settings.chatPins || typeof state.settings.chatPins !== 'object') state.settings.chatPins = {};
        const order = ['', 'partner', 'close', 'fav']; const cur = state.settings.chatPins[id] || ''; const nx = order[(order.indexOf(cur) + 1) % order.length];
        if (nx) state.settings.chatPins[id] = nx; else delete state.settings.chatPins[id];
        saveState(); renderFriendsChatTab();
        showToast(nx ? PIN_META[nx][0] + ' ปักหมุดเป็น ' + PIN_META[nx][1] + ' แล้ว (กดอีกครั้งเพื่อเปลี่ยน/เอาออก)' : 'เอาหมุดออกแล้ว', 'info');
      }));
    }""")
rep("const APP_VERSION = '2.232.0';","const APP_VERSION = '2.233.0';")
rep("      { v: '2.232.0',","      { v: '2.233.0', date: '2026-12-20', how: ['หน้าแชต: ปักหมุดได้ 3 แบบ (💖 แฟน/คนสำคัญ, ⭐ เพื่อนสนิท, 🔖 คนโปรด) กดปุ่ม 📌 ที่แถวเพื่อนวนเปลี่ยนได้ — คนที่ปักจะอยู่บนสุด ขอบทอง', 'ระบบเรียนรู้เอง: คนที่คุยบ่อยใน 14 วันล่าสุด (สูงสุด 3 คน) ขึ้นป้าย 🔥 คุยบ่อย และอยู่ต่อจากคนที่ปักหมุด; ที่เหลือเรียงแชตล่าสุดก่อน'], pub: ['หน้าแชตปักหมุดเพื่อนสนิทได้ + ระบบเรียนรู้คนที่คุยบ่อย'], items: ['chatPins', 'renderFriendsChatTab'] },\n      { v: '2.232.0',")
open(p,'w',encoding='utf-8').write(s)
