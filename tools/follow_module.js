    // ===== v2.272 ระบบผู้ติดตาม (ซิงก์คลาวด์ + การ์ดสวย + รายชื่อ + แจ้งเตือน + ฉลองหมุดหมาย)
    (function () {
      const TIERS = [[0, '🌱', 'เพิ่งเริ่ม', '#86efac'], [10, '⭐', 'ดาวรุ่ง', '#fde047'], [50, '🌟', 'ขวัญใจ', '#fbbf24'], [100, '💫', 'ยอดนิยม', '#f0abfc'], [500, '👑', 'ตำนาน', '#fb923c'], [1000, '🔱', 'เหนือตำนาน', '#f43f5e']];
      const MS = [10, 50, 100, 500, 1000];
      const cache = {};
      let lastPt = { x: innerWidth / 2, y: innerHeight / 3 };
      document.addEventListener('pointerdown', function (e) { lastPt = { x: e.clientX, y: e.clientY }; }, { capture: true, passive: true });
      const C0 = function () { return window.YukoCloud; };
      const myU = function () { const C = C0(); return (C && C.ready && C.user) ? C.user.uid : ''; };
      const cuL = function () { return (state.users || []).find(function (x) { return x.id === state.currentUserId; }) || null; };
      const lite = function () { return document.documentElement.classList.contains('rw-lite') || (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches); };
      function tierOf(n) { let t = TIERS[0]; TIERS.forEach(function (x) { if (n >= x[0]) t = x; }); return t; }
      function css() {
        if (document.getElementById('rwFlCss')) return; const c = document.createElement('style'); c.id = 'rwFlCss';
        c.textContent = '.rwFl{position:relative;display:flex;align-items:stretch;gap:6px;margin:10px auto 4px;padding:3px;border-radius:20px;max-width:430px;background:linear-gradient(120deg,#6366f1,#ec4899,#f59e0b,#22d3ee,#6366f1);background-size:300% 100%;animation:rwFlB 6s linear infinite}' +
          '.rwFl>div.in{display:flex;flex:1;align-items:center;justify-content:space-around;gap:4px;padding:10px 8px;border-radius:17px;background:linear-gradient(160deg,rgba(15,23,42,.96),rgba(30,27,75,.94));backdrop-filter:blur(8px)}' +
          '.rwFl button.st{flex:1;display:flex;flex-direction:column;align-items:center;gap:1px;padding:2px 4px;border-radius:12px;color:#cbd5e1;font-size:10.5px;transition:scale .2s,background .2s}.rwFl button.st:active{scale:.92;background:rgba(255,255,255,.08)}' +
          '.rwFl button.st b{font-size:21px;font-weight:900;color:#fff;text-shadow:0 0 14px var(--tc,#a5b4fc);font-variant-numeric:tabular-nums}' +
          '.rwFl .tr{display:flex;flex-direction:column;align-items:center;gap:1px;padding:2px 10px;border-left:1px solid rgba(255,255,255,.12);font-size:10px;color:var(--tc,#fde047);font-weight:800}.rwFl .tr i{font-style:normal;font-size:22px;animation:rwFlP 2.4s ease-in-out infinite}' +
          '.rwFl::after{content:"";position:absolute;inset:-6px;border-radius:26px;background:radial-gradient(closest-side,var(--tc,#a5b4fc),transparent 70%);opacity:.18;z-index:-1;animation:rwFlG 3s ease-in-out infinite}' +
          '@keyframes rwFlB{to{background-position:300% 0}}@keyframes rwFlP{50%{scale:1.18;rotate:-6deg}}@keyframes rwFlG{50%{opacity:.34}}' +
          '#rwFlSh{position:fixed;inset:0;z-index:9600;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,23,0);backdrop-filter:blur(0);transition:background .3s,backdrop-filter .3s}#rwFlSh.on{background:rgba(2,6,23,.72);backdrop-filter:blur(8px)}' +
          '#rwFlSh .c{width:min(520px,100%);height:min(78vh,640px);height:min(78dvh,640px);display:flex;flex-direction:column;border-radius:26px 26px 0 0;background:#0f172a;border:1px solid rgba(165,180,252,.25);color:#e2e8f0;translate:0 100%;transition:translate .45s cubic-bezier(.2,1.1,.3,1);padding-bottom:env(safe-area-inset-bottom)}#rwFlSh.on .c{translate:0 0}' +
          '@media(min-width:700px){#rwFlSh{align-items:center}#rwFlSh .c{border-radius:26px}}' +
          '#rwFlSh .tb{display:flex;gap:6px;padding:12px 14px 6px}#rwFlSh .tb button{flex:1;padding:9px 0;border-radius:12px;background:rgba(255,255,255,.06);font-size:12.5px;font-weight:800}#rwFlSh .tb button.a{background:linear-gradient(135deg,#6366f1,#ec4899);color:#fff}' +
          '#rwFlSh input{margin:4px 14px 6px;padding:9px 14px;border-radius:999px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.15);color:#fff;font-size:16px;outline:none}' +
          '#rwFlSh .ls{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:4px 12px 14px}#rwFlSh .rw{display:flex;align-items:center;gap:10px;padding:8px 6px;border-radius:14px;animation:rwFlI .35s both}#rwFlSh .rw:active{background:rgba(255,255,255,.06)}' +
          '@keyframes rwFlI{from{opacity:0;translate:0 10px}}#rwFlSh .rw img{width:44px;height:44px;border-radius:50%;object-fit:cover;background:#1e293b;flex:none}#rwFlSh .rw .nm{flex:1;min-width:0}#rwFlSh .rw .nm b{display:block;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rwFlSh .rw .nm span{font-size:11px;color:#94a3b8}' +
          '#rwFlSh .rw button{padding:7px 13px;border-radius:999px;font-size:12px;font-weight:800;background:linear-gradient(135deg,#6366f1,#ec4899);color:#fff;transition:scale .2s}#rwFlSh .rw button.on{background:rgba(255,255,255,.1);color:#cbd5e1}#rwFlSh .rw button:active{scale:.9}' +
          '.rwFlStar{position:fixed;z-index:9990;pointer-events:none;font-size:18px;animation:rwFlS .9s ease-out forwards}@keyframes rwFlS{to{transform:translate(var(--dx),var(--dy)) rotate(var(--r)) scale(.4);opacity:0}}' +
          '#rwFlCel{position:fixed;inset:0;z-index:9995;display:flex;align-items:center;justify-content:center;background:rgba(2,6,23,.8);backdrop-filter:blur(10px);opacity:0;transition:opacity .35s}#rwFlCel .b{text-align:center;padding:26px 30px;border-radius:30px;background:linear-gradient(160deg,#312e81,#0f172a);border:1px solid var(--tc,#fde047);box-shadow:0 0 60px var(--tc,#fde047);color:#fff;scale:.6;transition:scale .6s cubic-bezier(.2,1.5,.3,1)}#rwFlCel .b i{display:block;font-style:normal;font-size:64px;animation:rwFlP 1.6s ease-in-out infinite}' +
          '@media(prefers-reduced-motion:reduce){.rwFl,.rwFl::after,.rwFl .tr i,#rwFlCel .b i{animation:none!important}}html.rw-lite .rwFl,html.rw-lite .rwFl::after,html.rw-lite .rwFl .tr i{animation:none!important}';
        document.head.appendChild(c);
      }
      function burst(x, y, em) {
        if (lite()) return; css(); const e = em || '⭐';
        for (let i = 0; i < 12; i++) { const s = document.createElement('span'); s.className = 'rwFlStar'; s.textContent = e; const a = Math.random() * 6.28, d = 40 + Math.random() * 70; s.style.cssText = 'left:' + x + 'px;top:' + y + 'px;--dx:' + Math.round(Math.cos(a) * d) + 'px;--dy:' + Math.round(Math.sin(a) * d - 30) + 'px;--r:' + Math.round(Math.random() * 360) + 'deg'; document.body.appendChild(s); setTimeout(function () { s.remove(); }, 1000); }
        try { if (navigator.vibrate) navigator.vibrate(18); } catch (er) {}
      }
      async function counts(uid, force) {
        const C = C0(); if (!uid || !C || !C.db) return null; const k = cache[uid];
        if (k && !force && Date.now() - k.at < 60000) return k;
        try {
          const r = await Promise.all([C.db.collection('follows').where('t', '==', uid).limit(1000).get(), C.db.collection('follows').where('f', '==', uid).limit(1000).get()]);
          cache[uid] = { fr: r[0].size, fg: r[1].size, frIds: r[0].docs.map(function (d) { return d.data().f; }), fgIds: r[1].docs.map(function (d) { return d.data().t; }), at: Date.now() };
          return cache[uid];
        } catch (e) { return null; }
      }
      async function push(targetLocalId, on) {
        const C = C0(); const me = myU(); const t = (state.users || []).find(function (x) { return x.id === targetLocalId; });
        if (!C || !C.db || !me || !t || !t.cloudUid || t.cloudUid === me) return;
        try { const ref = C.db.collection('follows').doc(me + '_' + t.cloudUid); if (on) await ref.set({ f: me, t: t.cloudUid, ts: Date.now() }); else await ref.delete(); delete cache[me]; delete cache[t.cloudUid]; setTimeout(function () { mount(true); }, 300); } catch (e) { try { console.warn('follow', e && e.code); } catch (e2) {} }
      }
      function countUp(el, to) { const from = Number(el.getAttribute('data-n') || 0); el.setAttribute('data-n', to); if (from === to || lite()) { el.textContent = to >= 1000 ? '1000+' : to; return; } const t0 = performance.now(); (function f(t) { const p = Math.min(1, (t - t0) / 700); const v = Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))); el.textContent = v >= 1000 ? '1000+' : v; if (p < 1) requestAnimationFrame(f); })(t0); }
      function cardHtml(uid, own) { return '<div class="in"><button type="button" class="st" data-fl="followers" data-u="' + uid + '"><b data-k="fr" data-n="0">0</b>ผู้ติดตาม</button><button type="button" class="st" data-fl="following" data-u="' + uid + '"><b data-k="fg" data-n="0">0</b>กำลังติดตาม</button><div class="tr"><i>🌱</i><span>เพิ่งเริ่ม</span></div></div>'; }
      async function paint(box, uid) {
        const c = await counts(uid, false); if (!c || !box.isConnected) return;
        const f = box.querySelector('[data-k="fr"]'), g = box.querySelector('[data-k="fg"]'); if (f) countUp(f, c.fr); if (g) countUp(g, c.fg);
        const t = tierOf(c.fr); box.style.setProperty('--tc', t[3]); const tr = box.querySelector('.tr'); if (tr) tr.innerHTML = '<i>' + t[1] + '</i><span>' + t[2] + '</span>';
      }
      function place(id, anchor, uid, own) {
        if (!anchor) return; let box = document.getElementById(id);
        if (box && box.getAttribute('data-uid') === uid && box.previousElementSibling === anchor) return paint(box, uid);
        if (box) box.remove(); css(); box = document.createElement('div'); box.id = id; box.className = 'rwFl'; box.setAttribute('data-uid', uid); box.innerHTML = cardHtml(uid, own);
        anchor.insertAdjacentElement('afterend', box); paint(box, uid);
      }
      function mount(force) {
        const me = myU(); if (!me) return;
        const ps = document.getElementById('pfStatPosts'); const tp = document.getElementById('tab-profile');
        if (ps && tp && !tp.classList.contains('hidden') && ps.parentElement) { if (force) { const o = document.getElementById('rwFlOwn'); if (o) o.remove(); } place('rwFlOwn', ps.parentElement, me, true); }
        const mm = document.getElementById('memberProfileModal'); const sr = document.getElementById('mpStatsRow');
        if (mm && !mm.classList.contains('hidden') && sr && typeof activeMemberProfileId !== 'undefined' && activeMemberProfileId) {
          const u = (state.users || []).find(function (x) { return x.id === activeMemberProfileId; });
          if (u && u.cloudUid) { if (force) { const o = document.getElementById('rwFlMem'); if (o) o.remove(); } place('rwFlMem', sr, u.cloudUid, false); }
        }
      }
      async function rows(uids) {
        const C = C0(); const out = [];
        await Promise.all(uids.slice(0, 60).map(async function (id) {
          const lu = (state.users || []).find(function (x) { return x.cloudUid === id; });
          if (lu) { out.push({ uid: id, lid: lu.id, n: lu.displayName || lu.username, un: lu.username, av: lu.avatar }); return; }
          try { const s = await C.db.collection('users').doc(id).get(); const p = s.exists ? s.data() : {}; out.push({ uid: id, lid: '', n: p.displayName || p.username || 'สมาชิก', un: p.username || '', av: p.avatar || '' }); } catch (e) { out.push({ uid: id, lid: '', n: 'สมาชิก', un: '', av: '' }); }
        }));
        return out;
      }
      async function openList(uid, kind) {
        css(); const old = document.getElementById('rwFlSh'); if (old) old.remove();
        const w = document.createElement('div'); w.id = 'rwFlSh'; let mode = kind || 'followers'; let data = [];
        w.innerHTML = '<div class="c"><div class="tb"><button type="button" data-m="followers">ผู้ติดตาม</button><button type="button" data-m="following">กำลังติดตาม</button><button type="button" data-m="x" style="flex:0 0 44px">✕</button></div><input type="search" placeholder="ค้นหาชื่อ…" autocomplete="off" autocorrect="off"><div class="ls"></div></div>';
        document.body.appendChild(w); requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.add('on'); }); });
        const ls = w.querySelector('.ls'), q = w.querySelector('input'); const me = myU();
        const close = function () { w.classList.remove('on'); setTimeout(function () { w.remove(); }, 400); };
        async function load() {
          w.querySelectorAll('.tb button[data-m]').forEach(function (b) { b.classList.toggle('a', b.getAttribute('data-m') === mode); }); ls.innerHTML = '<div style="text-align:center;color:#94a3b8;padding:30px;font-size:13px">กำลังโหลด…</div>';
          const c = await counts(uid, true); const ids = c ? (mode === 'followers' ? c.frIds : c.fgIds) : []; data = await rows(ids); draw();
        }
        function draw() {
          const k = (q.value || '').trim().toLowerCase(); const list = data.filter(function (r) { return !k || (r.n + ' ' + r.un).toLowerCase().indexOf(k) >= 0; });
          const mine = (cache[me] && cache[me].fgIds) || [];
          ls.innerHTML = list.length ? list.map(function (r, i) { const on = mine.indexOf(r.uid) >= 0; return '<div class="rw" style="animation-delay:' + Math.min(i, 12) * 30 + 'ms" data-id="' + r.uid + '" data-l="' + r.lid + '"><img src="' + escapeHtml(r.av || makeInitialsAvatar(r.n)) + '" alt=""><div class="nm"><b>' + escapeHtml(r.n) + '</b><span>@' + escapeHtml(r.un) + '</span></div>' + (r.uid === me ? '' : '<button type="button" data-f="' + r.uid + '" class="' + (on ? 'on' : '') + '">' + (on ? 'กำลังติดตาม ✓' : (mode === 'followers' ? 'ติดตามกลับ' : 'ติดตาม')) + '</button>') + '</div>'; }).join('') : '<div style="text-align:center;color:#94a3b8;padding:36px 10px;font-size:13px">' + (mode === 'followers' ? 'ยังไม่มีผู้ติดตาม 🌱' : 'ยังไม่ได้ติดตามใคร') + '</div>';
        }
        q.addEventListener('input', draw);
        w.addEventListener('click', async function (e) {
          const m = e.target.closest('[data-m]'); if (e.target === w || (m && m.getAttribute('data-m') === 'x')) { close(); return; } if (m) { mode = m.getAttribute('data-m'); load(); return; }
          const fb = e.target.closest('[data-f]');
          if (fb) {
            const t = fb.getAttribute('data-f'); const C = C0(); if (!me || !C.db) return; const on = !fb.classList.contains('on'); fb.disabled = true;
            try { const ref = C.db.collection('follows').doc(me + '_' + t); if (on) await ref.set({ f: me, t: t, ts: Date.now() }); else await ref.delete(); const cc = cache[me] || (await counts(me, true)); if (cc) { cc.fgIds = (cc.fgIds || []).filter(function (x) { return x !== t; }); if (on) cc.fgIds.push(t); } fb.classList.toggle('on', on); fb.textContent = on ? 'กำลังติดตาม ✓' : (mode === 'followers' ? 'ติดตามกลับ' : 'ติดตาม'); if (on) burst(e.clientX, e.clientY); delete cache[t]; syncLocal(); } catch (er) { showToast('ทำรายการไม่สำเร็จ ลองใหม่อีกครั้ง', 'warn'); }
            fb.disabled = false; return;
          }
          const row = e.target.closest('.rw'); if (row) { const lid = row.getAttribute('data-l'); if (lid && typeof openMemberProfile === 'function') { close(); setTimeout(function () { openMemberProfile(lid); }, 200); } }
        });
        load();
      }
      function syncLocal() {
        const me = myU(); const cu = cuL(); const c = cache[me]; if (!me || !cu || !c) return;
        const mig = 'rw_fl_mig_' + me; const migrated = localStorage.getItem(mig) === '1';
        const cloudFg = new Set(c.fgIds || []); const idsOf = function (arr) { return (arr || []).map(function (u) { const x = (state.users || []).find(function (y) { return y.cloudUid === u; }); return x ? x.id : null; }).filter(Boolean); };
        if (!Array.isArray(cu.following)) cu.following = [];
        if (!migrated) { cu.following.forEach(function (lid) { const t = (state.users || []).find(function (y) { return y.id === lid; }); if (t && t.cloudUid && !cloudFg.has(t.cloudUid)) { try { C0().db.collection('follows').doc(me + '_' + t.cloudUid).set({ f: me, t: t.cloudUid, ts: Date.now() }); } catch (e) {} } }); try { localStorage.setItem(mig, '1'); } catch (e) {} }
        else cu.following = cu.following.filter(function (lid) { const t = (state.users || []).find(function (y) { return y.id === lid; }); return !t || !t.cloudUid || cloudFg.has(t.cloudUid); });
        idsOf(c.fgIds).forEach(function (lid) { if (cu.following.indexOf(lid) < 0) cu.following.push(lid); });
        state.followingIds = cu.following.slice(); cu.followers = idsOf(c.frIds);
        try { saveState(); } catch (e) {}
      }
      function celebrate(n) {
        css(); const t = tierOf(n); const d = document.createElement('div'); d.id = 'rwFlCel'; d.style.setProperty('--tc', t[3]);
        d.innerHTML = '<div class="b"><i>' + t[1] + '</i><div style="font-size:13px;color:#cbd5e1;margin-top:8px">ยินดีด้วย!</div><div style="font-size:26px;font-weight:900;margin:2px 0">ครบ ' + n + ' ผู้ติดตาม</div><div style="font-size:13px;color:' + t[3] + ';font-weight:800">ระดับ ' + t[2] + '</div><button type="button" style="margin-top:16px;padding:9px 26px;border-radius:999px;background:linear-gradient(135deg,#6366f1,#ec4899);font-weight:800">เยี่ยมเลย!</button></div>';
        document.body.appendChild(d); requestAnimationFrame(function () { d.style.opacity = '1'; d.firstChild.style.scale = '1'; });
        if (!lite()) for (let i = 0; i < 6; i++) setTimeout(function () { burst(innerWidth * (0.2 + Math.random() * 0.6), innerHeight * (0.25 + Math.random() * 0.4), t[1]); }, i * 220);
        d.addEventListener('click', function () { d.style.opacity = '0'; setTimeout(function () { d.remove(); }, 350); });
      }
      async function sync() {
        const me = myU(); if (!me || document.visibilityState === 'hidden') return;
        const c = await counts(me, true); if (!c) return;
        syncLocal();
        const sk = 'rw_flseen_' + me; let seen = null; try { seen = JSON.parse(localStorage.getItem(sk) || 'null'); } catch (e) {}
        if (!Array.isArray(seen)) { try { localStorage.setItem(sk, JSON.stringify(c.frIds)); } catch (e) {} }
        else {
          const fresh = c.frIds.filter(function (x) { return seen.indexOf(x) < 0; });
          if (fresh.length) {
            const rs = await rows(fresh.slice(0, 3)); const names = rs.map(function (r) { return r.n; }); const body = names[0] + (fresh.length > 1 ? ' และอีก ' + (fresh.length - 1) + ' คน ติดตามคุณแล้ว' : ' ติดตามคุณแล้ว');
            try { pushSystemNotification({ type: 'system', title: '⭐ มีผู้ติดตามใหม่', body: body }); } catch (e) {}
            showToast('⭐ ' + body, 'success'); try { localStorage.setItem(sk, JSON.stringify(c.frIds)); } catch (e) {}
          }
        }
        const mk = 'rw_fl_ms_' + me; const last = Number(localStorage.getItem(mk) || 0); let hit = 0; MS.forEach(function (m) { if (c.fr >= m && m > last) hit = m; });
        if (hit) { try { localStorage.setItem(mk, String(hit)); } catch (e) {} if (last || c.fr <= hit * 2) celebrate(hit); }
        mount(true);
      }
      window.rwFollow = { push: push, burst: function () { burst(lastPt.x, lastPt.y, '⭐'); }, counts: counts, openList: openList, sync: sync, mount: mount };
      document.addEventListener('click', function (e) { const b = e.target.closest && e.target.closest('.rwFl [data-fl]'); if (b) { e.stopPropagation(); openList(b.getAttribute('data-u'), b.getAttribute('data-fl')); } }, true);
      window.addEventListener('yukocloud:auth', function () { setTimeout(sync, 5000); });
      setTimeout(sync, 9000); setInterval(function () { sync(); }, 120000); setInterval(function () { mount(false); }, 1500);
    })();

