p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)

# CSP
rep("connect-src 'self' https://*.workers.dev","connect-src 'self' https://graph.facebook.com https://*.fbcdn.net https://*.workers.dev")
# button (hidden until FB_LOGIN_ENABLED)
rep('        <button type="button" id="btnAuthPasskeyLogin"','        <button type="button" id="btnAuthFacebook" class="hidden w-full py-2.5 px-4 rounded-xl text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition shadow" style="background:#1877F2"><span class="font-black text-base leading-none">f</span><span>ดำเนินการต่อด้วย Facebook</span></button>\n        <button type="button" id="btnAuthPasskeyLogin"')
# cloud: Facebook popup
rep("      C.signInWithGoogleGis = function () {","""      C.signInWithFacebookPopup = async function () {
        if (!(C.ready && C.auth)) { await C.init(); if (!C.ready) return null; }
        const provider = new window.firebase.auth.FacebookAuthProvider(); provider.addScope('email');
        const cred = await C.auth.signInWithPopup(provider);
        C.user = cred.user; try { cred.user.__fbToken = cred.credential && cred.credential.accessToken || ''; } catch (e) {}
        return cred.user;
      };
      C.signInWithGoogleGis = function () {""")
# reuse the Google post-login flow with provider label
rep("            provider: 'google',\n            providerId: String((__fbUser.providerData","            provider: (__fbUser.__rwProv || 'google'),\n            providerId: String((__fbUser.providerData")
rep("            avatar: __fbUser.photoURL || '',\n            linkCurrent: __linkCurrent","            avatar: __fbUser.__rwProv === 'facebook' ? '' : (__fbUser.photoURL || ''),\n            linkCurrent: __linkCurrent")

