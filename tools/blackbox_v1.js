/* v2.635 กล่องดำของเครื่อง: จดอาการระหว่างเล่นลงในเครื่องก่อน (เฟรม ข้อผิดพลาด การ์ดจอตัด เกมปิดเอง) แล้วรวมส่งเป็นใบเดียวเมื่อผู้ใช้กดยอม
   ป๊อปอัปขึ้นตอนออกจากเกมหรือเปิดแอปรอบถัดไป ไม่ขัดจังหวะเล่น ถามครั้งเดียวต่ออาการ ห่างกันอย่างน้อย 3 วัน • เก็บที่ Worker (op diag) ไม่ใช้โควตาฐานข้อมูล • ไม่เก็บข้อความแชต ชื่อ อีเมล หรือรูป • ตรวจ: blackbox_check */
(function () {
  if (window.rwBox) return; var KEY = 'rw_box', B = null, svT = 0, cur = null, slowN = 0, E = function (s) { return escapeHtml(String(s == null ? '' : s)); }, C = function () { return window.YukoCloud; }, now = function () { return Date.now(); };
  var ls = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }, cut = function (s, n) { s = String(s == null ? '' : s); try { s = redactBugReport(s); } catch (e) {} return s.slice(0, n); };
  function box() { if (B) return B; try { B = JSON.parse(ls(KEY) || 'null'); } catch (e) {} if (!B || B.v !== 1) B = { v: 1, s: [], e: [], n: [], w: {}, pend: 0, ask: 0, sent: 0, auto: 0 }; return B; }
  function save(f) { if (f) { clearTimeout(svT); svT = 0; ls(KEY, JSON.stringify(box())); } else if (!svT) svT = setTimeout(function () { save(1); }, 4000); }
  addEventListener('pagehide', function () { if (B) save(1); });
  /* เหตุการณ์: เรื่องเดิมซ้ำ = นับเพิ่ม ไม่กินที่ */
  function ev(k, t, x) { var b = box(); t = cut(t, 260); var o = b.e.find(function (e) { return e.k === k && e.t === t; }); if (o) { o.n++; o.z = now(); } else b.e.push({ k: k, t: t, x: cut(x, 420), n: 1, a: now(), z: now(), g: window.__rwGm ? 1 : 0 }); if (b.e.length > 36) { var i = b.e.findIndex(function (e) { return e.k === 'err'; }); b.e.splice(i < 0 ? 0 : i, 1); } b.w[k] = (b.w[k] || 0) + 1; save(); if (k === 'micok') return; if (k !== 'err' || (o ? o.n : 1) === 4 || (window.__rwGm && !o)) flag(); }
  function flag() { var b = box(); if (!b.pend) b.pend = now(); save(); }
  var SKIP = /Script error|ResizeObserver|Failed to fetch|NetworkError|Load failed|play\(\) request|AbortError|NotAllowedError|quota|offline|The user aborted/i;
  addEventListener('error', function (e) { var m = e && e.message; if (!m || SKIP.test(m)) return; ev('err', m, ((e.error && e.error.stack) || (e.filename || '') + ':' + e.lineno)); });
  addEventListener('unhandledrejection', function (e) { var r = e && e.reason, m = r && (r.message || r); if (!m || typeof m !== 'string' || SKIP.test(m) || /permission|unavailable|resource-exhausted/i.test(m + ' ' + (r.code || ''))) return; ev('err', m, r.stack || ''); });
  /* ตัวอย่างจากเกมทุก 6 วินาที เก็บ 90 จุดล่าสุด */
  /* งานที่กินเธรดหลักเกิน 50 ms ระหว่างเล่น (รวมงานนอกเกม) รวมเป็นมิลลิวินาทีต่อช่วงตัวอย่าง */
  /* v2.644 เปิดไมค์แล้วเฟรมตก: เทียบเฟรมเฉลี่ย 4 ช่วงก่อนเปิด กับ 6 ช่วงหลังเปิด จดเป็นเหตุการณ์ ไม่เก็บเสียงพูด */
  var MF = [], MC = null; function mic9(q) { var v = (q.vo || [0])[0]; if (MC) { if (v !== 2) MC = null; else { MC.a.push(q.fps); MC.t.push(+q.ms || 0); if (MC.a.length >= 6) { var av = function (a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; }, a = av(MC.b), b9 = av(MC.a), m = MC; MC = null; ev(b9 < a * .75 && b9 < 45 ? 'mic' : 'micok', 'เปิดไมค์คุย เฟรม ' + Math.round(a / 5) * 5 + ' เหลือ ' + Math.round(b9 / 5) * 5, 'เวลาเกมต่อเฟรม ' + av(m.bt).toFixed(1) + ' เป็น ' + av(m.t).toFixed(1) + ' ms • สายตรง ' + q.vo[1] + ' ผ่านเซิร์ฟเวอร์ ' + q.vo[2] + ' ส่งสำรอง ' + q.vo[3] + ' • ขั้นลดภาระ ' + q.st); } } } else if (v === 2 && MF.length > 1 && MF.v !== 2) MC = { b: MF.map(function (x) { return x[0]; }), bt: MF.map(function (x) { return x[1]; }), a: [], t: [] }; if (v !== 2) { MF.push([q.fps, +q.ms || 0]); if (MF.length > 4) MF.shift(); } MF.v = v; }
  var LT = 0; try { new window.PerformanceObserver(function (l) { if (window.__rwGm) l.getEntries().forEach(function (e) { LT += e.duration; }); }).observe({ type: 'longtask' }); } catch (e) {}
  /* v2.650 เก็บตัวอย่างเฉพาะตอนผิดปกติ: ปกติอยู่ในหน่วยความจำ 5 จุดล่าสุด พอเฟรมร่วงหรือปิงสูงจึงบันทึก 5 จุดก่อนเกิด ระหว่างเกิด และ 2 จุดหลังจบ */
  var RB = [], FA = 0, PA = 0, hot = 0, pgN = 0, dipN = 0;
  function keepRow(b, q, row) {
    var warm = cur && now() - cur.a > 15000, f = q.fps, dip = warm && f > 0 && (f < 20 || (FA > 24 && f < FA * .65)), pg = q.pg || 0, high = pg > 260 || (PA > 0 && pg > 160 && pg > PA * 2.5);
    pgN = high ? pgN + 1 : 0; dipN = dip ? dipN + 1 : 0; if (f > 0 && !dip) FA = FA ? FA * .85 + f * .15 : f; if (pg && !high) PA = PA ? PA * .85 + pg * .15 : pg;
    if (dipN > 6 && f >= 20) { FA = f; dipN = 0; } /* นิ่งที่ค่าใหม่เกินครึ่งนาที (เช่น ล็อก 30 เฟรม) = ค่าปกติใหม่ ไม่ใช่อาการร่วง */ if (pgN > 9) { PA = pg; pgN = 0; } if (dipN === 2) ev('dip', 'เฟรมร่วงกะทันหัน ' + (q.dj ? 'ในดันเจี้ยน' : 'กลางแผนที่'), 'จาก ' + Math.round(FA) + ' เหลือ ' + Math.round(f) + ' • ขั้นลดภาระ ' + q.st + ' ชิ้นวาด ' + q.call + ' คน ' + (q.pl || 0) + ' มอน ' + (q.mo || 0) + ' งานหลัก ' + row[15] + ' ms'); if (pgN === 2) ev('ping', 'ปิงสูง', 'จาก ' + Math.round(PA) + ' เป็น ' + pg + ' ms • ' + (((navigator.connection || {}).effectiveType) || ''));
    if (dip || high) { if (!hot) { b.s.push.apply(b.s, RB); RB = []; } hot = 3; } if (hot > 0) { hot--; b.s.push(row); save(); } else { RB.push(row); if (RB.length > 5) RB.shift(); }
  }
  function sample(q) { if (!q || document.hidden) return; var b = box(), lt = Math.round(LT); LT = 0; if (!cur) cur = { a: now(), n: 0, sum: 0, lo: 999 }; if (q.fps > 0 && now() - cur.a > 9000) { cur.n++; cur.sum += q.fps; cur.lo = Math.min(cur.lo, q.fps); } var row = [Math.round(now() / 1000), Math.round(q.fps), +(+q.ms || 0).toFixed(1), q.st, q.lv, q.call, Math.round(q.tri / 1000), q.x, q.z, +(+q.pr || 0).toFixed(2), q.ht || 0, q.mo || 0, q.pl || 0, q.dj || 0, q.mem || 0, lt].concat((q.vo || [0, 0, 0, 0]).slice(0, 4), [q.pg || 0]); keepRow(b, q, row); mic9(q); if (b.s.length > 90) b.s.splice(0, b.s.length - 90);
    /* แย่ต่อเนื่องราว 1 นาทีทั้งที่ลดภาพแล้ว = ผิดปกติ */ var bad = q.fps > 0 && (q.fps < 13 || (q.fps < 23 && q.st >= 4)); slowN = bad ? slowN + 1 : Math.max(0, slowN - 2); if (slowN >= 9 && !hot && RB.length) { b.s.push.apply(b.s, RB); RB = []; hot = 3; } if (slowN === 9) ev('slow', 'เฟรมต่ำต่อเนื่อง ' + (q.dj ? 'ในดันเจี้ยน' : 'กลางแผนที่'), 'เฟรม ' + Math.round(q.fps) + ' ขั้นลดภาระ ' + q.st + ' ชิ้นวาด ' + q.call); }
  function end(why) { if (!cur) return; var b = box(); b.n.push({ a: cur.a, m: Math.round((now() - cur.a) / 6e3) / 10, f: cur.n ? Math.round(cur.sum / cur.n) : 0, lo: cur.n ? Math.round(cur.lo) : 0, w: why }); b.n = b.n.slice(-12); cur = null; slowN = 0; save(1); }
  /* ---------- รวมรายงาน ---------- */
  async function dev() { var d = { ua: navigator.userAgent.slice(0, 220), scr: screen.width + 'x' + screen.height, win: innerWidth + 'x' + innerHeight, dpr: window.devicePixelRatio, cpu: navigator.hardwareConcurrency || 0, ram: navigator.deviceMemory || 0, touch: navigator.maxTouchPoints || 0, pwa: matchMedia('(display-mode: standalone)').matches || navigator.standalone ? 1 : 0, cls: document.documentElement.className.slice(0, 160) }; try { var h = await navigator.userAgentData.getHighEntropyValues(['model', 'platformVersion']); d.model = h.model || ''; d.os = (navigator.userAgentData.platform || '') + ' ' + (h.platformVersion || ''); } catch (e) {} if (!d.model) d.model = /iPhone/.test(d.ua) ? 'iPhone ' + Math.min(screen.width, screen.height) + 'x' + Math.max(screen.width, screen.height) : /iPad/.test(d.ua) || (/Macintosh/.test(d.ua) && navigator.maxTouchPoints > 1) ? 'iPad' : ((/Android[^;]*; ([^;)]+?)(?: Build|\))/.exec(d.ua) || [])[1] || (/Windows/.test(d.ua) ? 'Windows' : /Mac/.test(d.ua) ? 'Mac' : 'คอมพิวเตอร์')); try { var n = navigator.connection; if (n) d.net = [n.effectiveType, n.downlink, n.rtt].join(' '); } catch (e) {} try { var bt = await navigator.getBattery(); d.bat = Math.round(bt.level * 100) + (bt.charging ? '% ชาร์จอยู่' : '%'); } catch (e) {} try { if (performance.memory) d.heap = Math.round(performance.memory.usedJSHeapSize / 1048576) + '/' + Math.round(performance.memory.jsHeapSizeLimit / 1048576) + 'MB'; } catch (e) {} try { d.gpu = window.rwWorld && window.rwWorld.gpu ? window.rwWorld.gpu() : ''; } catch (e) {} return d; }
  var NM = { slow: 'เฟรมต่ำต่อเนื่อง', dip: 'เฟรมร่วง', ping: 'ปิงสูง', lost: 'การ์ดจอตัดภาพ', died: 'เกมปิดเอง', err: 'ข้อผิดพลาด', game: 'ข้อผิดพลาดในเกม', mic: 'เปิดไมค์แล้วเฟรมตก', micok: 'เปิดไมค์' };
  function sum() { var b = box(), L = []; ['died', 'lost', 'slow', 'dip', 'ping', 'mic', 'game', 'err'].forEach(function (k) { if (b.w[k]) L.push(NM[k] + ' ' + b.w[k] + ' ครั้ง'); }); return L; }
  function sev() { var w = box().w; return w.died || w.lost ? 3 : w.slow || w.dip || w.ping || w.mic ? 2 : 1; }
  async function pack(note) { var b = box(), d = await dev(), set = {}; ['rw_w3_at', 'rw_w3_st2', 'rw_w3_bm3', 'rw_w3_pf', 'rw_w3_floor', 'rw_gfx_cfg'].forEach(function (k) { var v = ls(k); if (v) set[k] = v.slice(0, 320); }); var o = { v: 1, app: APP_VERSION, t: now(), dev: d, set: set, w: b.w, n: b.n, e: b.e, s: b.s, note: cut(note || b.note || '', 600) }; b.note = o.note; while (JSON.stringify(o).length > 44000 && o.s.length > 20) o.s = o.s.slice(10); return { o: o, h: { m: d.model, s: sum().join(' • ') || 'ผู้ใช้ส่งเอง', v: APP_VERSION, w: sev() } }; }
  function hw() { var h = 0, s = navigator.userAgent.replace(/[\d.]+/g, '') + screen.width + 'x' + screen.height; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h.toString(36); }
  async function send(note) { var p = await pack(note), r = await cldWorker({ op: 'diag', a: 'put', k: hw(), j: JSON.stringify(p.o), h: p.h }); if (r && r.ok && r.j && r.j.ok) { var b = box(); b.pend = 0; b.sent = now(); save(1); return true; } return (r && r.status) || 0; }
  /* ---------- ป๊อปอัปถามผู้ใช้ ---------- */
  var ready = function () { var c = C(); return !!(c && c.ready && c.user && !window.__rwViewAs); }, busy = function () { var a = document.activeElement; return document.hidden || window.__rwGm || (a && /^(INPUT|TEXTAREA)$/.test(a.tagName)) || !!document.querySelector('[data-rw-busy],.rwCn,#rwCp,#rwGp,#rwWld,#rwAr,#rwDp,#rwEvPop,#rwNmPop,#rwBxS') || ['callOverlay', 'liveStreamModal', 'incomingAlertModal', 'authModal', 'termsModal'].some(function (i) { var e = document.getElementById(i); return e && e.offsetWidth; }); };
  function tick() { var b = box(); if (!b.pend || !ready() || busy() || !window.rwCoin || !window.rwCoin.sheet) return; if (now() - b.pend > 6048e5) { b.pend = 0; return save(); } if (b.auto) { if (now() - b.sent > 108e5 && now() - (b.try || 0) > 18e5) { b.try = now(); send(); } return; } if (now() - b.ask < 2592e5) return; b.ask = now(); b.pend = 0; save(1); ask(); } /* ถามครั้งเดียวต่ออาการ ปิดแล้วไม่ถามซ้ำจนกว่ามีอาการใหม่และพ้น 3 วัน */
  function ask(by) {
    var L = sum(), o = window.rwCoin.sheet('rwBxS', by ? 'ส่งข้อมูลเครื่องให้ทีมงาน' : 'เครื่องนี้มีอาการผิดปกติ', '<p class="nt">' + (by ? 'ส่งข้อมูลการทำงานของเครื่องนี้ให้ทีมงานดู เพื่อปรับให้ลื่นขึ้น' : 'ระหว่างใช้งานเราพบอาการด้านล่าง ส่งให้ทีมงานเพื่อแก้ให้ตรงกับเครื่องของคุณได้เลย') + '</p>' + (L.length ? '<ul class="bxl">' + L.map(function (x) { return '<li>' + E(x) + '</li>'; }).join('') + '</ul>' : '') + '<textarea class="bxt" maxlength="500" rows="3" aria-label="เล่าเพิ่ม" placeholder="เล่าเพิ่มได้ เช่น กำลังทำอะไรอยู่ (ไม่ใส่ก็ได้)"></textarea><label class="bxa"><input type="checkbox"' + (box().auto ? ' checked' : '') + '><span>ครั้งต่อไปส่งให้อัตโนมัติ</span></label><p class="nt sm">ส่งเฉพาะรุ่นเครื่องและอาการที่เกิดขึ้น ไม่มีข้อความแชตหรือรูปของคุณ</p><div class="bxb"><button type="button" data-b="no">ไว้ก่อน</button><button type="button" class="pri" data-b="ok">ส่งให้ทีมงาน</button></div>');
    o.addEventListener('click', async function (e) { var t = e.target.closest('[data-b]'); if (!t || t.disabled) return; if (t.dataset.b === 'no') return window.rwCoin.shut(o); t.disabled = true; t.textContent = 'กำลังส่ง…'; box().auto = o.querySelector('.bxa input').checked ? 1 : 0; var r = await send(o.querySelector('.bxt').value.trim()); if (r === true) { window.rwCoin.shut(o); try { showToast('ส่งถึงทีมงานแล้ว ขอบคุณที่ช่วยกัน', 'success'); } catch (x) {} } else { t.disabled = false; t.textContent = 'ส่งอีกครั้ง'; try { showToast(r === 429 ? 'ส่งบ่อยเกินไป ลองใหม่อีกสักครู่' : 'ยังส่งไม่ได้ ข้อมูลเก็บไว้ในเครื่องแล้ว ลองใหม่ได้', 'warn'); } catch (x) {} } });
  }
  setInterval(tick, 7000);
  /* ---------- ฝั่งเจ้าของ ---------- */
  var own = function () { var c = C(); return !!(c && c.user && c.user.uid && c.myRole === 'owner' && c.confirmedRoleUid === c.user.uid && !window.__rwViewAs); }, api = async function (b) { var r = await cldWorker(Object.assign({ op: 'diag' }, b)); return (r && r.j) || {}; }, who = function (u) { var x = (state.users || []).find(function (z) { return z.cloudUid === u; }) || {}, n = x.displayName || x.username || 'สมาชิก'; return { n: n, av: /^(https:|data:image)/.test(x.avatar || '') ? x.avatar : makeInitialsAvatar(n) }; }, hm = function (t) { return new Date(t).toLocaleString('th-TH', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); };
  async function open() {
    if (!own()) return; var o = window.rwCoin.sheet('rwBxO', 'กล่องดำจากเครื่องผู้ใช้', alertRow() + '<p class="nt">กำลังโหลด…</p>'), bd = o.querySelector('.bd'), L = [], one = null;
    var list = function () { one = null; var op9 = L.filter(function (r) { return !r.dn; }).length; bd.innerHTML = alertRow() + (L.length ? (op9 > 1 ? '<button type="button" class="bxk" data-b="all">ปิดงานทั้งหมด ' + op9 + ' ใบ</button>' : '') + L.map(function (r, i) { var w = who(r.u); return '<button type="button" class="bxr' + (r.dn ? ' dn' : '') + '" data-i="' + i + '"><img alt="" src="' + E(w.av) + '"><span><b>' + E(w.n) + '</b><small>' + E(r.m || 'ไม่ทราบรุ่น') + ' • v' + E(r.v) + '</small><small class="w' + r.w + '">' + E(r.s) + '</small><small>' + hm(r.t) + (r.n > 1 ? ' • ส่ง ' + r.n + ' รอบ' : '') + (r.dn ? ' • ปิดงานแล้ว' : '') + '</small></span></button>'; }).join('') : '<p class="nt">ยังไม่มีรายงาน เครื่องของทุกคนปกติดี</p>'); };
    var load = async function () { var j = await api({ a: 'list' }); if (!o.isConnected) return; if (!j.ok) { bd.innerHTML = alertRow() + '<p class="nt">โหลดไม่ได้ในตอนนี้ ลองเปิดใหม่อีกครั้ง</p>'; return; } L = j.L; list(); api({ a: 'ack' }).catch(function () {}); }; load().catch(function () { if (o.isConnected) bd.innerHTML = alertRow() + '<p class="nt">โหลดไม่ได้ในตอนนี้ ลองเปิดใหม่อีกครั้ง</p>'; });
    o.addEventListener('change', function (e) {
      if (!e.target.matches('[data-bx-alert]') || !own()) return;
      ls(ownerKey(), e.target.checked ? 'on' : 'off');
      if (!e.target.checked) stopAlerts();
    });
    o.addEventListener('click', async function (e) {
      var b = e.target.closest('[data-i]'); if (b) { bd.innerHTML = '<p class="nt">กำลังโหลด…</p>'; var j = await api({ a: 'get', id: L[+b.dataset.i].id }); if (!j.ok) return list(); one = j.r; try { one.o = JSON.parse(one.j); } catch (x) { return list(); } bd.innerHTML = detail(one); bd.scrollTop = 0; return; }
      var t = e.target.closest('[data-b]'), k = t && t.dataset.b; if (!k) return; if (k === 'back') return list(); if (k === 'all') { t.disabled = true; await api({ a: 'done', id: '*', v: 1 }); return load(); } if (k === 'copy') { try { await navigator.clipboard.writeText(text(one)); showToast('คัดลอกแล้ว ไม่มีชื่อผู้ใช้ในข้อความ', 'success'); } catch (x) { showToast('คัดลอกไม่ได้', 'warn'); } return; } if (k === 'done') { t.disabled = true; await api({ a: 'done', id: one.id, v: one.dn ? 0 : 1 }); load(); }
    });
  }
  function line(S) { var F = S.map(function (s) { return Math.min(60, s[1]); }); if (F.length < 3) return ''; var W = 320, H = 88, p = F.map(function (f, i) { return (i / (F.length - 1) * W).toFixed(1) + ',' + (H - 4 - f / 60 * (H - 8)).toFixed(1); }), av = Math.round(F.reduce(function (a, b) { return a + b; }, 0) / F.length); return '<h5>เฟรมต่อวินาที เฉลี่ย ' + av + ' ต่ำสุด ' + Math.min.apply(0, F) + '</h5><div class="bxg"><i style="top:0">60</i><i style="top:calc(50% - 8px)">30</i><i style="bottom:0">0</i><svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" role="img" aria-label="กราฟเฟรม"><path d="M0 ' + H / 2 + 'H' + W + '" stroke="rgba(255,255,255,.16)" vector-effect="non-scaling-stroke"/><polyline points="' + p.join(' ') + '" fill="none" stroke="#79b6ff" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg></div>'; }
  function detail(r) { var o = r.o, d = o.dev || {}, w = who(r.u), row = function (a, b) { return b || b === 0 ? '<div><span>' + a + '</span><b>' + E(b) + '</b></div>' : ''; }; return '<button type="button" class="bxk" data-b="back">กลับไปรายการ</button><div class="bxh"><img alt="" src="' + E(w.av) + '"><div><b>' + E(w.n) + '</b><small>' + E(r.s) + '</small></div></div>' + (o.note ? '<p class="bxn">' + E(o.note) + '</p>' : '') + line(o.s || []) + '<h5>เครื่อง</h5><div class="lg">' + row('รุ่น', d.model) + row('ระบบ', d.os) + row('ชิปภาพ', d.gpu) + row('จอ', d.scr + ' ×' + d.dpr) + row('แกน/แรม', (d.cpu || '-') + ' / ' + (d.ram || '-') + ' GB') + row('แบตเตอรี่', d.bat) + row('เวอร์ชันแอป', o.app) + '</div>' + ((o.n || []).length ? '<h5>รอบที่เล่น</h5><div class="lg">' + o.n.slice().reverse().map(function (x) { return '<div><span>' + hm(x.a) + '<small>' + E(x.w) + '</small></span><b>' + x.m + ' นาที • ' + x.f + ' FPS</b></div>'; }).join('') + '</div>' : '') + ((o.e || []).length ? '<h5>อาการที่จดไว้</h5><div class="lg">' + o.e.slice().reverse().map(function (x) { return '<div><span>' + E(NM[x.k] || x.k) + '<small>' + E(x.t) + (x.x ? '<br>' + E(x.x.slice(0, 160)) : '') + '</small></span><b>×' + x.n + '</b></div>'; }).join('') + '</div>' : '') + '<div class="bxb"><button type="button" data-b="done">' + (r.dn ? 'เปิดงานใหม่' : 'ปิดงาน') + '</button><button type="button" class="pri" data-b="copy">คัดลอกให้ AI</button></div>'; }
  /* ข้อความสำหรับ AI: ไม่ใส่ชื่อหรือรหัสผู้ใช้ */
  function text(r) { var o = r.o; return 'RealWorld กล่องดำ v' + o.app + ' • ' + new Date(r.t).toISOString() + ' • ส่ง ' + r.n + ' รอบ\nสรุป: ' + r.s + (o.note ? '\nผู้ใช้เล่า: ' + o.note : '') + '\nเครื่อง: ' + JSON.stringify(o.dev) + '\nค่าภาพ: ' + JSON.stringify(o.set) + '\nรอบที่เล่น (m=นาที f=เฟรมเฉลี่ย lo=ต่ำสุด): ' + JSON.stringify(o.n) + '\nเหตุการณ์:\n' + (o.e || []).map(function (e) { return '- ' + e.k + ' ×' + e.n + ' ' + new Date(e.z).toISOString() + ' ' + e.t + (e.x ? ' | ' + e.x : ''); }).join('\n') + '\nตัวอย่าง [วินาที,เฟรม,มิลลิวิเฟรม,ขั้นลด,ภาพ,ชิ้นวาด,พันสามเหลี่ยม,x,z,ความคม,ความร้อน,มอนใกล้,ผู้เล่น,ดันเจี้ยน,หน่วยความจำภาพ,งานค้างเธรดหลักรวมมิลลิวินาที,ไมค์(2=พูด),สายตรง,ผ่านเซิร์ฟเวอร์,ส่งสำรอง,ปิง]:\n' + (o.s || []).map(function (s) { return s.join(','); }).join('\n'); }
  /* แจ้งเฉพาะเหตุสดจาก Worker • แยกสถานะตามบัญชีเจ้าของบนเครื่องนี้ */
  var pendingReports = new Map(), notified = new Map(), pT = 0;
  function ownerKey() { return own() ? 'rw_bx_alert_' + C().user.uid : ''; }
  function alertsOn() { var k = ownerKey(); return !!k && ls(k) !== 'off'; }
  function alertRow() {
    return '<label class="bxa bx-alert"><input type="checkbox" data-bx-alert' + (alertsOn() ? ' checked' : '') + '>ป๊อปอัปรายงานใหม่บนเครื่องนี้</label>';
  }
  function stopAlerts() {
    clearTimeout(pT); pT = 0; pendingReports.clear();
    document.querySelector('#rwCp[data-kind="dg"]')?.remove();
  }
  function seenReports(k) {
    var entries = notified.get(k);
    if (!entries) {
      try { entries = new Map(JSON.parse(ls(k + '_seen') || '[]')); } catch (e) { entries = new Map(); }
      notified.set(k, entries);
    }
    return entries;
  }
  window.addEventListener('storage', function (e) {
    if (e.key === ownerKey()) {
      if (!alertsOn()) stopAlerts();
      var input = document.querySelector('#rwBxO [data-bx-alert]');
      if (input) input.checked = alertsOn();
    }
    if (e.key === ownerKey() + '_seen') notified.delete(ownerKey());
  });
  function showReports() {
    pT = 0;
    if (!alertsOn()) return stopAlerts();
    if (busy() || !window.rwCoin) { pT = setTimeout(showReports, 1500); return; }
    var k = ownerKey(), seen = seenReports(k);
    var batch = Array.from(pendingReports.values()).filter(function (r) { return r.k === k && !(seen.get(r.id) >= r.t); });
    pendingReports.clear();
    if (!batch.length) return;
    batch.forEach(function (r) { seen.delete(r.id); seen.set(r.id, r.t); });
    while (seen.size > 120) seen.delete(seen.keys().next().value);
    ls(k + '_seen', JSON.stringify(Array.from(seen)));
    var x = batch[batch.length - 1], n = batch.length;
    api({ a: 'ack' }).catch(function () {});
    if (now() - (+ls(k + '_last') || +ls('rw_bx_pop') || 0) < 216e5) {
      try { pushSystemNotification({ type: 'system', toUserId: state.currentUserId, fromName: 'RealWorld', title: 'รายงานจากเครื่อง ' + (x.m || 'ผู้ใช้'), body: x.s || 'มีรายงานรอดูอยู่', playSound: false }); } catch (e) {}
      return;
    }
    ls(k + '_last', now());
    window.rwCoin.pop({ k: 'dg', close: 'ปิด', h: n > 1 ? 'มีรายงานเครื่อง ' + n + ' ใบ' : 'รายงานจากเครื่อง ' + (x.m || 'ผู้ใช้'), d: x.s || 'มีรายงานรอดูอยู่', a: 'ดูรายละเอียด', f: open });
  }
  window.addEventListener('rwbox', function (e) {
    var x = e.detail, k = ownerKey();
    if (!alertsOn() || !x || !x.id || !(+x.t > 0) || seenReports(k).get(x.id) >= +x.t) return;
    var previous = pendingReports.get(x.id);
    if (previous && previous.k === k && previous.t >= +x.t) return;
    pendingReports.set(x.id, { k: k, id: x.id, t: +x.t, m: x.m, s: x.s });
    if (!pT) pT = setTimeout(showReports, 1500);
  });
  var c = document.createElement('style'); c.id = 'rwBxCss'; c.textContent = '.rwCn .bxl{margin:0 4px 12px;padding:14px 16px 14px 34px;border-radius:22px;background:rgba(255,255,255,.07);font-size:15px;line-height:1.7;list-style:disc}.rwCn .bxt{width:100%;box-sizing:border-box;padding:13px 16px;border:0;border-radius:22px;background:rgba(255,255,255,.09);color:#fff;font:inherit;font-size:16px;resize:none}.rwCn .bxt::placeholder{color:#a9afbb}.rwCn .bxa{display:flex;align-items:center;gap:12px;min-height:48px;margin:6px 4px 0;font-size:15px;cursor:pointer}.rwCn .bx-alert{margin:0 0 10px;padding:0 12px;border-radius:14px;background:rgba(255,255,255,.07)}.rwCn .bxa input{width:22px;height:22px;accent-color:var(--rwA1,#2f7bf0)}.rwCn .nt.sm{margin-top:4px;font-size:13.5px}.rwCn .bxb{display:flex;gap:9px;margin-top:14px}.rwCn .bxb button{flex:1;min-height:52px;border:0;border-radius:99px;background:rgba(255,255,255,.13);color:#fff;font:inherit;font-size:16px;font-weight:600}.rwCn .bxb .pri{flex:1.6}'
    + '.rwCn .bxr{display:flex;align-items:center;gap:13px;width:100%;padding:12px;margin-bottom:8px;border:0;border-radius:24px;background:rgba(255,255,255,.07);color:#fff;font:inherit;text-align:left}.rwCn .bxr img,.rwCn .bxh img{flex:none;width:48px;height:48px;border-radius:50%;object-fit:cover}.rwCn .bxr span{min-width:0;flex:1}.rwCn .bxr b{display:block;font-size:16px}.rwCn .bxr small{display:block;font-size:13.5px;line-height:1.5;color:#c3c8d2;overflow-wrap:anywhere}.rwCn .bxr .w3{color:#ffb3a8}.rwCn .bxr .w2{color:#ffd98a}.rwCn .bxr.dn{opacity:.6}.rwCn .bxk{min-height:44px;padding:0 18px;border:0;border-radius:99px;background:rgba(255,255,255,.12);color:#fff;font:inherit;font-size:14.5px}.rwCn .bxh{display:flex;gap:13px;align-items:center;margin:14px 4px}.rwCn .bxh b{font-size:18px}.rwCn .bxh small{display:block;font-size:14px;color:#c9ced8}.rwCn .bxn{margin:0 0 10px;padding:13px 16px;border-radius:22px;background:rgba(255,255,255,.08);font-size:15px;line-height:1.6;overflow-wrap:anywhere}.rwCn .bxg{position:relative;padding-left:28px}.rwCn .bxg svg{display:block;width:100%;height:110px}.rwCn .bxg i{position:absolute;left:0;font-style:normal;font-size:12px;color:#b5bac5}.rwCn .bxr~.nt{text-align:center}.rwCn .lg small{overflow-wrap:anywhere}.rwCn .lg span{min-width:0}'; document.head.appendChild(c);
  window.rwBox = { ev: ev, sample: sample, end: end, ask: ask, send: send, open: open, box: box, pack: pack, tick: tick, text: text, sum: sum };
})();
