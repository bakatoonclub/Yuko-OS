/* v2.629 สมองบอส: เลือดลงถึงจุดที่สุ่มไว้ (2-3 ครั้งต่อการสู้) → เรียกลูกน้อง → วิ่งหนี → ยืนฟื้นเลือด
   ไล่ตีทันระหว่างฟื้น = ขัดจังหวะ บอสมึน • ลูกน้องหายไปพร้อมบอสหรือครบ 50 วินาที • เพิ่มบอสใหม่: ใส่ลูกน้องใน GANG */
import { H, WATER } from './land.js'; import { MON, monster } from './chars.js';
const GANG = { king: ['puff', 'bee'], warden: ['golem', 'thorn'], queen: ['eye', 'frost'], lich: ['skull', 'shade'], drake: ['jelly', 'skull'] };
export function bossAI(X) {
  const { mon, scene, p, W, burst, float, big, sfx, scale, push, steer } = X, kids = new Set();
  function call(m) {
    const G = GANG[m.k] || ['puff'], n = 2 + (Math.random() * 2 | 0); for (let i = 0; i < n; i++) { const k = MON[G[i % G.length]] ? G[i % G.length] : 'puff', a = i / n * 6.28 + Math.random(), d = Object.assign({}, MON[k]), g = monster(k), [x, z] = push(m.x + Math.cos(a) * 3.4, m.z + Math.sin(a) * 3.4, .4, 0), c = { k, d, g, x, z, hx: x, hz: z, t: 0, st: 'chase', ry: a, w: 0, hit: 0, dead: 0, sc: .95, vx: 0, vz: 0, dg: 1, kid: m, end: X.tm() + 50 };
      d.mad = 20; d.night = 0; d.wait = 1e9; d.xp = Math.round(d.xp * .4); c.base = Object.assign({}, d, { hp: d.hp * .6 }); scale(c); g.position.set(x, H(x, z), z); g.scale.setScalar(.95); scene.add(g); mon.push(c); kids.add(c); burst(x, H(x, z) + .8, z, '#c4a1ff', 16, 3); }
  }
  const drop = c => { kids.delete(c); const i = mon.indexOf(c); if (i >= 0) mon.splice(i, 1); scene.remove(c.g); c.g.traverse(o => o.geometry && o.geometry.dispose()); };
  /* เก็บกวาดลูกน้อง เรียกนอกลูปมอนเสมอ */
  function step() { kids.forEach(c => { if ((c.dead && c.pop <= 0) || c.kid.dead || c.end < X.tm() || !c.kid.g.parent || c.kid.st === 'idle' || c.kid.st === 'back') { if (!c.dead) burst(c.x, H(c.x, c.z) + .6, c.z, '#c4a1ff', 10, 2); drop(c); } }); }
  const reset = m => { const n = 2 + (Math.random() < .5 ? 1 : 0); m.esc = n === 3 ? [.66, .4, .16] : [.5, .2]; m.fl = null; };
  function brain(m, dt, D) {
    if (!m.esc || m.st === 'idle') { if (!m.esc || m.hp >= m.d.hp) reset(m); if (m.st === 'idle') return false; }
    const f = m.fl; if (!f) { if (m.st === 'back' || !m.esc.length || m.hp > m.d.hp * m.esc[0]) return false; m.esc.shift(); m.st = 'chase'; call(m); big(m.d.n + 'เรียกลูกน้อง!', 'อย่าให้มันหนีไปฟื้นเลือด'); sfx('boom'); X.cry(m, 'mad'); m.fl = { t: 0, run: 2.1 + Math.random(), hp: 0, a: Math.atan2(m.x - p.x, m.z - p.z) + (Math.random() - .5) * 1.2, cap: m.hp + m.d.hp * .22 }; return true; }
    f.t += dt; let y = H(m.x, m.z);
    if (f.t < f.run) { const a = m.ry = steer(m, f.a, 6.6, dt), nx = m.x + Math.sin(a) * 6.6 * dt, nz = m.z + Math.cos(a) * 6.6 * dt; if (!m.dg && (Math.hypot(nx - m.hx, nz - m.hz) > 20 || Math.hypot(nx, nz) < 30 || H(nx, nz) < WATER)) f.a += 1.6; else [m.x, m.z] = push(nx, nz, .35 * m.sc, 0); m.g.position.set(m.x, y + Math.abs(Math.sin(f.t * 11)) * .5, m.z); f.hp = m.hp; f.hit = 0; return true; }
    /* ยืนฟื้น 7 วินาที: โดนรวมเกิน 5% ของเลือดเต็ม = หยุดฟื้นและมึน */
    if (f.t < f.run + 7 && m.hp < f.cap) { if (m.hp < f.last) f.hit += f.last - m.hp; if (f.hit > m.d.hp * .05) { m.fl = null; m.stun = X.tm() + 2.2; float('ขัดจังหวะได้!', m.x, y + 2 * m.sc, m.z, 'crt'); sfx('up'); return true; } m.hp = Math.min(m.d.hp, m.hp + m.d.hp * .032 * dt); f.last = m.hp; if (Math.random() < dt * 16) burst(m.x + (Math.random() - .5) * 2, y + Math.random() * 2, m.z + (Math.random() - .5) * 2, '#8dffb0', 2, 1.4); if ((f.n = (f.n || 0) - dt) < 0) { f.n = 1; float('+' + Math.round(m.d.hp * .032), m.x, y + 1.4 * m.sc, m.z, 'hl'); } m.g.position.set(m.x, y, m.z); return true; }
    m.fl = null; m.st = 'chase'; m.t = 0; return false;
  }
  return { brain, step, kids };
}
