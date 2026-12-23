/* v2.625 เพดานขนาดไฟล์จุดเดียวทั้งแอป: รูป 5MB วิดีโอ 30MB เสียง 20MB (แก้ที่ CAP) • ดักทุกช่องเลือกไฟล์ก่อนถึงตัวรับของฟีเจอร์นั้น
   รูปใหญ่กว่าเพดาน = ย่อในเครื่องให้เองแล้วส่งต่อ (ด้านยาว 2560 คุณภาพ .86 → ลดลงจนไม่เกิน) • GIF/วิดีโอ/เสียงใหญ่เกิน = บอกขนาดจริงและทางแก้ • ใช้ตรงๆ: rwCap.ok(file) */
(function () {
  if (window.rwCap) return; var MB = 1048576, CAP = { image: 5, video: 30, audio: 20 }, TH = { image: 'รูป', video: 'คลิป', audio: 'เสียง' };
  function kind(f) { var t = String(f.type || ''), n = String(f.name || ''); return /^image\//.test(t) || /\.(jpe?g|png|webp|heic|heif|gif|avif)$/i.test(n) ? 'image' : /^video\//.test(t) || /\.(mp4|mov|webm|mkv|avi|m4v)$/i.test(n) ? 'video' : /^audio\//.test(t) || /\.(mp3|m4a|wav|ogg|aac|flac|opus)$/i.test(n) ? 'audio' : ''; }
  function over(f) { var k = kind(f); return k && f.size > CAP[k] * MB ? k : ''; }
  function say(f, k) { showToast(TH[k] + 'นี้ ' + (f.size / MB).toFixed(1) + ' MB เกิน ' + CAP[k] + ' MB ' + (k === 'video' ? 'ตัดให้สั้นลงหรือลดความละเอียดก่อน' : k === 'audio' ? 'แปลงเป็น MP3 หรือ M4A ก่อน' : 'ย่อรูปก่อน'), 'warn'); }
  async function shrink(f) {
    if (/gif$/i.test(f.type) || /\.gif$/i.test(f.name || '') || !window.createImageBitmap) return null; var bm; try { bm = await createImageBitmap(f, { imageOrientation: 'from-image' }); } catch (e) { return null; }
    var side = 2560, q = .86, out = null; for (var i = 0; i < 5; i++) { var k = Math.min(1, side / Math.max(bm.width, bm.height)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(bm.width * k)); c.height = Math.max(1, Math.round(bm.height * k)); var x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(bm, 0, 0, c.width, c.height); var png = /png|webp/i.test(f.type) && i < 1, ty = png ? 'image/webp' : 'image/jpeg'; out = await new Promise(function (r) { c.toBlob(r, ty, q); }); c.width = c.height = 0; if (out && out.size <= CAP.image * MB) break; side = Math.round(side * .8); q -= .06; }
    if (bm.close) bm.close(); return out && out.size <= CAP.image * MB ? new File([out], String(f.name || 'photo').replace(/\.\w+$/, '') + (out.type === 'image/webp' ? '.webp' : '.jpg'), { type: out.type, lastModified: f.lastModified }) : null;
  }
  document.addEventListener('change', function (e) {
    var i = e.target; if (!i || i.type !== 'file' || i.__cap || !i.files || !i.files.length || i.closest('[data-nocap]')) return; var L = [].slice.call(i.files), bad = L.filter(over); if (!bad.length) return; e.stopImmediatePropagation(); e.preventDefault();
    (async function () {
      var keep = [], fixed = 0; for (var n = 0; n < L.length; n++) { var f = L[n], k = over(f); if (!k) { keep.push(f); continue; } var s = null; if (k === 'image') { if (!fixed) showToast('กำลังย่อรูปให้พอดี', 'info'); s = await shrink(f); } if (s) { keep.push(s); fixed++; } else say(f, k); }
      try { var dt = new DataTransfer(); keep.forEach(function (f) { dt.items.add(f); }); i.files = dt.files; } catch (x) { i.value = ''; return; } if (!keep.length) { i.value = ''; return; } i.__cap = 1; try { i.dispatchEvent(new Event('change', { bubbles: true })); } finally { i.__cap = 0; }
    })();
  }, true);
  window.rwCap = { CAP: CAP, ok: function (f) { var k = over(f); if (k) say(f, k); return !k; }, over: over, shrink: shrink };
})();
