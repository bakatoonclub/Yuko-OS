"""v2.117.0 — วิดีโอขึ้น Cloudinary (ฟรี ไม่ต้องใช้บัตร): อัปโหลดเบื้องหลัง บีบเป็น 720p h264 ตอนส่งมอบ คนอื่นดูได้"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.116.1';", "const APP_VERSION = '2.117.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.117.0', date: '2026-12-20', items: ['วิดีโอที่โพสต์ขึ้นที่เก็บไฟล์ Cloudinary เบื้องหลัง (แสดงแถบเปอร์เซ็นต์) แล้วบีบเป็น 720p คมชัดไฟล์เล็กอัตโนมัติ — เพื่อนและคนอื่นดูวิดีโอของคุณได้แล้ว (ไฟล์ไม่เกิน 50 MB) • โพสต์ขึ้นฟีดทันทีไม่ต้องรอ • ข้อกำหนดเพิ่มข้อความเรื่องที่เก็บไฟล์'] },\n")
# CSP
rep("connect-src 'self' https://firebaseappcheck.googleapis.com", "connect-src 'self' https://api.cloudinary.com https://res.cloudinary.com https://firebaseappcheck.googleapis.com")
rep("img-src 'self' data: blob: https://*.googleusercontent.com", "media-src 'self' blob: data: https://res.cloudinary.com; img-src 'self' data: blob: https://res.cloudinary.com https://*.googleusercontent.com")
# terms
rep('8. ใครเห็นข้อมูลอะไร</div>', '8. ใครเห็นข้อมูลอะไร</div>\n          <p class="text-slate-300">ไฟล์วิดีโอที่คุณอัปโหลดจะถูกเก็บและบีบอัดโดยผู้ให้บริการที่เก็บไฟล์ภายนอก (Cloudinary) และแสดงตามความเป็นส่วนตัวของโพสต์นั้น เมื่อลบโพสต์ ลิงก์จะถูกเอาออกจากแอป แต่ไฟล์อาจค้างอยู่ที่ผู้ให้บริการระยะหนึ่ง หากต้องการให้ลบไฟล์ ติดต่อทีมงานผ่านปุ่มเสนอ/แจ้งปัญหา</p>')
# uploader module + hook
rep("    // v2.116.1 เก็บวิดีโอในเครื่อง (IndexedDB) กัน blob: URL หมดอายุ\n", r"""    // v2.117.0 อัปโหลดวิดีโอขึ้น Cloudinary (unsigned preset)
    const CLD_CLOUD = 'v2kacv7m', CLD_PRESET = 'yuko_unsigned', CLD_MAX = 50 * 1048576;
    function cldUrl(publicId) { return `https://res.cloudinary.com/${CLD_CLOUD}/video/upload/vc_h264,ac_aac,q_auto:good,w_720,c_limit/${publicId}.mp4`; }
    function cldPill(txt) {
      let el = document.getElementById('vidUpPill');
      if (!txt) { el && el.remove(); return; }
      if (!el) { el = document.createElement('div'); el.id = 'vidUpPill'; el.className = 'fixed left-1/2 -translate-x-1/2 z-[9450] px-4 py-2 rounded-full bg-[#0866FF] text-white text-xs font-bold shadow-2xl'; el.style.top = 'max(env(safe-area-inset-top),12px)'; document.body.appendChild(el); }
      el.textContent = txt;
    }
    async function cldPublishVideo(postId, blob) {
      try {
        const C = window.YukoCloud; if (!(C && C.ready && C.user)) return;
        if (blob.size > CLD_MAX) { showToast('วิดีโอใหญ่กว่า 50 MB — เก็บในเครื่องอย่างเดียว ไม่ขึ้น Cloud ค่ะ', 'warn'); return; }
        cldPill('⬆️ กำลังอัปโหลดวิดีโอ 0%');
        const pid = await new Promise((resolve, reject) => {
          const fd = new FormData(); fd.append('file', blob, 'v'); fd.append('upload_preset', CLD_PRESET);
          const x = new XMLHttpRequest(); x.open('POST', `https://api.cloudinary.com/v1_1/${CLD_CLOUD}/video/upload`);
          x.upload.onprogress = (e) => { if (e.lengthComputable) cldPill('⬆️ กำลังอัปโหลดวิดีโอ ' + Math.round(e.loaded / e.total * 100) + '%'); };
          x.onload = () => { try { const j = JSON.parse(x.responseText); if (x.status >= 200 && x.status < 300 && j.public_id) resolve(j.public_id); else reject(new Error((j.error && j.error.message) || ('HTTP ' + x.status))); } catch (e) { reject(e); } };
          x.onerror = () => reject(new Error('เครือข่ายขัดข้อง')); x.send(fd);
        });
        const url = cldUrl(pid);
        cldPill('⚙️ กำลังบีบอัดวิดีโอ...');
        let ok = false;
        for (let i = 0; i < 30 && !ok; i++) { try { const r = await fetch(url, { headers: { Range: 'bytes=0-1' } }); if (r.status === 200 || r.status === 206) ok = true; } catch (e) {} if (!ok) await new Promise(r => setTimeout(r, 3000)); }
        const p = (state.feedPosts || []).find(x => x.id === postId);
        if (p && p.media) { p.media.vurl = url; p.media.src = url; saveState(); try { renderFeedPosts(); renderMyTimelinePosts(); } catch (e) {} }
        cldPill(''); showToast(ok ? 'วิดีโอขึ้น Cloud แล้ว เพื่อนดูได้แล้วค่ะ ✅' : 'วิดีโอกำลังประมวลผล อีกสักครู่เพื่อนจะเห็นค่ะ', ok ? 'success' : 'info');
      } catch (e) { cldPill(''); showToast('อัปโหลดวิดีโอขึ้น Cloud ไม่สำเร็จ (' + (e && e.message ? e.message : '') + ') — ยังดูได้ในเครื่องนี้ค่ะ', 'warn'); }
    }
    // v2.116.1 เก็บวิดีโอในเครื่อง (IndexedDB) กัน blob: URL หมดอายุ
