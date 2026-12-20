p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)

# ---- permission 'announce'
rep("['viewReports', 'ดูรายงาน']];","['viewReports', 'ดูรายงาน'], ['announce', '📢 โพสต์ประกาศทางการ']];")
rep("        PERMS.forEach(([k]) => { all[k] = true; });\n        if (role === 'owner' || role === 'admin') return all;","        PERMS.forEach(([k]) => { all[k] = true; });\n        all.announce = (role === 'owner'); // สิทธิ์ประกาศ: เจ้าของเท่านั้นเป็นค่าเริ่มต้น ที่เหลือต้องติ๊กให้ (ตามยศ/สิทธิ์)\n        if (role === 'owner' || role === 'admin') return all;")
# ---- composer checkbox
rep('<button type="button" id="btnPublishFeedPost" class=','<label id="feedOfficialWrap" class="hidden h-9 px-3 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-100 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer select-none"><input id="feedOfficialChk" type="checkbox" class="w-4 h-4 accent-amber-400"><span>📢 ประกาศ (ขึ้นบนสุด+แจ้งทุกคน)</span></label>\n              <button type="button" id="btnPublishFeedPost" class=')
rep("        adult: Boolean(document.getElementById('feedAdultChk')?.checked && viewerIsAdult()),\n        location: (typeof activeFeedCheckin","        adult: Boolean(document.getElementById('feedAdultChk')?.checked && viewerIsAdult()),\n        official: (() => { const c = document.getElementById('feedOfficialChk'); const v = !!(c && c.checked && window.rwCanAnnounce && window.rwCanAnnounce()); if (c) c.checked = false; return v; })(),\n        location: (typeof activeFeedCheckin")
# ---- cloud mirror / import
rep("const sig = [priv, p.adult ? 1 : 0,","const sig = [priv, p.adult ? 1 : 0, p.official ? 1 : 0,")
rep("vurl, ...(p.adult ? { adult: true } : {}),","vurl, ...(p.adult ? { adult: true } : {}), ...(p.official ? { official: true } : {}),")
rep("adult: m.adult === true,","adult: m.adult === true, official: m.official === true,")
# ---- rwOfficial → flag based
a=s.index("    window.rwOfficial = function (p) {"); b=s.index("    (function () {\n      const st = document.createElement('style');\n      st.textContent = '.rw-official{")
s=s[:a]+"""    window.rwOfficial = function (p) { return !!(p && p.official === true); };
    window.rwCanAnnounce = function () { const C = window.YukoCloud; return !!(C && C.ready && C.user && (C.myRole === 'owner' || (C.myPerms && C.myPerms.announce === true))); };
    window.rwOffLabel = function (p) {
      try { const u = (state.users || []).find(x => x.id === p.authorId); const uid = u && u.cloudUid; const r = (window.YUKO_RANKS || {})[uid]; if (r === 'owner') return '👑 ประกาศจากเจ้าของระบบ'; const nm = u ? (u.displayName || u.username) : ''; return '📢 ประกาศทางการ' + (nm ? ' • ' + nm : ''); } catch (e) { return '📢 ประกาศทางการ'; }
    };
    setInterval(() => { try { const w = document.getElementById('feedOfficialWrap'); if (w) w.classList.toggle('hidden', !window.rwCanAnnounce()); } catch (e) {} }, 2500);
"""+s[b:]
rep("'<div class=\"rw-off-rib\"><span>👑 ประกาศจากเจ้าของระบบ</span>","'<div class=\"rw-off-rib\"><span>' + window.rwOffLabel(p) + '</span>")
rep("title: '👑 ประกาศจากเจ้าของระบบ', body:","title: '📢 ' + window.rwOffLabel(p).replace(/^\\S+\\s/, ''), body:")
rep("fromName: '👑 เจ้าของระบบ',","fromName: '📢 ประกาศทางการ',")
rep("font-size:13px\">ประกาศจากเจ้าของระบบ' + (fresh.length","font-size:13px\">' + window.rwOffLabel(top).replace(/^\\S+\\s/, '') + (fresh.length")

