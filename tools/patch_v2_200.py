p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# avatar posts always use the card, even with caption
rep("${adultGate(p, cu, pcAutoOf(p) ? pcCardHtml(p, cu) : mediaHtml + audioHtmlOf(p))}","${adultGate(p, cu, (pcAutoOf(p) || (p.profileChange === 'avatar' || p.tag === 'รูปโปรไฟล์ใหม่')) ? pcCardHtml(p, cu) : mediaHtml + audioHtmlOf(p))}")
# new card layout
i=s.index("      return `<div class=\"rounded-2xl overflow-hidden border border-fuchsia-400/25 bg-gradient-to-br from-fuchsia-500/15 via-indigo-500/10 to-sky-500/15 p-4 text-center space-y-2\">")
j=s.index("</div></div>`;",i)+len("</div></div>`;")
new=r'''      const main = `<div class="rwPcCard rounded-2xl overflow-hidden p-3 text-center space-y-2 h-full">
        ${src ? (isC ? `<img src="${src}" data-lightbox-src="${src}" class="w-full h-28 rounded-xl object-cover cursor-zoom-in shadow-lg" loading="lazy">` : `<div class="rwPcRing mx-auto"><img src="${src}" data-lightbox-src="${src}" style="aspect-ratio:1/1;object-position:50% 35%" class="w-full h-full rounded-full object-cover cursor-zoom-in" loading="lazy"></div>`) : ''}
        <div class="text-[13px] font-bold text-white leading-snug">✨ ${pr}ได้เปลี่ยน${what}ใหม่</div>
        <div class="text-[10px] text-slate-400">แตะรูปเพื่อดูภาพใหญ่</div></div>`;
      // การ์ดที่ 2: โพสต์/รูปล่าสุดของเจ้าของ ถ้าไม่มีแสดงการ์ดคนอื่นแทน
      let second = '';
      try {
        const pub = (x) => !x.privacy || x.privacy === 'public';
        const other = (state.feedPosts || []).filter(x => x.authorId === p.authorId && x.id !== p.id && !x.profileChange && pub(x) && ((x.text && x.text.trim()) || (x.media && x.media.src && x.media.type === 'image'))).sort((a, b) => (b.ts || 0) - (a.ts || 0))[0];
        if (other) {
          const im = other.media && other.media.type === 'image' && other.media.src ? escapeHtml(safeSrc(other.media.src)) : '';
          second = `<div class="rwPcCard rwPcCard2 rounded-2xl overflow-hidden text-left h-full flex flex-col" data-view-member="${escapeHtml(p.authorId)}">${im ? `<img src="${im}" class="w-full h-24 object-cover" loading="lazy">` : ''}<div class="p-3 flex-1"><div class="text-[10px] text-sky-300 font-bold mb-1">📌 โพสต์ล่าสุดของ${pr}</div><div class="text-[12px] text-slate-200 line-clamp-4 whitespace-pre-wrap">${escapeHtml(String(other.text || '(รูปภาพ)').slice(0, 140))}</div></div></div>`;
        } else {
          const pool = (state.users || []).filter(u => u.id !== p.authorId && (!cu || u.id !== cu.id) && u.avatar);
          let h = 0; String(p.id).split('').forEach(ch => { h = (h * 31 + ch.charCodeAt(0)) >>> 0; });
          const u = pool.length ? pool[h % pool.length] : null;
          if (u) second = `<div class="rwPcCard rwPcCard2 rounded-2xl overflow-hidden p-3 text-center space-y-2 h-full" data-view-member="${escapeHtml(u.id)}"><div class="text-[10px] text-amber-300 font-bold">👋 ลองทำความรู้จัก</div><div class="rwPcRing mx-auto" style="width:64px;height:64px"><img src="${escapeHtml(safeSrc(u.avatar))}" style="aspect-ratio:1/1" class="w-full h-full rounded-full object-cover"></div><div class="text-[12px] font-bold text-white truncate">${escapeHtml(u.displayName || u.username || '')}</div><div class="text-[10px] text-slate-400">แตะเพื่อดูโปรไฟล์</div></div>`;
        }
      } catch (e) {}
      return second && !isC ? `<div class="grid grid-cols-2 gap-2">${main}${second}</div>` : main;'''
