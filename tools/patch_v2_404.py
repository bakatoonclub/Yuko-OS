p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
rep("const APP_VERSION = '2.403.0';","const APP_VERSION = '2.404.0';")
rep("const APP_CHANGELOG = [\n","const APP_CHANGELOG = [\n      { v: '2.404.0', date: '2026-12-21', pub: ['☁️ แก้ “บัญชีนี้ยังไม่ซิงก์ข้ามเครื่อง” ค้างบางเครื่อง (เช่น iPad): ระบบลองผูกบัญชีให้เองซ้ำอัตโนมัติ (เดิมถ้าข้อมูลในเครื่องโหลดช้ากว่าการล็อกอิน Cloud จะไม่ผูกให้) — เมื่อผูกแล้ว ยศ ของขวัญ สัตว์เลี้ยง และข้อมูลจะตรงกับเครื่องอื่นทันที', '🔍 กล่องเตือนบอกสาเหตุชัดเจน: ยังไม่ได้ล็อกอิน Cloud / ล็อกอินคนละบัญชี (บอกอีเมลแบบซ่อนบางส่วน) พร้อมปุ่ม “🔄 ซิงก์ตอนนี้” และ “ออกแล้วเข้าใหม่” • รายงานบั๊กแนบสถานะการซิงก์ให้อัตโนมัติ'], dev: ['cloudLink: autoLink เทียบอีเมลแบบ trim+lowercase, รันซ้ำทุก 5 วิ 3 นาทีแรก + visibilitychange + หลังสถานะโหลด (กัน race me()=null ตอน yukocloud:auth); C.syncState() คืน {why: ok|noauth|noemail|mismatch, local, cloud}; refreshLinkUi เขียนเหตุผลลง #cloudLinkMsg/#menuCloudWarn + ปุ่ม #btnCloudSyncNow/#btnCloudRelogin; rwDiag.block แนบ ☁️ ซิงก์'], items: [] },\n")
rep("""      async function autoLink() {
        const u = me();
        if (C.ready && C.user && u && u.email && !linked() && String(C.user.email || '').toLowerCase() === String(u.email).toLowerCase()) {
          try { await C.adoptFirebaseUser(u, C.user); } catch (e) {}
        }
        C.refreshLinkUi();
      }""","""      const nEm = (x) => String(x || '').trim().toLowerCase();
      C.syncState = function () {
        const u = me(); if (!C.ready) return { why: 'notready' }; if (!u) return { why: 'nouser' };
        if (linked()) return { why: 'ok' }; if (!C.user) return { why: 'noauth', local: mask(u.email) };
        if (!u.email || !C.user.email) return { why: 'noemail', local: mask(u.email), cloud: mask(C.user.email) };
        if (nEm(u.email) !== nEm(C.user.email)) return { why: 'mismatch', local: mask(u.email), cloud: mask(C.user.email) };
        return { why: 'pending', local: mask(u.email) };
      };
      let alBusy = false;
      async function autoLink() {
        const u = me();
        if (!alBusy && C.ready && C.user && u && u.email && !linked() && nEm(C.user.email) === nEm(u.email)) {
          alBusy = true; try { await C.adoptFirebaseUser(u, C.user); try { saveState(); } catch (e) {} if (linked()) { try { window.dispatchEvent(new Event('yukocloud:linked')); } catch (e) {} ['renderMenuHub', 'renderProfileTimeline', 'renderAvatars'].forEach(fn => { try { if (typeof window[fn] === 'function') window[fn](); } catch (e) {} }); } } catch (e) { C.lastSyncError = (e && (e.code || e.message)) || String(e); } alBusy = false;
        }
        C.refreshLinkUi();
      }
      { const t0 = Date.now(); const iv = setInterval(() => { if (Date.now() - t0 > 180000 || linked()) { clearInterval(iv); C.refreshLinkUi(); return; } autoLink(); }, 5000); }
      document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(autoLink, 400); });""")
