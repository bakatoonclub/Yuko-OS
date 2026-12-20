"""v2.116.1 — แก้วิดีโอโพสต์แล้วดูไม่ได้หลังรีเฟรช: เก็บไฟล์วิดีโอใน IndexedDB ของเครื่อง แล้วเรียกคืนตอนเปิดแอป"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.116.0';", "const APP_VERSION = '2.116.1';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.116.1', date: '2026-12-20', items: ['แก้บั๊ก: โพสต์วิดีโอแล้วรีเฟรช/ปิดเปิดแอปเล่นไม่ได้ (ลิงก์ชั่วคราวหมดอายุ) — ตอนนี้เก็บไฟล์วิดีโอไว้ในที่เก็บของเครื่อง (IndexedDB) แล้วดึงกลับมาให้อัตโนมัติ ทั้งวิดีโอที่โพสต์และไลฟ์ย้อนหลัง • หมายเหตุ: คนอื่นยังดูวิดีโอไม่ได้จนกว่าจะมีที่เก็บไฟล์บน Cloud'] },\n")
rep("    // v2.116.0 แผงแชร์โพสต์\n", r"""    // v2.116.1 เก็บวิดีโอในเครื่อง (IndexedDB) กัน blob: URL หมดอายุ
    const __vdb = (() => { let p = null; return () => p || (p = new Promise((res, rej) => { try { const r = indexedDB.open('yuko_media', 1); r.onupgradeneeded = () => r.result.createObjectStore('v'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } })); })();
    function vidSave(key, blob) { return __vdb().then(db => new Promise((res, rej) => { const tx = db.transaction('v', 'readwrite'); tx.objectStore('v').put(blob, key); tx.oncomplete = res; tx.onerror = () => rej(tx.error); })).catch(() => {}); }
    function vidGet(key) { return __vdb().then(db => new Promise((res) => { const rq = db.transaction('v').objectStore('v').get(key); rq.onsuccess = () => res(rq.result || null); rq.onerror = () => res(null); })).catch(() => null); }
    async function rehydrateVideos() {
      let n = 0;
      for (const p of (state.feedPosts || [])) {
        if (!p || !p.media || p.media.type !== 'video' || !p.media.idbKey) continue;
        if (p.media.src && !/^blob:/.test(p.media.src)) continue;
        if (window.__rhDone && window.__rhDone.has(p.id) && p.media.src && /^blob:/.test(p.media.src) && window.__rhUrl && window.__rhUrl[p.id] === p.media.src) continue;
        const b = await vidGet(p.media.idbKey);
        if (b) { p.media.src = URL.createObjectURL(b); (window.__rhDone = window.__rhDone || new Set()).add(p.id); (window.__rhUrl = window.__rhUrl || {})[p.id] = p.media.src; n++; }
      }
      if (n) { try { renderFeedPosts(); renderMyTimelinePosts && renderMyTimelinePosts(); } catch (e) {} }
    }
    setTimeout(() => rehydrateVideos(), 1500); setTimeout(() => rehydrateVideos(), 5000);
    // v2.116.0 แผงแชร์โพสต์
""")
rep("      try { notifyMentions(txt, postId); } catch (e) {}\n", "      try { notifyMentions(txt, postId); } catch (e) {}\n      if (mediaSnap && mediaSnap.type === 'video' && mediaSnap.blob && state.feedPosts[0] && state.feedPosts[0].media) { state.feedPosts[0].media.idbKey = postId; vidSave(postId, mediaSnap.blob); }\n")
rep("              id: 'live_replay_' + Date.now(),", "              id: (window.__lrId = 'live_replay_' + Date.now()),")
rep("media: { type: 'video', src: replayUrl, isLiveReplay: true, compressed: true },", "media: { type: 'video', src: replayUrl, isLiveReplay: true, compressed: true, idbKey: (vidSave(window.__lrId, blob), window.__lrId) },")
open(path, 'w', encoding='utf-8').write(s)
