p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
# --- Discord: same grid as ผู้ช่วยอัจฉริยะ
rep("""        const g = document.querySelector('#fbLeftDrawerPanel .grid.grid-cols-3');
        if (g && !document.getElementById('ldDiscordBtn')) {""","""        const cos = document.getElementById('ldCosplayBtn'); const g = cos ? cos.parentNode : null;
        const old = document.getElementById('ldDiscordBtn'); if (old && g && old.parentNode !== g) g.appendChild(old);
        if (g && !old) {""")
# --- member profile media (video/album) + cloud engage bar
rep("""                ${(p.media && p.media.type === 'image' && p.media.src) ? `<img src="${p.media.src}" class="rounded-lg max-h-40 object-contain mt-1" />` : ''}
                ${mpActionsHtml(p, cu)}""","""                ${window.rwMpMedia(p)}
                ${mpActionsHtml(p, cu)}""")
rep("""      document.getElementById('memberProfileModal')?.classList.remove('hidden');
      if (!skipCount && typeof renderFeedPosts === 'function') renderFeedPosts();""","""      try { if (pList && window.yukoEngage) window.yukoEngage.hydrate(pList); } catch (e) {}
      document.getElementById('memberProfileModal')?.classList.remove('hidden');
      if (!skipCount && typeof renderFeedPosts === 'function') renderFeedPosts();""")
