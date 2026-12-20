p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
# 1) แฮชแท็กในข้อความโพสต์กดได้
rep("""      const html = escapeHtml(text || '');
      return html.replace(/(^|[\\s>])@""","""      const html = escapeHtml(text || '').replace(/(^|[\\s>])#([\\p{L}\\p{M}\\p{N}_]{1,40})/gu, (m, pre, tg) => `${pre}<span data-rw-tag="${tg.toLowerCase()}" class="font-semibold cursor-pointer" style="color:#f9a8d4">#${tg}</span>`);
      return html.replace(/(^|[\\s>])@""")
mod = r"""    // ===== v2.223 ค้นหาอัจฉริยะ + ระบบแฮชแท็กแยกหมวด =====
    (function () {
      const TAGRE = /#([\p{L}\p{M}\p{N}_]{1,40})/gu; const esc = (x) => escapeHtml(String(x == null ? '' : x));
      const cu = () => (state.users || []).find(x => x.id === state.currentUserId);
      const LS = 'rw_sq';
      const st = document.createElement('style');
      st.textContent = '#rwSearchModal{position:fixed;inset:0;z-index:9700;background:rgba(8,10,16,.97);display:flex;flex-direction:column;animation:rwsIn .28s cubic-bezier(.2,.9,.25,1)}#rwSearchModal.hidden{display:none}@keyframes rwsIn{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}.rws-in{flex:1;min-width:0;height:46px;border-radius:999px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);color:#fff;padding:0 16px;font-size:16px;outline:0;transition:border-color .2s,box-shadow .2s}.rws-in:focus{border-color:rgba(244,114,182,.6);box-shadow:0 0 0 4px rgba(244,114,182,.12)}.rws-chip{flex:none;padding:7px 14px;border-radius:999px;font-size:12px;font-weight:700;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);color:#cbd5e1;transition:transform .18s cubic-bezier(.34,1.56,.64,1),background .2s}.rws-chip:active{transform:scale(.9)}.rws-chip.on{background:linear-gradient(135deg,#f472b6,#a78bfa);color:#fff;border-color:transparent}.rws-row{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:10px 12px;border-radius:16px;transition:background .15s,transform .15s}.rws-row:active{transform:scale(.98);background:rgba(255,255,255,.08)}.rws-row:hover{background:rgba(255,255,255,.05)}.rws-h{font-size:11px;font-weight:800;letter-spacing:.14em;color:#8b91a3;margin:14px 4px 6px}.rws-tag{display:inline-flex;align-items:center;gap:4px;padding:6px 12px;border-radius:999px;background:rgba(244,114,182,.12);border:1px solid rgba(244,114,182,.3);color:#f9a8d4;font-size:12px;font-weight:700;margin:3px 4px 3px 0;transition:transform .18s cubic-bezier(.34,1.56,.64,1)}.rws-tag:active{transform:scale(.9)}.rws-card{border-radius:18px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);padding:12px;margin-bottom:8px;text-align:left;width:100%;display:block;animation:lxIn .35s both}.rws-hl{background:rgba(251,191,119,.25);color:#fde68a;border-radius:4px;padding:0 2px}';
      document.head.appendChild(st);
      const modal = document.createElement('div'); modal.id = 'rwSearchModal'; modal.className = 'hidden';
      modal.innerHTML = '<div style="padding:max(env(safe-area-inset-top),12px) 14px 8px;display:flex;gap:8px;align-items:center"><button type="button" id="rwsBack" class="rw-xbtn2" style="width:42px;height:42px;flex:none;display:none">←</button><input id="rwsInput" class="rws-in" type="search" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="ค้นหาคน @username #แฮชแท็ก หรือข้อความ"><button type="button" id="rwsClose" class="rw-xbtn" aria-label="ปิด" style="width:42px;height:42px">✕</button></div><div id="rwsChips" style="display:flex;gap:6px;overflow-x:auto;padding:4px 14px 8px"></div><div id="rwsBody" style="flex:1;overflow-y:auto;padding:0 14px max(env(safe-area-inset-bottom),20px);-webkit-overflow-scrolling:touch"></div>';
      document.body.appendChild(modal);
      const $i = modal.querySelector('#rwsInput'), $b = modal.querySelector('#rwsBody'), $c = modal.querySelector('#rwsChips'), $bk = modal.querySelector('#rwsBack');
      let filt = 'all', view = { t: 'home' }, pushed = false, tmr = 0, cloudTmr = 0, seq = 0;
      const FILTERS = [['all', 'ทั้งหมด'], ['people', '👤 ผู้คน'], ['tags', '# แฮชแท็ก'], ['cats', '🏷️ หมวด'], ['posts', '📰 โพสต์']];
      /* ---------- ข้อมูล ---------- */
      function visible(p) {
        if (!p || !p.id) return false; const c = cu(); const own = c && p.authorId === c.id;
        try { if (p.adult && !own && !viewerIsAdult(c)) return false; } catch (e) {}
        if (!own && (p.privacy === 'onlyme' || p.privacy === 'private')) return false;
        if (!own && p.privacy === 'friends' && !(c && (c.friends || []).includes(p.authorId))) return false;
        return true;
      }
      function tagsOf(p) { const o = []; String(p.text || '').replace(TAGRE, (m, t) => { t = t.toLowerCase(); if (!o.includes(t)) o.push(t); return m; }); return o; }
      function buildIndex() {
        const posts = (state.feedPosts || []).filter(visible), map = new Map();
        posts.forEach(p => tagsOf(p).forEach(t => { let e = map.get(t); if (!e) { e = { tag: t, n: 0, posts: [], cat: {}, last: 0, sc: 0 }; map.set(t, e); } e.n++; e.posts.push(p); e.last = Math.max(e.last, p.ts || 0); const age = (Date.now() - (p.ts || 0)) / 86400000; e.sc += 1 / (1 + age / 3); (typeof postSai === 'function' ? postSai(p) : []).forEach(c => { e.cat[c] = (e.cat[c] || 0) + 1; }); }));
        map.forEach(e => { const top = Object.entries(e.cat).sort((a, b) => b[1] - a[1])[0]; e.c = top ? top[0] : 'other'; });
        return { posts, tags: Array.from(map.values()) };
      }
      const catName = (id) => id === 'other' ? '✨ อื่นๆ' : (typeof saiLabel === 'function' ? saiLabel(id) : id);
      const hl = (text, q) => { const t = esc(text); if (!q) return t; try { return t.replace(new RegExp('(' + esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<span class="rws-hl">$1</span>'); } catch (e) { return t; } };
      const av = (u) => (u && u.avatar) || (typeof makeInitialsAvatar === 'function' ? makeInitialsAvatar((u && (u.displayName || u.username)) || '?') : '');
      const hist = () => { try { return JSON.parse(localStorage.getItem(LS) || '[]'); } catch (e) { return []; } };
      const addHist = (q) => { q = String(q || '').trim(); if (q.length < 2) return; try { const h = hist().filter(x => x !== q); h.unshift(q); localStorage.setItem(LS, JSON.stringify(h.slice(0, 8))); } catch (e) {} };
      /* ---------- วาด ---------- */
      function chips() { $c.innerHTML = FILTERS.map(f => '<button type="button" class="rws-chip' + (filt === f[0] ? ' on' : '') + '" data-rwf="' + f[0] + '">' + f[1] + '</button>').join(''); $c.style.display = view.t === 'list' ? 'none' : 'flex'; $bk.style.display = view.t === 'list' ? 'flex' : 'none'; }
      function postCard(p, q) {
        const m = p.media && p.media.src && p.media.type !== 'video' && p.media.type !== 'album' ? '<img src="' + esc(p.media.src) + '" style="width:64px;height:64px;border-radius:12px;object-fit:cover;flex:none" loading="lazy">' : (p.media && p.media.type === 'video' ? '<div style="width:64px;height:64px;border-radius:12px;background:#1e293b;flex:none;display:flex;align-items:center;justify-content:center;font-size:22px">🎬</div>' : '');
        return '<button type="button" class="rws-card" data-rwpost="' + esc(p.id) + '"><div style="display:flex;gap:10px;align-items:center;margin-bottom:6px"><img src="' + esc(p.authorAvatar || '') + '" onerror="this.style.visibility=\'hidden\'" style="width:28px;height:28px;border-radius:50%;object-fit:cover"><b style="font-size:12px;color:#e2e8f0">' + esc(p.authorName || 'ผู้ใช้') + '</b><span style="font-size:10px;color:#64748b;margin-left:auto">' + esc(new Date(p.ts || 0).toLocaleDateString('th-TH')) + '</span></div><div style="display:flex;gap:10px"><div style="flex:1;min-width:0;font-size:13px;line-height:1.55;color:#cbd5e1;word-break:break-word;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden">' + hl(String(p.text || '').slice(0, 280), q) + '</div>' + m + '</div></button>';
      }
      const tagRow = (e, q) => '<button type="button" class="rws-row" data-rwtag="' + esc(e.tag) + '"><span style="width:40px;height:40px;border-radius:14px;background:linear-gradient(135deg,rgba(244,114,182,.25),rgba(167,139,250,.25));display:flex;align-items:center;justify-content:center;font-weight:900;color:#f9a8d4;flex:none">#</span><span style="min-width:0"><b style="display:block;color:#fff;font-size:14px">#' + hl(e.tag, q) + '</b><span style="font-size:11px;color:#94a3b8">' + e.n + ' โพสต์ · ' + esc(catName(e.c)) + '</span></span></button>';
      const userRow = (u, q) => '<button type="button" class="rws-row" data-rwuser="' + esc(u.id) + '"><img src="' + esc(av(u)) + '" style="width:42px;height:42px;border-radius:50%;object-fit:cover;flex:none;box-shadow:0 0 0 2px rgba(244,114,182,.5)"><span style="min-width:0"><b style="display:block;color:#fff;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + hl(u.displayName || u.username, q) + '</b><span style="font-size:11px;color:#94a3b8">@' + hl(u.username || '', q) + '</span></span></button>';
      const catRow = (id, n, q) => '<button type="button" class="rws-row" data-rwcat="' + esc(id) + '"><span style="font-size:22px;width:40px;text-align:center">' + esc(catName(id).split(' ')[0]) + '</span><span><b style="display:block;color:#fff;font-size:14px">' + hl(catName(id).replace(/^\S+\s*/, ''), q) + '</b><span style="font-size:11px;color:#94a3b8">' + n + ' โพสต์</span></span></button>';
      function renderHome() {
        const ix = buildIndex(); view = { t: 'home' }; chips(); let h = '';
        const hs = hist(); if (hs.length) h += '<div class="rws-h">ค้นหาล่าสุด <button type="button" data-rwclr style="float:right;font-weight:600;letter-spacing:0;color:#64748b">ล้าง</button></div>' + hs.map(x => '<button type="button" class="rws-tag" data-rwq="' + esc(x) + '" style="background:rgba(255,255,255,.05);border-color:rgba(255,255,255,.12);color:#cbd5e1">🕒 ' + esc(x) + '</button>').join('');
        const trend = ix.tags.slice().sort((a, b) => b.sc - a.sc).slice(0, 12);
        h += '<div class="rws-h">🔥 แฮชแท็กมาแรง</div>' + (trend.length ? trend.map(e => '<button type="button" class="rws-tag" data-rwtag="' + esc(e.tag) + '">#' + esc(e.tag) + ' <span style="opacity:.6;font-weight:600">' + e.n + '</span></button>').join('') : '<div style="font-size:12px;color:#64748b;padding:4px">ยังไม่มีแฮชแท็ก ลองพิมพ์ #ชื่อเรื่อง ในโพสต์ดูนะคะ เช่น #คอสเพลย์</div>');
        const by = {}; ix.tags.forEach(e => { (by[e.c] = by[e.c] || []).push(e); });
        Object.keys(by).sort((a, b) => by[b].length - by[a].length).forEach(c => { const arr = by[c].sort((a, b) => b.sc - a.sc).slice(0, 8); h += '<div class="rws-h"><span data-rwcat="' + esc(c) + '" style="cursor:pointer">' + esc(catName(c)).toUpperCase() + ' ›</span></div>' + arr.map(e => '<button type="button" class="rws-tag" data-rwtag="' + esc(e.tag) + '">#' + esc(e.tag) + ' <span style="opacity:.6;font-weight:600">' + e.n + '</span></button>').join(''); });
        const cnt = {}; ix.posts.forEach(p => (typeof postSai === 'function' ? postSai(p) : []).forEach(c => { cnt[c] = (cnt[c] || 0) + 1; }));
        const cs = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]); if (cs.length) h += '<div class="rws-h">🏷️ หมวดหมู่</div>' + cs.map(c => catRow(c, cnt[c])).join('');
        $b.innerHTML = h;
      }
      function renderResults(q0) {
        const q = q0.replace(/^[@#]/, '').toLowerCase().trim(), mode = q0[0] === '@' ? 'people' : (q0[0] === '#' ? 'tags' : null); if (!q) return renderHome();
        view = { t: 'res', q: q0 }; chips(); const ix = buildIndex(), c = cu(); let h = '';
        const f = mode || filt, want = (k) => f === 'all' || f === k;
        if (want('people')) {
          const sc = (u) => { const n = String(u.displayName || '').toLowerCase(), un = String(u.username || '').toLowerCase(); if (un.startsWith(q) || n.startsWith(q)) return 0; if (n.split(/\s+/).some(w => w.startsWith(q))) return 1; if (n.includes(q) || un.includes(q)) return 2; if (String(u.bio || '').toLowerCase().includes(q)) return 3; return 9; };
          const us = (state.users || []).filter(u => u && u.id !== (c && c.id) && sc(u) < 9).sort((a, b) => sc(a) - sc(b)).slice(0, f === 'people' ? 30 : 5);
          if (us.length) h += '<div class="rws-h">ผู้คน</div>' + us.map(u => userRow(u, q)).join('');
        }
        if (want('tags')) { const ts = ix.tags.filter(e => e.tag.includes(q)).sort((a, b) => (b.tag.startsWith(q) - a.tag.startsWith(q)) || b.n - a.n).slice(0, f === 'tags' ? 40 : 5); if (ts.length) h += '<div class="rws-h">แฮชแท็ก</div>' + ts.map(e => tagRow(e, q)).join(''); }
        if (want('cats') && typeof SAI_LIST !== 'undefined') { const cs = SAI_LIST.filter(x => x.n.toLowerCase().includes(q) || x.kw.some(k => k.toLowerCase().includes(q) && q.length >= 2)).slice(0, 4); if (cs.length) h += '<div class="rws-h">หมวดหมู่</div>' + cs.map(x => catRow(x.id, ix.posts.filter(p => postSai(p).includes(x.id)).length, q)).join(''); }
        if (want('posts')) { const ps = ix.posts.filter(p => (String(p.text || '') + ' ' + (p.location || '') + ' ' + (p.authorName || '') + ' ' + (p.tag || '')).toLowerCase().includes(q)).sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, f === 'posts' ? 40 : 4); if (ps.length) h += '<div class="rws-h">โพสต์</div>' + ps.map(p => postCard(p, q)).join(''); }
        $b.innerHTML = h || '<div style="text-align:center;color:#64748b;padding:48px 8px;font-size:13px">ไม่พบ “' + esc(q0) + '”<br>ลองพิมพ์สั้นลง หรือเปลี่ยนหมวดด้านบนดูนะคะ</div>';
      }
      function openList(kind, key) {
        const ix = buildIndex(); view = { t: 'list', kind, key }; chips(); let ps = [], title = '', sub = '', tags = [];
        if (kind === 'tag') { ps = ix.posts.filter(p => tagsOf(p).includes(key)); title = '#' + key; const e = ix.tags.find(x => x.tag === key); sub = ps.length + ' โพสต์' + (e ? ' · ' + catName(e.c) : ''); }
        else { ps = key === 'other' ? ix.posts.filter(p => !postSai(p).length) : ix.posts.filter(p => postSai(p).includes(key)); title = catName(key); sub = ps.length + ' โพสต์'; tags = ix.tags.filter(e => e.c === key).sort((a, b) => b.n - a.n).slice(0, 12); }
        ps.sort((a, b) => (b.ts || 0) - (a.ts || 0));
        $b.innerHTML = '<div style="padding:6px 4px 10px"><div style="font-size:24px;font-weight:900;color:#fff;letter-spacing:-.01em;background:linear-gradient(135deg,#f9a8d4,#c4b5fd);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent">' + esc(title) + '</div><div style="font-size:12px;color:#94a3b8;margin-top:2px">' + esc(sub) + '</div></div>' + (tags.length ? '<div style="margin-bottom:8px">' + tags.map(e => '<button type="button" class="rws-tag" data-rwtag="' + esc(e.tag) + '">#' + esc(e.tag) + '</button>').join('') + '</div>' : '') + (ps.length ? ps.map(p => postCard(p, '')).join('') : '<div style="text-align:center;color:#64748b;padding:40px 8px;font-size:13px">ยังไม่มีโพสต์ในหมวดนี้</div>');
        $b.scrollTop = 0; try { if (kind === 'tag') addHist('#' + key); } catch (e) {}
      }
      /* ---------- เปิด/ปิด ---------- */
      function openS(q) {
        modal.classList.remove('hidden'); if (!pushed) { pushed = true; try { history.pushState({ rws: 1 }, ''); } catch (e) {} }
        $i.value = q || ''; if (q) onInput(); else renderHome(); setTimeout(() => { try { $i.focus(); } catch (e) {} }, 120);
      }
      function closeS() { if (modal.classList.contains('hidden')) return; modal.style.animation = 'none'; modal.classList.add('hidden'); modal.style.animation = ''; $i.blur(); if (pushed) { pushed = false; try { if (history.state && history.state.rws) history.back(); } catch (e) {} } }
      function onInput() { clearTimeout(tmr); tmr = setTimeout(() => { const q = $i.value.trim(); renderResults(q); const k = ++seq; clearTimeout(cloudTmr); const qq = q.replace(/^[@#]/, ''); if (q[0] !== '#' && qq.length >= 2 && window.YukoCloud && YukoCloud.searchPeople) cloudTmr = setTimeout(async () => { try { const r = await YukoCloud.searchPeople(qq); if (r && r.length && k === seq && $i.value.trim() === q) renderResults(q); } catch (e) {} }, 350); }, 60); }
      $i.addEventListener('input', () => { if (view.t === 'list' && $i.value) view = { t: 'res' }; onInput(); });
      $i.addEventListener('keydown', (e) => { if (e.key === 'Enter') { addHist($i.value); $i.blur(); } });
      modal.addEventListener('click', (e) => {
        const t = e.target.closest && e.target.closest('button,[data-rwcat]'); if (!t) return;
        if (t.id === 'rwsClose') return closeS();
        if (t.id === 'rwsBack') { $i.value = ''; return renderHome(); }
        if (t.dataset.rwf) { filt = t.dataset.rwf; return renderResults($i.value.trim()); }
        if (t.hasAttribute('data-rwclr')) { try { localStorage.removeItem(LS); } catch (er) {} return renderHome(); }
        if (t.dataset.rwq) { $i.value = t.dataset.rwq; return onInput(); }
        if (t.dataset.rwtag) { $i.blur(); return openList('tag', t.dataset.rwtag); }
        if (t.dataset.rwcat) { $i.blur(); return openList('cat', t.dataset.rwcat); }
        if (t.dataset.rwuser) { addHist($i.value); closeS(); setTimeout(() => { try { openMemberProfile(t.dataset.rwuser); } catch (er) {} }, 60); return; }
        if (t.dataset.rwpost) { const id = t.dataset.rwpost; addHist($i.value); closeS(); setTimeout(() => { try { switchTab('home'); } catch (er) {} setTimeout(() => { const a = document.querySelector('article[data-pid="' + id + '"]'); if (a) { a.scrollIntoView({ behavior: 'smooth', block: 'center' }); a.animate([{ boxShadow: '0 0 0 0 rgba(244,114,182,.9)' }, { boxShadow: '0 0 0 14px rgba(244,114,182,0)' }], { duration: 1100 }); } else showToast('ไม่พบโพสต์นี้ในฟีดตอนนี้ (อาจถูกกรองอยู่) ค่ะ', 'info'); }, 350); }, 80); return; }
      });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeS(); });
      window.addEventListener('popstate', () => { if (pushed && !modal.classList.contains('hidden')) { pushed = false; closeS(); } });
      /* ---------- ทางเข้า ---------- */
      document.addEventListener('click', (e) => {
        const g = e.target.closest && e.target.closest('[data-rw-tag]'); if (g) { e.preventDefault(); e.stopPropagation(); openS(''); openList('tag', g.dataset.rwTag); return; }
        if (e.target.closest && e.target.closest('#btnRwSearch')) openS('');
      }, true);
      const hb = document.getElementById('btnHeaderSuggestFeature');
      if (hb && hb.parentNode && !document.getElementById('btnRwSearch')) { const b = document.createElement('button'); b.type = 'button'; b.id = 'btnRwSearch'; b.setAttribute('aria-label', 'ค้นหา'); b.className = 'w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition'; b.style.cssText = 'font-size:16px;touch-action:manipulation'; b.textContent = '🔍'; hb.parentNode.insertBefore(b, hb); }
      window.rwSearch = { open: openS, tag: (t) => { openS(''); openList('tag', String(t || '').replace(/^#/, '').toLowerCase()); } };
    })();
"""
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]
rep("const APP_VERSION = '2.222.2';","const APP_VERSION = '2.223.0';")
rep("      { v: '2.222.2',","      { v: '2.223.0', date: '2026-12-20', how: ['ปุ่ม 🔍 ที่หัวแอป: ค้นหาแบบทันที พิมพ์ตัวเดียวก็ขึ้นผล แบ่งเป็น ผู้คน / แฮชแท็ก / หมวด / โพสต์ (ชื่อขึ้นต้นด้วยตัวที่พิมพ์ขึ้นก่อน, @ค้นหาคน, #ค้นหาแฮชแท็ก)', 'ค้นลึกทั้งข้อความโพสต์ ชื่อผู้โพสต์ สถานที่ แท็ก และค้นคนบน Cloud เพิ่มให้อัตโนมัติ', 'ระบบแฮชแท็ก: #คำ ในโพสต์กดได้ทุกที่ → หน้ารวมโพสต์ของแฮชแท็กนั้น', 'หน้าแรกของการค้นหา: ค้นหาล่าสุด, แฮชแท็กมาแรง, แฮชแท็กแยกตามหมวด (ใช้หมวดสาย/ด้อมเดิม), หมวดหมู่ + จำนวนโพสต์', 'กดผลโพสต์แล้วเลื่อนไปหาโพสต์ในฟีดพร้อมแสงเรืองให้เห็น'], pub: ['ค้นหาเร็วและครบขึ้น + แฮชแท็กแยกหมวด'], items: ['rwSearch', 'data-rw-tag', 'mentionize hashtag'] },\n      { v: '2.222.2',")
open(p,'w',encoding='utf-8').write(s)