mod = r"""    // ===== v2.213 เข้าสู่ระบบด้วย Facebook (ปิดไว้จนกว่าจะตั้งค่า Meta App + Firebase แล้วเปลี่ยน FB_LOGIN_ENABLED) + รายการงานค้างสำหรับเจ้าของ =====
    const FB_LOGIN_ENABLED = false;
    (function () {
      const btn = document.getElementById('btnAuthFacebook'); if (btn && FB_LOGIN_ENABLED) btn.classList.remove('hidden');
      function consent() {
        return new Promise(res => {
          document.getElementById('rwFbSheet')?.remove();
          const d = document.createElement('div'); d.id = 'rwFbSheet'; d.style.cssText = 'position:fixed;inset:0;z-index:2147482500;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;padding:18px';
          d.innerHTML = '<div style="width:100%;max-width:380px;background:#1c1d22;border:1px solid rgba(255,255,255,.12);border-radius:24px;padding:20px;color:#fff"><div style="text-align:center;font-size:34px">📘</div><div style="text-align:center;font-weight:900;font-size:17px;margin:4px 0 10px">สมัคร/เข้าสู่ระบบด้วย Facebook</div><div style="font-size:12.5px;line-height:1.7;color:#cbd5e1"><b style="color:#fff">ขอดึงจาก Facebook:</b> ชื่อ รูปโปรไฟล์ และอีเมล เท่านั้น<br><b style="color:#fff">ใช้เพื่อ:</b> สร้างบัญชี และใส่รูป/ชื่อให้เบื้องต้น (จะไม่ทับรูปที่คุณตั้งไว้แล้ว)<br><b style="color:#fff">ไม่ดึง:</b> เพื่อน โพสต์ ข้อความ รูปอื่น และรูปปก (Facebook ไม่อนุญาต)<br><b style="color:#fff">ควบคุมได้:</b> แก้หรือลบข้อมูลทั้งหมดได้เสมอที่โปรไฟล์ › ปิดบัญชี</div><label style="display:flex;gap:8px;align-items:center;margin-top:12px;font-size:13px"><input id="rwFbImp" type="checkbox" checked style="width:18px;height:18px"> ดึงรูปโปรไฟล์ Facebook มาใช้ด้วย</label><button id="rwFbY" style="width:100%;height:46px;margin-top:14px;border-radius:999px;background:#1877F2;font-weight:800">ยินยอมและไปต่อ</button><button id="rwFbN" style="width:100%;height:40px;margin-top:6px;color:#94a3b8">ยกเลิก</button></div>';
          document.body.appendChild(d);
          d.querySelector('#rwFbY').onclick = () => { const imp = d.querySelector('#rwFbImp').checked; d.remove(); res({ ok: true, imp }); };
          d.querySelector('#rwFbN').onclick = () => { d.remove(); res({ ok: false }); };
        });
      }
      async function importPhoto(token, fbId) {
        try {
          if (!token || !fbId) return false;
          const j = await (await fetch('https://graph.facebook.com/v19.0/' + encodeURIComponent(fbId) + '/picture?width=512&height=512&redirect=false&access_token=' + encodeURIComponent(token))).json();
          const url = j && j.data && j.data.url; if (!url || (j.data && j.data.is_silhouette)) return false;
          const bl = await (await fetch(url)).blob();
          const c = await compressImageToMedia(new File([bl], 'fb.jpg', { type: bl.type || 'image/jpeg' }), 256, 0.8);
          const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu) return false;
          if (cu.avatar && !/^data:image\/svg/.test(cu.avatar)) return false; // ไม่ทับรูปที่มีอยู่
          cu.avatar = c.dataUrl; cu.avatarUpdatedAt = Date.now(); saveState(); try { renderAvatars(); window.rwProfComplete && window.rwProfComplete(); } catch (e) {}
          return true;
        } catch (e) { return false; }
      }
      window.startFacebookLogin = async function () {
        if (typeof yukoIsInAppBrowser === 'function' && yukoIsInAppBrowser()) { yukoShowOpenExternal(); return; }
        const cs = await consent(); if (!cs.ok) return;
        let u = null;
        try { u = await window.YukoCloud.signInWithFacebookPopup(); }
        catch (err) {
          const c = (err && err.code) || '';
          if (c === 'auth/popup-closed-by-user' || c === 'auth/cancelled-popup-request') { showToast('ยกเลิกการเข้าสู่ระบบด้วย Facebook ค่ะ', 'info'); return; }
          const hint = c === 'auth/account-exists-with-different-credential' ? 'อีเมลนี้เคยสมัครด้วยวิธีอื่น (เช่น Google) แล้ว ให้เข้าด้วยวิธีเดิมก่อนนะคะ'
            : c === 'auth/operation-not-allowed' ? 'ระบบยังไม่เปิดใช้ Facebook ค่ะ'
            : c === 'auth/popup-blocked' ? 'เบราว์เซอร์บล็อกหน้าต่าง ลองอนุญาต popup หรือเปิดใน Safari/Chrome ปกติ'
            : c === 'auth/unauthorized-domain' ? 'โดเมนนี้ยังไม่ได้อนุญาตใน Firebase' : 'ลองใหม่หรือใช้ Google/อีเมลแทน';
          showToast('Facebook ไม่สำเร็จ [' + (c || 'unknown') + '] — ' + hint, 'error'); return;
        }
        if (!u) return;
        if (!u.email) { try { await window.YukoCloud.auth.signOut(); } catch (e) {} showToast('บัญชี Facebook นี้ไม่ได้ให้อีเมลมา ใช้ Google หรืออีเมลสมัครแทนนะคะ', 'warn'); return; }
        const tok = u.__fbToken, fid = u.providerData && u.providerData[0] && u.providerData[0].uid;
        u.__rwProv = 'facebook';
        await startGoogleAccountLogin(false, u);
        if (cs.imp) { const ok = await importPhoto(tok, fid); showToast(ok ? 'ดึงรูปโปรไฟล์จาก Facebook แล้วค่ะ 📸 รูปปกต้องอัปโหลดเอง (Facebook ไม่ให้ดึง)' : 'ไม่ได้ดึงรูป (มีรูปอยู่แล้วหรือดึงไม่ได้) — ตั้งรูปเองได้ที่โปรไฟล์ค่ะ', ok ? 'success' : 'info'); }
      };
      btn && btn.addEventListener('click', () => window.startFacebookLogin());
    })();

    // รายการงานค้าง (เห็นเฉพาะเจ้าของ) — เด้งเตือนวันละครั้งตอนเปิดแอป
    (function () {
      const ITEMS = [
        { id: 'rules', t: '🔥 วางกฎ Firestore ชุดใหม่', d: 'ระบบสนับสนุนนักพัฒนา (ส่งสลิป/อนุมัติ) จะใช้ไม่ได้จนกว่าจะวาง', links: [['เปิดไฟล์กฎ (กดคัดลอก)', 'https://github.com/bakatoonclub/Yuko-OS/blob/main/docs/firestore.rules.clean.txt'], ['หน้าวางกฎ Firebase', 'https://console.firebase.google.com/project/yuko-os-601b1/firestore/rules']] },
        { id: 'pp', t: '💎 ตั้งค่าพร้อมเพย์ในแอป', d: 'ใส่เลขพร้อมเพย์/ชื่อ/ยอด แล้วเปิดสวิตช์', act: 'doncfg' },
        { id: 'cld', t: '☁️ ตั้ง Cloudinary ให้บีบคลิปอัตโนมัติ', d: 'Settings › Upload › preset yuko_unsigned › Incoming transformation ใส่ w_1280,c_limit,vc_h264,q_auto:good', links: [['เปิด Cloudinary', 'https://console.cloudinary.com/settings/upload/presets']] },
        { id: 'fb', t: '📘 ล็อกอินด้วย Facebook', d: 'โค้ดพร้อมแล้ว แต่ปิดอยู่ ต้องสร้าง Meta App + เปิด Facebook ใน Firebase แล้วบอกให้เปิดปุ่ม (หน้า privacy.html / data-deletion.html เตรียมไว้ให้แล้ว ควรให้ผู้เชี่ยวชาญตรวจเนื้อหา)', links: [['Meta for Developers', 'https://developers.facebook.com/apps/']] },
        { id: 'push', t: '🔔 แจ้งเตือนตอนปิดแอป (Push)', d: 'ตอนนี้แจ้งได้เฉพาะตอนเปิดแอปอยู่ ต้องเพิ่มระบบ Cloud Functions/FCM (ยังไม่ได้ทำ)' },
        { id: 'slip', t: '🧾 ตรวจสลิปอัตโนมัติ', d: 'ตอนนี้ตรวจมือในคิว ถ้าจะออโต้ต้องมี API ตรวจสลิป + Worker' },
        { id: 'terms', t: '📜 ข้อกำหนดเรื่องการสนับสนุน/สิทธิ์ Supporter', d: 'ควรเพิ่มในข้อกำหนด (จะให้ผู้ใช้ยอมรับใหม่) — รอตัดสินใจ' },
        { id: 'dev', t: '🧪 ทดสอบบนเครื่องจริง', d: 'เสียงสตอรี่หยุด, ท่าทางไลก์, กู้ข้อความค้าง, ปุ่มลำโพง, วงแหวนโปรไฟล์, ดูรูปเต็มจอ, อัปโหลดสกรีนช็อต/คลิปใหญ่' }
      ];
      const load = () => { try { return JSON.parse(localStorage.getItem('rw_todo_done') || '{}'); } catch (e) { return {}; } };
      const isOwner = () => { const C = window.YukoCloud; return !!(C && C.myRole === 'owner'); };
      const pend = () => { const d = load(); return ITEMS.filter(i => !d[i.id]); };
      function open() {
        document.getElementById('rwTodoSheet')?.remove(); const d = load();
        const w = document.createElement('div'); w.id = 'rwTodoSheet'; w.style.cssText = 'position:fixed;inset:0;z-index:9700;background:rgba(0,0,0,.7);display:flex;align-items:flex-end;justify-content:center';
        w.innerHTML = '<div style="width:100%;max-width:480px;max-height:90vh;overflow:auto;background:#1c1d22;border-radius:26px 26px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom));color:#fff"><div style="display:flex;justify-content:space-between;align-items:center"><div style="font-weight:900;font-size:17px">📌 งานค้างของระบบ</div><button data-td="x" style="font-size:18px;padding:4px 8px">✕</button></div><div style="font-size:11px;color:#94a3b8;margin:2px 0 10px">เห็นเฉพาะเจ้าของ • ติ๊กเมื่อทำเสร็จ • เตือนวันละครั้งตอนเปิดแอป</div>'
          + ITEMS.map(i => '<div style="padding:10px 12px;margin-bottom:8px;border-radius:16px;background:' + (d[i.id] ? 'rgba(16,185,129,.10)' : 'rgba(255,255,255,.05)') + ';border:1px solid rgba(255,255,255,.08)"><div style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" data-td="' + i.id + '" ' + (d[i.id] ? 'checked' : '') + ' style="width:20px;height:20px;margin-top:2px"><div style="flex:1"><div style="font-weight:800;font-size:13.5px' + (d[i.id] ? ';text-decoration:line-through;opacity:.6' : '') + '">' + i.t + '</div><div style="font-size:12px;color:#cbd5e1;margin-top:2px;line-height:1.55">' + i.d + '</div>' + ((i.links || []).map(l => '<a href="' + l[1] + '" target="_blank" rel="noopener" style="display:inline-block;margin:6px 6px 0 0;padding:6px 10px;border-radius:999px;background:#0866FF;font-size:11.5px;font-weight:700;color:#fff">' + l[0] + '</a>').join('')) + (i.act ? '<button data-tdact="' + i.act + '" style="margin-top:6px;padding:6px 10px;border-radius:999px;background:#f59e0b;color:#1c1203;font-size:11.5px;font-weight:800">เปิดหน้าตั้งค่า</button>' : '') + '</div></div></div>').join('') + '</div>';
        document.body.appendChild(w);
        w.addEventListener('click', (e) => {
          if (e.target === w || (e.target.dataset && e.target.dataset.td === 'x')) { w.remove(); return; }
          const a = e.target.dataset && e.target.dataset.tdact; if (a === 'doncfg') { w.remove(); window.rwDonate && window.rwDonate.cfg(); return; }
          const id = e.target.dataset && e.target.dataset.td; if (id && e.target.type === 'checkbox') { const dd = load(); if (e.target.checked) dd[id] = 1; else delete dd[id]; try { localStorage.setItem('rw_todo_done', JSON.stringify(dd)); } catch (er) {} open(); window.rwTodoRows(); }
        });
      }
      window.rwTodo = { open, pending: pend };
      window.rwTodoRows = function () { try { const b = document.getElementById('ldTodo'); if (!b) return; const n = pend().length; b.classList.toggle('hidden', !isOwner()); b.textContent = '📌 งานค้างของระบบ' + (n ? ' (' + n + ')' : ' — เสร็จหมดแล้ว 🎉'); } catch (e) {} };
      setTimeout(() => { try { if (!isOwner()) return; const n = pend().length; const k = new Date().toISOString().slice(0, 10); if (!n || localStorage.getItem('rw_todo_day') === k) return; localStorage.setItem('rw_todo_day', k); showToast('📌 ยังค้างอยู่ ' + n + ' เรื่อง — เมนูซ้ายมี "งานค้างของระบบ" ค่ะ', 'info'); } catch (e) {} }, 9000);
    })();
"""
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]
# drawer row + action + visibility hook
rep('            <button type="button" id="ldVidSound"','            <button type="button" id="ldTodo" data-ld-action="todo" class="hidden w-full text-left px-3 py-2.5 rounded-xl bg-amber-500/15 border border-amber-400/35 text-xs font-semibold text-amber-100">📌 งานค้างของระบบ</button>\n            <button type="button" id="ldVidSound"')
rep("        else if (act === 'vidsound') {","        else if (act === 'todo') { setTimeout(() => window.rwTodo && window.rwTodo.open(), 80); }\n        else if (act === 'vidsound') {")
rep("      try { const vb = document.getElementById('ldVidSound');","      try { window.rwTodoRows && window.rwTodoRows(); } catch (e) {}\n      try { const vb = document.getElementById('ldVidSound');")
rep("const APP_VERSION = '2.212.0';","const APP_VERSION = '2.213.0';")
rep("      { v: '2.212.0',","      { v: '2.213.0', date: '2026-12-20', how: ['เมนูซ้าย (เจ้าของ) → 📌 งานค้างของระบบ: รายการสิ่งที่ยังต้องทำ ติ๊กเมื่อเสร็จ มีลิงก์ตรงไปหน้าที่ต้องไป และเตือนวันละครั้งตอนเปิดแอป', 'เตรียมระบบ สมัคร/เข้าสู่ระบบด้วย Facebook: ขอความยินยอมก่อน ดึงเฉพาะชื่อ รูปโปรไฟล์ อีเมล ไม่ทับรูปที่มีอยู่ ไม่ดึงรูปปก/เพื่อน/โพสต์ (ปุ่มยังซ่อนอยู่จนกว่าจะตั้งค่า Meta App)', 'เพิ่มหน้า privacy.html และ data-deletion.html (ฉบับร่าง) สำหรับยื่น Meta'], pub: ['เตรียมล็อกอิน Facebook (ยังไม่เปิดใช้)'], items: ['FB_LOGIN_ENABLED=false', 'rwTodo', 'startFacebookLogin'] },\n      { v: '2.212.0',")
open(p,'w',encoding='utf-8').write(s)