rep("""        const need = Boolean(C.ready && u && u.email && !linked());
        document.getElementById('cloudLinkBox')?.classList.toggle('hidden', !need);
        document.getElementById('menuCloudWarn')?.classList.toggle('hidden', !need);""","""        const need = Boolean(C.ready && u && u.email && !linked());
        document.getElementById('cloudLinkBox')?.classList.toggle('hidden', !need);
        document.getElementById('menuCloudWarn')?.classList.toggle('hidden', !need);
        if (need) {
          const st = C.syncState(); const R = { noauth: 'เครื่องนี้ยังไม่ได้ล็อกอิน Cloud (เซสชันหลุด) — กด “G ซิงก์ด้วย Google” หรือใส่รหัสผ่านด้านบน', mismatch: 'เครื่องนี้ล็อกอิน Cloud เป็น ' + (st.cloud || '?') + ' แต่บัญชีในแอปคือ ' + (st.local || '?') + ' — กด “ออกแล้วเข้าใหม่” แล้วเข้าด้วยบัญชีเดิม', noemail: 'บัญชี Cloud นี้ไม่มีอีเมล — ออกแล้วเข้าใหม่ด้วย Google/อีเมลเดิม', pending: 'กำลังผูกบัญชีให้อัตโนมัติ… ถ้าค้างเกิน 10 วินาที กด “🔄 ซิงก์ตอนนี้”' };
          const box = document.getElementById('cloudLinkBox');
          if (box && !document.getElementById('cloudSyncWhy')) { const d = document.createElement('div'); d.id = 'cloudSyncWhy'; d.className = 'text-[12px] text-amber-100 bg-black/20 rounded-xl p-2 space-y-2'; d.innerHTML = '<div data-w></div><div class="flex flex-wrap gap-2"><button type="button" id="btnCloudSyncNow" class="h-9 px-3 rounded-xl bg-emerald-600 text-white text-xs font-bold">🔄 ซิงก์ตอนนี้</button><button type="button" id="btnCloudRelogin" class="h-9 px-3 rounded-xl bg-slate-700 text-white text-xs font-bold">ออกแล้วเข้าใหม่</button></div>'; box.insertBefore(d, box.children[1] || null);
            d.querySelector('#btnCloudSyncNow').addEventListener('click', async () => { msg('กำลังซิงก์…'); await autoLink(); msg(linked() ? '✓ ซิงก์แล้ว' : (R[C.syncState().why] || 'ยังซิงก์ไม่ได้') + (C.lastSyncError ? ' (' + C.lastSyncError + ')' : '')); });
            d.querySelector('#btnCloudRelogin').addEventListener('click', async () => { if (!confirm('ออกจาก Cloud ในเครื่องนี้ แล้วเข้าใหม่ด้วยบัญชีเดิม? (ข้อมูลในเครื่องไม่หาย)')) return; try { await C.signOut(); } catch (e) {} C.refreshLinkUi(); msg('ออกแล้ว — กด “G ซิงก์ด้วย Google” หรือใส่รหัสผ่านเพื่อเข้าใหม่'); }); }
          const w = document.querySelector('#cloudSyncWhy [data-w]'); if (w) w.textContent = '🔍 สาเหตุ: ' + (R[st.why] || st.why);
          const mw = document.getElementById('menuCloudWarn'); if (mw && !mw.__w) { mw.__w = 1; mw.insertAdjacentHTML('beforeend', '<span data-cw class="block text-[11px] text-amber-200/80 mt-1"></span>'); } const cw = mw && mw.querySelector('[data-cw]'); if (cw) cw.textContent = st.why === 'mismatch' ? 'ล็อกอิน Cloud คนละบัญชี (' + st.cloud + ')' : st.why === 'noauth' ? 'Cloud หลุดการล็อกอิน แตะเพื่อเข้าใหม่' : 'แตะเพื่อดูวิธีแก้';
        }""")
open(p,'w',encoding='utf-8').write(s)
p='tools/diag_v1.js';t=open(p,encoding='utf-8').read()
a="      return ('\\n🧠 สาเหตุที่น่าจะเป็น: '"
assert t.count(a)==1
t=t.replace(a,"      let cs = ''; try { const st = window.YukoCloud && window.YukoCloud.syncState ? window.YukoCloud.syncState() : null; if (st) cs = '\\n☁️ ซิงก์: ' + st.why + (st.local ? ' • แอป ' + st.local : '') + (st.cloud ? ' • Cloud ' + st.cloud : ''); } catch (e) {}\n      return cs + ('\\n🧠 สาเหตุที่น่าจะเป็น: '")
open(p,'w',encoding='utf-8').write(t)
