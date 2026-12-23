/* v2.621 สถานะหน้าต่างเป็นคลาสบน <html> แทนกฎ body:has(...:not(.hidden))
   เหตุ: กฎ :has แบบนั้นทำให้เบราว์เซอร์ไล่ตรวจทั้งหน้าทุกครั้งที่มีอะไรขยับ (วัดได้ ~200ms ต่อวินาทีบนคอม เหลือ ~7ms) ห้ามเขียนกฎ body:has( แบบไหนก็ตามอีก
   v2.622 ย้ายกฎ body:has ที่เหลือมาเป็นคลาส: uiCov (หน้าต่างที่ซ่อนปุ่มลอย) uiPhT (คุยในรูป) uiPsd (ซ่อนแผ่นเพลงโปรไฟล์) uiHit (โหมดแตะจังหวะเนื้อเพลง)
   ใช้: html.uiStory uiDrawer uiDm uiWelcome uiMember uiGroup • เพิ่มหน้าต่าง: เติม MAP (ซ่อนด้วยคลาส hidden) หรือ LIVE (สร้าง/ลบทั้งชิ้น) */
(function () {
  if (window.rwUiState) return; var H = document.documentElement, MAP = { storyViewerModal: 'uiStory', storyEditorModal: 'uiStoryEd', privateChatModal: 'uiDm', fbLeftDrawer: 'uiDrawer', welcomeGate: 'uiWelcome', memberProfileModal: 'uiMember' }, seen = {};
  function dust(n) { return n.nodeType !== 1 || n.className === 'rwMgP'; }
  function one(id) { var e = document.getElementById(id), on = !!e && !e.classList.contains('hidden'); if (H.classList.contains(MAP[id]) !== on) H.classList.toggle(MAP[id], on); }
  var mo = new MutationObserver(function (L) { for (var i = 0; i < L.length; i++) one(L[i].target.id); });
  function bind() { Object.keys(MAP).forEach(function (id) { var e = document.getElementById(id); if (e && seen[id] !== e) { seen[id] = e; mo.observe(e, { attributes: true, attributeFilter: ['class'] }); } one(id); }); }
  /* ชิ้นที่แปะ/ถอดใต้ body โดยตรง */
  function live() { var a = document.body.children, s = 0, g = 0; for (var i = a.length - 1; i >= 0; i--) { if (a[i].id === 'rwStu') s = 1; else if (a[i].classList.contains('gfull')) g = 1; } if (H.classList.contains('uiStu') !== !!s) H.classList.toggle('uiStu', !!s); if (H.classList.contains('uiGroup') !== !!g) H.classList.toggle('uiGroup', !!g); }
  var SET = { uiCov: 'rwHub rwMplay rwSndSheet rwSongEd rwMusPick rwEvSheet rwQs rwMuMan', uiTop: 'rwAct rwPlay rwPf rwPh rwBag rwTeam rwVo rwMk rwDuelPop', uiPhT: 'rwPhT', uiPh: 'rwPh', uiPsd: 'rwPh rwPlay rwPf rwBag rwMk rwPetPnl rwCoinSh' }, ly = null;
  Object.keys(SET).forEach(function (k) { SET[k] = SET[k].split(' '); });
  function hit() { var v = !!(ly && ly.isConnected && ly.querySelector('.hitb')); if (H.classList.contains('uiHit') !== v) H.classList.toggle('uiHit', v); }
  var lm = new MutationObserver(hit);
  function sets() { for (var k in SET) { var v = SET[k].some(function (id) { return document.getElementById(id); }) || (k === 'uiPsd' && !!document.querySelector('body>.rwMg')); if (H.classList.contains(k) !== v) H.classList.toggle(k, v); } var e = document.getElementById('rwLyE'); if (e !== ly) { lm.disconnect(); ly = e; if (e) lm.observe(e, { childList: true, subtree: true }); hit(); } }
  function start() { bind(); live(); sets(); new MutationObserver(function (L) { if (L.every(function (m) { return [].every.call(m.addedNodes, dust) && [].every.call(m.removedNodes, dust); })) return; live(); bind(); sets(); }).observe(document.body, { childList: true }); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start); document.addEventListener('DOMContentLoaded', bind); window.rwUiState = { bind: bind };
})();
