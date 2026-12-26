/* mute_auto_v1.js — Automatically strengthen global mute
   Loads after rwMix and forces mute categories when user mutes "all".
   Also silences profile vinyl / BGM more aggressively.
*/
(function () {
  if (window.rwMuteAuto) return;
  function strengthen() {
    if (!window.rwMix) return setTimeout(strengthen, 500);
    var origMute = window.rwMix.mute;
    window.rwMix.mute = function (k, v) {
      origMute.call(this, k, v);
      if (k === 'all' && v) {
        // Force extra silence
        ['music','gm','fx','clip','voice','talk'].forEach(function (cat) {
          try { origMute.call(window.rwMix, cat, true); } catch (e) {}
        });
        window.__rwMute = true;
        document.querySelectorAll('audio,video').forEach(function (el) {
          try { el.muted = true; el.volume = 0; } catch (e) {}
        });
      }
    };
    console.log('[mute_auto_v1] strengthened');
  }
  strengthen();
  window.rwMuteAuto = true;
})();
