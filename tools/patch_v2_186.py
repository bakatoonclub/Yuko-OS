import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.185.2';","const APP_VERSION = '2.186.0';")
rep("      { v: '2.185.2',","      { v: '2.186.0', date: '2026-12-20', how: ['อัปโหลดรูป/คลิป/สตอรี่/ไฟล์แชต จะมีหลอดความคืบหน้าด้านบน เสร็จแล้วมีพลุเล็กๆ','ถ้าเกิดข้อผิดพลาด จะมีการ์ดขึ้นมา กด ส่งรายงานถึงทีมงาน ได้ทันที ระบบแนบรายละเอียดให้เอง'], pub: ['หลอดสถานะอัปโหลดสวยๆ พร้อมพลุเล็กๆ เมื่อสำเร็จ (ไม่ต้องอ่านข้อความแจ้ง)','เจอบั๊ก/ข้อผิดพลาด → ขึ้นการ์ดให้กดส่งรายงานถึงแอดมินทันที พร้อมรายละเอียดที่ช่วยหาสาเหตุ'], items: ['cldPill → หลอดความคืบหน้า (parse %), rwUpDone() พลุ, rwFakeProg() สำหรับรูป/สตอรี่','rwErrCard: window error/unhandledrejection (กรองเฉพาะ TypeError/ReferenceError/RangeError/SyntaxError ในโค้ดเรา) + upload fail → feedback(type bug) พร้อม tab/version/device/stack; throttle 60s, dedupe 10 นาที'] },\n      { v: '2.185.2',")
# new cldPill + helpers
a=s.index("    function cldPill(txt) {"); b=s.index("    const __vidUp = new Set();")
new='''    function rwUpCss() {
      if (document.getElementById('rwUpCss')) return;
      const st = document.createElement('style'); st.id = 'rwUpCss';
      st.textContent = '@keyframes rwShim{0%{background-position:0 0}100%{background-position:40px 0}}@keyframes rwBurst{0%{transform:translate(0,0) scale(.4);opacity:1}100%{transform:translate(var(--bx),var(--by)) scale(1) rotate(var(--br));opacity:0}}@keyframes rwTick{0%{transform:scale(0)}60%{transform:scale(1.35)}100%{transform:scale(1)}}.rw-up{position:fixed;left:50%;transform:translateX(-50%);z-index:9450;width:min(88vw,340px);padding:10px 14px 12px;border-radius:18px;background:rgba(15,23,42,.92);backdrop-filter:blur(10px);border:1px solid rgba(125,170,255,.35);box-shadow:0 10px 34px rgba(0,0,0,.45);color:#fff}.rw-up .tr{height:8px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden;margin-top:7px}.rw-up .fl{height:100%;width:0;border-radius:99px;background:linear-gradient(90deg,#38bdf8,#a78bfa,#f472b6);background-size:40px 8px;transition:width .25s ease}.rw-up .fl.ind{width:100%;background-image:repeating-linear-gradient(45deg,#38bdf8 0 10px,#a78bfa 10px 20px);animation:rwShim .8s linear infinite}.rw-bp{position:fixed;width:9px;height:9px;border-radius:3px;z-index:9460;pointer-events:none;animation:rwBurst 1.1s ease-out forwards}';
      document.head.appendChild(st);
    }
    function cldPill(txt) {
      let el = document.getElementById('vidUpPill');
      if (!txt) { el && el.remove(); return; }
      rwUpCss();
      const m = /(\\d{1,3})\\s*%/.exec(txt); const pct = m ? Math.min(100, +m[1]) : null; const label = txt.replace(/\\s*\\d{1,3}\\s*%/, '').replace(/\\s*\\(ครั้งที่/, ' (ครั้งที่').trim();
      if (!el) { el = document.createElement('div'); el.id = 'vidUpPill'; el.className = 'rw-up'; el.style.top = 'max(env(safe-area-inset-top),12px)'; el.innerHTML = '<div style="display:flex;justify-content:space-between;gap:8px;font-size:12px;font-weight:800"><span class="lb"></span><span class="pc"></span></div><div class="tr"><div class="fl"></div></div>'; document.body.appendChild(el); }
      el.querySelector('.lb').textContent = label; el.querySelector('.pc').textContent = pct == null ? '' : pct + '%';
      const fl = el.querySelector('.fl'); fl.classList.toggle('ind', pct == null); if (pct != null) fl.style.width = pct + '%';
    }
    let __upDoneT = 0;
    function rwUpDone() {
      const now = Date.now(); if (now - __upDoneT < 1200) return; __upDoneT = now; rwUpCss();
      const cx = window.innerWidth / 2, cy = Math.max(70, (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--sat')) || 0) + 70);
      const tk = document.createElement('div'); tk.textContent = '✅'; tk.style.cssText = 'position:fixed;left:' + (cx - 22) + 'px;top:' + (cy - 26) + 'px;font-size:44px;z-index:9461;pointer-events:none;animation:rwTick .5s ease-out;transition:opacity .4s';
      document.body.appendChild(tk); setTimeout(() => { tk.style.opacity = '0'; }, 900); setTimeout(() => tk.remove(), 1400);
      const cols = ['#38bdf8', '#a78bfa', '#f472b6', '#facc15', '#34d399', '#fb7185'];
      for (let i = 0; i < 26; i++) {
        const d = document.createElement('div'); d.className = 'rw-bp'; const ang = Math.random() * Math.PI * 2, r = 50 + Math.random() * 90;
        d.style.left = cx + 'px'; d.style.top = cy + 'px'; d.style.background = cols[i % cols.length];
        d.style.setProperty('--bx', Math.cos(ang) * r + 'px'); d.style.setProperty('--by', Math.sin(ang) * r + 'px'); d.style.setProperty('--br', (Math.random() * 540 - 270) + 'deg');
        document.body.appendChild(d); setTimeout(() => d.remove(), 1200);
      }
      try { if (navigator.vibrate) navigator.vibrate(12); } catch (e) {}
    }
    function rwFakeProg(label, ms) {
      const t0 = Date.now(); const dur = ms || 900; cldPill(label + ' 0%');
      const iv = setInterval(() => { const pc = Math.min(100, Math.round((Date.now() - t0) / dur * 100)); cldPill(label + ' ' + pc + '%'); if (pc >= 100) { clearInterval(iv); setTimeout(() => { cldPill(''); rwUpDone(); }, 150); } }, 80);
    }
    window.rwUpDone = rwUpDone; window.rwFakeProg = rwFakeProg;
    // ===== v2.186 รายงานข้อผิดพลาดถึงแอดมินทันที =====
    (function rwErrReport() {
      let lastShow = 0; const seen = {}; let cur = null;
      const IGN = /ResizeObserver|Script error|Non-Error|AbortError|NotAllowedError|play\\(\\)|Failed to fetch|Load failed|NetworkError|The operation was aborted|lucide/i;
      function mine(e, src) { const f = String((e && e.filename) || src || ''); return !f || f.indexOf(location.origin) === 0 || /index\\.html/.test(f); }
      function card(title, err) {
        const msg = String((err && (err.message || err)) || title || '').slice(0, 300);
        const key = msg.slice(0, 80); const now = Date.now();
        if (now - lastShow < 60000 || (seen[key] && now - seen[key] < 600000)) return; lastShow = now; seen[key] = now;
        document.getElementById('rwErrCard')?.remove();
        const stack = String((err && err.stack) || '').split('\\n').slice(0, 4).join(' | ').slice(0, 400);
        const tab = (document.querySelector('[id^="tab-"]:not(.hidden)') || {}).id || '';
        const d = document.createElement('div'); d.id = 'rwErrCard'; d.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(92px + env(safe-area-inset-bottom));z-index:9470;width:min(92vw,360px);background:rgba(30,20,28,.96);border:1px solid rgba(251,113,133,.55);border-radius:18px;padding:12px 14px;color:#fff;box-shadow:0 12px 34px rgba(0,0,0,.5)';
        d.innerHTML = '<div style="font-weight:800;font-size:13px">😵 ' + escapeHtml(title || 'เกิดข้อผิดพลาดบางอย่าง') + '</div><div style="font-size:11px;color:#fecdd3;margin-top:3px;word-break:break-word">' + escapeHtml(msg.slice(0, 120)) + '</div><div style="display:flex;gap:8px;margin-top:9px"><button type="button" id="rwErrSend" style="flex:1;height:38px;border-radius:12px;background:linear-gradient(90deg,#f43f5e,#ec4899);font-weight:800;font-size:12px">📨 ส่งรายงานถึงทีมงาน</button><button type="button" id="rwErrX" style="width:44px;height:38px;border-radius:12px;background:rgba(255,255,255,.12)">✕</button></div>';
        document.body.appendChild(d); cur = { msg, stack, tab };
        setTimeout(() => { if (document.getElementById('rwErrCard') === d) d.remove(); }, 20000);
      }
      window.rwErrCard = card;
      document.addEventListener('click', async (ev) => {
        const t = ev.target && ev.target.closest && ev.target.closest('#rwErrSend,#rwErrX'); if (!t) return;
        if (t.id === 'rwErrX') { document.getElementById('rwErrCard')?.remove(); return; }
        const C = window.YukoCloud; const cu = (state.users || []).find(x => x.id === state.currentUserId);
        const ua = navigator.userAgent || ''; const dev = /iPad/.test(ua) ? 'iPad' : /iPhone/.test(ua) ? 'iPhone' : /Android/.test(ua) ? 'Android' : 'อื่นๆ';
        const text = ('[รายงานอัตโนมัติ] ' + cur.msg + '\\nหน้า: ' + cur.tab + ' ' + (location.hash || '') + '\\nstack: ' + cur.stack).slice(0, 1500);
        if (C && C.ready && C.user && C.db && cu && cu.cloudUid === C.user.uid) {
          try { await C.db.collection('feedback').add({ uid: C.user.uid, type: 'bug', text, ver: APP_VERSION, device: dev + ' ' + screen.width + 'x' + screen.height, at: Date.now(), status: 'new', note: '' }); document.getElementById('rwErrCard')?.remove(); showToast('ส่งรายงานถึงทีมงานแล้วค่ะ ขอบคุณมาก 💙', 'success'); }
          catch (e) { showToast('ส่งรายงานไม่สำเร็จ ลองใหม่อีกครั้งนะคะ', 'warn'); }
        } else { showToast('ต้องเข้าสู่ระบบบัญชี Cloud ก่อนถึงจะส่งรายงานได้ค่ะ', 'warn'); }
      });
      window.addEventListener('error', (e) => { try { const er = e.error; if (!er || !/^(TypeError|ReferenceError|RangeError|SyntaxError)$/.test(er.name) || IGN.test(er.message || '') || !mine(e)) return; card('เกิดข้อผิดพลาดในแอป', er); } catch (x) {} });
      window.addEventListener('unhandledrejection', (e) => { try { const er = e.reason; if (!er || !/^(TypeError|ReferenceError|RangeError|SyntaxError)$/.test(er.name || '') || IGN.test(er.message || '')) return; card('เกิดข้อผิดพลาดในแอป', er); } catch (x) {} });
    })();
'''
s=s[:a]+new+s[b:]
# success: silent + confetti
rep("        cldPill(''); showToast(ok ? 'วิดีโอขึ้น Cloud แล้ว เพื่อนดูได้แล้วค่ะ ✅' : 'วิดีโอกำลังประมวลผล อีกสักครู่เพื่อนจะเห็นค่ะ', ok ? 'success' : 'info');","        cldPill(''); if (ok) rwUpDone(); else showToast('วิดีโอกำลังประมวลผล อีกสักครู่เพื่อนจะเห็นค่ะ', 'info');")
rep("      } catch (e) { cldPill(''); vidSetStatus(postId, 'fail', (e && e.message) || '');","      } catch (e) { cldPill(''); try { rwErrCard('อัปโหลดคลิปไม่สำเร็จ', e); } catch (x) {} vidSetStatus(postId, 'fail', (e && e.message) || '');")
rep("      } catch (e) { cldPill(''); return null; }\n    }","      } catch (e) { cldPill(''); try { rwErrCard('ส่งไฟล์ในแชตไม่สำเร็จ', e); } catch (x) {} return null; }\n    }")
# chat file success
rep("        cldPill('');\n        const base = `https://res.cloudinary.com/${CLD_CLOUD}/${rt}/upload/`;","        cldPill(''); rwUpDone();\n        const base = `https://res.cloudinary.com/${CLD_CLOUD}/${rt}/upload/`;")
# image post & story
rep("      // Immediately publish to feed & clear composer/preview so UI NEVER hangs","      if (mediaSnap && mediaSnap.type !== 'video') setTimeout(() => { try { rwFakeProg('📤 กำลังโพสต์รูป', 900); } catch (e) {} }, 200);\n      // Immediately publish to feed & clear composer/preview so UI NEVER hangs")
rep("        try { const _C = window.YukoCloud; if (_C && _C.mirrorStories) _C.mirrorStories();","        try { if (media && media.type !== 'video') rwFakeProg('⭕ กำลังลงสตอรี่', 900); } catch (e) {}\n        try { const _C = window.YukoCloud; if (_C && _C.mirrorStories) _C.mirrorStories();")
open(p,'w',encoding='utf-8').write(s)
