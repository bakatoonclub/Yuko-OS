# PROGRESS — Mute & Pet Sync (2026-12-27)

**Branch:** `mute-pet-20261227`
**Status:** Helpers created

## Done
1. **True Mute**
   - Created `tools/mute_auto_v1.js`
   - Strengthens existing `rwMix.mute('all')` to also silence music, gm, fx, voice, and all audio/video elements

2. **Pet Sync**
   - Created `tools/pet_sync_v1.js`
   - Provides single source of truth for active pet ID (`rw_active_pet_id` in localStorage)
   - Exposes `window.rwPetSync.getId()` / `setId()` / `getModel()`

## How to activate
Add these two lines in `index.html` (after rwMixJs and pet modules):

```html
<script src="tools/mute_auto_v1.js"></script>
<script src="tools/pet_sync_v1.js"></script>
```

## Next
- Integrate the script tags (same challenge as adaptive)
- Or test by manually loading the scripts
- Then proceed to Media Upload fixes

---
*Updated by Grok (Yuko)*