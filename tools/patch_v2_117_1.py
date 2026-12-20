"""v2.117.1 — ปุ่มเลือกคุณภาพวิดีโอ (360p/720p/1080p/H.265 เฉพาะเครื่องที่เล่นได้)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.117.0';", "const APP_VERSION = '2.117.1';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.117.1', date: '2026-12-20', items: ['วิดีโอบน Cloud มีปุ่มเลือกคุณภาพ ⚙️ มุมวิดีโอ: 360p ประหยัดเน็ต / 720p (ค่าเริ่มต้น เล่นได้ทุกเครื่อง) / 1080p คมชัด / H.265 ไฟล์เล็กลงราว 30–40% (แสดงเฉพาะเครื่องที่เล่น H.265 ได้ เช่น iPhone/iPad/Safari) • จำค่าที่เลือกไว้'] },\n")
rep("    // v2.116.1 เก็บวิดีโอในเครื่อง (IndexedDB) กัน blob: URL หมดอายุ\n", r"""    // v2.117.1 ปุ่มเลือกคุณภาพวิดีโอ Cloudinary
    (function cldQuality() {
      const RX = /^(https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/)([^\/]+)\/(.+?)\.mp4$/;
      const Q = { '360': 'vc_h264,ac_aac,q_auto:eco,w_360,c_limit', '720': 'vc_h264,ac_aac,q_auto:good,w_720,c_limit', '1080': 'vc_h264,ac_aac,q_auto:good,w_1080,c_limit', 'h265': 'vc_h265,ac_aac,q_auto:good,w_720,c_limit' };
      const LAB = { '360': '360p • ประหยัดเน็ต', '720': '720p • ปกติ', '1080': '1080p • คมชัด', 'h265': 'H.265 • ไฟล์เล็ก (720p)' };
      const can265 = (() => { try { const v = document.createElement('video'); return ['video/mp4; codecs="hvc1"', 'video/mp4; codecs="hev1"'].some(t => v.canPlayType(t) !== ''); } catch (e) { return false; } })();
      const pref = () => { let q = '720'; try { q = localStorage.getItem('yuko_vq') || '720'; } catch (e) {} if (q === 'h265' && !can265) q = '720'; return Q[q] ? q : '720'; };
      const curQ = (url) => { const m = RX.exec(url); if (!m) return ''; const f = Object.keys(Q).find(k => Q[k] === m[2]); return f || '720'; };
      const urlFor = (url, q) => { const m = RX.exec(url); return m ? m[1] + Q[q] + '/' + m[3] + '.mp4' : url; };
      function switchQ(v, q) {
        const t = v.currentTime, playing = !v.paused; const nu = urlFor(v.getAttribute('src') || '', q); if (nu === v.getAttribute('src')) return;
        let tries = 0; const go = () => { v.src = nu; v.addEventListener('loadedmetadata', () => { try { v.currentTime = t; } catch (e) {} if (playing) v.play().catch(() => {}); }, { once: true }); };
        v.onerror = () => { if (++tries <= 6) setTimeout(() => { v.load(); }, 4000); };
        go();
      }
      function decorate(root) {
        (root || document).querySelectorAll('video[src^="https://res.cloudinary.com/v2kacv7m/"]').forEach(v => {
          if (v.dataset.cq) return; v.dataset.cq = '1';
          const want = pref(); if (want !== '720' && curQ(v.getAttribute('src')) !== want) switchQ(v, want);
          const wrap = document.createElement('div'); wrap.className = 'relative'; v.parentNode.insertBefore(wrap, v); wrap.appendChild(v);
          const btn = document.createElement('button'); btn.type = 'button'; btn.textContent = '⚙️'; btn.title = 'คุณภาพวิดีโอ';
          btn.className = 'absolute top-2 right-2 w-8 h-8 rounded-full bg-black/60 text-white text-sm z-10'; wrap.appendChild(btn);
          btn.addEventListener('click', (e) => {
            e.stopPropagation(); wrap.querySelector('[data-cqm]')?.remove();
            const m = document.createElement('div'); m.dataset.cqm = '1'; m.className = 'absolute top-11 right-2 z-20 rounded-xl bg-[#242526] border border-white/15 p-1 text-[12px] shadow-2xl';
            const cur = curQ(v.getAttribute('src'));
            m.innerHTML = Object.keys(Q).filter(k => k !== 'h265' || can265).map(k => `<button type="button" data-q="${k}" class="block w-full text-left px-3 py-1.5 rounded-lg hover:bg-white/10 ${cur === k ? 'text-sky-300 font-bold' : 'text-slate-100'}">${cur === k ? '✓ ' : ''}${LAB[k]}</button>`).join('');
            m.addEventListener('click', (ev) => { const b = ev.target.closest('[data-q]'); if (!b) return; try { localStorage.setItem('yuko_vq', b.dataset.q); } catch (er) {} switchQ(v, b.dataset.q); m.remove(); showToast('เปลี่ยนเป็น ' + LAB[b.dataset.q], 'info'); });
            wrap.appendChild(m); setTimeout(() => document.addEventListener('click', () => m.remove(), { once: true }), 0);
          });
        });
      }
      let tm = 0; new MutationObserver(() => { clearTimeout(tm); tm = setTimeout(() => decorate(document), 200); }).observe(document.body, { childList: true, subtree: true });
      setTimeout(() => decorate(document), 800);
    })();
    // v2.116.1 เก็บวิดีโอในเครื่อง (IndexedDB) กัน blob: URL หมดอายุ
""")
open(path, 'w', encoding='utf-8').write(s)
