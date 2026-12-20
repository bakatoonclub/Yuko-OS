p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("new PerformanceObserver(function (l)","new window.PerformanceObserver(function (l)")
rep('<div class="w-[72vw] max-w-[265px] shrink-0 snap-start rounded-2xl bg-[#242526]','<div class="w-[42vw] max-w-[168px] shrink-0 snap-start rounded-2xl bg-[#242526]')
rep('class="w-full h-64 object-cover bg-slate-950 hover:opacity-95 transition" />\n            <div class="p-3 flex-1 flex flex-col justify-between gap-2.5">','class="w-full h-32 object-cover bg-slate-950 hover:opacity-95 transition" />\n            <div class="p-2.5 flex-1 flex flex-col justify-between gap-2">')
rep('<div class="text-[15px] font-bold text-white hover:text-sky-300 truncate transition">${escapeHtml(u.displayName || u.username)}</div>\n                <div class="text-xs text-slate-400 truncate flex items-center gap-1">','<div class="text-[13px] font-bold text-white hover:text-sky-300 truncate transition">${escapeHtml(u.displayName || u.username)}</div>\n                <div class="text-[11px] text-slate-400 truncate flex items-center gap-1">')
rep('<button type="button" data-pymk-dismiss="${u.id}" class="py-2 px-4 rounded-lg bg-[#3a3b3c] hover:bg-[#4e4f50] text-slate-100 text-xs font-bold transition shrink-0">ลบ</button>','<button type="button" data-pymk-dismiss="${u.id}" title="ลบ" class="py-1.5 px-2.5 rounded-lg bg-[#3a3b3c] hover:bg-[#4e4f50] text-slate-100 text-[11px] font-bold transition shrink-0">✕</button>')
s=s.replace('class="flex-1 py-2 px-3 rounded-lg bg-[#0866FF] hover:bg-[#0956d6] text-white text-xs font-bold transition">','class="flex-1 py-1.5 px-2 rounded-lg bg-[#0866FF] hover:bg-[#0956d6] text-white text-[11px] font-bold transition whitespace-nowrap">',1)
rep("const APP_VERSION = '2.237.2';","const APP_VERSION = '2.237.3';")
rep("      { v: '2.237.2',","      { v: '2.237.3', date: '2026-12-20', how: ['การ์ด คนที่คุณอาจรู้จัก ย่อให้พอดี: รูปเตี้ยลง การ์ดแคบลง เห็นประมาณ 2-3 คนพร้อมกันแล้วปัดเลื่อนดูต่อได้ ปุ่มลบเปลี่ยนเป็น ✕'], pub: ['ย่อการ์ดคนที่อาจรู้จักให้เล็กลง'], items: ['การ์ดคนที่คุณอาจรู้จักเล็กลง เห็น 2-3 คนต่อหน้าจอ'] },\n      { v: '2.237.2',")
open(p,'w',encoding='utf-8').write(s)
