p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("""<div class="text-sm text-slate-100 whitespace-pre-wrap">${escapeHtml(x.text || '')}</div><div class="flex gap-1.5">""","""<div class="text-sm text-slate-100 whitespace-pre-wrap">${escapeHtml(x.text || '')}</div>${/^data:image\\//.test(x.shot || '') ? `<img src="${x.shot}" data-lightbox-src="${x.shot}" alt="screenshot" style="max-height:170px;max-width:100%;border-radius:12px;cursor:zoom-in;border:1px solid rgba(255,255,255,.15)" loading="lazy">` : ''}${x.auto ? '<div class="text-[10px] text-amber-300">🤖 ตรวจพบอัตโนมัติ' + (x.cnt ? ' · เกิด ' + x.cnt + ' ครั้ง' : '') + '</div>' : ''}<div class="flex gap-1.5">""")
rep("""<div class="text-[11px] text-slate-400">ระบบแนบเวอร์ชันแอปและชนิดเครื่องให้อัตโนมัติ เพื่อช่วยหาสาเหตุ</div>""","""<div id="fbShotBox" class="rounded-xl border border-dashed border-slate-600 p-2.5 flex items-center gap-3"><label for="fbShotInput" id="fbShotBtn" class="shrink-0 px-3 py-2 rounded-xl bg-violet-500/25 border border-violet-400/50 text-violet-100 text-xs font-bold cursor-pointer">📸 แนบรูปแคปหน้าจอ</label><input id="fbShotInput" type="file" accept="image/*" class="hidden"><div id="fbShotPrev" class="text-[11px] text-slate-400 flex-1 min-w-0">แคปหน้าจอตอนเจอปัญหา แล้วแนบมาได้เลย ช่วยให้ทีมหาสาเหตุเร็วขึ้นมาก</div></div>
          <label class="flex items-start gap-2 text-[11px] text-slate-300 leading-relaxed cursor-pointer"><input id="fbAutoChk" type="checkbox" class="mt-0.5"><span>🤖 ให้แอปส่งรายงานข้อผิดพลาดให้ทีมอัตโนมัติ (เฉพาะข้อความ error / เวอร์ชัน / ชนิดเครื่อง ไม่มีข้อความแชทหรือข้อมูลส่วนตัว) — เปิด/ปิดได้ตลอด</span></label>
          <div class="text-[11px] text-slate-400">ระบบแนบเวอร์ชันแอปและชนิดเครื่องให้อัตโนมัติ เพื่อช่วยหาสาเหตุ</div>""")
rep("""at: Date.now(), status: 'new', note: '' });
          lastSend = Date.now();""","""at: Date.now(), status: 'new', note: '', ...(window.__fbShot ? { shot: window.__fbShot } : {}) });
          window.__fbShot = null; lastSend = Date.now();""")
