"""v2.91.1 — โพสต์ขึ้น Cloud (สาธารณะ/เฉพาะเพื่อน), ดูโพสต์ในโปรไฟล์คนอื่น, feed เพื่อนขึ้นก่อน + ปุ่มเพิ่มเพื่อนบนโพสต์ — python3 tools/patch_v2_91_1.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

rep("const APP_VERSION = '2.91.0';", "const APP_VERSION = '2.91.1';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.91.1', date: '2026-12-20', items: ['โพสต์ (สาธารณะ/เฉพาะเพื่อน) ขึ้น Cloud แล้ว: เพื่อนเห็นโพสต์ใน feed ข้ามเครื่อง และกดเข้าโปรไฟล์คนอื่นเพื่อดูโพสต์ของเขาได้ (เห็นเฉพาะที่ตั้งสาธารณะ หรือเฉพาะเพื่อนถ้าเป็นเพื่อนกัน)', 'feed: โพสต์ของเพื่อน/คนที่ติดตามขึ้นก่อนเสมอ แล้วจึงเติมโพสต์สาธารณะของคนอื่น พร้อมปุ่ม + เพิ่มเพื่อน บนโพสต์', 'ต้อง Publish กฎ Firestore อีกครั้ง (เพิ่มส่วน posts)'] },\n")

# feed: เพื่อน/ติดตาม/ของฉัน ขึ้นก่อน แล้วค่อยคนอื่น
rep("""      }).sort((a, b) => (Number(b.ts || 0) - Number(a.ts || 0)) || (b._rankScore - a._rankScore)); // v2.89.0 ข่าวใหม่อยู่บนสุดเสมอ""",
"""      }).sort((a, b) => ((a._feedTier === 'friend' ? 0 : 1) - (b._feedTier === 'friend' ? 0 : 1)) || (Number(b.ts || 0) - Number(a.ts || 0)) || (b._rankScore - a._rankScore)); // v2.91.1 เพื่อนก่อน (ใหม่สุดขึ้นบน) แล้วเติมคนอื่น""")

# ปุ่มเพิ่มเพื่อนบนโพสต์
rep("""                    ${(p._affinityReason)
                      ? `<span class="text-[9px] px-1.5 py-0.5 rounded-full bg-violet-500/15""",
"""                    ${(cu && p.authorId && p.authorId !== 'guest' && p.authorId !== cu.id && ['friends', 'sent', 'received'].indexOf(getFriendStatus(cu, p.authorId)) < 0)
                      ? `<button type="button" data-friend-act="add:${p.authorId}" class="text-[10px] px-2 py-0.5 rounded-full bg-[#0866FF] hover:bg-[#0956d6] text-white font-semibold transition">+ เพิ่มเพื่อน</button>`
                      : ''}
                    ${(p._affinityReason)
                      ? `<span class="text-[9px] px-1.5 py-0.5 rounded-full bg-violet-500/15""")

# เปิดโปรไฟล์: ดึงโพสต์ของเขาด้วย + แสดง 10 โพสต์
rep("""        window.YukoCloud.userForUid(target.cloudUid).then(() => {""",
"""        Promise.all([window.YukoCloud.userForUid(target.cloudUid), (window.YukoCloud.loadUserPosts ? window.YukoCloud.loadUserPosts(target.cloudUid) : 0)]).then(() => {""")
rep("posts.slice(0, 6).map(p => `\n              <div class=\"rounded-xl bg-slate-900/75", "posts.slice(0, 10).map(p => `\n              <div class=\"rounded-xl bg-slate-900/75")

# ส่งโพสต์ตัวเองขึ้น Cloud ทุกครั้งที่ซิงก์โปรไฟล์
rep("""          u.cloudWsTs = ws.updatedAt;
          C.lastSyncAt = Date.now();""",
"""          u.cloudWsTs = ws.updatedAt;
          try { if (C.mirrorPosts) C.mirrorPosts(); } catch (e) {} // v2.91.1
          C.lastSyncAt = Date.now();""")

