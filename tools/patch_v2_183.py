import sys,re
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.182.0';","const APP_VERSION = '2.183.0';")
rep("      { v: '2.182.0',","      { v: '2.183.0', date: '2026-12-20', pub: ['ช่องโพสต์: ซ่อนตัวเลือกไว้ก่อน พอพิมพ์ข้อความหรือเลือกรูป/คลิป ค่อยแสดงแผง \"โพสต์นี้เกี่ยวกับอะไร\"', 'เลือกหมวด / ทั่วไป หรือ 18+ ด้วยการ์ดใหญ่ชัดเจน มีเครื่องหมายถูก และมีคำเตือนบอกว่าใครเห็นโพสต์บ้าง'], items: ['#feedAudPanel ย้าย feedComposerTag/Privacy/btnFeedSai/feedSaiPanel เข้าแผง; feedAdultChk เป็น input ซ่อน คุมด้วยการ์ด data-aud','สรุปผู้เห็นตาม privacy + 18+ + หมวด (feedAudWho)'] },\n      { v: '2.182.0',")
# remove old adult label -> hidden input
i=s.index('<label id="feedAdultWrap"'); j=s.index('</label>',i)+8
s=s[:i]+'<input id="feedAdultChk" type="checkbox" class="hidden">'+s[j:]
# panel before tag panel
rep('            <div id="feedTagPanel" class="hidden rounded-xl bg-[#18191a] border border-violet-400/30 p-2.5 space-y-2">','''            <div id="feedAudPanel" class="hidden rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-800/60 border border-sky-400/25 p-3 space-y-2.5">
              <div class="text-[12px] font-bold text-sky-200">📌 โพสต์นี้เกี่ยวกับอะไร และใครจะเห็นบ้าง?</div>
              <div id="feedAudOpts" class="flex flex-wrap gap-1.5"></div>
              <div class="grid grid-cols-2 gap-2">
                <button type="button" data-aud="0" class="aud-card text-left rounded-2xl p-2.5 border-2 transition active:scale-[.98]"><div class="flex items-center justify-between"><span class="text-[13px] font-extrabold">🌐 ทั่วไป</span><span class="aud-tick text-[10px] font-bold"></span></div><div class="text-[10.5px] opacity-80 mt-1 leading-snug">ทุกวัยเห็นได้ ตามความเป็นส่วนตัวที่เลือก</div></button>
                <button type="button" data-aud="1" class="aud-card text-left rounded-2xl p-2.5 border-2 transition active:scale-[.98]"><div class="flex items-center justify-between"><span class="text-[13px] font-extrabold">🔞 เนื้อหา 18+</span><span class="aud-tick text-[10px] font-bold"></span></div><div class="text-[10.5px] opacity-80 mt-1 leading-snug">เฉพาะผู้ใช้อายุ 18 ปีขึ้นไปเท่านั้นที่เห็น</div></button>
              </div>
              <div id="feedAudWho" class="rounded-xl px-3 py-2 text-[11px] leading-relaxed"></div>
            </div>
            <div id="feedTagPanel" class="hidden rounded-xl bg-[#18191a] border border-violet-400/30 p-2.5 space-y-2">''')
