/* v2.549 สมองมีม: ท่าขยับของมีม + น้อง/ยูโกะเลือกมีมจากคลังมาตอบตามคำสำคัญและอารมณ์ + คลังประโยควัยรุ่นให้นักพากย์
   เพิ่มท่าใหม่: เติม FX (และรายชื่อใน firestore.rules) • เพิ่มประโยค: เติม BANK */
(function () {
  if (window.rwMemeBrain) return;
  /* [คีย์, ชื่อ, อิโมจิที่ปลิว, คำที่บอกอารมณ์นี้] */
  var FX = [['laugh', '😂 ขำกลิ้ง', '😂🤣', /5{3,}|ฮ่า|ฮา+|ขำ|ตลก|55|lol|กวน|ฮิ+ๆ/i], ['love', '💗 หัวใจเต้น', '💗💕', /รัก|คิดถึง|น่ารัก|เขิน|จุ๊บ|กอด|หวาน|love/i], ['cry', '😭 ร้องไห้', '💧😭', /เศร้า|ร้องไห้|เสียใจ|เหงา|ฮือ|อกหัก|งือ|sad/i], ['rage', '😡 เดือด', '💢🔥', /โกรธ|โมโห|หงุดหงิด|เดือด|หัวร้อน|งอน|รำคาญ/i], ['shock', '😱 ตกใจ', '❗⚡', /ตกใจ|อะไรนะ|จริงดิ|ห้ะ|หา!|ช็อก|โอ้โห|ว้าว|ปัง|wow/i], ['party', '🎉 ฉลอง', '🎉✨', /เย้|ยินดี|สำเร็จ|ชนะ|ปาร์ตี้|เก่ง|สุดยอด|ตัวตึง|เริ่ด/i], ['sleepy', '😴 ง่วง', '💤', /ง่วง|นอน|เหนื่อย|ฝันดี|เพลีย/i], ['yum', '😋 หิว', '🍜🍰', /หิว|กิน|อร่อย|ข้าว|ขนม|ชานม/i], ['think', '🤔 งง', '❓', /งง|คิด|เช็ก|เช็ค|สมอง|ทำไม|ยังไง|เอ๊ะ/i], ['bounce', '🏀 เด้งดึ๋ง', '✨', null], ['spin', '🌀 หมุน', '💫', null], ['float', '☁️ ลอย', '✨', null]];
  var by = {}; FX.forEach(function (f) { by[f[0]] = f; });
  var feel = function (t) { for (var i = 0; i < FX.length; i++) if (FX[i][3] && FX[i][3].test(t)) return FX[i][0]; return ''; };
  /* ---------- เลือกมีมตอบ: คำตรงคะแนนสูงสุด รองลงมาคืออารมณ์เดียวกัน ไม่ใช้อันเดิมซ้ำ ไม่ตอบถี่ ---------- */
  var last = {}, used = [], K = function (v) { return String(v || '').toLowerCase().replace(/\s+/g, ''); };
  function pick(said, reply, who) {
    var L = (window.rwStickers && window.rwStickers.all && window.rwStickers.all()) || []; if (!L.length) return null; var a = K(said), b = K(reply), mood = feel(said) || feel(reply), best = [], top = 0;
    L.forEach(function (m) { var s = 0; m.k.forEach(function (k) { k = K(k); if (k.length < 2) return; if (a.indexOf(k) >= 0) s = Math.max(s, 6 + Math.min(6, k.length)); else if (b.indexOf(k) >= 0) s = Math.max(s, 4); }); if (!s && mood && (m.fx === mood || feel(m.k.join(' ')) === mood)) s = 3; if (!s) return; if (m.s) s += 1; if (used.indexOf(m.u) >= 0) s -= 4; if (s > top) { top = s; best = [m]; } else if (s === top) best.push(m); });
    if (top < 2) return null; var gap = Date.now() - (last[who] || 0); if (top < 6 && (gap < 40000 || Math.random() < .45)) return null; /* ไม่ใช่คำตรง ๆ = นาน ๆ ที */ if (gap < 6000) return null;
    var m = best[Math.floor(Math.random() * best.length)]; last[who] = Date.now(); used.push(m.u); if (used.length > 6) used.shift(); return m;
  }
  /* เล่นท่า+เสียงของมีมที่น้องหรือยูโกะเพิ่งส่ง */
  function react(m, sel) {
    if (!m) return; setTimeout(function () {
      var l = document.querySelectorAll(sel + ' img.rwBM'), i = l[l.length - 1]; if (window.rwMemeSnd) window.rwMemeSnd.scan(); if (i) burst(i, m.fx); var c = window.rwPetCore, MD = { laugh: 'joy', love: 'happy', cry: 'sad', rage: 'angry', party: 'joy', yum: 'eat', sleepy: 'sleep' }; if (sel === '#rwPetLog' && c && c.express && MD[m.fx]) c.express(MD[m.fx], 2600);
      if (m.s && !window.__rwMute && !document.hidden && window.rwMemeSnd && !(window.rwPetTalk && window.rwPetTalk.on())) window.rwMemeSnd.play(m.s, i && i.parentNode.querySelector('.rwMs'));
    }, 350);
  }
  var lite = function () { return matchMedia('(prefers-reduced-motion:reduce)').matches || /\brw-(lite|p-low)\b/.test(document.documentElement.className); };
  function burst(el, fx) {
    var f = by[fx]; if (!f || lite() || !el.isConnected) return; var r = el.getBoundingClientRect(), E = Array.from(f[2]); if (r.bottom < 0 || r.top > innerHeight) return;
    for (var i = 0; i < 7; i++) { var s = document.createElement('i'); s.className = 'rwMvP'; s.textContent = E[i % E.length]; s.style.cssText = 'left:' + (r.left + r.width * (.1 + Math.random() * .8)) + 'px;top:' + (r.top + r.height * (.2 + Math.random() * .5)) + 'px;--x:' + Math.round(Math.random() * 70 - 35) + 'px;animation-delay:' + i * 60 + 'ms'; document.body.appendChild(s); setTimeout(function (n) { n.remove(); }, 1700, s); }
  }
  /* ท่าขยับเล่นตอนเห็นบนจอ 3 รอบ และเล่นตลอดระหว่างมีเสียง (นอกจอไม่กินแรงเครื่อง) */
  var io = window.IntersectionObserver ? new IntersectionObserver(function (L) { L.forEach(function (e) { e.target.classList.toggle('go', e.isIntersecting); }); }, { threshold: .3 }) : null;
  function dress(i, fx) { if (!by[fx] || i.__fx === fx) return; i.__fx = fx; i.className = i.className.replace(/\brwMv\S*/g, '').trim(); i.classList.add('rwMv', 'rwMv-' + fx); if (io) io.observe(i); else i.classList.add('go'); }
  var css = document.createElement('style'); css.id = 'rwMvCss';
  css.textContent = '.rwMv.go{animation:var(--mv) var(--d,.9s) ease-in-out 3;transform-origin:50% 80%}.rwMsW:has(.rwMs.on) .rwMv,.rwMv.lo{animation:var(--mv) var(--d,.9s) ease-in-out infinite!important}.rwMv-laugh{--mv:rwMvL;--d:.5s}.rwMv-love{--mv:rwMvH;--d:.8s}.rwMv-cry{--mv:rwMvC;--d:1.2s}.rwMv-rage{--mv:rwMvR;--d:.3s}.rwMv-shock{--mv:rwMvS;--d:.7s}.rwMv-party{--mv:rwMvP}.rwMv-sleepy{--mv:rwMvZ;--d:2s}.rwMv-yum{--mv:rwMvY;--d:.6s}.rwMv-think{--mv:rwMvT;--d:1.6s}.rwMv-bounce{--mv:rwMvB;--d:.7s}.rwMv-spin{--mv:rwMvO;--d:1.1s}.rwMv-float{--mv:rwMvF;--d:1.8s}'
    + '@keyframes rwMvL{25%{transform:rotate(-7deg) translateY(-5px)}75%{transform:rotate(7deg) translateY(-5px)}}@keyframes rwMvH{30%{transform:scale(1.13)}50%{transform:scale(.97)}70%{transform:scale(1.08)}}@keyframes rwMvC{50%{transform:translateY(6px) scale(1.03,.95)}}@keyframes rwMvR{25%{transform:translate(-5px,2px)}50%{transform:translate(4px,-3px)}75%{transform:translate(-3px,-2px)}}@keyframes rwMvS{20%{transform:scale(1.22)}45%{transform:scale(.94)}}@keyframes rwMvP{25%{transform:translateY(-12px) rotate(-6deg)}60%{transform:translateY(0) scale(1.06,.92)}80%{transform:translateY(-6px) rotate(5deg)}}@keyframes rwMvZ{50%{transform:rotate(6deg) translateY(4px)}}@keyframes rwMvY{50%{transform:scale(1.1,.92)}}@keyframes rwMvT{30%{transform:rotate(-8deg)}70%{transform:rotate(8deg)}}@keyframes rwMvB{40%{transform:translateY(-16px) scale(.96,1.06)}80%{transform:scale(1.08,.9)}}@keyframes rwMvO{to{transform:rotate(360deg)}}@keyframes rwMvF{50%{transform:translateY(-10px)}}'
    + '.rwMvP{position:fixed;z-index:9795;font-style:normal;font-size:24px;pointer-events:none;opacity:0;animation:rwMvUp 1.1s ease-out both}@keyframes rwMvUp{20%{opacity:1}to{transform:translate(var(--x),-90px) scale(1.3);opacity:0}}.rwMsW:has(>img.rwBM){display:block;width:fit-content}img.rwBM{display:block;max-width:min(170px,60vw);max-height:170px;margin-top:6px;border-radius:16px;object-fit:contain}@media(prefers-reduced-motion:reduce){.rwMv{animation:none!important}}';
  document.head.appendChild(css);

  /* ---------- คลังประโยควัยรุ่น: น้องใช้พูดจริง และขึ้นเป็นรายการให้นักพากย์ ----------
     ไม่เก็บข้อความที่ผู้ใช้คุยกันมาใช้ (เป็นเรื่องส่วนตัว) ประโยคมาจากชุดนี้และที่ทีมงาน/AI ของสตูดิโอแต่งเพิ่ม */
  var BANK = { joy: ['จัดไปวัยรุ่น', 'ปังมากแม่', 'เริ่ดสุดๆ ไปเลย', 'ตัวตึงมาแล้วจ้า', 'วันนี้ฟีลดีเวอร์', 'สุดจัดปลัดบอก', 'ของมันต้องมี', 'ดีต่อใจสุดๆ'], happy: ['น่ารักเกินต้าน', 'ใจบางไปหมดแล้ว', 'เขินนะเนี่ย', 'อยู่ด้วยแล้วฟิน', 'โดนตกอีกแล้ว', 'ขอกอดทีนึงได้ปะ'], ok: ['ว่าไงวัยรุ่น', 'ชิลๆ ไม่รีบ', 'ก็มาดิค้าบ', 'ได้หมดถ้าสดชื่น', 'เอาที่สบายใจเลย', 'เดี๋ยวก่อนนะ ขอคิดแป๊บ'], sad: ['นอยด์อะ', 'ดิ่งไปหมดแล้ว', 'เศร้าแบบมีคลาส', 'ใจแป้วเลย', 'ขอพื้นที่ร้องไห้แป๊บ'], sulk: ['งอนแล้วนะ', 'ไม่คุยด้วยแล้ว หึ', 'เทกันได้ลงคอ', 'จำไว้เลยนะ', 'อย่ามาง้อนะ แต่ง้อก็ได้'], angry: ['หัวร้อนแล้วเนี่ย', 'อย่าหาทำ', 'เกินไปมาก', 'เดี๋ยวปั๊ดเลย', 'ชนทำไมเนี่ย'], sick: ['ไม่ไหวแล้ว ขอพัก', 'พลังหมดหลอด', 'ร่างพังมาก'], sleep: ['ง่วงเป็นหมีเลย', 'ขอนอนอีกห้านาที', 'แบตหมดแล้วจ้า'], eat: ['หิวแบบตะโกน', 'ชานมสักแก้วไหม', 'อร่อยจนต้องร้องว้าว', 'กินได้กินดี'] };
  var FULL = ['อิ่มไม่ไหวแล้ว ขืนยัดอีกเดี๋ยวท้องแตก!', 'พุงจะระเบิดแล้วเพื่อน', 'พอก่อน กระเพาะมีหลุมเดียวนะ', 'อิ่มแบบตะโกน อย่ายัดเพิ่ม', 'ใจเย็น นี่น้องไม่ใช่บุฟเฟต์', 'กลิ้งได้แล้วเนี่ย กลมเป็นลูกบอล', 'ขอย่อยก่อน เดี๋ยวเบิ้ลใหม่', 'ป้อนอีกคือแกล้งกันแล้วนะ'];
  var LS = 'rw_vlines', extra = [], at = 0, busy = false; try { var c0 = JSON.parse(localStorage.getItem(LS) || 'null'); if (c0) { extra = c0.r; at = c0.t; } } catch (e) {}
  var CU = function () { var C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; };
  async function load(force) { var C = CU(); if (!C || busy || (!force && Date.now() - at < 12 * 3600000)) return; busy = true; try { var s = await window.rwPack.get('vlines', function () { return C.db.collection('voiceLines').orderBy('ts', 'desc').limit(150); }); extra = s.docs.map(function (d) { var v = d.data(); return { t: v.text, m: v.mood, a: !!v.auto }; }); at = Date.now(); } catch (e) { at = Date.now() - 11 * 3600000; } busy = false; try { localStorage.setItem(LS, JSON.stringify({ t: at, r: extra })); } catch (e) {} }
  setTimeout(load, 15000); setInterval(load, 3600000);
  /* v2.563 ชุดประโยคเฉพาะเหตุการณ์ (ปัดน้อง ตำรวจ ฯลฯ): โชว์ในสตูดิโอให้พากย์ แต่น้องไม่หยิบไปพูดเองตอนอยู่เฉย ๆ • เพิ่มด้วย rwPetLines.set('ชื่อชุด', { อารมณ์: [ประโยค] }) */
  var SETS = {}; function set(k, o) { SETS[k] = o; }
  function all() { var o = extra.slice(); Object.keys(SETS).forEach(function (k) { Object.keys(SETS[k]).forEach(function (m) { SETS[k][m].forEach(function (t) { o.push({ t: t, m: m, s: k }); }); }); }); FULL.forEach(function (t) { o.push({ t: t, m: 'eat', f: 1 }); }); Object.keys(BANK).forEach(function (m) { BANK[m].forEach(function (t) { o.push({ t: t, m: m }); }); }); return o; }
  function line(mood) { var L = all().filter(function (x) { return x.m === mood && !x.f && (!x.a || (window.rwVoiceKnows && window.rwVoiceKnows(x.t))); }); if (!L.length) return ''; var V = L.filter(function (x) { return window.rwVoiceKnows && window.rwVoiceKnows(x.t); }); if (V.length && Math.random() < .75) L = V; return L[Math.floor(Math.random() * L.length)].t; }
  var BAD = /(ควย|หี|เย็ด|เหี้ย|สัส|ดอกทอง|แม่มึง|พ่อมึง|ตาย|ฆ่า|http|@|พนัน|เหล้า|ยาบ้า)/i;
  /* AI แต่งประโยคใหม่เข้าคลัง (เฉพาะคนที่มีสิทธิ์พากย์) */
  async function make() {
    var C = CU(); if (!C || !window.rwAi || !window.rwAi.avail()) throw new Error('ผู้ช่วย AI ยังไม่พร้อม ลองใหม่อีกครั้ง'); var MO = Object.keys(BANK), have = {}; all().forEach(function (x) { have[K(x.t)] = 1; });
    var r = await window.rwAi.chat([{ role: 'system', content: 'คุณแต่งบทพูดสั้นๆ ให้สัตว์เลี้ยงการ์ตูนน่ารักในแอป ภาษาไทยวัยรุ่น Gen Z คำฮิตและมุกมีมที่คนใช้กันตอนนี้ สุภาพ ไม่มีคำหยาบ ไม่มีเรื่องเพศ การพนัน หรือชื่อคน' }, { role: 'user', content: 'แต่ง 10 ประโยคไม่ซ้ำกัน บรรทัดละ 1 ประโยค รูปแบบ อารมณ์|ประโยค โดยอารมณ์เลือกจาก ' + MO.join(', ') + ' ประโยคไม่เกิน 40 ตัวอักษร ห้ามซ้ำกับ: ' + all().slice(0, 25).map(function (x) { return x.t; }).join(', ') }], null, 500), n = 0;
    var rows = String((r && r.text) || '').split('\n').map(function (l) { var p = l.replace(/^[\s\-*•\d.)]+/, '').split('|'); return { m: (p[0] || '').trim().toLowerCase(), t: (p[1] || '').replace(/["“”]/g, '').trim() }; }).filter(function (x) { return MO.indexOf(x.m) >= 0 && x.t.length > 3 && x.t.length <= 60 && /[ก-๙]/.test(x.t) && !BAD.test(x.t) && !have[K(x.t)]; }).slice(0, 10);
    for (var i = 0; i < rows.length; i++) { await C.db.collection('voiceLines').add({ text: rows[i].t, mood: rows[i].m, by: C.user.uid, ts: Date.now() + i }); n++; } await load(true); return n;
  }
  /* ประโยคที่น้องคิดเอง → เข้าคิวให้นักพากย์อัตโนมัติ (คนละไม่เกิน 5 ประโยค/วัน) • ตัดประโยคที่มีชื่อเจ้าของ/ชื่อน้อง/ตัวเลขยาว/คำไม่เหมาะ */
  function names() { var o = []; try { var u = (state.users || []).find(function (x) { return x.id === state.currentUserId; }) || {}, S = window.rwPetCore && window.rwPetCore.S(); [u.displayName, u.username, S && S.name].forEach(function (n) { String(n || '').split(/\s+/).forEach(function (w) { if (w.length > 1) o.push(w.toLowerCase()); }); }); } catch (e) {} return o; }
  async function offer(t, mood) {
    try { var C = CU(); t = String(t || '').replace(/[^\u0E00-\u0E7Fa-zA-Z0-9 !?.…~ๆ]/g, '').trim(); if (!C || window.__rwViewAs || t.length < 4 || t.length > 60 || !/[ก-๙]/.test(t) || BAD.test(t) || /\d{3,}/.test(t)) return; var low = t.toLowerCase(); if (names().some(function (n) { return low.indexOf(n) >= 0; }) || all().some(function (x) { return K(x.t) === K(t); })) return;
      var day = new Date().toISOString().slice(0, 10), q = JSON.parse(localStorage.getItem('rw_vl_q') || '{}'); if (q.d !== day) q = { d: day, n: 0 }; if (q.n > 4) return; var id = C.user.uid + '_' + day + '_' + q.n; q.n++; localStorage.setItem('rw_vl_q', JSON.stringify(q)); extra.unshift({ t: t, m: mood, a: true });
      await C.db.collection('voiceLines').doc(id).set({ text: t, mood: mood, by: C.user.uid, ts: Date.now(), auto: true }); } catch (e) {}
  }
  /* อิ่มเกิน: ยิ่งยัดยิ่งบ่น • สลับกับประโยคที่ AI คิด • ประโยคที่มีเสียงพากย์มาก่อน */
  var fullL = '';
  function full(n) { var ai = window.rwPetFree && window.rwPetFree('full', true); if (ai && Math.random() < .6) return ai; var L = FULL.filter(function (t) { return t !== fullL; }), V = L.filter(function (t) { return window.rwVoiceKnows && window.rwVoiceKnows(t); }); if (V.length && Math.random() < .7) L = V; return fullL = n > 3 && L.indexOf(FULL[7]) >= 0 ? FULL[7] : L[Math.floor(Math.random() * L.length)]; }
  /* น้องใช้ประโยคจากคลังตอนนั่งเล่น/โดนจิ้ม/โดนชน (เลือกประโยคที่มีเสียงพากย์ก่อน) */
  setTimeout(function () { var f = window.rwPetFree; if (!f) return; window.rwPetFree = function (kind, raw) { if (raw) return f.apply(this, arguments); var c = window.rwPetCore, m = kind === 'bump' ? 'angry' : (c && c.mood && c.mood()) || 'ok'; return (Math.random() < .5 && line(m)) || f.apply(this, arguments) || line(m); }; }, 3000);
  window.rwPetLines = { set: set, full: full, offer: offer, all: all, make: make, load: load, line: line };
  window.rwMemeBrain = { FX: FX, pick: pick, react: react, burst: burst, dress: dress, feel: feel };
})();