""")
rep("state.feedPosts[0].media.idbKey = postId; vidSave(postId, mediaSnap.blob); }\n", "state.feedPosts[0].media.idbKey = postId; vidSave(postId, mediaSnap.blob); cldPublishVideo(postId, mediaSnap.blob); }\n")
# mirror
rep("            const sig = [priv, p.text, p.location, p.tag, priv === 'friends' ? friendUids.length : 0, img.length].join('|');",
    "            const vurl = (p.media && p.media.type === 'video' && /^https:\\/\\/res\\.cloudinary\\.com\\/v2kacv7m\\/video\\/upload\\//.test(String(p.media.vurl || ''))) ? p.media.vurl : '';\n            const sig = [priv, p.text, p.location, p.tag, priv === 'friends' ? friendUids.length : 0, img.length, vurl].join('|');")
rep("mtype: p.media ? String(p.media.type || '') : '', msrc: img };", "mtype: p.media ? String(p.media.type || '') : '', msrc: img, vurl };")
# import
rep("        const media = safeSrc(m.msrc) ? { type: 'image', src: safeSrc(m.msrc) } : null;\n        if (!p) {",
    "        const __vu = (typeof m.vurl === 'string' && /^https:\\/\\/res\\.cloudinary\\.com\\/v2kacv7m\\/video\\/upload\\/[A-Za-z0-9_,:.\\/-]+$/.test(m.vurl)) ? m.vurl : '';\n        const media = __vu ? { type: 'video', src: __vu, vurl: __vu } : (safeSrc(m.msrc) ? { type: 'image', src: safeSrc(m.msrc) } : null);\n        if (!p) {")
open(path, 'w', encoding='utf-8').write(s)
