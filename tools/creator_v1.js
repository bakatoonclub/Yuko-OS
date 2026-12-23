/* v2.539 ป้าย ✨ Creator ข้างชื่อทีมงานที่ได้สิทธิ์สร้างเนื้อหา (พากย์เสียง/ลงเพลง) */
(function () {
  if (window.__rwCreator) return; window.__rwCreator = 1;
  var ids = {}; try { ids = JSON.parse(localStorage.getItem('rw_creators') || '{}') || {}; } catch (e) {}
  var css = document.createElement('style'); css.id = 'rwCreatorCss';
  css.textContent = '.rwCr8{display:inline-flex;align-items:center;gap:3px;vertical-align:middle;margin-left:4px;padding:1px 7px;border-radius:99px;font-size:9.5px;font-weight:900;line-height:1.5;white-space:nowrap;color:#fff;background:linear-gradient(90deg,#0ea5e9,#8b5cf6,#ec4899)}';
  document.head.appendChild(css);
  window.rwCreatorBadge = function (who) {
    try { var u = typeof who === 'string' ? (state.users || []).find(function (x) { return x.id === who; }) : who; if (!u) return ''; var C = window.YukoCloud; var id = u.cloudUid || (u.id === state.currentUserId && C && C.user ? C.user.uid : ''); var t = id && ids[id]; return t ? ' <span class="rwCr8" data-wk="' + escapeHtml(id) + '" role="button" tabindex="0" title="ทีมครีเอเตอร์ของ RealWorld">' + (t === 'v' ? '🎙️' : '🎼') + ' Creator</span>' : ''; } catch (e) { return ''; }
  };
  /* v2.612 ชนิดของทีมสำหรับการ์ดออร่า (ไม่ใส่ uid = ลายเซ็นไว้เช็คว่าเปลี่ยน) */
  window.rwCreatorKind = function (uid) { return uid === undefined ? JSON.stringify([ids, arts]) : ids[uid] === 'v' ? 'voice' : ids[uid] ? 'music' : arts[uid] ? 'art' : ''; };
  var loadedAt = 0, arts = {}; try { arts = JSON.parse(localStorage.getItem('rw_drawers') || '{}') || {}; } catch (e) {}
  async function load() {
    var C = window.YukoCloud; if (!C || !C.ready || !C.db || !C.user || Date.now() - loadedAt < 10 * 60000) return; loadedAt = Date.now();
    var out = {}, ok = 0;
    for (var i = 0, src = [['musicEditors', 'm'], ['voiceActors', 'v']]; i < src.length; i++) { try { var s = await C.db.collection(src[i][0]).limit(200).get(); s.docs.forEach(function (d) { out[d.id] = src[i][1]; }); ok++; } catch (e) {} }
    try { var dr = await C.db.collection('drawers').limit(200).get(), o2 = {}; dr.docs.forEach(function (d) { o2[d.id] = 1; }); arts = o2; localStorage.setItem('rw_drawers', JSON.stringify(o2)); } catch (e) {}
    if (ok === 2) { ids = out; try { localStorage.setItem('rw_creators', JSON.stringify(ids)); } catch (e) {} }
  }
  setInterval(load, 15000); setTimeout(load, 4000);
})();
