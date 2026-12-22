/* v2.555 ไฮไลท์เพลง: ผู้ดูแลเพลงตั้งท่อนแนะนำไว้ให้คนเลือกใช้ (สูงสุด 6 ท่อน) • เก็บใน musicLib.hl = [{n,a,d}] */
(function () {
  if (window.rwSongHl) return;
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var mm = function (v) { v = Math.max(0, Math.floor(v)); return Math.floor(v / 60) + ':' + ('0' + v % 60).slice(-2); };
  var NM = ['ท่อนฮุก', 'ท่อนเปิด', 'ท่อนแร็ป', 'ท่อนซึ้ง', 'ท่อนมันส์', 'ท่อนจบ'];
  function clean(L) { return (Array.isArray(L) ? L : []).filter(function (h) { return h && Number(h.a) >= 0 && Number(h.d) >= 1 && Number(h.d) <= 600; }).slice(0, 6).map(function (h) { return { n: String(h.n || 'ไฮไลท์').slice(0, 30), a: Math.round(h.a * 10) / 10, d: Math.round(h.d * 10) / 10 }; }); }
  var css = document.createElement('style'); css.textContent = '.rwHl{margin-top:14px;padding:12px;border-radius:16px;background:rgba(251,191,36,.1);border:1px solid rgba(251,191,36,.35)}.rwHl p{margin:2px 0 8px;font-size:12px;color:#fde68a}.rwHl .h{display:flex;align-items:center;gap:6px;margin-top:6px}.rwHl .h input{flex:1;min-width:0;height:44px;margin:0!important}.rwHl .h button{flex:none;min-width:44px;min-height:44px;padding:0 10px;border-radius:12px;font-size:12px;font-weight:800;background:rgba(255,255,255,.1);color:#fff}.rwHl .add{width:100%;min-height:44px;margin-top:8px;border-radius:14px;font-weight:800;color:#fff;border:1.5px dashed rgba(251,191,36,.6)}';
  document.head.appendChild(css);
  /* src() คืนเพลงที่ใช้ฟังได้ตอนนี้ (ไฟล์ที่เพิ่งเลือกหรือไฟล์เดิม) */
  window.rwSongHl = { clean: clean, mount: function (box, cur, src) {
    var L = clean(cur); box.className = 'rwHl';
    var paint = function () { box.innerHTML = '<b>⭐ ไฮไลท์ของเพลง</b><p>ท่อนที่แนะนำให้คนกดใช้ได้เลย ตั้งได้ 6 ท่อน อันบนสุดขึ้นก่อน</p>' + L.map(function (h, i) { return '<div class="h"><input data-hn="' + i + '" maxlength="30" value="' + E(h.n) + '" aria-label="ชื่อท่อน"><button type="button" data-hl="e:' + i + '" aria-label="แก้ท่อน">' + mm(h.a) + '–' + mm(h.a + h.d) + '</button>' + (i ? '<button type="button" data-hl="u:' + i + '" aria-label="เลื่อนขึ้น">▲</button>' : '') + '<button type="button" data-hl="x:' + i + '" aria-label="ลบท่อน">✕</button></div>'; }).join('') + (L.length < 6 ? '<button type="button" class="add" data-hl="add">＋ เลือกท่อนไฮไลท์</button>' : ''); };
    var read = function () { box.querySelectorAll('[data-hn]').forEach(function (i) { if (L[+i.dataset.hn]) L[+i.dataset.hn].n = i.value.trim().slice(0, 30) || 'ไฮไลท์'; }); };
    box.addEventListener('click', async function (e) {
      var b = e.target.closest('[data-hl]'); if (!b) return; e.preventDefault(); e.stopPropagation(); read(); var k = b.dataset.hl.split(':'), i = +k[1];
      if (k[0] === 'x') L.splice(i, 1); else if (k[0] === 'u') L.splice(i - 1, 0, L.splice(i, 1)[0]);
      else { var s = src(); if (!s || !s.url) return showToast('เลือกไฟล์เสียงก่อน แล้วค่อยตั้งไฮไลท์', 'info'); var h = L[i], v = await window.rwPickSegment(Object.assign({}, s, { hl: [], hlPick: 1, at: h || null })); if (!v) return; if (!(v.d >= 1 && v.d <= 600)) return showToast('ท่อนไฮไลท์ยาวได้ไม่เกิน 10 นาที', 'info'); if (h) { h.a = v.a; h.d = v.d; } else L.push({ n: NM[L.length] || 'ไฮไลท์', a: v.a, d: v.d }); }
      paint();
    });
    paint(); return function () { read(); return clean(L); };
  } };
})();
