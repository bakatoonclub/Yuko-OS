/* แดนพเนจรออนไลน์ (ฝั่งเครื่อง): เห็นคนอื่นเดินกับน้อง แจ้งคนเข้า-ออก • ใช้ห้อง w3 ของ Worker (รูปแบบข้อความอยู่ใน tools/worker/delete-video.js)
   เกมเล่นคนเดียวได้ปกติเมื่อเน็ตหลุดหรือเต็ม ไม่มีอะไรรอเซิร์ฟเวอร์ */
import * as T from 'three';
import { person, pet as mkPet } from './chars.js'; import { deck, pack, unpack } from './gear.js'; import { IT } from './items.js';
export function net(X) {
  const { A, S, el, $, p, scene, label, cam, max, far } = X, P = new Map(); let hi = null, ws = null, my = 0, tries = 0, tmr = 0, hb = 0, dead = false, sT = 0, last = '', idle = 0, first = 1, jn = 0, pT = 0, ping = 0, why = 'กำลังต่อโลกออนไลน์', on = A.net !== undefined && A.netOn !== false;
  const box = $('.jn'), chip = $('.ol'), esc = s => String(s || '').slice(0, 24); let q = [], showing = 0; const pty = new Map(), hpP = new Map(), more = new Map(); let lastH = -1, lastP = -1, reT = 0; const out = m => { if (ws && ws.readyState === 1 && my) { ws.send(JSON.stringify(m)); return true; } return false; };
  /* แจ้งคนเข้า-ออก: หลายคนพร้อมกันรวมเป็นใบเดียว ไม่บังการเล่น */
  function tell(f, inn, more) { if (A.netTell && !A.netTell()) return; q.push([f, inn, more]); pump(); }
  /* v2.631 การ์ดแก้วบอกคนเข้า: หน้า ชื่อ สาย เลเวล สีตามสาย • นิ้วแตะเพื่อชวนปาร์ตี้ คอมกด Tab */
  const fc = f => '<i class="fc" style="--h:' + hx(f.h) + ';--k:' + hx(f.k) + ';--q:' + hx(f.c) + '"><s></s></i>', hx = c => /^#[0-9a-f]{6}$/i.test(c) ? c : '#8a94c8';
  function pump() {
    if (showing || !q.length || dead) return; const inn = q[0][1], same = q.filter(x => x[1] === inn && !x[2]), x = q[0]; let F; if (x[2]) { F = x[2]; q.shift(); } else if (same.length > 2) { F = same.map(y => y[0]); q = q.filter(y => y[1] !== inn || y[2]); } else { F = [x[0]]; q.shift(); }
    const f = F[0], c = X.CLS[f.j] || X.CLS[''], d = document.createElement('div'); d.className = 'jc ' + (inn ? 'in' : 'out'); d.style.setProperty('--c', c.c); d.innerHTML = '<u></u><span class="fs">' + F.slice(0, 3).map(fc).join('') + '</span><span class="jt"><b></b><small></small></span>' + (inn && F.length === 1 ? X.mob ? '<button type="button">ชวน</button>' : '<kbd>Tab</kbd>' : '');
    d.querySelector('b').textContent = F.length > 1 ? esc(f.n) + ' และอีก ' + (F.length - 1) + ' คน' : esc(f.n); d.querySelector('small').textContent = x[2] ? 'กำลังเล่นอยู่ในโลกนี้' : inn ? (F.length > 1 ? 'เข้ามาในโลก' : 'เข้ามาในโลก • ' + c.n + ' เลเวล ' + (f.l | 0)) : 'ออกจากโลกแล้ว';
    const b = d.querySelector('button'); if (b) b.addEventListener('click', e => { e.stopPropagation(); if (P.has(f.i) && out([11, f.i])) { b.textContent = 'ส่งแล้ว'; b.disabled = true; X.sfx('ok'); } });
    box.appendChild(d); showing = 1; X.sfx(inn ? 'join' : 'tap'); const T0 = inn ? 5200 : 2600; setTimeout(() => d.classList.add('bye'), T0); setTimeout(() => { d.remove(); showing = 0; pump(); }, T0 + 350);
  }
  const count = () => { const n = ws && my ? P.size + 1 : 0; chip.textContent = n ? n + ' คนออนไลน์' : tries > 1 || !on ? 'ออฟไลน์' : ''; chip.classList.toggle('on', !!chip.textContent); el.classList.toggle('oln', !!n); };
  function add(f, a, quiet) { if (!f || f.i === my) return; drop(f.i, 1); P.set(f.i, { f, x: a[0] / 10, z: a[1] / 10, y: a[2] / 10, r: a[3] / 100, s: a[4] | 0, sp: 0, g: null, t: Math.random() * 9, at: 0 }); if (!quiet) tell(f, 1); count(); }
  const free = o => { if (o) { scene.remove(o); o.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.isSprite) { if (m.material.map) m.material.map.dispose(); m.material.dispose(); } }); } };
  function drop(i, quiet) { const u = P.get(i); if (!u) return; X.vo().gone(i); free(u.g); free(u.q); P.delete(i); if (!quiet) tell(u.f, 0); count(); }
  /* v2.627 สร้างคนใหม่ทีละส่วน เฟรมละชิ้น: ตัว → น้อง → ป้ายชื่อ คนเข้าพร้อมกันหลายคนจึงไม่สะดุด */
  function body(u) {
    const k = u.bs = (u.bs || 0) + 1; if (k === 1) { const w = unpack(u.f.w); u.g0 = deck(person({ sex: u.f.g, skin: u.f.k, hair: u.f.h, cloth: w.o ? IT[w.o].c : u.f.c, cloth2: '#fff', wand: 1 }), w); return; }
    if (k === 2) { try { u.q0 = mkPet(u.f.p, u.f.pc); } catch (e) { u.q0 = mkPet('k_ghost', u.f.pc); } return; }
    u.g = u.g0; u.q = u.q0; u.g0 = u.q0 = null; u.bs = 0; const l = label(u.f.n + '  ' + u.f.l, { s: .0052, c: '#bfe6ff' }); l.position.y = 1.82; u.g.add(l); for (const g of [u.g, u.q]) g.traverse(m => { if (m.isMesh) m.castShadow = false; }); scene.add(u.g, u.q); u.gx = u.x; u.gy = u.y; u.gz = u.z; u.gr = u.r; u.qx = u.x + 1; u.qz = u.z + 1;
  }
  function msg(e) {
    if (e.data === 'q') { const d = performance.now() - pT; if (pT && d < 9000) { const f1 = !ping; ping = ping ? ping * .6 + d * .4 : d; if (f1 && my) out([24, Math.round(ping), X.perf()[0]]); } return; } let o; try { o = JSON.parse(e.data); } catch (x) { return; } if (!Array.isArray(o)) return; const t = o[0];
    if (t === 1) { const u = P.get(o[1]); if (u) { u.x = o[2] / 10; u.z = o[3] / 10; u.y = o[4] / 10; u.r = o[5] / 100; u.s = o[6] | 0; } }
    else if (t === 2) { my = o[1]; [...P.keys()].forEach(i => drop(i, 1)); (o[2] || []).forEach(x => add(x[0], x[1], 1)); count(); X.vo().hello(); if (first) { first = 0; if (P.size) tell(null, 1, [...P.values()].map(u => u.f)); } }
    else if (t === 3) add(o[1], o[2]); else if (t === 4) drop(o[1]);
    else if (t === 10) { const u = o[1] && P.get(o[1].i); if (u) { u.f = o[1]; free(u.g); free(u.q); u.g = u.q = u.g0 = u.q0 = null; u.bs = 0; } }
    else if (t === 11) { if (!o[1]) X.tip({ party: 'คนนี้มีปาร์ตี้อยู่แล้ว', full: 'ปาร์ตี้เต็มแล้ว (5 คน)', gone: 'คำชวนหมดอายุหรือเขาออกไปแล้ว' }[o[2]] || 'ชวนไม่สำเร็จ'); else { const u = P.get(o[1]); if (u) X.asked(o[1], u.f); } }
    else if (t === 12) { const was = pty.size; pty.clear(); (o[1] || []).forEach(i => { if (i !== my) pty.set(i, hpP.get(i) || 100); }); if (pty.size && !was) X.tip('เข้าปาร์ตี้แล้ว'); else if (!pty.size && was) X.tip('ออกจากปาร์ตี้แล้ว'); lastH = -1; X.party(); }
    else if (t === 16 || (t === 6 && o[1])) { const u = P.get(o[1]), me = o[1] === my; X.heard(t === 6 ? 'all' : 'near', me ? 'คุณ' : u ? u.f.n : esc(o[3]) || 'ผู้เล่น', String(o[2] || ''), me, u); }
    else if (t === 20) { const u = P.get(o[1]); if (u) u.f.v = o[2] | 0; } else if (t === 21) X.vo().got(o[1], String(o[2] || '')); else if (t === 22) X.vo().ice(o[1]);
    else if (t === 14) { const u = P.get(o[1]); X.said(u ? u.f.n : 'คุณ', String(o[2] || '')); }
    else if (t === 15) { hpP.set(o[1], o[2]); more.set(o[1], o.slice(3)); if (pty.has(o[1])) { pty.set(o[1], o[2]); X.party(); } }
    else if (t === 6 && !o[1]) X.refused(o[2]); else if (t === 25) { const u = P.get(o[1]); if (u) u.tk = o[2] ? 1 : 0; } else if (t === 24) { const u = P.get(o[1]); if (u) { u.pg = o[2] | 0; u.fp = o[3] | 0; } } else if (t === 23) { const me = o[1] === my, u = P.get(me ? o[3] : o[1]); if (u) X.whis(u, String(o[2] || ''), me); }
  }
  async function join() {
    clearTimeout(tmr); if (dead || ws || jn || !on || document.hidden || X.making()) return; /* v2.631 เดิมรอ S.ch0 ซึ่งเซฟก่อนมีหน้าสร้างตัวละครไม่มี ผู้เล่นรุ่นแรกทุกคนจึงไม่เคยต่อออนไลน์ */ jn = 1; /* กันต่อซ้อนสองสาย: สายหลังเตะสายแรกหลุดแล้วเกมคิดว่าเปิดจากอีกเครื่อง */ let c = null; try { c = await Promise.race([A.net(), new Promise(r => setTimeout(r, 9000))]); } catch (e) {} jn = 0; if (!c || dead || ws || !on) { if (dead || ws || !on) return; ws = null; why = navigator.onLine === false ? 'เครื่องนี้ไม่มีเน็ต' : 'เข้าสู่ระบบบัญชี RealWorld ก่อน ถึงจะเห็นผู้เล่นคนอื่น'; return c === false ? 0 : later(); }
    let w; try { w = new WebSocket(c[0], c[1]); } catch (e) { ws = null; return later(); } ws = w;
    const inf = () => ({ w: pack(S.eq), n: A.me.name, l: S.lv, h: A.me.hair, c: A.me.cloth, k: A.me.skin, g: A.me.sex, j: S.cls, p: A.pet.id, pc: A.pet.col, pn: A.pet.name, x: Math.round(p.x * 10), z: Math.round(p.z * 10) }); hi = () => { if (w.readyState === 1) w.send(JSON.stringify([0, inf()])); }; w.onopen = () => { tries = 0; last = ''; hi(); clearInterval(hb); hb = setInterval(() => { if (w.readyState !== 1) return; pT = performance.now(); w.send('p'); if (my) out([24, Math.min(9999, Math.round(ping)), X.perf()[0]]); }, 9000); setTimeout(() => { if (w.readyState === 1) { pT = performance.now(); w.send('p'); } }, 1200); };
    w.onmessage = msg; w.onclose = e => { if (ws !== w) return; ws = null; my = 0; clearInterval(hb); [...P.keys()].forEach(i => drop(i, 1)); if (pty.size) { pty.clear(); X.party(); } count(); if (e.code === 4001) { on = false; why = 'บัญชีนี้กำลังเล่นอยู่ที่อีกเครื่อง ออนไลน์ได้ทีละเครื่อง'; count(); X.tip('เปิดโลกนี้จากอีกเครื่องแล้ว เครื่องนี้เล่นคนเดียวต่อ'); return; } why = navigator.onLine === false ? 'เครื่องนี้ไม่มีเน็ต' : 'เซิร์ฟเวอร์ออนไลน์ยังไม่ตอบ (รหัส ' + e.code + ') กำลังลองใหม่ให้เอง'; later(); };
  }
  function later() { if (dead || !on) return; tmr = setTimeout(join, [3000, 7000, 15000, 40000, 90000][Math.min(4, tries++)]); count(); }
  const off = () => { clearInterval(hb); clearTimeout(tmr); const w = ws; ws = null; my = 0; if (w) try { w.close(); } catch (e) {} [...P.keys()].forEach(i => drop(i, 1)); count(); };
  let hidT = 0; const vis = () => { clearTimeout(hidT); if (document.hidden) hidT = setTimeout(off, 25000); else if (!ws) { tries = 0; join(); } }; document.addEventListener('visibilitychange', vis);
  let hT = 0; function step(dt, tm) {
    if (ws && ws.readyState === 1 && my && (sT -= dt) <= 0) { const m = JSON.stringify([1, Math.round(p.x * 10), Math.round(p.z * 10), Math.round(p.y * 10), Math.round(Math.atan2(Math.sin(p.ry), Math.cos(p.ry)) * 100), (p.swim ? 1 : 0) | (p.air ? 2 : 0) | (p.atk > 0 ? 8 : 0) | (p.rd ? 16 : 0) | (p.sit ? 32 : 0)]); if (m !== last || (idle += .125) > 6) { ws.send(m); last = m; idle = 0; } sT = .125; }
    if (pty.size) { const h = Math.max(0, Math.round(p.hp / X.mhp() * 100)); const q = X.petI(), k = h * 1000 + q[0]; if ((hT -= dt) <= 0 && (Math.abs(h - lastH) >= 4 || Math.abs(q[0] - lastP) >= 5 || (reT += 1) > 12)) { reT = 0; lastH = h; lastP = q[0]; out([15, h, q[0], S.lv, q[1]]); } if (hT <= 0) hT = 1; } if (!P.size) return; const L = [...P.values()]; for (const u of L) u.d = Math.hypot(u.x - p.x, u.z - p.z); if (L.length > max()) L.sort((a, b) => a.d - b.d); let mk = 1;
    L.forEach((u, j) => {
      const see = j < max() && u.d < far(); if (!see) { if (u.g) u.g.visible = u.q.visible = false; return; } if (!u.g) { if (!mk) return; mk = 0; body(u); if (!u.g) return; } u.g.visible = true; u.q.visible = j < max() / 2;
      const k = Math.min(1, dt * 9), jump = Math.hypot(u.x - u.gx, u.z - u.gz) > 14; const ox = u.gx, oz = u.gz; if (jump) { u.gx = u.x; u.gz = u.z; u.gy = u.y; u.qx = u.x + 1; u.qz = u.z + 1; } else { u.gx += (u.x - u.gx) * k; u.gz += (u.z - u.gz) * k; u.gy += (u.y - u.gy) * k; } const v = jump ? 0 : Math.hypot(u.gx - ox, u.gz - oz) / Math.max(.001, dt); u.sp += (v - u.sp) * Math.min(1, dt * 8); u.gr += Math.atan2(Math.sin(u.r - u.gr), Math.cos(u.r - u.gr)) * k; u.at = u.s & 8 ? Math.max(.05, u.at > 0 ? u.at - dt * 3 : 1) : 0;
      u.g.position.set(u.gx, u.gy, u.gz); u.g.rotation.y = u.gr; { const rd = u.s & 16, h = rd ? (u.q.userData.h || 1) * .95 : 0; u.g.position.y += h; u.g.userData.sit = rd ? 1 : u.s & 32 ? 1 : 0; u.g.userData.pose(tm + u.t, rd ? 0 : u.sp, !rd && u.s & 2, u.at, u.s & 1); if (rd) { u.q.visible = true; u.q.position.set(u.gx, u.gy, u.gz); u.q.rotation.y = u.gr; u.q.scale.setScalar(1.9); u.q.userData.pose(tm + u.t, u.sp, 0, 0); u.qx = u.gx - 1; u.qz = u.gz - 1; return; } if (u.q.scale.x > 1) u.q.scale.setScalar(1); }
      if (u.q.visible) { const a = Math.atan2(u.gx - u.qx, u.gz - u.qz), D = Math.hypot(u.gx - u.qx, u.gz - u.qz), m = D > 1.7 ? Math.min(1, dt * 3.2) * (D - 1.5) : 0; u.qx += Math.sin(a) * m; u.qz += Math.cos(a) * m; u.q.position.set(u.qx, Math.max(X.H(u.qx, u.qz), -1.9), u.qz); u.q.rotation.y = a; u.q.userData.pose(tm + u.t, m / Math.max(.001, dt), 0, 0); }
    });
  }
  if (!on) why = 'ปิดเล่นออนไลน์อยู่ เปิดแล้วจะเห็นผู้เล่นคนอื่น'; setTimeout(join, 900); return { pty, more, my: () => my, invite: i => out([11, i]), accept: i => out([12, i]), quit: () => out([13]), chat: t => out([14, t]), say: (k, t) => out([k, t]), sig: (i, s) => out([21, i, s]), hello() { if (hi) hi(); else if (!ws) join(); }, step, P, set(v) { on = v && !!A.net; tries = 0; why = on ? 'กำลังต่อโลกออนไลน์' : 'ปิดเล่นออนไลน์อยู่ เปิดแล้วจะเห็นผู้เล่นคนอื่น'; if (on) join(); else off(); }, on: () => on, why: () => why, get ping() { return Math.round(ping); }, whisper: (i, t) => out([23, i, t]), live: () => !!my, stop() { dead = true; document.removeEventListener('visibilitychange', vis); clearTimeout(hidT); off(); } };
}
