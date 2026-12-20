p='index.html'; s=open(p,encoding='utf-8').read()
src=open('tools/species_data.js',encoding='utf-8').read()
a=src.index('const SPECIES_SRC = ['); b=src.index('];',a)+2
arr=src[a:b]
def rep(x,y):
    global s
    assert s.count(x)==1,(s.count(x),x[:70]); s=s.replace(x,y)
gen = "      /* v2.269 สายพันธุ์ต่างโลก 30 ตัว (ข้อมูลจาก tools/species_data.js) */\n      " + arr.replace('\n','\n      ') + r"""
      const SPR = ['ฟรี', 'สามัญ', 'หายาก', 'มหากาพย์', 'ตำนาน'], SPC = ['#94a3b8', '#86efac', '#38bdf8', '#a855f7', '#f59e0b'];
      SPECIES_SRC.forEach(function (r) { const st = { atk: r[12][0], def: r[12][1], cha: r[12][2], luk: r[12][3] }; MK.chr.push({ id: r[0], ic: r[1], n: r[2], hue: r[3] - 200, sat: r[4], br: r[5], col: r[6], p: r[9], sp: 1, rar: r[10], diff: r[11], st: st, story: r[13], skill: r[14], tip: r[15], d: Object.keys(st).filter(function (k) { return st[k]; }).map(function (k) { return { atk: '⚔️', def: '🛡️', cha: '💖', luk: '🍀' }[k] + '+' + st[k]; }).join(' ') + ' • ' + '★'.repeat(r[11]) }); });
"""
rep("      /* v2.267 ไอเท็มพรีเมียม 100 ชิ้น", gen+"      /* v2.267 ไอเท็มพรีเมียม 100 ชิ้น")
rep("if (!S || !S.eq) return t; Object.keys(S.eq)", "if (!S || !S.eq) return t; { const sk = MK_ALL[S.skin]; if (sk && sk.st) Object.keys(sk.st).forEach(function (a) { t[a] += sk.st[a]; }); } Object.keys(S.eq)")
rep("        mkInit(); let h = '', i = 0;\n", "        mkInit(); let h = '', i = 0; MK.chr.forEach(function (c) { if (!c.p && S.owned.indexOf(c.id) < 0) S.owned.push(c.id); });\n")
old_chr = "h += '<div class=\"mks\">เลือกตัวละครน้อง (เลือกครั้งแรกฟรี + เปลี่ยนใหม่ได้ฟรีอีก 1 ครั้ง หลังจากนั้น 200 RW)</div><div class=\"mkg\">' + MK.chr.map(function (it) {"
new_chr = "const chrBtn = function (it) { const own = S.owned.indexOf(it.id) >= 0; return cell(it, own ? '<button type=\"button\" class=\"' + (S.skin === it.id ? 'o' : 'g') + '\" data-mk=\"skin\" data-id=\"' + it.id + '\">' + (S.skin === it.id ? '✓ ใช้อยู่' : 'เลือกตัวนี้') + '</button>' : '<button type=\"button\" data-mk=\"buy\" data-id=\"' + it.id + '\"><span class=\"rwc\">RW</span> ' + it.p + '</button>'); };\n          [4, 3, 2, 1, 0].forEach(function (rr) { const arr = MK.chr.filter(function (it) { return it.sp && it.rar === rr; }); if (arr.length) h += '<div class=\"mks\" style=\"color:' + SPC[rr] + '\">🌍 สายพันธุ์ต่างโลก • ' + SPR[rr] + ' (' + arr.length + ') — แตะรูปเพื่ออ่านประวัติและวิธีเลี้ยง</div><div class=\"mkg\">' + arr.map(chrBtn).join('') + '</div>'; });\n          h += '<div class=\"mks\">เลือกตัวละครน้อง (เลือกครั้งแรกฟรี + เปลี่ยนใหม่ได้ฟรีอีก 1 ครั้ง หลังจากนั้น 200 RW)</div><div class=\"mkg\">' + MK.chr.filter(function (it) { return !it.sp; }).map(function (it) {"
rep(old_chr, new_chr)
# preview: story block for species
rep("        document.body.appendChild(w); requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.add('on'); }); });\n        const r = w.querySelector('.pvr');",
    "        if (it.sp) { const pb = w.querySelector('.pvb'); const ib = document.createElement('div'); ib.style.cssText = 'text-align:left;font-size:12.5px;line-height:1.55;margin:8px 0;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid ' + SPC[it.rar]; ib.innerHTML = '<div style=\"font-weight:800;color:' + SPC[it.rar] + '\">' + SPR[it.rar] + ' • ความยากในการเลี้ยง ' + '★'.repeat(it.diff) + '☆'.repeat(5 - it.diff) + '</div><div style=\"margin-top:6px\">📜 ' + escapeHtml(it.story) + '</div><div style=\"margin-top:5px\">✨ <b>ความสามารถ:</b> ' + escapeHtml(it.skill) + '</div><div style=\"margin-top:5px\">🍼 <b>วิธีเลี้ยง:</b> ' + escapeHtml(it.tip) + '</div><div style=\"margin-top:5px;color:#a5b4fc\">สเตตัสติดตัว: ' + it.d.split(' • ')[0] + '</div>'; if (pb) pb.parentNode.insertBefore(ib, pb); }\n        document.body.appendChild(w); requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.add('on'); }); });\n        const r = w.querySelector('.pvr');")
