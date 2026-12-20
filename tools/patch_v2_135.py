"""v2.135.0 โพสต์จากเพจที่ติดตามขึ้นฟีด • ไลก์/คอมเมนต์ข้ามเครื่องบนโพสต์ฟีดที่อยู่บน Cloud • แบนเนอร์ยืนยันอีเมล (ผ่อนผันถึง 3 ม.ค. 2027)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.134.0';", "const APP_VERSION = '2.135.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.135.0', date: '2026-12-20', pub: ['โพสต์จากเพจที่ติดตามขึ้นหน้าฟีด', 'กดถูกใจและคอมเมนต์ข้ามเครื่องได้', 'เตือนให้ยืนยันอีเมล'], items: ['ฟีด: การ์ด 📄 จากเพจที่ติดตาม (#feedPagePosts, โพลทุก 4 นาที) • แถว 🌐 ถูกใจ/คอมเมนต์ข้ามเครื่อง บนโพสต์ที่อยู่บน Cloud (yukoEngage kind f → posts/{id}/likes|comments) • แบนเนอร์ยืนยันอีเมล (ส่งซ้ำ/ตรวจสถานะ) + Rules emailOk() บังคับหลังวันที่ 3 ม.ค. 2027'] },\n")
# yukoEngage kind f
rep("const pref = (k, par, id) => C.db.collection(k === 'g' ? 'groups' : 'pages').doc(par).collection('posts').doc(id);", "const pref = (k, par, id) => k === 'f' ? C.db.collection('posts').doc(id) : C.db.collection(k === 'g' ? 'groups' : 'pages').doc(par).collection('posts').doc(id);\n      const rpath = (k, par, id) => k === 'f' ? 'posts/' + id : (k === 'g' ? 'groups/' : 'pages/') + par + '/posts/' + id;")
rep("id: (b.dataset.ek === 'g' ? 'groups/' : 'pages/') + b.dataset.ep + '/posts/' + b.dataset.eid, uid: b.dataset.eu, label: 'โพสต์ใน' + (b.dataset.ek === 'g' ? 'กลุ่ม' : 'เพจ') }", "id: rpath(b.dataset.ek, b.dataset.ep, b.dataset.eid), uid: b.dataset.eu, label: 'โพสต์' + (b.dataset.ek === 'g' ? 'ในกลุ่ม' : b.dataset.ek === 'p' ? 'ในเพจ' : '') }")
rep("id: (a.ek === 'g' ? 'groups/' : 'pages/') + a.ep + '/posts/' + a.eid + '/comments/' + b.dataset.cid,", "id: rpath(a.ek, a.ep, a.eid) + '/comments/' + b.dataset.cid,")
rep("      window.yukoEngage = { bar, hydrate };", "      window.yukoEngage = { bar, hydrate, pref };")
# การ์ดโพสต์ฟีด: แถวข้ามเครื่อง
rep("""            <div class="flex flex-wrap items-center gap-1 pt-1.5 border-t border-slate-800/80">${reactionsHtml}</div>""", """            <div class="flex flex-wrap items-center gap-1 pt-1.5 border-t border-slate-800/80">${reactionsHtml}</div>
            ${(window.yukoEngage && window.YukoCloud && window.YukoCloud.ready && window.YukoCloud.user && (p.cloud || (p.authorId === (cu && cu.id) && p._cs))) ? window.yukoEngage.bar('f', '', { id: p.cloud ? p.id : (window.YukoCloud.user.uid + '_' + p.id), authorUid: p.cloud ? ((((state.users || []).find(u => u.id === p.authorId)) || {}).cloudUid || '') : window.YukoCloud.user.uid }) : ''}""")
rep("""      if (feedHasMore && opt.mine) {
        box.insertAdjacentHTML('beforeend', '<div class="text-center py-3"><button type="button" data-pf-more""", """      try { if (window.yukoEngage) window.yukoEngage.hydrate(box); } catch (e) {}
      if (feedHasMore && opt.mine) {
        box.insertAdjacentHTML('beforeend', '<div class="text-center py-3"><button type="button" data-pf-more""")
JS = r"""    // ===== v2.135.0 โพสต์จากเพจที่ติดตาม + ยืนยันอีเมล =====
    (function () {
      const C = () => window.YukoCloud; const ok = () => { const c = C(); return c && c.ready && c.user && c.db; };
      let busy = false, last = 0;
      async function loadPagePosts() {
        if (!ok() || busy) return; busy = true; const c = C();
        try {
          const list = document.getElementById('feedPostsList'); if (!list) return;
          let box = document.getElementById('feedPagePosts'); if (!box) { box = document.createElement('div'); box.id = 'feedPagePosts'; box.className = 'space-y-2 mb-2'; list.parentNode.insertBefore(box, list); }
          const ps = await c.db.collection('pages').where('followerUids', 'array-contains', c.user.uid).limit(10).get();
          let all = [];
          for (const pg of ps.docs) { try { const sn = await pg.ref.collection('posts').orderBy('ts', 'desc').limit(3).get(); sn.docs.forEach(d => all.push({ id: d.id, pid: pg.id, page: pg.data(), ...d.data() })); } catch (e) {} }
          all.sort((a, b) => (b.ts || 0) - (a.ts || 0)); all = all.filter(p => Date.now() - (p.ts || 0) < 14 * 86400000).slice(0, 6); last = Date.now();
          if (!all.length) { box.innerHTML = ''; return; }
          box.innerHTML = `<div class="flex items-center justify-between px-1"><div class="text-[12px] font-bold text-pink-200">📄 จากเพจที่คุณติดตาม</div><button type="button" id="btnFppToggle" class="text-[11px] text-slate-400">ซ่อน</button></div><div id="fppList" class="space-y-2">${all.map(p => `<div class="rounded-2xl bg-slate-900/70 border border-pink-400/20 p-3"><div class="flex items-center gap-2 text-[11px] text-slate-400"><img src="${escapeHtml(p.page.avatar || '')}" onerror="this.style.display='none'" class="w-7 h-7 rounded-full object-cover bg-slate-800"><b class="text-white">${escapeHtml(p.page.name || '')}</b><span>${new Date(p.ts || 0).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' })}</span></div>${p.text ? `<div class="text-sm text-slate-100 mt-1 whitespace-pre-wrap">${mentionize(p.text)}</div>` : ''}${p.msrc ? `<img src="${escapeHtml(safeSrc(p.msrc))}" data-lightbox-src="${escapeHtml(safeSrc(p.msrc))}" class="rounded-xl mt-2 max-h-96 object-contain cursor-zoom-in">` : ''}${window.yukoEngage ? window.yukoEngage.bar('p', p.pid, p) : ''}</div>`).join('')}</div>`;
          box.querySelector('#btnFppToggle').onclick = (e) => { const l = box.querySelector('#fppList'); l.classList.toggle('hidden'); e.target.textContent = l.classList.contains('hidden') ? 'แสดง' : 'ซ่อน'; };
          box.querySelectorAll('[data-lightbox-src]').forEach(im => im.addEventListener('click', () => openPhotoLightbox(im.dataset.lightboxSrc)));
          if (window.yukoEngage) window.yukoEngage.hydrate(box);
        } catch (e) {} finally { busy = false; }
      }
      setInterval(() => { if (ok() && Date.now() - last > 240000) loadPagePosts(); }, 15000);
      window.addEventListener('yukocloud:auth', () => setTimeout(loadPagePosts, 2500));
      setTimeout(loadPagePosts, 6000);
      // ยืนยันอีเมล (แบนเนอร์ + ส่งซ้ำ)
      function banner() {
        const c = C(); if (!ok() || c.user.emailVerified) { document.getElementById('emailVerBanner')?.remove(); return; }
        const prov = (c.user.providerData || []).map(p => p.providerId); if (!prov.includes('password')) return;
        if (document.getElementById('emailVerBanner')) return;
        const d = document.createElement('div'); d.id = 'emailVerBanner'; d.className = 'fixed left-2 right-2 z-[9200] rounded-2xl bg-amber-500/95 text-slate-900 shadow-2xl px-3 py-2 flex items-center gap-2 text-[12px]'; d.style.top = 'max(env(safe-area-inset-top),8px)';
        d.innerHTML = '<span class="flex-1 leading-snug"><b>✉️ ยืนยันอีเมลของคุณ</b><br>ภายใน 3 ม.ค. 2027 ต้องยืนยันจึงจะโพสต์/แชตต่อได้ (เช็คกล่องจดหมายและสแปม)</span><button type="button" data-ev="send" class="px-2.5 py-1.5 rounded-xl bg-slate-900 text-white font-bold">ส่งอีกครั้ง</button><button type="button" data-ev="chk" class="px-2.5 py-1.5 rounded-xl bg-white/80 font-bold">ฉันยืนยันแล้ว</button><button type="button" data-ev="x" class="px-1.5 text-lg leading-none">✕</button>';
        d.addEventListener('click', async (e) => { const b = e.target.closest('[data-ev]'); if (!b) return; const k = b.dataset.ev;
          try { if (k === 'x') d.remove(); else if (k === 'send') { await c.user.sendEmailVerification(); showToast('ส่งอีเมลยืนยันแล้วค่ะ ตรวจกล่องจดหมาย/สแปม', 'success'); } else if (k === 'chk') { await c.user.reload(); await c.user.getIdToken(true); if (c.user.emailVerified) { d.remove(); showToast('ยืนยันอีเมลสำเร็จแล้วค่ะ ✅', 'success'); } else showToast('ยังไม่พบการยืนยัน ลองกดลิงก์ในอีเมลก่อนค่ะ', 'warn'); } } catch (er) { showToast('ทำรายการไม่สำเร็จ: ' + ((er && er.code) || ''), 'warn'); } });
        document.body.appendChild(d);
      }
      window.addEventListener('yukocloud:auth', () => setTimeout(banner, 3000)); setTimeout(banner, 8000);
    })();

    // v2.65.0 Facebook-style Left Side Menu Drawer + Swipe Gestures
"""
rep("    // v2.65.0 Facebook-style Left Side Menu Drawer + Swipe Gestures\n", JS)
open(path, 'w', encoding='utf-8').write(s)
