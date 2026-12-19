"""v2.109.0 — ช่องเสนอฟีเจอร์/แจ้งบั๊ก (ผู้ใช้ส่งได้ทันที แอดมินเห็น/จัดสถานะ/คัดลอกสรุปให้ Claude วิเคราะห์) — python3 tools/patch_v2_109.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.108.0';", "const APP_VERSION = '2.109.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.109.0', date: '2026-12-20', items: ['ช่องเสนอฟีเจอร์ / แจ้งบั๊ก: ผู้ใช้กดส่งได้ทันทีจากหน้าโปรไฟล์ (แนบเวอร์ชัน/เครื่องให้อัตโนมัติ) ติดตามสถานะของตัวเองได้', 'แอดมิน: ปุ่ม 📬 ในแผงจัดการผู้ใช้ — ดูทั้งหมด เปลี่ยนสถานะ (ใหม่/กำลังพิจารณา/จะทำ/เสร็จ/ไม่ทำ) ใส่หมายเหตุ และ \"คัดลอกสรุปให้ Claude\" เพื่อประเมินความง่าย/ความเหมาะสม', 'ต้องอัปเดต Firestore Rules (ส่วน feedback)'] },\n")
rep("""              <button type="button" id="btnPfInviteFriend" class=""", """              <button type="button" id="btnPfFeedback" class="py-2.5 px-4 rounded-xl bg-[#3a3b3c] hover:bg-[#4e4f50] text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition"><span>💡 เสนอ/แจ้งบั๊ก</span></button>
              <button type="button" id="btnPfInviteFriend" class=""")
rep("""        <button type="button" id="btnCloudAdminReload" class="shrink-0 h-10 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm">↻ โหลดใหม่</button>""", """        <button type="button" id="btnCloudAdminReload" class="shrink-0 h-10 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm">↻ โหลดใหม่</button>
        <button type="button" id="btnAdminFeedback" class="shrink-0 h-10 px-3 rounded-xl bg-violet-500/30 hover:bg-violet-500/50 text-violet-100 text-sm font-bold">📬</button>""")
rep("""  <div id="cloudAdminModal" class=""", """  <div id="fbModal" class="hidden fixed inset-0 z-[9200] bg-black/70 flex items-end sm:items-center justify-center sm:p-4">
    <div class="w-full sm:max-w-lg max-h-[92dvh] flex flex-col rounded-t-2xl sm:rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl" style="padding-bottom:env(safe-area-inset-bottom,0px)">
      <div class="flex items-center justify-between px-4 py-3 border-b border-slate-700"><h3 class="text-base font-bold text-white">💡 เสนอฟีเจอร์ / แจ้งบั๊ก</h3><button type="button" id="fbClose" class="w-9 h-9 rounded-full bg-slate-800 text-white">✕</button></div>
      <div id="fbBody" class="flex-1 overflow-y-auto p-4 space-y-3"></div>
    </div>
  </div>
  <div id="fbAdminModal" class="hidden fixed inset-0 z-[9200] bg-black/70 flex items-end sm:items-center justify-center sm:p-4">
    <div class="w-full sm:max-w-2xl max-h-[92dvh] flex flex-col rounded-t-2xl sm:rounded-2xl bg-slate-900 border border-slate-700 shadow-2xl" style="padding-bottom:env(safe-area-inset-bottom,0px)">
      <div class="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-700"><h3 class="text-base font-bold text-white">📬 ข้อเสนอ &amp; บั๊กจากผู้ใช้</h3><div class="flex gap-2"><button type="button" id="fbaCopy" class="h-9 px-3 rounded-xl bg-violet-500 text-white text-xs font-bold">📋 คัดลอกให้ Claude</button><button type="button" id="fbaClose" class="w-9 h-9 rounded-full bg-slate-800 text-white">✕</button></div></div>
      <div class="px-4 py-2 border-b border-slate-800 flex gap-1.5 flex-wrap" id="fbaFilter"></div>
      <div id="fbaList" class="flex-1 overflow-y-auto p-3 space-y-2"></div>
    </div>
  </div>
  <div id="cloudAdminModal" class=""")
FB = r"""
    // ===== v2.109.0 ช่องเสนอฟีเจอร์ / แจ้งบั๊ก =====
    (function () {
      const C = window.YukoCloud; const $ = (id) => document.getElementById(id);
      const meL = () => (state.users || []).find(x => x.id === state.currentUserId) || null;
      const myUid = () => { const u = meL(); return (C && C.ready && C.user && u && u.cloudUid === C.user.uid) ? C.user.uid : ''; };
      const TYPES = { feature: '💡 ฟีเจอร์', bug: '🐞 บั๊ก', other: '💬 อื่นๆ' };
      const STAT = { new: '🆕 ใหม่', reviewing: '🔍 กำลังพิจารณา', planned: '📌 จะทำ', done: '✅ เสร็จแล้ว', rejected: '🚫 ไม่ทำ' };
      const names = {}; let items = []; let filt = 'open'; let lastSend = 0;
      const nameOf = (uid) => { if (names[uid]) return names[uid]; names[uid] = '…'; try { C.userForUid(uid).then(u => { names[uid] = (u && (u.displayName || u.username)) || 'สมาชิก'; if (!$('fbAdminModal').classList.contains('hidden')) drawAdmin(); }); } catch (e) {} return names[uid]; };
      const fmt = (t) => new Date(t).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' });
      async function drawUser() {
        const uid = myUid();
        if (!uid) { $('fbBody').innerHTML = '<div class="text-center text-slate-300 text-sm py-8">ต้องเข้าสู่ระบบ Cloud ก่อนจึงจะส่งข้อเสนอได้ค่ะ</div>'; return; }
        $('fbBody').innerHTML = `<select id="fbType" class="w-full rounded-xl bg-slate-800 border border-slate-600 px-3 py-2 text-white text-sm"><option value="feature">💡 เสนอฟีเจอร์ใหม่</option><option value="bug">🐞 แจ้งบั๊ก / ปัญหาการใช้งาน</option><option value="other">💬 อื่นๆ</option></select>
          <textarea id="fbText" rows="5" maxlength="1500" placeholder="เล่ารายละเอียดได้เลยค่ะ — ถ้าเป็นบั๊กบอกขั้นตอนที่ทำแล้วเกิดอะไรขึ้น" class="w-full rounded-xl bg-slate-950/70 border border-slate-700 px-3 py-2 text-white text-sm outline-none"></textarea>
          <div class="text-[11px] text-slate-400">ระบบแนบเวอร์ชันแอปและชนิดเครื่องให้อัตโนมัติ เพื่อช่วยหาสาเหตุ</div>
          <button id="fbSend" class="w-full py-2.5 rounded-xl bg-sky-500 text-slate-950 font-bold text-sm">ส่งเลย</button>
          <div class="text-xs font-bold text-slate-300 pt-2">ที่ฉันเคยส่ง</div><div id="fbMine" class="space-y-1.5 text-[12px] text-slate-300">กำลังโหลด...</div>`;
        try {
          const sn = await C.db.collection('feedback').where('uid', '==', uid).limit(30).get();
          const mine = sn.docs.map(d => d.data()).sort((a, b) => (b.at || 0) - (a.at || 0));
          $('fbMine').innerHTML = mine.length ? mine.map(x => `<div class="rounded-lg bg-slate-800/70 p-2"><div class="flex justify-between text-[11px] text-slate-400"><span>${TYPES[x.type] || ''} • ${fmt(x.at)}</span><span>${STAT[x.status] || ''}</span></div><div class="text-slate-200 whitespace-pre-wrap">${escapeHtml(x.text || '')}</div>${x.note ? `<div class="mt-1 text-amber-200">💬 ทีมงาน: ${escapeHtml(x.note)}</div>` : ''}</div>`).join('') : '<div class="text-slate-500">ยังไม่เคยส่ง</div>';
        } catch (e) { $('fbMine').textContent = ''; }
      }
      async function send() {
        const uid = myUid(); const txt = ($('fbText').value || '').trim(); if (txt.length < 5) { showToast('เล่ารายละเอียดอีกนิดนะคะ (อย่างน้อย 5 ตัวอักษร)', 'warn'); return; }
        if (Date.now() - lastSend < 20000) { showToast('ส่งถี่เกินไป รอสักครู่นะคะ', 'warn'); return; }
        try {
          const ua = navigator.userAgent || ''; const dev = /iPad/.test(ua) ? 'iPad' : /iPhone/.test(ua) ? 'iPhone' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac/.test(ua) ? 'Mac' : 'อื่นๆ';
          await C.db.collection('feedback').add({ uid, type: $('fbType').value, text: txt.slice(0, 1500), ver: APP_VERSION, device: dev + ' ' + screen.width + 'x' + screen.height + (window.matchMedia && matchMedia('(display-mode: standalone)').matches ? ' PWA' : ''), at: Date.now(), status: 'new', note: '' });
          lastSend = Date.now(); showToast('ส่งแล้วค่ะ ขอบคุณมาก 💙 ทีมงานจะเห็นทันที', 'success'); drawUser();
        } catch (e) { showToast('ส่งไม่สำเร็จ: ' + ((e && e.code) || 'ลองใหม่อีกครั้ง'), 'warn'); }
      }
      function visible() { return items.filter(x => filt === 'all' || (filt === 'open' ? ['new', 'reviewing', 'planned'].includes(x.status) : x.status === filt)); }
      function drawAdmin() {
        $('fbaFilter').innerHTML = [['open', 'ที่ยังเปิดอยู่'], ['new', '🆕 ใหม่'], ['planned', '📌 จะทำ'], ['done', '✅ เสร็จ'], ['rejected', '🚫 ไม่ทำ'], ['all', 'ทั้งหมด']].map(([k, l]) => `<button data-fbf="${k}" class="px-2.5 py-1 rounded-full text-[11px] border ${filt === k ? 'bg-violet-500/30 border-violet-400/60 text-white font-bold' : 'bg-slate-800 border-slate-700 text-slate-300'}">${l}</button>`).join('') + `<span class="text-[11px] text-slate-500 ml-auto self-center">${items.length} รายการ</span>`;
        const v = visible();
        $('fbaList').innerHTML = v.length ? v.map(x => `<div class="rounded-xl bg-slate-800/70 border border-slate-700 p-3 space-y-1.5"><div class="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-400"><b class="text-white">${TYPES[x.type] || ''}</b><span>โดย <span data-view-member="">${escapeHtml(nameOf(x.uid))}</span></span><span>• ${fmt(x.at)}</span><span>• v${escapeHtml(x.ver || '?')}</span><span>• ${escapeHtml(x.device || '')}</span></div><div class="text-sm text-slate-100 whitespace-pre-wrap">${escapeHtml(x.text || '')}</div><div class="flex gap-1.5"><select data-fbst="${x.id}" class="h-8 rounded-lg bg-slate-900 border border-slate-600 text-xs text-white px-1.5">${Object.entries(STAT).map(([k, l]) => `<option value="${k}" ${x.status === k ? 'selected' : ''}>${l}</option>`).join('')}</select><input data-fbnote="${x.id}" value="${escapeHtml(x.note || '')}" maxlength="300" placeholder="หมายเหตุถึงผู้ส่ง" class="flex-1 min-w-0 h-8 rounded-lg bg-slate-900 border border-slate-600 text-xs text-white px-2"><button data-fbsave="${x.id}" class="h-8 px-2.5 rounded-lg bg-sky-500 text-slate-950 text-xs font-bold">บันทึก</button></div></div>`).join('') : '<div class="text-center text-slate-500 text-sm py-8">ไม่มีรายการ</div>';
      }
      async function loadAdmin() {
        try { const sn = await C.db.collection('feedback').orderBy('at', 'desc').limit(200).get(); items = sn.docs.map(d => ({ id: d.id, ...d.data() })); drawAdmin(); } catch (e) { $('fbaList').innerHTML = '<div class="text-center text-slate-400 text-sm py-8">โหลดไม่สำเร็จ (ต้องเป็นเจ้าของ/แอดมิน และอัปเดต Rules แล้ว)</div>'; }
      }
      function summary() {
        const v = items.filter(x => ['new', 'reviewing', 'planned'].includes(x.status));
        return `# ข้อเสนอ/บั๊กจากผู้ใช้ Yuko OS (${v.length} รายการที่ยังเปิด) — โปรดประเมินแต่ละข้อ: ความง่าย (ง่าย/ปานกลาง/ยาก), ความเหมาะสม, ความน่าจะเป็นที่ควรทำ, และเสนอลำดับ\n\n` + v.map((x, i) => `${i + 1}. [${x.type}] (${x.id}) v${x.ver} ${x.device} — สถานะ ${x.status}\n   ${String(x.text || '').replace(/\s+/g, ' ')}`).join('\n');
      }
      document.addEventListener('click', async (e) => {
        const t = e.target; if (!t.closest) return;
        if (t.closest('#btnPfFeedback')) { $('fbModal').classList.remove('hidden'); drawUser(); return; }
        if (t.closest('#fbClose') || t.id === 'fbModal') { $('fbModal').classList.add('hidden'); return; }
        if (t.closest('#fbSend')) { send(); return; }
        if (t.closest('#btnAdminFeedback')) { $('fbAdminModal').classList.remove('hidden'); $('fbaList').innerHTML = '<div class="text-center text-slate-400 text-sm py-8">กำลังโหลด...</div>'; loadAdmin(); return; }
        if (t.closest('#fbaClose') || t.id === 'fbAdminModal') { $('fbAdminModal').classList.add('hidden'); return; }
        const f = t.closest('[data-fbf]'); if (f) { filt = f.dataset.fbf; drawAdmin(); return; }
        if (t.closest('#fbaCopy')) { copyText(summary(), 'คัดลอกสรุปแล้ว — วางให้ Claude ประเมินได้เลยค่ะ'); return; }
        const sv = t.closest('[data-fbsave]'); if (sv) {
          const id = sv.dataset.fbsave; const st = document.querySelector(`[data-fbst="${id}"]`).value; const note = document.querySelector(`[data-fbnote="${id}"]`).value.slice(0, 300);
          try { await C.db.collection('feedback').doc(id).update({ status: st, note, reviewedBy: myUid(), reviewedAt: Date.now() }); const it = items.find(x => x.id === id); if (it) { it.status = st; it.note = note; } showToast('บันทึกแล้วค่ะ', 'success'); drawAdmin(); } catch (er) { showToast('บันทึกไม่สำเร็จ (สิทธิ์ไม่พอ)', 'warn'); }
        }
      });
    })();
"""
rep("    // v2.69.0 Auto-learn Bug/Feature Resolution", FB + "\n    // v2.69.0 Auto-learn Bug/Feature Resolution")
open(path, 'w', encoding='utf-8').write(s); print('ok')
