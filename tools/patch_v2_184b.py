import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
HOW={
'2.184':["เมนูซ้าย → ประวัติการอัปเดต ดูได้ว่าแต่ละเวอร์ชันเพิ่มอะไร แก้อะไร","ตอนสมัครให้อ่านสรุปข้อตกลง 6 ข้อแล้วติ๊กยอมรับ"],
'2.183':["พิมพ์ข้อความหรือเลือกรูปก่อน แผงตัวเลือกจะขึ้นเอง","เลือก 🌐 ทั่วไป หรือ 🔞 18+ ดูกล่องสรุปด้านล่างว่าใครเห็นโพสต์"],
'2.182':["เมนูซ้าย → เพื่อน & สมาชิก กด \"ลบ\" ที่คนที่ไม่อยากเพิ่มเป็นเพื่อน"],
'2.181':["เปลี่ยนรูปโปรไฟล์/รูปปก → ใส่แคปชันหรือเว้นว่างก็ได้ → กด แชร์ลงฟีด"],
'2.180':["ลบโพสต์ได้ตามปกติ ไฟล์วิดีโอบน Cloud ระบบลบให้เบื้องหลังเอง"],
'2.179':["กดค้างที่ปุ่มถูกใจใต้คอมเมนต์เพื่อเลือกอีโมจิ กด \"ตอบกลับ\" เพื่อตอบใต้คอมเมนต์"],
'2.178':["สมัครสมาชิกเลือก สาย/ด้อม ได้ หรือเลือกทีหลังตอนโพสต์ (ปุ่ม 🏷️ สาย/ด้อม)"],
'2.177':["กดปุ่ม 🎯 ฟีดของคุณ เพื่อดูว่าระบบเรียนรู้ว่าคุณสนใจอะไร และปิดได้"],
}
for v,h in HOW.items():
    a="{ v: '%s.0', date: '2026-12-20', "%v
    rep(a, a+"how: "+repr(h).replace("'",'"')+", ")
rep("'ข้อความ 18+ ในแผงโพสต์: ห้ามอนาจาร/อวัยวะเพศ/การร่วมเพศ (ผิดกฎหมายไทย)'] },","'ข้อความ 18+ ในแผงโพสต์: ห้ามอนาจาร/อวัยวะเพศ/การร่วมเพศ (ผิดกฎหมายไทย)','renderChangelogModal: แยกหมวด ฟีเจอร์ใหม่/แก้บั๊ก/วิธีใช้ (field how) + แอดมินเห็นรายละเอียดเทคนิคเต็ม'] },")
a=s.index("      const isAdm = (typeof isOwnerOrAdminUser === 'function') && isOwnerOrAdminUser();\n      const rels = isAdm")
b=s.index("    function openChangelogModal(prevVersion) {")
new='''      const isAdm = (typeof isOwnerOrAdminUser === 'function') && isOwnerOrAdminUser();
      window.__clPrev = prevVersion; const flt = window.__clFilter || 'all';
      const rels = APP_CHANGELOG.filter(r => Array.isArray(r.pub) && r.pub.length).slice(0, isAdm ? 40 : 15);
      const isBug = (t) => /แก้|บั๊ก|bug|ไม่ติด|ไม่ขึ้น|ไม่หาย|ซ้ำ|ผิดพลาด|error|ค้าง/i.test(t);
      const chip = (k, lb) => `<button type="button" data-clf="${k}" class="px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 ${flt === k ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300'}">${lb}</button>`;
      const filters = `<div class="flex gap-1.5 overflow-x-auto no-scrollbar">${chip('all', 'ทั้งหมด')}${chip('feat', '🆕 ฟีเจอร์ใหม่')}${chip('bug', '🐞 แก้บั๊ก')}</div>`;
      const admNote = isAdm ? '<div class="text-[10px] text-amber-300 text-center">🔒 แอดมิน: กดดู "รายละเอียดเทคนิค" ของแต่ละเวอร์ชันได้</div>' : '';
      const cards = rels.map((rel, i) => {
        const feats = rel.pub.filter(t => !isBug(t)), bugs = rel.pub.filter(isBug);
        if ((flt === 'feat' && !feats.length) || (flt === 'bug' && !bugs.length)) return '';
        const sec = (ico, ttl, arr, cl) => arr.length ? `<div class="space-y-1"><div class="text-[11px] font-bold ${cl}">${ico} ${ttl}</div><ul class="text-xs text-slate-200 space-y-1 list-disc list-inside leading-relaxed">${arr.map(it => `<li>${escapeHtml(it)}</li>`).join('')}</ul></div>` : '';
        const how = (flt === 'all' && Array.isArray(rel.how) && rel.how.length) ? `<div class="rounded-lg bg-sky-500/10 border border-sky-400/25 px-2.5 py-2 space-y-0.5"><div class="text-[11px] font-bold text-sky-300">💡 วิธีใช้</div>${rel.how.map(h => `<div class="text-[11px] text-slate-200 leading-relaxed">• ${escapeHtml(h)}</div>`).join('')}</div>` : '';
        const adm = (isAdm && flt === 'all' && Array.isArray(rel.items) && rel.items.length) ? `<details class="text-[10px] text-slate-400"><summary class="cursor-pointer text-amber-300">🔧 รายละเอียดเทคนิค (แอดมิน)</summary><ul class="list-disc list-inside mt-1 space-y-0.5">${rel.items.map(it => `<li>${escapeHtml(it)}</li>`).join('')}</ul></details>` : '';
        return `<div class="rounded-2xl bg-slate-900/80 border ${i === 0 ? 'border-emerald-400/40' : 'border-slate-800'} p-3 space-y-2">
          <div class="flex items-center justify-between gap-2"><span class="font-mono text-xs font-bold ${i === 0 ? 'text-emerald-300' : 'text-sky-300'}">v${escapeHtml(rel.v)}${i === 0 ? ' • ล่าสุด' : ''}</span><span class="text-[10px] text-slate-500">${escapeHtml(rel.date)}</span></div>
          ${flt !== 'bug' ? sec('🆕', 'ฟีเจอร์ใหม่ / ปรับปรุง', feats, 'text-emerald-300') : ''}${flt !== 'feat' ? sec('🐞', 'แก้บั๊ก', bugs, 'text-amber-300') : ''}${how}${adm}
        </div>`;
      }).join('');
      box.innerHTML = banner + filters + admNote + (cards || '<div class="text-center text-xs text-slate-500 py-8">ยังไม่มีรายการในหมวดนี้</div>') + resolvedHtml;
    }
    document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('[data-clf]'); if (b) { window.__clFilter = b.dataset.clf; renderChangelogModal(window.__clPrev); } });

'''
s=s[:a]+new+s[b:]
open(p,'w',encoding='utf-8').write(s)
