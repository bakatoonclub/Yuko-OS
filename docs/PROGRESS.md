# PROGRESS — Adaptive Performance & Stability (2026-12-26)

**Branch:** `perf-adaptive-20261226`
**Backup reference:** `backup-2026-12-26-safe`
**Status:** Multiple focused fixes requested — will be done one by one without touching unrelated files

## Clarified Owner Requirements

1. Stop per-device-model optimization → automatic UI/screen adaptation
2. True mute for all sound parts
3. Profile vinyl/disk sound cracking / level issues (-14 LUFS)
4. App menu improvements
5. Device heat via automatic adjustment

## New Focused Fixes Requested (26 ธ.ค.)

### A. Pet / Market / World-Sync
- **Goal:** Purchased/equipped pet ID must be the single source of truth.
- The exact purchased pet model must display consistently across all connected worlds (no reverting to default pet).
- Touch only pet/market/world-sync logic.

### B. Media Upload / Story / Profile Post
- Fix intermittent upload failures.
- Check file size/type validation, upload timeouts, error handling.
- Profile video uploads must reuse the same reliable upload flow.
- Clear error feedback to the user.
- Touch only media upload, story, and profile post logic.

## Approach
- Each fix will be isolated.
- Backup the specific file before modifying.
- Update this PROGRESS.md after each completed change.
- No broad refactors.

## Next Action
Starting analysis of pet sync and media upload paths. Will report findings and apply minimal patches next.

---
*Updated by Grok (Yuko)*