# Cloud: mirror + pull
rep("""      // ===== v2.91 แชตส่วนตัวข้ามเครื่อง""",
"""      // ===== v2.91.1 โพสต์บน Cloud: posts/{uid10_postId} (public | friends+viewers) =====
      const dayOf = (ts) => new Date(Number(ts) || Date.now()).toISOString().slice(0, 10);
      const lastDays = (n) => Array.from({ length: n }, (_, i) => dayOf(Date.now() - i * 86400000));
      let postSubs = [];
      C.mirrorPosts = async function () {
        const uid = myUid(); const cu = me();
        if (!uid || !cu || !C.db || C.__mirroring) return;
        C.__mirroring = true;
        try {
          const friendUids = (cu.friends || []).map(id => { const u = (state.users || []).find(x => x.id === id); return u && u.cloudUid; }).filter(Boolean).slice(0, 400);
          const mine = (state.feedPosts || []).filter(p => p && p.authorId === cu.id && !p.cloud && p.id && ['public', 'friends'].includes(p.privacy || 'public')).slice(0, 50);
          const prev = Array.isArray(state.cloudPostIds) ? state.cloudPostIds : [];
          const want = [];
          let wrote = 0;
          for (const p of mine) {
            const docId = uid + '_' + p.id;
            want.push(docId);
            const priv = p.privacy || 'public';
            const img = (p.media && p.media.type === 'image' && p.media.src && String(p.media.src).length < 450000) ? p.media.src : '';
            const sig = [priv, p.text, p.location, p.tag, priv === 'friends' ? friendUids.length : 0, img.length].join('|');
            if (p._cs === sig && prev.includes(docId)) continue;
            const body = { authorUid: uid, ts: Number(p.ts) || Date.now(), day: dayOf(p.ts), privacy: priv, viewers: priv === 'friends' ? friendUids : [], text: String(p.text || '').slice(0, 3000), location: String(p.location || '').slice(0, 100), tag: String(p.tag || '').slice(0, 40), mtype: p.media ? String(p.media.type || '') : '', msrc: img };
            try { await C.db.collection('posts').doc(docId).set(body); p._cs = sig; wrote++; } catch (e) { fsErr(e); }
          }
          for (const id of prev) if (!want.includes(id)) { try { await C.db.collection('posts').doc(id).delete(); wrote++; } catch (e) {} }
          if (wrote || prev.length !== want.length) { state.cloudPostIds = want; try { saveState(); } catch (e) {} }
        } finally { C.__mirroring = false; }
      };
      async function importPostDoc(d) {
        const m = d.data() || {}; const uid = myUid(); const cu = me();
        if (!uid || !cu || !m.authorUid || m.authorUid === uid) return false;
        let u = (state.users || []).find(x => x.cloudUid === m.authorUid);
        if (!u) { try { u = await localUserForUid(m.authorUid, false); } catch (e) { return false; } }
        if (!u) return false;
        if (!Array.isArray(state.feedPosts)) state.feedPosts = [];
        let p = state.feedPosts.find(x => x.id === d.id);
        const media = m.msrc ? { type: m.mtype || 'image', src: m.msrc } : null;
        if (!p) {
          p = { id: d.id, cloud: true, authorId: u.id, authorName: u.displayName || u.username, authorAvatar: u.avatar || '', authorHandle: u.username, tag: m.tag || '', privacy: m.privacy || 'public', text: m.text || '', location: m.location || '', taggedUsers: [], media, ts: Number(m.ts) || Date.now(), reactions: {}, comments: [] };
          state.feedPosts.push(p); return true;
        }
        const before = [p.text, p.privacy, p.location].join('|');
        p.text = m.text || ''; p.privacy = m.privacy || 'public'; p.location = m.location || ''; p.authorName = u.displayName || u.username;
        return before !== [p.text, p.privacy, p.location].join('|');
      }
      let postQ = Promise.resolve();
      function onPostSnap(snap) {
        postQ = postQ.then(async () => {
          let ch = false;
          for (const c of snap.docChanges()) {
            if (c.type === 'removed') { const n = (state.feedPosts || []).length; state.feedPosts = (state.feedPosts || []).filter(x => !(x.id === c.doc.id && x.cloud)); if (state.feedPosts.length !== n) ch = true; }
            else if (await importPostDoc(c.doc)) ch = true;
          }
          if (ch) { try { saveState(); } catch (e) {} try { if (typeof renderFeedPosts === 'function') renderFeedPosts(); } catch (e) {} }
        }).catch(fsErr);
      }
      C.startPostSync = function () {
        const uid = myUid(); if (!uid || !C.db) return;
        C.stopPostSync();
        const days = lastDays(3);
        const col = C.db.collection('posts');
        postSubs = [
          col.where('privacy', '==', 'public').where('day', 'in', days).onSnapshot(onPostSnap, fsErr),
          col.where('viewers', 'array-contains', uid).where('day', 'in', days).onSnapshot(onPostSnap, fsErr)
        ];
        setTimeout(() => { try { C.mirrorPosts(); } catch (e) {} }, 3000);
      };
      C.stopPostSync = function () { postSubs.forEach(f => { try { f(); } catch (e) {} }); postSubs = []; };
      C.loadUserPosts = async function (otherUid) { // ดูโปรไฟล์คนอื่น: โพสต์สาธารณะ + เฉพาะเพื่อน(ถ้าเป็นเพื่อนกัน)
        const uid = myUid(); if (!uid || !otherUid || !C.db) return 0;
        const col = C.db.collection('posts');
        const runs = await Promise.allSettled([
          col.where('authorUid', '==', otherUid).where('privacy', '==', 'public').limit(30).get(),
          col.where('authorUid', '==', otherUid).where('viewers', 'array-contains', uid).limit(30).get()
        ]);
        let n = 0;
        for (const r of runs) {
          if (r.status !== 'fulfilled') { fsErr(r.reason); continue; }
          for (const d of r.value.docs) { if (await importPostDoc(d)) n++; }
        }
        return n;
      };

      // ===== v2.91 แชตส่วนตัวข้ามเครื่อง""")
