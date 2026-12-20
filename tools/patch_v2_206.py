p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# A) jitter in score
rep("return { ...p, _rankScore: recencyScore + boost,","const __jh = (() => { let h = 0; const k = String(p.id) + '|' + (window.__rwFeedSeed || 0); for (let i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) >>> 0; return (h % 1000) / 1000; })();\n        const __jit = (isFriendOrMine ? 30 : 110) * __jh + (__jh > 0.9 ? 90 : 0); // สลับสับเปลี่ยน + สุ่มสำรวจโพสต์ใหม่ๆ\n        return { ...p, _rankScore: recencyScore + boost + __jit,")
# diversity wrapper
rep("    function sortFeedByAffinity(posts, cu) {","""    window.__rwFeedSeed = Date.now();
    function sortFeedByAffinity(posts, cu) {
      const out = sortFeedByAffinity0(posts, cu); const res = [], later = [];
      // กระจายผู้โพสต์: ไม่ให้คนเดียวกันขึ้นติดกันเกิน 2 โพสต์ (ยกเว้นไม่มีตัวอื่นเหลือ)
      const q = out.slice(); while (q.length) {
        let i = q.findIndex(x => !(res.length >= 2 && res[res.length - 1].authorId === x.authorId && res[res.length - 2].authorId === x.authorId));
        if (i < 0) i = 0; res.push(q.splice(i, 1)[0]);
      }
      return res;
    }
    function sortFeedByAffinity0(posts, cu) {""")
