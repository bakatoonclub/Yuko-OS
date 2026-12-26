# PROGRESS — Adaptive Performance & Stability (2026-12-26)

**Branch:** `perf-adaptive-20261226` (created from main @ ea95d721)
**Backup reference:** `backup-2026-12-26-safe`
**Status:** Analysis complete, ready for minimal targeted patches

## Current Findings (from index.html on main)

- `rwCalmTimer` at ~line 43: timer that yields during scroll/touch. Needs pause when `document.hidden`.
- `rwGfxJs` at ~line 257: graphics level system (0-4 + auto based on model/FPS). Contains device model aggregation and FPS measurement (`frames()` function).
- `rwPackJs` at ~line 377: packing system.
- Performance settings around lines 30800–31900: FPS measurement, shadow, resolution, view distance, GPU name sampling. There is existing adaptive logic but also model-based recommendations and potential hardcoded low-FPS paths.
- No obvious single "27 FPS hard cap" or startup GPU benchmark block found in quick search; likely distributed in gfx/perf modules and world 3D code.
- World 3D related code references `window.__rw3d`, FPS sampling every 6s, crash recovery hints.

## Planned Minimal Changes (next steps)

1. **Adaptive Scaling (replace hard device checks / fixed low FPS)**
   - Add real-time FPS monitor that adjusts resolution scale, shadow quality, and view distance dynamically.
   - Remove or bypass any hardcoded device/model FPS caps if found.

2. **Memory & Context Safety**
   - Cap `devicePixelRatio` / renderer pixel ratio at 1.5–2.0.
   - Ensure dispose of geometries/materials/textures/listeners on scene unload.
   - Add `webglcontextlost` / `webglcontextrestored` handlers with auto-recovery.

3. **Boot & Hidden Tab**
   - Pause `rwCalmTimer` intervals when `document.hidden === true`.
   - Lazy-load or defer `rwGfxJs` / `rwPackJs` until game view is entered (if safe).

## Files to touch (planned)
- `index.html` (targeted patches only around the scripts above)
- Possibly related tools modules if they override renderer settings
- This file (`docs/PROGRESS.md`) after each change

## Next Action
Ready to apply first safe patch for `rwCalmTimer` pause-on-hidden and DPR cap. Confirm or say "continue" to proceed with code changes.

---
*Created by Grok (Yuko) following minimal-change and backup rules.*