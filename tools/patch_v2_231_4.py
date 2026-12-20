p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
# 1) importer: keep video placeholder when owner's clip isn't on cloud yet
rep("const media = __vu ? { type: 'video', src: __vu, vurl: __vu } : (__mi.length > 1",
    "const media = __vu ? { type: 'video', src: __vu, vurl: __vu } : (m.mtype === 'video' ? { type: 'video', src: '', pendingVideo: true } : __mi.length > 1")
rep("layout: 'grid' } : (safeSrc(m.msrc) ? { type: 'image', src: safeSrc(m.msrc) } : null));\n        if (!p) {",
    "layout: 'grid' } : (safeSrc(m.msrc) ? { type: 'image', src: safeSrc(m.msrc) } : null)));\n        if (!p) {")
# 2) renderer: friendly placeholder + error fallback
old="${p.media.src ? `<video src=\"${p.media.src}\" controls playsinline class=\"w-full max-h-80 object-contain\"></video>` : `<a href=\"${driveUrl}\""
assert s.count(old)==1
new="${p.media.src ? `<video src=\"${p.media.src}\" controls playsinline preload=\"metadata\" class=\"w-full max-h-80 object-contain\" onerror=\"this.outerHTML='<div style=&quot;padding:18px;text-align:center;font-size:12px;color:#cbd5e1&quot;>🎬 โหลดคลิปไม่สำเร็จ ลองรีเฟรชหน้านี้อีกครั้ง</div>'\"></video>` : (p.media.pendingVideo ? `<div style=\"padding:22px 14px;text-align:center;font-size:12px;color:#cbd5e1\">🎬 คลิปนี้เจ้าของกำลังอัปโหลดขึ้น Cloud<br><span style=\"color:#94a3b8\">รอสักครู่แล้วรีเฟรช คลิปจะเล่นได้</span></div>` : `<a href=\"${driveUrl}\""
s=s.replace(old,new)
old2="▶ เปิดดูวิดีโอจาก Google Drive</a>`}</div>${driveTag}`;"
assert s.count(old2)==1
s=s.replace(old2,"▶ เปิดดูวิดีโอจาก Google Drive</a>`)}</div>${driveTag}`;")
rep("const APP_VERSION = '2.231.3';","const APP_VERSION = '2.231.4';")
rep("      { v: '2.231.3',","      { v: '2.231.4', date: '2026-12-20', how: ['คลิปวิดีโอของคนอื่น: ถ้าเจ้าของยังอัปโหลดขึ้น Cloud ไม่เสร็จ จะขึ้นกล่องบอกสถานะแทนที่จะว่างเปล่า และพอเสร็จจะกลายเป็นคลิปที่เล่นได้เอง; ถ้าโหลดคลิปไม่ได้ขึ้นข้อความให้รีเฟรช'], pub: ['แก้คลิปวิดีโอที่เพื่อนมองไม่เห็นในโพสต์'], items: ['importPostDoc', 'video render'] },\n      { v: '2.231.3',")
open(p,'w',encoding='utf-8').write(s)
