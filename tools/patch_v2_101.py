"""v2.101.0 — โปรไฟล์ตัวเองโพสต์ รูป/วิดีโอ/ไลฟ์สด/เช็กอิน/แท็ก/สถานะ ได้ — python3 tools/patch_v2_101.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.100.2';", "const APP_VERSION = '2.101.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.101.0', date: '2026-12-20', items: ['หน้าโปรไฟล์ตัวเอง: โพสต์ได้ครบ — ข้อความ รูป/วิดีโอ/อัลบั้ม ไลฟ์สด เช็กอินสถานที่ แท็กเพื่อน เลือกสาธารณะ/เพื่อน/เฉพาะฉัน และสร้าง Story ได้จากหน้าเดียว'] },\n")
rep("""            <button type="button" id="btnPfQuickPost" class="px-3.5 py-2 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold shrink-0 transition">โพสต์</button>
          </div>""", """            <button type="button" id="btnPfQuickPost" class="px-3.5 py-2 rounded-full bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold shrink-0 transition">โพสต์</button>
          </div>
          <div id="pfPostTools" class="glass rounded-2xl p-2.5 border border-slate-800/90 -mt-1.5 space-y-2">
            <div id="pfAttachChip" class="hidden text-[11px] text-emerald-200 bg-emerald-500/10 border border-emerald-400/30 rounded-lg px-2.5 py-1.5 flex items-center gap-2"><span id="pfAttachTxt" class="flex-1 truncate"></span><button type="button" id="pfAttachClear" class="text-slate-300">ล้าง</button></div>
            <div class="flex flex-wrap gap-1.5">
              <button type="button" data-pf-tool="media" class="h-9 px-3 rounded-xl bg-slate-800 border border-slate-600/70 text-emerald-300 text-[11px] font-semibold">🖼️ รูป/วิดีโอ</button>
              <button type="button" data-pf-tool="live" class="h-9 px-3 rounded-xl bg-rose-500/20 border border-rose-400/50 text-rose-200 text-[11px] font-semibold">🔴 ไลฟ์สด</button>
              <button type="button" data-pf-tool="checkin" class="h-9 px-3 rounded-xl bg-slate-800 border border-slate-600/70 text-amber-200 text-[11px] font-semibold">📍 เช็กอิน</button>
              <button type="button" data-pf-tool="tag" class="h-9 px-3 rounded-xl bg-slate-800 border border-slate-600/70 text-violet-200 text-[11px] font-semibold">🏷️ แท็กเพื่อน</button>
              <button type="button" data-pf-tool="story" class="h-9 px-3 rounded-xl bg-slate-800 border border-slate-600/70 text-pink-200 text-[11px] font-semibold">✨ Story</button>
              <select id="pfPostPrivacy" class="h-9 px-2.5 rounded-xl bg-slate-800 border border-slate-600/70 text-emerald-200 text-[11px] font-semibold outline-none"><option value="public">🌍 สาธารณะ</option><option value="friends">👥 เฉพาะเพื่อน</option><option value="onlyme">🔒 เฉพาะฉัน</option></select>
            </div>
          </div>""")
# ตัวต่อ: ปุ่มเครื่องมือ + โพสต์ผ่านท่อเดียวกับฟีด
rep("""    document.getElementById('btnPfQuickPost')?.addEventListener('click', () => {
      const inp = document.getElementById('pfQuickPostInput');
      const txt = (inp?.value || '').trim();
      if (!txt) return;""", """    (function initPfTools() { // v2.101.0 เครื่องมือโพสต์ในโปรไฟล์ตัวเอง ใช้ตัวประกอบโพสต์ของฟีดตัวเดียวกัน
      const $ = (id) => document.getElementById(id);
      const chip = () => {
        const pv = $('feedMediaPreview'); const on = pv && !pv.classList.contains('hidden');
        const meta = ($('feedMediaMeta') || {}).textContent || '';
        const c = $('pfAttachChip'); if (!c) return; c.classList.toggle('hidden', !on); if (on) $('pfAttachTxt').textContent = '📎 แนบแล้ว: ' + (meta || 'รูป/วิดีโอ');
      };
      if ($('feedMediaPreview')) new MutationObserver(chip).observe($('feedMediaPreview'), { attributes: true, childList: true, subtree: true });
      $('pfAttachClear')?.addEventListener('click', () => { $('btnClearFeedMedia')?.click(); chip(); });
      $('pfPostTools')?.addEventListener('click', (e) => {
        const b = e.target.closest('[data-pf-tool]'); if (!b) return; const k = b.dataset.pfTool;
        if (k === 'media') $('feedMediaInput')?.click();
        else if (k === 'live') { try { $('btnOpenLiveStream')?.click(); } catch (er) {} }
        else if (k === 'checkin') { $('btnFeedCheckin')?.click(); }
        else if (k === 'tag') { $('btnFeedTagFriend')?.click(); }
        else if (k === 'story') { if (typeof openStoryEditor === 'function') openStoryEditor(); }
      });
    })();
    document.getElementById('btnPfQuickPost')?.addEventListener('click', () => {
      const inp = document.getElementById('pfQuickPostInput');
      const txt = (inp?.value || '').trim();
      const priv = document.getElementById('pfPostPrivacy')?.value || 'public';
      const fci = document.getElementById('feedComposerInput');
      const fpr = document.getElementById('feedComposerPrivacy');
      const hasExtra = Boolean(document.getElementById('feedMediaPreview') && !document.getElementById('feedMediaPreview').classList.contains('hidden'))
        || Boolean(document.getElementById('feedCheckinBtnLabel') && !/เช็กอิน$/.test(document.getElementById('feedCheckinBtnLabel').textContent.trim()))
        || Boolean(document.getElementById('feedTagBtnLabel') && !/แท็กเพื่อน$/.test(document.getElementById('feedTagBtnLabel').textContent.trim()));
      if (hasExtra || (fci && (fci.value || '').trim() && !txt)) { // มีรูป/วิดีโอ/เช็กอิน/แท็ก → ใช้ท่อโพสต์ของฟีด
        if (fci && txt) fci.value = txt;
        if (fpr) fpr.value = priv;
        document.getElementById('btnPublishFeedPost')?.click();
        if (inp) inp.value = '';
        setTimeout(() => { try { renderProfileTimeline(); } catch (e) {} }, 600);
        return;
      }
      if (!txt) { showToast('พิมพ์ข้อความ หรือเลือกรูป/วิดีโอก่อนโพสต์นะคะ', 'warn'); return; }""")
rep("        tag: 'ทั่วไป',\n        text: txt,\n        ts: Date.now(),\n        reactions: {},\n        comments: []\n      });\n      if (inp) inp.value = '';\n      saveState();\n      renderFeedPosts();\n      renderProfileTimeline();", "        tag: 'ทั่วไป',\n        privacy: priv,\n        text: txt,\n        ts: Date.now(),\n        reactions: {},\n        comments: []\n      });\n      if (inp) inp.value = '';\n      saveState();\n      renderFeedPosts();\n      renderProfileTimeline();")
open(path, 'w', encoding='utf-8').write(s); print('ok')
