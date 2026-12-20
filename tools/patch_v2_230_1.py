p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
mod = r"""    // ===== v2.230.1 ตอบ Story: ช่องพิมพ์ไม่ถูกแป้นพิมพ์บัง + แสดงชัดว่าแนบ Story อะไร และตอบในนามใคร =====
    (function () {
      const m = document.getElementById('storyViewerModal'), w = document.getElementById('svReplyWrap'), inp = document.getElementById('svReplyInput'); if (!m || !w || !inp) return;
      const st = document.createElement('style'); st.textContent = '#svAttach{display:flex;align-items:center;gap:9px;padding:7px 10px;border-radius:16px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);backdrop-filter:blur(10px);color:#fff;font-size:11px;line-height:1.35;animation:lxIn .3s both}#svAttach.hidden{display:none}#svAttach .th{width:34px;height:44px;border-radius:9px;background:linear-gradient(135deg,#6366f1,#ec4899) center/cover;flex:none;box-shadow:0 0 0 1.5px rgba(255,255,255,.5)}';
      document.head.appendChild(st);
      const at = document.createElement('div'); at.id = 'svAttach'; at.className = 'hidden'; w.parentNode.insertBefore(at, w);
      function fill(s) {
        const mine = s.authorId === state.currentUserId; if (mine) { at.classList.add('hidden'); return; }
        const cu = (state.users || []).find(x => x.id === state.currentUserId), ow = (state.users || []).find(x => x.id === s.authorId);
        const src = s.media && s.media.src && s.media.type === 'image' ? s.media.src : '';
        at.innerHTML = '<div class="th" style="' + (src ? 'background-image:url(' + JSON.stringify(src).slice(1, -1).replace(/\(/g, '%28').replace(/\)/g, '%29') + ')' : '') + '"></div><div style="min-width:0;flex:1"><b>📎 แนบ Story นี้ไปกับข้อความ</b><div style="opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">ตอบในนาม ' + escapeHtml((cu && (cu.displayName || cu.username)) || 'คุณ') + ' → ' + escapeHtml((ow && (ow.displayName || ow.username)) || s.authorName || 'เจ้าของ Story') + '</div></div>';
        at.classList.remove('hidden');
      }
      const o = window.rwSvReplyInit; if (typeof o === 'function' && !o.__a) { const wr = function (s) { const r = o.apply(this, arguments); try { fill(s); } catch (e) {} return r; }; wr.__a = 1; window.rwSvReplyInit = wr; }
      /* แป้นพิมพ์: ปรับกรอบให้สูงเท่าพื้นที่ที่มองเห็น + หยุดวิดีโอระหว่างพิมพ์ */
      let vid = null;
      function fit() { const v = window.visualViewport; if (!v || document.activeElement !== inp) { m.style.height = ''; m.style.top = ''; return; } m.style.top = v.offsetTop + 'px'; m.style.height = v.height + 'px'; m.style.bottom = 'auto'; }
      if (window.visualViewport) { visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit); }
      inp.addEventListener('focus', () => { fit(); setTimeout(fit, 300); try { vid = m.querySelector('video'); if (vid && !vid.paused) { vid.pause(); } else vid = null; } catch (e) {} try { window.scrollTo(0, 0); } catch (e) {} });
      inp.addEventListener('blur', () => { setTimeout(() => { m.style.height = ''; m.style.top = ''; m.style.bottom = ''; }, 120); try { if (vid) { vid.play().catch(() => {}); vid = null; } } catch (e) {} });
    })();
"""
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]
rep("const APP_VERSION = '2.230.0';","const APP_VERSION = '2.230.1';")
rep("      { v: '2.230.0',","      { v: '2.230.1', date: '2026-12-20', how: ['ตอบ Story: มีแถบแสดงชัดว่า แนบ Story นี้ไปกับข้อความ พร้อมรูปย่อ และ ตอบในนาม <ชื่อเรา> → <เจ้าของ Story>', 'ช่องพิมพ์ตอบไม่ถูกแป้นพิมพ์บัง (ปรับตามพื้นที่เหนือแป้นพิมพ์) และหยุดวิดีโอ Story ชั่วคราวระหว่างพิมพ์', 'เจ้าของ Story เห็นในแชทเป็นการ์ด 📖 Story ที่ถูกตอบ + ข้อความ (ระบบเดิม v2.188/2.203)'], pub: ['ตอบ Story ชัดเจนและพิมพ์ง่ายขึ้น'], items: ['svAttach'] },\n      { v: '2.230.0',")
open(p,'w',encoding='utf-8').write(s)
