"""v2.145.0 ล้างช่องคอมเมนต์หลังส่ง + แจ้งเตือน (มีเสียง) เมื่อมีคนคอมเมนต์/รีแอคโพสต์เรา ทั้งในเครื่องและข้ามเครื่อง (Cloud)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.144.0';", "const APP_VERSION = '2.145.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.145.0', date: '2026-12-20', pub: ['ส่งคอมเมนต์แล้วช่องพิมพ์จะล้างทันที', 'มีคนคอมเมนต์หรือถูกใจ/รีแอคโพสต์ของคุณ จะขึ้นแจ้งเตือนที่กระดิ่นพร้อมเสียง'], items: ['แก้ข้อความค้างในช่องคอมเมนต์: handler ล้าง input ก่อน renderFeedPosts (กลไก __keep เดิมเก็บข้อความไว้)', 'คอมเมนต์/รีแอคโพสต์ในเครื่อง → pushSystemNotification ไปหาเจ้าของโพสต์', 'Cloud: ฟัง posts/{uid_pid}/likes|comments ของโพสต์ตัวเอง 15 โพสต์ล่าสุด แจ้งเฉพาะรายการใหม่ (dedupe ด้วย localStorage yuko_ntf_seen_<uid>)', 'ปลดล็อกเสียงเตือนบน iOS ด้วยการแตะครั้งแรก'] },\n")
# 1 clear input on local comment
rep("""          delete pendingCmtImages[pid];
          saveState();
          renderFeedPosts();""", """          delete pendingCmtImages[pid];
          if (inp) inp.value = '';
          try {
            if (cu && post.authorId && post.authorId !== cu.id && post.authorId !== 'guest' && typeof pushSystemNotification === 'function') {
              pushSystemNotification({ type: 'comment', toUserId: post.authorId, fromId: cu.id, fromName: cu.displayName || cu.username, fromAvatar: cu.avatar || '', title: `${cu.displayName || cu.username} คอมเมนต์โพสต์ของคุณ`, body: txt || '[รูปภาพ]', targetPostId: post.id });
            }
          } catch (e) {}
          saveState();
          renderFeedPosts();""")
# 2 notify local reaction
rep("""            if (post.authorId && post.authorId !== 'guest' && post.authorId !== myKey) recordProfileInteraction(post.authorId, 'react');""",
"""            if (post.authorId && post.authorId !== 'guest' && post.authorId !== myKey) recordProfileInteraction(post.authorId, 'react');
            try {
              if (cu && post.authorId && post.authorId !== 'guest' && post.authorId !== cu.id && typeof pushSystemNotification === 'function') {
                const rl = (FEED_REACTIONS.find(x => x.k === rk) || {}).label || 'รีแอค';
                pushSystemNotification({ type: 'like', reaction: rk, toUserId: post.authorId, fromId: cu.id, fromName: cu.displayName || cu.username, fromAvatar: cu.avatar || '', title: `${cu.displayName || cu.username} ${rl} โพสต์ของคุณ`, body: String(post.text || '').slice(0, 60), targetPostId: post.id });
              }
            } catch (e) {}""")
# 3 cloud comment send: clear first
rep("""await pref(a.ek, a.ep, a.eid).collection('comments').add({ authorUid: uid(), authorName: me.displayName || me.username || '', ts: Date.now(), text: tx.slice(0, 500) }); inp.value = ''; }""",
"""inp.value = ''; try { await pref(a.ek, a.ep, a.eid).collection('comments').add({ authorUid: uid(), authorName: me.displayName || me.username || '', ts: Date.now(), text: tx.slice(0, 500) }); } catch (e3) { inp.value = tx; throw e3; } }""")
# 4 watcher + audio unlock, append before a2hs script
rep("<script>\n/* v2.138.0 บังคับติดตั้ง", """<script>
/* v2.145.0 แจ้งเตือนข้ามเครื่อง: คนอื่นถูกใจ/คอมเมนต์โพสต์ของเรา + ปลดล็อกเสียง */
(function () {
  var unlocked = false;
  function unlock() {
    if (unlocked) return; unlocked = true;
    try { var AC = window.AudioContext || window.webkitAudioContext; if (AC) { var c = new AC(); var b = c.createBuffer(1, 1, 22050); var s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0); if (c.resume) c.resume(); } } catch (e) {}
  }
  ['touchstart', 'pointerdown', 'click', 'keydown'].forEach(function (ev) { document.addEventListener(ev, unlock, { once: true, passive: true, capture: true }); });
  var subs = {}, started = false;
  function seenKey(uid) { return 'yuko_ntf_seen_' + uid; }
  function loadSeen(uid) { try { return JSON.parse(localStorage.getItem(seenKey(uid)) || '[]'); } catch (e) { return []; } }
  function saveSeen(uid, arr) { try { localStorage.setItem(seenKey(uid), JSON.stringify(arr.slice(-500))); } catch (e) {} }
  function tick() {
    try {
      var C = window.YukoCloud; if (!(C && C.ready && C.user && typeof state !== 'undefined')) return;
      var me = (state.users || []).find(function (x) { return x.id === state.currentUserId; });
      if (!me || me.cloudUid !== C.user.uid) return;
      var uid = C.user.uid;
      var key = 'yuko_ntf_last_' + uid; var last = Number(localStorage.getItem(key) || 0);
      if (!last) { last = Date.now(); localStorage.setItem(key, String(last)); }
      var seen = loadSeen(uid);
      var mine = (state.feedPosts || []).filter(function (p) { return p && p.authorId === me.id && p._cs; }).slice(0, 15);
      mine.forEach(function (p) {
        var docId = uid + '_' + p.id; if (subs[docId]) return;
        var ref = C.db.collection('posts').doc(docId); var un = [];
        function handle(kind, d) {
          var x = d.data() || {}; var by = kind === 'l' ? d.id : x.authorUid; if (!by || by === uid) return;
          var t = Number(x.ts || x.at || 0); var k = kind + docId + (kind === 'l' ? by : d.id);
          if (seen.indexOf(k) >= 0) return; seen.push(k); saveSeen(uid, seen);
          if (t && t < last) return;
          var fire = function (u) {
            var nm = (u && (u.displayName || u.username)) || x.authorName || 'สมาชิก';
            pushSystemNotification(kind === 'l'
              ? { type: 'like', reaction: 'like', toUserId: me.id, fromId: (u && u.id) || by, fromName: nm, fromAvatar: (u && u.avatar) || '', title: nm + ' ถูกใจโพสต์ของคุณ', body: String(p.text || '').slice(0, 60), targetPostId: p.id }
              : { type: 'comment', toUserId: me.id, fromId: (u && u.id) || by, fromName: nm, fromAvatar: (u && u.avatar) || '', title: nm + ' คอมเมนต์โพสต์ของคุณ', body: String(x.text || '').slice(0, 80), targetPostId: p.id });
          };
          try { C.userForUid(by).then(fire).catch(function () { fire(null); }); } catch (e) { fire(null); }
        }
        un.push(ref.collection('likes').limit(100).onSnapshot(function (sn) { sn.docChanges().forEach(function (c) { if (c.type === 'added') handle('l', c.doc); }); }, function () {}));
        un.push(ref.collection('comments').limit(100).onSnapshot(function (sn) { sn.docChanges().forEach(function (c) { if (c.type === 'added') handle('c', c.doc); }); }, function () {}));
        subs[docId] = un;
      });
      localStorage.setItem(key, String(Date.now()));
    } catch (e) {}
  }
  setInterval(tick, 20000); setTimeout(tick, 6000);
})();
</script>
<script>
/* v2.138.0 บังคับติดตั้ง""")
open(path, 'w', encoding='utf-8').write(s)