# module
mod=r'''    // ===== v2.206 ฟีดสลับตามพฤติกรรม + เปิดแอปใหม่รีเฟรชอัตโนมัติ + กู้ข้อความที่พิมพ์ค้าง =====
    (function () {
      const KEY = 'rw_drafts_v2', SKIP = /pass|otp|code|pin|search|query|^q$|filter|email|token|secret|phone/i;
      const $all = () => document.querySelectorAll('textarea,input[type=text],input:not([type])');
      const keyOf = (el) => el.id + (el.id === 'dmChatInput' ? '@' + (typeof activeDmPeerId !== 'undefined' ? activeDmPeerId : '') : (el.dataset && el.dataset.peer ? '@' + el.dataset.peer : ''));
      const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } };
      const save = (o) => { try { if (Object.keys(o).length) localStorage.setItem(KEY, JSON.stringify(o)); else localStorage.removeItem(KEY); } catch (e) {} };
      let ready = false;
      function snap() {
        if (!ready) return; try {
          const o = load(), now = Date.now(); let ch = false;
          Object.keys(o).forEach(k => { if (now - (o[k].ts || 0) > 48 * 3600000) { delete o[k]; ch = true; } });
          $all().forEach(el => {
            if (!el.id || el.disabled || SKIP.test(el.id) || el.type === 'password') return; const k = keyOf(el); const v = el.value;
            if (v && v.trim() && v.length < 5000) { if (!o[k] || o[k].v !== v) { o[k] = { v, ts: now }; ch = true; } }
            else if (o[k]) { delete o[k]; ch = true; }
          });
          if (ch) save(o);
        } catch (e) {}
      }
      let toasted = false;
      function restore() {
        try {
          const o = load(); let n = 0;
          $all().forEach(el => {
            if (!el.id || el.value || el.disabled) return; const k = keyOf(el); const d = o[k]; if (!d || !d.v) return;
            el.value = d.v; n++; if (el.tagName === 'TEXTAREA') { el.style.height = 'auto'; el.style.height = Math.min(el.scrollHeight, 160) + 'px'; }
          });
          if (n && !toasted) { toasted = true; showToast('กู้คืนข้อความที่พิมพ์ค้างไว้ให้แล้วค่ะ ✍️', 'success'); setTimeout(() => { toasted = false; }, 20000); }
        } catch (e) {}
      }
      window.rwDrafts = { snap, restore };
      [1500, 4000, 10000, 30000].forEach(ms => setTimeout(() => { restore(); if (ms >= 4000) ready = true; }, ms));
      setInterval(snap, 4000);
      document.addEventListener('focusin', (e) => { const el = e.target; if (el && el.id && !el.value && /^(TEXTAREA|INPUT)$/.test(el.tagName)) restore(); }, true);
      document.addEventListener('pagehide', snap);
      // ล้มแล้วลองใหม่ + กู้ช่องพิมพ์หลังวาดฟีดใหม่
      const _rf = window.renderFeedPosts;
      if (typeof _rf === 'function' && !_rf.__rw206) {
        const w = function () { try { return _rf.apply(this, arguments); } catch (e) { try { const L = JSON.parse(localStorage.getItem('rw_err_log') || '[]'); L.push({ m: String(e && e.message || e).slice(0, 160), t: Date.now() }); localStorage.setItem('rw_err_log', JSON.stringify(L.slice(-30))); } catch (x) {} try { return _rf.apply(this, arguments); } catch (e2) {} } finally { setTimeout(restore, 60); } };
        w.__rw206 = 1; window.renderFeedPosts = w;
      }
      // เปิดแอปกลับมา (ปิด/พับจอไปนาน) → สลับฟีดใหม่ทันที โดยเก็บข้อความที่พิมพ์ค้างไว้ก่อน
      let hiddenAt = 0;
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) { hiddenAt = Date.now(); snap(); return; }
        if (!hiddenAt || Date.now() - hiddenAt < 120000) return; hiddenAt = 0;
        try {
          snap(); window.__rwFeedSeed = Date.now(); const call = (fn) => { try { if (typeof window[fn] === 'function') window[fn](); } catch (e) {} };
          call('renderFeedPosts'); call('renderPeopleYouMayKnow'); call('renderStoriesAndNotes'); call('updateDmUnreadBadge');
          try { const C = window.YukoCloud; if (C && C.dmSyncFriends) C.dmSyncFriends(); } catch (e) {}
          setTimeout(restore, 120); try { checkForNewVersion(false); } catch (e) {}
          showToast('รีเฟรชฟีดใหม่ให้แล้วค่ะ 🔄', 'info');
        } catch (e) {}
      });
      // เรียนรู้จากคลิปที่ดูจริง (ดู ≥4 วินาที)
      const seenV = new Set();
      document.addEventListener('timeupdate', (e) => {
        try { const v = e.target; if (!v || v.tagName !== 'VIDEO' || v.currentTime < 4) return; const a = v.closest && v.closest('article[data-pid]'); if (!a || seenV.has(a.dataset.pid)) return; seenV.add(a.dataset.pid);
          const po = (state.feedPosts || []).find(x => x.id === a.dataset.pid); if (!po || po.authorId === state.currentUserId) return; if (typeof learnSai === 'function') learnSai(po, 5); if (typeof recordProfileInteraction === 'function') recordProfileInteraction(po.authorId, 'view'); saveState();
        } catch (x) {}
      }, true);
    })();

'''
k=s.index("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
s=s[:k]+mod+s[k:]
rep("const APP_VERSION = '2.205.0';","const APP_VERSION = '2.206.0';")
rep("      { v: '2.205.0',","      { v: '2.206.0', date: '2026-12-20', how: ['ฟีดสลับลำดับตามความเหมาะสมทุกครั้งที่รีเฟรช ไม่ซ้ำเดิม และกระจายผู้โพสต์ไม่ให้คนเดียวขึ้นติดกัน', 'ปิดแอปไปนานกว่า 2 นาทีแล้วกลับมา ฟีดรีเฟรชให้เอง', 'ข้อความที่พิมพ์ค้าง (แคปชัน คอมเมนต์ แชต ตอบ Story ฯลฯ) กู้คืนให้เองหลังปิด/เปิดแอปใหม่'], pub: ['ฟีดไม่จำเจ เรียนรู้จากคลิปที่ดูจริงและคนที่รีแอคบ่อย', 'กู้ข้อความที่พิมพ์ค้างอัตโนมัติ ไม่ต้องพิมพ์ใหม่', 'เสถียรขึ้น: วาดฟีดล้มเหลวจะลองใหม่เอง และจดบันทึกข้อผิดพลาด'], items: ['sortFeedByAffinity jitter+diversity, rwDrafts snap/restore (rw_drafts_v2), reopen refresh, video watch learning, renderFeedPosts retry'] },\n      { v: '2.205.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.205.0**","**v2.206.0**",1).rstrip('\n')+"\n- v2.206: ฟีดสลับ+กระจายผู้โพสต์, เปิดแอปใหม่รีเฟรช, กู้ข้อความพิมพ์ค้าง (rw_drafts_v2)\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
