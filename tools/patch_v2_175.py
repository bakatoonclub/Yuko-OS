import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.174.0';","const APP_VERSION = '2.175.0';")
rep('                  <option value="มีม">😂 มีม</option>\n                </select>','                  <option value="มีม">😂 มีม</option>\n                  <option value="ขายของ">🛒 ขายของ</option>\n                </select>')
rep('''            <button type="button" data-feed-filter="live" class="feed-filter-btn''','''            <button type="button" data-feed-filter="sale" class="feed-filter-btn px-3 py-1.5 rounded-full text-[11px] font-semibold bg-slate-900/80 border border-slate-800 text-slate-300 shrink-0 transition">🛒 ขายของ</button>
            <button type="button" data-feed-filter="live" class="feed-filter-btn''')
rep("        if (activeFeedFilter === 'live') return","        if (activeFeedFilter === 'sale') return p.tag === 'ขายของ';\n        if (activeFeedFilter === 'live') return")
rep("${timeStr} • ${escapeHtml(p.tag || 'ทั่วไป')}</div>","${timeStr} • ${p.tag === 'ขายของ' ? '<span class=\"px-2 py-0.5 rounded-full bg-amber-400 text-slate-900 font-extrabold\">🛒 ขายของ</span>' : escapeHtml(p.tag || 'ทั่วไป')}</div>")
a="    const APP_CHANGELOG = [\n"
s=s.replace(a,a+"      { v: '2.175.0', date: '2026-12-20', pub: ['โพสต์ขายของ: เลือกแท็ก 🛒 ขายของ ตอนโพสต์ได้เลย (โพสต์ปกติ ไม่ต้องเข้าตลาดแยก)', 'ฟีดมีปุ่มกรอง 🛒 ขายของ ดูเฉพาะโพสต์ขายของ'], items: ['tag ขายของ + filter sale + ป้ายเหลืองบนโพสต์'] },\n")
open(p,'w',encoding='utf-8').write(s)
