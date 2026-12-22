/* v2.531 เสียงพากย์น้อง: สตูดิโออัด/อัปโหลด (ทีมงานที่ได้สิทธิ์) • เจ้าของอนุมัติ • น้องเล่นเสียงเมื่อพูดข้อความตรงกัน (ตามอารมณ์) */
(function () {
  if (window.__rwVoice) return; window.__rwVoice = 1;
  var $ = function (id) { return document.getElementById(id); };
  var E = function (s) { return escapeHtml(String(s == null ? '' : s)); };
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  var isOwner = function () { var C = CU(); return !!(C && C.myRole === 'owner'); };
  var MOODS = [['joy', '😆 ร่าเริง'], ['happy', '😊 อารมณ์ดี'], ['ok', '🙂 สบายๆ'], ['sad', '🥺 หิว/เศร้า'], ['sulk', '😒 งอน'], ['angry', '😠 หงุดหงิด'], ['sick', '🤒 ป่วย'], ['sleep', '😴 ง่วง'], ['eat', '😋 กิน']];
  var URL_OK = /^https:\/\/res\.cloudinary\.com\/v2kacv7m\/video\/upload\/[A-Za-z0-9_,:.\/-]+$/;
  var norm = function (t) { var n = ''; try { var u = (state.users || []).find(function (x) { return x.id === state.currentUserId; }); n = String((u && u.displayName) || '').split(' ')[0]; } catch (e) {} var v = String(t || '').toLowerCase(); if (n.length > 1) v = v.split(n.toLowerCase()).join(''); return v.replace(/[^a-z0-9ก-๙]+/g, '').slice(0, 120); };
  var ls = function (k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
  var put = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  /* ---------- เล่นเสียง ---------- */
  var live = ls('rw_pv_live', { t: 0, rows: [] }), loading = false, au = null, recent = [];
  async function refresh(force) {
    var C = CU(); if (!C || loading || (!force && Date.now() - live.t < 6 * 3600000)) return; loading = true;
    try { var s = await C.db.collection('petVoice').where('status', '==', 'live').limit(500).get(); live = { t: Date.now(), rows: s.docs.map(function (d) { var v = d.data(); return { n: v.norm, m: v.moods || [], p: v.persona || '', u: v.url, g: v.tg || '' }; }).filter(function (x) { return URL_OK.test(x.u || ''); }) }; put('rw_pv_live', live); }
    catch (e) { live.t = Date.now() - 5.5 * 3600000; }
    loading = false;
  }
  setInterval(refresh, 60000); setTimeout(refresh, 5000);
  var off = function () { try { return localStorage.getItem('rw_pv_off') === '1'; } catch (e) { return false; } };
  var skinNow = function () { try { return window.rwPetCore.S().skin; } catch (e) { return ''; } };
  function pickVoice(text, mood, persona) {
    var n = norm(text); if (!n) return null;
    var fit = live.rows.filter(function (x) { return (!x.g || x.g === skinNow()) && (!x.m.length || x.m.indexOf(mood) >= 0) && (!x.p || x.p === persona); });
    var hit = fit.filter(function (x) { return x.n === n; });
    if (!hit.length) hit = fit.filter(function (x) { return x.n.length >= 4 && (n.indexOf(x.n) >= 0 || (n.length >= 4 && x.n.indexOf(n) >= 0)); });
    if (!hit.length) return null;
    var own = hit.filter(function (x) { return x.g; }); if (own.length) hit = own; /* เสียงที่พากย์ให้ตัวนี้โดยเฉพาะมาก่อน */
    var fresh = hit.filter(function (x) { return recent.indexOf(x.u) < 0; }), pool = fresh.length ? fresh : hit, v = pool[Math.floor(Math.random() * pool.length)];
    recent.push(v.u); if (recent.length > 3) recent.shift(); return v;
  }
  window.rwPetSay = function (text, mood, persona) {
    try {
      var said = ls('rw_pv_said', {}), t = String(text || '').slice(0, 120); if (t.length > 1) { said[t] = (said[t] || 0) + 1; var ks = Object.keys(said); if (ks.length > 120) ks.sort(function (a, b) { return said[a] - said[b]; }).slice(0, 30).forEach(function (k) { delete said[k]; }); put('rw_pv_said', said); }
      if (off() || window.__rwMute || document.hidden) return;
      if (window.rwPetTalk.on()) return; var v = pickVoice(t, mood, persona); if (v) window.rwPetTalk.play(v, mood); else if (t.length > 1) window.rwPetTalk.babble(t, mood);
    } catch (e) {}
  };

  /* v2.543 เสียงประจำตัวละคร: เสียงที่ผูกกับตัวนั้นก่อน แล้วค่อยเสียงตามนิสัย+อารมณ์ */
  window.rwVoiceOf = function (skin, persona, mood) {
    if (off() || window.__rwMute || document.hidden) return false; var R = live.rows, l = R.filter(function (x) { return x.g && x.g === skin; });
    if (!l.length) l = R.filter(function (x) { return !x.g && x.p && x.p === persona; }); if (!l.length) return false;
    var m = l.filter(function (x) { return x.m.indexOf(mood) >= 0; }); if (m.length) l = m; var v = l[Math.floor(Math.random() * l.length)];
    return window.rwPetTalk.play(v, mood);
  };
  window.rwVoiceRefresh = function () { return refresh(true); };
  window.rwVoiceHas = function (tg) { return live.rows.some(function (x) { return x.g === tg; }); };
  window.rwVoicePlayTg = function (tg, mood) { /* true = มีเสียงพากย์และเล่นแล้ว • เลือกเสียงที่ตรงอารมณ์ก่อน */
    try { if (off() || window.__rwMute || document.hidden) return false; var list = live.rows.filter(function (x) { return x.g === tg; }); if (!list.length) return false; var md = list.filter(function (x) { return x.m.indexOf(mood) >= 0; }); if (md.length) list = md; var v = list[Math.floor(Math.random() * list.length)]; return window.rwPetTalk.play(v, mood || '') !== false; } catch (e) { return false; }
  };

  /* ---------- สตูดิโอ ---------- */
  var actor = false, actorFor = '';
  setInterval(function () {
    var C = CU(); if (!C || actorFor === C.user.uid) return; actorFor = C.user.uid; actor = false;
    C.db.collection('voiceActors').doc(C.user.uid).get().then(function (d) { actor = !!d.exists; if (window.rwCreatorSet) window.rwCreatorSet('voice', actor); }).catch(function () { actorFor = ''; });
  }, 8000);
  var css = document.createElement('style'); css.id = 'rwVoCss';
  css.textContent = '#rwVo{position:fixed;inset:0;z-index:9760;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,23,.84);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);color:#fff}#rwVo .sh{width:100%;max-width:520px;height:min(94dvh,900px);display:flex;flex-direction:column;border-radius:30px 30px 0 0;overflow:hidden;background:radial-gradient(420px 220px at 10% 0,rgba(236,72,153,.3),transparent 70%),radial-gradient(420px 240px at 100% 0,rgba(56,189,248,.22),transparent 70%),#110e22;border:1px solid rgba(196,181,253,.35);animation:rwVoUp .36s cubic-bezier(.2,1.2,.4,1)}@keyframes rwVoUp{from{transform:translateY(46px);opacity:0}}'
    + '@media(min-width:640px){#rwVo{align-items:center}#rwVo .sh{border-radius:30px;height:min(90dvh,820px)}}@media(min-width:900px){#rwVo .sh{max-width:940px}#rwVo .two{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:start}#rwVo .two>.colB{position:sticky;top:0}}'
    + '#rwVo .hd{display:flex;align-items:center;gap:10px;padding:14px 14px 8px}#rwVo .hd .logo{width:44px;height:44px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:23px;background:linear-gradient(135deg,#8b5cf6,#ec4899);box-shadow:0 0 22px -4px #ec4899}#rwVo .hd div{flex:1;min-width:0}#rwVo .hd b{display:block;font-size:16px}#rwVo .hd small{display:block;font-size:11px;color:#c4b5fd;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rwVo .hd button{flex:none;width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.1)}'
    + '#rwVo .tb{display:flex;gap:6px;padding:0 14px 8px;overflow-x:auto;flex:none;scrollbar-width:none}#rwVo .tb button{flex:none;padding:8px 14px;border-radius:99px;font-size:12px;font-weight:800;background:rgba(255,255,255,.07);transition:background .2s,scale .15s}#rwVo .tb button.a{background:linear-gradient(135deg,#8b5cf6,#ec4899)}'
    + '#rwVo .bd{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:4px 14px max(env(safe-area-inset-bottom),16px)}#rwVo .card{margin-bottom:10px;padding:12px;border-radius:22px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09)}#rwVo .st{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:900}#rwVo .st i{flex:none;width:24px;height:24px;border-radius:50%;font-style:normal;font-size:12px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.12)}#rwVo .st.ok i{background:#10b981}'
    + '#rwVo input[type=text],#rwVo select{width:100%;box-sizing:border-box;background:#0d0b18;border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:11px 13px;color:#fff;font-size:16px;margin-top:8px;outline:none}#rwVo input:focus,#rwVo select:focus{border-color:#a78bfa;box-shadow:0 0 0 3px rgba(167,139,250,.25)}#rwVo .lines{display:flex;flex-direction:column;gap:5px;max-height:190px;overflow-y:auto;margin-top:8px;overscroll-behavior:contain}@media(min-width:900px){#rwVo .lines{max-height:300px}}#rwVo .ln{display:flex;gap:8px;align-items:center;text-align:left;padding:9px 11px;border-radius:14px;font-size:12.5px;font-weight:700;background:rgba(255,255,255,.06);border:1px solid transparent}#rwVo .ln span{flex:1;min-width:0}#rwVo .ln em{flex:none;font-style:normal;font-size:10px;font-weight:900;padding:2px 8px;border-radius:99px;background:rgba(251,113,133,.25);color:#fecdd3}#rwVo .ln em.has{background:rgba(16,185,129,.25);color:#a7f3d0}#rwVo .ln.a{border-color:#a78bfa;background:rgba(139,92,246,.25)}'
    + '#rwVo .ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#rwVo .ch button{padding:8px 12px;border-radius:99px;font-size:12px;font-weight:700;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);transition:scale .15s}#rwVo .ch button.a{background:#6366f1;border-color:#fff;scale:1.04}'
    + '#rwVo canvas{display:block;width:100%;height:84px;margin-top:10px;border-radius:18px;background:#0b0915}#rwVo .recw{display:flex;align-items:center;justify-content:center;gap:18px;margin-top:12px}#rwVo .side{width:56px;height:56px;border-radius:50%;font-size:20px;background:rgba(255,255,255,.1)}#rwVo .rec{position:relative;width:96px;height:96px;border-radius:50%;font-size:36px;background:radial-gradient(circle at 35% 30%,#fb7185,#be123c);box-shadow:0 0 0 7px rgba(244,63,94,.18),0 10px 30px -6px #e11d48}#rwVo .rec.on{animation:rwVoP 1s ease-in-out infinite}@keyframes rwVoP{50%{box-shadow:0 0 0 20px rgba(244,63,94,.04),0 10px 30px -6px #e11d48}}#rwVo .tm{text-align:center;font-size:12px;color:#a5b4fc;margin-top:8px;font-variant-numeric:tabular-nums}'
    + '#rwVo .go{width:100%;padding:14px;border-radius:99px;font-weight:900;font-size:14px;background:linear-gradient(135deg,#10b981,#06b6d4);box-shadow:0 8px 22px -8px #10b981}#rwVo button:disabled{opacity:.35;box-shadow:none}@media(max-width:899px){#rwVo .go{position:sticky;bottom:0;z-index:2;box-shadow:0 -10px 22px 6px #110e22}#rwVo .go:disabled{opacity:1;background:#2a2545;color:#a5b4fc}}'
    + '#rwVo .r{display:flex;align-items:center;gap:9px;padding:10px;border-radius:18px;background:rgba(255,255,255,.05);margin-bottom:7px}@media(min-width:900px){#rwVo .list{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}}#rwVo .r span{flex:1;min-width:0;font-size:12.5px;font-weight:700}#rwVo .r small{display:block;color:#94a3b8;font-size:10.5px;font-weight:500}#rwVo .r button{flex:none;min-width:36px;height:36px;padding:0 10px;border-radius:99px;background:rgba(255,255,255,.12);font-size:12px;font-weight:800}#rwVo .r button.pl{background:linear-gradient(135deg,#8b5cf6,#ec4899)}#rwVo .em{text-align:center;color:#94a3b8;font-size:12.5px;padding:34px 10px}#rwVo .em i{display:block;font-style:normal;font-size:40px;margin-bottom:8px}@media(prefers-reduced-motion:reduce){#rwVo,#rwVo *{animation:none!important}}';
  document.head.appendChild(css);
  var tgSel = '';
  var tgName = function (k) { var M = { menu_hub: 'เมนูรวมของน้อง', menu_bag: 'กระเป๋า', menu_market: 'ตลาด', menu_play: 'ลานเล่น', menu_profile: 'โปรไฟล์น้อง', fx_bump: '💥 ตอนวิดเจ็ตชนกันแล้วกระโดดหลบ' }; if (M[k]) return M[k]; var it = ((window.rwPetAllItems && window.rwPetAllItems()) || []).filter(function (x) { return x.id === k; })[0]; return it ? it.ic + ' ' + it.n : k; };
  var tgOpts = function () { var o = ['', 'fx_bump', 'menu_hub', 'menu_bag', 'menu_market', 'menu_play', 'menu_profile'].concat(((window.rwPetAllItems && window.rwPetAllItems()) || []).map(function (x) { return x.id; })); if (tgSel && o.indexOf(tgSel) < 0) o.push(tgSel); return o.map(function (k) { return '<option value="' + E(k) + '"' + (k === tgSel ? ' selected' : '') + '>' + (k ? E(tgName(k)) : 'ตอนน้องพูดข้อความนี้') + '</option>'; }).join(''); };
  var el = null, tab = 'new', sel = { moods: {}, persona: '' }, blob = null, blobUrl = '', peaks = [], dur = 0, mr = null, stopT = 0, textVal = '', rows = [], AC = null, raf = 0, recAt = 0, sending = false, player = null;
  var PERS = [['', 'ทุกนิสัย'], ['cheer', 'ร่าเริง'], ['tsun', 'ซึนเดเระ'], ['yan', 'ยันเดเระ'], ['kuu', 'คุเดเระ'], ['dere', 'ดันเดเระ'], ['intro', 'Introvert'], ['sweet', 'อ้อนมาก'], ['teen', 'วัยรุ่น'], ['chuu', 'เกรียนนิดๆ']];
  var recording = function () { return !!(mr && mr.state === 'recording'); };
  function setBlob(b) { if (blobUrl) URL.revokeObjectURL(blobUrl); blob = b; blobUrl = b ? URL.createObjectURL(b) : ''; if (!b) { peaks = []; dur = 0; } }
  async function close(force) {
    if (!force && blob && !(await yukoConfirm('มีเสียงที่อัดไว้แต่ยังไม่ได้ส่ง ปิดเลยไหม', 'ปิดและทิ้งเสียง', true))) return;
    if (recording()) { mr.onstop = function () { mr.stream.getTracks().forEach(function (t) { t.stop(); }); }; mr.stop(); }
    cancelAnimationFrame(raf); clearTimeout(stopT); if (player) player.pause(); setBlob(null); if (el) el.remove(); el = null; document.removeEventListener('keydown', key, true);
  }
  function key(e) {
    if (!el) return; var typing = /^(INPUT|SELECT|TEXTAREA)$/.test((document.activeElement || {}).tagName || '');
    if (e.key === 'Escape') { e.preventDefault(); close(); } else if (e.code === 'Space' && !typing && tab === 'new') { e.preventDefault(); record(); }
  }
  /* รูปคลื่นเสียง */
  function wave(list, live) {
    var c = el && el.querySelector('canvas'); if (!c) return; var W = c.width = c.clientWidth * 2, H = c.height = c.clientHeight * 2, g = c.getContext('2d'), n = 56, bw = W / n;
    var gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#22d3ee'); gr.addColorStop(.5, '#a78bfa'); gr.addColorStop(1, '#f472b6'); g.fillStyle = gr;
    for (var i = 0; i < n; i++) { var v = list.length ? list[Math.floor(i * list.length / n)] || 0 : 0, h = Math.max(4, Math.min(H * .9, v * H * (live ? 1.6 : .9))); g.fillRect(i * bw + bw * .2, (H - h) / 2, bw * .6, h); }
  }
  /* ตัดช่วงเงียบหัวท้าย + ปรับความดัง → WAV โมโน 22kHz (ถ้าทำไม่ได้ใช้ไฟล์เดิม) */
  async function polish(src) {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      var buf = await AC.decodeAudioData(await src.arrayBuffer()), d = buf.getChannelData(0), peak = 0, i;
      for (i = 0; i < d.length; i += 4) peak = Math.max(peak, Math.abs(d[i]));
      if (peak < .02) return { blob: src, peaks: [], dur: buf.duration, quiet: true };
      var th = peak * .06, a = 0, z = d.length - 1; while (a < z && Math.abs(d[a]) < th) a++; while (z > a && Math.abs(d[z]) < th) z--;
      a = Math.max(0, a - Math.round(buf.sampleRate * .08)); z = Math.min(d.length - 1, z + Math.round(buf.sampleRate * .15));
      var R = 22050, len = Math.max(1, Math.floor((z - a) / buf.sampleRate * R)); if (len / R > 15) return { blob: src, peaks: [], dur: len / R };
      var out = new DataView(new ArrayBuffer(44 + len * 2)), str = function (o, t) { for (var k = 0; k < t.length; k++) out.setUint8(o + k, t.charCodeAt(k)); }, gain = Math.min(4, .92 / peak), pk = [], step = Math.max(1, Math.floor(len / 56)), m = 0;
      str(0, 'RIFF'); out.setUint32(4, 36 + len * 2, true); str(8, 'WAVEfmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true); out.setUint32(24, R, true); out.setUint32(28, R * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true); str(36, 'data'); out.setUint32(40, len * 2, true);
      for (i = 0; i < len; i++) { var v = Math.max(-1, Math.min(1, d[a + Math.floor(i * buf.sampleRate / R)] * gain)); out.setInt16(44 + i * 2, v * 32767, true); m = Math.max(m, Math.abs(v)); if (i % step === step - 1) { pk.push(m); m = 0; } }
      return { blob: new Blob([out.buffer], { type: 'audio/wav' }), peaks: pk, dur: len / R };
    } catch (e) { return { blob: src, peaks: [], dur: 0 }; }
  }
  var liveRows = function () { return live.rows || []; };
  /* ประโยคที่น้องพูดบ่อย ให้นักพากย์ที่ยังไม่มีน้องเลือกได้เลย */
  var SEED = {}; ["คิดถึงจัง มาเล่นกันหน่อย", "เหงาจัง ไม่มีใครมาเล่นด้วยเลย", "หิวแล้วน้า ขออาหารหน่อย", "ไม่สบายอยู่ ขอยาหน่อยนะ", "เหงาจัง คุยกันหน่อย", "เหงาจัง เล่นด้วยหน่อย", "นับดาวเล่นไปก่อนก็ได้", "หิวนิดๆ แต่ไม่เป็นไร รอได้", "แอบอยู่หลังโลโก้ ไม่มีใครเห็นหรอก", "ฝันถึงขนมอร่อยๆ จัง", "ถ้าแตะที่น้องนะ น้องจะดีใจมากเลย", "หายซนแล้วน้า ขอโทษ", "ฮึ่ม! วันนี้ไม่ฟังใครทั้งนั้น", "ซนนิดนึงน้า แกล้งเธอเล่นๆ", "ไม่อยากกินข้าว อยากกินขนม!", "ไม่ค่อยสบายเลย มาดูแลหน่อยน้า", "หิวแล้วอ่ะ แตะเราแล้วให้ข้าวหน่อย", "ว้าย มาแล้ว! คิดถึงจัง", "วันนี้เป็นไงบ้าง"].forEach(function (t) { SEED[t] = 0; });
  function bank() { var o = {}; ((window.rwPetLines && window.rwPetLines.all()) || []).forEach(function (x) { o[x.t] = 0; }); return o; }
  window.rwVoiceKnows = function (t) { var n = norm(t); return liveRows().some(function (x) { return x.n === n && !x.g; }); };
  async function moreLines(btn) { if (btn) { btn.disabled = true; btn.textContent = '✨ กำลังแต่ง…'; } try { var n = await window.rwPetLines.make(); showToast(n ? 'เพิ่มประโยคใหม่ ' + n + ' ประโยค' : 'ยังไม่ได้ประโยคใหม่ ลองอีกครั้ง', n ? 'success' : 'info'); } catch (e) { if (btn) showToast(e && e.code === 'permission-denied' ? 'ต้องวางกฎ Firestore ใหม่ก่อน' : (e && e.message) || 'ลองใหม่อีกครั้ง', 'warn'); } if (el && tab === 'new' && !recording()) draw(); }
  function lines(q) {
    var said = Object.assign({}, bank(), SEED, ls('rw_pv_said', {})), have = {}; liveRows().forEach(function (x) { have[x.n] = (have[x.n] || 0) + 1; });
    var all = Object.keys(said).map(function (t) { return { t: t, n: said[t], h: have[norm(t)] || 0 }; }).filter(function (x) { return norm(x.t) && (!q || x.t.toLowerCase().indexOf(q.toLowerCase()) >= 0); });
    all.sort(function (a, b) { return (a.h ? 1 : 0) - (b.h ? 1 : 0) || b.n - a.n; }); return all.slice(0, 80);
  }
  function lineList(q) {
    var L = lines(q), AU = {}; ((window.rwPetLines && window.rwPetLines.all()) || []).forEach(function (x) { if (x.a) AU[x.t] = 1; });
    return L.length ? L.map(function (x) { return '<button type="button" class="ln' + (textVal === x.t ? ' a' : '') + '" data-v="said" data-id="' + E(x.t) + '"><span>' + E(x.t) + '</span><em class="' + (x.h ? 'has' : '') + '">' + (x.h ? 'มี ' + x.h + ' เสียง' : AU[x.t] ? '🧠 น้องคิดเอง' : 'ยังไม่มีเสียง') + '</em></button>'; }).join('') : '<div style="font-size:12px;color:#94a3b8;padding:6px">ยังไม่มีประโยคให้เลือก พิมพ์เองได้เลย</div>';
  }
  function head() {
    var said = Object.keys(ls('rw_pv_said', {})).filter(function (t) { return norm(t); }), have = {}; liveRows().forEach(function (x) { have[x.n] = 1; });
    var done = said.filter(function (t) { return have[norm(t)]; }).length;
    var s = el.querySelector('.hd small'); if (s) s.textContent = 'ใช้งานอยู่ ' + liveRows().length + ' เสียง • ประโยคที่น้องพูดมีเสียงแล้ว ' + done + '/' + said.length;
  }
  function ready() {
    if (!el) return; var ok1 = !!norm(textVal), go = el.querySelector('[data-v="send"]');
    var s1 = el.querySelector('[data-st="1"]'), s3 = el.querySelector('[data-st="3"]'); if (s1) s1.classList.toggle('ok', ok1); if (s3) s3.classList.toggle('ok', !!blob);
    if (go) { go.disabled = !(ok1 && blob) || sending || recording(); go.textContent = sending ? '⏳ กำลังอัปโหลด…' : !ok1 ? '① เลือกหรือพิมพ์ประโยคก่อน' : !blob ? '③ อัดเสียงก่อน' : isOwner() ? '✅ บันทึกและใช้งานเลย' : '📨 ส่งให้เจ้าของอนุมัติ'; }
  }
  function draw() {
    if (!el) return; var tabs = [['new', '🎙️ พากย์ใหม่'], ['mine', '📂 ของฉัน']]; if (isOwner()) tabs.push(['review', '✅ รออนุมัติ'], ['all', '🔊 ใช้งานอยู่'], ['actors', '👥 นักพากย์']);
    el.querySelector('.tb').innerHTML = tabs.map(function (t) { return '<button type="button" data-v="tab" data-id="' + t[0] + '" class="' + (tab === t[0] ? 'a' : '') + '">' + t[1] + '</button>'; }).join('');
    head(); var bd = el.querySelector('.bd'), st = bd.scrollTop;
    if (tab === 'new') {
      var rec = recording();
      bd.innerHTML = '<div class="two"><div class="colA"><div class="card"><div class="st" data-st="1"><i>1</i>ประโยคที่น้องจะพูด</div><input type="text" data-t maxlength="120" placeholder="พิมพ์ หรือแตะจากรายการ" value="' + E(textVal) + '"><div class="lines">' + lineList('') + '</div><button type="button" data-v="more" style="width:100%;min-height:44px;margin-top:8px;border-radius:99px;font-size:13.5px;font-weight:800;background:rgba(139,92,246,.35)">✨ แต่งประโยควัยรุ่นเพิ่ม</button></div>'
        + '<div class="card"><div class="st ok"><i>2</i>อารมณ์และนิสัย <small style="font-weight:600;color:#94a3b8">(ไม่เลือก = ใช้ได้ทุกแบบ)</small></div><div class="ch">' + MOODS.map(function (m) { return '<button type="button" data-v="mood" data-id="' + m[0] + '" class="' + (sel.moods[m[0]] ? 'a' : '') + '">' + m[1] + '</button>'; }).join('') + '</div><select data-pe aria-label="นิสัย">' + PERS.map(function (p) { return '<option value="' + p[0] + '"' + (sel.persona === p[0] ? ' selected' : '') + '>' + p[1] + '</option>'; }).join('') + '</select></div></div>'
        + '<div class="colB"><div class="card"><div class="st ok"><i>🎯</i>ใช้เสียงนี้กับ</div><select data-tg aria-label="ใช้กับ">' + tgOpts() + '</select></div><div class="card"><div class="st" data-st="3"><i>3</i>อัดเสียง</div><canvas></canvas><div class="recw"><button type="button" class="side" data-v="hear" aria-label="ฟังเสียงที่อัด"' + (blob && !rec ? '' : ' disabled') + '>▶</button><button type="button" class="rec' + (rec ? ' on' : '') + '" data-v="rec" aria-label="อัดหรือหยุด">' + (rec ? '⏹️' : '🎙️') + '</button><button type="button" class="side" data-v="redo" aria-label="ทิ้งแล้วอัดใหม่"' + (blob && !rec ? '' : ' disabled') + '>🗑️</button></div>'
        + '<div class="tm" data-tm>' + (rec ? 'กำลังอัด… 0.0 / 10 วิ' : blob ? 'ความยาว ' + (dur ? dur.toFixed(1) + ' วิ' : '-') + ' • ตัดช่วงเงียบและปรับความดังให้แล้ว' : 'แตะไมค์เพื่อเริ่ม (คอม: กด Space)') + '</div><div class="ch" style="justify-content:center"><button type="button" data-v="file">📁 อัปโหลดไฟล์เสียงแทน</button></div></div>'
        + '<button type="button" class="go" data-v="send"></button><div style="font-size:10.5px;color:#64748b;margin-top:8px;text-align:center">การส่งถือว่าเป็นเสียงของคุณเองและยินยอมให้ใช้ในแอป</div></div></div>';
      wave(peaks); ready();
    } else if (tab === 'actors') {
      bd.innerHTML = '<input type="text" data-q placeholder="ค้นหาชื่อสมาชิก"><div data-rows class="list" style="margin-top:10px"></div>'; drawActors('');
    } else {
      bd.innerHTML = rows.length ? '<div class="list">' + rows.map(function (r, i) { var md = MOODS.filter(function (m) { return (r.moods || []).indexOf(m[0]) >= 0; }).map(function (m) { return m[1].split(' ')[0]; }).join(''); return '<div class="r"><button type="button" class="pl" data-v="play" data-id="' + i + '" aria-label="ฟัง">▶</button><span>' + E(r.text) + '<small>' + E((r.byName || '') + ' • ' + (md || 'ทุกอารมณ์') + ' • ' + (r.status === 'live' ? '🟢 ใช้งานอยู่' : '🟡 รออนุมัติ')) + '</small></span>' + (isOwner() && r.status !== 'live' ? '<button type="button" data-v="ok" data-id="' + i + '">อนุมัติ</button>' : '') + (isOwner() || r.status !== 'live' ? '<button type="button" data-v="del" data-id="' + i + '" aria-label="ลบ">🗑</button>' : '') + '</div>'; }).join('') + '</div>' : '<div class="em"><i>' + (tab === 'review' ? '🎉' : '🎧') + '</i>' + (tab === 'review' ? 'ไม่มีเสียงรออนุมัติ' : 'ยังไม่มีเสียง กด “พากย์ใหม่” เพื่อเริ่ม') + '</div>';
    }
    bd.scrollTop = st;
  }
  var actorSet = {};
  function drawActors(q) {
    var box = el && el.querySelector('[data-rows]'); if (!box) return; q = q.toLowerCase();
    var list = (state.users || []).filter(function (u) { return u.cloudUid && u.cloudUid !== CU().user.uid && (!q || String(u.displayName + ' ' + u.username).toLowerCase().indexOf(q) >= 0); });
    list.sort(function (a, b) { return (actorSet[b.cloudUid] ? 1 : 0) - (actorSet[a.cloudUid] ? 1 : 0); });
    box.innerHTML = list.slice(0, 40).map(function (u) { return '<div class="r"><span>' + E(u.displayName || u.username) + '<small>@' + E(u.username || '') + '</small></span><button type="button" data-v="actor" data-id="' + E(u.cloudUid) + '">' + (actorSet[u.cloudUid] ? '✓ เป็นนักพากย์' : 'ให้สิทธิ์') + '</button></div>'; }).join('') || '<p style="color:#94a3b8;font-size:12px;padding:14px">ไม่พบสมาชิก</p>';
  }
  async function load() {
    var C = CU(); if (!C) return; rows = []; draw();
    try {
      if (tab === 'actors') { var a = await C.db.collection('voiceActors').limit(200).get(); actorSet = {}; a.docs.forEach(function (d) { actorSet[d.id] = 1; }); return draw(); }
      var col = C.db.collection('petVoice'), s = tab === 'mine' ? await col.where('by', '==', C.user.uid).limit(200).get() : await col.where('status', '==', tab === 'review' ? 'pending' : 'live').limit(300).get();
      rows = s.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }).sort(function (x, y) { return y.ts - x.ts; }); draw();
    } catch (e) { var bd = el && el.querySelector('.bd'); if (bd) bd.innerHTML = '<p style="padding:20px;font-size:12px;color:#fda4af">โหลดไม่สำเร็จ (ต้องวางกฎ Firestore ชุดใหม่ก่อน)</p>'; }
  }
  async function record() {
    if (recording()) { mr.stop(); return; }
    if (sending) return;
    if (!navigator.mediaDevices || !window.MediaRecorder) return showToast('เบราว์เซอร์นี้อัดเสียงไม่ได้ ใช้ปุ่มอัปโหลดไฟล์แทนค่ะ', 'warn');
    try {
      if (player) player.pause();
      var st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
      if (!el) return st.getTracks().forEach(function (t) { t.stop(); });
      var ch = [], an = null, lv = [];
      try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); an = AC.createAnalyser(); an.fftSize = 512; AC.createMediaStreamSource(st).connect(an); } catch (e) {}
      try { mr = new MediaRecorder(st, { audioBitsPerSecond: 96000 }); } catch (e) { mr = new MediaRecorder(st); } mr.ondataavailable = function (e) { if (e.data && e.data.size) ch.push(e.data); };
      mr.onstop = async function () {
        clearTimeout(stopT); cancelAnimationFrame(raf); st.getTracks().forEach(function (t) { t.stop(); }); if (!el) return;
        var res = await polish(new Blob(ch, { type: mr.mimeType || 'audio/mp4' })); if (!el) return;
        if (res.quiet) { showToast('ไม่ได้ยินเสียงเลย ลองอัดใหม่ใกล้ไมค์อีกนิดค่ะ', 'warn'); setBlob(null); } else { setBlob(res.blob); peaks = res.peaks; dur = res.dur; }
        draw();
      };
      setBlob(null); mr.start(); recAt = Date.now(); stopT = setTimeout(function () { if (recording()) mr.stop(); }, 10000); draw();
      var buf = an ? new Uint8Array(an.fftSize) : null;
      (function tick() {
        if (!recording() || !el) return;
        if (an) { an.getByteTimeDomainData(buf); var mx = 0; for (var i = 0; i < buf.length; i++) mx = Math.max(mx, Math.abs(buf[i] - 128) / 128); lv.push(mx); if (lv.length > 56) lv.shift(); wave(lv, true); }
        var t = el.querySelector('[data-tm]'); if (t) t.textContent = 'กำลังอัด… ' + ((Date.now() - recAt) / 1000).toFixed(1) + ' / 10 วิ';
        raf = requestAnimationFrame(tick);
      })();
    } catch (e) { showToast('เปิดไมค์ไม่ได้ อนุญาตไมโครโฟนก่อน หรือใช้ปุ่มอัปโหลดไฟล์', 'warn'); }
  }
  async function send() {
    var C = CU(), text = textVal.trim(); if (!C || !blob || sending) return; if (!norm(text)) return showToast('พิมพ์ข้อความก่อนค่ะ', 'warn');
    sending = true; ready();
    try {
      var fd = new FormData(); fd.append('file', blob, 'voice'); fd.append('upload_preset', 'yuko_unsigned'); fd.append('folder', 'yuko/voice/' + C.user.uid);
      var r = await fetch('https://api.cloudinary.com/v1_1/v2kacv7m/video/upload', { method: 'POST', body: fd }), j = await r.json();
      if (!r.ok || !j.public_id) throw new Error((j.error && j.error.message) || 'อัปโหลดไม่สำเร็จ');
      if (j.duration && j.duration > 15) throw new Error('เสียงยาวเกิน 15 วินาที');
      var me = (state.users || []).find(function (u) { return u.id === state.currentUserId; }) || {};
      await C.db.collection('petVoice').add({ text: text.slice(0, 120), norm: norm(text), moods: Object.keys(sel.moods).filter(function (k) { return sel.moods[k]; }), persona: sel.persona, ...(tgSel ? { tg: tgSel } : {}), url: 'https://res.cloudinary.com/v2kacv7m/video/upload/f_mp3/' + j.public_id + '.mp3', status: isOwner() ? 'live' : 'pending', by: C.user.uid, byName: String(me.displayName || me.username || 'ทีมงาน').slice(0, 60), ts: Date.now() });
      setBlob(null); textVal = ''; sending = false; showToast(isOwner() ? 'บันทึกเสียงแล้ว ✨ เลือกประโยคต่อไปได้เลย' : 'ส่งแล้ว รอเจ้าของอนุมัติค่ะ', 'success'); await refresh(true); draw();
    } catch (e) { showToast('ส่งไม่สำเร็จ: ' + ((e && (e.code === 'permission-denied' ? 'ยังไม่มีสิทธิ์ หรือยังไม่ได้วางกฎใหม่' : e.message)) || ''), 'warn'); sending = false; draw(); }
  }
  async function open(startTab, target) {
    var C = CU(); if (!C) return showToast('เข้าสู่ระบบ Cloud ก่อนค่ะ', 'warn');
    if (!isOwner() && !window.rwVoiceActor) { actor = false; if (!window.__rwViewAs) try { var d = await C.db.collection('voiceActors').doc(C.user.uid).get(); actor = d.exists; if (actor && window.rwCreatorSet) window.rwCreatorSet('voice', true); } catch (e) {} if (!actor) return showToast('เฉพาะนักพากย์ที่เจ้าของให้สิทธิ์ค่ะ', 'warn'); }
    if (el) await close(true); tab = startTab || 'new'; tgSel = target || ''; setBlob(null); sending = false; el = document.createElement('div'); el.id = 'rwVo';
    el.innerHTML = '<div class="sh"><div class="hd"><span class="logo">🎙️</span><div><b>สตูดิโอพากย์น้อง</b><small></small></div><button type="button" data-v="mute" title="เปิด/ปิดเสียงพากย์ในเครื่องนี้" aria-label="เปิดปิดเสียงพากย์">' + (off() ? '🔇' : '🔊') + '</button><button type="button" data-v="x">✕</button></div><div class="tb"></div><div class="bd"></div><input type="file" accept="audio/*" hidden></div>';
    if (window.rwPetLines) window.rwPetLines.load(true).then(function () { if (el && tab === 'new' && !recording() && !blob) draw(); });
    document.body.appendChild(el); draw(); if (tab !== 'new') load(); else try { if (window.rwPetLines && Date.now() - (+localStorage.getItem('rw_vl_auto') || 0) > 864e5 && lines('').filter(function (x) { return !x.h; }).length < 25) { localStorage.setItem('rw_vl_auto', String(Date.now())); moreLines(null); } } catch (e) {} /* ประโยคเหลือน้อย = แต่งเพิ่มให้เองวันละครั้ง */ document.addEventListener('keydown', key, true); refresh(true).then(function () { if (el && tab === 'new') head(); });
    var file = el.querySelector('input[type=file]');
    file.addEventListener('change', function () { var f = file.files && file.files[0]; file.value = ''; if (!f) return; if (f.size > 3 * 1048576) return showToast('ไฟล์ใหญ่เกิน 3MB', 'warn'); polish(f).then(function (res) { if (!el) return; setBlob(res.blob); peaks = res.peaks; dur = res.dur; draw(); }); });
    el.addEventListener('input', function (e) { if (e.target.hasAttribute('data-t')) { textVal = e.target.value; var bx = el.querySelector('.lines'); if (bx) bx.innerHTML = lineList(textVal); ready(); } if (e.target.hasAttribute('data-q')) drawActors(e.target.value); });
    el.addEventListener('change', function (e) { if (e.target.hasAttribute('data-pe')) sel.persona = e.target.value; if (e.target.hasAttribute('data-tg')) tgSel = e.target.value; });
    el.addEventListener('click', async function (e) {
      if (e.target === el) return close(); var b = e.target.closest('[data-v]'); if (!b) return; var k = b.dataset.v, id = b.dataset.id, C = CU(); if (!C) return;
      if (k === 'x') close(); else if (k === 'hear') { if (blobUrl) { if (!player) player = new Audio(); player.src = blobUrl; player.play().catch(function () {}); } } else if (k === 'redo') { setBlob(null); draw(); } else if (k === 'mute') { try { localStorage.setItem('rw_pv_off', off() ? '0' : '1'); } catch (er) {} b.textContent = off() ? '🔇' : '🔊'; }
      else if (k === 'tab') { if (recording()) mr.stop(); tab = id; el.querySelector('.bd').scrollTop = 0; if (tab === 'new') draw(); else load(); } else if (k === 'more') moreLines(b); else if (k === 'said') { textVal = id; var bl = ((window.rwPetLines && window.rwPetLines.all()) || []).find(function (x) { return x.t === id; }); if (bl) { sel.moods = {}; sel.moods[bl.m] = true; el.querySelectorAll('[data-v=mood]').forEach(function (n) { n.classList.toggle('a', n.dataset.id === bl.m); }); } var inp = el.querySelector('[data-t]'); if (inp) inp.value = id; el.querySelectorAll('.ln').forEach(function (n) { n.classList.toggle('a', n === b); }); ready(); } else if (k === 'mood') { sel.moods[id] = !sel.moods[id]; b.classList.toggle('a', !!sel.moods[id]); }
      else if (k === 'rec') record(); else if (k === 'file') file.click(); else if (k === 'send') send();
      else if (k === 'play') { var r = rows[id]; if (r && URL_OK.test(r.url)) { if (!player) player = new Audio(); player.src = r.url; player.play().catch(function () {}); } }
      else if (k === 'ok') { try { await C.db.collection('petVoice').doc(rows[id].id).update({ status: 'live' }); if (window.rwTellTeam) window.rwTellTeam(rows[id].by, '🎉 เสียงพากย์ “' + rows[id].text.slice(0, 40) + '” ผ่านแล้ว น้องใช้เสียงนี้ได้เลย'); refresh(true); load(); } catch (er) { showToast('บันทึกไม่สำเร็จ', 'warn'); } }
      else if (k === 'del') { if (!(await yukoConfirm('ลบเสียง "' + rows[id].text.slice(0, 40) + '" ?', 'ลบ', true))) return; try { await C.db.collection('petVoice').doc(rows[id].id).delete(); if (rows[id].status !== 'live' && window.rwTellTeam) window.rwTellTeam(rows[id].by, 'เสียงพากย์ “' + rows[id].text.slice(0, 40) + '” ยังไม่ผ่าน ลองอัดส่งใหม่ได้ค่ะ'); refresh(true); load(); } catch (er) { showToast('ลบไม่สำเร็จ', 'warn'); } }
      else if (k === 'actor') { try { var ref = C.db.collection('voiceActors').doc(id); if (actorSet[id]) { await ref.delete(); delete actorSet[id]; } else { await ref.set({ by: C.user.uid, ts: Date.now() }); actorSet[id] = 1; showToast('ให้สิทธิ์แล้ว คนนั้นจะเห็นป๊อปอัปแจ้ง', 'success'); } drawActors((el.querySelector('[data-q]') || {}).value || ''); } catch (er) { showToast('บันทึกไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่)', 'warn'); } }
    });
  }
  window.rwVoiceStudio = open;
})();