# comment row in mp: cloud posts use engage bar; local row bigger
rep("""${cm}<div class="flex gap-1.5"><input id="mpc_${p.id}" type="text" placeholder="เขียนคอมเมนต์..." class="flex-1 min-w-0 rounded-lg bg-slate-950/70 border border-slate-700 px-2 py-1 text-[11px] text-white outline-none" /><button type="button" data-mpsend="${p.id}" class="px-2.5 rounded-lg bg-sky-500 text-slate-950 text-[11px] font-bold">ส่ง</button></div></div>`;""","""${(window.yukoEngage && window.YukoCloud && window.YukoCloud.ready && window.YukoCloud.user && p.cloud) ? window.yukoEngage.bar('f', '', { id: p.id, authorUid: ((((state.users || []).find(u => u.id === p.authorId)) || {}).cloudUid || '') }) : `${cm}<div class="flex gap-1.5 items-center"><input id="mpc_${p.id}" type="text" autocomplete="off" enterkeyhint="send" placeholder="เขียนคอมเมนต์..." style="font-size:16px;min-height:40px;-webkit-user-select:text;user-select:text;touch-action:manipulation" class="flex-1 min-w-0 rounded-full bg-slate-950/70 border border-slate-700 px-3.5 py-2 text-[13px] text-white outline-none" /><button type="button" data-mpsend="${p.id}" class="h-10 px-4 rounded-full bg-sky-500 text-slate-950 text-[12px] font-bold">ส่ง</button></div>`}</div>`;""")
# --- cloud comment box: attach photo/video
rep("""<div class="flex gap-1.5"><input data-ein maxlength="500" placeholder""","""<div data-epv class="hidden text-[11px] text-emerald-300 px-2"></div><div class="flex gap-1.5"><button type="button" data-eng="cpickm" class="h-9 w-9 shrink-0 rounded-full bg-slate-800 text-base" title="แนบรูป/วิดีโอ">📷</button><input type="file" data-efile accept="image/*,video/*" class="hidden"><input data-ein autocomplete="off" enterkeyhint="send" style="font-size:16px;-webkit-user-select:text;user-select:text" maxlength="340" placeholder""")
rep("          else if (act === 'cmt') toggleCmt(b);","          else if (act === 'cmt') toggleCmt(b);\n          else if (act === 'cpickm') { const ff = bar0 && bar0.querySelector('[data-efile]'); if (ff) ff.click(); }")
rep("else if (act === 'csend') { const inp = bar0.querySelector('[data-ein]'); const tx = (inp.value || '').trim(); if (!tx) return;","else if (act === 'csend') { const inp = bar0.querySelector('[data-ein]'); let tx = (inp.value || '').trim(); if (bar0.__pm) { const mu = await window.rwCmtUploadMedia(bar0.__pm); if (!mu) return; tx = (tx + '\\n' + mu).trim(); bar0.__pm = null; const pv0 = bar0.querySelector('[data-epv]'); if (pv0) { pv0.classList.add('hidden'); pv0.innerHTML = ''; } } if (!tx) return;")
rep("${escapeHtml(c.text || '')}</span>${(mine || ctx.admin)","${window.rwCmtText ? window.rwCmtText(c.text) : escapeHtml(c.text || '')}</span>${(mine || ctx.admin)")
# --- module
mod = """    // ===== v2.238 คอมเมนต์แนบรูป/วิดีโอ (ส่งเป็นลิงก์ Cloudinary ในข้อความคอมเมนต์ ไม่ต้องแก้กฎ) + โปรไฟล์สมาชิกแสดงวิดีโอ/อัลบั้ม =====
    (function () {
      const ORI = 'https://res.cloudinary.com/v2kacv7m/';
      const URL_RX = new RegExp('^https://res\\\\.cloudinary\\\\.com/v2kacv7m/(video|image)/upload/[A-Za-z0-9_,:./-]+$');
      function esc(t) { return escapeHtml(String(t == null ? '' : t)); }
      window.rwCmtText = function (text) {
        const lines = String(text || '').split('\\n');
        return lines.map(function (ln) {
          const t = ln.trim(); const m = t.indexOf(ORI) === 0 ? URL_RX.exec(t) : null;
          if (!m) return esc(ln);
          if (m[1] === 'video') return '<video src="' + esc(t) + '" controls playsinline preload="metadata" style="display:block;margin-top:4px;width:100%;max-height:260px;border-radius:12px;background:#000"></video>';
          return '<img src="' + esc(t) + '" data-lightbox-src="' + esc(t) + '" loading="lazy" style="display:block;margin-top:4px;max-width:100%;max-height:260px;border-radius:12px;cursor:zoom-in">';
        }).join('\\n');
      };
      window.rwMpMedia = function (p) {
        const m = p && p.media; if (!m) return '';
        if (m.type === 'image' && m.src) return '<img src="' + esc(m.src) + '" data-lightbox-src="' + esc(m.src) + '" class="rounded-lg max-h-72 object-contain mt-1 cursor-zoom-in" loading="lazy" />';
        if (m.type === 'album' && Array.isArray(m.items) && m.items.length) return '<div class="grid grid-cols-2 gap-1 mt-1 rounded-lg overflow-hidden">' + m.items.slice(0, 4).map(function (it) { return '<img src="' + esc(it.src) + '" data-lightbox-src="' + esc(it.src) + '" class="w-full h-32 object-cover cursor-zoom-in" loading="lazy" />'; }).join('') + '</div>';
        if (m.type === 'video') {
          if (m.src) return '<video src="' + esc(m.src) + '" controls playsinline preload="metadata" class="w-full max-h-80 object-contain rounded-lg mt-1 bg-black" onerror="this.outerHTML=\\'&lt;div style=&quot;padding:16px;text-align:center;color:#cbd5e1;font-size:12px&quot;&gt;🎬 โหลดคลิปไม่สำเร็จ ลองรีเฟรช&lt;/div&gt;\\'"></video>';
          return '<div class="rounded-lg mt-1 bg-slate-950/70 border border-slate-800 p-4 text-center text-[12px] text-slate-300">🎬 คลิปนี้เจ้าของกำลังอัปโหลดขึ้น Cloud<br><span class="text-slate-500">รอสักครู่แล้วรีเฟรช</span></div>';
        }
        return '';
      };
      async function upImage(file, uid) {
        const c = await compressImageToMedia(file, 1080, 0.78); const bl = await (await fetch(c.dataUrl)).blob();
        const fd = new FormData(); fd.append('file', bl, 'c.jpg'); fd.append('upload_preset', CLD_PRESET); if (uid) fd.append('folder', 'yuko/cmt/' + uid);
        const r = await fetch('https://api.cloudinary.com/v1_1/' + CLD_CLOUD + '/image/upload', { method: 'POST', body: fd }); const j = await r.json();
        if (!r.ok || !j.public_id) throw new Error((j.error && j.error.message) || 'อัปโหลดรูปไม่สำเร็จ');
        return ORI + 'image/upload/w_800,c_limit,q_auto/' + j.public_id + '.jpg';
      }
      window.rwCmtUploadMedia = async function (pm) {
        try {
          const C = window.YukoCloud; const uid = C && C.user && C.user.uid;
          if (pm.kind === 'image') { cldPill('⬆️ กำลังอัปโหลดรูป…'); const u = await upImage(pm.file, uid); cldPill(''); return u; }
          const pid = await vidUploadOnce(pm.file, function (pc) { cldPill('⬆️ กำลังอัปโหลดคลิป ' + pc + '%'); }, 'cmt_' + Date.now()); cldPill(''); return cldUrl(pid);
        } catch (e) { cldPill(''); showToast('แนบสื่อไม่สำเร็จ: ' + ((e && e.message) || 'ลองใหม่'), 'warn'); return ''; }
      };
      document.addEventListener('change', function (e) {
        const inp = e.target && e.target.matches && e.target.matches('[data-efile]') ? e.target : null; if (!inp) return;
        const f = inp.files && inp.files[0]; inp.value = ''; if (!f) return;
        const bar = inp.closest('[data-ebox]'); const pv = bar && bar.querySelector('[data-epv]'); if (!bar) return;
        const isV = String(f.type || '').indexOf('video/') === 0, isI = String(f.type || '').indexOf('image/') === 0;
        if (!isV && !isI) { showToast('เลือกรูปหรือวิดีโอเท่านั้นค่ะ', 'warn'); return; }
        if (isV && f.size > 40 * 1048576) { showToast('คลิปในคอมเมนต์ใหญ่เกิน 40 MB ค่ะ ลองตัดให้สั้นลง', 'warn'); return; }
        if (isI && f.size > 25 * 1048576) { showToast('รูปใหญ่เกินไปค่ะ', 'warn'); return; }
        bar.__pm = { file: f, kind: isV ? 'video' : 'image' };
        if (pv) { pv.classList.remove('hidden'); pv.innerHTML = (isV ? '🎬 ' : '🖼️ ') + esc(f.name || (isV ? 'คลิป' : 'รูป')).slice(0, 30) + ' <button type="button" data-epvx class="ml-1 text-slate-400">✕ เอาออก</button>'; }
      });
      document.addEventListener('click', function (e) { const x = e.target && e.target.closest && e.target.closest('[data-epvx]'); if (!x) return; e.preventDefault(); e.stopPropagation(); const bar = x.closest('[data-ebox]'); if (bar) bar.__pm = null; const pv = x.closest('[data-epv]'); if (pv) { pv.classList.add('hidden'); pv.innerHTML = ''; } }, true);
    })();
"""
rep("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====", mod+"    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
rep("const APP_VERSION = '2.237.4';","const APP_VERSION = '2.238.0';")
rep("      { v: '2.237.4',","      { v: '2.238.0', date: '2026-12-20', how: ['โปรไฟล์สมาชิก: โพสต์ของคนอื่นแสดงวิดีโอและอัลบั้มแล้ว (เดิมโชว์แค่รูปเดี่ยว) แตะรูปเพื่อขยายได้', 'ช่องคอมเมนต์ในโปรไฟล์สมาชิก: โพสต์จาก Cloud ใช้ระบบไลก์/คอมเมนต์เดียวกับฟีด (เจ้าของโพสต์เห็นคอมเมนต์จริง) ช่องพิมพ์ใหญ่ขึ้นพิมพ์ง่าย', 'คอมเมนต์แนบรูปหรือวิดีโอได้ (ปุ่ม 📷) แสดงเป็นรูป/คลิปในคอมเมนต์', 'ย้ายปุ่ม Discord ไปอยู่ข้างผู้ช่วยอัจฉริยะ'], pub: ['คอมเมนต์แนบรูป/วิดีโอได้ โปรไฟล์สมาชิกแสดงคลิป'], items: ['คอมเมนต์แนบรูป/วิดีโอได้ และโปรไฟล์เพื่อนเห็นคลิปแล้ว'] },\n      { v: '2.237.4',")
open(p,'w',encoding='utf-8').write(s)
