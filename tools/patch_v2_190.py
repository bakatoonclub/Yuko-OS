p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
js=r'''    // v2.190 กดแท็บซ้ำ/ดับเบิลคลิก = รีเฟรช + เอฟเฟกต์คอมเมนต์/โพสต์ (สั่น เสียง ประกาย) + เลื่อนกลับมาที่โพสต์
    (function rwTabAndCmtFx() {
      function css() {
        if (document.getElementById('rwFxCss2')) return;
        const st = document.createElement('style'); st.id = 'rwFxCss2';
        st.textContent = '@keyframes rwShake{0%,100%{transform:translateX(0) rotate(0)}15%{transform:translateX(-7px) rotate(-.8deg)}30%{transform:translateX(6px) rotate(.7deg)}45%{transform:translateX(-5px) rotate(-.5deg)}60%{transform:translateX(4px) rotate(.4deg)}80%{transform:translateX(-2px)}}.rw-shake{animation:rwShake .6s cubic-bezier(.36,.07,.19,.97)}@keyframes rwGlow{0%{box-shadow:0 0 0 0 rgba(125,170,255,.0)}30%{box-shadow:0 0 0 3px rgba(160,200,255,.85),0 0 40px rgba(160,200,255,.55)}100%{box-shadow:0 0 0 0 rgba(125,170,255,0)}}.rw-glow{animation:rwGlow 1.3s ease-out}@keyframes rwSpin{to{transform:rotate(360deg)}}#rwRefPill{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 64px);transform:translate(-50%,-20px);opacity:0;z-index:9300;padding:8px 16px;border-radius:999px;background:rgba(15,23,42,.94);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:12px;font-weight:700;transition:all .3s cubic-bezier(.3,1.4,.5,1)}#rwRefPill.on{opacity:1;transform:translate(-50%,0)}#rwRefPill i{display:inline-block;animation:rwSpin .7s linear infinite;font-style:normal;margin-right:6px}';
        document.head.appendChild(st);
      }
      function pill(txt) {
        css(); let d = document.getElementById('rwRefPill'); if (!d) { d = document.createElement('div'); d.id = 'rwRefPill'; document.body.appendChild(d); }
        d.innerHTML = '<i>🔄</i>' + txt; void d.offsetWidth; d.classList.add('on'); clearTimeout(d.__t); d.__t = setTimeout(() => d.classList.remove('on'), 1100);
      }
      let last = { tab: '', t: 0 };
      function refresh(tab) {
        pill('กำลังรีเฟรช...');
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
        const C = window.YukoCloud; const call = (fn) => { try { if (typeof window[fn] === 'function') window[fn](); } catch (e) {} };
        try {
          if (tab === 'home') { call('renderFeedPosts'); call('renderPeopleYouMayKnow'); call('renderStoriesAndNotes'); call('checkPendingFriendRequestAlerts'); }
          else if (tab === 'friends-chat') { call('renderFriendsChatTab'); call('updateDmUnreadBadge'); if (C && C.dmSyncFriends) C.dmSyncFriends(); }
          else if (tab === 'profile') { call('renderProfileTimeline'); call('renderProfileFacebookExtras'); call('renderAvatars'); }
          else if (tab === 'notifications') call('renderNotificationsTab');
          else if (tab === 'menu') call('renderMenuHub');
          else if (typeof switchTab === 'function') switchTab(tab);
          if (C && C.startFriendSync && C.user) { try { C.startFriendSync(); } catch (e) {} }
          if (typeof ensureLucideIcons === 'function') ensureLucideIcons(4);
        } catch (e) {}
        try { if (navigator.vibrate) navigator.vibrate(15); } catch (e) {}
      }
      document.addEventListener('click', (e) => {
        const b = e.target && e.target.closest && e.target.closest('[data-tab]'); if (!b || !b.classList.contains('nav-btn')) return;
        const tab = b.dataset.tab, now = Date.now();
        if (tab === last.tab && now - last.t < 600) { last = { tab: '', t: 0 }; refresh(tab); return; }
        last = { tab, t: now };
      }, true);
      function snd() {
        try { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const c = new AC(), t = c.currentTime;
          [[784, 0], [1175, .08], [1568, .17]].forEach(([f, d]) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t + d); g.gain.exponentialRampToValueAtTime(.12, t + d + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d + .35); o.connect(g); g.connect(c.destination); o.start(t + d); o.stop(t + d + .4); });
          setTimeout(() => { try { c.close(); } catch (e) {} }, 900); } catch (e) {}
      }
      function burst(x, y) {
        css(); const em = ['✨', '💫', '⭐', '✦'];
        for (let i = 0; i < 14; i++) {
          const d = document.createElement('div'); d.className = 'rw-spark'; d.textContent = em[i % em.length]; const a = Math.random() * Math.PI * 2, r = 40 + Math.random() * 90;
          d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.setProperty('--sx', Math.cos(a) * r + 'px'); d.style.setProperty('--sy', Math.sin(a) * r + 'px'); d.style.setProperty('--sr', (Math.random() * 360 - 180) + 'deg'); d.style.fontSize = (12 + Math.random() * 12) + 'px';
          document.body.appendChild(d); setTimeout(() => d.remove(), 1400);
        }
        const r = document.createElement('div'); r.className = 'rw-ring'; r.style.left = x + 'px'; r.style.top = y + 'px'; document.body.appendChild(r); setTimeout(() => r.remove(), 1200);
      }
      function fx(btn, findPost) {
        css(); const rc = btn.getBoundingClientRect(); burst(rc.left + rc.width / 2, rc.top + rc.height / 2); snd();
        try { if (navigator.vibrate) navigator.vibrate([12, 30, 12]); } catch (e) {}
        const art = findPost(); if (art) { art.classList.remove('rw-shake', 'rw-glow'); void art.offsetWidth; art.classList.add('rw-shake', 'rw-glow'); setTimeout(() => art.classList.remove('rw-shake', 'rw-glow'), 1400); }
        // หลังรีเรนเดอร์: ถ้าโพสต์เลื่อนหนีออกนอกจอ ให้เลื่อนกลับมาที่โพสต์นั้น
        [450, 1100].forEach(ms => setTimeout(() => { const a2 = findPost(); if (!a2) return; const q = a2.getBoundingClientRect(); if (q.bottom < 60 || q.top > innerHeight - 120) a2.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, ms));
      }
      document.addEventListener('click', (e) => {
        const t = e.target; if (!t || !t.closest) return;
        const lb = t.closest('[data-add-cmt]');
        if (lb) { const pid = lb.dataset.addCmt; const inp = document.getElementById('cmt_in_' + pid); const has = (inp && inp.value.trim()) || (typeof pendingCmtImages !== 'undefined' && pendingCmtImages[pid]); if (has) fx(lb, () => document.querySelector('article[data-pid="' + pid + '"]')); return; }
        const cb = t.closest('[data-eng="csend"]');
        if (cb) { const bar = cb.closest('[data-ebox]'); const inp = bar && bar.querySelector('[data-ein]'); if (!inp || !inp.value.trim()) return;
          const an = bar.previousElementSibling && bar.previousElementSibling.querySelector('[data-eid]'); const eid = an && an.dataset.eid;
          const find = () => (bar.isConnected ? bar : (eid ? document.querySelector('[data-ebar="' + eid + '"]') : null)); fx(cb, () => { const x = find(); return x ? (x.closest('article') || x) : null; }); return; }
        const pb = t.closest('#btnPublishFeedPost');
        if (pb) { const tx = document.getElementById('feedComposerInput'); if (tx && !tx.value.trim() && !(typeof pendingFeedMedia !== 'undefined' && pendingFeedMedia)) return; fx(pb, () => null); }
      }, true);
    })();

'''
k=s.index("    // v2.119.0 วิดีโอเล่นอัตโนมัติตอนเลื่อน")
s=s[:k]+js+s[k:]
rep("const APP_VERSION = '2.189.0';","const APP_VERSION = '2.190.0';")
rep("      { v: '2.189.0',","      { v: '2.190.0', date: '2026-12-20', how: ['กดปุ่มโฮม/แชต/เมนูที่หน้าปัจจุบันซ้ำสองครั้งติดกัน = รีเฟรชทันที', 'ส่งคอมเมนต์/ตอบคอมเมนต์/โพสต์แล้วจะมีเสียง ประกาย และโพสต์สั่นเบาๆ'], pub: ['กดแท็บซ้ำ (ดับเบิลคลิก) เพื่อรีเฟรชฟีด/แชต/โปรไฟล์/แจ้งเตือน', 'คอมเมนต์ ตอบคอมเมนต์ และโพสต์มีแอนิเมชันสั่น เสียง และเอฟเฟกต์ประกายแบบเวทมนตร์', 'ถ้าหน้าเลื่อนหนีหลังส่งคอมเมนต์ จะเลื่อนกลับมาที่โพสต์นั้นให้อัตโนมัติ'], items: ['rwTabAndCmtFx: capture click บน .nav-btn[data-tab] (ซ้ำ <600ms → refresh), fx สำหรับ [data-add-cmt], [data-eng=csend], #btnPublishFeedPost, scrollIntoView หลังรีเรนเดอร์'] },\n      { v: '2.189.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.189.0**","**v2.190.0**",1).rstrip('\n')+"\n- v2.190: กดแท็บซ้ำ=รีเฟรช; เอฟเฟกต์คอมเมนต์/ตอบ/โพสต์ (สั่น+เสียง+ประกาย) + เลื่อนกลับมาที่โพสต์\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
