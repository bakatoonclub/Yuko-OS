p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.280.0';","const APP_VERSION = '2.281.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.281.0', date: '2026-12-21', how: ['ออกแบบการ์ดโพสต์ใหม่: ปุ่มไลก์ ❤️ คอมเมนต์ แชร์ บันทึก จัดเป็นแถวเดียวเท่ากันเป็นระเบียบ ช่องคอมเมนต์เป็นแคปซูลเดียว (อีโมจิ/รูป/พิมพ์/ส่ง)', 'คอมเมนต์: รูปแนบเป็นการ์ดมุมโค้งขนาดพอดี รายการคอมเมนต์สูงสุด 3 อันแล้วเลื่อนนุ่มๆ มีแอนิเมชันเมื่อมีคอมเมนต์ใหม่ และปุ่ม \"อ่านคอมเมนต์ทั้งหมด\" เด้งหน้าต่างป๊อปอัปอ่านทั้งหมด', 'โพสต์ที่แชร์: แสดงเป็นการ์ดโพสต์ต้นฉบับซ้อนในโพสต์ของคุณ มีรูปโปรไฟล์/ชื่อเจ้าของเดิม สวยและอ่านง่าย'], pub: ['การ์ดโพสต์ใหม่ ปุ่มเป็นระเบียบ คอมเมนต์เลื่อนได้ และโพสต์แชร์สวยขึ้น'], items: ['ปรับการ์ดโพสต์/คอมเมนต์/โพสต์แชร์ให้เป็นระเบียบและสวยงาม'] },\n")
# --- post action bar: one tidy row
rep("<div class=\"flex flex-wrap items-center gap-1 pt-1.5 border-t border-slate-800/80\">${reactionsHtml}</div>","<div class=\"rw-act\"><div>${reactionsHtml}</div>")
rep("<span class=\"text-[10px] text-slate-500 ml-auto\">แตะ 2 ครั้ง/กดค้าง = เลือกอารมณ์</span>","<span class=\"rw-hint text-[10px] text-slate-500 ml-auto\">แตะ 2 ครั้ง/กดค้าง = เลือกอารมณ์</span>")
rep("            <div class=\"flex items-center justify-between gap-1.5 pt-1 text-[11px]\">\n              <div class=\"flex items-center gap-1.5\">\n                <button type=\"button\" data-share-post","            <div class=\"rw-share\">\n              <div class=\"flex items-center gap-1.5\">\n                <button type=\"button\" data-share-post")
rep("title=\"รายงานโพสต์\">🚩 Report</button>\n            </div>","title=\"รายงานโพสต์\">🚩<span class=\"rw-rl\"> Report</span></button>\n            </div></div>")
rep("            ${commentsHtml ? `<div class=\"space-y-1.5 pt-1\">${commentsHtml}</div>` : ''}","            ${commentsHtml ? `<div class=\"yc-list space-y-1.5 pt-1\">${commentsHtml}</div>` : ''}")
rep("            <div class=\"flex items-center gap-1.5 pt-0.5\">\n              <button type=\"button\" data-toggle-stk","            <div class=\"rw-comp\">\n              <button type=\"button\" data-toggle-stk")
rep("class=\"mt-1.5 rounded-lg max-h-40 object-contain border border-slate-800\" />","class=\"yc-img\" loading=\"lazy\" />")
# cloud comment media -> card classes
rep("""return '<video src="' + esc(t) + '" controls playsinline preload="metadata" style="display:block;margin-top:4px;width:100%;max-height:260px;border-radius:12px;background:#000"></video>';""","""return '<video src="' + esc(t) + '" class="yc-vid" controls playsinline preload="metadata"></video>';""")
rep("""return '<img src="' + esc(t) + '" data-lightbox-src="' + esc(t) + '" loading="lazy" style="display:block;margin-top:4px;max-width:100%;max-height:260px;border-radius:12px;cursor:zoom-in">';""","""return '<img src="' + esc(t) + '" data-lightbox-src="' + esc(t) + '" loading="lazy" class="yc-img" style="cursor:zoom-in">';""")
# --- shared post card
rep("sharedFrom: { id: p.id, authorName: p.authorName || '' },","sharedFrom: { id: p.id, authorName: p.authorName || '', authorId: p.authorId || '', authorAvatar: (p.authorAvatar && String(p.authorAvatar).length < 600) ? p.authorAvatar : '' },")
rep("""            ${p.text ? `<p class="text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">${mentionize(p.text)}</p>` : ''}
            ${adultGate(p, cu, (pcAutoOf(p) || (p.profileChange === 'avatar' || p.tag === 'รูปโปรไฟล์ใหม่')) ? pcCardHtml(p, cu) : mediaHtml + audioHtmlOf(p))}""","""            ${(p.sharedFrom && typeof window.rwShCard === 'function') ? window.rwShCard(p, adultGate(p, cu, mediaHtml + audioHtmlOf(p)), mentionize, escapeHtml) : `${p.text ? `<p class="text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">${mentionize(p.text)}</p>` : ''}
            ${adultGate(p, cu, (pcAutoOf(p) || (p.profileChange === 'avatar' || p.tag === 'รูปโปรไฟล์ใหม่')) ? pcCardHtml(p, cu) : mediaHtml + audioHtmlOf(p))}`}""")
