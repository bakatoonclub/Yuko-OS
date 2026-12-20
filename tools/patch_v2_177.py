import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.176.0';","const APP_VERSION = '2.177.0';")
# strong signals + skip + insights
rep("      window.yukoInterest = { learn, boost,","""      // v2.177 สัญญาณแรง: รีแอค/คอมเมนต์/บันทึก/แชร์/เปิดโปรไฟล์เจ้าของโพสต์ = สนใจมาก ; เลื่อนผ่านเร็ว = สนใจน้อยลงเล็กน้อย
      function strong(p, secEquiv) { if (off() || !p) return; learn(p, secEquiv || 12); }
      function skip(p) {
        if (off() || !p) return; const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu || p.authorId === cu.id) return;
        const o = load(); let ch = false;
        if (p.tag && o.tag[p.tag]) { o.tag[p.tag] = Math.max(0, o.tag[p.tag] - 0.25); ch = true; }
        const m = mediaOf(p); if (m && o.media[m]) { o.media[m] = Math.max(0, o.media[m] - 0.12); ch = true; }
        if (ch) save(o);
      }
      document.addEventListener('click', (e) => {
        try {
          const t = e.target; if (!t || !t.closest) return;
          const hit = t.closest('[data-rx],[data-add-cmt],[data-save-post],[data-share-post],[data-send-sticker],[data-eng="like"],[data-eng="csend"]'); if (!hit) return;
          const art = hit.closest('article[data-pid]'); if (!art) return;
          const post = (state.feedPosts || []).find(x => x.id === art.dataset.pid); if (post) strong(post, hit.matches('[data-add-cmt],[data-eng="csend"]') ? 16 : 11);
        } catch (er) {}
      }, true);
      function insights() {
        const o = load(); const top = (g, n) => Object.entries(o[g] || {}).filter(e => e[1] >= 0.4).sort((a, b) => b[1] - a[1]).slice(0, n);
        return { tag: top('tag', 5), media: top('media', 3), author: top('author', 5), kw: top('kw', 5), on: !off() };
      }
      window.yukoInterest = { learn, strong, skip, insights, setOn: function (v) { try { if (v) localStorage.removeItem('yuko_interest_off'); else localStorage.setItem('yuko_interest_off', '1'); } catch (e) {} }, boost,""")
open(p,'w',encoding='utf-8').write(s)
