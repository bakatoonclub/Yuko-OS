p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)

# 1) image compression: decode once, encode via toBlob, screenshots-safe
a=s.index("    async function compressImageToMedia(file, maxDim = 1280, quality = 0.78, limit = 440000) {")
b=s.index("    // ---- Google Drive Folder Hierarchy")
new = r"""    // v2.209 บีบรูป: ถอดรหัสครั้งเดียว (createImageBitmap) + เข้ารหัสด้วย toBlob + รองรับสกรีนช็อตใหญ่/PNG โปร่งใส (iOS/Android)
    function rwWebpOk() { if (window.__rwWebp != null) return window.__rwWebp; try { const c = document.createElement('canvas'); c.width = c.height = 1; window.__rwWebp = c.toDataURL('image/webp').indexOf('data:image/webp') === 0; } catch (e) { window.__rwWebp = false; } return window.__rwWebp; }
    async function rwDecodeImg(file) {
      if (window.createImageBitmap) {
        try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) { try { return await createImageBitmap(file); } catch (e2) {} }
      }
      return await new Promise((res, rej) => {
        const u = URL.createObjectURL(file); const im = new Image();
        im.onload = () => { res(im); setTimeout(() => URL.revokeObjectURL(u), 4000); };
        im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('โหลดรูปไม่สำเร็จ (ไฟล์อาจเสียหรือเป็นชนิดที่เครื่องนี้เปิดไม่ได้)')); };
        im.src = u;
      });
    }
    function rwEncodeImg(src, w, h, mime, q) {
      return new Promise((resolve, reject) => {
        const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        const ctx = cv.getContext('2d'); if (!ctx) { reject(new Error('เครื่องนี้สร้างภาพไม่ได้ (หน่วยความจำไม่พอ)')); return; }
        if (mime === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); }
        try { ctx.imageSmoothingQuality = 'high'; } catch (e) {}
        ctx.drawImage(src, 0, 0, w, h);
        cv.toBlob(bl => { cv.width = cv.height = 0; if (bl) resolve(bl); else reject(new Error('บีบรูปไม่สำเร็จ')); }, mime, q);
      });
    }
    function rwBlobToUrl(bl) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(new Error('อ่านรูปไม่สำเร็จ')); r.readAsDataURL(bl); }); }
    async function compressImageToMedia(file, maxDim = 1280, quality = 0.78, limit = 440000) {
      try { window.__rwLastUp = { name: String(file && file.name || '').slice(0, 40), type: file && file.type || '', size: file && file.size || 0 }; } catch (e) {}
      const src = await rwDecodeImg(file);
      try {
        const sw = src.naturalWidth || src.width, sh = src.naturalHeight || src.height;
        if (!sw || !sh) throw new Error('รูปว่างเปล่า');
        const mime = rwWebpOk() ? 'image/webp' : 'image/jpeg';
        const lim = (maxDim <= 400) ? 200000 : limit;
        let dim = maxDim, q = quality, bl = null, w = sw, h = sh;
        for (let i = 0; i < 7; i++) {
          const r = Math.min(1, dim / Math.max(sw, sh)); w = Math.max(1, Math.round(sw * r)); h = Math.max(1, Math.round(sh * r));
          bl = await rwEncodeImg(src, w, h, mime, q);
          if (bl.size * 1.37 <= lim) break;
          dim = Math.max(Math.min(480, maxDim), Math.round(dim * 0.82)); q = Math.max(0.4, q - 0.07);
        }
        const dataUrl = await rwBlobToUrl(bl);
        return { dataUrl, blob: bl, mime: bl.type || mime, width: w, height: h, sizeBytes: bl.size };
      } finally { try { if (src.close) src.close(); } catch (e) {} }
    }

"""
s=s[:a]+new+s[b:]