# species emblem on pet (main + profile)
rep("let h = ''; ['back', 'body', 'face', 'head'].forEach(function (sl) { const it = MK_ALL[S.eq[sl]]; if (!it) return; h += '<span style=\"' + pos[sl]",
    "let h = ''; { const sk0 = MK_ALL[S.skin]; if (sk0 && sk0.sp) h += '<span style=\"top:-6px;left:74%;font-size:20px;filter:drop-shadow(0 0 6px ' + sk0.col + ')\">' + sk0.ic + '</span>'; } ['back', 'body', 'face', 'head'].forEach(function (sl) { const it = MK_ALL[S.eq[sl]]; if (!it) return; h += '<span style=\"' + pos[sl]")
rep("let h = ''; ['back', 'body', 'face', 'head'].forEach(function (sl) { const it = MK_ALL[S.eq[sl]]; if (!it) return; h += '<span style=\"position:absolute;line-height:1;'",
    "let h = ''; { const sk0 = MK_ALL[S.skin]; if (sk0 && sk0.sp) h += '<span style=\"position:absolute;line-height:1;top:-6px;left:74%;font-size:20px;filter:drop-shadow(0 0 6px ' + sk0.col + ')\">' + sk0.ic + '</span>'; } ['back', 'body', 'face', 'head'].forEach(function (sl) { const it = MK_ALL[S.eq[sl]]; if (!it) return; h += '<span style=\"position:absolute;line-height:1;'")
s=s.replace("const APP_VERSION = '2.268.0';","const APP_VERSION = '2.269.0';")
k="      { v: '2.268.0',"; assert s.count(k)==1
s=s.replace(k,"      { v: '2.269.0', date: '2026-12-20', how: ['ตลาด › ตัวละคร: เพิ่มสายพันธุ์ต่างโลก 30 ตัว เช่น สไลม์ กระต่ายจันทรา นกฮูก หมาป่า จิ้งจอกเก้าหาง ไดโนเสาร์หลายพันธุ์ มังกรน้ำแข็ง กริฟฟิน ยูนิคอร์น ฟีนิกซ์ แบ่งความหายาก ฟรี ถึง ตำนาน', 'แตะรูปเพื่ออ่านประวัติ ความสามารถ วิธีเลี้ยง และความยาก แต่ละสายพันธุ์มีสเตตัสติดตัว'], pub: ['เพิ่มสายพันธุ์น้องต่างโลก 30 ตัว'], items: ['เพิ่มสายพันธุ์น้องต่างโลก 30 ตัว พร้อมประวัติ ความสามารถ และสเตตัสติดตัว'] },\n"+k)
open(p,'w',encoding='utf-8').write(s)
print('ok')
