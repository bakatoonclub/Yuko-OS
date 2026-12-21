p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.286.0';","const APP_VERSION = '2.287.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.287.0', date: '2026-12-21', how: ['แท็บรูปภาพ: แถบสรุป (รูป/อัลบั้ม) การ์ดรูปมุมโค้งเด้งเข้า แตะรูปเปิดหน้าต่างเวทมนตร์ ดูรูปใหญ่ เลื่อนก่อนหน้า/ถัดไป พร้อมคำบรรยาย', 'แท็บบันทึกไว้: แยกหมวด ทั้งหมด/รูป/วิดีโอ/ข้อความ เป็นการ์ดมีรูปย่อ แตะเปิดหน้าต่างเวทมนตร์ดูโพสต์เต็ม มีปุ่มเลิกบันทึก/ไปที่ฟีด'], pub: ['แท็บรูปภาพและบันทึกไว้ในโปรไฟล์ออกแบบใหม่ แยกหมวด การ์ด และหน้าต่างเวทมนตร์'], items: ['แท็บรูปภาพ/บันทึกไว้ในโปรไฟล์ออกแบบใหม่'] },\n")
MOD = r"""    // ===== v2.287 โปรไฟล์: แท็บรูปภาพ + บันทึกไว้ (แยกหมวด • การ์ด • หน้าต่างเวทมนตร์) =====
    (function () {
      let svF = 'all';
      const meU = function () { return (state.users || []).find(function (x) { return x.id === state.currentUserId; }); };
      const isImg = function (p) { return !!(p && p.media && p.media.type === 'image' && p.media.src); };
      const isVid = function (p) { return !!(p && p.media && p.media.type === 'video' && p.media.src); };
      const dt = function (t) { try { return new Date(t || Date.now()).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return ''; } };
      if (!document.getElementById('rwPsCss')) { const st = document.createElement('style'); st.id = 'rwPsCss'; st.textContent =
        '#pfPhotosGrid.rw-phg{gap:8px}#pfPhotosGrid.rw-phg>div{border-radius:18px;border:1px solid rgba(255,255,255,.1);box-shadow:0 6px 16px rgba(0,0,0,.35);animation:rwPhIn .45s cubic-bezier(.3,1.4,.5,1) both;animation-delay:calc(var(--i,0)*35ms);transition:transform .2s}#pfPhotosGrid.rw-phg>div:active{transform:scale(.94)}@keyframes rwPhIn{from{opacity:0;transform:translateY(14px) scale(.85)}}'
        + '#rwPhHero{display:flex;gap:8px;margin-bottom:8px}#rwPhHero div{flex:1;text-align:center;padding:9px 4px;border-radius:16px;background:linear-gradient(160deg,rgba(99,102,241,.25),rgba(236,72,153,.15));border:1px solid rgba(165,180,252,.3);font-size:10.5px;color:#c7d2fe}#rwPhHero b{display:block;font-size:19px;color:#fff}'
        + '.rw-svf{display:flex;gap:6px;overflow-x:auto;padding-bottom:2px}.rw-svf button{flex:none;padding:6px 12px;border-radius:99px;font-size:11px;font-weight:700;background:#3a3b3c;color:#e2e8f0;transition:transform .15s}.rw-svf button.a{background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff}.rw-svf button:active{transform:scale(.9)}'
        + '.rw-svc{display:flex;gap:10px;align-items:center;padding:9px;border-radius:18px;background:linear-gradient(160deg,rgba(251,191,36,.1),rgba(255,255,255,.04));border:1px solid rgba(251,191,36,.28);cursor:pointer;animation:rwPhIn .4s both;animation-delay:calc(var(--i,0)*45ms);transition:transform .15s}.rw-svc:active{transform:scale(.97)}'
        + '.rw-svc .th{flex:none;width:66px;height:66px;border-radius:14px;overflow:hidden;background:linear-gradient(135deg,#312e81,#831843);display:flex;align-items:center;justify-content:center;font-size:26px}.rw-svc .th img{width:100%;height:100%;object-fit:cover}.rw-svc .in{min-width:0;flex:1}.rw-svc .in b{font-size:12px;color:#fff}.rw-svc .in p{font-size:11.5px;color:#cbd5e1;margin:2px 0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word}.rw-svc .in small{font-size:10px;color:#94a3b8}'
        + '@media(prefers-reduced-motion:reduce){#pfPhotosGrid.rw-phg>div,.rw-svc{animation:none}}';
        document.head.appendChild(st); }
      function photosHub() {
        const g = document.getElementById('pfPhotosGrid'); if (!g) return; g.classList.add('rw-phg');
        Array.prototype.forEach.call(g.children, function (c, i) { c.style.setProperty('--i', Math.min(i, 16)); });
        const first = document.querySelector('.pf-photo-sub-btn'); if (!first) return; const row = first.parentNode;
        let h = document.getElementById('rwPhHero'); if (!h) { h = document.createElement('div'); h.id = 'rwPhHero'; row.parentNode.insertBefore(h, row); }
        const cu = meU(), mine = (state.feedPosts || []).filter(function (p) { return cu && p.authorId === cu.id; });
        const nImg = mine.filter(isImg).length, nVid = mine.filter(isVid).length, nAlb = (state.albums || []).filter(function (a) { return cu && a.authorId === cu.id; }).length;
        h.innerHTML = '<div><b>' + nImg + '</b>🖼️ รูป</div><div><b>' + nVid + '</b>🎬 วิดีโอ</div><div><b>' + nAlb + '</b>📚 อัลบั้ม</div>';
      }
      function photoView(src) {
        if (!window.rwMagic) return false;
        const g = document.getElementById('pfPhotosGrid'); const list = g ? Array.prototype.map.call(g.querySelectorAll('img[data-lightbox-src]'), function (i) { return i.dataset.lightboxSrc; }) : [src];
        let idx = Math.max(0, list.indexOf(src));
        const body = function () { const sr = list[idx], p = (state.feedPosts || []).find(function (x) { return x.media && x.media.src === sr; });
          return '<img src="' + escapeHtml(sr) + '" style="width:100%;max-height:52dvh;object-fit:contain;border-radius:16px;background:#020617">' + (p && p.text ? '<div style="margin-top:8px;font-size:13px;line-height:1.5">' + escapeHtml(String(p.text).slice(0, 220)) + '</div>' : '') + '<div style="margin-top:6px;font-size:10.5px;color:#a5b4fc">' + (idx + 1) + ' / ' + list.length + (p ? ' • ' + dt(p.ts) : '') + '</div>'; };
        const w = window.rwMagic.open({ title: '🖼️ รูปภาพ', color: '#38bdf8', html: body(), footer: list.length > 1 ? '<button type="button" class="rw-slime" data-ph="prev">◀</button><button type="button" class="rw-slime" data-ph="full">🔍 เต็มจอ</button><button type="button" class="rw-slime" data-ph="next">▶</button>' : '<button type="button" class="rw-slime" data-ph="full">🔍 เต็มจอ</button><button type="button" class="rw-slime" data-mg="x">ปิด</button>',
          onClick: function (e, close) { const b = e.target.closest('[data-ph]'); if (!b) return; const k = b.dataset.ph;
            if (k === 'full') { close(); setTimeout(function () { try { openPhotoLightbox(list[idx]); } catch (x) {} }, 400); return; }
            idx = (idx + (k === 'next' ? 1 : -1) + list.length) % list.length; const bd = w.el.querySelector('.bdy'); if (bd) bd.innerHTML = body(); try { window.rwMagic.sfx.tap(); } catch (x) {} } });
        return true;
      }
      document.addEventListener('click', function (e) { const im = e.target && e.target.closest && e.target.closest('#pfPhotosGrid img[data-lightbox-src]'); if (!im) return; if (photoView(im.dataset.lightboxSrc)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
      function savedHub() {
        const box = document.getElementById('pfSavedPostsList'); if (!box) return;
        const ids = Array.isArray(state.savedPostIds) ? state.savedPostIds : [], all = (state.feedPosts || []).filter(function (p) { return ids.indexOf(p.id) >= 0; });
        if (!all.length) return;
        const cat = { all: all, img: all.filter(isImg), vid: all.filter(isVid), txt: all.filter(function (p) { return !(p.media && p.media.src); }) };
        const list = cat[svF] || all;
        const chips = [['all', '🔖 ทั้งหมด'], ['img', '🖼️ รูป'], ['vid', '🎬 วิดีโอ'], ['txt', '📝 ข้อความ']].map(function (c) { return '<button type="button" data-rw-svf="' + c[0] + '" class="' + (svF === c[0] ? 'a' : '') + '">' + c[1] + ' ' + cat[c[0]].length + '</button>'; }).join('');
        box.innerHTML = '<div class="rw-svf">' + chips + '</div>' + (list.length ? list.map(function (p, i) {
          const th = isImg(p) ? '<img src="' + escapeHtml(p.media.src) + '" loading="lazy" alt="">' : (isVid(p) ? '🎬' : '📝');
          return '<div class="rw-svc" style="--i:' + Math.min(i, 12) + '" data-rw-sv="' + escapeHtml(p.id) + '"><div class="th">' + th + '</div><div class="in"><b>' + escapeHtml(p.authorName || 'ผู้ใช้') + '</b><p>' + escapeHtml(p.text || (isImg(p) ? 'รูปภาพ' : isVid(p) ? 'วิดีโอ' : '')) + '</p><small>' + dt(p.ts) + '</small></div></div>';
        }).join('') : '<div class="glass rounded-2xl p-4 text-xs text-slate-400 text-center">ไม่มีโพสต์ในหมวดนี้</div>');
      }
      function savedView(id) {
        const p = (state.feedPosts || []).find(function (x) { return x.id === id; }); if (!p || !window.rwMagic) return;
        const media = isImg(p) ? '<img src="' + escapeHtml(p.media.src) + '" style="width:100%;max-height:50dvh;object-fit:contain;border-radius:16px;margin-top:8px;background:#020617">' : (isVid(p) ? '<video src="' + escapeHtml(p.media.src) + '" controls playsinline preload="metadata" style="width:100%;max-height:50dvh;border-radius:16px;margin-top:8px;background:#000"></video>' : '');
        window.rwMagic.open({ title: '🔖 ' + escapeHtml(p.authorName || 'โพสต์ที่บันทึก'), color: '#fbbf24', html: (p.text ? escapeHtml(p.text) : '') + media + '<div style="margin-top:8px;font-size:10.5px;color:#a5b4fc">' + dt(p.ts) + '</div>',
          footer: '<button type="button" class="rw-slime" data-sv="un">🗑️ เลิกบันทึก</button><button type="button" class="rw-slime" data-sv="go">📰 ไปฟีด</button><button type="button" class="rw-slime" data-mg="x">ปิด</button>',
          onClick: function (e, close) { const b = e.target.closest('[data-sv]'); if (!b) return;
            if (b.dataset.sv === 'un') { state.savedPostIds = (state.savedPostIds || []).filter(function (x) { return x !== id; }); try { saveState(); } catch (x) {} close(); setTimeout(function () { renderProfileTimeline(); }, 300); try { showToast('เลิกบันทึกแล้วค่ะ', 'info'); } catch (x) {} }
            else if (b.dataset.sv === 'go') { close(); setTimeout(function () { try { switchTab('feed'); } catch (x) {} }, 350); } } });
      }
      document.addEventListener('click', function (e) {
        const f = e.target && e.target.closest && e.target.closest('[data-rw-svf]'); if (f) { svF = f.dataset.rwSvf; savedHub(); try { window.rwMagic && window.rwMagic.sfx.tap(); } catch (x) {} return; }
        const c = e.target && e.target.closest && e.target.closest('[data-rw-sv]'); if (c) savedView(c.dataset.rwSv);
      });
      const hub = function () { try { photosHub(); } catch (e) {} try { savedHub(); } catch (e) {} };
      const sw1 = switchPfSubtab; switchPfSubtab = function (t) { const r = sw1(t); if (t === 'photos' || t === 'saved') hub(); return r; };
      if (typeof renderProfileTimeline === 'function') { const rt1 = renderProfileTimeline; renderProfileTimeline = function () { const r = rt1.apply(this, arguments); hub(); return r; }; }
      if (typeof renderProfilePhotosSubView === 'function') { const rp1 = renderProfilePhotosSubView; renderProfilePhotosSubView = function () { const r = rp1.apply(this, arguments); try { photosHub(); } catch (e) {} return r; }; }
    })();
"""
rep("    })();\n    // ===== v2.237.1 ปุ่ม Discord", "    })();\n"+MOD+"    // ===== v2.237.1 ปุ่ม Discord")
open(p,'w',encoding='utf-8').write(s)
