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
    try { var s = await C.db.collection('petVoice').where('status', '==', 'live').limit(500).get(); live = { t: Date.now(), rows: s.docs.map(function (d) { var v = d.data(); return { n: v.norm, m: v.moods || [], p: v.persona || '', u: v.url }; }).filter(function (x) { return URL_OK.test(x.u || ''); }) }; put('rw_pv_live', live); }
    catch (e) { live.t = Date.now() - 5.5 * 3600000; }
    loading = false;
  }
  setInterval(refresh, 60000); setTimeout(refresh, 5000);
  var off = function () { try { return localStorage.getItem('rw_pv_off') === '1'; } catch (e) { return false; } };
  function pickVoice(text, mood, persona) {
    var n = norm(text); if (!n) return null;
    var fit = live.rows.filter(function (x) { return (!x.m.length || x.m.indexOf(mood) >= 0) && (!x.p || x.p === persona); });
    var hit = fit.filter(function (x) { return x.n === n; });
    if (!hit.length) hit = fit.filter(function (x) { return x.n.length >= 4 && (n.indexOf(x.n) >= 0 || (n.length >= 4 && x.n.indexOf(n) >= 0)); });
    if (!hit.length) return null;
    var fresh = hit.filter(function (x) { return recent.indexOf(x.u) < 0; }), pool = fresh.length ? fresh : hit, v = pool[Math.floor(Math.random() * pool.length)];
    recent.push(v.u); if (recent.length > 3) recent.shift(); return v;
  }
  window.rwPetSay = function (text, mood, persona) {
    try {
      var said = ls('rw_pv_said', {}), t = String(text || '').slice(0, 120); if (t.length > 1) { said[t] = (said[t] || 0) + 1; var ks = Object.keys(said); if (ks.length > 120) ks.sort(function (a, b) { return said[a] - said[b]; }).slice(0, 30).forEach(function (k) { delete said[k]; }); put('rw_pv_said', said); }
      if (off() || window.__rwMute || document.hidden) return;
      if (Array.prototype.some.call(document.querySelectorAll('audio,video'), function (m) { return !m.paused && !m.muted; })) return;
      var v = pickVoice(t, mood, persona); if (!v) return;
      if (!au) au = new Audio(); au.pause(); au.src = v.u; au.volume = .9; au.play().catch(function () {});
    } catch (e) {}
  };

  /* ---------- สตูดิโอ ---------- */
  var actor = false, actorFor = '';
  setInterval(function () {
    var C = CU(); if (!C || actorFor === C.user.uid) return; actorFor = C.user.uid; actor = false;
    C.db.collection('voiceActors').doc(C.user.uid).get().then(function (d) { actor = !!d.exists; window.rwVoiceActor = actor; }).catch(function () { actorFor = ''; });
  }, 8000);
  var css = document.createElement('style'); css.id = 'rwVoCss';
  css.textContent = '#rwVo{position:fixed;inset:0;z-index:9760;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,23,.82);color:#fff}@media(min-width:640px){#rwVo{align-items:center}}#rwVo .sh{width:100%;max-width:460px;max-height:min(90dvh,760px);display:flex;flex-direction:column;border-radius:28px 28px 0 0;background:linear-gradient(175deg,#241a46,#0f0c1e 60%);border:1px solid rgba(196,181,253,.35);animation:rwVoUp .35s cubic-bezier(.2,1.2,.4,1)}@media(min-width:640px){#rwVo .sh{border-radius:28px}}@keyframes rwVoUp{from{transform:translateY(40px);opacity:0}}'
    + '#rwVo .hd{display:flex;align-items:center;gap:8px;padding:12px 12px 6px}#rwVo .hd b{flex:1}#rwVo .hd button{width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.1)}#rwVo .tb{display:flex;gap:5px;padding:0 12px 6px;overflow-x:auto}#rwVo .tb button{flex:none;padding:6px 13px;border-radius:99px;font-size:12px;font-weight:800;background:rgba(255,255,255,.08)}#rwVo .tb button.a{background:linear-gradient(135deg,#8b5cf6,#ec4899)}'
    + '#rwVo .bd{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:4px 12px max(env(safe-area-inset-bottom),14px)}#rwVo input[type=text],#rwVo select{width:100%;box-sizing:border-box;background:#0f0d18;border:1px solid rgba(255,255,255,.15);border-radius:14px;padding:10px 12px;color:#fff;font-size:16px;margin-top:6px}#rwVo .ch{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#rwVo .ch button{padding:6px 11px;border-radius:99px;font-size:12px;font-weight:700;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12)}#rwVo .ch button.a{background:#6366f1;border-color:#fff}'
    + '#rwVo .rec{display:block;margin:14px auto 6px;width:92px;height:92px;border-radius:50%;font-size:34px;background:radial-gradient(circle at 35% 30%,#fb7185,#be123c);box-shadow:0 0 0 6px rgba(244,63,94,.2)}#rwVo .rec.on{animation:rwVoP 1s ease-in-out infinite}@keyframes rwVoP{50%{box-shadow:0 0 0 18px rgba(244,63,94,.05)}}#rwVo .lbl{font-size:11.5px;color:#a5b4fc;margin-top:10px;font-weight:700}#rwVo .go{width:100%;margin-top:12px;padding:12px;border-radius:99px;font-weight:900;background:linear-gradient(135deg,#10b981,#06b6d4)}#rwVo button:disabled{opacity:.4}'
    + '#rwVo .r{display:flex;align-items:center;gap:8px;padding:9px;border-radius:16px;background:rgba(255,255,255,.05);margin-top:6px}#rwVo .r span{flex:1;min-width:0;font-size:12.5px}#rwVo .r small{display:block;color:#94a3b8;font-size:10.5px}#rwVo .r button{flex:none;min-width:34px;height:34px;padding:0 9px;border-radius:99px;background:rgba(255,255,255,.12);font-size:12px;font-weight:800}';
  document.head.appendChild(css);
  var el = null, tab = 'new', sel = { moods: {}, persona: '' }, blob = null, mr = null, stopT = 0, textVal = '', rows = [];
  var PERS = [['', 'ทุกนิสัย'], ['cheer', 'ร่าเริง'], ['tsun', 'ซึนเดเระ'], ['yan', 'ยันเดเระ'], ['kuu', 'คุเดเระ'], ['dere', 'ดันเดเระ'], ['intro', 'Introvert'], ['sweet', 'อ้อนมาก'], ['teen', 'วัยรุ่น'], ['chuu', 'เกรียนนิดๆ']];
  function close() { if (mr && mr.state === 'recording') mr.stop(); if (el) el.remove(); el = null; }
  function draw() {
    if (!el) return; var tabs = [['new', '🎙️ พากย์ใหม่'], ['mine', '📂 ของฉัน']]; if (isOwner()) tabs.push(['review', '✅ รออนุมัติ'], ['all', '🔊 ใช้งานอยู่'], ['actors', '👥 นักพากย์']);
    el.querySelector('.tb').innerHTML = tabs.map(function (t) { return '<button type="button" data-v="tab" data-id="' + t[0] + '" class="' + (tab === t[0] ? 'a' : '') + '">' + t[1] + '</button>'; }).join('');
    var bd = el.querySelector('.bd');
    if (tab === 'new') {
      var said = ls('rw_pv_said', {}), top = Object.keys(said).sort(function (a, b) { return said[b] - said[a]; }).slice(0, 12);
      bd.innerHTML = '<div class="lbl">ข้อความที่น้องจะพูด</div><input type="text" data-t maxlength="120" placeholder="เช่น ฮิๆ จั๊กจี้!" value="' + E(textVal) + '">'
        + (top.length ? '<div class="lbl">น้องพูดบ่อย (แตะเพื่อใช้)</div><div class="ch">' + top.map(function (t) { return '<button type="button" data-v="said" data-id="' + E(t) + '">' + E(t.slice(0, 40)) + '</button>'; }).join('') + '</div>' : '')
        + '<div class="lbl">อารมณ์ (ไม่เลือก = ทุกอารมณ์)</div><div class="ch">' + MOODS.map(function (m) { return '<button type="button" data-v="mood" data-id="' + m[0] + '" class="' + (sel.moods[m[0]] ? 'a' : '') + '">' + m[1] + '</button>'; }).join('') + '</div>'
        + '<div class="lbl">นิสัย</div><select data-pe>' + PERS.map(function (p) { return '<option value="' + p[0] + '"' + (sel.persona === p[0] ? ' selected' : '') + '>' + p[1] + '</option>'; }).join('') + '</select>'
        + '<button type="button" class="rec' + (mr && mr.state === 'recording' ? ' on' : '') + '" data-v="rec">' + (mr && mr.state === 'recording' ? '⏹️' : '🎙️') + '</button><div style="text-align:center;font-size:11.5px;color:#94a3b8">แตะเพื่ออัด แตะอีกครั้งเพื่อหยุด (ไม่เกิน 10 วินาที)</div>'
        + '<div class="ch" style="justify-content:center"><button type="button" data-v="file">📁 หรืออัปโหลดไฟล์เสียง</button></div>'
        + (blob ? '<audio controls playsinline style="width:100%;margin-top:10px" src="' + URL.createObjectURL(blob) + '"></audio>' : '')
        + '<button type="button" class="go" data-v="send"' + (blob ? '' : ' disabled') + '>' + (isOwner() ? '✅ บันทึกและใช้งานเลย' : '📨 ส่งให้เจ้าของอนุมัติ') + '</button>'
        + '<div style="font-size:10.5px;color:#64748b;margin-top:8px;text-align:center">การส่งถือว่าเป็นเสียงของคุณเองและยินยอมให้ใช้ในแอป</div>';
    } else if (tab === 'actors') {
      bd.innerHTML = '<input type="text" data-q placeholder="ค้นหาชื่อสมาชิก"><div data-rows></div>'; drawActors('');
    } else {
      bd.innerHTML = rows.length ? rows.map(function (r, i) { return '<div class="r"><button type="button" data-v="play" data-id="' + i + '">▶</button><span>' + E(r.text) + '<small>' + E((r.byName || '') + ' • ' + ((r.moods || []).join(' ') || 'ทุกอารมณ์') + ' • ' + (r.status === 'live' ? 'ใช้งานอยู่' : 'รออนุมัติ')) + '</small></span>' + (isOwner() && r.status !== 'live' ? '<button type="button" data-v="ok" data-id="' + i + '">อนุมัติ</button>' : '') + (isOwner() || r.status !== 'live' ? '<button type="button" data-v="del" data-id="' + i + '">🗑</button>' : '') + '</div>'; }).join('') : '<p style="text-align:center;color:#94a3b8;font-size:12px;padding:20px">ยังไม่มีรายการ</p>';
    }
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
    if (mr && mr.state === 'recording') { mr.stop(); return; }
    try {
      var st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }), ch = [];
      mr = new MediaRecorder(st); mr.ondataavailable = function (e) { ch.push(e.data); };
      mr.onstop = function () { clearTimeout(stopT); st.getTracks().forEach(function (t) { t.stop(); }); blob = new Blob(ch, { type: mr.mimeType || 'audio/mp4' }); draw(); };
      mr.start(); stopT = setTimeout(function () { if (mr && mr.state === 'recording') mr.stop(); }, 10000); draw();
    } catch (e) { showToast('เปิดไมค์ไม่ได้ อนุญาตไมโครโฟนก่อน หรือใช้ปุ่มอัปโหลดไฟล์', 'warn'); }
  }
  async function send(btn) {
    var C = CU(), text = textVal.trim(); if (!C || !blob) return; if (!norm(text)) return showToast('พิมพ์ข้อความก่อนค่ะ', 'warn');
    btn.disabled = true; btn.textContent = 'กำลังอัปโหลด…';
    try {
      var fd = new FormData(); fd.append('file', blob, 'voice'); fd.append('upload_preset', 'yuko_unsigned'); fd.append('folder', 'yuko/voice/' + C.user.uid);
      var r = await fetch('https://api.cloudinary.com/v1_1/v2kacv7m/video/upload', { method: 'POST', body: fd }), j = await r.json();
      if (!r.ok || !j.public_id) throw new Error((j.error && j.error.message) || 'อัปโหลดไม่สำเร็จ');
      if (j.duration && j.duration > 15) throw new Error('เสียงยาวเกิน 15 วินาที');
      var me = (state.users || []).find(function (u) { return u.id === state.currentUserId; }) || {};
      await C.db.collection('petVoice').add({ text: text.slice(0, 120), norm: norm(text), moods: Object.keys(sel.moods).filter(function (k) { return sel.moods[k]; }), persona: sel.persona, url: 'https://res.cloudinary.com/v2kacv7m/video/upload/f_mp3/' + j.public_id + '.mp3', status: isOwner() ? 'live' : 'pending', by: C.user.uid, byName: String(me.displayName || me.username || 'ทีมงาน').slice(0, 60), ts: Date.now() });
      blob = null; textVal = ''; showToast(isOwner() ? 'บันทึกเสียงแล้ว ✨' : 'ส่งแล้ว รอเจ้าของอนุมัติค่ะ', 'success'); refresh(true); draw();
    } catch (e) { showToast('ส่งไม่สำเร็จ: ' + ((e && (e.code === 'permission-denied' ? 'ยังไม่มีสิทธิ์ หรือยังไม่ได้วางกฎใหม่' : e.message)) || ''), 'warn'); draw(); }
  }
  async function open() {
    var C = CU(); if (!C) return showToast('เข้าสู่ระบบ Cloud ก่อนค่ะ', 'warn');
    if (!isOwner() && !actor) { try { var d = await C.db.collection('voiceActors').doc(C.user.uid).get(); actor = d.exists; } catch (e) {} if (!actor) return showToast('เฉพาะนักพากย์ที่เจ้าของให้สิทธิ์ค่ะ', 'warn'); }
    close(); tab = 'new'; blob = null; el = document.createElement('div'); el.id = 'rwVo';
    el.innerHTML = '<div class="sh"><div class="hd"><b>🎙️ สตูดิโอพากย์น้อง</b><button type="button" data-v="mute" title="เปิด/ปิดเสียงพากย์ในเครื่องนี้">' + (off() ? '🔇' : '🔊') + '</button><button type="button" data-v="x">✕</button></div><div class="tb"></div><div class="bd"></div><input type="file" accept="audio/*" hidden></div>';
    document.body.appendChild(el); draw();
    var file = el.querySelector('input[type=file]');
    file.addEventListener('change', function () { var f = file.files && file.files[0]; file.value = ''; if (!f) return; if (f.size > 3 * 1048576) return showToast('ไฟล์ใหญ่เกิน 3MB', 'warn'); blob = f; draw(); });
    el.addEventListener('input', function (e) { if (e.target.hasAttribute('data-t')) textVal = e.target.value; if (e.target.hasAttribute('data-q')) drawActors(e.target.value); });
    el.addEventListener('change', function (e) { if (e.target.hasAttribute('data-pe')) sel.persona = e.target.value; });
    el.addEventListener('click', async function (e) {
      if (e.target === el) return close(); var b = e.target.closest('[data-v]'); if (!b) return; var k = b.dataset.v, id = b.dataset.id, C = CU(); if (!C) return;
      if (k === 'x') close(); else if (k === 'mute') { try { localStorage.setItem('rw_pv_off', off() ? '0' : '1'); } catch (er) {} b.textContent = off() ? '🔇' : '🔊'; }
      else if (k === 'tab') { tab = id; if (tab === 'new') draw(); else load(); } else if (k === 'said') { textVal = id; draw(); } else if (k === 'mood') { sel.moods[id] = !sel.moods[id]; draw(); }
      else if (k === 'rec') record(); else if (k === 'file') file.click(); else if (k === 'send') send(b);
      else if (k === 'play') { var r = rows[id]; if (r && URL_OK.test(r.url)) new Audio(r.url).play().catch(function () {}); }
      else if (k === 'ok') { try { await C.db.collection('petVoice').doc(rows[id].id).update({ status: 'live' }); refresh(true); load(); } catch (er) { showToast('บันทึกไม่สำเร็จ', 'warn'); } }
      else if (k === 'del') { if (!(await yukoConfirm('ลบเสียง "' + rows[id].text.slice(0, 40) + '" ?', 'ลบ', true))) return; try { await C.db.collection('petVoice').doc(rows[id].id).delete(); refresh(true); load(); } catch (er) { showToast('ลบไม่สำเร็จ', 'warn'); } }
      else if (k === 'actor') { try { var ref = C.db.collection('voiceActors').doc(id); if (actorSet[id]) { await ref.delete(); delete actorSet[id]; } else { await ref.set({ by: C.user.uid, ts: Date.now() }); actorSet[id] = 1; showToast('ให้สิทธิ์แล้ว คนนั้นจะเห็นป๊อปอัปแจ้ง', 'success'); } drawActors((el.querySelector('[data-q]') || {}).value || ''); } catch (er) { showToast('บันทึกไม่สำเร็จ (ต้องวางกฎ Firestore ใหม่)', 'warn'); } }
    });
  }
  window.rwVoiceStudio = open;
})();
