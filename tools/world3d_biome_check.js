/* NODE_PATH=<playwright modules> node tools/world3d_biome_check.js [phone|ipad|desk] */
const assert = require('node:assert/strict');
const { createServer } = require('node:http');
const { chromium } = require('playwright');
const handler = require('./test_http')();
const areas = [
  ['sakura', 0, -171], ['autumn', 135, -107], ['oak', 167, 39],
  ['snow', 77, 155], ['oasis', -77, 155], ['bamboo', -169, 39], ['crystal', -135, -107]
];

(async () => {
  const mode = process.argv[2] || 'phone';
  const [width, height] = { phone: [390, 844], ipad: [834, 1112], desk: [1280, 800] }[mode];
  const server = createServer((req, res) => {
    if (req.url === '/check') return res.end('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">');
    handler(req, res);
  }).listen(0);
  const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: mode !== 'desk', isMobile: mode !== 'desk' });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto('http://localhost:' + server.address().port + '/check');
    await page.evaluate(async () => {
      // Step gameplay explicitly so the software renderer does not dominate this test.
      window.requestAnimationFrame = () => 1;
      const { start } = await import('/world/game.js');
      window.enterBiomeTest = pos => start({
        tier: 'low', gfx: { lv: 0, shadow: false, fps: 30 }, gpu: 'test',
        me: { name: 'นักเดินทาง' }, pet: { id: 'k_ghost', name: 'โมจิ', col: '#cdbcff' },
        load: () => ({ v: 2, cls: 'blade', lv: 15, ...window.savedWorld, pos }),
        save: s => { window.savedPos = s.pos; window.savedWorld = structuredClone(s); }, onExit() {}, room: () => 0, rw: () => 0,
        tod: () => .5, terms: cb => cb(), gget: () => '', gset() {}, netOn: false
      });
      window.game = enterBiomeTest([0, 7]);
    });
    const steps = (x, z) => page.evaluate(([x, z]) => {
      game.go(x, z);
      for (let i = 0; i < 42; i++) game.step(1 / 30);
      const result = game.st();
      return { ...result, meshes: game.scene.children.filter(o => o.userData.frontier != null).length };
    }, [x, z]);
    assert.equal((await steps(0, 7)).cells, 0, 'town does not allocate frontier geometry');
    for (const [id, x, z] of areas) {
      const s = await steps(x, z);
      assert.equal(s.biome, id);
      assert.equal(s.nodes.filter(n => n.k.startsWith('bg_' + id + '_')).length, 5);
      assert.ok(await page.evaluate(id => game.L.CH.some(c => c.region === id), id));

      assert.ok(Math.hypot(s.x - x, s.z - z) < 4, 'new area is within movement boundary');
      assert.ok(Number.isFinite(s.y) && s.cells > 0 && s.cells < 30 && s.cells === s.meshes, 'only neighboring cells are present');
      assert.ok(await page.locator('#rwWld .zone b').textContent(), 'region name is announced');
    }
    await steps(-12, -173);
    assert.equal(await page.evaluate(() => game.st().ctx), 'ตัดไม้');
    await page.evaluate(() => game.act('act'));
    assert.equal(await page.evaluate(() => game.S.m.bg_sakura_wood), 2);
    await steps(-8, -180);
    assert.equal(await page.evaluate(() => game.st().ctx), 'เก็บ');
    await page.evaluate(() => game.act('act'));
    assert.equal(await page.evaluate(() => game.S.m.bg_sakura_plant), 1);
    await steps(0, 7);
    await steps(-12, -173);
    assert.notEqual(await page.evaluate(() => game.st().ctx), 'ตัดไม้', 'streaming must not reset cooldown');
    await steps(4, -176);
    await page.evaluate(() => game.act('act'));
    assert.match(await page.locator('#rwWld .dlg').textContent(), /15%/);
    await page.evaluate(() => {
      const random = Math.random;
      Math.random = () => .01;
      try { [...document.querySelectorAll('#rwWld .dlg button')].find(b => b.textContent === 'เปิดหีบ').click(); }
      finally { Math.random = random; }
    });
    assert.equal(await page.evaluate(() => game.S.m.bg_sakura_rare), 1);
    await steps(0, 7);
    await steps(4, -176);
    assert.notEqual(await page.evaluate(() => game.st().ctx), 'เปิดหีบ', 'daily chest survives unloading');
    await steps(0, -151);
    assert.equal(await page.evaluate(() => game.st().ctx), 'ตกปลา');
    const catchId = await page.evaluate(() => {
      game.act('act');
      const f = game.L.F;
      if (!document.querySelector('#rwWld .fsh p').textContent.includes('12%')) throw new Error('Missing chance');
      f.t = .01; game.step(.03); game.L.press();
      const id = f.id;
      f.pr = .999; f.y = f.z = .5; f.v = f.zv = 0;
      game.step(.035); game.L.stopF();
      return game.S.fs[id] && game.L.cnt(id) ? id : '';
    });
    assert.match(catchId, /^bg_sakura_(rare_)?fish$/);
    if (mode === 'desk') {
      const draw = await page.evaluate(() => {
        game.gl.debug.checkShaderErrors = true;
        game.gl.setSize(320, 200, false);
        game.gl.render(game.scene, game.camO);
        return game.gl.info.render.triangles;
      });
      assert.ok(draw > 0, 'WebGL can draw the expanded world');
    }
    assert.equal((await steps(0, 125)).biome, 'district');
    assert.equal((await steps(0, 7)).meshes, 0, 'returning to town removes frontier objects');
    await page.evaluate(() => game.act('map'));
    const marks = page.locator('#rwWld [data-region]');
    assert.equal(await marks.count(), 8, 'all seven biomes and district are on map');
    await marks.filter({ hasText: 'สวนซากุระ' }).click({ force: true });
    assert.deepEqual(await page.evaluate(() => game.stock.S.pin.slice(0, 2)), [0, -171]);
    await steps(167, 39);
    await page.evaluate(() => game.exit(true));
    const saved = await page.evaluate(() => { if (!savedWorld.ch.o.includes('biome:sakura')) throw new Error('Missing claim in save'); return savedPos; });
    assert.ok(Math.hypot(saved[0] - 167, saved[1] - 39) < 4);
    await page.locator('#rwWld').waitFor({ state: 'detached' });
    const restored = await page.evaluate(() => enterBiomeTest(savedPos).st());
    assert.equal(restored.biome, 'oak');
    assert.equal(await page.evaluate(() => game.S.m.bg_sakura_wood), 2);
    assert.deepEqual(errors, []);
    console.log(mode + ' OK: regions, harvesting, tree cooldown, chest, fishing, saved position and maps');
  } finally { await browser.close(); server.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