rep("        document.getElementById('rwErrCard')?.remove();\n        const stack = String((err && err.stack) || '')","        try { if (window.rwAutoSend && window.rwAutoSend(msg, String((err && err.stack) || ''))) return; } catch (e) {}\n        document.getElementById('rwErrCard')?.remove();\n        const stack = String((err && err.stack) || '')")
mod = r"""    // ===== v2.230 แจ้งบั๊กแนบรูปแคปหน้าจอได้ + ระบบตรวจจับข้อผิดพลาดแล้วส่งให้ทีมอัตโนมัติ (ผู้ใช้เปิดเอง) + เรียนรู้ว่า error ไหนเกิดบ่อย =====
    (function () {
      const AK = 'rw_auto_rep', SK = 'rw_err_stats';
      const stats = () => { try { return JSON.parse(localStorage.getItem(SK) || '{}') || {}; } catch (e) { return {}; } };
      document.addEventListener('change', async (e) => {
        const t = e.target; if (!t) return;
        if (t.id === 'fbAutoChk') { try { localStorage.setItem(AK, t.checked ? '1' : '0'); } catch (er) {} showToast(t.checked ? 'เปิดส่งรายงานอัตโนมัติแล้วค่ะ ขอบคุณที่ช่วยทีมงาน 💙' : 'ปิดส่งรายงานอัตโนมัติแล้วค่ะ', 'success'); return; }
        if (t.id === 'fbShotInput' && t.files && t.files[0]) {
          const prev = document.getElementById('fbShotPrev'); if (prev) prev.textContent = 'กำลังย่อรูป...';
          try { const c = await compressImageToMedia(t.files[0], 1000, 0.7, 240000); window.__fbShot = c.dataUrl; if (prev) prev.innerHTML = '<div style="display:flex;align-items:center;gap:10px"><img src="' + c.dataUrl + '" style="width:54px;height:54px;border-radius:10px;object-fit:cover"><span style="flex:1">แนบรูปแล้ว ✓</span><button type="button" id="fbShotDel" style="padding:4px 10px;border-radius:99px;background:rgba(255,255,255,.1);color:#fff;font-size:11px">ลบ</button></div>'; }
          catch (er) { window.__fbShot = null; if (prev) prev.textContent = 'ใช้รูปนี้ไม่ได้ ลองรูปอื่นนะคะ'; }
          t.value = '';
        }
      });
      document.addEventListener('click', (e) => { if (e.target && e.target.id === 'fbShotDel') { window.__fbShot = null; const p = document.getElementById('fbShotPrev'); if (p) p.textContent = 'แคปหน้าจอตอนเจอปัญหา แล้วแนบมาได้เลย ช่วยให้ทีมหาสาเหตุเร็วขึ้นมาก'; } });
      const mo = new MutationObserver(() => { const c = document.getElementById('fbAutoChk'); if (c && !c.__b) { c.__b = 1; try { c.checked = localStorage.getItem(AK) === '1'; } catch (e) {} } });
      mo.observe(document.body, { childList: true, subtree: true });
      /* ส่งอัตโนมัติ: เฉพาะเมื่อผู้ใช้เปิดไว้ • ไม่ซ้ำ error เดิมภายใน 6 ชม. • ไม่เกิน 1 ครั้ง/นาที • นับจำนวนครั้งที่เกิดเพื่อให้ทีมจัดลำดับความสำคัญ */
      let lastAt = 0;
      window.rwAutoSend = function (msg, stack) {
        try {
          if (localStorage.getItem(AK) !== '1') return false;
          const sig = String(msg || '').replace(/\d+/g, 'N').slice(0, 70), S = stats(), now = Date.now(); const e = S[sig] || (S[sig] = { n: 0, sent: 0 }); e.n++; e.last = now;
          const keys = Object.keys(S); if (keys.length > 60) delete S[keys[0]]; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (er) {}
          const C = window.YukoCloud, cu = (state.users || []).find(x => x.id === state.currentUserId);
          if (!(C && C.ready && C.user && C.db && cu && cu.cloudUid === C.user.uid)) return true;
          if (now - e.sent < 6 * 3600000 || now - lastAt < 60000) return true;
          lastAt = now; e.sent = now; try { localStorage.setItem(SK, JSON.stringify(S)); } catch (er) {}
          const ua = navigator.userAgent || '', dev = /iPad/.test(ua) ? 'iPad' : /iPhone/.test(ua) ? 'iPhone' : /Android/.test(ua) ? 'Android' : 'อื่นๆ';
          const tab = (document.querySelector('[id^="tab-"]:not(.hidden)') || {}).id || '';
          const text = ('[ตรวจพบอัตโนมัติ] ' + String(msg || '').slice(0, 300) + '\nหน้า: ' + tab + '\nstack: ' + String(stack || '').split('\n').slice(0, 4).join(' | ').slice(0, 500)).slice(0, 1500);
          C.db.collection('feedback').add({ uid: C.user.uid, type: 'bug', text, ver: APP_VERSION, device: dev + ' ' + screen.width + 'x' + screen.height, at: now, status: 'new', note: '', auto: true, sig, cnt: e.n }).catch(() => {});
          return true;
        } catch (er) { return false; }
      };
    })();
"""
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]
rep("const APP_VERSION = '2.229.1';","const APP_VERSION = '2.230.0';")
rep("      { v: '2.229.1',","      { v: '2.230.0', date: '2026-12-20', how: ['แจ้งบั๊ก/เสนอฟีเจอร์: ปุ่ม 📸 แนบรูปแคปหน้าจอ (ย่อให้อัตโนมัติ ไม่เกิน ~240KB) ทีมงานเห็นภาพในหน้าจัดการ กดขยายได้', 'ตัวเลือก 🤖 ส่งรายงานข้อผิดพลาดอัตโนมัติ (ผู้ใช้เปิดเอง ปิดได้ตลอด): เจอ error → ส่งให้ทีมเงียบๆ เฉพาะข้อความ error/เวอร์ชัน/ชนิดเครื่อง ไม่ส่งข้อมูลส่วนตัว', 'ระบบเรียนรู้: นับว่า error ไหนเกิดกี่ครั้ง ไม่ส่งซ้ำเรื่องเดิมใน 6 ชม. และแนบจำนวนครั้งให้ทีมจัดลำดับความสำคัญ'], pub: ['แนบรูปในแจ้งบั๊ก + ตรวจจับบั๊กอัตโนมัติ'], items: ['fbShotInput', 'rwAutoSend'] },\n      { v: '2.229.1',")
open(p,'w',encoding='utf-8').write(s)
