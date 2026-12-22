/* v2.462 เพลง OFFICIAL: หน้าเลือกเพลงเดียวใช้ได้ทั้งโพสต์ โน้ต และ Story (เจ้าของอัปโหลดเข้า musicLib)
   ฝังใน index.html ก่อน </body> */
(function () {
  if (window.__rwMus) return; window.__rwMus = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var OK = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/[A-Za-z0-9_,:.\/-]+$/;
  var safe = function (m) { return m && OK.test(m.url || '') ? m : null; };
  var me = function () { return (state.users || []).find(function (x) { return x.id === state.currentUserId; }); };
  var au = new Audio(), cur = '';
  var lib = null, err = '';
  /* v2.494 อ่านคลังเพลง: ไม่สำเร็จให้ลองใหม่ (รวมแบบไม่เรียงลำดับ) ก่อนแจ้งพร้อมรหัสสาเหตุ */
  window.rwMusicDocs = window.rwMusicDocs || async function (db) {
    var col = db.collection('musicLib'), last;
    for (var i = 0; i < 3; i++) {
      try { var q = i < 2 ? col.orderBy('ts', 'desc').limit(100) : col.limit(100); var s = await Promise.race([q.get(), new Promise(function (_, no) { setTimeout(function () { no({ code: 'timeout' }); }, 6000); })]); return s.docs.slice().sort(function (a, b) { return Number(b.data().ts || 0) - Number(a.data().ts || 0); }); }
      catch (e) { last = e; await new Promise(function (ok) { setTimeout(ok, 900 * (i + 1)); }); }
    }
    try { var c = await Promise.race([col.get({ source: 'cache' }), new Promise(function (_, no) { setTimeout(function () { no(last); }, 3000); })]); if (c.docs.length) return c.docs; } catch (e) {}
    throw last;
  };
  async function load() {
    var C = window.YukoCloud; err = '';
    if (!(C && C.ready && C.user && C.db)) { err = 'เข้าสู่ระบบ Cloud เพื่อใช้คลังเพลงค่ะ'; return; }
    try { lib = (await window.rwMusicDocs(C.db)).map(function (d) { return Object.assign({ id: d.id }, d.data()); }).filter(safe); }
    catch (e) { err = 'โหลดคลังเพลงไม่สำเร็จ ปิดแอปแล้วเปิดใหม่ หรือลองอีกครั้ง (รหัส: ' + String((e && (e.code || e.message)) || 'ไม่ทราบ').slice(0, 60) + ')'; }
  }

  var css = document.createElement('style'); css.id = 'rwMusCss'; css.textContent =
    '#rwMusPick{position:fixed;inset:0;z-index:9720;background:rgba(2,6,23,.76);display:flex;align-items:flex-end;justify-content:center}@media(min-width:640px){#rwMusPick{align-items:center}}#rwMusPick .sh{width:100%;max-width:500px;height:min(78dvh,640px);display:flex;flex-direction:column;background:radial-gradient(360px 160px at 50% -30px,rgba(167,139,250,.35),transparent 70%),#171420;color:#fff;border-radius:26px 26px 0 0;padding:14px 14px max(env(safe-area-inset-bottom),14px)}@media(min-width:640px){#rwMusPick .sh{border-radius:26px}}' +
    '#rwMusPick input{width:100%;margin-top:10px;background:#0f0d18;border:1px solid rgba(255,255,255,.14);border-radius:99px;padding:10px 16px;font-size:16px;color:#fff}#rwMusPick .ls{flex:1;overflow-y:auto;margin-top:6px}#rwMusPick .r{display:flex;align-items:center;gap:10px;padding:8px;border-radius:16px;margin-top:4px;background:rgba(255,255,255,.05)}#rwMusPick .r.on{outline:2px solid #a78bfa}' +
    '#rwMusPick .dv{flex:none;width:46px;height:46px;border-radius:99px;display:flex;align-items:center;justify-content:center;font-size:17px;color:#fff;background:repeating-radial-gradient(circle,#1f1b2e 0 2px,#2b2540 2px 4px);border:2px solid #a78bfa}#rwMusPick .dv.pl{animation:rwSpinD 3s linear infinite}@keyframes rwSpinD{to{rotate:360deg}}#rwMusPick .tx{flex:1;min-width:0;text-align:left;color:#fff}#rwMusPick b{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rwMusPick small{display:block;font-size:11px;color:#a5b4fc}#rwMusPick .bt{min-height:36px;padding:0 14px;border-radius:99px;font-size:12px;font-weight:800;background:rgba(255,255,255,.12);color:#fff}#rwMusPick .bt.pri{background:linear-gradient(135deg,#8b5cf6,#ec4899)}' +
    '.rwMc{display:inline-flex;align-items:center;gap:7px;max-width:100%;margin-top:6px;padding:7px 13px 7px 8px;border-radius:99px;background:linear-gradient(135deg,rgba(139,92,246,.35),rgba(236,72,153,.3));border:1px solid rgba(196,181,253,.4);color:#fff;font-size:12px;font-weight:800}.rwMc i{font-style:normal;flex:none;width:24px;height:24px;border-radius:99px;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:11px}.rwMc span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rwMc.note{font-size:10px;padding:3px 8px 3px 4px;margin-top:2px}.rwMc.note i{width:17px;height:17px;font-size:9px}' +
    '.rwComp .rwActs #btnFeedMusic{width:40px!important;height:40px!important;padding:0!important;border:0!important;border-radius:50%!important;background:transparent!important;font-size:19px}#rwPostMusic{display:flex;justify-content:flex-start}';
  css.textContent += '#rwSeg{position:fixed;inset:0;z-index:9750;background:rgba(2,6,23,.8);display:flex;align-items:flex-end;justify-content:center;color:#fff}@media(min-width:640px){#rwSeg{align-items:center}}#rwSeg .sh{width:100%;max-width:440px;padding:16px 16px max(env(safe-area-inset-bottom),18px);border-radius:24px 24px 0 0;background:#171420}#rwSeg .len,#rwSeg .bt2{display:flex;gap:7px;margin-top:12px}#rwSeg button{flex:1;min-height:40px;border-radius:99px;background:rgba(255,255,255,.1);font-size:12.5px;font-weight:800}#rwSeg button.on{background:#22d3ee;color:#04222b}#rwSeg button.pri{background:linear-gradient(135deg,#8b5cf6,#ec4899)}#rwSeg input{width:100%;margin-top:14px;-webkit-appearance:auto!important;appearance:auto!important;accent-color:#a78bfa}#rwSeg .at{text-align:center;font-size:12px;color:#cbd5e1}';
  document.head.appendChild(css);

  function stop() { au.pause(); cur = ''; sync(); }
  function play(url) { if (cur === url && !au.paused) return stop(); cur = url; au.src = url; au.play().catch(function () { showToast('เล่นเพลงนี้ไม่ได้ค่ะ', 'warn'); }); sync(); }
  au.addEventListener('ended', function () { cur = ''; sync(); }); au.addEventListener('pause', sync); au.addEventListener('play', sync);
  function sync() {
    document.querySelectorAll('[data-mc]').forEach(function (c) { var on = c.getAttribute('data-mc') === cur && !au.paused; var i = c.querySelector('i'); if (i) i.textContent = on ? '❚❚' : '▶'; });
    document.querySelectorAll('#rwMusPick .dv').forEach(function (d) { var on = d.getAttribute('data-u') === cur && !au.paused; d.classList.toggle('pl', on); d.textContent = on ? '❚❚' : '▶'; });
  }
  window.rwMusicChip = function (m, cls) { if (!safe(m)) return ''; return '<button type="button" class="rwMc ' + (cls || '') + '" data-mc="' + E(m.url) + '"><i>▶</i><span>🎵 ' + E(m.title || 'เพลง OFFICIAL') + '</span></button>'; };
  document.addEventListener('click', function (e) { var c = e.target && e.target.closest && e.target.closest('[data-mc]'); if (!c) return; e.preventDefault(); e.stopPropagation(); play(c.getAttribute('data-mc')); }, true);

  /* หน้าเลือกเพลง: คืน {url,title} เมื่อเลือก • null = ไม่ใส่เพลง • undefined = ปิด */
  /* เลือกท่อน (ฮุก/ท่อนโปรด): ตัดที่ Cloudinary ด้วย so_/du_ จึงใช้ได้ทั้งโพสต์ โน้ต และ Story */
  window.rwPickSegment = function (x) {
    return new Promise(function (done) {
      var el = document.createElement('div'); el.id = 'rwSeg';
      el.innerHTML = '<div class="sh"><b style="font-size:16px">✂️ เลือกท่อนเพลง</b><div style="font-size:12px;color:#c4b5fd">' + E(x.title) + '</div><div class="len">' + [[15, '15 วิ'], [30, '30 วิ'], [0, 'ทั้งเพลง']].map(function (l) { return '<button type="button" data-l="' + l[0] + '"' + (l[0] === 30 ? ' class="on"' : '') + '>' + l[1] + '</button>'; }).join('') + '</div><input type="range" min="0" max="0" value="0"><div class="at">เริ่มที่ 0:00</div><div class="bt2"><button type="button" data-s="x">ยกเลิก</button><button type="button" data-s="play">▶ ฟังท่อนนี้</button><button type="button" data-s="ok" class="pri">ใช้ท่อนนี้</button></div></div>';
      document.body.appendChild(el);
      var r = el.querySelector('input'), len = 30, pv = new Audio(x.url), t = 0;
      var mm = function (v) { return Math.floor(v / 60) + ':' + ('0' + v % 60).slice(-2); };
      var range = function () { var d = Math.floor(pv.duration || 0); r.max = Math.max(0, d - len); r.disabled = !len; if (!len) r.value = 0; label(); };
      var label = function () { el.querySelector('.at').textContent = len ? 'เริ่มที่ ' + mm(+r.value) + ' ถึง ' + mm(+r.value + len) : 'ใช้ทั้งเพลง'; };
      var halt = function () { pv.pause(); clearTimeout(t); };
      var end = function (v) { halt(); el.remove(); done(v); };
      var play = function () { halt(); try { pv.currentTime = +r.value; } catch (e) {} pv.play().catch(function () {}); if (len) t = setTimeout(halt, len * 1000); };
      pv.addEventListener('loadedmetadata', range);
      r.addEventListener('input', label); r.addEventListener('change', play);
      el.addEventListener('click', function (e) {
        var l = e.target.closest('[data-l]'); if (l) { len = +l.dataset.l; el.querySelectorAll('[data-l]').forEach(function (b) { b.classList.toggle('on', b === l); }); range(); return; }
        var b = e.target.closest('[data-s]'); if (e.target === el || (b && b.dataset.s === 'x')) return end(null); if (!b) return;
        if (b.dataset.s === 'play') return play();
        var at = Math.floor(+r.value), url = len ? x.url.replace('/video/upload/', '/video/upload/so_' + at + ',du_' + len + '/') : x.url;
        end({ url: url, title: (String(x.title || '') + (x.artist ? ' — ' + x.artist : '')).slice(0, 80) });
      });
    });
  };
  window.rwPickMusic = function (current) {
    return new Promise(async function (done) {
      var old = $('rwMusPick'); if (old) old.remove();
      var el = document.createElement('div'); el.id = 'rwMusPick'; el.innerHTML = '<div class="sh"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px;font-weight:900">🎵 เพลง OFFICIAL</b><button type="button" class="bt" data-a="x">✕</button></div><input type="search" placeholder="ค้นหาชื่อเพลงหรือศิลปิน"><div class="ls"><p style="text-align:center;color:#94a3b8;font-size:12px;padding:30px 0">กำลังโหลด…</p></div><div style="display:flex;gap:8px;margin-top:8px"><button type="button" class="bt" data-a="none">🚫 ไม่ใส่เพลง</button><span style="flex:1"></span></div></div>';
      document.body.appendChild(el);
      var out = function (v) { stop(); el.remove(); done(v); };
      var list = el.querySelector('.ls'), q = el.querySelector('input'), owner = !!(window.YukoCloud && window.YukoCloud.myRole === 'owner');
      if (owner) el.querySelector('.sh > div:last-child').insertAdjacentHTML('beforeend', '<button type="button" class="bt pri" data-a="up">➕ อัปโหลดเพลง</button>');
      var draw = function () {
        var k = q.value.trim().toLowerCase(), rows = (lib || []).filter(function (x) { return (owner || (!x.hidden && x.license)) && (!k || [x.title, x.artist, x.album, x.mood].join(' ').toLowerCase().indexOf(k) >= 0); });
        list.innerHTML = err ? '<p style="text-align:center;color:#fca5a5;font-size:12px;padding:30px 0">' + E(err) + '</p>' : rows.length ? rows.map(function (x) { return '<div class="r' + (current && current.url === x.url ? ' on' : '') + '"><button type="button" class="dv" data-a="pv" data-u="' + E(x.url) + '"' + (window.rwSongCover && window.rwSongCover(x) ? ' style="background-image:url(' + E(x.cover) + ');background-size:cover"' : '') + '>▶</button><span class="tx"><b>' + (x.hidden ? '🙈 ' : '') + E(x.title) + '</b><small>' + E(x.artist || 'OFFICIAL') + (x.mood ? ' • ' + E(x.mood) : '') + '</small></span>' + (owner ? '<button type="button" class="bt" data-a="ed" data-u="' + E(x.url) + '" aria-label="แก้ไข">✏️</button>' : '') + '<button type="button" class="bt pri" data-a="use" data-u="' + E(x.url) + '">ใช้</button></div>'; }).join('') : '<p style="text-align:center;color:#94a3b8;font-size:12px;padding:30px 0">' + (k ? 'ไม่พบเพลง' : 'ยังไม่มีเพลงในคลัง OFFICIAL') + '</p>';
        sync();
      };
      q.addEventListener('input', draw);
      el.addEventListener('click', function (e) {
        if (e.target === el) return out(undefined);
        var b = e.target.closest('[data-a]'); if (!b) return; var a = b.getAttribute('data-a'), u = b.getAttribute('data-u');
        if (a === 'x') out(undefined); else if (a === 'none') out(null); else if (a === 'pv') play(u);
        else if (a === 'use') { var x = (lib || []).find(function (m) { return m.url === u; }); if (!x) return out(undefined); stop(); window.rwPickSegment(x).then(function (v) { if (v) out(v); }); }
        else if (a === 'up') { out(undefined); window.rwSongEditor(null, function () { window.rwPickMusic(current); }); }
        else if (a === 'ed') { var y = (lib || []).find(function (m) { return m.url === u; }); out(undefined); window.rwSongEditor(y, function () { window.rwPickMusic(current); }); }
      });
      await load(); draw();
    });
  };

  /* ---------- โพสต์ ---------- */
  var postSong = null;
  function paintComposer() {
    var ta = $('feedComposerInput'); if (!ta) return; var row = $('rwPostMusic');
    if (!row) { row = document.createElement('div'); row.id = 'rwPostMusic'; ta.insertAdjacentElement('afterend', row); }
    row.innerHTML = postSong ? window.rwMusicChip(postSong) + '<button type="button" data-a="rm" aria-label="เอาเพลงออก" style="margin:6px 0 0 6px;color:#fca5a5;font-weight:900">✕</button>' : '';
    var x = row.querySelector('[data-a="rm"]'); if (x) x.onclick = function () { postSong = null; stop(); paintComposer(); };
  }
  window.rwSetPostMusic = function (m) { postSong = safe(m) ? { url: m.url, title: String(m.title || '').slice(0, 80) } : null; try { switchTab('home'); } catch (e) {} paintComposer(); setTimeout(function () { var c = $('feedComposerInput'); if (c) c.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 150); };
  var tag = $('btnFeedTagFriend');
  if (tag) {
    var b = document.createElement('button'); b.type = 'button'; b.id = 'btnFeedMusic'; b.className = tag.className; b.title = 'ใส่เพลง OFFICIAL'; b.setAttribute('aria-label', 'ใส่เพลง'); b.textContent = '🎵'; tag.insertAdjacentElement('afterend', b);
    b.addEventListener('click', function () { window.rwPickMusic(postSong).then(function (m) { if (m === undefined) return; postSong = m; paintComposer(); }); });
  }
  var pub = $('btnPublishFeedPost');
  if (pub) pub.addEventListener('click', function () {
    var song = postSong; if (!song) return; var before = new Set((state.feedPosts || []).map(function (p) { return p.id; })), n = 0;
    var t = setInterval(function () {
      var p = (state.feedPosts || []).find(function (x) { return !before.has(x.id) && !x.cloud && x.authorId === state.currentUserId; });
      if (p) { clearInterval(t); p.music = song; delete p._cs; postSong = null; paintComposer(); try { saveState(); } catch (e) {} try { renderFeedPosts(); } catch (e) {} var C = window.YukoCloud; if (C && C.mirrorPosts) setTimeout(function () { C.mirrorPosts(); }, 300); }
      else if (++n > 60) clearInterval(t);
    }, 100);
  }, true);

  /* ---------- โน้ต ---------- */
  var noteSong = null, save = $('btnSaveMyNote');
  if (save) {
    var line = document.createElement('div'); line.id = 'rwNoteMusic'; line.style.cssText = 'display:flex;gap:8px;align-items:center;flex-wrap:wrap'; save.parentNode.parentNode.insertBefore(line, save.parentNode);
    var paintNote = function () {
      line.innerHTML = '<button type="button" data-a="pick" style="padding:7px 13px;border-radius:99px;background:rgba(255,255,255,.1);color:#fff;font-size:12px;font-weight:800">🎵 ' + (noteSong ? 'เปลี่ยนเพลง' : 'ใส่เพลง') + '</button>' + (noteSong ? window.rwMusicChip(noteSong) : '');
      line.querySelector('[data-a="pick"]').onclick = function () { window.rwPickMusic(noteSong).then(function (m) { if (m === undefined) return; noteSong = m; paintNote(); }); };
    };
    var modal = $('createNoteModal'); new MutationObserver(function () { var open = !modal.classList.contains('hidden'); if (open && !modal.__o) { modal.__o = 1; var u = me(); noteSong = (u && state.notes && state.notes[u.id] && safe(state.notes[u.id].music)) || null; paintNote(); } else if (!open) { modal.__o = 0; stop(); } }).observe(modal, { attributes: true, attributeFilter: ['class'] });
    save.addEventListener('click', function () {
      var song = noteSong; setTimeout(function () { var u = me(); var n = u && state.notes && state.notes[u.id]; if (!n) return; n.music = song || undefined; try { saveState(); } catch (e) {} var C = window.YukoCloud; if (C && C.mirrorNote) C.mirrorNote(); try { renderStoriesAndNotes(); } catch (e) {} }, 50);
    });
  }
  setInterval(function () { /* ป้ายเพลงบนโน้ตของเพื่อน */
    if (document.hidden) return;
    document.querySelectorAll('[data-note-reply]').forEach(function (c) { var n = state.notes && state.notes[c.getAttribute('data-note-reply')], m = n && safe(n.music), has = c.querySelector('.rwMc'); if (m && !has) c.insertAdjacentHTML('beforeend', window.rwMusicChip(m, 'note')); else if (!m && has) has.remove(); });
  }, 1500);
})();
