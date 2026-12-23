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
  /* live.rows = เฉพาะเสียงที่คนนี้ฟังได้ตามอายุ (กรองซ้ำในเครื่อง กันแคชของบัญชีอื่น) */
  function vis() { live.all = live.all || []; live.rows = live.all.filter(function (x) { return !x.r || x.r === 'all' || !!(window.rwVoiceAge && window.rwVoiceAge.ok(x.r)); }); }
  var live = ls('rw_pv_live', { t: 0, all: [] }); if (live.all && live.all.length && live.all[0].b === undefined) live.t = 0; /* v2.613 แคชรุ่นเก่าไม่มีชื่อเจ้าของเสียง */ vis(); window.addEventListener('rwvoiceage', function () { vis(); live.t = 0; refresh(true); });
  var loading = false, au = null, recent = [];
  async function refresh(force) {
    var C = CU(); if (!C || loading || (!force && Date.now() - live.t < (window.rwSave ? 90 : 30) * 60000)) return; loading = true;
    try {
      var sts = ['live'].concat(window.rwVoiceAge ? await window.rwVoiceAge.levels() : []), out = [];
      (await Promise.all(sts.map(function (x) { var q0 = function () { return C.db.collection('petVoice').where('status', '==', x).limit(500); }; return window.rwPack.get('voice' + x.slice(4), q0).catch(function (e) { if (x === 'live') throw e; return { docs: [] }; }); }))).forEach(function (s) { s.docs.forEach(function (d) { var v = d.data(); if (URL_OK.test(v.url || '')) out.push({ n: v.norm, t: v.text, m: v.moods || [], p: v.persona || '', u: v.url, g: v.tg || '', s: v.sex || '', l: v.lv || 0, r: v.rate || 'all', b: v.by || '', bn: String(v.byName || '').slice(0, 60) }); }); });
      live = { t: Date.now(), all: out }; vis(); put('rw_pv_live', { t: live.t, all: out });
    }
    catch (e) { live.t = Date.now() - 27 * 60000; }
    loading = false;
  }
  setInterval(function () { if (!document.hidden) refresh(false); }, 60000); setTimeout(function(){refresh(true);}, 1500); window.addEventListener('yukocloud:auth',function(){live.t=0;refresh(true);}); document.addEventListener('visibilitychange',function(){if(!document.hidden)refresh(false);});
  var lastTap = 0; document.addEventListener('pointerdown', function () { lastTap = Date.now(); }, true);
  var off = function () { try { return localStorage.getItem('rw_pv_off') === '1' || localStorage.getItem('rw_pet_quiet') === '1'; } catch (e) { return false; } };
  var skinNow = function () { try { return window.rwPetCore.S().skin; } catch (e) { return ''; } };
  /* v2.555 เสียงตามเพศของน้อง: มีเสียงเพศตรงกันใช้ก่อน ไม่มีใช้เสียงที่ไม่ระบุเพศ ไม่ใช้เสียงเพศตรงข้าม */
  var sexNow = function () { try { var v = window.rwPetCore.S().sex; return v === 'm' || v === 'f' ? v : ''; } catch (e) { return ''; } };
  function bySex(list, sex) { var same = sex ? list.filter(function (x) { return x.s === sex; }) : []; if (same.length) return same; var any = list.filter(function (x) { return !x.s; }); return any.length || sex ? any : list; }
  /* v2.613 แพ็กเสียงที่เจ้าของน้องเลือก (rwWorks): มีเสียงของคนนั้นใช้ก่อน ไม่มีใช้ตามปกติ */
  var packOf = function (skin) { try { var u = window.rwWorks ? window.rwWorks.pref(skin) : ''; return u && live.rows.some(function (x) { return x.b === u; }) ? u : ''; } catch (e) { return ''; } };
  /* v2.632 เลือกแพ็กแล้ว = ได้ยินเฉพาะเสียงของคนนั้นเสมอ (เดิมถ้าไม่มีประโยคตรง จะไปหยิบเสียงคนอื่นมาแทน จึงเหมือนเลือกแล้วไม่มีผล) • คืน null = ไม่ได้เลือกแพ็ก, [] = เลือกแล้วแต่คนนี้ไม่มีเสียงแบบนั้น */
  function pk(L, skin) { var u = packOf(skin); return u ? L.filter(function (x) { return x.b === u; }) : null; }
  /* ประโยคพูดเล่นทั่วไปที่คนนี้ไม่ได้อัด: ใช้ประโยคของคนนี้ที่อารมณ์เดียวกันแทน (ข้อความในบับเบิลเปลี่ยนตามเสียง) • ข้อความที่มีตัวเลขหรือยาวคือข้อมูล ห้ามเปลี่ยน */
  function alt(text, mood, persona) { if (/\d/.test(text) || text.length > 70) return null; var L = pk(live.rows, skinNow()).filter(function (x) { return x.t && (!x.g || x.g === skinNow()) && x.m.indexOf(mood) >= 0; }); if (!L.length) return null; var P = L.filter(function (x) { return x.g || x.p === persona; }); L = fresh(byLv(P.length > 2 ? P : L, lvNow(mood))); var v = L[Math.floor(Math.random() * L.length)]; recent.push(v.u); if (recent.length > 3) recent.shift(); return v; }
  window.rwVoiceAll = function () { return live.rows || []; };
  function pickVoice(text, mood, persona) {
    var n = norm(text); if (!n) return null;
    var fit = live.rows.filter(function (x) { return (!x.g || x.g === skinNow()) && (!x.m.length || x.m.indexOf(mood) >= 0) && (!x.p || x.p === persona); });
    fit = fit.filter(function (x) { return !/^(bt|desc)_/.test(x.g); }); var near = function (F) { return F.filter(function (x) { return x.n === n || (x.t && x.n.length >= 6 && n.length >= 6 && Math.min(n.length, x.n.length) / Math.max(n.length, x.n.length) >= .7 && (n.indexOf(x.n) >= 0 || x.n.indexOf(n) >= 0)); }); }, mineP = pk(near(fit), skinNow()); if (mineP && !mineP.length) return alt(String(text), mood, persona); fit = mineP || bySex(fit, sexNow()); var hit = fit.filter(function (x) { return x.n === n; });
    if (!hit.length) hit = fit.filter(function (x) { return x.t && x.n.length >= 6 && n.length >= 6 && Math.min(n.length, x.n.length) / Math.max(n.length, x.n.length) >= .7 && (n.indexOf(x.n) >= 0 || x.n.indexOf(n) >= 0); }); /* เดิมคำสั้นๆ ที่ซ้อนอยู่ในประโยคก็นับ จึงได้เสียงคนละเรื่องกับข้อความ */
    if (!hit.length){refresh(false);return null;}
    var own = hit.filter(function (x) { return x.g; }); if (own.length) hit = own; /* เสียงที่พากย์ให้ตัวนี้โดยเฉพาะมาก่อน */
    hit = byLv(hit, lvNow(mood)); var pool = fresh(hit), v = pool[Math.floor(Math.random() * pool.length)];
    recent.push(v.u); if (recent.length > 3) recent.shift(); return v;
  }
  /* v2.604 กฎ: ข้อความที่เห็น = เสียงที่ได้ยินเสมอ • คืนข้อความของเสียงที่เล่นจริง ให้บับเบิลใช้คำนั้น • เสียงพากย์กำลังพูดอยู่ คืน false = รอให้จบก่อน */
  window.rwPetSay = function (text, mood, persona) {
    try {
      var said = ls('rw_pv_said', {}), t = String(text || '').slice(0, 120); if (t.length > 1) { said[t] = (said[t] || 0) + 1; var ks = Object.keys(said); if (ks.length > 120) ks.sort(function (a, b) { return said[a] - said[b]; }).slice(0, 30).forEach(function (k) { delete said[k]; }); put('rw_pv_said', said); }
      if (off() || window.__rwMute || document.hidden || (window.rwFx && !window.rwFx.on('petsnd', true))) return;
      if (window.rwPetTalk.on()) { if (window.rwPetTalk.real() && Date.now() - lastTap > 500) return false; window.rwPetTalk.stop(); } var v = pickVoice(t, mood, persona); if (v) { if (window.rwPetTalk.play(v, mood, 1) !== false) return v.t || text; } else if (t.length > 1) window.rwPetTalk.babble(t, mood);
    } catch (e) {}
  };

  /* v2.543 เสียงประจำตัวละคร: เสียงที่ผูกกับตัวนั้นก่อน แล้วค่อยเสียงตามนิสัย+อารมณ์ */
  window.rwVoiceOf = function (skin, persona, mood) {
    if (off() || window.__rwMute || document.hidden || (window.rwFx && !window.rwFx.on('petsnd', true))) return false; var R = pk(live.rows, skin) || live.rows, mine = !!packOf(skin), l = R.filter(function (x) { return x.g && x.g === skin; });
    if (!l.length) l = R.filter(function (x) { return !x.g && x.p && x.p === persona; }); if (mine && !l.length) l = R.filter(function (x) { return !x.g && x.m.indexOf(mood) >= 0; }); if (!mine) l = bySex(l, skin === skinNow() ? sexNow() : ''); if (!l.length){refresh(false);return false;}
    var m = l.filter(function (x) { return x.m.indexOf(mood) >= 0; }); if (m.length) l = m; l = fresh(byLv(l, lvNow(mood))); var v = l[Math.floor(Math.random() * l.length)];
    return window.rwPetTalk.play(v, mood);
  };
  /* v2.628 เสียงไอเท็ม: ของในตลาด/กระเป๋าไม่ใช่ตัวละครและไม่ใช่น้อง จึงไม่มีเพศ อารมณ์ หรือนิสัย • เปิดการ์ดแล้วเล่นเอง ไม่ผ่านปากน้อง • ผูกกับ tg = desc_<รหัสของ> (ของเก่าที่ผูกด้วยรหัสตรงๆ ยังใช้ได้) */
  function itemOf(k) { k = String(k || ''); if (!k) return null; var d = /^desc_/.test(k), id = k.replace(/^desc_/, ''), x = window.rwPetItem && window.rwPetItem(id); return x ? (d || x.g !== 'chr' ? x : null) : d ? { id: id, n: 'ไอเท็ม', ic: '📦' } : null; }
  function itemRows(x) { return live.rows.filter(function (v) { return v.g === 'desc_' + x.id || (x.g !== 'chr' && v.g === x.id); }); }
  function itemText(x) { return (x.n + ' ' + String(x.story || x.d || '')).replace(/\[[^\]]*\]/g, ' ').replace(/([^\s•+]+)\s*\+\s*(\d+%?)/g, 'เพิ่ม$1 $2').replace(/[•+]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120); }
  var iau = null; window.rwItemVoice = {
    of: itemOf, text: itemText, has: function (k) { var x = itemOf(k); return !!(x && itemRows(x).length); }, on: function () { return !!(iau && !iau.paused); }, stop: function () { if (iau) iau.pause(); },
    play: function (k) { var x = itemOf(k), L = x ? fresh(itemRows(x)) : []; if (!L.length || window.__rwMute || document.hidden || (window.rwFx && !window.rwFx.on('sfx', true))) return false; var v = L[Math.floor(Math.random() * L.length)]; recent.push(v.u); if (recent.length > 4) recent.shift(); try { if (window.rwPetTalk) window.rwPetTalk.stop(); if (!iau) { iau = new Audio(); iau.__rwK = 'fx'; iau.__mxK = 'voice'; } iau.src = v.u; iau.volume = .95; iau.play().catch(function () {}); } catch (e) { return false; } return true; }
  };
  window.rwVoiceRefresh = function () { return refresh(true); };
  window.rwVoiceHas = function (tg) { return itemOf(tg) ? window.rwItemVoice.has(tg) : live.rows.some(function (x) { return x.g === tg; }); };
  window.rwVoicePlayTg = function (tg, mood) { /* true = มีเสียงพากย์และเล่นแล้ว • เลือกเสียงที่ตรงอารมณ์ก่อน */
    if (itemOf(tg)) return window.rwItemVoice.play(tg);
    try { if (off() || window.__rwMute || document.hidden || (window.rwFx && !window.rwFx.on('petsnd', true))) return false; var list = live.rows.filter(function (x) { return x.g === tg; }); list = pk(list, skinNow()) || bySex(list, sexNow()); if (!list.length) return false; var md = list.filter(function (x) { return x.m.indexOf(mood) >= 0; }); if (md.length) list = md; list = fresh(list); var v = list[Math.floor(Math.random() * list.length)]; return window.rwPetTalk.play(v, mood || '') !== false; } catch (e) { return false; }
  };

  /* v2.557 ระดับอารมณ์: ตรงระดับก่อน → ไม่ระบุระดับ → ใกล้ที่สุด */
  function byLv(L, lv) { if (!lv || !L.length) return L; var a = L.filter(function (x) { return x.l === lv; }); if (a.length) return a; a = L.filter(function (x) { return !x.l; }); if (a.length) return a; var d = Math.min.apply(null, L.map(function (x) { return Math.abs(x.l - lv); })); return L.filter(function (x) { return Math.abs(x.l - lv) === d; }); }
  function fresh(L) { var a = L.filter(function (x) { return recent.indexOf(x.u) < 0; }); return a.length ? a : L; }
  var muted = function () { return off() || window.__rwMute || document.hidden || (window.rwFx && !window.rwFx.on('petsnd', true)); };
  var lvNow = function (mood) { try { var v = +window.rwPetCore.S().mood; return /^(sad|sulk|angry|sick)$/.test(mood) ? (v < 20 ? 3 : v < 40 ? 2 : 1) : /^(joy|happy)$/.test(mood) ? (v > 85 ? 3 : v > 60 ? 2 : 1) : 0; } catch (e) { return 0; } };
  /* เสียงตามประเภท (ขู่ เจ็บ ยอม ฯลฯ) ให้บทปะทะคารมเลือกใช้ */
  window.rwPetVoicePool = function (tg, sex, level) { if (muted()) return []; return fresh(byLv(bySex(live.rows.filter(function (x) { return x.g === tg && x.t; }), sex === 'm' || sex === 'f' ? sex : ''), level)).map(function (x) { return { text: x.t, u: x.u, m: x.m }; }); };
  /* ประโยคเยี่ยมบ้าน: ใช้เพศและตัวของน้องที่พูด • หลายเทคสุ่มไม่ให้ซ้ำติดกัน */
  window.rwPetVoiceLine = function (text, mood, sex, skin, level, own) {
    if (muted() || (window.rwPetTalk && window.rwPetTalk.on())) return false;
    var v = own || null; if (!v) { var n = norm(text), L0 = live.rows.filter(function (x) { return x.n === n && (!x.g || x.g === skin || /^bt_/.test(x.g)); }), L = fresh(byLv((skin === skinNow() && pk(L0, skin)) || bySex(L0, sex === 'm' || sex === 'f' ? sex : ''), level)); v = L[Math.floor(Math.random() * L.length)]; }
    if (!v) return false; recent.push(v.u); if (recent.length > 4) recent.shift(); return window.rwPetTalk.play({ u: v.u, m: [mood] }, mood) !== false;
  };

  /* ---------- สตูดิโอ ---------- */
  var actor = false, actorFor = '';
  setInterval(function () {
    var C = CU(); if (!C || actorFor === C.user.uid) return; actorFor = C.user.uid; actor = false;
    C.db.collection('voiceActors').doc(C.user.uid).get().then(function (d) { actor = !!d.exists; if (window.rwCreatorSet) window.rwCreatorSet('voice', actor); }).catch(function () { actorFor = ''; });
  }, 8000);
  var css = document.createElement('style'); css.id = 'rwVoCss';
  css.textContent = '#rwVo [data-qs]{position:absolute;inset:0;z-index:5;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,23,.75);border-radius:inherit}#rwVo .qsh{width:100%;max-height:100%;overflow-y:auto;overscroll-behavior:contain;padding:14px 14px max(env(safe-area-inset-bottom),16px);border-radius:24px 24px 0 0;background:#1d1736;animation:rwVoQs .25s cubic-bezier(.2,1.1,.4,1)}@keyframes rwVoQs{from{transform:translateY(30px);opacity:0}}@media(min-width:640px){#rwVo [data-qs]{align-items:center;padding:16px}#rwVo .qsh{max-width:480px;border-radius:24px}}#rwVo .qh{margin-top:10px;font-size:12px;color:#c4b5fd;line-height:1.5}#rwVo .qsh .ch button{min-height:40px}#rwVo .qb{display:flex;gap:8px;margin-top:10px}#rwVo .qsh button:not(.qx):not([data-q1=mood]){min-height:48px;border-radius:16px;font-size:14.5px;font-weight:800;color:#fff;background:rgba(255,255,255,.12)}#rwVo .qb button{flex:1}#rwVo .qsh .go1{background:linear-gradient(135deg,#ef4444,#db2777)!important}#rwVo .qsh .on{background:#b91c1c!important}#rwVo .qsh .qsend{width:100%;margin-top:12px;background:linear-gradient(135deg,#10b981,#06b6d4)!important}#rwVo .qsh .qkeep{width:100%;margin-top:8px}#rwVo .qsh .qx{width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.1)}' + '#rwVo{position:fixed;inset:0;z-index:9760;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,23,.84);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);color:#fff}#rwVo .sh{width:100%;max-width:520px;height:min(94dvh,900px);display:flex;flex-direction:column;border-radius:30px 30px 0 0;overflow:hidden;background:radial-gradient(420px 220px at 10% 0,rgba(236,72,153,.3),transparent 70%),radial-gradient(420px 240px at 100% 0,rgba(56,189,248,.22),transparent 70%),#110e22;border:1px solid rgba(196,181,253,.35);animation:rwVoUp .36s cubic-bezier(.2,1.2,.4,1)}@keyframes rwVoUp{from{transform:translateY(46px);opacity:0}}'
    + '@media(min-width:640px){#rwVo{align-items:center}#rwVo .sh{border-radius:30px;height:min(90dvh,820px)}}@media(min-width:900px){#rwVo .sh{max-width:940px}#rwVo .two{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:start}#rwVo .two>.colB{position:sticky;top:0}}'
    + '#rwVo .hd{display:flex;align-items:center;gap:10px;padding:14px 14px 8px}#rwVo .hd .logo{width:44px;height:44px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:23px;background:linear-gradient(135deg,#8b5cf6,#ec4899);box-shadow:0 0 22px -4px #ec4899}#rwVo .hd div{flex:1;min-width:0}#rwVo .hd b{display:block;font-size:16px}#rwVo .hd small{display:block;font-size:11px;color:#c4b5fd;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rwVo .hd button{flex:none;width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.1)}'
    + '#rwVo .tb{display:flex;gap:6px;padding:0 14px 8px;overflow-x:auto;flex:none;scrollbar-width:none}#rwVo .tb button{flex:none;padding:8px 14px;border-radius:99px;font-size:12px;font-weight:800;background:rgba(255,255,255,.07);transition:background .2s,scale .15s}#rwVo .tb button.a{background:linear-gradient(135deg,#8b5cf6,#ec4899)}'
    + '#rwVo .bd{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:4px 14px max(env(safe-area-inset-bottom),16px)}#rwVo .card{margin-bottom:10px;padding:12px;border-radius:22px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09)}#rwVo .st{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:900}#rwVo .st i{flex:none;width:24px;height:24px;border-radius:50%;font-style:normal;font-size:12px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.12)}#rwVo .st.ok i{background:#10b981}'
    + '#rwVo input[type=text],#rwVo select{width:100%;box-sizing:border-box;background:#0d0b18;border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:11px 13px;color:#fff;font-size:16px;margin-top:8px;outline:none}#rwVo input:focus,#rwVo select:focus{border-color:#a78bfa;box-shadow:0 0 0 3px rgba(167,139,250,.25)}#rwVo .lines{display:flex;flex-direction:column;gap:5px;max-height:190px;overflow-y:auto;margin-top:8px;overscroll-behavior:contain}@media(min-width:900px){#rwVo .lines{max-height:300px}}#rwVo .ln{touch-action:manipulation;-webkit-user-select:none;user-select:none;display:flex;gap:8px;align-items:center;text-align:left;padding:9px 11px;border-radius:14px;font-size:12.5px;font-weight:700;background:rgba(255,255,255,.06);border:1px solid transparent}#rwVo .ln span{flex:1;min-width:0}#rwVo .ln em{flex:none;font-style:normal;font-size:10px;font-weight:900;padding:2px 8px;border-radius:99px;background:rgba(251,113,133,.25);color:#fecdd3}#rwVo .ln em.has{background:rgba(16,185,129,.25);color:#a7f3d0}#rwVo .ln.a{border-color:#a78bfa;background:rgba(139,92,246,.25)}'
    + '#rwVo .sex-pick{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}#rwVo .sex-pick button{min-height:48px;border-radius:16px;background:#1e293b;border:1px solid #475569;font-size:13px;font-weight:800}#rwVo .sex-pick button.a{background:linear-gradient(135deg,#1d4ed8,#7c3aed);border-color:#fff}#rwVo .sex-pick b{display:block;font-size:18px}#rwVo .ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#rwVo .ch button{padding:8px 12px;border-radius:99px;font-size:12px;font-weight:700;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);transition:scale .15s}#rwVo .ch button.a{background:#6366f1;border-color:#fff;scale:1.04}'
    + '#rwVo canvas{display:block;width:100%;height:84px;margin-top:10px;border-radius:18px;background:#0b0915}#rwVo .recw{display:flex;align-items:center;justify-content:center;gap:18px;margin-top:12px}#rwVo .side{width:56px;height:56px;border-radius:50%;font-size:20px;background:rgba(255,255,255,.1)}#rwVo .rec{position:relative;width:96px;height:96px;border-radius:50%;font-size:36px;background:radial-gradient(circle at 35% 30%,#fb7185,#be123c);box-shadow:0 0 0 7px rgba(244,63,94,.18),0 10px 30px -6px #e11d48}#rwVo .rec.on{animation:rwVoP 1s ease-in-out infinite}@keyframes rwVoP{50%{box-shadow:0 0 0 20px rgba(244,63,94,.04),0 10px 30px -6px #e11d48}}#rwVo .tm{text-align:center;font-size:12px;color:#a5b4fc;margin-top:8px;font-variant-numeric:tabular-nums}'
    + '#rwVo .go{width:100%;padding:14px;border-radius:99px;font-weight:900;font-size:14px;background:linear-gradient(135deg,#10b981,#06b6d4);box-shadow:0 8px 22px -8px #10b981}#rwVo button:disabled{opacity:.35;box-shadow:none}@media(max-width:899px){#rwVo .go{position:sticky;bottom:0;z-index:2;box-shadow:0 -10px 22px 6px #110e22}#rwVo .go:disabled{opacity:1;background:#2a2545;color:#a5b4fc}}'
    + '#rwVo .r{display:flex;align-items:center;gap:9px;padding:10px;border-radius:18px;background:rgba(255,255,255,.05);margin-bottom:7px}@media(min-width:900px){#rwVo .list{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}}#rwVo .r span{flex:1;min-width:0;font-size:12.5px;font-weight:700}#rwVo .r small{display:block;color:#94a3b8;font-size:10.5px;font-weight:500}#rwVo .r button{flex:none;min-width:36px;height:36px;padding:0 10px;border-radius:99px;background:rgba(255,255,255,.12);font-size:12px;font-weight:800}#rwVo .r button.pl{background:linear-gradient(135deg,#8b5cf6,#ec4899)}#rwVo .em{text-align:center;color:#94a3b8;font-size:12.5px;padding:34px 10px}#rwVo .em i{display:block;font-style:normal;font-size:40px;margin-bottom:8px}@media(prefers-reduced-motion:reduce){#rwVo,#rwVo *{animation:none!important}}';
  css.textContent += '#rwVo.solo .hd,#rwVo.solo .tb,#rwVo.solo .bd{visibility:hidden}#rwVo.solo .sh{background:none!important;border-color:transparent!important;box-shadow:none!important}#rwVo.solo [data-qs]{background:none}#rwVo .iv0{display:flex;align-items:center;gap:12px}#rwVo .iv0>i{flex:none;display:grid;place-items:center;width:58px;height:58px;border-radius:22px;font-size:32px;font-style:normal;background:radial-gradient(circle at 35% 25%,rgba(255,255,255,.35),transparent 60%),rgba(139,92,246,.4)}#rwVo .iv0 div{flex:1;min-width:0}#rwVo .iv0 b{display:block;font-size:18px;line-height:1.35}#rwVo .iv0 small{font-size:13.5px;color:#c4b5fd}#rwVo .qsh textarea{width:100%;box-sizing:border-box;margin-top:6px;padding:12px 16px;border:1px solid rgba(255,255,255,.16);border-radius:22px;font-size:16px;line-height:1.5;color:#fff;background:#0d0b18;resize:none;outline:none}#rwVo .qsh textarea:focus{border-color:#a78bfa}#rwVo .ivr{display:flex;align-items:center;gap:14px;margin-top:14px}#rwVo .ivr canvas{flex:1;min-width:0;margin:0;height:76px;border-radius:26px}#rwVo .qsh button.ivm{flex:none;width:84px;height:84px;padding:0;border-radius:50%!important;font-size:32px;background:radial-gradient(circle at 35% 30%,#fb7185,#be123c)!important;box-shadow:0 0 0 7px rgba(244,63,94,.18),0 10px 30px -6px #e11d48}#rwVo .qsh button.ivm.on{animation:rwVoP 1s ease-in-out infinite}#rwVo .iv0~.qh{font-size:13.5px}#rwVo .qh.ivt{text-align:center}#rwVo .ivm svg,#rwVo .ivm .gi{width:34px;height:34px;color:#fff!important;stroke:#fff}';
  document.head.appendChild(css);
  var tgSel = '';
  var tgName = function (k) { var wc = (window.rwW3Cast || {})[k]; if (wc) return wc.n + ' • ' + wc.r; var M = { menu_hub: 'เมนูรวมของน้อง', menu_bag: 'กระเป๋า', menu_market: 'ตลาด', menu_play: 'ลานเล่น', menu_profile: 'โปรไฟล์น้อง', fx_bump: '💥 ตอนวิดเจ็ตชนกันแล้วกระโดดหลบ', fx_fling: '🏓 ตอนโดนปัดกระเด็นชนขอบจอ' }; if (M[k]) return M[k]; if (/^bt_/.test(k)) { var bt = ((window.rwPetBattle || {}).TYPES || []).filter(function (x) { return 'bt_' + x[0] === k; })[0]; return 'ตีกันตอนเยี่ยมบ้าน • ' + (bt ? bt[1] : k); } if (/^desc_/.test(k)) return '📖 สรรพคุณ: ' + tgName(k.slice(5)); var it = ((window.rwPetAllItems && window.rwPetAllItems()) || []).filter(function (x) { return x.id === k; })[0]; return it ? it.ic + ' ' + it.n : k; };
  var tgOpts = function () { var o = [''].concat(((window.rwPetBattle || {}).TYPES || []).map(function (x) { return 'bt_' + x[0]; })).concat(['fx_fling', 'fx_bump', 'menu_hub', 'menu_bag', 'menu_market', 'menu_play', 'menu_profile']).concat(((window.rwPetAllItems && window.rwPetAllItems()) || []).map(function (x) { return x.id; }), Object.keys(window.rwW3Cast || {})); if (tgSel && o.indexOf(tgSel) < 0) o.push(tgSel); return o.map(function (k) { return '<option value="' + E(k) + '"' + (k === tgSel ? ' selected' : '') + '>' + (k ? E(tgName(k)) : 'ตอนน้องพูดข้อความนี้') + '</option>'; }).join(''); };
  var el = null, tab = 'new', sel = { moods: {}, persona: '' }, blob = null, blobUrl = '', peaks = [], dur = 0, mr = null, stopT = 0, textVal = '', rows = [], AC = null, raf = 0, recAt = 0, sending = false, player = null;
  var PERS = [['', 'ทุกนิสัย'], ['cheer', 'ร่าเริง'], ['tsun', 'ซึนเดเระ'], ['yan', 'ยันเดเระ'], ['kuu', 'คุเดเระ'], ['dere', 'ดันเดเระ'], ['intro', 'Introvert'], ['sweet', 'อ้อนมาก'], ['teen', 'วัยรุ่น'], ['chuu', 'เกรียนนิดๆ']];
  var recording = function () { return !!(mr && mr.state === 'recording'); };
  /* v2.637 แต่งเสียง: เก็บต้นฉบับไว้ กลับมาแต่งใหม่กี่รอบก็ไม่เสียคุณภาพ */ var raw = null;
  function rack(src) { if (!window.rwRack || recording() || sending || !src) return; if (player) player.pause(); window.rwRack.open({ blob: src, done: function (r) { if (!el) return; setBlob(r.blob); raw = src; peaks = r.peaks; dur = r.dur; draw(); showToast('แต่งเสียงแล้ว กดฟังหรือส่งได้เลย', 'success'); } }); }
  async function rackOld() { if (!redo || !URL_OK.test(redo.url)) return; try { var r = await fetch(redo.url); if (!r.ok) throw 0; rack(await r.blob()); } catch (e) { showToast('โหลดเสียงเดิมไม่ได้ ลองอีกครั้ง', 'warn'); } }
  function setBlob(b) { raw = b; if (blobUrl) URL.revokeObjectURL(blobUrl); blob = b; blobUrl = b ? URL.createObjectURL(b) : ''; if (!b) { peaks = []; dur = 0; } }
  /* v2.630 ร่างเสียงในเครื่อง: เก็บทุกครั้งที่เสียงหรือรายละเอียดเปลี่ยน ลบเมื่อส่งสำเร็จหรือเจ้าตัวกดทิ้งเท่านั้น */
  var kSig = '', kBlob = null; function VD() { return window.rwVDraft; }
  function keep() { if (!el) return; var b = !!blob || sending || recording(); if (b) el.setAttribute('data-rw-busy', recording() ? 'กำลังอัดเสียงพากย์' : 'เสียงพากย์ที่ยังไม่ได้ส่ง'); else el.removeAttribute('data-rw-busy'); if (!blob || sending || !VD()) return; var s = [textVal, tgSel, sel.sex, sel.persona, sel.lv, sel.rate, sel.rude, Object.keys(sel.moods).filter(function (k) { return sel.moods[k]; }), redo && redo.id].join('|'); if (kBlob === blob && kSig === s) return; kBlob = blob; kSig = s; VD().put('one', { blob: blob, peaks: peaks, dur: dur, text: textVal, tg: tgSel, sel: JSON.parse(JSON.stringify(sel)), redo: redo ? JSON.parse(JSON.stringify(redo)) : null, make: !!(qs && qs.make) }); }
  setInterval(keep, 700); var drop = function () { kBlob = null; kSig = ''; if (VD()) VD().del('one'); };
  var rsm = false; async function resume() { rsm = true; setTimeout(function () { rsm = false; }, 4000); var d = VD() && await VD().get('one'); if (!d) return showToast('ไม่มีงานค้างแล้ว', 'info'); var it = itemOf(d.tg); await open('new', it ? d.tg : ''); if (!el) return; if (!it) quickSheet(d.text || '', null, d.make); Object.assign(sel, d.sel || {}); sel.moods = (d.sel && d.sel.moods) || {}; tgSel = d.tg || tgSel; textVal = d.text || ''; if (d.redo) redo = d.redo; setBlob(d.blob); peaks = d.peaks || []; dur = d.dur || 0; paintQs(); }
  window.addEventListener('pagehide', keep);
  async function close(force) {
    if (!force && blob && !(await yukoConfirm('มีเสียงที่อัดไว้แต่ยังไม่ได้ส่ง ปิดเลยไหม', 'ปิดและทิ้งเสียง', true))) return; if (!force && blob) drop();
    if (recording()) { mr.onstop = function () { mr.stream.getTracks().forEach(function (t) { t.stop(); }); }; mr.stop(); }
    cancelAnimationFrame(raf); clearTimeout(stopT); if (player) player.pause(); setBlob(null); if (el) el.remove(); el = null; document.removeEventListener('keydown', key, true);
  }
  function key(e) {
    if (!el) return; var typing = /^(INPUT|SELECT|TEXTAREA)$/.test((document.activeElement || {}).tagName || '');
    if (e.key === 'Escape') { e.preventDefault(); close(); } else if (e.code === 'Space' && !typing && tab === 'new') { e.preventDefault(); record(); }
  }
  /* รูปคลื่นเสียง */
  function wave(list, live) {
    var c = el && (el.querySelector('[data-qs] canvas') || el.querySelector('.bd canvas')); if (!c) return; var W = c.width = c.clientWidth * 2, H = c.height = c.clientHeight * 2, g = c.getContext('2d'), n = 56, bw = W / n;
    var gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#22d3ee'); gr.addColorStop(.5, '#a78bfa'); gr.addColorStop(1, '#f472b6'); g.fillStyle = gr;
    for (var i = 0; i < n; i++) { var v = list.length ? list[Math.floor(i * list.length / n)] || 0 : 0, h = Math.max(4, Math.min(H * .9, v * H * (live ? 1.6 : .9))); g.fillRect(i * bw + bw * .2, (H - h) / 2, bw * .6, h); }
  }
  /* ตัดช่วงเงียบหัวท้าย + ปรับความดัง → WAV โมโน 22kHz (ถ้าทำไม่ได้ใช้ไฟล์เดิม) */
  async function polish(src) {
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      var DC = AC; try { DC = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, 1, 48000); } catch (e) {} var ab = await src.arrayBuffer(), buf = await new Promise(function (y, n) { var q = DC.decodeAudioData(ab, y, n); if (q && q.then) q.then(y, n); }), d = buf.getChannelData(0), peak = 0, i; if (buf.numberOfChannels > 1) { var d2 = buf.getChannelData(1), mx = new Float32Array(d.length); for (i = 0; i < d.length; i++) mx[i] = (d[i] + d2[i]) / 2; d = mx; }
      for (i = 0; i < d.length; i += 4) peak = Math.max(peak, Math.abs(d[i]));
      if (peak < .004) return { blob: src, peaks: [], dur: buf.duration, quiet: true };
      var th = peak * .06, a = 0, z = d.length - 1; while (a < z && Math.abs(d[a]) < th) a++; while (z > a && Math.abs(d[z]) < th) z--;
      a = Math.max(0, a - Math.round(buf.sampleRate * .08)); z = Math.min(d.length - 1, z + Math.round(buf.sampleRate * .15));
      /* v2.581 เก็บความละเอียดเท่าต้นฉบับ (เดิมย่อเหลือ 22 kHz แบบหยิบจุดเว้นจุด เสียงแตกและทึบ) */ var R = buf.sampleRate, len = Math.max(1, Math.floor((z - a) / buf.sampleRate * R)); if (len / R > 15) return { blob: src, peaks: [], dur: len / R };
      var out = new DataView(new ArrayBuffer(44 + len * 2)), str = function (o, t) { for (var k = 0; k < t.length; k++) out.setUint8(o + k, t.charCodeAt(k)); }, gain = Math.min(20, .92 / peak), pk = [], step = Math.max(1, Math.floor(len / 56)), m = 0;
      str(0, 'RIFF'); out.setUint32(4, 36 + len * 2, true); str(8, 'WAVEfmt '); out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true); out.setUint32(24, R, true); out.setUint32(28, R * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true); str(36, 'data'); out.setUint32(40, len * 2, true);
      for (i = 0; i < len; i++) { var v = Math.max(-1, Math.min(1, d[a + i] * gain)); out.setInt16(44 + i * 2, v * 32767, true); m = Math.max(m, Math.abs(v)); if (i % step === step - 1) { pk.push(m); m = 0; } }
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
    var made = {}; ls('rw_pv_made', []).forEach(function (t) { made[t] = 0; }); var said = Object.assign({}, bank(), SEED, ls('rw_pv_said', {}), made), have = {}; liveRows().forEach(function (x) { have[x.n] = (have[x.n] || 0) + 1; });
    var all = Object.keys(said).map(function (t) { return { t: t, n: said[t], h: have[norm(t)] || 0 }; }).filter(function (x) { return norm(x.t) && (!q || x.t.toLowerCase().indexOf(q.toLowerCase()) >= 0); });
    ls('rw_pv_made', []).forEach(function (t) { all.forEach(function (x) { if (x.t === t) x.n = 1e6; }); }); /* ประโยคที่สร้างเองขึ้นก่อน */
    all.sort(function (a, b) { return (a.h ? 1 : 0) - (b.h ? 1 : 0) || b.n - a.n; }); return all.slice(0, 80);
  }
  /* v2.555 สองรายการ: ยังไม่มีเสียง / พากย์แล้ว • แตะสองครั้งเพื่ออัด อัปโหลด หรือแก้คำ */
  var lf = 'todo', vdocs = [], tapped = { k: '', t: 0 };
  var LIVES = ['live', 'live13', 'live18'];
  function getLive(col, n) { return Promise.all(LIVES.map(function (x) { return window.rwPack.get('voice' + x.slice(4), function () { return col.where('status', '==', x).limit(n); }).catch(function (e) { if (x === 'live') throw e; return { docs: [] }; }); })).then(function (a) { return { docs: [].concat.apply([], a.map(function (s) { return s.docs; })) }; }); }
  /* v2.585 เสียงของฉัน: จำไว้ 10 นาที ส่งเสียงใหม่แล้วเติมเอง ไม่อ่านซ้ำทั้งกอง */
  var mineC = null; async function mineGet(col, u) { if (mineC && mineC.u === u && Date.now() - mineC.at < 600000) return mineC; var s = await col.where('by', '==', u).limit(200).get(); mineC = { u: u, at: Date.now(), docs: s.docs.slice() }; return mineC; }
  async function loadDocs() {
    var C = CU(); if (!C) return; var col = C.db.collection('petVoice'), seen = {}, out = [];
    try { (await Promise.all([getLive(col, 500), mineGet(col, C.user.uid)])).forEach(function (s) { s.docs.forEach(function (d) { if (!seen[d.id]) { seen[d.id] = 1; out.push(Object.assign({ id: d.id }, d.data())); } }); }); } catch (e) { return; }
    vdocs = out.sort(function (a, b) { return b.ts - a.ts; }); redrawLines(); itemRedo();
  }
  var spoken = function () { var o = {}; vdocs.forEach(function (x) { o[norm(x.text)] = 1; }); liveRows().forEach(function (x) { o[x.n] = 1; }); return o; };
  var todo = function (q) { var h = spoken(); return lines(q).filter(function (x) { return !h[norm(x.t)]; }); };
  var done = function (q) { q = String(q || '').trim().toLowerCase(); return vdocs.map(function (x, i) { return { x: x, i: i }; }).filter(function (z) { return !q || String(z.x.text).toLowerCase().indexOf(q) >= 0; }); };
  /* v2.556 ประโยคที่ยังขาดเสียงเพศนั้น: มีเสียงแล้วแต่ไม่ใช่เพศนี้ขึ้นก่อน แล้วตามด้วยประโยคที่ยังไม่มีเสียง */
  function need(sx, q) {
    var got = {}, seen = {}, half = [], w = String(q || '').trim().toLowerCase();
    vdocs.forEach(function (x) { if (x.sex === sx) got[norm(x.text)] = 1; }); liveRows().forEach(function (x) { if (x.s === sx) got[x.n] = 1; });
    vdocs.forEach(function (x) { var n = norm(x.text); if (!n || itemOf(x.tg) || got[n] || seen[n] || (w && String(x.text).toLowerCase().indexOf(w) < 0)) return; seen[n] = 1; half.push({ t: x.text, o: x.sex || '' }); });
    return half.concat(todo(q).filter(function (x) { return !got[norm(x.t)]; }).map(function (x) { return { t: x.t }; }));
  }
  var none = function (t) { return '<div style="font-size:12.5px;color:#94a3b8;padding:10px 6px">' + t + '</div>'; };
  function lineList(q) {
    if (lf === 'done') return done(q).map(function (z) { var x = z.x; return '<button type="button" class="ln' + (redo && redo.id === x.id ? ' a' : '') + '" data-v="vd" data-id="' + z.i + '"><span>' + E(x.text) + '<small style="display:block;font-weight:600;color:#94a3b8">' + E((x.byName || '') + (x.sex === 'm' ? ' • ♂' : x.sex === 'f' ? ' • ♀' : '') + (x.tg ? ' • 🎯 ' + tgName(x.tg) : '')) + '</small></span><em class="' + (isLive(x.status) ? 'has' : '') + '">' + (isLive(x.status) ? '▶ พากย์แล้ว' : 'รออนุมัติ') + '</em></button>'; }).join('') || none(q ? 'ไม่พบคำนี้ในรายการที่พากย์แล้ว' : 'ยังไม่มีเสียงที่พากย์');
    if (lf === 'war') { var cnt = {}; vdocs.forEach(function (x) { var n = norm(x.text); cnt[n] = cnt[n] || { m: 0, f: 0 }; if (x.sex) cnt[n][x.sex]++; }); var w = String(q || '').trim().toLowerCase(); return ((window.rwPetBattle && window.rwPetBattle.lines()) || []).filter(function (x) { return !w || (x.t + ' ' + x.c).toLowerCase().indexOf(w) >= 0; }).map(function (x) { var c = cnt[norm(x.t)] || { m: 0, f: 0 }; return '<button type="button" class="ln' + (textVal === x.t ? ' a' : '') + '" data-v="said" data-id="' + E(x.t) + '"><span>' + E(x.t) + '<small style="display:block;font-weight:600;color:#94a3b8">' + E(x.c) + '</small></span><em class="' + (c.m && c.f ? 'has' : '') + '">♂ ' + c.m + ' • ♀ ' + c.f + '</em></button>'; }).join('') || none('ไม่พบคำนี้'); }
    if (lf === 'm' || lf === 'f') return need(lf, q).map(function (x) { return '<button type="button" class="ln' + (textVal === x.t ? ' a' : '') + '" data-v="said" data-id="' + E(x.t) + '"><span>' + E(x.t) + '</span><em class="' + (x.o === undefined ? '' : 'has') + '">' + (x.o === undefined ? 'ยังไม่มีเสียง' : x.o === 'm' ? 'มี ♂ แล้ว' : x.o === 'f' ? 'มี ♀ แล้ว' : 'มีเสียงกลาง') + '</em></button>'; }).join('') || none('ครบแล้ว ไม่มีประโยคที่ขาดเสียง' + (lf === 'm' ? 'ผู้ชาย' : 'ผู้หญิง'));
    var AU = {}; ((window.rwPetLines && window.rwPetLines.all()) || []).forEach(function (x) { if (x.a) AU[x.t] = 1; });
    return todo(q).map(function (x) { return '<button type="button" class="ln' + (textVal === x.t ? ' a' : '') + '" data-v="said" data-id="' + E(x.t) + '"><span>' + E(x.t) + '</span><em>' + (x.n >= 1e6 ? '✍️ สร้างเอง' : AU[x.t] ? '🧠 น้องคิดเอง' : 'ยังไม่มีเสียง') + '</em></button>'; }).join('') || none('ไม่มีประโยคค้าง พิมพ์ด้านบนแล้วกด “สร้างประโยคเอง” ได้เลย');
  }
  function lineTabs() { return [['todo', '⏳ ยังไม่มีเสียง', todo('').length], ['m', '♂ ยังขาดเสียงชาย', need('m', '').length], ['f', '♀ ยังขาดเสียงหญิง', need('f', '').length], ['war', '⚔️ ตีกันตอนเยี่ยมบ้าน', ((window.rwPetBattle && window.rwPetBattle.lines()) || []).length], ['done', '✅ พากย์แล้ว', vdocs.length]].map(function (t) { return '<button type="button" data-v="lf" data-id="' + t[0] + '" class="' + (lf === t[0] ? 'a' : '') + '" style="flex:1 1 44%;min-height:40px">' + t[1] + ' ' + t[2] + '</button>'; }).join(''); }
  function redrawLines(q) { if (!el || tab !== 'new') return; var L = el.querySelector('.lines'), T = el.querySelector('[data-lf]'); if (L) L.innerHTML = lineList(q || ''); if (T) T.innerHTML = lineTabs(); }
  async function makeLine(quiet) {
    var C = CU(), t = textVal.trim().slice(0, 80), inp = el.querySelector(qs ? '[data-qs] [data-qt]' : '[data-t]'); if (!norm(t) || t.length < 2) { if (inp) inp.focus(); showToast('พิมพ์คำหรือประโยคก่อน', 'info'); return false; }
    if (spoken()[norm(t)]) { if (!quiet) { lf = 'done'; redrawLines(t); showToast('ประโยคนี้มีเสียงแล้ว แตะสองครั้งเพื่ออัปเดตได้', 'info'); } return false; }
    var made = ls('rw_pv_made', []).filter(function (x) { return x !== t; }); made.unshift(t); put('rw_pv_made', made.slice(0, 60)); lf = 'todo'; redrawLines();
    var mood = Object.keys(sel.moods).filter(function (m) { return sel.moods[m] && /^(joy|happy|ok|sad|sulk|angry|sick|sleep|eat)$/.test(m); })[0] || 'happy';
    try { await C.db.collection('voiceLines').add({ text: t, mood: mood, by: C.user.uid, ts: Date.now() }); if (window.rwPetLines) window.rwPetLines.load(true); if (!quiet) showToast('เพิ่มประโยคแล้ว นักพากย์ทุกคนเห็น อัดเสียงได้เลย', 'success'); } catch (e) { if (!quiet) showToast('เก็บไว้ในเครื่องนี้แล้ว อัดเสียงได้เลย', 'info'); }
    return true;
  }
  /* v2.555 ป๊อปอัปพากย์: แตะสองครั้งที่ประโยค หรือกดสร้างประโยค → เลือกอารมณ์ อัด/อัปโหลด ฟัง แล้วส่งได้ในหน้าต่างเดียว */
  /* คำหยาบ: ดันเรทขั้นต่ำให้อัตโนมัติ • คำทางเพศไม่รับ (น้องเป็นตัวการ์ตูน เด็กใช้แอปนี้ด้วย) */
  var SEXW = /(ควย|เย็ด|หี(?![บดนมยว่้])|เงี่ยน|แตกใน)/, HARD = /(เหี้ย|สัส|ไอ้สัตว์|อีสัตว์|ระยำ|ชาติหมา|ดอกทอง|พ่อมึงตาย|แม่มึงตาย|ชิบหาย|ฉิบหาย)/, MILD = /(มึง|กู(?!เกิ้?ล|้|ร)|แม่ง|กวนตีน|เว้ย|เวร(?!ก)|ห่า(?![งนมยก]))/;
  window.rwVoiceRate = function (t) { t = String(t || ''); return SEXW.test(t) ? 'no' : HARD.test(t) ? '18' : MILD.test(t) ? '13' : 'all'; };
  var RT = [['all', '🟢 ทุกวัย'], ['13', '🟡 13+'], ['18', '🔴 18+']], rk = { all: 0, 13: 1, 18: 2 };
  var rateNow = function () { var m = window.rwVoiceRate(textVal); if (m === 'no') return 'no'; if (sel.rude && m === 'all') m = '13'; return rk[sel.rate || 'all'] >= rk[m] ? sel.rate || 'all' : m; };
  function metaHtml(a) {
    var rt = rateNow(), min = window.rwVoiceRate(textVal), b = function (k, id, on, t) { return '<button type="button" data-' + a + '="' + k + '" data-id="' + id + '" class="' + (on ? 'a' : '') + '" aria-pressed="' + !!on + '">' + t + '</button>'; };
    return '<div class="qh">ระดับอารมณ์ • น้องยิ่งอารมณ์แรง ยิ่งใช้เสียงระดับสูง</div><div class="ch">' + [[0, 'ทุกระดับ'], [1, '1 เบา'], [2, '2 กลาง'], [3, '3 สุด']].map(function (x) { return b('lv', x[0], (sel.lv || 0) === x[0], x[1]); }).join('') + '</div><div class="qh">เรทอายุผู้ฟัง' + (min === '18' || min === '13' ? ' • พบคำหยาบในประโยค ตั้งขั้นต่ำให้แล้ว' : '') + '</div><div class="ch">' + RT.map(function (x) { return b('rate', x[0], rt === x[0], x[1]); }).join('') + b('rude', 1, sel.rude || min === '13' || min === '18', '🤬 เสียงนี้มีคำหยาบ') + '</div>' + (min === 'no' ? '<div class="qh" style="color:#fda4af">มีคำทางเพศ ส่งประโยคนี้ไม่ได้</div>' : '');
  }
  function metaSet(k, id) { if (k === 'lv') sel.lv = +id; else if (k === 'rate') sel.rate = id; else sel.rude = !sel.rude; if (el) el.querySelectorAll('[data-meta]').forEach(function (d) { d.innerHTML = metaHtml(d.dataset.meta); }); ready(); qsReady(); }
  var metaLoad = function (x) { sel.lv = (x && x.lv) || 0; sel.rate = (x && x.rate) || 'all'; sel.rude = !!(x && x.rude); };
  var stOf = function (x) { return x === '18' ? 'live18' : x === '13' ? 'live13' : 'live'; };
  function isLive(x) { return /^live/.test(x || ''); }
  var qs = null; /* { make, doc } */
  var WHEN = 'น้องจะใช้เสียงนี้ตอนอารมณ์ที่เลือก (ไม่เลือก = ได้ทุกอารมณ์)';
  function lineOf(t) { return ((window.rwPetBattle && window.rwPetBattle.lines()) || []).concat((window.rwPetLines && window.rwPetLines.all()) || []).find(function (x) { return x.t === t; }); }
  /* ไอเท็มที่มีเสียงอยู่แล้ว: เสียงใหม่แทนเสียงเดิม (เฉพาะเสียงของตัวเองหรือเจ้าของ) */
  function itemRedo() { var x = qs && !qs.make && !redo && itemOf(tgSel); if (!x || sending || recording() || blob) return; if (Date.now() - lastTap < 350) { setTimeout(itemRedo, 360); return; } /* ไม่วาดทับระหว่างนิ้วกำลังกด */ var d = vdocs.filter(function (v) { return (v.tg === 'desc_' + x.id || (x.g !== 'chr' && v.tg === x.id)) && canRedo(v); })[0]; if (!d) return; redo = { id: d.id, text: d.text, status: d.status, url: d.url }; paintQs(); }
  function itemSheet(tg, file) { var x = itemOf(tg); if (!x || !el) return; tgSel = 'desc_' + x.id; quickSheet(itemText(x), null); itemRedo(); if (file) loadFile(file); }
  function quickSheet(text, doc, make) {
    if (recording()) mr.stop(); qs = { make: !!make, doc: doc }; setBlob(null); sel.moods = {}; sel.sex = ''; metaLoad(doc);
    if (doc) { redo = { id: doc.id, text: doc.text, status: doc.status, url: doc.url }; (doc.moods || []).forEach(function (m) { sel.moods[m] = true; }); sel.persona = doc.persona || ''; sel.sex = doc.sex || ''; tgSel = doc.tg || ''; }
    else { redo = null; var ln = lineOf(text); if (ln && !make) { sel.moods[ln.m] = true; sel.lv = ln.l || 0; } if (!make && (lf === 'm' || lf === 'f')) sel.sex = lf; }
    textVal = String(text || '').slice(0, make ? 80 : 120); paintQs();
    if (make) { var i = el.querySelector('[data-qs] [data-qt]'); if (i) i.focus(); }
  }
  function closeQs() { if (!qs) return; if (solo) return close(); if (itemOf(tgSel)) tgSel = ''; qs = null; if (recording()) { mr.onstop = function () { mr.stream.getTracks().forEach(function (t) { t.stop(); }); }; mr.stop(); } redo = null; textVal = ''; sel.moods = {}; setBlob(null); var d = el && el.querySelector('[data-qs]'); if (d) d.remove(); draw(); }
  function paintQs() {
    if (!qs || !el) return; var d = el.querySelector('[data-qs]');
    if (!d) {
      d = document.createElement('div'); d.setAttribute('data-qs', ''); d.innerHTML = '<div class="qsh" role="dialog" aria-label="พากย์ประโยคนี้"></div>';
      d.addEventListener('click', function (e) {
        e.stopPropagation(); if (e.target === d) return closeQs(); var b = e.target.closest('[data-q1]'); if (!b) return; var k = b.dataset.q1;
        if (k === 'x') closeQs(); else if (k === 'rec') record(); else if (k === 'rack') rack(raw || blob); else if (k === 'rackold') rackOld(); else if (k === 'file') el.querySelector('input[type=file]').click(); else if (k === 'hear' || k === 'old') { var u = k === 'old' ? (redo && URL_OK.test(redo.url) ? redo.url : '') : blobUrl; if (u) { if (!player) player = new Audio(); player.src = u; player.play().catch(function () {}); } }
        else if (k === 'lv' || k === 'rate' || k === 'rude') metaSet(k, b.dataset.id);
        else if (k === 'sex') { sel.sex=b.dataset.id; d.querySelectorAll('[data-q1=sex]').forEach(function(x){x.classList.toggle('a',x.dataset.id===sel.sex);});qsReady(); }
        else if (k === 'mood') { var m = b.dataset.id; sel.moods[m] = !sel.moods[m]; b.classList.toggle('a', !!sel.moods[m]); }
        else if (k === 'keep') makeLine().then(function (ok) { if (ok) closeQs(); }); else if (k === 'send') { if (qs.make) makeLine(true).then(function () { send(); }); else send(); }
      });
      d.addEventListener('input', function (e) { if (e.target.hasAttribute('data-qt')) { textVal = e.target.value; var mt = d.querySelector('[data-meta]'); if (mt) mt.innerHTML = metaHtml('q1'); qsReady(); } });
      el.querySelector('.sh').appendChild(d);
    }
    var box = d.firstChild, top = box.scrollTop, rec = recording(), it = !qs.make && itemOf(tgSel);
    if (it) { /* v2.628 เสียงไอเท็ม: เปิดมาอัดได้ทันที ไม่ถามอารมณ์ ระดับ เพศ */
      box.setAttribute('aria-label', 'เสียงไอเท็ม'); var bad = window.rwVoiceRate(textVal) === 'no';
      box.innerHTML = '<div class="iv0"><i>' + E(it.ic || '📦') + '</i><div><b>' + E(it.n) + '</b><small>' + (redo ? 'อัดใหม่แทนเสียงเดิม' : 'เสียงบอกสรรพคุณ') + '</small></div><button type="button" data-q1="x" aria-label="ปิด" class="qx">✕</button></div>'
        + '<label class="qh" for="rwIvT">คำที่พูดในเสียงนี้</label><textarea id="rwIvT" data-qt maxlength="120" rows="2">' + E(textVal) + '</textarea>'
        + '<div class="ivr"><button type="button" data-q1="rec" class="ivm' + (rec ? ' on' : '') + '" aria-label="' + (rec ? 'หยุดอัด' : 'อัดเสียง') + '">' + (rec ? '⏹️' : '🎙️') + '</button><canvas></canvas></div><div class="qh ivt" data-tm aria-live="polite">' + (rec ? 'กำลังอัด… 0.0 / 10 วิ' : blob ? 'พร้อมบันทึก ยาว ' + (dur ? dur.toFixed(1) + ' วินาที' : '-') : 'แตะไมค์แล้วพูดได้เลย ไม่เกิน 10 วินาที') + '</div>'
        + '<div class="qb"><button type="button" data-q1="file"' + (rec ? ' disabled' : '') + '>📁 อัปโหลดไฟล์</button>' + (blob && !rec ? '<button type="button" data-q1="hear">▶ ฟังเสียงใหม่</button><button type="button" data-q1="rack">🎛️ แต่งเสียง</button>' : redo ? '<button type="button" data-q1="old">▶ ฟังเสียงเดิม</button><button type="button" data-q1="rackold">🎛️ แต่งเสียงเดิม</button>' : '') + '</div>'
        + (bad ? '<div class="qh" style="color:#fda4af">มีคำทางเพศ ส่งประโยคนี้ไม่ได้</div>' : '') + '<button type="button" data-q1="send" class="qsend"></button><div class="qh ivt">ผู้เล่นจะได้ยินเมื่อกดหรือเปิดการ์ดไอเท็มนี้</div>';
      box.scrollTop = top; if (!rec) wave(peaks); qsReady(); return;
    }
    box.setAttribute('aria-label', 'พากย์ประโยคนี้');
    box.innerHTML = '<div style="display:flex;align-items:center;gap:8px"><b style="flex:1;font-size:16px">' + (qs.make ? '＋ สร้างประโยคใหม่' : redo ? '🔁 อัปเดตเสียง' : '🎙️ พากย์ประโยคนี้') + '</b><button type="button" data-q1="x" aria-label="ปิด" class="qx">✕</button></div>'
      + '<input type="text" data-qt maxlength="' + (qs.make ? 80 : 120) + '" placeholder="พิมพ์คำหรือประโยคที่น้องจะพูด" value="' + E(textVal) + '">'
      + '<div class="qh">อารมณ์ • ' + WHEN + '</div><div class="ch">' + MOODS.map(function (m) { return '<button type="button" data-q1="mood" data-id="' + m[0] + '" class="' + (sel.moods[m[0]] ? 'a' : '') + '">' + m[1] + '</button>'; }).join('') + '</div>'
      + '<div data-meta="q1">' + metaHtml('q1') + '</div>'
      + '<div class="qh">เลือกเพศเสียงที่อัดหรืออัปโหลด</div><div class="sex-pick">' + [['m','♂','เสียงน้องตัวผู้'],['f','♀','เสียงน้องตัวเมีย']].map(function(p){return '<button type="button" data-q1="sex" data-id="'+p[0]+'" class="'+(sel.sex===p[0]?'a':'')+'"><b>'+p[1]+'</b>'+p[2]+'</button>';}).join('') + '</div>'
      + '<div class="qb"><button type="button" data-q1="rec" class="' + (rec ? 'on' : 'go1') + '">' + (rec ? '⏹️ หยุดอัด' : '🎙️ อัดเสียง') + '</button><button type="button" data-q1="file"' + (rec ? ' disabled' : '') + '>📁 อัปโหลดไฟล์</button></div>'
      + '<div class="qh" data-tm aria-live="polite">' + (rec ? 'กำลังอัด… 0.0 / 10 วิ' : blob ? '✅ พร้อมส่ง • ยาว ' + (dur ? dur.toFixed(1) + ' วิ' : '-') : 'ยังไม่มีเสียง อัดหรืออัปโหลดได้เลย (ไม่เกิน 10 วิ)') + '</div>'
      + (blob && !rec || redo ? '<div class="qb">' + (blob && !rec ? '<button type="button" data-q1="hear">▶ ฟังเสียงใหม่</button><button type="button" data-q1="rack">🎛️ แต่งเสียง</button>' : '') + (redo ? '<button type="button" data-q1="old">▶ ฟังเสียงเดิม</button>' + (blob ? '' : '<button type="button" data-q1="rackold">🎛️ แต่งเสียงเดิม</button>') : '') + '</div>' : '')
      + '<button type="button" data-q1="send" class="qsend"></button>' + (qs.make ? '<button type="button" data-q1="keep" class="qkeep">เก็บประโยคไว้อัดทีหลัง</button>' : '');
    box.scrollTop = top; qsReady();
  }
  function qsReady() { var b = el && el.querySelector('[data-qs] [data-q1=send]'); if (!b) return; var iv = itemOf(tgSel), nos = !iv && !['m','f'].includes(sel.sex); b.disabled = !norm(textVal) || rateNow() === 'no' || !blob || nos || sending || recording(); b.textContent = sending ? 'กำลังส่ง…' : nos ? 'เลือกเสียงตัวผู้หรือตัวเมียก่อน' : !blob ? 'อัดหรืออัปโหลดเสียงก่อน' : !norm(textVal) ? 'พิมพ์คำที่พูดก่อน' : isOwner() ? '✅ บันทึกเสียง ใช้งานเลย' : '📨 ส่งให้เจ้าของอนุมัติ'; }
  function twice(key) { var now = Date.now(), d = tapped.k === key && now - tapped.t < 600; tapped = d ? { k: '', t: 0 } : { k: key, t: now }; return d; }
  function head() {
    var said = Object.keys(ls('rw_pv_said', {})).filter(function (t) { return norm(t); }), have = {}; liveRows().forEach(function (x) { have[x.n] = 1; });
    var done = said.filter(function (t) { return have[norm(t)]; }).length;
    var s = el.querySelector('.hd small'); if (s) s.textContent = 'ใช้งานอยู่ ' + liveRows().length + ' เสียง • ประโยคที่น้องพูดมีเสียงแล้ว ' + done + '/' + said.length;
  }
  function ready() {
    if (!el) return; var ok1 = !!norm(textVal), go = el.querySelector('[data-v="send"]');
    var od = el.querySelector('[data-old]'); if (od) { var n = norm(textVal), c = !redo && lf === 'todo' && n ? liveRows().filter(function (x) { return x.n === n; }).length : 0, h = c ? '<button type="button" data-v="fix" style="width:100%;min-height:44px;margin-top:8px;border-radius:14px;font-size:13px;font-weight:800;background:rgba(16,185,129,.25)">🎧 ประโยคนี้มีแล้ว ' + c + ' เสียง • ฟังหรืออัปเดต</button>' : ''; if (od.__h !== h) { od.__h = h; od.innerHTML = h; } }
    var s1 = el.querySelector('[data-st="1"]'), s3 = el.querySelector('[data-st="3"]'); if (s1) s1.classList.toggle('ok', ok1); if (s3) s3.classList.toggle('ok', !!blob);
    if (go) { go.disabled = !(ok1 && blob) || sending || recording(); go.textContent = sending ? '⏳ กำลังอัปโหลด…' : !ok1 ? '① เลือกหรือพิมพ์ประโยคก่อน' : !blob ? '③ อัดเสียงก่อน' : isOwner() ? '✅ บันทึกและใช้งานเลย' : '📨 ส่งให้เจ้าของอนุมัติ'; }
  }
  /* v2.555 อัปเดตเสียงที่พากย์แล้ว: เติมคำพูด อารมณ์ และเป้าหมายให้ครบ แค่อัดหรืออัปโหลดใหม่ • เสียงเดิมใช้ต่อจนกว่าเสียงใหม่จะใช้งานได้ */
  var redo = null, find = '';
  var meUid = function () { var C = CU(); return C && C.user.uid; };
  var canRedo = function (x) { return isOwner() || x.by === meUid(); };
  function startRedo(x) { metaLoad(x); redo = { id: x.id, text: x.text, status: x.status, url: x.url }; textVal = x.text; sel.moods = {}; (x.moods || []).forEach(function (m) { sel.moods[m] = true; }); sel.persona = x.persona || ''; sel.sex = x.sex || ''; tgSel = x.tg || ''; setBlob(null); tab = 'new'; draw(); var bd = el && el.querySelector('.bd'); if (bd) bd.scrollTop = 0; }
  function listRows() {
    var q = find.trim().toLowerCase(), out = rows.map(function (x, i) { return { x: x, i: i }; }).filter(function (z) { return !q || String(z.x.text + ' ' + (z.x.byName || '') + ' ' + (z.x.tg ? tgName(z.x.tg) : '')).toLowerCase().indexOf(q) >= 0; });
    return out.map(function (z) { var x = z.x, i = z.i, md = MOODS.filter(function (m) { return (x.moods || []).indexOf(m[0]) >= 0; }).map(function (m) { return m[1].split(' ')[0]; }).join(''); return '<div class="r"><button type="button" class="pl" data-v="play" data-id="' + i + '" aria-label="ฟัง">▶</button><span>“' + E(x.text) + '”<small>' + E((x.byName || '') + ' • ' + (itemOf(x.tg) ? 'เสียงไอเท็ม' : (x.sex === 'm' ? '♂ ชาย' : x.sex === 'f' ? '♀ หญิง' : '⚧ ทุกเพศ') + ' • ' + (md || 'ทุกอารมณ์')) + (x.lv ? ' • ระดับ ' + x.lv : '') + (x.rate && x.rate !== 'all' ? ' • 🔞 ' + x.rate + '+' : '') + (x.rude ? ' • 🤬 คำหยาบ' : '') + (x.tg ? ' • 🎯 ' + tgName(x.tg) : '') + ' • ' + (isLive(x.status) ? '🟢 ใช้งานอยู่' : x.rep ? '🟡 รออนุมัติ (แทนเสียงเดิม)' : '🟡 รออนุมัติ')) + '</small></span>' + (canRedo(x) ? '<button type="button" data-v="alt" data-id="' + i + '" aria-label="เพิ่มเสียงอีกแบบ">＋เทค</button><button type="button" data-v="redo1" data-id="' + i + '" aria-label="อัดหรืออัปโหลดใหม่แทน">🔁</button>' : '') + (isOwner() ? '<button type="button" data-v="rerate" data-id="' + i + '" aria-label="เปลี่ยนเรทอายุ">' + (x.rate === '18' ? '🔴 18+' : x.rate === '13' ? '🟡 13+' : '🟢 ทุกวัย') + '</button>' : '') + (isOwner() && !isLive(x.status) ? '<button type="button" data-v="ok" data-id="' + i + '">อนุมัติ</button>' : '') + (isOwner() || (x.by === meUid() && x.status === 'pending') ? '<button type="button" data-v="del" data-id="' + i + '" aria-label="ลบ">🗑</button>' : '') + '</div>'; }).join('') || '<p style="padding:20px;font-size:13px;color:#94a3b8">ไม่พบคำนี้</p>';
  }
  var drf = ''; /* มีงานที่ยังไม่ได้ส่งค้างอยู่ในเครื่อง */
  function draw() {
    if (!el) return; var tabs = [['new', '🎙️ พากย์ใหม่'], ['mine', '📂 ของฉัน']]; if (drf && !blob) tabs.push(['drf', '⏳ งานค้าง']); if (isOwner()) tabs.push(['review', '✅ รออนุมัติ'], ['all', '🔊 ใช้งานอยู่'], ['actors', '👥 นักพากย์']);
    el.querySelector('.tb').innerHTML = tabs.map(function (t) { return '<button type="button" data-v="tab" data-id="' + t[0] + '" class="' + (tab === t[0] ? 'a' : '') + '">' + t[1] + '</button>'; }).join('');
    head(); paintQs(); var bd = el.querySelector('.bd'), st = bd.scrollTop;
    if (tab === 'new') {
      var rec = recording();
      bd.innerHTML = (redo ? '<div class="card" style="border-color:#fbbf24"><b style="font-size:13.5px">🔁 อัปเดตเสียง “' + E(redo.text) + '”</b><div style="font-size:12px;color:#cbd5e1;margin-top:4px">อัดหรืออัปโหลดเสียงใหม่แล้วกดส่ง เสียงเดิมยังใช้อยู่จนกว่าเสียงใหม่จะใช้งานได้</div><div class="ch"><button type="button" data-v="oldplay">▶ ฟังเสียงเดิม</button><button type="button" data-v="noredo">ยกเลิก</button></div></div>' : '') + '<div class="two"><div class="colA"><div class="card"><div class="st" data-st="1"><i>1</i>ประโยคที่น้องจะพูด</div><input type="text" data-t maxlength="120" placeholder="พิมพ์ประโยคเอง หรือแตะจากรายการ" value="' + E(textVal) + '"><button type="button" data-v="make" style="width:100%;min-height:44px;margin-top:8px;border-radius:99px;font-size:13.5px;font-weight:800;background:rgba(16,185,129,.3)">＋ สร้างประโยคเอง</button><div class="ch" data-lf>' + lineTabs() + '</div><div style="font-size:11.5px;color:#94a3b8;margin-top:6px">แตะสองครั้งที่ประโยค = อัด อัปโหลด หรือแก้คำ</div><div class="lines">' + lineList('') + '</div><div data-old></div><button type="button" data-v="more" style="width:100%;min-height:44px;margin-top:8px;border-radius:99px;font-size:13.5px;font-weight:800;background:rgba(139,92,246,.35)">✨ แต่งประโยควัยรุ่นเพิ่ม</button></div>'
        + '<div class="card"><div class="st ok"><i>2</i>อารมณ์และนิสัย <small style="font-weight:600;color:#94a3b8">(ไม่เลือก = ใช้ได้ทุกแบบ)</small></div><div class="ch">' + MOODS.map(function (m) { return '<button type="button" data-v="mood" data-id="' + m[0] + '" class="' + (sel.moods[m[0]] ? 'a' : '') + '">' + m[1] + '</button>'; }).join('') + '</div><select data-pe aria-label="นิสัย">' + PERS.map(function (p) { return '<option value="' + p[0] + '"' + (sel.persona === p[0] ? ' selected' : '') + '>' + p[1] + '</option>'; }).join('') + '</select><div data-meta="v">' + metaHtml('v') + '</div><div class="sex-pick">' + [['m','♂','เสียงน้องตัวผู้'],['f','♀','เสียงน้องตัวเมีย']].map(function(p){return '<button type="button" data-v="sex" data-id="'+p[0]+'" class="'+(sel.sex===p[0]?'a':'')+'"><b>'+p[1]+'</b>'+p[2]+'</button>';}).join('') + '</div></div></div>'
        + '<div class="colB"><div class="card"><div class="st ok"><i>🎯</i>ใช้เสียงนี้กับ</div><select data-tg aria-label="ใช้กับ">' + tgOpts() + '</select></div><div class="card"><div class="st" data-st="3"><i>3</i>อัดเสียง</div><canvas></canvas><div class="recw"><button type="button" class="side" data-v="hear" aria-label="ฟังเสียงที่อัด"' + (blob && !rec ? '' : ' disabled') + '>▶</button><button type="button" class="rec' + (rec ? ' on' : '') + '" data-v="rec" aria-label="อัดหรือหยุด">' + (rec ? '⏹️' : '🎙️') + '</button><button type="button" class="side" data-v="redo" aria-label="ทิ้งแล้วอัดใหม่"' + (blob && !rec ? '' : ' disabled') + '>🗑️</button></div>'
        + '<div class="tm" data-tm>' + (rec ? 'กำลังอัด… 0.0 / 10 วิ' : blob ? 'ความยาว ' + (dur ? dur.toFixed(1) + ' วิ' : '-') + ' • ตัดช่วงเงียบและปรับความดังให้แล้ว' : 'แตะไมค์เพื่อเริ่ม (คอม: กด Space)') + '</div><div class="ch" style="justify-content:center">' + (blob && !rec ? '<button type="button" class="a" data-v="rack">🎛️ แต่งเสียง</button>' : '') + '<button type="button" data-v="file">📁 อัปโหลดไฟล์เสียงแทน</button></div></div>'
        + '<button type="button" class="go" data-v="send"></button><div style="font-size:10.5px;color:#64748b;margin-top:8px;text-align:center">การส่งถือว่าเป็นเสียงของคุณเองและยินยอมให้ใช้ในแอป</div></div></div>';
      wave(peaks); ready();
    } else if (tab === 'actors') {
      bd.innerHTML = '<input type="text" data-q placeholder="ค้นหาชื่อสมาชิก"><div data-rows class="list" style="margin-top:10px"></div>'; drawActors('');
    } else {
      bd.innerHTML = rows.length ? '<input type="text" data-f value="' + E(find) + '" placeholder="ค้นหาคำพูด ชื่อคนพากย์ หรือไอเท็ม" style="margin:0 0 10px"><div class="list">' + listRows() + '</div>' : '<div class="em"><i>' + (tab === 'review' ? '🎉' : '🎧') + '</i>' + (tab === 'review' ? 'ไม่มีเสียงรออนุมัติ' : 'ยังไม่มีเสียง กด “พากย์ใหม่” เพื่อเริ่ม') + '</div>';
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
      var col = C.db.collection('petVoice'), s = tab === 'mine' ? await col.where('by', '==', C.user.uid).limit(200).get() : tab === 'review' ? await col.where('status', '==', 'pending').limit(300).get() : await getLive(col, 300);
      rows = s.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); }).sort(function (x, y) { return y.ts - x.ts; }); draw();
    } catch (e) { var bd = el && el.querySelector('.bd'); if (bd) bd.innerHTML = '<p style="padding:20px;font-size:12px;color:#fda4af">โหลดไม่สำเร็จ (ต้องวางกฎ Firestore ชุดใหม่ก่อน)</p>'; }
  }
  async function record() {
    if (recording()) { mr.stop(); return; }
    if (sending) return;
    if (!navigator.mediaDevices || !window.MediaRecorder) return showToast('เบราว์เซอร์นี้อัดเสียงไม่ได้ ใช้ปุ่มอัปโหลดไฟล์แทนค่ะ', 'warn');
    try {
      if (player) player.pause(); window.rwItemVoice.stop(); if (window.rwPetTalk) window.rwPetTalk.stop();
      try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume().catch(function () {}); } catch (e) {} /* ต้องปลุกในจังหวะที่นิ้วแตะ ก่อนรอไมค์ */
      var st = await navigator.mediaDevices.getUserMedia({ audio: window.rwMicHQ });
      if (!el) return st.getTracks().forEach(function (t) { t.stop(); });
      var ch = [], an = null, lv = [];
      try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); an = AC.createAnalyser(); an.fftSize = 512; AC.createMediaStreamSource(st).connect(an); } catch (e) {}
      mr = window.rwRecHQ(st, 160000); mr.ondataavailable = function (e) { if (e.data && e.data.size) ch.push(e.data); };
      mr.onstop = async function () {
        clearTimeout(stopT); cancelAnimationFrame(raf); st.getTracks().forEach(function (t) { t.stop(); }); if (!el) return;
        var res = await polish(new Blob(ch, { type: mr.mimeType || 'audio/mp4' })); if (!el) return;
        if (res.quiet) { showToast('ไมค์ไม่ส่งเสียงมาเลย ปิดแอปอื่นที่ใช้ไมค์อยู่แล้วลองอีกครั้ง', 'warn'); setBlob(null); } else { setBlob(res.blob); peaks = res.peaks; dur = res.dur; }
        draw();
      };
      setBlob(null); mr.start(); recAt = Date.now(); stopT = setTimeout(function () { if (recording()) mr.stop(); }, 10000); draw();
      var buf = an ? new Uint8Array(an.fftSize) : null;
      (function tick() {
        if (!recording() || !el) return;
        if (an) { an.getByteTimeDomainData(buf); var mx = 0; for (var i = 0; i < buf.length; i++) mx = Math.max(mx, Math.abs(buf[i] - 128) / 128); lv.push(mx); if (lv.length > 56) lv.shift(); wave(lv, true); }
        el.querySelectorAll('[data-tm]').forEach(function (t) { t.textContent = 'กำลังอัด… ' + ((Date.now() - recAt) / 1000).toFixed(1) + ' / 10 วิ'; });
        raf = requestAnimationFrame(tick);
      })();
    } catch (e) { showToast('เปิดไมค์ไม่ได้ อนุญาตไมโครโฟนก่อน หรือใช้ปุ่มอัปโหลดไฟล์', 'warn'); }
  }
  /* อัปโหลด+บันทึก 1 เสียง (ใช้ทั้งหน้าพากย์และหน้าหลายไฟล์) */
  async function pushVoice(o) {
    var C = CU(), rate = o.rate || window.rwVoiceRate(o.text), rude = o.rude != null ? o.rude : rate !== 'all', fd = new FormData(); if (!C) throw new Error('ยังไม่ได้เข้าสู่ระบบ'); fd.append('file', o.blob, 'voice'); fd.append('upload_preset', 'yuko_unsigned'); fd.append('folder', 'yuko/voice/' + C.user.uid);
    var r = await fetch('https://api.cloudinary.com/v1_1/v2kacv7m/video/upload', { method: 'POST', body: fd }), j = await r.json(); if (!r.ok || !j.public_id) throw new Error((j.error && j.error.message) || 'อัปโหลดไม่สำเร็จ'); if (j.duration && j.duration > 15.5) throw new Error('เสียงยาวเกิน 15 วินาที');
    var me = (state.users || []).find(function (u) { return u.id === state.currentUserId; }) || {};
    var nd = { text: o.text.slice(0, 120), norm: norm(o.text), moods: o.moods || [], persona: o.persona || '', ...(o.sex ? { sex: o.sex } : {}), ...(o.lv ? { lv: o.lv } : {}), ...(rate !== 'all' ? { rate: rate } : {}), ...(rude ? { rude: true } : {}), ...(o.tg ? { tg: o.tg } : {}), url: 'https://res.cloudinary.com/v2kacv7m/video/upload/f_mp3,br_256k/' + j.public_id + '.mp3', ...(o.rep ? { rep: o.rep } : {}), status: isOwner() ? stOf(rate) : 'pending', by: C.user.uid, byName: String(me.displayName || me.username || 'ทีมงาน').slice(0, 60), ts: Date.now() }; var rf = await C.db.collection('petVoice').add(nd); if (!isOwner() && rf && typeof rwNotifyUser === 'function') { var ow = (state.users || []).find(function (u) { return u.cloudUid && window.rwRankOf && window.rwRankOf(u.cloudUid) === 'owner'; }); if (ow) rwNotifyUser(ow.id, 'voice', 'vox_' + rf.id, nd.text); } if (mineC) mineC.docs.unshift({ id: rf && rf.id, data: function () { return nd; } });
  }
  function loadFile(f) { if (f.size > 60 * 1048576) return showToast('ไฟล์ใหญ่เกิน 60MB', 'warn'); return polish(f).then(function (res) { if (!el) return; if (res.quiet) return showToast('ไฟล์นี้ไม่มีเสียง', 'warn'); if (res.dur > 15) return showToast('เสียงยาวเกิน 15 วินาที ตัดให้สั้นลงก่อน', 'warn'); setBlob(res.blob); peaks = res.peaks; dur = res.dur; draw(); }); }
  /* v2.616 ตัดสินคำขอเสียง (หน้าสตูดิโอและการ์ดอนุมัติใช้ทางเดียวกัน) */
  async function decide(x, ok) {
    var C = CU(), col = C.db.collection('petVoice'); if (ok) { await col.doc(x.id).update({ status: stOf(x.rate) }); if (x.rep) { try { await col.doc(x.rep).delete(); } catch (er) {} } } else await col.doc(x.id).delete();
    mineC = null; if (window.rwTellTeam) window.rwTellTeam(x.by, ok ? '🎉 เสียงพากย์ “' + x.text.slice(0, 40) + '” ผ่านแล้ว ใช้งานในแอปได้เลย' : 'เสียงพากย์ “' + x.text.slice(0, 40) + '” ยังไม่ผ่าน ลองอัดส่งใหม่ได้ค่ะ'); refresh(true); if (el && tab === 'review') load();
  }
  window.rwVoiceApi = { resume: resume, decide: decide, polish: polish, push: pushVoice, load: loadFile, quick: function (t) { quickSheet(t, null); }, isItem: function (tg) { return !!itemOf(tg); }, itemText: function (id) { var x = itemOf('desc_' + id); return x ? itemText(x) : ''; }, item: async function (id, f) { await open('new', 'desc_' + id); if (el && f) loadFile(f); }, norm: norm, moods: MOODS, rate: function (t) { return window.rwVoiceRate(t); }, texts: function () { var o = {}; lines('').forEach(function (x) { o[x.t] = 1; }); vdocs.forEach(function (x) { if (x.text) o[x.text] = 1; }); ((window.rwPetBattle && window.rwPetBattle.lines()) || []).forEach(function (x) { o[x.t] = 1; }); return Object.keys(o); }, moodOf: function (t) { var l = lineOf(t); return l && l.m || ''; }, refresh: function () { refresh(true); if (el && tab === 'new') loadDocs(); else if (el) load(); } };
  async function send() {
    var C = CU(), text = textVal.trim(); if (!C || !blob || sending) return; if (!norm(text)) return showToast('พิมพ์ข้อความก่อนค่ะ', 'warn'); var iv = itemOf(tgSel); if(!iv&&!['m','f'].includes(sel.sex))return showToast('เลือกเพศเสียงก่อนส่งค่ะ','warn'); var rate = rateNow(), rude = rate !== 'all' && (sel.rude || window.rwVoiceRate(text) !== 'all'); if (rate === 'no') return showToast('ประโยคนี้มีคำทางเพศ ส่งไม่ได้ค่ะ', 'warn');
    sending = true; ready(); qsReady();
    try {
      await pushVoice({ blob: blob, text: text, moods: iv ? [] : Object.keys(sel.moods).filter(function (k) { return sel.moods[k]; }), persona: iv ? '' : sel.persona, sex: iv ? '' : sel.sex, lv: iv ? 0 : sel.lv, rate: rate, rude: rude, tg: tgSel, rep: redo && !isOwner() && isLive(redo.status) ? redo.id : '' });
      if (redo && (isOwner() || !isLive(redo.status))) { try { await C.db.collection('petVoice').doc(redo.id).delete(); mineC = null; } catch (er) {} }
      drop(); redo = null; setBlob(null); textVal = ''; sending = false; if (qs) { qs = null; if (iv) tgSel = ''; sel.moods = {}; var qd = el && el.querySelector('[data-qs]'); if (qd) qd.remove(); } showToast(isOwner() ? 'บันทึกเสียงแล้ว ✨ เลือกประโยคต่อไปได้เลย' : 'ส่งแล้ว รอเจ้าของอนุมัติค่ะ', 'success'); await refresh(true); if (solo) { close(true); try { window.dispatchEvent(new CustomEvent('rwitemvoice', { detail: iv && iv.id })); } catch (er) {} return; } draw(); loadDocs();
    } catch (e) { showToast('ส่งไม่สำเร็จ: ' + ((e && (e.code === 'permission-denied' ? 'ยังไม่มีสิทธิ์ หรือยังไม่ได้วางกฎใหม่' : e.message)) || ''), 'warn'); sending = false; draw(); }
  }
  var solo = false; /* เปิดมาเพื่อไอเท็มชิ้นเดียว ปิดแล้วกลับไปที่การ์ด */
  async function open(startTab, target, preset, mood) {
    var C = CU(); if (!C) return showToast('เข้าสู่ระบบ Cloud ก่อนค่ะ', 'warn');
    if (!isOwner() && !window.rwVoiceActor) { actor = false; if (!window.__rwViewAs) try { var d = await C.db.collection('voiceActors').doc(C.user.uid).get(); actor = d.exists; if (actor && window.rwCreatorSet) window.rwCreatorSet('voice', true); } catch (e) {} if (!actor) return showToast('เฉพาะนักพากย์ที่เจ้าของให้สิทธิ์ค่ะ', 'warn'); }
    if (el) await close(true); solo = false; qs = null; redo = null; find = ''; lf = 'todo'; vdocs = []; tab = startTab || 'new'; tgSel = target || ''; setBlob(null); sending = false; el = document.createElement('div'); el.id = 'rwVo';
    el.innerHTML = '<div class="sh"><div class="hd"><span class="logo">🎙️</span><div><b>สตูดิโอพากย์น้อง</b><small></small></div><button type="button" data-v="mute" title="เปิด/ปิดเสียงพากย์ในเครื่องนี้" aria-label="เปิดปิดเสียงพากย์">' + (off() ? '🔇' : '🔊') + '</button><button type="button" data-v="x">✕</button></div><div class="tb"></div><div class="bd"></div><input type="file" accept="audio/*,.mp3,.m4a,.wav,.aac,.ogg,.opus,.flac,.caf,.aif,.aiff" hidden></div>';
    if (window.rwPetLines) window.rwPetLines.load(true).then(function () { if (el && tab === 'new' && !recording() && !blob) draw(); });
    document.body.appendChild(el); draw(); if (tab !== 'new') load(); else try { if (window.rwPetLines && Date.now() - (+localStorage.getItem('rw_vl_auto') || 0) > 864e5 && lines('').filter(function (x) { return !x.h; }).length < 25) { localStorage.setItem('rw_vl_auto', String(Date.now())); moreLines(null); } } catch (e) {} /* ประโยคเหลือน้อย = แต่งเพิ่มให้เองวันละครั้ง */ document.addEventListener('keydown', key, true); refresh(true).then(function () { if (el && tab === 'new') { head(); redrawLines(); } }); loadDocs();
    if (itemOf(target) && (startTab || 'new') === 'new') { solo = true; el.classList.add('solo'); itemSheet(target); }
    else if (preset) { quickSheet(preset, null); var wc = (window.rwW3Cast || {})[target]; if (wc) { tgSel = target; if (wc.sex === 'm' || wc.sex === 'f') sel.sex = wc.sex; sel.moods = {}; if (mood) sel.moods[mood] = true; paintQs(); } }
    drf = ''; if (VD() && !rsm) { setTimeout(function () { VD().ask(); }, 500); if (VD().has) VD().has().then(function (h) { if (h && el && !blob && !recording()) { drf = h; draw(); } }); }
    var file = el.querySelector('input[type=file]');
    file.addEventListener('change', function () { var f = file.files && file.files[0]; file.value = ''; if (!f) return; loadFile(f); });
    el.addEventListener('input', function (e) { if (e.target.hasAttribute('data-t')) { textVal = e.target.value; var bx = el.querySelector('.lines'); if (bx) bx.innerHTML = lineList(textVal); ready(); } if (e.target.hasAttribute('data-q')) drawActors(e.target.value); if (e.target.hasAttribute('data-f')) { find = e.target.value; var L = el.querySelector('.list'); if (L) L.innerHTML = listRows(); } });
    el.addEventListener('change', function (e) { if (e.target.hasAttribute('data-pe')) sel.persona = e.target.value; if (e.target.hasAttribute('data-tg')) { tgSel = e.target.value; if (itemOf(tgSel) && !recording()) { var kb = blob, kp = peaks, kd = dur; itemSheet(tgSel); if (kb) { setBlob(kb); peaks = kp; dur = kd; paintQs(); } } } });
    el.addEventListener('click', async function (e) {
      if (e.target === el) return close(); var b = e.target.closest('[data-v]'); if (!b) return; var k = b.dataset.v, id = b.dataset.id, C = CU(); if (!C) return;
      if (k === 'tab' && id === 'drf') { var dk = drf; drf = ''; var dc = document.getElementById('rwVDr'); if (dc) dc.remove(); if (dk === 'many') window.rwVoiceDrop.open(); else resume(); return; } if (k === 'x') close(); else if (k === 'rack') rack(raw || blob); else if (k === 'hear') { if (blobUrl) { if (!player) player = new Audio(); player.src = blobUrl; player.play().catch(function () {}); } } else if (k === 'redo') { setBlob(null); draw(); } else if (k === 'mute') { try { localStorage.setItem('rw_pv_off', localStorage.getItem('rw_pv_off') === '1' ? '0' : '1'); } catch (er) {} b.textContent = off() ? '🔇' : '🔊'; b.title = off() ? 'เสียงพากย์ปิดอยู่' : 'เสียงพากย์เปิดอยู่'; if (off() && window.rwPetTalk) window.rwPetTalk.stop(); showToast(off() ? 'เสียงพากย์ปิดอยู่' : 'เปิดเสียงพากย์แล้ว', 'info'); }
      else if ((k === 'alt' || k === 'redo1') && itemOf(rows[id].tg)) { quickSheet(rows[id].text, k === 'alt' ? null : rows[id]); tgSel = rows[id].tg; paintQs(); } else if (k === 'alt') { var z=rows[id]; metaLoad(z); redo=null;textVal=z.text;sel.moods={};(z.moods||[]).forEach(function(m){sel.moods[m]=true;});sel.sex=z.sex||'';sel.persona=z.persona||'';tgSel=z.tg||'';setBlob(null);tab='new';draw();} else if (k === 'redo1') startRedo(rows[id]); else if (k === 'noredo') { redo = null; textVal = ''; setBlob(null); draw(); } else if (k === 'oldplay') { if (redo && URL_OK.test(redo.url)) { if (!player) player = new Audio(); player.src = redo.url; player.play().catch(function () {}); } } else if (k === 'fix') { lf = 'done'; redrawLines(textVal); } else if (k === 'lf') { lf = id; if(id==='m'||id==='f')sel.sex=id; redrawLines(); ready(); } else if (k === 'lv' || k === 'rate' || k === 'rude') metaSet(k, id); else if (k === 'sex') { sel.sex=id; el.querySelectorAll('[data-v=sex]').forEach(function(x){x.classList.toggle('a',x.dataset.id===id);});ready(); } else if (k === 'make') quickSheet(textVal.trim(), null, true);
      else if (k === 'vd') { var vd = vdocs[id]; if (!vd) return; if (twice('v' + vd.id)) return quickSheet(vd.text, vd); if (URL_OK.test(vd.url)) { if (!player) player = new Audio(); player.src = vd.url; player.play().catch(function () {}); } }
      else if (k === 'tab') { if (recording()) mr.stop(); find = ''; tab = id; el.querySelector('.bd').scrollTop = 0; if (tab === 'new') { draw(); loadDocs(); } else load(); } else if (k === 'more') moreLines(b); else if (k === 'said') { if (twice('s' + id)) return quickSheet(id, null); textVal = id; if (lf === 'm' || lf === 'f') { sel.sex = lf; el.querySelectorAll('[data-v=sex]').forEach(function(x){x.classList.toggle('a',x.dataset.id===lf);}); } var bl = lineOf(id); if (bl && bl.l !== undefined) { sel.lv = bl.l; } if (bl) { sel.moods = {}; sel.moods[bl.m] = true; el.querySelectorAll('[data-v=mood]').forEach(function (n) { n.classList.toggle('a', n.dataset.id === bl.m); }); } var inp = el.querySelector('[data-t]'); if (inp) inp.value = id; el.querySelectorAll('.ln').forEach(function (n) { n.classList.toggle('a', n === b); }); ready(); } else if (k === 'mood') { sel.moods[id] = !sel.moods[id]; b.classList.toggle('a', !!sel.moods[id]); }
      else if (k === 'rec') record(); else if (k === 'file') file.click(); else if (k === 'send') send();
      else if (k === 'play') { var r = rows[id]; if (r && URL_OK.test(r.url)) { if (!player) player = new Audio(); player.src = r.url; player.play().catch(function () {}); } }
      else if (k === 'rerate') { var rz = rows[id], mn = window.rwVoiceRate(rz.text), seq = ['all', '13', '18'].filter(function (x) { return x !== 'all' || (mn === 'all' && !rz.rude); }).filter(function (x) { return !(mn === '18' && x === '13'); }), nr = seq[(seq.indexOf(rz.rate || 'all') + 1) % seq.length]; try { await C.db.collection('petVoice').doc(rz.id).update({ rate: nr, status: isLive(rz.status) ? stOf(nr) : 'pending' }); rz.rate = nr; if (isLive(rz.status)) { rz.status = stOf(nr); refresh(true); } b.textContent = nr === '18' ? '🔴 18+' : nr === '13' ? '🟡 13+' : '🟢 ทุกวัย'; } catch (er) { showToast('เปลี่ยนเรทไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่)', 'warn'); } }
      else if (k === 'ok') { try { await C.db.collection('petVoice').doc(rows[id].id).update({ status: stOf(rows[id].rate) }); mineC = null; if (rows[id].rep) { try { await C.db.collection('petVoice').doc(rows[id].rep).delete(); } catch (er) {} } if (window.rwTellTeam) window.rwTellTeam(rows[id].by, '🎉 เสียงพากย์ “' + rows[id].text.slice(0, 40) + '” ผ่านแล้ว น้องใช้เสียงนี้ได้เลย'); refresh(true); load(); } catch (er) { showToast('บันทึกไม่สำเร็จ', 'warn'); } }
      else if (k === 'del') { var target = rows[id]; if (!target || !(isOwner() || (target.by === meUid() && target.status === 'pending'))) return; if (!(await yukoConfirm('ลบเสียงพากย์ “' + target.text.slice(0, 40) + '” ใช่ไหม? เสียงนี้จะหยุดใช้งานทันที และกู้คืนจากสตูดิโอไม่ได้', 'ลบเสียงพากย์', true))) return; try { await C.db.collection('petVoice').doc(rows[id].id).delete(); mineC = null; if (!isLive(rows[id].status) && window.rwTellTeam) window.rwTellTeam(rows[id].by, 'เสียงพากย์ “' + rows[id].text.slice(0, 40) + '” ยังไม่ผ่าน ลองอัดส่งใหม่ได้ค่ะ'); await refresh(true); await load(); showToast('ลบเสียงพากย์แล้ว', 'success'); } catch (er) { showToast('ลบไม่สำเร็จ', 'warn'); } }
      else if (k === 'actor') { try { var ref = C.db.collection('voiceActors').doc(id); if (actorSet[id]) { await ref.delete(); delete actorSet[id]; } else { await ref.set({ by: C.user.uid, ts: Date.now() }); actorSet[id] = 1; showToast('ให้สิทธิ์แล้ว คนนั้นจะเห็นป๊อปอัปแจ้ง', 'success'); } drawActors((el.querySelector('[data-q]') || {}).value || ''); } catch (er) { showToast('บันทึกไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่)', 'warn'); } }
    });
  }
  window.rwVoiceStudio = open;
})();
