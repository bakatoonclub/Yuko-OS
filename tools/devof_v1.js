/* v2.615 เครื่องของสมาชิกคนนี้ (เจ้าของเท่านั้น กฎ devices บังคับ): เปิดจากหน้าโปรไฟล์ เห็นเฉพาะคนที่ยินยอมให้เก็บข้อมูลเครื่องแล้ว • ใช้ตอนช่วยแก้ปัญหาหน้าจอรายคน • ตรวจ: deskfit_check */
(function () {
  if (window.rwDevOf) return; var W = window, E = function (s) { return escapeHtml(String(s == null ? '' : s)); }, ic = function (n) { return W.rwGlass ? W.rwGlass.svg(n) : ''; };
  function btn(vb, t) { var b = document.getElementById('mpDevBtn'); if (!t) { if (b) b.remove(); return; } if (!b) { b = document.createElement('button'); b.type = 'button'; b.id = 'mpDevBtn'; b.addEventListener('click', function () { open(b.dataset.u, b.dataset.n); }); } b.className = vb.className; b.innerHTML = '<span style="display:inline-flex;align-items:center;gap:5px;white-space:nowrap">' + ic('smartphone').replace('<svg', '<svg style="width:14px;height:14px;flex:none"') + 'เครื่องที่ใช้</span>'; b.dataset.u = t.cloudUid; b.dataset.n = t.displayName || t.username || ''; if (vb.nextSibling !== b) vb.after(b); }
  async function open(uid, nm) {
    var C = W.YukoCloud, X = W.rwCoin; if (!C || C.myRole !== 'owner' || !X || !X.sheet) return; var o = X.sheet('rwDo', 'เครื่องของ' + nm, '<p class="nt">กำลังโหลด…</p>'), bd = o.querySelector('.bd');
    /* v2.632 เห็นข้อมูลครั้งก่อนทันที แล้วค่อยอัปเดต • อ่านซ้ำไม่เกินชั่วโมงละครั้งต่อคน • ใช้ทางตรง ไม่รอคิวของ SDK */
    var KY = 'rw_devof', M = {}; try { M = JSON.parse(localStorage.getItem(KY) || '{}') || {}; } catch (e) {} var h = M[uid], ago = function (t) { var n = Math.round((Date.now() - t) / 6e4); return n < 1 ? 'เมื่อครู่' : n < 60 ? n + ' นาทีที่แล้ว' : n < 1440 ? Math.floor(n / 60) + ' ชั่วโมงที่แล้ว' : Math.floor(n / 1440) + ' วันที่แล้ว'; };
    function show(r, t, note) {
      if (!r) { bd.innerHTML = '<p class="nt">คนนี้ยังไม่ได้กดยินยอมให้เก็บข้อมูลเครื่อง จึงดูไม่ได้ ให้เขาเปิดเมนู บัญชี แล้วแตะ ข้อมูลเครื่องของฉัน</p>'; return; }
      var D = W.rwDevStat, L = [r].concat(Object.keys((r.live && r.live.dv) || {}).map(function (k) { return r.live.dv[k]; })); bd.innerHTML = L.map(function (x) { var lv = x.live || {}, pf = lv.perf || x.perf || {}, g = D ? D.gname(x) : x.gpu, row = function (a, b) { return b ? '<div><span>' + a + '</span><b style="text-align:right">' + E(b) + '</b></div>' : ''; }; return '<h5>' + E(x.model || x.os || 'ไม่ทราบรุ่น') + '</h5><div class="lg">' + row('ระบบ', [x.os, x.osv].filter(Boolean).join(' ')) + row('เบราว์เซอร์', x.browser) + row('จอ', x.w + ' × ' + x.h + (x.dpr ? ' (' + x.dpr + 'x)' : '')) + row('ชิป', lv.chip || x.chip) + row('แกน CPU', x.cores ? x.cores + ' แกน' : '') + row('แรม', D ? D.ram(x) : '') + row('การ์ดจอ', g) + row('ความลื่น', x.fps ? Math.round(x.fps) + ' FPS' + (pf.scrollSamples >= 3 ? ' กระตุก ' + pf.scrollJankPct + '%' : '') : '') + row('โลก 3 มิติ', pf.w3 && pf.w3.fps ? pf.w3.fps + ' FPS ระดับ' + (['ต่ำ', 'กลาง', 'สูง', 'สูงสุด'][pf.w3.lv] || '') + (pf.w3.st ? ' ลดภาระขั้น ' + pf.w3.st : '') : '') + row('โหมดเว็บเดสก์ท็อป', lv.rds ? 'เปิดอยู่ ปรับขนาดให้แล้ว' : '') + row('เห็นล่าสุด', x.at ? new Date(+x.at).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' }) : '') + '</div>'; }).join('');
      bd.insertAdjacentHTML('beforeend', '<p class="nt">' + (note || 'ดึงข้อมูล' + ago(t)) + '</p><button type="button" class="pri" data-rf>ดึงใหม่</button>');
    }
    async function load() {
      try {
        var r, ref = C.db.collection('devices').doc(uid); try { r = await W.rwFs.get('devices/' + uid); } catch (e) { if (/resource|permission/.test(e.code || '')) throw e; var s = await Promise.race([ref.get(), new Promise(function (_, no) { setTimeout(function () { no(new Error('t')); }, 6000); })]); r = s.exists ? s.data() : null; }
        h = M[uid] = { t: Date.now(), r: r }; var K = Object.keys(M); if (K.length > 40) K.sort(function (a, b) { return M[a].t - M[b].t; }).slice(0, K.length - 40).forEach(function (k) { delete M[k]; }); try { localStorage.setItem(KY, JSON.stringify(M)); } catch (e) {} if (bd.isConnected) show(r, h.t);
      } catch (e) { var w = e && e.code === 'resource-exhausted' ? 'โควตาอ่านวันนี้เต็ม ดูใหม่ได้หลัง 15:00 น.' : 'ดึงข้อมูลใหม่ไม่ได้ตอนนี้'; if (!bd.isConnected) return; if (h) show(h.r, h.t, w + ' แสดงข้อมูล' + ago(h.t)); else bd.innerHTML = '<p class="nt">' + w + '</p><button type="button" class="pri" data-rf>ลองใหม่</button>'; }
    }
    bd.addEventListener('click', function (e) { var b = e.target.closest('[data-rf]'); if (!b || b.disabled) return; b.disabled = true; b.textContent = 'กำลังดึง'; load(); });
    if (h) show(h.r, h.t); if (!h || Date.now() - h.t > 36e5) load();
  }
  W.rwDevOf = { btn: btn, open: open };
  /* บอกเจ้าของเครื่องครั้งเดียวว่าทำไมถึงปรับ และปิดโหมดยังไง */
  if (W.__rwFit) setTimeout(function () { try { if (localStorage.getItem('rw_fit_tip')) return; localStorage.setItem('rw_fit_tip', '1'); showToast('เครื่องนี้เปิดโหมดเว็บเดสก์ท็อปอยู่ ขยายหน้าจอให้พอดีแล้ว ปิดโหมดนี้ในเมนู ⋮ ของเบราว์เซอร์จะลื่นขึ้นอีก', 'info'); } catch (e) {} }, 6000);
})();
