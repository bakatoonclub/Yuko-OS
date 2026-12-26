# PROGRESS — Adaptive Performance & Stability (2026-12-26)

**Branch:** `perf-adaptive-20261226`
**Backup reference:** `backup-2026-12-26-safe`
**Status:** Step 1 started

## Completed so far

### Step 1 — Stronger Global Mute (in progress)
- Created `tools/mute_global_v1.js`
- Provides `window.rwGlobalMute(true/false)`
- Forces mute on all `<audio>` / `<video>` elements and calls existing `rwMix.mute` for all categories
- Sets `window.__rwMute` and persists preference
- **How to test:** Include the script in `index.html` (after rwMixJs), then call `rwGlobalMute(true)` from console or a button. Check if profile vinyl, BGM, and other sounds go silent.
- Note: Full integration into the UI mute button still requires a small edit in the main mixer or menu.

## Remaining priority items
1. Fully wire the global mute into the existing mute UI (so one button silences everything)
2. Pet ID single source of truth across worlds
3. Media upload validation + clearer errors (especially profile video)
4. Reduce per-model graphics opt in favor of automatic UI adaptation

## Next
Continue with wiring the mute helper into the UI, then move to pet sync.

---
*Updated by Grok (Yuko)*