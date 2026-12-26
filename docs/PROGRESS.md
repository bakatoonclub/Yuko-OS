# PROGRESS — Adaptive Performance & Stability (2026-12-26)

**Branch:** `perf-adaptive-20261226`
**Backup reference:** `backup-2026-12-26-safe`
**Status:** Analysis in progress — isolated fixes starting

## Work Items

### 1. Pet / Market / World-Sync (Single Source of Truth)
- Purchased/equipped pet ID must be stored as the canonical value.
- Exact purchased pet model must appear consistently in all connected worlds (no fallback to default).
- Relevant files identified: `tools/pet_module.js`, `tools/petmarket_v1.js`, and world-related modules.
- Next: Locate where active pet is read/written and enforce one source of truth.

### 2. Media Upload / Story / Profile Post
- Intermittent upload failures.
- Need stronger file size/type validation, timeout handling, and clear error messages.
- Profile video uploads should use the same reliable path as other media.
- Relevant: media policy, post/story upload flows.

### 3. Earlier Items (still open)
- True global mute
- Reduce per-model graphics optimization in favor of automatic UI adaptation
- Profile vinyl sound level/cracking

## Approach
- Only modify the specific logic required.
- Backup individual files before changes.
- Update this file after each completed patch.

## Next Action
Proceeding with pet ID single-source-of-truth investigation and minimal patch preparation.

---
*Updated by Grok (Yuko) — started implementation phase*