# ---- Story: backup/restore own stories so they can be re-viewed until expiry
mod = r"""    // ===== v2.214 Story ของฉันกลับมาดูซ้ำได้จนหมดเวลา (สำรอง+กู้อัตโนมัติ ถ้าหายจากรายการ) =====
    (function () {
      const K = 'rw_my_stories_v1', D = 'rw_story_del_v1';
      const me = () => (state.users || []).find(x => x.id === state.currentUserId);
      const rd = (k, f) => { try { return JSON.parse(localStorage.getItem(k) || f); } catch (e) { return JSON.parse(f); } };
      function backup() { try { const cu = me(); if (!cu) return; const now = Date.now(); const keep = (state.stories || []).filter(s => s && s.authorId === cu.id && !s.cloud && (s.expiresAt || 0) > now && !(s.media && s.media.src && String(s.media.src).length > 350000)).slice(0, 12); if (keep.length || rd(K, '{}').u === cu.id) localStorage.setItem(K, JSON.stringify({ u: cu.id, l: keep })); } catch (e) {} }
      function restore() {
        try {
          const cu = me(); if (!cu) return false; const b = rd(K, '{}'); if (b.u !== cu.id || !Array.isArray(b.l)) return false;
          const del = rd(D, '[]'); const now = Date.now(); if (!Array.isArray(state.stories)) state.stories = []; let n = 0;
          b.l.forEach(s => { if (s && s.id && (s.expiresAt || 0) > now && !del.includes(s.id) && !state.stories.some(x => x.id === s.id)) { state.stories.push(s); n++; } });
          if (n) { try { saveState(); } catch (e) {} try { const L = JSON.parse(localStorage.getItem('rw_err_log') || '[]'); L.push({ m: 'story-restored x' + n, t: now }); localStorage.setItem('rw_err_log', JSON.stringify(L.slice(-30))); } catch (e) {} }
          return n > 0;
        } catch (e) { return false; }
      }
      window.rwStoryDeleted = (id) => { try { const d = rd(D, '[]'); d.push(id); localStorage.setItem(D, JSON.stringify(d.slice(-100))); } catch (e) {} };
      const w0 = window.renderStoriesAndNotes;
      if (typeof w0 === 'function' && !w0.__rw214) { const w = function () { restore(); const r = w0.apply(this, arguments); backup(); return r; }; w.__rw214 = 1; window.renderStoriesAndNotes = w; }
      setTimeout(() => { if (restore()) { try { renderStoriesAndNotes(); window.rwMyStories && window.rwMyStories(); } catch (e) {} } }, 1800);
      setInterval(backup, 30000);
    })();
"""
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]
rep("      state.stories = (state.stories || []).filter(s => s.id !== viewingStoryId);","      try { window.rwStoryDeleted && window.rwStoryDeleted(viewingStoryId); } catch (e) {}\n      state.stories = (state.stories || []).filter(s => s.id !== viewingStoryId);")

rep("const APP_VERSION = '2.213.0';","const APP_VERSION = '2.214.0';")
rep("      { v: '2.213.0',","      { v: '2.214.0', date: '2026-12-20', how: ['Story ของฉันกดดูซ้ำได้เรื่อยๆ จนหมดเวลาที่ตั้ง (12/24 ชม.) — ถ้ารายการหายไประบบกู้คืนให้เองจากสำเนาในเครื่อง (ถ้ากดลบเองจะไม่กู้)', 'ประกาศทางการเป็นตัวเลือกตอนโพสต์: ติ๊ก 📢 ประกาศ เห็นเฉพาะเจ้าของและสมาชิกที่ได้สิทธิ์ใหม่ \"📢 โพสต์ประกาศทางการ\" (ติ๊กให้ในแผงจัดการผู้ใช้ ตามยศ)', 'โพสต์ปกติของเจ้าของไม่เป็นประกาศอัตโนมัติอีกต่อไป เลือกเองทีละโพสต์'], pub: ['Story ดูซ้ำได้จนหมดเวลา และเจ้าของเลือกได้ว่าโพสต์ไหนเป็นประกาศ'], items: ['PERMS announce', 'official flag + rules canAnnounce', 'rwStoryBackup/restore'] },\n      { v: '2.213.0',")
open(p,'w',encoding='utf-8').write(s)

r=open('firestore.rules',encoding='utf-8').read()
a="    function canModOver(targetUid) {"
assert r.count(a)==1
r=r.replace(a,"    // v2.214 โพสต์ประกาศทางการ: เจ้าของ หรือผู้ที่ได้สิทธิ์ announce ในเอกสาร roles\n    function canAnnounce() { return ownerAcct() || (exists(/databases/$(database)/documents/roles/$(request.auth.uid)) && get(/databases/$(database)/documents/roles/$(request.auth.uid)).data.get('perms', {}).get('announce', false) == true); }\n"+a)
b="        && okText(3000) && okMsrc() && okVurl() && okMitems();\n      allow delete: if signedIn() && (resource.data.authorUid == request.auth.uid || canModOver(resource.data.authorUid));\n      function pRead()"
assert r.count(b)==1
r=r.replace(b,"        && okText(3000) && okMsrc() && okVurl() && okMitems() && (inc().get('official', false) != true || canAnnounce());\n      allow delete: if signedIn() && (resource.data.authorUid == request.auth.uid || canModOver(resource.data.authorUid));\n      function pRead()")
open('firestore.rules','w',encoding='utf-8').write(r)
