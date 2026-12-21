/* v2.391 กล่อง feedback ฝั่งแอดมิน: ปุ่ม “🤖 ให้ AI วิเคราะห์” ต่อรายงาน → สรุปสาเหตุที่น่าจะเป็น/จุดเช็ก/แนวทางแก้/ความเร่งด่วน (Workers AI ผ่าน rwAi.chat เท่านั้นเมื่อแอดมินกดเอง ไม่เรียกอัตโนมัติ) + ปุ่มคัดลอกรายงาน+วิเคราะห์ไปวางใน Claude Code */
(function () {
  const esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const KC = 'rw_fbai_cache_v1';
  const hash = function (s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return String(h); };
  const cache = function () { try { return JSON.parse(localStorage.getItem(KC) || '{}'); } catch (e) { return {}; } };
  const putCache = function (k, v) { try { const c = cache(), ks = Object.keys(c); if (ks.length > 40) delete c[ks[0]]; c[k] = v; localStorage.setItem(KC, JSON.stringify(c)); } catch (e) {} };
  const SYS = 'คุณคือวิศวกรอาวุโสของแอป RealWorld/Yuko OS (แอปไฟล์เดียว HTML+JavaScript, Firestore, Cloudflare Worker, เก็บข้อมูลใน localStorage). วิเคราะห์รายงานบั๊กที่ได้รับ ตอบเป็นภาษาไทย กระชับไม่เกิน 10 บรรทัด ใช้หัวข้อ: 1) สาเหตุที่น่าจะเป็น (เรียงตามความน่าจะเป็น) 2) จุดที่ควรตรวจในโค้ด 3) แนวทางแก้ 4) ความเร่งด่วน (ต่ำ/กลาง/สูง) — อย่าเดาเกินหลักฐาน ถ้าข้อมูลไม่พอให้บอกชัดว่าขาดอะไร';
  const st = document.createElement('style'); st.id = 'rwFbAiCss';
  st.textContent = '.rwFbAiB{padding:6px 12px;border-radius:10px;font-size:12px;font-weight:800;color:#fff;background:linear-gradient(120deg,#6366f1,#ec4899)}.rwFbAiR{margin-top:6px;padding:10px 12px;border-radius:12px;background:rgba(99,102,241,.14);border:1px solid rgba(165,180,252,.35);font-size:12.5px;line-height:1.6;color:#e0e7ff;white-space:pre-wrap}.rwFbAiR small{display:block;margin-top:6px;color:#94a3b8;font-size:10.5px}';
  document.head.appendChild(st);
  function enhance(list) {
    Array.prototype.forEach.call(list.children, function (card) {
      if (!card.querySelector || card.querySelector('.rwFbAiB')) return; const tx = card.querySelector('.whitespace-pre-wrap'); if (!tx) return; const key = hash(tx.textContent);
      const row = document.createElement('div'); row.className = 'flex flex-wrap gap-1.5 items-center'; row.innerHTML = '<button type="button" class="rwFbAiB">🤖 ให้ AI วิเคราะห์</button><button type="button" class="rwFbAiB" data-cp="1" style="background:rgba(255,255,255,.12)">📋 คัดลอกไปวางให้ Claude Code</button>'; card.appendChild(row);
      const box = document.createElement('div'); box.className = 'rwFbAiR'; box.style.display = 'none'; card.appendChild(box);
      const c0 = cache()[key]; if (c0) { box.style.display = 'block'; box.innerHTML = esc(c0) + '<small>บันทึกผลวิเคราะห์ไว้ในเครื่องนี้</small>'; }
      row.addEventListener('click', async function (e) {
        const b = e.target.closest('button'); if (!b) return;
        if (b.getAttribute('data-cp')) { const an = (cache()[key] || ''); const t = '[รายงานบั๊ก RealWorld]\n' + tx.textContent.trim() + (an ? '\n\n[ผลวิเคราะห์เบื้องต้นโดย AI]\n' + an : '') + '\n\nช่วยหาสาเหตุจริงในโค้ด (index.html / tools/) แล้วเสนอ patch'; try { await navigator.clipboard.writeText(t); showToast('คัดลอกแล้ว — วางใน Claude Code ได้เลย'); } catch (er) { showToast('คัดลอกไม่สำเร็จ', 'warn'); } return; }
        if (!window.rwAi || !window.rwAi.avail()) { showToast('ผู้ช่วย AI ยังไม่พร้อม (ต้องล็อกอิน Cloud)', 'warn'); return; }
        b.disabled = true; b.textContent = '🤖 กำลังวิเคราะห์…'; box.style.display = 'block'; box.textContent = '';
        try { const r = await window.rwAi.chat([{ role: 'system', content: SYS }, { role: 'user', content: String(tx.textContent).trim().slice(0, 1400) }], function (d, full) { box.textContent = full; }, 600); box.innerHTML = esc(r.text) + '<small>วิเคราะห์โดย ' + esc(r.model || 'Workers AI') + ' • เป็นการประเมินเบื้องต้น ตรวจโค้ดจริงก่อนแก้</small>'; putCache(key, r.text); }
        catch (er) { box.textContent = er && er.code === 'rate' ? 'ถูกจำกัดความถี่ ลองใหม่ในอีกสักครู่' : 'วิเคราะห์ไม่สำเร็จ (' + ((er && er.code) || 'error') + ')'; }
        b.disabled = false; b.textContent = '🤖 ให้ AI วิเคราะห์';
      });
    });
  }
  function boot() { const list = document.getElementById('fbaList'); if (!list) return setTimeout(boot, 1500); let busy = 0; new MutationObserver(function () { if (busy) return; busy = 1; requestAnimationFrame(function () { busy = 0; try { enhance(list); } catch (e) {} }); }).observe(list, { childList: true }); enhance(list); }
  boot();
})();
