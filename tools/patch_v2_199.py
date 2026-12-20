p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# summary -> tappable + share count
rep("""${tot ? `<span class="text-[11px] text-slate-400 ml-1">${top} ${tot}</span>` : ''}<span class="text-[10px] text-slate-500 ml-auto">กดค้างเพื่อเลือกอารมณ์</span>`;""","""${tot ? `<button type="button" data-rxwho="${p.id}" class="text-[11px] text-slate-300 ml-1 px-2 py-1 rounded-full bg-slate-900/60 border border-slate-800">${top} ${tot} · ดูว่าใคร</button>` : ''}${(() => { const sc = (state.feedPosts || []).filter(x => x.sharedFrom && x.sharedFrom.id === p.id).length + ((p.shareLog || []).length); return sc ? `<button type="button" data-sharewho="${p.id}" class="text-[11px] text-slate-300 px-2 py-1 rounded-full bg-slate-900/60 border border-slate-800">🔁 ${sc} แชร์</button>` : ''; })()}<span class="text-[10px] text-slate-500 ml-auto">กดค้างเลือกอารมณ์</span>`;""")
rep("      box.querySelectorAll('[data-rxmain]').forEach(btn => {","      box.querySelectorAll('[data-rxwho]').forEach(b => b.addEventListener('click', () => window.rwWho.rx(b.dataset.rxwho)));\n      box.querySelectorAll('[data-sharewho]').forEach(b => b.addEventListener('click', () => window.rwWho.sh(b.dataset.sharewho)));\n      box.querySelectorAll('[data-rxmain]').forEach(btn => {")
# log dm/ext/copy shares
rep("showToast('ส่งให้เพื่อนแล้วค่ะ ✅', 'success'); el.remove();","showToast('ส่งให้เพื่อนแล้วค่ะ ✅', 'success'); shLog('dm', fid); el.remove();")
rep("await navigator.share({ title: 'RealWorld', text: shareText() }); el.remove(); return;","await navigator.share({ title: 'RealWorld', text: shareText() }); shLog('ext'); el.remove(); return;")
rep("      const note = () => (el.querySelector('#shNote').value || '').trim();","      const note = () => (el.querySelector('#shNote').value || '').trim();\n      const shLog = (t, to) => { try { if (!cu) return; if (!Array.isArray(p.shareLog)) p.shareLog = []; p.shareLog.push({ uid: cu.id, t, to: to || '', note: note().slice(0, 200), ts: Date.now() }); saveState(); renderFeedPosts(); } catch (e) {} };")
mod=r'''    // ===== v2.199 ดูว่าใครรีแอค / ใครแชร์ (แชร์แบบไหน + แคปชัน) =====
    (function () {
      const E = (x) => escapeHtml(String(x == null ? '' : x));
      const usr = (id) => (state.users || []).find(u => u.id === id);
      const av = (u, n) => E((u && u.avatar) || (typeof makeInitialsAvatar === 'function' ? makeInitialsAvatar(n || '?') : ''));
      const ago = (t) => { try { return typeof nfRelTime === 'function' ? nfRelTime(t) : new Date(t).toLocaleString('th-TH'); } catch (e) { return ''; } };
      function sheet(title, body) {
        document.getElementById('rwWhoSheet')?.remove(); const d = document.createElement('div'); d.id = 'rwWhoSheet'; d.style.cssText = 'position:fixed;inset:0;z-index:9600;background:rgba(0,0,0,.65);display:flex;align-items:flex-end;justify-content:center';
        d.innerHTML = '<div style="width:100%;max-width:460px;max-height:82vh;display:flex;flex-direction:column;background:#242526;border-radius:26px 26px 0 0;color:#fff;padding:16px 14px calc(14px + env(safe-area-inset-bottom))"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-size:16px">' + title + '</b><button data-x style="width:32px;height:32px;border-radius:50%;background:#3a3b3c">✕</button></div><div id="rwWhoBody" style="overflow:auto;flex:1">' + body + '</div></div>';
        d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-x]')) d.remove(); }); document.body.appendChild(d); return d;
      }
      const row = (u, name, right, sub) => '<div style="display:flex;align-items:flex-start;gap:10px;padding:8px 2px;border-bottom:1px solid rgba(255,255,255,.06)"><img ' + (u ? 'data-view-member="' + E(u.id) + '"' : '') + ' src="' + av(u, name) + '" style="width:40px;height:40px;border-radius:50%;object-fit:cover;background:#111"><div style="flex:1;min-width:0"><div style="font-weight:700;font-size:14px">' + E(name) + '</div>' + (sub || '') + '</div><div style="font-size:12px;color:#94a3b8;text-align:right;white-space:nowrap">' + right + '</div></div>';
      function rx(pid) {
        const post = (state.feedPosts || []).find(x => x.id === pid); if (!post) return; const rxm = post.reactions || {};
        const all = []; FEED_REACTIONS.forEach(r => (Array.isArray(rxm[r.k]) ? rxm[r.k] : []).forEach(id => all.push({ id, r })));
        if (!all.length) { showToast('ยังไม่มีใครรีแอคค่ะ', 'info'); return; }
        const draw = (f) => all.filter(a => !f || a.r.k === f).map(a => { const u = usr(a.id); return row(u, u ? (u.displayName || u.username) : 'ผู้ใช้', '<span style="font-size:24px">' + a.r.e + '</span>'); }).join('');
        const tabs = '<div id="rwWhoTabs" style="display:flex;gap:6px;overflow-x:auto;margin-bottom:6px"><button data-f="" class="on" style="padding:5px 12px;border-radius:999px;background:#0866FF;font-size:12px;font-weight:700">ทั้งหมด ' + all.length + '</button>' + FEED_REACTIONS.filter(r => (rxm[r.k] || []).length).map(r => '<button data-f="' + r.k + '" style="padding:5px 12px;border-radius:999px;background:#3a3b3c;font-size:12px">' + r.e + ' ' + rxm[r.k].length + '</button>').join('') + '</div>';
        const d = sheet('คนที่รีแอคโพสต์นี้', tabs + '<div id="rwWhoList">' + draw('') + '</div>');
        d.querySelector('#rwWhoTabs').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; d.querySelectorAll('#rwWhoTabs button').forEach(x => x.style.background = '#3a3b3c'); b.style.background = '#0866FF'; d.querySelector('#rwWhoList').innerHTML = draw(b.dataset.f); });
      }
      function sh(pid) {
        const post = (state.feedPosts || []).find(x => x.id === pid); if (!post) return; const items = [];
        (state.feedPosts || []).filter(x => x.sharedFrom && x.sharedFrom.id === pid).forEach(x => { const m = String(x.text || '').split(/\n*🔁 แชร์จาก/)[0].trim(); items.push({ uid: x.authorId, name: x.authorName, how: x.privacy === 'friends' ? '🔁 แชร์ไปไทม์ไลน์ (เฉพาะเพื่อน)' : '🔁 แชร์ไปไทม์ไลน์ (สาธารณะ)', note: m, ts: x.ts }); });
        (post.shareLog || []).forEach(x => { const u = usr(x.uid); const to = usr(x.to); items.push({ uid: x.uid, name: u ? (u.displayName || u.username) : 'ผู้ใช้', how: x.t === 'dm' ? '💬 ส่งในแชทให้ ' + (to ? (to.displayName || to.username) : 'เพื่อน') : '📲 แชร์ออกนอกแอป', note: x.note, ts: x.ts }); });
        items.sort((a, b) => (b.ts || 0) - (a.ts || 0));
        if (!items.length) { showToast('ยังไม่มีใครแชร์ค่ะ', 'info'); return; }
        sheet('ยอดแชร์ ' + items.length + ' ครั้ง', items.map(i => { const u = usr(i.uid); return row(u, i.name || (u && (u.displayName || u.username)) || 'ผู้ใช้', ago(i.ts), '<div style="font-size:12px;color:#7dd3fc;margin-top:1px">' + E(i.how) + '</div>' + (i.note ? '<div style="font-size:13px;color:#e2e8f0;margin-top:3px;white-space:pre-wrap;word-break:break-word;background:#18191a;border-radius:10px;padding:6px 8px">“' + E(i.note) + '”</div>' : '<div style="font-size:11px;color:#64748b;margin-top:2px">ไม่ได้เขียนแคปชัน</div>')); }).join(''));
      }
      window.rwWho = { rx, sh };
    })();

'''
k=s.index("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
s=s[:k]+mod+s[k:]
rep("const APP_VERSION = '2.198.0';","const APP_VERSION = '2.199.0';")
rep("      { v: '2.198.0',","      { v: '2.199.0', date: '2026-12-20', how: ['แตะที่ สรุปรีแอค (เช่น 👍❤️ 5 · ดูว่าใคร) ใต้โพสต์ เพื่อดูว่าใครกดอะไร แยกตามอีโมจิ', 'แตะ 🔁 N แชร์ เพื่อดูว่าใครแชร์ แชร์แบบไหน และเขียนแคปชันว่าอะไร'], pub: ['ดูรายชื่อคนที่รีแอคโพสต์ได้', 'ดูยอดแชร์ พร้อมรายละเอียดผู้แชร์ วิธีแชร์ และแคปชัน'], items: ['rwWho.rx/sh; shareLog (dm/ext) บน post'] },\n      { v: '2.198.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.198.0**","**v2.199.0**",1).rstrip('\n')+"\n- v2.199: ดูรายชื่อคนรีแอค + ยอด/รายละเอียดแชร์ (rwWho)\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
