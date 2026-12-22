/* v2.461 (1) แถบเวลา/กรอคลิปบน Reels • ไทม์ไลน์ • โปรไฟล์ + เส้นบอกดูถึงไหนบนปกคลิปในฟีด (2) ใส่เพลงจากคลัง OFFICIAL ใน Story
   ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwVbar) return; window.__rwVbar = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var fmt = function (s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60); };
  var OK = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/[A-Za-z0-9_,:.\/-]+$/;

  var css = document.createElement('style'); css.id = 'rwVbarCss'; css.textContent =
    '.rwVb{display:flex;align-items:center;gap:8px;padding:6px 4px 2px}.rwVb .tr{position:relative;flex:1;height:22px;cursor:pointer;touch-action:none}.rwVb .tr:before,.rwVb .tr i{content:"";position:absolute;left:0;top:8px;height:6px;border-radius:99px}.rwVb .tr:before{width:100%;background:rgba(148,163,184,.3)}.rwVb .tr i{width:0;background:linear-gradient(90deg,#38bdf8,#f472b6)}.rwVb .tr i:after{content:"";position:absolute;right:-6px;top:-3px;width:12px;height:12px;border-radius:99px;background:#fff}.rwVb small{flex:none;font-size:11px;font-weight:700;color:#cbd5e1;font-variant-numeric:tabular-nums}' +
    '.rwVpPos{position:absolute;left:0;bottom:0;height:4px;background:linear-gradient(90deg,#38bdf8,#f472b6);pointer-events:none}' +
    '#seMusicRow{padding:8px 12px 0;max-height:34dvh;overflow-y:auto}#seMusicRow button{display:flex;gap:8px;align-items:center;width:100%;text-align:left;margin-top:6px;padding:9px 12px;border-radius:14px;background:rgba(255,255,255,.1);font-size:13px;font-weight:700}#seMusicRow button.on{background:#0866FF}#svMusic{position:absolute;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 74px);z-index:30;display:flex;gap:6px;align-items:center;max-width:80vw;padding:6px 12px;border-radius:99px;background:rgba(0,0,0,.55);color:#fff;font-size:11.5px;font-weight:800;white-space:nowrap;overflow:hidden}';
  document.head.appendChild(css);

  /* ---------- แถบเวลา ---------- */
  function bar(v) {
    if (v.dataset.rwVb || !v.parentNode) return; v.dataset.rwVb = '1';
    var b = document.createElement('div'); b.className = 'rwVb'; b.innerHTML = '<div class="tr" role="slider" aria-label="เลื่อนเวลาคลิป"><i></i></div><small>0:00</small>';
    v.insertAdjacentElement('afterend', b); var tr = b.querySelector('.tr'), f = b.querySelector('i'), t = b.querySelector('small'), drag = false;
    var paint = function () { var d = isFinite(v.duration) ? v.duration : 0; f.style.width = (d ? v.currentTime / d * 100 : 0) + '%'; t.textContent = fmt(v.currentTime) + ' / ' + fmt(d); };
    ['timeupdate', 'loadedmetadata', 'durationchange', 'seeked'].forEach(function (k) { v.addEventListener(k, paint); }); paint();
    var seek = function (e) { var r = tr.getBoundingClientRect(), k = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)); if (isFinite(v.duration) && v.duration) { try { v.currentTime = k * v.duration; } catch (x) {} paint(); } };
    tr.addEventListener('pointerdown', function (e) { e.stopPropagation(); drag = true; try { tr.setPointerCapture(e.pointerId); } catch (x) {} seek(e); });
    tr.addEventListener('pointermove', function (e) { if (drag) seek(e); });
    ['pointerup', 'pointercancel'].forEach(function (k) { tr.addEventListener(k, function () { drag = false; }); });
    b.addEventListener('click', function (e) { e.stopPropagation(); });
  }
  function scan() {
    document.querySelectorAll('#rwReelsList article video, #pfTimelinePosts article video, #mpPostsList article video').forEach(bar);
    document.querySelectorAll('#feedPostsList .rwVpB').forEach(function (p) { /* ปกคลิปในฟีด: ดูถึงไหนแล้ว */
      var v = p.parentNode && p.parentNode.querySelector('video'); if (!v || !isFinite(v.duration) || !v.duration) return; var r = v.currentTime > 0.5 ? v.currentTime / v.duration : 0, l = p.querySelector('.rwVpPos');
      if (!r) { if (l) l.remove(); return; } if (!l) { l = document.createElement('span'); l.className = 'rwVpPos'; p.appendChild(l); } l.style.width = (r * 100).toFixed(1) + '%';
    });
  }
  setInterval(function () { if (!document.hidden) try { scan(); } catch (e) {} }, 1000);

  /* ---------- เพลงใน Story ---------- */
  var lib = null;
  async function loadLib() {
    var C = window.YukoCloud; if (!(C && C.ready && C.user && C.db)) return null;
    try { var s = await C.db.collection('musicLib').orderBy('ts', 'desc').limit(60).get(); lib = s.docs.map(function (d) { return d.data(); }).filter(function (x) { return OK.test(x.url || ''); }); } catch (e) { lib = null; }
    return lib;
  }
  var pre = new Audio();
  var pickBtn = $('seBtnSticker');
  if (pickBtn) {
    var btn = document.createElement('button'); btn.type = 'button'; btn.id = 'seBtnMusic'; btn.className = pickBtn.className; btn.textContent = '🎵 เพลง'; pickBtn.insertAdjacentElement('afterend', btn);
    var row = document.createElement('div'); row.id = 'seMusicRow'; row.className = 'hidden'; var anchor = $('seStickerRow'); anchor.parentNode.insertBefore(row, anchor.nextSibling);
    var draw = function () {
      var cur = SE.music && SE.music.url;
      row.innerHTML = lib === null ? '<p style="font-size:12px;color:#94a3b8">โหลดคลังเพลงไม่ได้ (ต้องเข้าสู่ระบบ Cloud)</p>' : !lib.length ? '<p style="font-size:12px;color:#94a3b8">ยังไม่มีเพลงในคลัง OFFICIAL</p>' : '<button type="button" data-i="-1" class="' + (cur ? '' : 'on') + '">🚫 ไม่ใส่เพลง</button>' + lib.map(function (x, i) { return '<button type="button" data-i="' + i + '" class="' + (cur === x.url ? 'on' : '') + '">🎵 <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + E(x.title) + (x.artist ? ' — ' + E(x.artist) : '') + '</span></button>'; }).join('');
    };
    btn.addEventListener('click', function () { row.classList.toggle('hidden'); if (!row.classList.contains('hidden')) { row.innerHTML = '<p style="font-size:12px;color:#94a3b8">กำลังโหลด…</p>'; loadLib().then(draw); } else pre.pause(); });
    row.addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (!b) return; var i = Number(b.dataset.i); if (i < 0) { SE.music = null; pre.pause(); } else { var x = lib[i]; SE.music = { url: x.url, title: String(x.title || '').slice(0, 80) }; pre.src = x.url; pre.play().catch(function () {}); } draw(); });
    var op = openStoryEditor; openStoryEditor = function () { var r = op.apply(this, arguments); SE.music = null; row.classList.add('hidden'); pre.pause(); return r; };
    var cl = closeStoryEditor; closeStoryEditor = function () { pre.pause(); return cl.apply(this, arguments); };
    /* แปะเพลงกับ Story ที่เพิ่งสร้าง (ก่อนปุ่มแชร์เดิมปิดหน้าต่าง) */
    $('sePublish').addEventListener('click', function () {
      var m = SE.music; if (!m) return; var before = new Set((state.stories || []).map(function (s) { return s.id; })), n = 0;
      var t = setInterval(function () { var s = (state.stories || []).find(function (x) { return !before.has(x.id) && !x.cloud; }); if (s) { clearInterval(t); s.music = m; delete s._cs; try { saveState(); } catch (e) {} var C = window.YukoCloud; if (C && C.mirrorStories) C.mirrorStories(); } else if (++n > 40) clearInterval(t); }, 100);
    }, true);
  }

  /* เครื่องเล่นตอนดู (ตัวจับเวลา Story เรียกทุกเฟรม) */
  var au = new Audio(), curId = '', muted = false;
  au.loop = true;
  window.rwStoryMusic = function (story, paused) {
    var m = story && story.music, tag = $('svMusic');
    if (!m || !OK.test(m.url || '')) { if (curId) { au.pause(); curId = ''; } if (tag) tag.remove(); return; }
    if (curId !== story.id) {
      curId = story.id; au.src = m.url; au.muted = muted; au.play().catch(function () {});
      var modal = $('storyViewerModal'); if (!tag) { tag = document.createElement('button'); tag.type = 'button'; tag.id = 'svMusic'; tag.addEventListener('click', function (e) { e.stopPropagation(); muted = !muted; au.muted = muted; if (!muted) au.play().catch(function () {}); paintTag(); }); tag.addEventListener('pointerdown', function (e) { e.stopPropagation(); }); modal.appendChild(tag); }
      tag.dataset.t = m.title || ''; paintTag();
    }
    var v = document.querySelector('#svBody video'); if (v && !v.muted) v.muted = true;
    if (paused && !au.paused) au.pause(); else if (!paused && au.paused && au.readyState > 2) au.play().catch(function () {});
  };
  function paintTag() { var t = $('svMusic'); if (t) t.textContent = (muted ? '🔇 ' : '🎵 ') + (t.dataset.t || 'เพลง'); }
})();
