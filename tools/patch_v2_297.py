p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("    // v2.187.2 ผู้ใช้ทั่วไป: ป๊อบอัพเล็กด้านล่างบอกเวอร์ชันใหม่","""    // ===== v2.297 ยอดวิวคลิป: นับ 1 คน = 1 วิว (posts/{id}/views/{gen}_{uid}) แสดง 👁 ให้ทุกคนเห็น; ลบโพสต์/ลงใหม่ = โพสต์ใหม่ นับ 0 และลบไฟล์ Cloud
    (function () {
      const cache = {}; const AREAV = '#feedPostsList,#pfTimelinePosts,#mpPostsList,#pfSavedPostsList';
      function cu() { return (state.users || []).find(x => x.id === state.currentUserId); }
      function post(id) { return (state.feedPosts || []).find(x => x.id === id); }
      function gen(p) { return Number(p && p.vgen) || 0; }
      function ok(p) { return p && p.cloud && p.media && p.media.type === 'video' && p.media.vurl && window.YukoCloud && YukoCloud.db && YukoCloud.user; }
      function n2(n) { return n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'K' : String(n); }
      function paint(a, n) { let c = a.querySelector('[data-rwvw]'); if (!c) { c = document.createElement('div'); c.setAttribute('data-rwvw', '1'); c.style.cssText = 'margin:6px 14px 0;font-size:11px;font-weight:700;color:#a5b4fc;display:inline-block;padding:2px 10px;border-radius:999px;background:rgba(99,102,241,.14);border:1px solid rgba(129,140,248,.28)'; const v = a.querySelector('video'); const host = v && (v.closest('.y-media1') || v.parentElement); if (host && host.parentElement) host.parentElement.insertBefore(c, host.nextSibling); else a.appendChild(c); } c.textContent = '👁 ' + n2(n) + ' ครั้ง'; }
      async function count(a, p) {
        const k = p.id + '_' + gen(p), t = cache[k]; if (t && Date.now() - t.t < 300000) return paint(a, t.n);
        try { const C = YukoCloud, g = gen(p) + '_', col = C.db.collection('posts').doc(p.id).collection('views'); const F = firebase.firestore.FieldPath.documentId(); const r = await col.where(F, '>=', g).where(F, '<', g + '\\uf8ff').count().get(); const n = r.data().count; cache[k] = { t: Date.now(), n }; paint(a, n); } catch (e) {}
      }
      const io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; io.unobserve(e.target); const p = post(e.target.getAttribute('data-pid')); if (ok(p)) count(e.target, p); }); }, { rootMargin: '200px' }) : null;
      function scan() { try { document.querySelectorAll(AREAV).forEach(function (r) { r.querySelectorAll('article[data-pid]').forEach(function (a) { if (a.__rwvw || !a.querySelector('video')) return; a.__rwvw = 1; if (io) io.observe(a); }); }); } catch (e) {} }
      if (window.MutationObserver) { let q = 0; new MutationObserver(function () { if (q) return; q = 1; setTimeout(function () { q = 0; scan(); }, 400); }).observe(document.body, { childList: true, subtree: true }); }
      document.addEventListener('play', function (e) {
        const v = e.target; if (!v || v.tagName !== 'VIDEO') return; const a = v.closest && v.closest('article[data-pid]'); if (!a) return;
        const p = post(a.getAttribute('data-pid')), u = cu(); if (!ok(p) || !u || p.authorId === u.id) return;
        const key = 'rw_vw_' + p.id + '_' + gen(p); try { if (localStorage.getItem(key)) return; localStorage.setItem(key, '1'); } catch (x) {}
        const C = YukoCloud; C.db.collection('posts').doc(p.id).collection('views').doc(gen(p) + '_' + C.user.uid).set({ ts: Date.now() }).then(function () { const k = p.id + '_' + gen(p); if (cache[k]) cache[k].n++; count(a, p); }).catch(function () { try { localStorage.removeItem(key); } catch (x) {} });
      }, true);
      setTimeout(scan, 2000);
    })();
    // v2.187.2 ผู้ใช้ทั่วไป: ป๊อบอัพเล็กด้านล่างบอกเวอร์ชันใหม่""")
rep("const APP_VERSION = '2.296.0';","const APP_VERSION = '2.297.0';")
a="      { v: '2.296.0', date: '2026-12-21', how:"
rep(a,"      { v: '2.297.0', date: '2026-12-21', how: ['คลิปในโพสต์แสดง 👁 ยอดวิว (นับ 1 คน 1 ครั้ง ไม่นับเจ้าของ) ทุกคนเห็นเหมือนกัน', 'ลบโพสต์คลิป = ลบไฟล์บน Cloud ทิ้งด้วย (มีคิวลองใหม่) • ลงใหม่ = ยอดวิวเริ่มนับ 0'], items: ['posts/{id}/views/{gen}_{uid} + count() aggregate', 'ต้องวางกฎ Firestore ใหม่ (match /views)'] },\n"+a)
open(p,'w',encoding='utf8').write(s)
r=open('firestore.rules',encoding='utf8').read()
k="      match /likes/{lu} {\n        allow read: if signedIn() && pRead();"
assert r.count(k)==1
r=r.replace(k,"      // v2.297 ยอดวิวคลิป: 1 คน 1 เอกสาร (<gen>_<uid>) สร้างได้เฉพาะของตัวเอง นับด้วย count()\n      match /views/{vu} {\n        allow read: if signedIn() && pRead();\n        allow create: if signedIn() && !blocked() && vu.matches('^[0-9]+_' + request.auth.uid + '$') && pRead();\n      }\n"+k)
open('firestore.rules','w',encoding='utf8').write(r)
