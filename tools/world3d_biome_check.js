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
        load: () => ({ v: 2, cls: 'blade', lv: 15, pos }),
        save: s => { window.savedPos = s.pos; }, onExit() {}, room: () => 0, rw: () => 0,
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
      assert.ok(Math.hypot(s.x - x, s.z - z) < 4, 'new area is within movement boundary');
      assert.ok(Number.isFinite(s.y) && s.cells > 0 && s.cells < 30 && s.cells === s.meshes, 'only neighboring cells are present');
      assert.ok(await page.locator('#rwWld .zone b').textContent(), 'region name is announced');
    }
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
    const saved = await page.evaluate(() => savedPos);
    assert.ok(Math.hypot(saved[0] - 167, saved[1] - 39) < 4);
    await page.locator('#rwWld').waitFor({ state: 'detached' });
    const restored = await page.evaluate(() => enterBiomeTest(savedPos).st());
    assert.equal(restored.biome, 'oak');
    assert.deepEqual(errors, []);
    console.log(mode + ' OK: regions, frontier allocation and eviction, map markers, save and reload');
  } finally { await browser.close(); server.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
