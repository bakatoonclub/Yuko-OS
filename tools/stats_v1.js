/* v2.543 ยอดวิว • ยอดนิยม/ติดกระแส (เพลง+ตลาดน้อง) • โปรไฟล์ศิลปินกับการติดตาม • เสียงของชิ้น/เมนูในโลกน้อง */
(function () {
  if (window.__rwStats) return; window.__rwStats = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var ls = function (k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
  var put = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  var clean = function (s) { return String(s || '').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 80); };
  var week = function () { return Math.floor((Date.now() / 86400000 + 3) / 7); };
  var inc = function () { return window.firebase && firebase.firestore && firebase.firestore.FieldValue && firebase.firestore.FieldValue.increment(1); };
  var css = document.createElement('style'); css.id = 'rwStatsCss';
  css.textContent = '.rwHot{margin:6px 0 10px}.rwHot h5{margin:8px 2px 6px;font-size:12.5px;font-weight:900;color:#fde68a}.rwHot .rr{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:4px}.rwHot button{flex:none;width:118px;text-align:left;padding:9px;border-radius:16px;background:linear-gradient(150deg,rgba(251,146,60,.28),rgba(236,72,153,.14));border:1px solid rgba(251,191,36,.35);color:#fff;transition:scale .15s}.rwHot button:active{scale:.94}.rwHot button i{display:block;font-style:normal;font-size:24px}.rwHot button b{display:block;font-size:11.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rwHot button small{display:block;font-size:10px;color:#fcd34d}'
    /* v2.583 เพลงยอดนิยมเป็นหลอดแคปซูล: แผ่นปกหมุนตอนเล่น */
    + '.rwHot.mu h5{font-size:14px}.rwHot.mu .rr{gap:8px;padding:3px 2px 6px;margin:0 -2px;scroll-snap-type:x proximity;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}.rwHot.mu button{position:relative;display:flex;align-items:center;gap:10px;width:auto;max-width:236px;min-height:58px;padding:6px 20px 6px 6px;border-radius:99px;scroll-snap-align:start;background:linear-gradient(100deg,#4a2a73,#2a1f55);border:1px solid rgba(196,181,253,.3)}.rwHot.mu .rr+h5+.rr button{background:linear-gradient(100deg,#6b3a1d,#43233f);border-color:rgba(251,191,36,.35)}.rwHot.mu button i{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;font-size:19px;background:#2b2546 center/cover;border:2px solid rgba(255,255,255,.75)}.rwHot.mu button span{min-width:0}.rwHot.mu button b{font-size:14px;line-height:1.35}.rwHot.mu button small{font-size:12px;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#fde68a}.rwHot.mu button.on{border-color:#f0abfc;background:linear-gradient(100deg,#7c3aed,#be185d)!important}.rwHot.mu button.pl i{animation:rwHotS 5s linear infinite}@keyframes rwHotS{to{transform:rotate(360deg)}}@media(prefers-reduced-motion:reduce){.rwHot.mu button.pl i{animation:none}}'
    + '.rwViews{display:inline-flex;align-items:center;gap:4px;padding:2px 9px;border-radius:99px;background:rgba(0,0,0,.55);color:#fff;font-size:11px;font-weight:800;pointer-events:none}#rwSvViews{position:absolute;left:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 76px);z-index:6}'
    + '#rwArtist{flex:none;padding:12px;border-radius:20px;margin-bottom:8px;background:linear-gradient(140deg,rgba(139,92,246,.35),rgba(236,72,153,.18));border:1px solid rgba(196,181,253,.35)}#rwMplay .sh.art [data-a=artist]{display:none}#rwArtist .atp{display:flex;gap:10px;align-items:center}#rwArtist img,#rwArtist .av{width:54px;height:54px;border-radius:50%;object-fit:cover;flex:none;display:flex;align-items:center;justify-content:center;font-size:22px;background:#312e81}#rwArtist b{display:block;font-size:15px}#rwArtist small{display:block;font-size:11px;color:#ddd6fe}#rwArtist .fw{margin-left:auto;flex:none;padding:8px 16px;border-radius:99px;font-weight:900;font-size:12.5px;background:linear-gradient(135deg,#ec4899,#8b5cf6)}#rwArtist .fw.on{background:rgba(255,255,255,.14)}#rwArtist .cr{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#rwArtist .cr button{padding:5px 10px;border-radius:99px;font-size:11.5px;font-weight:700;background:rgba(255,255,255,.1)}#rwArtist p{font-size:12px;margin-top:6px;color:#ede9fe;white-space:pre-wrap}'
    + '#rwPvVo{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:8px}#rwPvVo button{padding:8px 13px;border-radius:99px;font-size:12px;font-weight:800;background:rgba(236,72,153,.25);border:1px solid rgba(244,114,182,.5);color:#fff}#rwTgPick{position:fixed;inset:0;z-index:9770;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,23,.75);color:#fff}#rwTgPick .sh{width:100%;max-width:440px;max-height:70dvh;overflow-y:auto;padding:14px;border-radius:24px 24px 0 0;background:#17122b}#rwTgPick button{display:block;width:100%;text-align:left;padding:10px;margin-top:6px;border-radius:14px;background:rgba(255,255,255,.07);font-size:12.5px}';
  document.head.appendChild(css);

  /* ---------- ตัวนับ ---------- */
  function once(tag) { var d = new Date().toDateString(), m = ls('rw_stat_day', {}); if (m.d !== d) m = { d: d, k: {} }; if (m.k[tag]) return false; m.k[tag] = 1; put('rw_stat_day', m); return true; }
  window.rwStat = function (kind, id, f) {
    try {
      var C = CU(), v = inc(); if (!C || !v || !id || !once(kind + id + f)) return;
      var o = {}; o[f] = v; C.db.collection('stats').doc(kind + '_' + clean(id)).set(o, { merge: true }).catch(function () {});
      if (kind === 'mu' || kind === 'pf') { var w = { w: week() }; w[f] = inc(); C.db.collection('stats').doc((kind === 'pf' ? 'pw' : 'mw') + week() + '_' + clean(id)).set(w, { merge: true }).catch(function () {}); }
    } catch (e) {}
  };
  var stats = ls('rw_stats', { t: 0, m: {} }), loading = false;
  async function loadStats() {
    var C = CU(); if (!C || loading || Date.now() - stats.t < 4 * 3600000) return; loading = true;
    try { var s = await window.rwPack.get('stats', function () { return C.db.collection('stats').limit(1500); }), m = {}; s.docs.forEach(function (d) { var x = d.data(); m[d.id] = [x.v || 0, x.b || 0]; }); stats = { t: Date.now(), m: m }; put('rw_stats', stats); } catch (e) { stats.t = Date.now() - 3.8 * 3600000; }
    loading = false;
  }
  window.rwStats = { v: function (k) { return (stats.m[k] || [0])[0]; }, week: week };
  var score = function (k, wb) { var x = stats.m[k]; return x ? x[1] * wb + x[0] : 0; };
  function topSongs(list, trend) {
    var w = week(), sc = function (s) { var id = clean(s.id); return trend ? score('mw' + w + '_' + id, 3) + score('mw' + (w - 1) + '_' + id, 3) / 2 : score('mu_' + id, 3); };
    return list.map(function (s) { return { s: s, n: sc(s) }; }).filter(function (x) { return x.n > 0; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 8);
  }
  var songLib = [], libAt = 0;
  async function songs() { var C = CU(); if (!C || !window.rwMusicDocs || Date.now() - libAt < 600000) return songLib; libAt = Date.now(); try { songLib = (await window.rwMusicDocs(C.db)).map(function (d) { return Object.assign({ id: d.id }, d.data()); }).filter(function (x) { return !x.hidden && x.license; }); } catch (e) {} return songLib; }
  function strip(title, list, attr) {
    return '<h5>' + title + '</h5><div class="rr">' + list.map(function (x) { var s = x.s, v = stats.m['mu_' + clean(s.id)] || [0, 0], cv = window.rwSongCover ? window.rwSongCover(s) : ''; return '<button type="button" ' + attr + '="' + E(s.url) + '" aria-label="' + E('เล่น ' + s.title) + '"><i' + (cv ? ' style="background-image:url(&quot;' + E(cv) + '&quot;)"' : '') + '>' + (cv ? '' : '🎵') + '</i><span><b>' + E(s.title) + '</b><small>' + E(s.artist || '') + ' • ▶ ' + v[0] + '</small></span></button>'; }).join('') + '</div>';
  }
  function paintMusic() {
    ['rwMplay', 'rwMusPick'].forEach(function (id) {
      var root = $(id); if (!root || !songLib.length) return; var ls0 = root.querySelector('.ls'); if (!ls0) return;
      var q = root.querySelector('input'), art = id === 'rwMplay' && $('rwArtist'), box = root.querySelector('.rwHot');
      if ((q && q.value.trim()) || art) { if (box) box.remove(); return; }
      if (box && box.parentNode === ls0) return; var hot = topSongs(songLib, true), all = topSongs(songLib, false); if (all.every(function (x) { return hot.some(function (y) { return y.s.id === x.s.id; }); })) all = []; if (!hot.length && !all.length) return;
      var d = document.createElement('div'); d.className = 'rwHot mu'; d.innerHTML = (hot.length ? strip('🔥 เพลงติดกระแส', hot, 'data-hot') : '') + (all.length ? strip('⭐ เพลงยอดนิยม', all, 'data-hot') : ''); ls0.insertBefore(d, ls0.firstChild);
    });
  }
  function paintMarket() {
    var mk = $('rwMk'); if (!mk || mk.querySelector('.rwHot')) return; var grid = mk.querySelector('.mkg'); if (!grid) return;
    var items = ((window.rwPetAllItems && window.rwPetAllItems()) || []).map(function (it) { return { it: it, n: score('mk_' + clean(it.id), 5) }; }).filter(function (x) { return x.n > 0 && x.it.p >= 0; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 10); if (!items.length) return;
    var d = document.createElement('div'); d.className = 'rwHot'; d.innerHTML = '<h5>🔥 ยอดนิยม • ผู้เล่นคนอื่นชอบ</h5><div class="rr">' + items.map(function (x, i) { var v = stats.m['mk_' + clean(x.it.id)] || [0, 0]; return '<button type="button" data-hotmk="' + E(x.it.id) + '"><i>' + x.it.ic + '</i><b>' + (i < 3 ? ['🥇', '🥈', '🥉'][i] + ' ' : '') + E(x.it.n) + '</b><small>ซื้อ ' + v[1] + ' • ดู ' + v[0] + '</small></button>'; }).join('') + '</div>';
    grid.parentNode.insertBefore(d, grid);
  }
  document.addEventListener('click', function (e) {
    var h = e.target.closest && e.target.closest('[data-hot]');
    if (h) { e.preventDefault(); e.stopPropagation(); var u = h.getAttribute('data-hot'); var pick = $('rwMusPick'); var np = $('rwMplay') && window.rwPlayer && window.rwPlayer.now(); if (!pick && np && np.url === u) { $('rwMplay').querySelector('[data-a="pp"]').click(); return; } if (pick) { var b = pick.querySelector('[data-a="use"][data-u="' + CSS.escape(u) + '"]'); if (b) b.click(); return; } var s = songLib.filter(function (x) { return x.url === u; })[0]; if (window.rwPlayer) window.rwPlayer.open(u, s ? s.title : ''); return; }
    var m = e.target.closest && e.target.closest('[data-hotmk]');
    if (m) { e.preventDefault(); e.stopPropagation(); var id = m.getAttribute('data-hotmk'); window.rwStat('mk', id, 'v'); if (window.rwPetPreview) window.rwPetPreview(id); }
  }, true);

  /* ---------- ยอดวิว ---------- */
  var seen = ls('rw_seen_v', {}), counts = {};
  async function viewCount(key, mine) {
    var C = CU(); if (!C) return null; var col = C.db.collection('views').doc(key).collection('by');
    if (!mine && !seen[key]) { seen[key] = 1; var ks = Object.keys(seen); if (ks.length > 500) ks.slice(0, 100).forEach(function (k) { delete seen[k]; }); put('rw_seen_v', seen); try { await col.doc(C.user.uid).set({ ts: Date.now() }); delete counts[key]; } catch (e) {} }
    if (counts[key] && Date.now() - counts[key].t < 60000) return counts[key].n;
    try { var n = col.count ? (await col.count().get()).data().count : (await col.limit(1000).get()).size; counts[key] = { n: n, t: Date.now() }; return n; } catch (e) { return null; }
  }
  window.rwStoryViews = function (s) {
    var C = CU(); if (!C || !s) return; var id = s.cloud ? s.id : C.user.uid + '_' + s.id; var key = 'st_' + clean(id);
    var mine = !s.cloud || String(id).indexOf(C.user.uid + '_') === 0; var modal = $('storyViewerModal'); var el = $('rwSvViews'); if (el) el.remove();
    viewCount(key, mine).then(function (n) {
      if (n == null || !modal || modal.classList.contains('hidden')) return; var b = $('rwSvViews') || document.createElement('span'); b.id = 'rwSvViews'; b.className = 'rwViews'; b.textContent = '👁 ' + n; modal.appendChild(b);
      var c = $('svViewersCount'); if (c && mine) { var local = (s.views || []).length; c.textContent = 'ดูแล้ว ' + Math.max(n, local) + ' คน'; }
    });
  };
  document.addEventListener('play', function (e) {
    var v = e.target; if (!v || v.tagName !== 'VIDEO' || v.__rwVc) return; var src = v.currentSrc || v.src || '';
    var m = /res\.cloudinary\.com\/v2kacv7m\/video\/upload\/(?:[^/]*\/)*?(yuko\/.+?)\.[a-z0-9]+($|\?)/.exec(src); if (!m) return;
    if (v.closest('#rwVp,.rwVc,article[data-pid],#storyViewerModal,#dmMessagesList,#rwflBody,#createStoryModal,#rwStu,#seStage')) return; v.__rwVc = 1;
    viewCount('vd_' + clean(m[1]), false).then(function (n) { if (n == null || !v.parentNode) return; var b = document.createElement('span'); b.className = 'rwViews'; b.textContent = '👁 ' + n; b.style.cssText = 'margin:4px 0'; v.parentNode.insertBefore(b, v.nextSibling); });
  }, true);

  /* ---------- โปรไฟล์ศิลปิน + ติดตาม ---------- */
  var akey = function (n) { return String(n || '').trim().toLowerCase().replace(/[\/#?\[\]]+/g, '').slice(0, 60); };
  var cur = '';
  window.rwArtistPanel = async function (sheet, name) {
    var old = $('rwArtist'); if (!name) { cur = ''; if (old) old.remove(); return; }
    var key = akey(name); if (old && old.dataset.ak === key) return; if (old) old.remove(); cur = key;
    var ls0 = sheet.querySelector('.ls'); if (!ls0) return; var box = document.createElement('div'); box.id = 'rwArtist'; box.dataset.ak = key;
    var u = (state.users || []).find(function (x) { return akey(x.displayName) === key; });
    box.innerHTML = '<div class="atp">' + (u && u.avatar ? '<img src="' + E(u.avatar) + '" alt="">' : '<span class="av">🎤</span>') + '<div style="min-width:0"><b>' + E(name) + '</b><small data-fc>ศิลปิน / ผู้เกี่ยวข้องกับเพลง</small></div><button type="button" class="fw" data-fw>+ ติดตาม</button></div><div class="cr"></div><p data-bio hidden></p>';
    var hd0 = sheet.querySelector('.hd'); hd0.parentNode.insertBefore(box, hd0.nextSibling);
    var cr = box.querySelector('.cr'); if (u) cr.innerHTML = '<button type="button" data-mem="' + E(u.id) + '">👤 โปรไฟล์ ' + E(u.displayName) + '</button>';
    var C = CU(); if (!C) return;
    var fw = box.querySelector('[data-fw]');
    songs().then(function (list) {
      var tg = window.rwCredWho && window.rwCredWho(name, list); if (tg && (!u || u.id !== tg.id)) { u = tg; cr.innerHTML = '<button type="button" data-mem="' + E(u.id) + '">👤 โปรไฟล์ ' + E(u.displayName || u.username) + '</button>'; var av0 = box.querySelector('.atp>.av,.atp>img'); if (u.avatar && av0) { var im = document.createElement('img'); im.src = u.avatar; im.alt = ''; av0.replaceWith(im); } }
      var seenN = {}; list.filter(function (s) { return akey(s.artist) === key || (window.rwCredHas && window.rwCredHas(s, name)); }).forEach(function (s) {
        (window.rwCredRoles || []).forEach(function (r) { window.rwCredNames((s.credits || {})[r[0]]).forEach(function (n) {
          if (seenN[r[0] + akey(n)] || cr.children.length > 16) return; seenN[r[0] + akey(n)] = 1;
          var who = window.rwCredWho ? window.rwCredWho(n, [s]) : null;
          var b = document.createElement('button'); b.type = 'button'; b.textContent = r[1] + ': ' + n; if (who) b.dataset.mem = who.id; else b.dataset.art = n; cr.appendChild(b);
        }); });
      });
    });
    try { var f = await C.db.collection('artistFollows').doc(C.user.uid + '_' + key).get(); if (f.exists) { fw.classList.add('on'); fw.textContent = '✓ ติดตามอยู่'; } } catch (e) {}
    try { var q = C.db.collection('artistFollows').where('a', '==', key), n = q.count ? (await q.count().get()).data().count : (await q.limit(500).get()).size; box.querySelector('[data-fc]').textContent = 'ผู้ติดตาม ' + n + ' คน'; } catch (e) {}
    try {
      var d = await C.db.collection('artists').doc(key).get(), a = d.exists ? d.data() : null;
      if (a) {
        if (a.bio) { var p = box.querySelector('[data-bio]'); p.hidden = false; p.textContent = a.bio; }
        (a.members || []).slice(0, 12).forEach(function (mb) { var who = (state.users || []).find(function (x) { return String(x.username || '').toLowerCase() === String(mb.u || '').toLowerCase(); }); var b = document.createElement('button'); b.type = 'button'; b.textContent = (mb.r || 'ผู้เกี่ยวข้อง') + ': ' + (who ? who.displayName || who.username : mb.u); if (who) b.dataset.mem = who.id; cr.appendChild(b); });
      }
      if (C.myRole === 'owner') { var ed = document.createElement('button'); ed.type = 'button'; ed.dataset.aedit = '1'; ed.textContent = '✏️ แก้ข้อมูลศิลปิน'; cr.appendChild(ed); box.__a = a || {}; }
    } catch (e) {}
    fw.onclick = async function () {
      var on = fw.classList.contains('on'), ref = C.db.collection('artistFollows').doc(C.user.uid + '_' + key); fw.disabled = true;
      try { if (on) await ref.delete(); else await ref.set({ u: C.user.uid, a: key, ts: Date.now() }); fw.classList.toggle('on', !on); fw.textContent = on ? '+ ติดตาม' : '✓ ติดตามอยู่'; showToast(on ? 'เลิกติดตามแล้ว' : 'ติดตามแล้ว มีเพลงใหม่จะแจ้งเตือนค่ะ', 'success'); var mf = ls('rw_af', {}); if (on) delete mf[key]; else mf[key] = Date.now(); put('rw_af', mf); }
      catch (e) { showToast('ทำรายการไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่?)', 'warn'); }
      fw.disabled = false;
    };
    box.addEventListener('click', async function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.mem) { var x = $('rwMplay'); if (x) x.remove(); if (window.openMemberProfile) window.openMemberProfile(b.dataset.mem); else if (typeof openMemberProfile === 'function') openMemberProfile(b.dataset.mem); }
      if (b.dataset.art && window.rwPlayer) window.rwPlayer.artist(b.dataset.art);
      if (b.dataset.aedit) {
        var a0 = box.__a || {}; var bio = window.prompt('แนะนำศิลปิน (เว้นว่างได้)', a0.bio || ''); if (bio === null) return;
        var mem = window.prompt('ผู้เกี่ยวข้อง: ชื่อผู้ใช้:บทบาท คั่นด้วย , เช่น  nakanochan:ร้อง, melon:แต่งเพลง', (a0.members || []).map(function (m) { return m.u + ':' + m.r; }).join(', ')); if (mem === null) return;
        var list = mem.split(',').map(function (t) { var p = t.split(':'); return { u: String(p[0] || '').trim().replace(/^@/, '').slice(0, 30), r: String(p[1] || 'ผู้เกี่ยวข้อง').trim().slice(0, 30) }; }).filter(function (m) { return m.u; }).slice(0, 12);
        try { await C.db.collection('artists').doc(key).set({ name: name.slice(0, 60), bio: bio.slice(0, 500), members: list }); showToast('บันทึกแล้ว', 'success'); box.remove(); window.rwArtistPanel(sheet, name); } catch (er) { showToast('บันทึกไม่สำเร็จ', 'warn'); }
      }
    });
  };
  /* เพลงใหม่ของศิลปินที่ติดตาม → แจ้งเตือน */
  async function newSongs() {
    var C = CU(); if (!C || typeof pushSystemNotification !== 'function') return;
    var mf = ls('rw_af', null);
    if (mf === null) { try { var f = await C.db.collection('artistFollows').where('u', '==', C.user.uid).limit(200).get(); mf = {}; f.docs.forEach(function (d) { mf[d.data().a] = Date.now(); }); put('rw_af', mf); } catch (e) { return; } }
    var keys = Object.keys(mf); if (!keys.length) return; libAt = 0; var list = await songs(), changed = false;
    list.forEach(function (s) { var k = akey(s.artist); if (mf[k] && Number(s.ts || 0) > mf[k]) { pushSystemNotification({ type: 'system', toUserId: state.currentUserId, fromName: s.artist, title: '🎵 ' + s.artist + ' มีเพลงใหม่', body: s.title, eventId: 'af_' + s.id }); mf[k] = Number(s.ts); changed = true; } });
    if (changed) put('rw_af', mf);
  }
  setTimeout(newSongs, 15000); setInterval(newSongs, 3600000);

  /* ---------- เสียงของชิ้นในตลาด/เมนูโลกน้อง ---------- */
  var MENUS = { rwBag: 'menu_bag', rwMk: 'menu_market', rwPh: 'menu_hub', rwPlay: 'menu_play', rwPf: 'menu_profile' };
  new MutationObserver(function (ms) {
    ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.id && MENUS[n.id] && window.rwVoicePlayTg) window.rwVoicePlayTg(MENUS[n.id]); if (n.id === 'rwMkPv') previewVoice(n); }); if (window.rwItemVoice) m.removedNodes.forEach(function (n) { if (n.id === 'rwMkPv' && !document.getElementById('rwMkPv')) window.rwItemVoice.stop(); }); });
  }).observe(document.body, { childList: true });
  /* v2.628 เจ้าของอนุมัติหรือบันทึกเสียงไอเท็มแล้ว: การ์ดที่เปิดอยู่เล่นเสียงใหม่ให้ฟังทันที */
  window.addEventListener('rwitemvoice', function (e) { var n = document.getElementById('rwMkPv'); if (!n || window.__rwPvId !== e.detail) return; var b = document.getElementById('rwPvVo'); if (b) b.remove(); previewVoice(n); });
  function previewVoice(n) {
    var id = window.__rwPvId; if (!id) return; if (window.rwVoicePlayTg) window.rwVoicePlayTg(id); var iv = !!(window.rwItemVoice && window.rwItemVoice.of(id));
    var C = CU(), o = C && C.myRole === 'owner', actor = o || window.rwVoiceActor;
    var has = window.rwVoiceHas && window.rwVoiceHas(id); if (!actor && !has) return;
    var bar = document.createElement('div'); bar.id = 'rwPvVo'; bar.innerHTML = (has ? '<button type="button" data-pv="play">🔊 ฟังเสียง</button>' : '') + (actor ? '<button type="button" data-pv="rec">🎙️ ' + (!iv ? 'อัดเสียงให้ชิ้นนี้' : has ? 'อัดเสียงใหม่' : 'อัดเสียงไอเท็มนี้') + '</button>' : '') + (o ? '<button type="button" data-pv="pick">📂 เลือกจากเสียงที่มี</button>' : '');
    var host = n.firstElementChild || n; host.insertBefore(bar, host.children[1] || null);
    bar.addEventListener('click', function (e) { e.stopPropagation(); var b = e.target.closest('[data-pv]'); if (!b) return; if (b.dataset.pv === 'play') window.rwVoicePlayTg(id); else if (b.dataset.pv === 'rec') window.rwVoiceStudio('new', id); else pickVoiceFor(id); });
  }
  async function pickVoiceFor(id) {
    var C = CU(); if (!C) return; var el = document.createElement('div'); el.id = 'rwTgPick'; el.innerHTML = '<div class="sh"><b>เลือกเสียงให้ชิ้นนี้</b><div class="ls">กำลังโหลด…</div></div>'; document.body.appendChild(el);
    el.addEventListener('click', async function (e) { if (e.target === el) return el.remove(); var b = e.target.closest('[data-v]'); if (!b) return; try { await C.db.collection('petVoice').doc(b.dataset.v).update({ tg: id }); showToast('ผูกเสียงกับชิ้นนี้แล้ว', 'success'); if (window.rwVoiceRefresh) window.rwVoiceRefresh(); el.remove(); } catch (er) { showToast('บันทึกไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่)', 'warn'); } });
    try { var s = await window.rwPack.get('voice', function () { return C.db.collection('petVoice').where('status', '==', 'live').limit(300); }); el.querySelector('.ls').innerHTML = s.docs.map(function (d) { var v = d.data(); return '<button type="button" data-v="' + d.id + '">🔊 ' + E(v.text) + ' <small style="color:#94a3b8">' + E(v.byName || '') + (v.tg ? ' • ใช้กับ ' + E(v.tg) : '') + '</small></button>'; }).join('') || 'ยังไม่มีเสียงที่ใช้งาน'; } catch (e) { el.querySelector('.ls').textContent = 'โหลดไม่สำเร็จ'; }
  }
  setInterval(function () { if (document.hidden) return; try { if ($('rwMplay') || $('rwMusPick')) { loadStats(); songs().then(paintMusic); } if ($('rwMk')) { loadStats(); paintMarket(); } } catch (e) {} }, 900);
  setTimeout(loadStats, 8000);
})();
