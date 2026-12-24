import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const WORLD_LIMIT = 210;
export const MAP_SIZE = 450;
const CELL = 50;
const BASE = 150;
const radius = 31;
const cellDistance = (cell, x, z) => Math.hypot(
  Math.max(0, Math.abs(x - cell.cx) - CELL / 2), Math.max(0, Math.abs(z - cell.cz) - CELL / 2)
);

export const BIOMES = [
  ['sakura', 'สวนซากุระ', 0, -171, '#c889a1', '#f5abc9', 'round'],
  ['autumn', 'ป่าใบไม้ร่วง', 135, -107, '#ad8251', '#ef8d44', 'round'],
  ['oak', 'ป่าโอ๊ค', 167, 39, '#66844f', '#709740', 'round'],
  ['snow', 'หุบเขาหิมะ', 77, 155, '#cadce6', '#aeced3', 'pine'],
  ['oasis', 'โอเอซิสทะเลทราย', -77, 155, '#cfad6a', '#87ad61', 'palm'],
  ['bamboo', 'ป่าไผ่หมอก', -169, 39, '#829f88', '#63894f', 'bamboo'],
  ['crystal', 'ทุ่งคริสตัล', -135, -107, '#77709e', '#b388f0', 'crystal']
].map(([id, name, x, z, ground, accent, form]) => ({
  id, name, x, z, ground, accent, form,
  rgb: [1, 3, 5].map(i => parseInt(ground.slice(i, i + 2), 16))
}));
export const DISTRICT = { id: 'district', name: 'ย่านชานเมืองลูมินาร์', x: 0, z: 125, ground: '#c6a480', rgb: [198, 164, 128], accent: '#78a3c3', form: 'market' };
export const REGIONS = [...BIOMES, DISTRICT];
export const pondOf = region => ({ x: region.x, z: region.z + 10, y: -.64, radius: 7.5 });
export function fishingPond(x, z) {
  const r = regionAt(x, z);
  if (!r || r === DISTRICT) return null;
  const p = pondOf(r), distance = Math.hypot(x - p.x, z - p.z);
  return distance >= 7.4 && distance < 11.1 ? { ...p, id: r.id } : null;
}

export function regionAt(x, z, margin = 0) {
  if (x * x + z * z < 106 * 106) return null;
  for (const r of REGIONS) {
    const d = (r === DISTRICT ? 17 : radius) + margin;
    if ((x - r.x) ** 2 + (z - r.z) ** 2 < d * d) return r;
  }
  return null;
}

export function frontierHeight(x, z, rolling, blend) {
  const r = regionAt(x, z);
  if (!r) return rolling;
  const d = Math.hypot(x - r.x, z - r.z);
  if (r === DISTRICT) return .7 + (rolling - .7) * blend(12, 17, d);
  const pond = pondOf(r), pd = Math.hypot(x - pond.x, z - pond.z);
  if (pd < 12) return -1.16 + (Math.max(0, rolling) + 1.16) * blend(6, 10, pd);
  if (r.id === 'snow') return rolling + 3.8 * (1 - blend(9, radius, d));
  return rolling;
}

export function frontierColor(color, target, x, z, blend, shade) {
  const r = regionAt(x, z);
  if (!r) return;
  const d = Math.hypot(x - r.x, z - r.z);
  const edge = r === DISTRICT ? 17 : radius;
  color.lerp(target.set(r.ground).multiplyScalar(.87 + shade * .22), 1 - blend(edge - 9, edge, d));
}

function decor(parts, r, x, y, z, rand, P, cone, cyl, box) {
  const size = .7 + rand() * .65;
  if (r.form === 'crystal') {
    for (let i = 0; i < 3; i++) {
      const h = (.8 + rand() * 1.8) * size;
      parts.push(P(cone(.36 * size, h, 5), i ? '#8cc0f2' : r.accent, x + (i - 1) * .46, y + h * .5, z, .12 * (i - 1), 0, .13 * (i - 1)));
    }
    return;
  }
  if (r.form === 'market') {
    parts.push(P(box(2.2, .75, 1.1), '#8c6246', x, y + .38, z),
      P(box(2.65, .15, 1.42), r.accent, x, y + 2, z));
    for (const dx of [-.94, .94]) for (const dz of [-.45, .45]) parts.push(P(cyl(.045, .06, 2, 5), '#89664d', x + dx, y + 1, z + dz));
    return;
  }
  if (r.form === 'bamboo') {
    for (let i = 0; i < 3; i++) {
      const h = (2.5 + rand() * 2) * size, xx = x + i * .35;
      parts.push(P(cyl(.065, .095, h, 5), r.accent, xx, y + h * .5, z),
        P(cone(.52 * size, .26, 5), '#aac781', xx + .24, y + h * .88, z, 0, 0, Math.PI / 2));
    }
    return;
  }
  const trunk = (r.form === 'palm' ? 2.8 : 1.65) * size;
  parts.push(P(cyl(.13 * size, .22 * size, trunk, 6), '#80624d', x, y + trunk / 2, z));
  if (r.form === 'round') {
    parts.push(P(new T.IcosahedronGeometry(1.12 * size, 1), r.accent, x, y + trunk + size * .44, z));
    const shade = r.id === 'sakura' ? '#f8c4d9' : r.id === 'autumn' ? '#e7b061' : '#a2ba63';
    parts.push(P(new T.IcosahedronGeometry(.73 * size, 0), shade, x + .63 * size, y + trunk + .7 * size, z));
  } else if (r.form === 'pine') {
    for (let i = 0; i < 3; i++) parts.push(P(cone((1.05 - i * .2) * size, 1.45 * size, 6),
      i === 1 ? '#729e99' : r.accent, x, y + trunk + i * .63 * size, z));
  } else {
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * .4;
      parts.push(P(cone(.25 * size, 1.55 * size, 4), r.accent, x + Math.cos(a) * .62 * size, y + trunk, z + Math.sin(a) * .62 * size, Math.PI / 2, -a, 0));
    }
  }
}

