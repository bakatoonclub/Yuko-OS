# PROGRESS — Adaptive Performance & Stability (2026-12-26)

**Branch:** `adaptive-perf-20261226`
**Status:** Adaptive helper ready — integration pending

## Done
- `tools/adaptive_perf_v1.js` created
  - FPS monitoring + auto scale
  - DPR cap at 1.5
  - Pause on document.hidden
  - disposeObject helper
  - webglcontextlost / restored handlers

## Integration Needed (next)
Add this line early in `index.html` (after main renderer setup, before heavy 3D code):

```html
<script src="tools/adaptive_perf_v1.js"></script>
```

Once added, the system will start automatically.

## Next Steps
1. Integrate the script tag into index.html
2. Test FPS / heat / pause behavior
3. Merge to main
4. Proceed to True Mute

---
*Updated by Grok (Yuko)*