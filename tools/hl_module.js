    // ===== v2.274 สำรองไฮไลต์ขึ้นคลาวด์ (users/{uid}/private/hl_*) + กู้กลับเมื่อข้อมูลในเครื่องหาย
    (function () {
      const C0 = function () { return window.YukoCloud; };
      const myU = function () { const C = C0(); return (C && C.ready && C.user) ? C.user.uid : ''; };
      const priv = function (uid) { return C0().db.collection('users').doc(uid).collection('private'); };
      function shrinkTo(src, mx, q) {
        return new Promise(function (res) {
          try { const im = new Image(); im.onload = function () { try { const k = Math.min(1, mx / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.width * k)); c.height = Math.max(1, Math.round(im.height * k)); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', q)); } catch (e) { res(''); } }; im.onerror = function () { res(''); }; im.src = src; } catch (e) { res(''); }
        });
      }
      async function pack(items) {
        let mx = 720, q = 0.62;
        for (let k = 0; k < 4; k++) {
          const out = [];
          for (const it of items) {
            if (it.t === 'image' && it.src) { const s = String(it.src).indexOf('data:image/') === 0 ? await shrinkTo(it.src, mx, q) : it.src; if (s) out.push({ t: 'image', src: s, text: it.text || '' }); }
            else if (it.t === 'video' && it.vurl) out.push({ t: 'video', vurl: it.vurl, text: it.text || '' });
            else if (it.t !== 'image' && it.t !== 'video') out.push({ t: it.t, text: it.text || '', bg: it.bg || '' });
          }
          if (JSON.stringify(out).length < 880000 || k === 3) return out;
          mx = Math.round(mx * 0.75); q = Math.max(0.4, q - 0.08);
        }
        return [];
      }
      async function backup() {
        const uid = myU(); if (!uid || !C0().db || !Array.isArray(state.highlights)) return;
        if (!state.hlCloud || typeof state.hlCloud !== 'object') state.hlCloud = {};
        let ch = false; const ids = state.highlights.map(function (h) { return h.id; });
        for (const h of state.highlights) {
          const sig = [h.id, h.name, h.n, h.ts, h.coverIdx, (h.cover && h.cover.src ? h.cover.src.length : 0)].join('|');
          if (state.hlCloud[h.id] === sig) continue;
          let data = null; try { data = await yIdbGet('hl_' + h.id); } catch (e) {}
          const items = data && Array.isArray(data.items) ? data.items : []; if (!items.length) continue;
          const packed = await pack(items); if (!packed.length) continue;
          try { await priv(uid).doc('hl_' + h.id).set({ meta: h, items: packed, upd: Date.now() }); state.hlCloud[h.id] = sig; ch = true; } catch (e) {}
        }
        for (const id of Object.keys(state.hlCloud)) { if (ids.indexOf(id) < 0) { try { await priv(uid).doc('hl_' + id).delete(); delete state.hlCloud[id]; ch = true; } catch (e) {} } }
        try { await priv(uid).doc('hl_index').set({ ids: ids, upd: Date.now() }); } catch (e) {}
        if (ch) { try { saveState(); } catch (e) {} }
      }
      async function restore() {
        const uid = myU(); if (!uid || !C0().db) return 0;
        let idx; try { idx = await priv(uid).doc('hl_index').get(); } catch (e) { return 0; }
        if (!idx.exists) return 0; const ids = (idx.data() || {}).ids || []; if (!Array.isArray(state.highlights)) state.highlights = []; if (!state.hlCloud) state.hlCloud = {};
        let n = 0;
        for (const id of ids.slice(0, 40)) {
          if (state.highlights.some(function (h) { return h.id === id; })) continue;
          try {
            const s = await priv(uid).doc('hl_' + id).get(); if (!s.exists) continue; const d = s.data() || {}; if (!d.meta || !Array.isArray(d.items) || !d.items.length) continue;
            await yIdbPut('hl_' + id, { items: d.items }); state.highlights.push(d.meta); state.hlCloud[id] = [d.meta.id, d.meta.name, d.meta.n, d.meta.ts, d.meta.coverIdx, (d.meta.cover && d.meta.cover.src ? d.meta.cover.src.length : 0)].join('|'); n++;
          } catch (e) {}
        }
        if (n) { try { saveState(); } catch (e) {} try { if (window.rwHlRender) window.rwHlRender(); } catch (e) {} try { showToast('กู้ไฮไลต์กลับมา ' + n + ' รายการจากคลาวด์แล้วค่ะ ✨', 'success'); } catch (e) {} }
        return n;
      }
      async function run() { try { await restore(); await backup(); } catch (e) {} }
      window.rwHlBackup = { run: run, backup: backup, restore: restore };
      window.addEventListener('yukocloud:auth', function () { setTimeout(run, 10000); });
      setTimeout(run, 15000); setInterval(function () { if (document.visibilityState === 'visible') backup(); }, 300000);
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') backup(); });
    })();

