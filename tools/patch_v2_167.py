"""v2.167.0 โพสต์ของคนอื่นไม่เห็น: รหัสผ่าน <6 ตัวสร้าง Cloud ไม่ได้ (เงียบ), อัลบั้มไม่ถูกส่งขึ้น Cloud, mirror ไม่ทำงานเมื่อ workspace เขียนพลาด"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.166.0';", "const APP_VERSION = '2.167.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.167.0', date: '2026-12-20', pub: ['แก้โพสต์รูป/คลิปที่ผู้โพสต์เห็นคนเดียว: ตรวจเจอ 4 สาเหตุและแก้แล้ว', 'โพสต์ของตัวเองที่เพื่อนยังไม่เห็นจะมีป้ายบอกสาเหตุและปุ่มแก้ไข/ส่งเดี๋ยวนี้', 'อัลบั้มหลายรูปส่งขึ้น Cloud ให้เพื่อนเห็นได้แล้ว'], items: ['รหัสผ่านสมัครต้อง ≥6 ตัว (Firebase บังคับ) เดิมแอปให้ 4 ตัว → สร้างบัญชี Cloud ไม่ได้แบบเงียบ → โพสต์ไม่ขึ้น', 'afterLocalLogin บันทึก C.lastLinkError + แจ้งเตือนผู้ใช้เมื่อเชื่อม Cloud ไม่สำเร็จ + หน้าต่าง yukoCloudFix (ตั้งรหัส ≥6 ตัวแล้วเชื่อมใหม่)', 'pushNow: เขียน workspace พลาด (เช่น เกิน 1MB) ไม่ทำให้ mirrorPosts/mirrorStories ข้ามไปอีกต่อไป', 'mirrorPosts: อัลบั้ม (mitems ≤4 รูป ย่อ ≤190k ตัวอักษร/รูป) และรูปเดี่ยวที่ใหญ่เกินจะย่อแทนการทิ้ง', 'โพสต์แล้ว mirror ทันทีที่ 1.5/8 วินาที + วาดฟีดใหม่เมื่อเขียนสำเร็จ'] },\n")
# 1 password min 6
rep("""<input id="regPassword" required type="password" minlength="4" placeholder="ตั้งรหัสผ่าน (อย่างน้อย 4 ตัว)\"""", """<input id="regPassword" required type="password" minlength="6" placeholder="ตั้งรหัสผ่าน (อย่างน้อย 6 ตัว)\"""")
rep("""      if (!password || password.length < 4) {
        showAuthFeedback('รหัสผ่านต้องมีอย่างน้อย 4 ตัวอักษรค่ะ', 'warn');""", """      if (!password || password.length < 6) {
        showAuthFeedback('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษรค่ะ (ระบบ Cloud บังคับ ไม่งั้นเพื่อนจะไม่เห็นโพสต์ของคุณ)', 'warn');""")
# 2 afterLocalLogin errors
rep("""          if (!u || !u.email || !password) return null;
          await C.init();
          if (!C.ready) return null;
          const email = String(u.email).toLowerCase();""", """          C.lastLinkError = '';
          if (!u || !u.email || !password) return null;
          await C.init();
          if (!C.ready) { C.lastLinkError = 'cloud-not-ready'; return null; }
          const email = String(u.email).toLowerCase();""")
rep("""                catch (e2) {
                  if (e2.code === 'auth/email-already-in-use') {""", """                catch (e2) {
                  C.lastLinkError = e2.code || 'create-failed';
                  if (e2.code === 'auth/weak-password') { showToast('รหัสผ่านสั้นกว่า 6 ตัว จึงเชื่อม Cloud ไม่ได้ เพื่อนจะยังไม่เห็นโพสต์ — กด "แก้ไข" ใต้โพสต์เพื่อตั้งรหัสใหม่ค่ะ', 'warn'); }
                  else if (e2.code !== 'auth/email-already-in-use') { showToast('เชื่อม Cloud ไม่สำเร็จ [' + (e2.code || '') + '] — เพื่อนจะยังไม่เห็นโพสต์ ลองใหม่หรือกด "แก้ไข" ใต้โพสต์ค่ะ', 'warn'); }
                  if (e2.code === 'auth/email-already-in-use') {""")