# 2) chunked video upload (6MB chunks, retry per chunk, fallback to single)
rep("    function vidUploadOnce(blob, onp) {","""    async function vidUploadChunked(blob, onp) {
      const CH = 6 * 1024 * 1024, total = blob.size, id = 'rw' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); let pos = 0, last = null;
      let folder = ''; try { const u = window.YukoCloud && YukoCloud.user && YukoCloud.user.uid; if (u) folder = 'yuko/video/' + u; } catch (e) {}
      while (pos < total) {
        const end = Math.min(pos + CH, total), part = blob.slice(pos, end); let ok = false, err = null;
        for (let a = 0; a < 4 && !ok; a++) {
          try {
            last = await new Promise((res, rej) => {
              const fd = new FormData(); fd.append('file', part, 'v'); fd.append('upload_preset', CLD_PRESET); if (folder) fd.append('folder', folder);
              const x = new XMLHttpRequest(); x.open('POST', `https://api.cloudinary.com/v1_1/${CLD_CLOUD}/video/upload`); x.timeout = 3 * 60 * 1000;
              x.setRequestHeader('X-Unique-Upload-Id', id); x.setRequestHeader('Content-Range', `bytes ${pos}-${end - 1}/${total}`);
              x.upload.onprogress = (e) => { if (e.lengthComputable) onp(Math.min(99, Math.round((pos + e.loaded / e.total * (end - pos)) / total * 100))); };
              x.onload = () => { try { const j = JSON.parse(x.responseText); if (x.status >= 200 && x.status < 300) res(j); else { const er = new Error((j.error && j.error.message) || ('HTTP ' + x.status)); er.fatal = x.status >= 400 && x.status < 500; rej(er); } } catch (e) { rej(e); } };
              x.onerror = () => rej(new Error('เครือข่ายขัดข้อง')); x.ontimeout = () => rej(new Error('อัปโหลดนานเกินไป')); x.send(fd);
            });
            ok = true;
          } catch (e) { err = e; if (e && e.fatal) break; await new Promise(r => setTimeout(r, 1500 * (a + 1))); }
        }
        if (!ok) { if (err) err.firstChunk = (pos === 0); throw err || new Error('อัปโหลดไม่สำเร็จ'); }
        pos = end;
      }
      if (!last || !last.public_id) throw new Error('อัปโหลดไม่สมบูรณ์');
      onp(100); return last.public_id;
    }
    async function vidUploadOnce(blob, onp) {
      try { window.__rwLastUp = { name: 'video', type: blob.type || '', size: blob.size }; } catch (e) {}
      if (blob.size <= 10 * 1024 * 1024) return vidUploadSingle(blob, onp);
      try { return await vidUploadChunked(blob, onp); }
      catch (e) { if (e && e.firstChunk) return vidUploadSingle(blob, onp); throw e; }
    }
    function vidUploadSingle(blob, onp) {""")

# 3) error card: also for failure toasts, with file/log context
rep("        const text = ('[รายงานอัตโนมัติ] ' + cur.msg + '\\nหน้า: ' + cur.tab + ' ' + (location.hash || '') + '\\nstack: ' + cur.stack).slice(0, 1500);",
"""        let ex = ''; try { const lu = window.__rwLastUp; if (lu) ex += '\\nไฟล์ล่าสุด: ' + lu.type + ' ' + Math.round((lu.size || 0) / 1024) + 'KB ' + lu.name; const L = JSON.parse(localStorage.getItem('rw_err_log') || '[]').slice(-3); if (L.length) ex += '\\nlog: ' + JSON.stringify(L).slice(0, 400); const cn = navigator.connection; if (cn) ex += '\\nnet: ' + (cn.effectiveType || '') + ' ' + (cn.downlink || ''); ex += '\\nUA: ' + ua.slice(0, 120); } catch (e) {}
        const text = ('[รายงานอัตโนมัติ] ' + cur.msg + '\\nหน้า: ' + cur.tab + ' ' + (location.hash || '') + '\\nstack: ' + cur.stack + ex).slice(0, 1500);""")
rep("      window.rwErrCard = card;","""      window.rwErrCard = card;
      { const _st = window.showToast; if (typeof _st === 'function') window.showToast = function (m, t) { const r = _st.apply(this, arguments); try { if (t === 'warn' && /อัปโหลด|ไม่สำเร็จ|ล้มเหลว|ผิดพลาด|เครือข่าย/.test(String(m))) card('เจอปัญหาตอนใช้งาน', new Error(String(m))); } catch (e) {} return r; }; }""")

rep("const APP_VERSION = '2.208.0';","const APP_VERSION = '2.209.0';")
rep("      { v: '2.208.0',","      { v: '2.209.0', date: '2026-12-20', how: ['อัปโหลดรูปเร็วขึ้น/กินแรมน้อยลง: ถอดรหัสรูปครั้งเดียว เข้ารหัสครั้งเดียว รองรับสกรีนช็อตใหญ่และ PNG โปร่งใสทั้ง iOS และ Android', 'อัปโหลดวิดีโอใหญ่ >10MB แบ่งส่งทีละ 6MB ถ้าหลุดส่งต่อเฉพาะก้อนที่พัง ไม่ต้องเริ่มใหม่ทั้งคลิป', 'เมื่อเกิดข้อผิดพลาดหรืออัปโหลดไม่สำเร็จ จะมีการ์ดเด้งขึ้นให้กดส่งรายงานเข้าคลังรายงานของแอดมินทันที (แนบชนิด/ขนาดไฟล์ เครือข่าย และ log ล่าสุด)'], pub: ['อัปโหลดรูป/คลิปเสถียรและเร็วขึ้น และแจ้งปัญหาถึงทีมงานได้ในปุ่มเดียว'], items: ['compressImageToMedia (rwDecodeImg/rwEncodeImg)', 'vidUploadChunked + fallback vidUploadSingle', 'showToast warn → rwErrCard'] },\n      { v: '2.208.0',")
open(p,'w',encoding='utf-8').write(s)
