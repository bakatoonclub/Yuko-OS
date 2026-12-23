/* v2.540 สตูดิโอ RealWorld: ศูนย์รวมงานเสียงพากย์ ตัวละครสัตว์เลี้ยง และเนื้อหาของทีมครีเอเตอร์ + ศูนย์ตรวจเสียงทั้งแอป */
(function () {
  if (window.__rwStudioHub) return; window.__rwStudioHub = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var owner = function () { var C = CU(); return !!(C && C.myRole === 'owner'); };
  var allowed = function () { var C = CU(); return owner() || !!window.rwVoiceActor || !!window.rwMusicEditor || !!window.rwArtist || !!(C && /^(admin|moderator)$/.test(C.myRole || '')); };
  var fx = function (k) { try { return window.rwFx ? window.rwFx.on(k, true) : true; } catch (e) { return true; } };
  var setFx = function (k, v) { try { window.rwFx.set(k, v); } catch (e) { try { var o = JSON.parse(localStorage.getItem('rw_fx') || '{}'); o[k] = v; localStorage.setItem('rw_fx', JSON.stringify(o)); window.dispatchEvent(new Event('rwfx')); } catch (x) {} } };
  var css = document.createElement('style'); css.id = 'rwStudioCss';
  css.textContent = '#rwStd{position:fixed;inset:0;z-index:9750;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,23,.84);color:#fff}@media(min-width:640px){#rwStd{align-items:center}}#rwStd .sh{width:100%;max-width:860px;max-height:min(92dvh,860px);overflow-y:auto;overscroll-behavior:contain;padding:14px 14px max(env(safe-area-inset-bottom),16px);border-radius:30px 30px 0 0;background:radial-gradient(500px 260px at 0 0,rgba(139,92,246,.35),transparent 70%),radial-gradient(500px 260px at 100% 0,rgba(236,72,153,.22),transparent 70%),#0f0c20;border:1px solid rgba(196,181,253,.35);animation:rwStdUp .36s cubic-bezier(.2,1.2,.4,1)}@media(min-width:640px){#rwStd .sh{border-radius:30px}}@keyframes rwStdUp{from{transform:translateY(40px);opacity:0}}'
    + '#rwStd .hd{display:flex;align-items:center;gap:10px}#rwStd .hd div{flex:1;min-width:0}#rwStd .hd b{display:block;font-size:18px}#rwStd .hd small{font-size:11.5px;color:#c4b5fd}#rwStd .hd button{flex:none;width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.1)}#rwStd h4{margin:14px 2px 6px;font-size:12px;letter-spacing:.06em;color:#a5b4fc}'
    + '#rwStd .g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}@media(min-width:640px){#rwStd .g{grid-template-columns:repeat(4,minmax(0,1fr))}}#rwStd .t{position:relative;display:flex;flex-direction:column;gap:4px;text-align:left;min-height:96px;padding:12px;border-radius:22px;background:linear-gradient(150deg,var(--c),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.14);transition:scale .15s;animation:rwStdIn .35s cubic-bezier(.2,1.4,.4,1) backwards}@keyframes rwStdIn{from{opacity:0;transform:scale(.8)}}#rwStd .t:active{scale:.95}#rwStd .t i{font-style:normal;font-size:26px}#rwStd .t b{font-size:13px}#rwStd .t small{font-size:10.5px;color:#d9d6f5;line-height:1.4}#rwStd .t em{position:absolute;right:9px;top:9px;min-width:20px;height:20px;padding:0 6px;border-radius:99px;background:#ef4444;font-style:normal;font-size:11px;font-weight:900;display:flex;align-items:center;justify-content:center}#rwStd .t.soon{opacity:.6}'
    + '#rwStd .r{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:18px;background:rgba(255,255,255,.06);margin-top:7px}#rwStd .r span{flex:1;min-width:0;font-size:13px;font-weight:700}#rwStd .r small{display:block;font-size:10.5px;color:#94a3b8;font-weight:500}#rwStd .r button{flex:none;min-width:40px;height:36px;padding:0 12px;border-radius:99px;background:rgba(255,255,255,.12);font-size:12px;font-weight:800}#rwStd .r button.on{background:#10b981}';
  document.head.appendChild(css);
  var el = null, view = 'home', counts = {};
  function close() { if (el) el.remove(); el = null; }
  function sfx(n) { try { window.rwMagic.sfx[n](); } catch (e) {} }
  var SOUNDS = [
    ['เสียงเอฟเฟกต์ปุ่มและเมนู', 'แตะ เปิดหน้าต่าง ของขวัญ รีแอคชัน', 'sfx', function () { sfx('tap'); setTimeout(function () { sfx('up'); }, 180); }],
    ['เสียงน้องสัตว์เลี้ยง', 'เสียงตอนเล่น ให้อาหาร จิ้มน้อง', 'petsnd', function () { window.rwPetCore && window.rwPetCore.ready && window.rwPetCore.ready(); window.rwPetCore && window.rwPetCore.beep(520, 880); }],
    ['เสียงพากย์น้อง', 'เสียงคนพากย์เมื่อน้องพูด', 'voice', function () { var r = (JSON.parse(localStorage.getItem('rw_pv_live') || '{"rows":[]}').rows || [])[0]; if (r) new Audio(r.u).play().catch(function () {}); else showToast('ยังไม่มีเสียงพากย์ที่ใช้งาน', 'info'); }],
    ['เสียงแจ้งเตือนและสายเรียกเข้า', 'ดังเสมอเพื่อไม่พลาดข้อความ ปรับที่การตั้งค่าแจ้งเตือน', '', function () { try { playNotifBeep(); } catch (e) {} }]
  ];
  var voiceOn = function () { try { return localStorage.getItem('rw_pv_off') !== '1'; } catch (e) { return true; } };
  var isOn = function (k) { return k === 'voice' ? voiceOn() : fx(k); };
  function tiles() {
    var o = owner(), C = CU(), staff = !!(C && /^(admin|moderator)$/.test(C.myRole || '')), vo = !!window.rwCanVoiceStudio?.(), mu = o || !!window.rwMusicEditor;
    /* [หมวดตามสิทธิ์, รายการ] รายการ: [ไอคอน, ชื่อ, คำอธิบาย, สี, มีสิทธิ์ไหม, ตัวเลขค้าง, คีย์] */
    var T = [
      ['👑 เฉพาะเจ้าของ (อนุมัติและให้สิทธิ์)', [
        ['✅', 'อนุมัติเสียง', 'ฟังแล้วอนุมัติก่อนเผยแพร่', 'rgba(16,185,129,.45)', o, counts.voice, 'review'],
        ['📨', 'คำขออนุมัติ', 'เพลงและคำขอจากทีม', 'rgba(248,113,113,.45)', o, counts.appr, 'appr'],
        ['👥', 'ทีมนักพากย์', 'ให้สิทธิ์และป้าย Creator', 'rgba(14,165,233,.45)', o, 0, 'actors'],
        ['🔑', 'สิทธิ์ลงเพลง', 'เลือกสมาชิกคนไหนก็ได้', 'rgba(250,204,21,.4)', o, 0, 'grant'],
        ['🖼️', 'อนุมัติผลงานวาด', 'ชุดและรูปไอเท็มจากนักวาด', 'rgba(192,132,252,.45)', o, counts.art, 'artrev'],
        ['🎨', 'ทีมนักวาด', 'ให้สิทธิ์ส่งชุด', 'rgba(45,212,191,.4)', o, 0, 'artteam'],
        ['🗂️', 'จัดการคลังเพลง', 'ฟัง ซ่อน ลบ', 'rgba(148,163,184,.35)', o, 0, 'musman']]],
      ['🎙️ Creator นักพากย์ (ได้รับอนุญาตเท่านั้น)', [
        ['<img src="icons/realtake.svg" alt="" width="34" height="34">', 'RealTake Studio Pro', 'อัดและมิกซ์หลายแทร็ก', 'rgba(167,139,250,.5)', !!window.rwRealTake?.can(), 0, 'rtk'],
        ['🎙️', 'พากย์เสียง', 'อัดเสียงให้น้องพูด', 'rgba(236,72,153,.45)', vo, 0, 'new'],
        ['📂', 'เสียงของฉัน', 'สถานะและลบที่รออนุมัติ', 'rgba(139,92,246,.45)', vo, 0, 'mine']]],
      ['🎼 ทีมเพลง (ได้รับอนุญาตเท่านั้น)', [
        ['🎼', 'ลงเพลง', 'ส่งเพลง OFFICIAL รออนุมัติ', 'rgba(99,102,241,.45)', mu, 0, 'song']]],
      ['🎨 นักวาด (ได้รับอนุญาตเท่านั้น)', [
        ['🎨', 'ส่งชุดและไอเท็ม', 'ลากรูปมาวาง จัดบนตัวน้อง', 'rgba(168,85,247,.5)', o || !!window.rwArtist, 0, 'artnew'],
        ['🗃️', 'ผลงานของฉัน', 'ดูสถานะและแก้ไข', 'rgba(56,189,248,.4)', o || !!window.rwArtist, 0, 'artmy']]],
      ['😂 มีม (ทีมงานและ Creator)', [
        ['😂', 'คลังมีม', o ? 'เพิ่มและอนุมัติมีม' : 'ส่งมีมรออนุมัติ', 'rgba(251,146,60,.4)', o || staff || (C && C.myRole === 'creator'), counts.meme, 'meme']]],
      ['🐾 ทุกคนในสตูดิโอ', [
        ['🛍️', 'ตลาดสัตว์เลี้ยง', 'ดูตัวละครและไอเท็ม', 'rgba(244,114,182,.4)', true, 0, 'market'],
        ['🐾', 'น้องของฉัน', 'ลองฟังเสียงกับน้อง', 'rgba(56,189,248,.4)', true, 0, 'pet'],
        ['🎭', 'โรงปั้นตัวละคร', 'เร็ว ๆ นี้', 'rgba(251,191,36,.4)', true, 0, 'soon']]]];
    var n = 0;
    return T.map(function (g) {
      var list = g[1].filter(function (t) { return t[4]; }); if (!list.length) return '';
      return '<h4>' + g[0] + '</h4><div class="g">' + list.map(function (t) { return '<button type="button" class="t' + (t[6] === 'soon' ? ' soon' : '') + '" data-s="go" data-k="' + t[6] + '" style="--c:' + t[3] + ';animation-delay:' + (n++ * 35) + 'ms"><i>' + t[0] + '</i><b>' + t[1] + '</b><small>' + E(t[2]) + '</small>' + (t[5] ? '<em>' + (t[5] > 99 ? '99+' : t[5]) + '</em>' : '') + '</button>'; }).join('') + '</div>';
    }).join('') + '<h4>🔊 เสียง</h4><div class="g"><button type="button" class="t" data-s="sound" style="--c:rgba(34,211,238,.45)"><i>🔊</i><b>ตรวจเสียงทั้งแอป</b><small>ฟังทดสอบและเปิด/ปิด</small></button></div>';
  }
  var TILES = null;
  function draw() {
    if (!el) return; var bd = el.querySelector('.bd');
    el.querySelector('.hd small').textContent = view === 'sound' ? 'ตรวจและตั้งค่าเสียงในเครื่องนี้' : (owner() ? 'เจ้าของแพลตฟอร์ม • อนุมัติก่อนเผยแพร่ทุกชิ้น' : 'ทีมครีเอเตอร์ • ส่งแล้วรอเจ้าของอนุมัติ');
    if (view === 'sound') {
      bd.innerHTML = '<button type="button" data-s="home" style="margin-top:10px;font-size:12.5px;font-weight:800;color:#c4b5fd">‹ กลับ</button>' + SOUNDS.map(function (s, i) { return '<div class="r"><button type="button" data-s="play" data-i="' + i + '" aria-label="ฟังทดสอบ">▶</button><span>' + s[0] + '<small>' + s[1] + '</small></span>' + (s[2] ? '<button type="button" data-s="tg" data-i="' + i + '" class="' + (isOn(s[2]) ? 'on' : '') + '">' + (isOn(s[2]) ? 'เปิด' : 'ปิด') + '</button>' : '') + '</div>'; }).join('');
      return;
    }
    bd.innerHTML = tiles();
  }
  async function count() {
    var C = CU(); if (!C || !owner()) return;
    var q = [['voice', C.db.collection('petVoice').where('status', '==', 'pending')], ['meme', C.db.collection('memes').where('status', '==', 'pending')], ['appr', C.db.collection('approvals').where('status', '==', 'pending')], ['art', C.db.collection('artItems').where('status', '==', 'pending')]];
    for (var i = 0; i < q.length; i++) { try { counts[q[i][0]] = (await q[i][1].limit(100).get()).size; } catch (e) {} }
    if (view === 'home') draw();
  }
  function open(v) {
    if (!allowed()) return showToast('สตูดิโอสำหรับทีมครีเอเตอร์ที่เจ้าของให้สิทธิ์ค่ะ', 'warn');
    close(); view = v || 'home'; el = document.createElement('div'); el.id = 'rwStd';
    el.innerHTML = '<div class="sh"><div class="hd"><div><b>✨ สตูดิโอ RealWorld</b><small></small></div><button type="button" data-s="x" aria-label="ปิด">✕</button></div><div class="bd"></div></div>';
    document.body.appendChild(el); draw(); count();
    el.addEventListener('click', function (e) {
      if (e.target === el) return close(); var b = e.target.closest('[data-s]'); if (!b) return; var k = b.dataset.s;
      if (k === 'x') close(); else if (k === 'sound') { view = 'sound'; draw(); } else if (k === 'home') { view = 'home'; draw(); }
      else if (k === 'play') { try { SOUNDS[b.dataset.i][3](); } catch (er) { showToast('เล่นเสียงนี้ไม่ได้ในเครื่องนี้', 'warn'); } }
      else if (k === 'tg') { var s = SOUNDS[b.dataset.i]; if (s[2] === 'voice') { try { localStorage.setItem('rw_pv_off', voiceOn() ? '1' : '0'); } catch (er) {} } else setFx(s[2], !fx(s[2])); setTimeout(draw, 80); }
      else if (k === 'go') {
        var GO = { review: function () { window.rwVoiceStudio('review'); }, actors: function () { window.rwVoiceStudio('actors'); }, rtk: function () { window.rwRealTake.open(); }, new: function () { window.rwVoiceStudio('new'); }, mine: function () { window.rwVoiceStudio('mine'); },
          appr: function () { window.rwApprovals(); }, artnew: function () { window.rwArtStudio.open('new'); }, artmy: function () { window.rwArtStudio.open('my'); }, artrev: function () { window.rwArtStudio.open('rev'); }, artteam: function () { window.rwArtStudio.open('team'); }, grant: function () { window.rwMusicGrants(); }, musman: function () { window.rwMusicManage(); }, song: function () { window.rwSongEditor(null); },
          meme: function () { window.rwStickers.open(null, 'sys'); }, market: function () { window.rwPetCore && window.rwPetCore.market(); }, pet: function () { window.rwPetHub && window.rwPetHub(); } };
        var f = GO[b.dataset.k]; if (!f) return showToast('กำลังวางแผนอยู่ เร็ว ๆ นี้ค่ะ', 'info'); close(); setTimeout(f, 60);
      }
    });
  }
  /* แจ้งผลอนุมัติให้คนส่ง (งานทุกชนิดในสตูดิโอเรียกตัวนี้) */
  window.rwTellTeam = function (uid, text) { var C = CU(); if (!C || !uid || uid === C.user.uid || !window.yukoInboxSend) return; try { window.yukoInboxSend(uid, 'mod', String(text).slice(0, 138)); } catch (e) {} };
  window.addEventListener('yukocloud:role', function () {
    if (!el) return;
    if (allowed()) draw();
    else close();
  });
  window.rwStudio = open;
})();