MOD = r"""    // ===== v2.281 การ์ดโพสต์/คอมเมนต์/โพสต์แชร์: สไตล์ + รายการคอมเมนต์เลื่อนได้ (สูงสุด 3) + ป๊อปอัปอ่านทั้งหมด =====
    (function () {
      const st = document.createElement('style'); st.id = 'rwUi281';
      st.textContent = '.rw-act{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding-top:9px;border-top:1px solid rgba(255,255,255,.07)}'
        + '.rw-act>div:not([data-ebox]){display:contents}.rw-act [data-ebar]{display:contents}.rw-act .rw-hint{display:none}'
        + '.rw-act button:not([data-rxwho]):not([data-sharewho]){height:34px;display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:0 13px;border-radius:999px;font-size:12px;line-height:1;background:rgba(255,255,255,.055);border:1px solid rgba(255,255,255,.09);color:#cbd5e1;transition:background .15s,transform .12s}'
        + '.rw-act button:active{transform:scale(.95)}.rw-act button:hover{background:rgba(255,255,255,.1)}'
        + '.rw-act [data-rxmain]{flex:1 1 auto;min-width:84px;max-width:150px}.rw-act [data-rxwho],.rw-act [data-sharewho]{height:34px;padding:0 10px;border-radius:999px;font-size:11px;display:inline-flex;align-items:center}'
        + '.rw-act [data-ebox]{order:20;flex:1 1 100%;margin-top:4px}.rw-share{display:contents}.rw-share>div{display:contents}'
        + '.rw-act [data-report-post]{margin-left:auto;width:34px;padding:0!important;font-size:13px!important}.rw-act .rw-rl{display:none}'
        + '.rw-comp{display:flex;align-items:center;gap:2px;margin-top:8px;padding:3px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);transition:border-color .2s,box-shadow .2s}.rw-comp:focus-within{border-color:rgba(56,189,248,.6);box-shadow:0 0 0 3px rgba(56,189,248,.12)}'
        + '.rw-comp button[data-toggle-stk],.rw-comp button[data-pick-cimg]{width:32px;height:32px;background:transparent!important;font-size:16px}.rw-comp input[type=text]{background:transparent!important;border:0!important;height:32px;padding:0 6px!important;font-size:13px}'
        + '.rw-comp button[data-add-cmt]{height:32px!important;padding:0 16px!important;background:linear-gradient(135deg,#0ea5e9,#6366f1)!important;box-shadow:none!important}'
        /* คอมเมนต์: การ์ดรูป + รายการเลื่อนได้ */
        + '.yc-img{display:block;margin-top:6px;width:auto;max-width:min(100%,230px);max-height:170px;object-fit:cover;border-radius:16px;border:1px solid rgba(255,255,255,.14);box-shadow:0 6px 16px rgba(0,0,0,.35);background:#0f172a}'
        + '.yc-vid{display:block;margin-top:6px;width:100%;max-width:240px;max-height:190px;border-radius:16px;border:1px solid rgba(255,255,255,.14);background:#000}'
        + '.yc-list,[data-elist]{overflow-y:auto;overscroll-behavior:contain;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;scrollbar-width:thin;scrollbar-color:rgba(148,163,184,.4) transparent;transition:max-height .38s cubic-bezier(.2,.9,.3,1)}'
        + '.yc-list.rw-ov,[data-elist].rw-ov{-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 14px,#000 calc(100% - 14px),transparent 100%);mask-image:linear-gradient(to bottom,transparent 0,#000 14px,#000 calc(100% - 14px),transparent 100%);padding:10px 2px}'
        + '.yc-row.yc-new{animation:rwCmtIn .55s cubic-bezier(.2,1.2,.4,1) both}.yc-row.yc-new>div:last-child{animation:rwCmtGlow 1.8s ease-out both}'
        + '@keyframes rwCmtIn{0%{opacity:0;transform:translateY(16px) scale(.96)}100%{opacity:1;transform:none}}@keyframes rwCmtGlow{0%{box-shadow:0 0 0 0 rgba(56,189,248,.65)}100%{box-shadow:0 0 0 14px rgba(56,189,248,0)}}'
        + '.rw-more{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin-top:4px;height:34px;border-radius:999px;font-size:12px;font-weight:700;color:#7dd3fc;background:rgba(14,165,233,.1);border:1px solid rgba(56,189,248,.3)}.rw-more:active{transform:scale(.98)}'
        + '#rwCmtPop{position:fixed;inset:0;z-index:9350;background:rgba(2,6,23,.72);display:flex;align-items:flex-end;justify-content:center;animation:rwpIn .25s both}#rwCmtPop .cp{width:100%;max-width:520px;max-height:86vh;max-height:86dvh;display:flex;flex-direction:column;border-radius:24px 24px 0 0;background:linear-gradient(170deg,rgba(30,27,75,.98),rgba(15,23,42,.98));border:1px solid rgba(165,180,252,.35);color:#fff}'
        + '#rwCmtPop .ch{display:flex;align-items:center;gap:8px;padding:14px 16px 8px;font-size:15px}#rwCmtPop .ch b{flex:1}#rwCmtPop .cx{width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.1);color:#fff}#rwCmtPop .cb{overflow-y:auto;padding:4px 14px max(18px,env(safe-area-inset-bottom));overscroll-behavior:contain;scroll-behavior:smooth}#rwCmtPop .cb>*+*{margin-top:8px}#rwCmtPop [data-eng],#rwCmtPop [data-cpick-row]{display:none!important}'
        /* โพสต์ที่แชร์ */
        + '.rw-shl{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:700;color:#a5b4fc;padding:3px 10px;border-radius:999px;background:rgba(99,102,241,.16);border:1px solid rgba(129,140,248,.3)}'
        + '.rw-sh{position:relative;margin-top:8px;border-radius:20px;overflow:hidden;background:linear-gradient(160deg,rgba(30,41,59,.78),rgba(15,23,42,.9));border:1px solid rgba(255,255,255,.12);box-shadow:0 8px 22px rgba(0,0,0,.28)}'
        + '.rw-sh::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,#6366f1,#ec4899)}'
        + '.rw-sh .hd{display:flex;align-items:center;gap:9px;padding:11px 14px 0 16px}.rw-sh .hd img{width:30px;height:30px;border-radius:50%;object-fit:cover;border:1.5px solid rgba(255,255,255,.2);background:#0f172a}.rw-sh .hd b{font-size:13px;color:#fff;display:block;line-height:1.2}.rw-sh .hd small{font-size:10.5px;color:#94a3b8}'
        + '.rw-sh .tx{padding:8px 14px 10px 16px;font-size:13px;line-height:1.55;color:#e2e8f0;white-space:pre-wrap}.rw-sh .md{padding:0 10px 10px 12px}';
      document.head.appendChild(st);
      /* การ์ดโพสต์แชร์ */
      window.rwShCard = function (p, mediaH, mz, esc) {
        const t = String(p.text || ''); const m = /\n*🔁 แชร์จาก ([^\n]*)\n?/.exec(t); const sf = p.sharedFrom || {}; let note = t, name = sf.authorName || '', orig = '';
        if (m) { note = t.slice(0, m.index).trim(); name = m[1] || name; orig = t.slice(m.index + m[0].length).trim(); }
        let av = sf.authorAvatar || ''; try { const us = (state.users || []); const u = us.find(function (x) { return sf.authorId && x.id === sf.authorId; }) || us.find(function (x) { return name && (x.displayName === name || x.username === name); }); if (u && u.avatar) av = u.avatar; if (!av && typeof makeInitialsAvatar === 'function') av = makeInitialsAvatar(name || '?'); } catch (e) {}
        return (note ? '<p class="text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">' + mz(note) + '</p>' : '')
          + '<div class="rw-sh"><div class="hd"><img src="' + esc(av) + '" alt="" ' + (sf.authorId ? 'data-view-member="' + esc(sf.authorId) + '"' : '') + '><div style="flex:1;min-width:0"><b>' + esc(name || 'ผู้ใช้') + '</b><small>โพสต์ต้นฉบับ</small></div><span class="rw-shl">🔁 แชร์</span></div>'
          + (orig ? '<div class="tx">' + mz(orig) + '</div>' : '<div style="height:8px"></div>') + (mediaH && String(mediaH).trim() ? '<div class="md">' + mediaH + '</div>' : '') + '</div>';
      };
      /* รายการคอมเมนต์: สูงสุด 3 แถว + เลื่อนนุ่ม + แอนิเมชันคอมเมนต์ใหม่ + ป๊อปอัปอ่านทั้งหมด */
      function fit(list) {
        const rows = Array.prototype.filter.call(list.children, function (x) { return x.classList && x.classList.contains('yc-row'); }); const n = rows.length; const prev = list.__n; list.__n = n;
        if (!n) { list.style.maxHeight = ''; list.classList.remove('rw-ov'); const mb0 = list.nextElementSibling; if (mb0 && mb0.classList.contains('rw-more')) mb0.remove(); return; }
        const top = rows[0].offsetTop, r3 = rows[Math.min(2, n - 1)]; const h3 = r3.offsetTop + r3.offsetHeight - top + 4; const over = n > 3;
        list.classList.toggle('rw-ov', over); list.style.maxHeight = (over ? h3 + 20 : list.scrollHeight + 4) + 'px';
        if (prev === undefined) { list.scrollTop = list.scrollHeight; } else if (n > prev) { for (let i = prev; i < n; i++) rows[i].classList.add('yc-new'); setTimeout(function () { list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' }); }, 60); }
        let mb = list.nextElementSibling; if (mb && !mb.classList.contains('rw-more')) mb = null;
        if (over) { if (!mb) { mb = document.createElement('button'); mb.type = 'button'; mb.className = 'rw-more'; mb.setAttribute('data-rw-more', '1'); list.insertAdjacentElement('afterend', mb); } mb.textContent = '💬 อ่านคอมเมนต์ทั้งหมด (' + n + ')'; } else if (mb) mb.remove();
      }
      let tm = 0; function scan() { tm = 0; document.querySelectorAll('.yc-list,[data-elist]').forEach(function (l) { try { fit(l); } catch (e) {} }); }
      const mo = new MutationObserver(function () { if (!tm) tm = setTimeout(scan, 140); });
      const go = function () { mo.observe(document.body, { childList: true, subtree: true }); scan(); };
      if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
      document.addEventListener('load', function (e) { const l = e.target && e.target.closest && e.target.closest('.yc-list,[data-elist]'); if (l) { try { fit(l); } catch (x) {} } }, true);
      document.addEventListener('click', function (e) {
        const b = e.target && e.target.closest && e.target.closest('[data-rw-more]'); if (!b) return; e.preventDefault(); e.stopPropagation();
        const list = b.previousElementSibling; if (!list) return; document.getElementById('rwCmtPop')?.remove(); const w = document.createElement('div'); w.id = 'rwCmtPop';
        w.innerHTML = '<div class="cp"><div class="ch"><b>💬 คอมเมนต์ทั้งหมด (' + (list.__n || 0) + ')</b><button type="button" class="cx" data-cp="x">✕</button></div><div class="cb">' + list.innerHTML.replace(/ yc-new/g, '') + '</div></div>';
        w.addEventListener('click', function (ev) { if (ev.target === w || ev.target.closest('[data-cp="x"]')) w.remove(); }); document.body.appendChild(w); const cb = w.querySelector('.cb'); if (cb) cb.scrollTop = cb.scrollHeight;
      }, true);
    })();
"""
rep("    // ===== v2.237.1 ปุ่ม Discord ทางการ", MOD + "    // ===== v2.237.1 ปุ่ม Discord ทางการ")
open(p,'w',encoding='utf-8').write(s); print('ok')