rep("""              } else { return null; }
            }
          }
          C.user = cred.user;
          return await reconcile(u, cred.user);
        } catch (e) {
          C.lastSyncError = (e && (e.code || e.message)) || String(e);
          return null;""", """              } else { C.lastLinkError = e1.code || 'signin-failed'; return null; }
            }
          }
          C.user = cred.user;
          return await reconcile(u, cred.user);
        } catch (e) {
          C.lastSyncError = (e && (e.code || e.message)) || String(e);
          C.lastLinkError = C.lastSyncError;
          return null;""")
# 3 pushNow independent mirror
rep("""          const ws = workspaceFromLocal(u.id);
          await C.db.collection('users').doc(uid).set(profileFromLocal(u), { merge: true });
          await C.db.collection('users').doc(uid).collection('private').doc('workspace').set(ws);
          u.cloudWsTs = ws.updatedAt;
          try { if (C.mirrorPosts) C.mirrorPosts(); } catch (e) {} // v2.91.1
          try { if (C.mirrorStories) C.mirrorStories(); } catch (e) {} // v2.94.0
          C.lastSyncAt = Date.now();
          C.lastSyncError = '';
        } catch (e) {
          C.lastSyncError = (e && (e.code || e.message)) || String(e);
        } finally {""", """          const ws = workspaceFromLocal(u.id);
          let wsErr = null;
          try {
            await C.db.collection('users').doc(uid).set(profileFromLocal(u), { merge: true });
            await C.db.collection('users').doc(uid).collection('private').doc('workspace').set(ws);
            u.cloudWsTs = ws.updatedAt;
          } catch (e) { wsErr = e; }
          // v2.167: โพสต์/สตอรี่ต้องขึ้นแม้เขียน workspace พลาด (เช่น เกิน 1MB)
          try { if (C.mirrorPosts) C.mirrorPosts(); } catch (e) {} // v2.91.1
          try { if (C.mirrorStories) C.mirrorStories(); } catch (e) {} // v2.94.0
          if (wsErr) throw wsErr;
          C.lastSyncAt = Date.now();
          C.lastSyncError = '';
        } catch (e) {
          C.lastSyncError = (e && (e.code || e.message)) || String(e);
        } finally {""")
# 4 mirrorPosts: shrink + album
rep("""      C.mirrorPosts = async function () {""", """      const __shr = {};
      async function shrinkImg(src, maxChars) {
        src = String(src || ''); if (!/^data:image\\//.test(src)) return ''; if (src.length <= maxChars) return src;
        const ck = src.length + ':' + src.slice(-40) + ':' + maxChars; if (__shr[ck] !== undefined) return __shr[ck];
        let out = '';
        try {
          const im = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
          let dim = Math.min(900, Math.max(im.naturalWidth, im.naturalHeight)), q = 0.72;
          for (let k = 0; k < 6 && !out; k++) {
            const sc = dim / Math.max(im.naturalWidth, im.naturalHeight, 1); const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(im.naturalWidth * Math.min(1, sc))); cv.height = Math.max(1, Math.round(im.naturalHeight * Math.min(1, sc)));
            cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); const d = cv.toDataURL('image/jpeg', q);
            if (d.length <= maxChars) out = d; else { dim = Math.round(dim * 0.8); q = Math.max(0.45, q - 0.06); }
          }
        } catch (e) {}
        __shr[ck] = out; return out;
      }
      C.mirrorPosts = async function () {""")
rep("""            const img = (p.media && p.media.type === 'image' && p.media.src && String(p.media.src).length < 450000) ? p.media.src : '';""", """            let img = ''; let mitems = [];
            if (p.media && p.media.type === 'image' && p.media.src) img = String(p.media.src).length < 450000 ? p.media.src : await shrinkImg(p.media.src, 440000);
            else if (p.media && p.media.type === 'album' && Array.isArray(p.media.items)) {
              for (const it of p.media.items.slice(0, 4)) { const sm = await shrinkImg(it && it.src, 190000); if (sm) mitems.push(sm); }
              if (mitems.length) img = mitems[0];
            }""")
rep("""const sig = [priv, p.text, p.location, p.tag, priv === 'friends' ? friendUids.length : 0, img.length, vurl].join('|');""", """const sig = [priv, p.text, p.location, p.tag, priv === 'friends' ? friendUids.length : 0, img.length, mitems.length, vurl].join('|');""")

