"""v2.90.0 — จัดตำแหน่ง/ซูมรูปโปรไฟล์และรูปปกก่อนบันทึก (ลาก + ถ่างนิ้ว/สไลเดอร์/ล้อเมาส์) — python3 tools/patch_v2_90.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)

rep("""    setInterval(feedAutoRefreshTick, 60000);
""", r"""    setInterval(feedAutoRefreshTick, 60000);

    // v2.90.0 ตัวจัดตำแหน่ง/ซูมรูป — ดักไฟล์จากช่องอัปโหลดรูปโปรไฟล์/รูปปก แล้วส่งรูปที่ครอปแล้วให้ตัวจัดการเดิมทำงานต่อ (บีบอัด/ซิงก์ Cloud เหมือนเดิม)
    const CROP_INPUTS = { pmAvatarInput: 'avatar', setUserAvatarInput: 'avatar', pfAvatarInput: 'avatar', frAvatarFile: 'avatar', pfCoverInput: 'cover' };
    const CROP_SPEC = { avatar: { ratio: 1, w: 720, h: 720, title: 'จัดตำแหน่งรูปโปรไฟล์' }, cover: { ratio: 2.5, w: 1500, h: 600, title: 'จัดตำแหน่งรูปปก' } };
    function openImageCropper(file, kind) {
      return new Promise((resolve) => {
        const spec = CROP_SPEC[kind] || CROP_SPEC.avatar;
        const url = URL.createObjectURL(file);
        const wrap = document.createElement('div');
        wrap.id = 'imgCropModal';
        wrap.className = 'fixed inset-0 z-[9900] bg-black flex flex-col items-center justify-center p-4 select-none';
        wrap.innerHTML = `<div class="w-full max-w-xl flex items-center justify-between mb-3">
            <button type="button" data-crop="cancel" class="px-3 py-2 rounded-xl text-slate-200 text-sm font-semibold hover:bg-white/10">ยกเลิก</button>
            <div class="text-white font-bold text-[15px]">${spec.title}</div>
            <button type="button" data-crop="ok" class="px-4 py-2 rounded-xl bg-[#0866FF] text-white text-sm font-bold">บันทึก</button>
          </div>
          <div id="cropFrame" class="relative w-full max-w-xl overflow-hidden bg-slate-900 touch-none ${kind === 'avatar' ? 'max-w-[min(80vw,420px)]' : ''}" style="aspect-ratio:${spec.ratio};cursor:grab">
            <img id="cropImg" alt="" draggable="false" class="absolute left-0 top-0 max-w-none origin-top-left pointer-events-none" />
            ${kind === 'avatar' ? '<div class="absolute inset-0 pointer-events-none rounded-full" style="box-shadow:0 0 0 9999px rgba(0,0,0,.55);outline:2px solid rgba(255,255,255,.8);outline-offset:-2px"></div>' : '<div class="absolute inset-0 pointer-events-none border-2 border-white/70"></div>'}
            <div class="absolute inset-0 pointer-events-none grid grid-cols-3 grid-rows-3 opacity-30">${'<div class="border border-white/40"></div>'.repeat(9)}</div>
          </div>
          <div class="w-full max-w-xl flex items-center gap-3 mt-4 px-1">
            <span class="text-slate-300 text-lg">➖</span>
            <input id="cropZoom" type="range" min="1" max="4" step="0.01" value="1" class="flex-1 accent-[#0866FF]" />
            <span class="text-slate-300 text-lg">➕</span>
            <button type="button" data-crop="center" class="px-3 py-1.5 rounded-xl bg-[#3a3b3c] text-slate-100 text-[12px] font-semibold">จัดกึ่งกลาง</button>
          </div>
          <div class="text-[12px] text-slate-400 mt-2 text-center">ลากเพื่อเลื่อนตำแหน่ง • ถ่างสองนิ้ว/เลื่อนแถบ/ล้อเมาส์เพื่อซูม</div>`;
        document.body.appendChild(wrap);
        const frame = wrap.querySelector('#cropFrame'), img = wrap.querySelector('#cropImg'), zoomEl = wrap.querySelector('#cropZoom');
        let nw = 0, nh = 0, base = 1, zoom = 1, x = 0, y = 0;
        const fw = () => frame.clientWidth, fh = () => frame.clientHeight;
        const clamp = () => {
          const s = base * zoom, iw = nw * s, ih = nh * s;
          x = Math.min(0, Math.max(fw() - iw, x)); y = Math.min(0, Math.max(fh() - ih, y));
        };
        const paint = () => { clamp(); img.style.transform = `translate(${x}px,${y}px) scale(${base * zoom})`; };
        const center = () => { zoom = 1; zoomEl.value = '1'; x = (fw() - nw * base) / 2; y = (fh() - nh * base) / 2; paint(); };
        const setZoom = (z, cx, cy) => {
          const nz = Math.min(4, Math.max(1, z)); if (cx == null) { cx = fw() / 2; cy = fh() / 2; }
          const k = nz / zoom; x = cx - (cx - x) * k; y = cy - (cy - y) * k; zoom = nz; zoomEl.value = String(nz); paint();
        };
        img.onload = () => { nw = img.naturalWidth; nh = img.naturalHeight; img.style.width = nw + 'px'; img.style.height = nh + 'px'; base = Math.max(fw() / nw, fh() / nh); center(); };
        img.onerror = () => { finish(null, true); };
        img.src = url;
        const pts = new Map(); let pinch = null;
        frame.addEventListener('pointerdown', ev => { frame.setPointerCapture(ev.pointerId); pts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY }); frame.style.cursor = 'grabbing'; if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z: zoom }; } });
        frame.addEventListener('pointermove', ev => {
          const prev = pts.get(ev.pointerId); if (!prev) return;
          const cur = { x: ev.clientX, y: ev.clientY }; pts.set(ev.pointerId, cur);
          if (pts.size === 1) { x += cur.x - prev.x; y += cur.y - prev.y; paint(); }
          else if (pts.size === 2 && pinch) { const [a, b] = [...pts.values()]; const r = frame.getBoundingClientRect(); setZoom(pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / (pinch.d || 1), (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top); }
        });
        const up = ev => { pts.delete(ev.pointerId); if (pts.size < 2) pinch = null; if (!pts.size) frame.style.cursor = 'grab'; };
        frame.addEventListener('pointerup', up); frame.addEventListener('pointercancel', up);
        frame.addEventListener('wheel', ev => { ev.preventDefault(); const r = frame.getBoundingClientRect(); setZoom(zoom * (ev.deltaY < 0 ? 1.08 : 0.926), ev.clientX - r.left, ev.clientY - r.top); }, { passive: false });
        zoomEl.addEventListener('input', () => setZoom(Number(zoomEl.value)));
        const onResize = () => { if (!nw) return; const oldBase = base; base = Math.max(fw() / nw, fh() / nh); x *= base / oldBase; y *= base / oldBase; paint(); };
        window.addEventListener('resize', onResize);
        let done = false;
        function finish(out, failed) {
          if (done) return; done = true;
          window.removeEventListener('resize', onResize); wrap.remove(); URL.revokeObjectURL(url);
          resolve(failed ? file : out);
        }
        wrap.querySelector('[data-crop="cancel"]').addEventListener('click', () => finish(null));
        wrap.querySelector('[data-crop="center"]').addEventListener('click', center);
        wrap.querySelector('[data-crop="ok"]').addEventListener('click', () => {
          if (!nw) return; // รูปยังโหลดไม่เสร็จ
          try {
            const s = base * zoom, cv = document.createElement('canvas');
            cv.width = spec.w; cv.height = spec.h;
            const ctx = cv.getContext('2d'); ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, spec.w, spec.h);
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, -x / s, -y / s, fw() / s, fh() / s, 0, 0, spec.w, spec.h);
            cv.toBlob(b => finish(b ? new File([b], (kind === 'cover' ? 'cover_' : 'avatar_') + Date.now() + '.jpg', { type: 'image/jpeg' }) : null, !b), 'image/jpeg', 0.9);
          } catch (e) { finish(null, true); }
        });
      });
    }
    window.openImageCropper = openImageCropper;
    document.addEventListener('change', async (e) => {
      const inp = e.target; if (!inp || !CROP_INPUTS[inp.id]) return;
      if (inp.__cropPass) { inp.__cropPass = false; return; }
      const f = inp.files && inp.files[0]; if (!f || !/^image\//.test(f.type || 'image/')) return;
      e.stopImmediatePropagation();
      const out = await openImageCropper(f, CROP_INPUTS[inp.id]);
      if (!out) { inp.value = ''; return; }
      try { const dt = new DataTransfer(); dt.items.add(out); inp.files = dt.files; } catch (err) {}
      inp.__cropPass = true;
      inp.dispatchEvent(new Event('change', { bubbles: true }));
    }, true);
""")

rep("""    const APP_VERSION = '2.89.0';""", """    const APP_VERSION = '2.90.0';""")
rep("""    const APP_CHANGELOG = [
""", """    const APP_CHANGELOG = [
      { v: '2.90.0', date: '2026-12-20', items: ['เลือกรูปโปรไฟล์หรือรูปปกแล้วจะเปิดหน้าจัดตำแหน่งก่อนบันทึก: ลากเลื่อนให้หน้าอยู่ตรงกลางหรือตำแหน่งที่ชอบ, ซูมเข้า/ออกด้วยการถ่างสองนิ้ว แถบเลื่อน หรือล้อเมาส์, ปุ่มจัดกึ่งกลาง — รูปโปรไฟล์มีกรอบวงกลมให้เห็นผลจริง รูปปกเป็นกรอบแนวนอน'] },
""")
open(path, 'w', encoding='utf-8').write(s); print('patched v2.90.0')
