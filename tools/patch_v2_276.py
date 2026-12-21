p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("const APP_VERSION = '2.275.2';","const APP_VERSION = '2.276.0';")
rep("      { v: '2.275.2', date:","      { v: '2.276.0', date: '2026-12-21', how: ['ฟีดสาธารณะ (โพสต์ Story โน้ต) อ่านผ่านสำเนาที่ Cloudflare เก็บไว้ 60 วินาที ทุกคนใช้สำเนาเดียวกัน Firestore ถูกอ่านน้อยลงมากและไม่ขึ้นกับจำนวนผู้ใช้', 'ถ้าสำเนาใช้ไม่ได้ แอปสลับกลับไปอ่านตรงจาก Firestore เอง'], pub: ['โหลดฟีดเร็วและเสถียรขึ้น แม้ผู้ใช้เยอะ'], items: ['โพสต์ Story และโน้ตของคนอื่นโหลดเสถียรขึ้น แม้มีคนใช้งานพร้อมกันเยอะ'] },\n      { v: '2.275.2', date:")
rep("      C.startStorySync = function (force) {","""      /* v2.276 อ่านฟีดสาธารณะผ่านสำเนาของ Worker (แคช 60 วิ) • ล้มเหลว 2 ครั้งติด → ใช้ listener ตรงเดิมเป็นตัวสำรอง */
      C.feedPull = function (kind, handler, haveFn, fallback) {
        let stopped = false, fails = 0, fbUn = null, timer = null, at = 0; const seen = new Set();
        async function pull() {
          if (stopped || fbUn || !C.user) return; at = Date.now();
          try {
            const tok = await C.user.getIdToken();
            const have = (haveFn() || []).concat(Array.from(seen)).slice(0, 2500);
            const r = await fetch(CLD_WORKER, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ op: 'feed', kind: kind, have: have }) });
            const j = r.ok ? await r.json() : null; if (!j || !j.ok) throw new Error('feed');
            fails = 0; const ch = (j.docs || []).map(x => { seen.add(x.id); return { type: 'added', doc: { id: x.id, exists: true, data: () => x.d } }; });
            if (ch.length) handler({ docChanges: () => ch });
          } catch (e) { if (++fails >= 2 && !stopped) { try { fbUn = fallback(); } catch (e2) {} } }
        }
        const vis = () => { if (document.visibilityState === 'visible' && Date.now() - at > 45000) pull(); };
        document.addEventListener('visibilitychange', vis);
        pull(); timer = setInterval(() => { if (document.visibilityState === 'visible') pull(); }, 60000);
        return function () { stopped = true; clearInterval(timer); document.removeEventListener('visibilitychange', vis); if (fbUn) { try { fbUn(); } catch (e) {} } };
      };
      C.startStorySync = function (force) {""")
rep("C.db.collection('stories').where('public', '==', true).where('day', 'in', days).onSnapshot(__onStory, () => {})];","C.feedPull('stories', __onStory, () => (state.stories || []).filter(x => x && x.cloud).map(x => x.id), () => C.db.collection('stories').where('public', '==', true).where('day', 'in', days).onSnapshot(__onStory, () => {}))];")
rep("storySubs.push(C.db.collection('notes').where('public', '==', true).limit(80).onSnapshot(__onNote, () => {}));","storySubs.push(C.feedPull('notes', __onNote, () => [], () => C.db.collection('notes').where('public', '==', true).limit(80).onSnapshot(__onNote, () => {})));")
rep("          col.where('privacy', '==', 'public').where('day', 'in', days).onSnapshot(onPostSnap, fsErr),","          C.feedPull('posts', onPostSnap, () => (state.feedPosts || []).filter(x => x && x.cloud).map(x => x.id), () => col.where('privacy', '==', 'public').where('day', 'in', days).onSnapshot(onPostSnap, fsErr)),")
open(p,'w',encoding='utf-8').write(s)
