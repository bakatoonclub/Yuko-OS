/* mute_global_v1.js — Stronger global mute for RealWorld
   Goal: Make "mute all" actually silence music, BGM, profile vinyl, SFX, game sounds as much as possible.
   Load this after rwMixJs. Call window.rwGlobalMute(true) to force mute everything possible.
*/
(function () {
  if (window.rwGlobalMute) return;
  var forced = false;
  function apply(on) {
    forced = !!on;
    // Force HTML media elements
    try {
      document.querySelectorAll('audio,video').forEach(function (el) {
        if (on) {
          el.__gmPrevMuted = el.muted;
          el.muted = true;
          el.volume = 0;
        } else if (el.__gmPrevMuted != null) {
          el.muted = el.__gmPrevMuted;
        }
      });
    } catch (e) {}
    // Try to silence WebAudio contexts if exposed
    try {
      if (window.rwMix && window.rwMix.mute) {
        ['all','music','gm','fx','clip','voice','talk'].forEach(function (k) {
          window.rwMix.mute(k, on);
        });
      }
    } catch (e) {}
    window.__rwMute = on;
    try { localStorage.setItem('rw_global_mute', on ? '1' : '0'); } catch (e) {}
  }
  window.rwGlobalMute = apply;
  // Auto-restore preference
  try {
    if (localStorage.getItem('rw_global_mute') === '1') setTimeout(function () { apply(true); }, 800);
  } catch (e) {}
  console.log('[mute_global_v1] loaded');
})();
