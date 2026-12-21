p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.290.0';","const APP_VERSION = '2.291.0';")
rep("    const APP_CHANGELOG = [\n","    const APP_CHANGELOG = [\n      { v: '2.291.0', date: '2026-12-21', how: ['โพสต์/Story วิดีโอที่ยังอัปโหลดไม่เสร็จ จะไม่แสดงให้คนอื่นเห็นเลย (เห็นเฉพาะเจ้าของพร้อมแถบสถานะ) พออัปโหลดเสร็จค่อยขึ้นพร้อมกัน — ไม่มีโพสต์วิดีโอว่าง/Story ว่างให้เพื่อนงงอีก', 'พับจอ/สลับแอป/ปัดแอปทิ้งแล้วกลับมา: อัปโหลดต่อให้อัตโนมัติทันที (ต่อจากชิ้นที่ค้าง ไม่เริ่มใหม่) • ถ้าเครือข่ายค้างเงียบจะสะดุดแล้วลองใหม่เอง • ทำคิวต่อทีละคลิปจนครบ'], pub: ['วิดีโอที่ยังอัปโหลดไม่เสร็จไม่โชว์ให้คนอื่น และอัปโหลดต่ออัตโนมัติเมื่อกลับเข้าแอป'], items: ['ซ่อนโพสต์/Story ที่ยังอัปโหลดไม่เสร็จ + อัปโหลดต่อหลังพับจอ/ปัดทิ้ง'] },\n")
# 1 mirrorPosts: skip unfinished video posts (and drop earlier pending doc)
rep("            const docId = uid + '_' + p.id;\n            want.push(docId);\n","            const docId = uid + '_' + p.id;\n            if (p.media && p.media.type === 'video' && !p.mediaPruned && !/^https:\\/\\/res\\.cloudinary\\.com\\/v2kacv7m\\/video\\/upload\\//.test(String(p.media.vurl || ''))) continue; /* v2.291 วิดีโอยังอัปไม่เสร็จ: ยังไม่ส่งให้คนอื่น */\n            want.push(docId);\n")
# 2 importPostDoc: ignore pending video docs
rep("        const __mi = Array.isArray(m.mitems) ? m.mitems.slice(0, 4)","        if (m.mtype === 'video' && !__vu) { state.feedPosts = state.feedPosts.filter(x => !(x.id === d.id && x.cloud)); return false; } /* v2.291 ยังอัปโหลดไม่เสร็จ: ไม่แสดง */\n        const __mi = Array.isArray(m.mitems) ? m.mitems.slice(0, 4)")
# 3 importStoryDoc
rep("        let ov = []; try { ov = JSON.parse(m.ov || '[]'); } catch (e) {}\n        state.stories.push({ id: d.id, cloud: true,","        if (m.mtype === 'video' && !/^https:\\/\\/res\\.cloudinary\\.com\\/v2kacv7m\\/video\\/upload\\//.test(m.vurl || '')) return false; /* v2.291 Story วิดีโอยังไม่เสร็จ: ไม่แสดง */\n        let ov = []; try { ov = JSON.parse(m.ov || '[]'); } catch (e) {}\n        state.stories.push({ id: d.id, cloud: true,")
# 4 abort handlers
rep("x.onerror = () => rej(new Error('เครือข่ายขัดข้อง')); x.ontimeout = () => rej(new Error('อัปโหลดนานเกินไป')); x.send(fd);\n            });\n            ok = true;","x.onerror = () => rej(new Error('เครือข่ายขัดข้อง')); x.onabort = () => rej(new Error('เครือข่ายขัดข้อง')); x.ontimeout = () => rej(new Error('อัปโหลดนานเกินไป')); window.__rwUpX = x; x.send(fd);\n            });\n            ok = true;")
rep("x.onerror = () => reject(new Error('เครือข่ายขัดข้อง')); x.ontimeout = () => reject(new Error('อัปโหลดนานเกินไป')); x.send(fd);\n      });\n    }\n    async function cldPublishVideo","x.onerror = () => reject(new Error('เครือข่ายขัดข้อง')); x.onabort = () => reject(new Error('เครือข่ายขัดข้อง')); x.ontimeout = () => reject(new Error('อัปโหลดนานเกินไป')); window.__rwUpX = x; x.send(fd);\n      });\n    }\n    async function cldPublishVideo")
# 5 resume triggers
rep("      finally { __vidUp.delete(postId); }\n    }\n    // v2.164 กู้การอัปโหลดคลิปที่ค้าง","      finally { __vidUp.delete(postId); setTimeout(() => { try { resumeVideoUploads(); } catch (e) {} }, 1500); }\n    }\n    // v2.164 กู้การอัปโหลดคลิปที่ค้าง")
rep("    window.resumeVideoUploads = resumeVideoUploads;\n","""    window.resumeVideoUploads = resumeVideoUploads;
    /* v2.291 กลับเข้าแอป/พับจอแล้วเปิดใหม่: เช็กงานอัปโหลดค้างทันที • ถ้าเครือข่ายเงียบเกิน 40 วิ ให้ตัดแล้วลองใหม่ (ต่อจากชิ้นที่ค้าง) */
    function rwUpWake() {
      try {
        if (document.visibilityState !== 'visible') return;
        const stalled = (__vidUp.size || window.__rwUpBusy) && Date.now() - (window.__rwUpBeat || 0) > 40000;
        if (stalled && window.__rwUpX) { try { window.__rwUpX.abort(); } catch (e) {} }
        setTimeout(() => { try { resumeVideoUploads(); } catch (e) {} try { resumeStoryUploads(); } catch (e) {} }, 800);
      } catch (e) {}
    }
    document.addEventListener('visibilitychange', rwUpWake); window.addEventListener('pageshow', rwUpWake); window.addEventListener('focus', rwUpWake);
    setTimeout(() => { try { resumeVideoUploads(); resumeStoryUploads(); } catch (e) {} }, 3500);
    /* ล้างโพสต์วิดีโอค้างสถานะ "รออัปโหลด" ของคนอื่นที่เคยรับมาก่อน (เวอร์ชันเก่า) */
    function rwPurgePendingVideos() { try { const n = (state.feedPosts || []).length; state.feedPosts = (state.feedPosts || []).filter(x => !(x && x.cloud && x.media && x.media.pendingVideo && !x.media.vurl)); if (state.feedPosts.length !== n) { saveState(); try { renderFeedPosts(); } catch (e) {} } } catch (e) {} }
    setTimeout(rwPurgePendingVideos, 4000); window.addEventListener('yukocloud:auth', () => setTimeout(rwPurgePendingVideos, 3000));
""")
open(p,'w',encoding='utf-8').write(s)