rep("""        Object.keys(dmSubs).forEach(k => { try { dmSubs[k](); } catch (e) {} delete dmSubs[k]; });
      };""", """        Object.keys(dmSubs).forEach(k => { try { dmSubs[k](); } catch (e) {} delete dmSubs[k]; });
        try { C.stopPostSync(); } catch (e) {}
      };""")
rep("""        setTimeout(() => { try { C.loadSuggestions(); } catch (e) {} }, 1500); // v2.90.5""",
"""        setTimeout(() => { try { C.loadSuggestions(); } catch (e) {} }, 1500); // v2.90.5
        try { C.startPostSync(); } catch (e) {} // v2.91.1""")
# รีเฟรชชุดผู้ชมเมื่อรายชื่อเพื่อนเปลี่ยน
rep("""        try { C.dmSyncFriends(); } catch (e) {} // v2.91""", """        try { C.dmSyncFriends(); } catch (e) {} // v2.91
        if (changed) { try { C.startPostSync(); } catch (e) {} } // v2.91.1 เพื่อนเปลี่ยน → ฟังโพสต์ใหม่ + อัปเดตผู้ชม""")
open(path, 'w', encoding='utf-8').write(s)

r = open('firestore.rules', encoding='utf-8').read()
old = "    match /adminLog/{id} {"
assert r.count(old) == 1
r = r.replace(old, """    // v2.91.1 โพสต์: อ่านได้ถ้าสาธารณะ / อยู่ในรายชื่อผู้ชม (เพื่อน) / เป็นเจ้าของ
    match /posts/{id} {
      allow read: if signedIn() && (resource.data.privacy == 'public' || request.auth.uid in resource.data.viewers || resource.data.authorUid == request.auth.uid);
      allow create, update: if signedIn() && inc().authorUid == request.auth.uid && id.split('_')[0] == request.auth.uid
        && inc().privacy in ['public', 'friends'] && inc().viewers.size() <= 400
        && (!('text' in inc()) || inc().text.size() <= 3000);
      allow delete: if signedIn() && resource.data.authorUid == request.auth.uid;
    }
    match /adminLog/{id} {""")
open('firestore.rules', 'w', encoding='utf-8').write(r)
print('ok')
