p='index.html'; s=open(p,encoding='utf-8').read()
i=s.index("    async function rwDecodeImg(file) {"); j=s.index("    function rwEncodeImg(")
new='''    async function rwDecodeImg(file) {
      /* v2.271.3: ถอดรหัสรูปแบบหลายชั้น (Android ไฟล์จาก Google Photos/คลาวด์/ไฟล์ชั่วคราว อ่านตรงๆ ไม่ได้บางเครื่อง) */
      const viaImg = function (blobOrUrl) {
        return new Promise(function (res, rej) {
          const isUrl = typeof blobOrUrl === 'string'; const u = isUrl ? blobOrUrl : URL.createObjectURL(blobOrUrl); const im = new Image();
          im.onload = function () { res(im); if (!isUrl) setTimeout(function () { URL.revokeObjectURL(u); }, 4000); };
          im.onerror = function () { if (!isUrl) URL.revokeObjectURL(u); rej(new Error('img')); };
          im.src = u;
        });
      };
      const bmp = async function (b) { if (!window.createImageBitmap) throw new Error('nb'); try { return await createImageBitmap(b, { imageOrientation: 'from-image' }); } catch (e) { return await createImageBitmap(b); } };
      try { return await bmp(file); } catch (e1) {}
      try { return await viaImg(file); } catch (e2) {}
      let buf = null;
      try { buf = await (file.arrayBuffer ? file.arrayBuffer() : new Promise(function (res, rej) { const r = new FileReader(); r.onload = function () { res(r.result); }; r.onerror = function () { rej(new Error('rd')); }; r.readAsArrayBuffer(file); })); } catch (e3) {}
      if (buf && buf.byteLength) {
        const types = [file.type, 'image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/gif'].filter(function (t, k, a) { return t && a.indexOf(t) === k; });
        for (let k = 0; k < types.length; k++) { const nb = new Blob([buf], { type: types[k] }); try { return await bmp(nb); } catch (e4) {} try { return await viaImg(nb); } catch (e5) {} }
        try { const du = await rwBlobToUrl(new Blob([buf], { type: file.type || 'image/jpeg' })); return await viaImg(du); } catch (e6) {}
        throw new Error('เครื่องนี้เปิดรูปชนิดนี้ไม่ได้ ลองเลือกรูปอื่น หรือบันทึกเป็น JPG/PNG ก่อนค่ะ');
      }
      throw new Error('อ่านไฟล์รูปไม่ได้ (อาจเป็นรูปที่ยังไม่ดาวน์โหลดจาก Google Photos) ลองบันทึกรูปลงเครื่องก่อนแล้วเลือกใหม่นะคะ');
    }
'''
s=s[:i]+new+s[j:]
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("const APP_VERSION = '2.271.2';","const APP_VERSION = '2.271.3';")
rep("      { v: '2.271.2', date: '2026-12-20',","      { v: '2.271.3', date: '2026-12-20', how: ['แก้อัปโหลดรูปโปรไฟล์/รูปโพสต์บน Android ที่ขึ้น โหลดรูปไม่สำเร็จ: ถอดรหัสรูปหลายวิธีและบอกสาเหตุชัดขึ้น'], pub: ['แก้อัปโหลดรูปไม่ได้บน Android'], items: ['แก้บั๊กอัปโหลดรูปบน Android บางเครื่องที่ขึ้นโหลดรูปไม่สำเร็จ'] },\n      { v: '2.271.2', date: '2026-12-20',")
open(p,'w',encoding='utf-8').write(s)
