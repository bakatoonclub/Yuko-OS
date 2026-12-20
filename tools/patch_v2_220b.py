p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
# 1) compact ไม่ลบรูปในหน่วยความจำอีก
rep("        if (i >= 15 && p.media) { p.media = null; p.mediaPruned = true; }\n","        /* v2.220 ไม่ลบรูปของโพสต์เก่าทิ้งในหน่วยความจำอีก (เคยทำให้รูปหายเหลือแต่แคปชัน) */\n")
# 2) ตอนพื้นที่เต็ม เซฟสำเนาที่ตัดรูปโพสต์เก่า (ใน RAM ยังอยู่)
rep("compactStateForStorage(); localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); __ok = true;",
    "compactStateForStorage(); const __sl = __slimState(); __sl.feedPosts = (__sl.feedPosts || []).map((q, i) => (i >= 15 && q && q.media && !q.media.vurl) ? Object.assign({}, q, { media: null, mediaPruned: true }) : q); localStorage.setItem(STORAGE_KEY, JSON.stringify(__sl)); __ok = true;")
# 3) กู้รูปโพสต์ตัวเองที่ถูกตัดไปแล้วจากสำเนาบน Cloud ก่อนเขียนทับ
rep("            const docId = uid + '_' + p.id;\n            want.push(docId);\n            const priv = p.privacy || 'public';",
    "            const docId = uid + '_' + p.id;\n            want.push(docId);\n            if (p.mediaPruned && !p.media) { try { const sn = await C.db.collection('posts').doc(docId).get(); const dd = sn.exists ? sn.data() : null; if (dd) { const mi = Array.isArray(dd.mitems) ? dd.mitems.filter(x => typeof x === 'string') : []; if (dd.vurl) p.media = { type: 'video', src: dd.vurl, vurl: dd.vurl }; else if (mi.length > 1) p.media = { type: 'album', items: mi.map(src => ({ type: 'image', src, compressed: true })), count: mi.length, layout: 'grid' }; else if (dd.msrc) p.media = { type: 'image', src: dd.msrc }; if (p.media) { delete p.mediaPruned; p._cs = null; try { saveState(); renderFeedPosts(); } catch (e) {} } } } catch (e) {} if (!p.media) continue; }\n            const priv = p.privacy || 'public';")
rep("const APP_VERSION = '2.220.0';","const APP_VERSION = '2.220.1';")
rep("      { v: '2.220.0', date: '2026-12-20', how: [","      { v: '2.220.1', date: '2026-12-20', how: ['แก้รูปในฟีดที่เคยโพสต์หายเหลือแต่แคปชัน: เจอสาเหตุคือระบบประหยัดพื้นที่ลบรูปโพสต์เก่า (ลำดับที่ 16 ขึ้นไป) ทิ้งถาวร ตอนนี้ไม่ลบแล้ว', 'โพสต์ตัวเองที่รูปหายไปแล้ว ระบบกู้จากสำเนาบน Cloud ให้อัตโนมัติ (ถ้าเคยซิงก์ไว้)'], pub: ['แก้รูปโพสต์หาย'], items: ['compactStateForStorage', 'mirrorPosts recover'] },\n      { v: '2.220.0', date: '2026-12-20', how: [")
open(p,'w',encoding='utf-8').write(s)