# 5 body + import album
rep("msrc: img, vurl };", "msrc: img, vurl, ...(mitems.length > 1 ? { mitems, mlayout: 'grid' } : {}) };")
rep("""        const media = __vu ? { type: 'video', src: __vu, vurl: __vu } : (safeSrc(m.msrc) ? { type: 'image', src: safeSrc(m.msrc) } : null);""", """        const __mi = Array.isArray(m.mitems) ? m.mitems.slice(0, 4).map(x => safeSrc(x)).filter(Boolean) : [];
        const media = __vu ? { type: 'video', src: __vu, vurl: __vu } : (__mi.length > 1 ? { type: 'album', items: __mi.map(src => ({ type: 'image', src, compressed: true })), count: __mi.length, layout: 'grid' } : (safeSrc(m.msrc) ? { type: 'image', src: safeSrc(m.msrc) } : null));""")
rep("""          if (wrote || prev.length !== want.length) { state.cloudPostIds = want; try { saveState(); } catch (e) {} }""", """          if (wrote || prev.length !== want.length) { state.cloudPostIds = want; try { saveState(); } catch (e) {} }
          if (wrote) { try { if (typeof renderFeedPosts === 'function') renderFeedPosts(); } catch (e) {} }""")
# 6 badge + fix dialog + publish-time mirror
rep("""    // v2.166 ตัวเลือก 'คลิปนี้เป็นมีม'""", """    // v2.167 ป้ายสถานะโพสต์ของตัวเองที่เพื่อนยังไม่เห็น + หน้าต่างแก้ไขการเชื่อม Cloud
    function cloudPostBadge(p) {
      try {
        const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu || !p || p.authorId !== cu.id || p.cloud) return '';
        if (!['public', 'friends'].includes(p.privacy || 'public') || p._cs) return ''; if (Date.now() - (Number(p.ts) || 0) > 3 * 86400000) return '';
        if (p.media && p.media.type === 'video' && !p.media.vurl) return ''; // vidUpBadge ดูแลอยู่
        const C = window.YukoCloud; const linked = !!(C && C.ready && C.user && cu.cloudUid === C.user.uid);
        const base = 'class="mt-1.5 rounded-xl px-3 py-2 text-[11px] leading-relaxed flex items-center justify-between gap-2 ';
        if (!linked) return `<div ${base}bg-amber-500/15 border border-amber-400/40 text-amber-100"><span>⚠️ บัญชีนี้ยังไม่เชื่อมกับ Cloud — เพื่อนจึงยังไม่เห็นโพสต์นี้</span><button type="button" data-cloudfix class="shrink-0 px-2.5 py-1 rounded-lg bg-amber-400 text-slate-900 font-bold">แก้ไข</button></div>`;
        return `<div ${base}bg-sky-500/10 border border-sky-400/30 text-sky-100"><span>⏳ กำลังส่งโพสต์ขึ้น Cloud ให้เพื่อนเห็น...</span><button type="button" data-cloudsync class="shrink-0 px-2.5 py-1 rounded-lg bg-sky-400 text-slate-900 font-bold">ส่งเดี๋ยวนี้</button></div>`;
      } catch (e) { return ''; }
    }
    window.yukoCloudFix = function () {
      const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu || !cu.email) { showToast('บัญชีนี้ไม่มีอีเมล เชื่อม Cloud ไม่ได้ค่ะ ลองสมัครใหม่ด้วยอีเมล', 'warn'); return; }
      document.getElementById('cloudFixDlg')?.remove();
      const el = document.createElement('div'); el.id = 'cloudFixDlg'; el.style.cssText = 'position:fixed;inset:0;z-index:9500;background:rgba(0,0,0,.78);display:flex;align-items:center;justify-content:center;padding:18px';
      el.innerHTML = `<div style="max-width:360px;width:100%;background:#18191a;border:1px solid rgba(255,255,255,.15);border-radius:20px;padding:18px;color:#fff"><div style="font-weight:800;font-size:16px">☁️ เชื่อมบัญชีกับ Cloud</div>
        <p style="font-size:12px;color:#cbd5e1;margin:8px 0 10px;line-height:1.6">เพื่อให้เพื่อนเห็นโพสต์ของคุณ ต้องเชื่อมบัญชีนี้กับ Cloud ก่อน ใส่รหัสผ่าน <b>อย่างน้อย 6 ตัว</b> (ถ้ารหัสเดิมสั้นกว่านี้ นี่คือการตั้งรหัสใหม่)</p>
        <input id="cfPw" type="password" placeholder="รหัสผ่าน (6 ตัวขึ้นไป)" style="width:100%;background:#0f172a;border:1px solid #334155;border-radius:12px;padding:10px 12px;color:#fff;outline:none">
        <div id="cfMsg" style="font-size:12px;color:#fca5a5;min-height:18px;margin-top:8px"></div>
        <button id="cfOk" type="button" style="width:100%;padding:12px;border-radius:14px;background:#10b981;color:#052e1b;font-weight:800;margin-top:4px">เชื่อมเลย</button>
        <button id="cfNo" type="button" style="width:100%;margin-top:8px;font-size:12px;color:#94a3b8;text-decoration:underline">ปิด</button></div>`;
      document.body.appendChild(el);
      el.querySelector('#cfNo').onclick = () => el.remove();
      el.querySelector('#cfOk').onclick = async () => {
        const pw = el.querySelector('#cfPw').value; const msg = (t) => { el.querySelector('#cfMsg').textContent = t; };
        if (pw.length < 6) return msg('รหัสผ่านต้องมีอย่างน้อย 6 ตัวค่ะ');
        const C = window.YukoCloud; if (!C) return msg('ระบบ Cloud ไม่พร้อม'); const btn = el.querySelector('#cfOk'); btn.disabled = true; msg('กำลังเชื่อม...');
        const oldHash = cu.pwHash;
        try {
          cu.pwHash = await hashPassword(pw);
          await C.afterLocalLogin(cu, pw);
          const ok = C.ready && C.user && cu.cloudUid === C.user.uid;
          if (ok) { saveState(); el.remove(); showToast('เชื่อม Cloud สำเร็จ เพื่อนจะเห็นโพสต์ของคุณแล้วค่ะ ✅', 'success'); try { C.mirrorPosts(); } catch (e) {} try { renderFeedPosts(); } catch (e) {} return; }
          cu.pwHash = oldHash;
          const code = C.lastLinkError || '';
          msg(code === 'auth/email-already-in-use' ? 'อีเมลนี้มีบัญชี Cloud อยู่แล้วด้วยรหัสอื่น — ลองใส่รหัสเดิมที่เคยสมัคร หรือกด "ลืมรหัสผ่าน" ตอนล็อกอิน' : ('เชื่อมไม่สำเร็จ' + (code ? ' [' + code + ']' : '') + ' — ตรวจอินเทอร์เน็ตแล้วลองใหม่'));
        } catch (e) { cu.pwHash = oldHash; msg('เชื่อมไม่สำเร็จ ' + ((e && e.code) || '')); }
        btn.disabled = false;
      };
    };
    document.addEventListener('click', (e) => {
      const t = e.target; if (!t || !t.closest) return;
      if (t.closest('[data-cloudfix]')) { e.preventDefault(); e.stopPropagation(); window.yukoCloudFix(); return; }
      if (t.closest('[data-cloudsync]')) { e.preventDefault(); e.stopPropagation(); const C = window.YukoCloud; try { C.pushNow && C.pushNow(); C.mirrorPosts && C.mirrorPosts(); } catch (er) {} showToast('กำลังส่งขึ้น Cloud...', 'info'); }
    }, true);
    document.getElementById('btnPublishFeedPost')?.addEventListener('click', () => { [1500, 8000].forEach(ms => setTimeout(() => { try { const C = window.YukoCloud; if (C && C.mirrorPosts) C.mirrorPosts(); } catch (e) {} }, ms)); });
    // v2.166 ตัวเลือก 'คลิปนี้เป็นมีม'""")
rep("""        try { if (p.media && p.media.type === 'video') mediaHtml += vidUpBadge(p); } catch (e) {}""", """        try { if (p.media && p.media.type === 'video') mediaHtml += vidUpBadge(p); } catch (e) {}
        try { mediaHtml += cloudPostBadge(p); } catch (e) {}""")
open(path, 'w', encoding='utf-8').write(s)
