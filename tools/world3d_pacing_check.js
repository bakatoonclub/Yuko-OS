// Deterministic requestAnimationFrame schedules for common device refresh rates.
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

(async () => {
  const { framePacer, frameLimit } = await import(pathToFileURL(path.join(__dirname, 'world3d/pacing.js')).href);
  for (const hz of [60, 90, 120, 144]) {
    for (const fps of [24, 30, 40, 60]) {
      const pacer = framePacer();
      const frames = [];
      const ticks = hz * 8;
      for (let i = 0; i < ticks; i++) {
        const now = i * 1000 / hz;
        if (pacer.ready(now, fps)) frames.push(now);
      }
      assert.ok(Math.abs(frames.length / 8 - fps) < .3, hz + 'Hz → ' + fps + ' FPS got ' + frames.length / 8);
      for (let i = 1; i < frames.length; i++) {
        assert.ok(frames[i] - frames[i - 1] <= 1000 / fps + 1000 / hz + 1);
      }
    }
  }
  const p = framePacer();
  assert.equal(p.ready(0, 30), true);
  assert.equal(p.ready(17, 30), false);
  assert.equal(p.ready(400, 30), true);
  assert.equal(p.ready(416, 30), false, 'no burst of frames after returning from background');
  p.reset();
  assert.equal(p.ready(416, 30), true);
  assert.equal(frameLimit(30, 60, 40, 24), 24);
  assert.equal(frameLimit(0, 30, 30, 0), 30);
  assert.equal(frameLimit(0, 0, 0, 0), Infinity);
  console.log('PASS 16 refresh/limit schedules, resume, thermal override');
})().catch(error => { console.error(error); process.exitCode = 1; });