s=s[:i]+new+s[j:]
# CSS + jelly
css=r'''    // ===== v2.200 การ์ดเปลี่ยนรูป + ปุ่มยืดหยุ่นทุกปุ่ม =====
    (function () {
      if (document.getElementById('rwUiCss200')) return; const st = document.createElement('style'); st.id = 'rwUiCss200';
      st.textContent = '@keyframes rwPcIn{0%{opacity:0;transform:translateY(12px) scale(.94)}100%{opacity:1;transform:none}}@keyframes rwSpin{to{transform:rotate(360deg)}}@keyframes rwJelly{0%{transform:scale(1)}25%{transform:scale(1.14,.86)}50%{transform:scale(.9,1.1)}75%{transform:scale(1.05,.97)}100%{transform:scale(1)}}.rwPcCard{background:linear-gradient(145deg,rgba(217,70,239,.16),rgba(99,102,241,.12),rgba(14,165,233,.16));border:1px solid rgba(255,255,255,.12);box-shadow:0 8px 24px rgba(99,102,241,.18);animation:rwPcIn .5s cubic-bezier(.2,1.3,.4,1) both}.rwPcCard2{cursor:pointer;background:linear-gradient(145deg,rgba(245,158,11,.12),rgba(236,72,153,.1),rgba(30,41,59,.4))}.rwPcRing{position:relative;width:104px;height:104px;border-radius:50%;padding:3px;background:conic-gradient(from 0deg,#f0abfc,#818cf8,#38bdf8,#f0abfc);animation:rwSpin 6s linear infinite}.rwPcRing img{border:3px solid #18191a;animation:rwSpin 6s linear infinite reverse}.rw-jelly{animation:rwJelly .5s cubic-bezier(.3,1.5,.5,1)}.rw-lite .rwPcRing,.rw-lite .rwPcRing img{animation:none}@media (prefers-reduced-motion:reduce){.rw-jelly,.rwPcRing,.rwPcRing img{animation:none}}';
      document.head.appendChild(st);
      // ทุกปุ่ม/อีโมจิ: ยุบแล้วเด้งยืดหยุ่นตอนปล่อย
      document.addEventListener('pointerup', (e) => { try { const b = e.target.closest && e.target.closest('button:not([disabled]),[role="button"],.nav-btn,[data-rx],[data-rxmain]'); if (!b || b.closest('.rwRxP')) return; b.classList.remove('rw-jelly'); void b.offsetWidth; b.classList.add('rw-jelly'); setTimeout(() => b.classList.remove('rw-jelly'), 520); } catch (x) {} }, true);
    })();

'''
k=s.index("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
s=s[:k]+css+s[k:]
rep("const APP_VERSION = '2.199.1';","const APP_VERSION = '2.200.0';")
rep("      { v: '2.199.1',","      { v: '2.200.0', date: '2026-12-20', how: ['เปลี่ยนรูปโปรไฟล์ → ในฟีดโชว์เป็นการ์ดรูปวงกลมมีวงแหวนสีหมุน (ถึงจะใส่แคปชันก็ใช้การ์ดนี้)', 'ข้างการ์ดมีการ์ดที่ 2: โพสต์/รูปล่าสุดของคนนั้น ถ้าไม่มีจะขึ้นการ์ดคนอื่นให้ทำความรู้จักแทน'], pub: ['การ์ดเปลี่ยนรูปโปรไฟล์ใหม่ สวยขึ้น 2 การ์ดคู่กัน', 'ทุกปุ่มกดแล้วยืดหยุ่นเด้งแบบเจลลี่'], items: ['pcCardHtml 2-card + rwPcRing, rw-jelly global pointerup'] },\n      { v: '2.199.1',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.199.1**","**v2.200.0**",1).rstrip('\n')+"\n- v2.200: การ์ดเปลี่ยนรูปโปรไฟล์วงกลม+การ์ดที่2, ปุ่มเจลลี่ทุกปุ่ม\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
