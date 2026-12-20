"""v2.127.1 แก้ปุ่มจัดการผู้ใช้ให้เปิด modal แอดมิน • v2.128.0 แผงสถานะระบบ/Cloud (โควตา Cloudinary, ความหน่วง, ลิงก์ Firebase/Cloudflare)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.127.0';", "const APP_VERSION = '2.128.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.128.0', date: '2026-12-20', items: ['แผง 📊 สถานะระบบ ในหน้าจัดการผู้ใช้ (แอดมิน/เจ้าของ): โควตา Cloudinary (เครดิต พื้นที่ แบนด์วิดท์ จำนวนไฟล์) ผ่าน Worker op=usage, ความหน่วง Firestore/Worker, พื้นที่เครื่องนี้, ลิงก์ไปหน้าโควตา Firebase/Cloudflare, เตือนเมื่อใช้เกิน 70%/90%'] },\n")
rep("switchTab('users'); setTimeout(() => { try { window.yukoAdminFocus && window.yukoAdminFocus(mb.dataset.name || ''); } catch (er) {} }, 250);",
    "try { const _C = window.YukoCloud; Promise.resolve(_C.openAdminPanel()).then(() => window.yukoAdminFocus && window.yukoAdminFocus(mb.dataset.name || '')); } catch (er) {}")
rep("""        <button type="button" id="btnCloudAdminReload" class="shrink-0 h-10 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm">↻ โหลดใหม่</button>""",
    """        <button type="button" id="btnCloudAdminReload" class="shrink-0 h-10 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm">↻ โหลดใหม่</button>
        <button type="button" id="btnCloudStatus" class="shrink-0 h-10 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-sm font-bold">📊</button>""")
rep("""      <div id="cloudAdminList" class="flex-1 overflow-y-auto px-3 py-2 space-y-2"></div>""",
    """      <div id="cloudStatusBox" class="hidden px-3 py-2 border-b border-slate-800 max-h-[55vh] overflow-y-auto space-y-2"></div>
      <div id="cloudAdminList" class="flex-1 overflow-y-auto px-3 py-2 space-y-2"></div>""")
rep("      window.yukoAdminFocus = async function (name) {", r"""      // ===== v2.128.0 แผงสถานะระบบ =====
      const fmtB = (n) => { n = Number(n) || 0; return n >= 1073741824 ? (n / 1073741824).toFixed(2) + ' GB' : n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.round(n / 1024) + ' KB'; };
      const barHtml = (pct, label, right) => { const p = Math.max(0, Math.min(100, Number(pct) || 0)); const col = p >= 90 ? 'bg-rose-500' : p >= 70 ? 'bg-amber-400' : 'bg-emerald-400'; return `<div><div class="flex justify-between text-[11px] text-slate-300 mb-0.5"><span>${label}</span><span>${right}</span></div><div class="h-2 rounded-full bg-slate-800 overflow-hidden"><div class="${col} h-2 rounded-full" style="width:${p}%"></div></div></div>`; };
      const card = (t, body) => `<div class="rounded-xl bg-slate-800/70 border border-slate-700 p-3 space-y-2"><div class="text-xs font-bold text-white">${t}</div>${body}</div>`;
      async function renderCloudStatus() {
        const box = document.getElementById('cloudStatusBox'); if (!box) return;
        box.innerHTML = '<p class="text-center text-xs text-slate-400 py-4">กำลังตรวจสอบระบบ...</p>';
        const out = [];
        // Firestore latency + ตัวเลขสมาชิก
        let fsMs = -1, users = roster.length, fbNew = '-';
        try { const t0 = performance.now(); await C.db.collection('roles').doc(myUid()).get(); fsMs = Math.round(performance.now() - t0); } catch (e) {}
        try { const sn = await C.db.collection('feedback').where('status', '==', 'new').limit(200).get(); fbNew = sn.size; } catch (e) {}
        const lat = (ms) => ms < 0 ? '<span class="text-rose-300">ติดต่อไม่ได้</span>' : `<span class="${ms > 1200 ? 'text-amber-300' : 'text-emerald-300'}">${ms} ms</span>`;
        out.push(card('🔥 Firebase (ข้อมูล/บัญชี)', `<div class="text-[12px] text-slate-200 space-y-1"><div>ความเร็วตอบสนอง Firestore: ${lat(fsMs)}</div><div>สมาชิกใน Cloud: <b>${users || '-'}</b> • ข้อเสนอ/รายงานใหม่: <b>${fbNew}</b></div><div class="text-[11px] text-slate-400">แพ็กเกจ Spark (ฟรี): พื้นที่ 1 GiB • อ่าน 50,000/วัน • เขียน 20,000/วัน — Firebase ไม่เปิดตัวเลขที่ใช้ไปให้แอปอ่านตรงๆ ดูตัวเลขจริงที่ปุ่มด้านล่าง</div><a href="https://console.firebase.google.com/project/yuko-os-601b1/usage" target="_blank" rel="noopener" class="inline-block px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-600 text-sky-300 text-[12px]">เปิดหน้าโควตา Firebase ↗</a></div>`));
        // Cloudinary ผ่าน Worker
        let cld = '<div class="text-[12px] text-slate-400">ยังไม่ได้ตั้ง CLD_WORKER</div>';
        if (typeof CLD_WORKER !== 'undefined' && CLD_WORKER) {
          try {
            const tok = await C.user.getIdToken(); const t0 = performance.now();
            const r = await fetch(CLD_WORKER, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ op: 'usage' }) });
            const wms = Math.round(performance.now() - t0); const j = await r.json().catch(() => ({}));
            if (!r.ok) cld = `<div class="text-[12px] text-amber-300">อ่านโควตาไม่ได้ (HTTP ${r.status}${j.error ? ' • ' + escapeHtml(j.error) : ''}) — ถ้าเพิ่งอัปเดต ให้รอ Cloudflare Deploy ให้เสร็จก่อนแล้วกด 📊 ใหม่</div>`;
            else {
              const u = j.usage || {}; const cr = u.credits || {}; const st = u.storage || {}; const bw = u.bandwidth || {}; const tf = u.transformations || {};
              const pct = cr.used_percent != null ? cr.used_percent : (cr.limit ? (cr.usage / cr.limit * 100) : 0);
              cld = `<div class="space-y-2">${barHtml(pct, 'เครดิตที่ใช้ไป (เดือนนี้)', `${(cr.usage != null ? Number(cr.usage).toFixed(2) : '-')} / ${cr.limit != null ? cr.limit : '-'} (${Math.round(pct)}%)`)}
                <div class="grid grid-cols-2 gap-1.5 text-[12px] text-slate-200"><div>พื้นที่เก็บไฟล์: <b>${fmtB(st.usage)}</b></div><div>แบนด์วิดท์: <b>${fmtB(bw.usage)}</b></div><div>ไฟล์ทั้งหมด: <b>${u.resources != null ? u.resources : '-'}</b></div><div>แปลงไฟล์: <b>${tf.usage != null ? tf.usage : '-'}</b></div></div>
                <div class="text-[11px] text-slate-400">แพ็กเกจ: ${escapeHtml(String(u.plan || '-'))} • Worker ตอบใน ${wms} ms • อัปเดตล่าสุด ${escapeHtml(String(u.last_updated || '-'))}</div>
                ${pct >= 90 ? '<div class="text-[12px] text-rose-300 font-bold">⚠️ ใกล้เต็มมาก! ควรย้ายไป Cloudflare Stream/Bunny หรืออัปเกรดแผน</div>' : pct >= 70 ? '<div class="text-[12px] text-amber-300 font-bold">⚠️ ใช้เกิน 70% แล้ว ติดตามใกล้ชิด</div>' : '<div class="text-[12px] text-emerald-300">✅ โควตายังเหลือเยอะ</div>'}</div>`;
            }
          } catch (e) { cld = '<div class="text-[12px] text-rose-300">ติดต่อ Worker ไม่ได้ (เครือข่ายหรือยังไม่ Deploy)</div>'; }
        }
        out.push(card('🎞️ Cloudinary (รูป/วิดีโอ/เสียง)', cld + '<a href="https://console.cloudinary.com/" target="_blank" rel="noopener" class="inline-block px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-600 text-sky-300 text-[12px]">เปิด Cloudinary ↗</a>'));
        out.push(card('⚙️ Cloudflare Worker (ตัวกลางลบไฟล์/อ่านโควตา)', `<div class="text-[12px] text-slate-200">ฟรี 100,000 คำขอ/วัน • ที่อยู่: <span class="text-slate-400 break-all">${escapeHtml(typeof CLD_WORKER !== 'undefined' ? CLD_WORKER : '')}</span></div><a href="https://dash.cloudflare.com/?to=/:account/workers-and-pages" target="_blank" rel="noopener" class="inline-block px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-600 text-sky-300 text-[12px]">เปิด Cloudflare ↗</a>`));
        // เครื่องนี้
        let dev = ''; try { const e = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate() : null; if (e && e.quota) dev = barHtml(e.usage / e.quota * 100, 'พื้นที่เบราว์เซอร์เครื่องนี้', `${fmtB(e.usage)} / ${fmtB(e.quota)}`); } catch (e) {}
        let ls = 0; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); ls += (k.length + String(localStorage.getItem(k) || '').length) * 2; } } catch (e) {}
        out.push(card('📱 เครื่องนี้', (dev || '') + `<div class="text-[12px] text-slate-200">ข้อมูลแอป (localStorage): <b>${fmtB(ls)}</b> ${ls > 4 * 1048576 ? '<span class="text-amber-300">(ใกล้เพดานเบราว์เซอร์ ~5 MB)</span>' : ''}</div><div class="text-[11px] text-slate-400">เวอร์ชันแอป v${escapeHtml(APP_VERSION)}</div>`));
        box.innerHTML = out.join('') + '<button type="button" id="btnCloudStatusRefresh" class="w-full h-9 rounded-xl bg-slate-800 text-slate-200 text-xs">↻ ตรวจสอบใหม่</button>';
        box.querySelector('#btnCloudStatusRefresh')?.addEventListener('click', renderCloudStatus);
      }
      document.getElementById('btnCloudStatus')?.addEventListener('click', () => {
        const box = document.getElementById('cloudStatusBox'); if (!box) return;
        if (box.classList.contains('hidden')) { box.classList.remove('hidden'); renderCloudStatus(); } else box.classList.add('hidden');
      });
      window.yukoAdminFocus = async function (name) {""")
open(path, 'w', encoding='utf-8').write(s)
