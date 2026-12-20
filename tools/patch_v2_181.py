import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.180.0';","const APP_VERSION = '2.181.0';")
rep("      { v: '2.180.0',","      { v: '2.181.0', date: '2026-12-20', pub: ['เปลี่ยนรูปโปรไฟล์/รูปปก ไม่ต้องใส่แคปชัน — ถ้าไม่ใส่จะขึ้นเป็นการ์ดสวยๆ \"คุณ/เธอ/เขา ได้เปลี่ยนรูปประจำตัวแล้ว\"', 'ใส่แคปชันเองได้ก่อนแชร์ หรือเลือกไม่แชร์ก็ได้'], items: ['pcAsk(kind,src) แผ่นตัวอย่าง+แคปชันไม่บังคับ → postProfileChange(kind,src,caption)','pcAutoOf/pcCardHtml: โพสต์ profileChange ที่ไม่มีแคปชัน (รวมโพสต์เก่าที่เป็นข้อความอัตโนมัติ) แสดงเป็นการ์ด สรรพนามตามเพศ/เจ้าของโพสต์'] },\n      { v: '2.180.0',")
# post creation
rep("""          text: kind === 'cover' ? (cu.displayName || cu.username) + ' เปลี่ยนรูปปกใหม่' : (cu.displayName || cu.username) + ' เปลี่ยนรูปโปรไฟล์ใหม่',
          location: ''""","""          text: String(caption || '').trim().slice(0, 300),
          location: ''""")
rep("    function postProfileChange(kind, src) {","""    // v2.181 ถามแคปชัน (ไม่บังคับ) ก่อนแชร์รูปประจำตัวใหม่ลงฟีด
    function pcAsk(kind, src) {
      try {
        const w = document.createElement('div');
        w.className = 'fixed inset-0 z-[9950] bg-black/75 flex items-center justify-center p-4';
        const isC = kind === 'cover';
        w.innerHTML = `<div class="w-full max-w-sm rounded-3xl bg-[#242526] border border-white/10 p-5 text-white space-y-3 shadow-2xl">
          <div class="text-center text-sm font-bold">✨ แชร์${isC ? 'รูปปก' : 'รูปโปรไฟล์'}ใหม่ลงฟีด?</div>
          <div class="flex justify-center">${isC ? `<img src="${escapeHtml(src)}" class="w-full h-28 rounded-2xl object-cover border border-white/10">` : `<img src="${escapeHtml(src)}" class="w-28 h-28 rounded-full object-cover ring-4 ring-fuchsia-400/60 shadow-lg">`}</div>
          <textarea id="pcCap" rows="2" maxlength="300" placeholder="เขียนแคปชัน (ไม่ใส่ก็ได้ — จะขึ้นเป็นการ์ดสวยๆ ให้เอง)" class="w-full rounded-2xl bg-slate-900/80 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-fuchsia-400"></textarea>
          <div class="flex gap-2"><button type="button" data-c="0" class="flex-1 h-11 rounded-2xl bg-slate-700 text-sm">ไม่แชร์</button><button type="button" data-c="1" class="flex-1 h-11 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-indigo-500 text-sm font-bold">แชร์ลงฟีด</button></div></div>`;
        w.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (!b) return; const cap = (w.querySelector('#pcCap') || {}).value || ''; w.remove(); if (b.dataset.c === '1') postProfileChange(kind, src, cap); });
        document.body.appendChild(w);
      } catch (e) { postProfileChange(kind, src, ''); }
    }
    function pcAutoOf(p) {
      if (!p || !(p.profileChange || p.tag === 'รูปโปรไฟล์ใหม่' || p.tag === 'รูปปกใหม่')) return false;
      const t = String(p.text || '').trim();
      return !t || /เปลี่ยนรูป(โปรไฟล์|ปก)ใหม่$/.test(t);
    }
    function pcCardHtml(p, cu) {
      const src = p.media && p.media.src ? escapeHtml(safeSrc(p.media.src)) : '';
      const isC = p.profileChange === 'cover' || p.tag === 'รูปปกใหม่';
      const self = cu && p.authorId === cu.id;
      let pr = 'เขา';
      if (self) pr = 'คุณ'; else { const a = (state.users || []).find(x => x.id === p.authorId); const g = (p.authorGender || (a && a.about && a.about.gender) || ''); pr = g === 'หญิง' ? 'เธอ' : 'เขา'; }
      const what = isC ? 'รูปปก' : 'รูปประจำตัว';
      return `<div class="rounded-2xl overflow-hidden border border-fuchsia-400/25 bg-gradient-to-br from-fuchsia-500/15 via-indigo-500/10 to-sky-500/15 p-4 text-center space-y-2">
        ${src ? (isC ? `<img src="${src}" data-lightbox-src="${src}" class="w-full h-36 rounded-xl object-cover cursor-zoom-in shadow-lg" loading="lazy">` : `<img src="${src}" data-lightbox-src="${src}" class="w-32 h-32 mx-auto rounded-full object-cover ring-4 ring-fuchsia-400/60 shadow-xl cursor-zoom-in" loading="lazy">`) : ''}
        <div class="text-sm font-bold text-white">✨ ${pr}ได้เปลี่ยน${what}ของ${pr}แล้ว</div>
        <div class="text-[10px] text-slate-400">แตะรูปเพื่อดูภาพใหญ่</div></div>`;
    }
    function postProfileChange(kind, src, caption) {""")
rep("tag: kind === 'cover' ? 'รูปปกใหม่' : 'รูปโปรไฟล์ใหม่', privacy: 'public',","tag: kind === 'cover' ? 'รูปปกใหม่' : 'รูปโปรไฟล์ใหม่', privacy: 'public', authorGender: (cu.about && cu.about.gender) || '',")
rep("postProfileChange('avatar', c.dataUrl);","pcAsk('avatar', c.dataUrl);")
rep("postProfileChange('cover', c.dataUrl);","pcAsk('cover', c.dataUrl);")
rep("${adultGate(p, cu, mediaHtml + audioHtmlOf(p))}","${adultGate(p, cu, pcAutoOf(p) ? pcCardHtml(p, cu) : mediaHtml + audioHtmlOf(p))}")
open(p,'w',encoding='utf-8').write(s)
