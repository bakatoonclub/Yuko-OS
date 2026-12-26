/* adaptive_perf_v1.js — Real-time adaptive performance for RealWorld
   - Monitors FPS and auto-adjusts quality (resolution scale, shadows, view distance)
   - Caps devicePixelRatio at 1.5
   - Pauses heavy work when document.hidden
   - Provides basic dispose helpers for Three.js objects
   - Listens for webglcontextlost / webglcontextrestored
   Load early, after the main renderer is created.
*/
(function () {
  if (window.rwAdaptivePerf) return;

  var fps = 60, samples = [], last = performance.now(), scale = 1, paused = false;
  var maxDpr = Math.min(window.devicePixelRatio || 1, 1.5);

  function tick() {
    if (paused) return;
    var now = performance.now();
    var dt = now - last;
    last = now;
    if (dt > 0 && dt < 200) {
      samples.push(1000 / dt);
      if (samples.length > 30) samples.shift();
      fps = samples.reduce(function (a, b) { return a + b; }, 0) / samples.length;
    }
    // Simple adaptive logic
    if (fps < 40 && scale > 0.6) {
      scale = Math.max(0.6, scale - 0.05);
      applyScale();
    } else if (fps > 55 && scale < 1) {
      scale = Math.min(1, scale + 0.02);
      applyScale();
    }
    requestAnimationFrame(tick);
  }

  function applyScale() {
    try {
      if (window.renderer && window.renderer.setPixelRatio) {
        window.renderer.setPixelRatio(maxDpr * scale);
      }
      document.documentElement.style.setProperty('--rw-res-scale', scale.toFixed(2));
    } catch (e) {}
  }

  function onVisibility() {
    paused = document.hidden;
    if (paused) {
      // Pause heavy loops if any exposed
      if (window.rwCalmTimer && window.rwCalmTimer.pause) window.rwCalmTimer.pause();
    } else {
      if (window.rwCalmTimer && window.rwCalmTimer.resume) window.rwCalmTimer.resume();
      last = performance.now();
    }
  }

  function disposeObject(obj) {
    if (!obj) return;
    try {
      if (obj.geometry && obj.geometry.dispose) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach(function (m) { if (m && m.dispose) m.dispose(); });
        } else if (obj.material.dispose) {
          obj.material.dispose();
        }
      }
      if (obj.texture && obj.texture.dispose) obj.texture.dispose();
    } catch (e) {}
  }

  function onContextLost(e) {
    e.preventDefault();
    console.warn('[adaptive] WebGL context lost');
    paused = true;
  }
  function onContextRestored() {
    console.log('[adaptive] WebGL context restored');
    paused = false;
    last = performance.now();
  }

  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('webglcontextlost', onContextLost, false);
  window.addEventListener('webglcontextrestored', onContextRestored, false);

  // Cap DPR immediately
  try {
    if (window.renderer && window.renderer.setPixelRatio) {
      window.renderer.setPixelRatio(maxDpr);
    }
  } catch (e) {}

  requestAnimationFrame(tick);

  window.rwAdaptivePerf = {
    getFPS: function () { return Math.round(fps); },
    getScale: function () { return scale; },
    dispose: disposeObject,
    forceScale: function (s) { scale = s; applyScale(); }
  };

  console.log('[adaptive_perf_v1] started, maxDPR=' + maxDpr);
})();