# JS
js='''    // v2.183 แผงตัวเลือกโพสต์: ซ่อนจนกว่าจะพิมพ์/แนบสื่อ + การ์ด ทั่วไป/18+ + คำเตือนผู้เห็น
    (function feedAudienceUi() {
      const $ = (id) => document.getElementById(id);
      const panel = $('feedAudPanel'), opts = $('feedAudOpts'); if (!panel || !opts) return;
      ['feedComposerTag', 'feedComposerPrivacy', 'btnFeedSai', 'feedSaiPanel'].forEach(id => { const el = $(id); if (el) opts.appendChild(el); });
      const PRIV = { public: '🌍 ทุกคนในแอป (รวมคนที่ไม่ใช่เพื่อน)', friends: '👥 เฉพาะเพื่อนของคุณ', onlyme: '🔒 เฉพาะคุณคนเดียว' };
      const TAGN = { 'ขายของ': 'ขึ้นในตัวกรอง "ขายของ" ใครก็ค้นเจอ', 'คอสเพลย์': 'ขึ้นในหมวดคอสเพลย์และหน้าคอสเพลย์', 'ไลฟ์สด': 'ขึ้นในหมวดไลฟ์สด' };
      const hasContent = () => {
        try { if ((($('feedComposerInput') || {}).value || '').trim()) return true; } catch (e) {}
        try { if (typeof pendingFeedMedia !== 'undefined' && pendingFeedMedia) return true; } catch (e) {}
        try { if (typeof pendingFeedAudio !== 'undefined' && pendingFeedAudio) return true; } catch (e) {}
        return false;
      };
      function sync() {
        const show = hasContent();
        panel.classList.toggle('hidden', !show);
        if (!show) return;
        const chk = $('feedAdultChk'); const adultOk = (typeof viewerIsAdult === 'function') && viewerIsAdult();
        if (chk && chk.checked && !adultOk) chk.checked = false;
        const ad = !!(chk && chk.checked);
        panel.querySelectorAll('.aud-card').forEach(b => {
          const is18 = b.dataset.aud === '1'; const on = is18 ? ad : !ad; const dis = is18 && !adultOk;
          b.disabled = dis;
          b.className = 'aud-card text-left rounded-2xl p-2.5 border-2 transition active:scale-[.98] ' + (dis ? 'opacity-40 border-slate-700 bg-slate-800 text-slate-300' : on ? (is18 ? 'border-rose-400 bg-rose-500/20 text-rose-100' : 'border-sky-400 bg-sky-500/20 text-sky-100') : 'border-slate-700 bg-slate-800/60 text-slate-300');
          const tk = b.querySelector('.aud-tick'); if (tk) tk.textContent = dis ? '🚫 อายุไม่ถึง' : (on ? '✓ เลือกอยู่' : '');
        });
        const pv = ($('feedComposerPrivacy') || {}).value || 'public', tg = ($('feedComposerTag') || {}).value || '';
        const who = $('feedAudWho'); if (!who) return;
        let h = `👁 <b>ผู้ที่เห็นโพสต์นี้:</b> ${PRIV[pv] || ''}`;
        if (ad) h += `<br>🔞 <b>เฉพาะอายุ 18 ปีขึ้นไป</b> — ผู้ที่อายุต่ำกว่า 18 ปี หรือไม่ได้ระบุวันเกิดตอนสมัคร จะมองไม่เห็นโพสต์นี้เลย`;
        else h += `<br>🌐 ผู้ใช้ทุกวัยเห็นได้ — <b>ห้ามลงภาพโป๊เปลือยหรือเชิง 18+ ในโพสต์ทั่วไป</b> ให้เลือก "18+" แทน`;
        if (TAGN[tg]) h += `<br>🏷️ ${TAGN[tg]}`;
        if (ad) h += `<br>⚠️ ห้ามเนื้อหาเกี่ยวกับเด็ก ความรุนแรง หรือผิดกฎหมาย — พบแล้วลบโพสต์และระงับบัญชี`;
        who.className = 'rounded-xl px-3 py-2 text-[11px] leading-relaxed border ' + (ad ? 'bg-rose-500/10 border-rose-400/40 text-rose-100' : 'bg-sky-500/10 border-sky-400/30 text-sky-100');
        who.innerHTML = h;
      }
      panel.addEventListener('click', (e) => {
        const b = e.target.closest('.aud-card'); if (!b || b.disabled) return;
        const chk = $('feedAdultChk'); if (chk) chk.checked = b.dataset.aud === '1'; sync();
      });
      ['input', 'change'].forEach(ev => document.addEventListener(ev, (e) => { if (e.target && /^(feedComposerInput|feedComposerTag|feedComposerPrivacy)$/.test(e.target.id)) sync(); }));
      setInterval(sync, 700); sync();
    })();
'''
k=s.index("    // v2.119.0 วิดีโอเล่นอัตโนมัติตอนเลื่อน")
s=s[:k]+js+s[k:]
open(p,'w',encoding='utf-8').write(s)