export function makeFrontier(scene, ground, flat, H, tint, { P, cone, cyl, box, rng }) {
  const cache = new Map();
  const locations = [];
  for (let z = -250; z < 250; z += CELL) for (let x = -250; x < 250; x += CELL) {
    const cx = x + CELL / 2, cz = z + CELL / 2;
    if (Math.hypot(cx, cz) > WORLD_LIMIT + CELL) continue;
    const cell = { x, z, cx, cz, key: locations.length };
    if (Math.abs(cx) <= BASE && Math.abs(cz) <= BASE && !REGIONS.some(r => cellDistance(cell, r.x, r.z) < radius)) continue;
    locations.push(cell);
  }
  function make({ x, z, cx, cz, key }, detail) {
    const group = new T.Group();
    // The existing terrain ends at ±150. Clip each outer tile to that exact seam.
    const areas = [[x, z, Math.min(x + CELL, -BASE), z + CELL], [Math.max(x, BASE), z, x + CELL, z + CELL],
      [Math.max(x, -BASE), z, Math.min(x + CELL, BASE), Math.min(z + CELL, -BASE)],
      [Math.max(x, -BASE), Math.max(z, BASE), Math.min(x + CELL, BASE), z + CELL]];
    for (const [left, top, right, bottom] of areas) {
      if (right <= left || bottom <= top) continue;
      const g = new T.PlaneGeometry(right - left, bottom - top, Math.ceil((right - left) / 2), Math.ceil((bottom - top) / 2));
      g.rotateX(-Math.PI / 2); g.translate((left + right) / 2, 0, (top + bottom) / 2);
      const p = g.attributes.position, col = new Float32Array(p.count * 3), a = new T.Color(), b = new T.Color();
      for (let i = 0; i < p.count; i++) {
        const px = p.getX(i), pz = p.getZ(i);
        p.setY(i, H(px, pz)); tint(a, b, px, pz); a.toArray(col, i * 3);
      }
      g.setAttribute('color', new T.BufferAttribute(col, 3)); g.computeVertexNormals();
      group.add(new T.Mesh(g, ground));
    }
    const rd = rng(6021 + key * 103), parts = [];
    for (let i = 0; i < (detail ? 38 : 22); i++) {
      const px = x + rd() * CELL, pz = z + rd() * CELL, r = regionAt(px, pz);
      if (!r || r === DISTRICT || Math.hypot(px - r.x, pz - r.z) < 16) continue;
      decor(parts, r, px, H(px, pz), pz, rd, P, cone, cyl, box);
    }
    if (DISTRICT.x >= x && DISTRICT.x < x + CELL && DISTRICT.z >= z && DISTRICT.z < z + CELL) {
      for (const [dx, dz] of [[-7, -5], [7, -5], [-7, 6], [7, 6]]) decor(parts, DISTRICT, dx, H(dx, 125 + dz), 125 + dz, rd, P, cone, cyl, box);
    }
    for (const region of BIOMES) {
      const pond = pondOf(region);
      if (pond.x >= x && pond.x < x + CELL && pond.z >= z && pond.z < z + CELL) {
        parts.push(P(new T.CircleGeometry(pond.radius, 24), '#6fb9bb', pond.x, pond.y, pond.z, -Math.PI / 2));
      }
    }
    if (parts.length) {
      group.add(new T.Mesh(mergeGeometries(parts), flat));
      parts.forEach(g => g.dispose());
    }
    group.userData.frontier = key;
    return group;
  }
  function remove(key, group) {
    group.removeFromParent();
    group.traverse(o => o.geometry?.dispose());
    cache.delete(key);
  }
  function clear() { cache.forEach((group, key) => remove(key, group)); }
  return {
    update(x, z, detail) {
      if (Math.hypot(x, z) < 65 || x > 250) { clear(); return; }
      const load = detail ? 76 : 63, unload = load + 17;
      for (const [key, group] of cache) if (cellDistance(locations[key], x, z) >= unload) remove(key, group);
      let next = null, nearest = load;
      for (const cell of locations) {
        if (cache.has(cell.key)) continue;
        const distance = cellDistance(cell, x, z);
        if (distance >= nearest) continue;
        nearest = distance; next = cell;
      }
      if (next) {
        const group = make(next, detail);
        cache.set(next.key, group); scene.add(group);
      }
    },
    clear,
    size: () => cache.size
  };
}
