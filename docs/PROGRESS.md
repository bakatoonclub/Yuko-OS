# PROGRESS — Adaptive Performance & Stability (2026-12-26)

**Branch:** `perf-adaptive-20261226` (created from main @ ea95d721)
**Backup reference:** `backup-2026-12-26-safe`
**Status:** Requirements clarified by owner — shifting focus

## Clarified Owner Requirements (26 ธ.ค. 2026)

1. **Stop per-device-model optimization**
   - Do NOT spend time optimizing graphics/performance based on individual device models (e.g. Infinix, specific GPU).
   - Prefer automatic real-time adaptation of screen, UI, and interface positioning instead.

2. **True mute for all sound**
   - Current mute does not fully silence everything.
   - Need a reliable way to mute **all** audio parts (music, BGM, profile vinyl, effects, voice, game, etc.) completely.

3. **Profile music / vinyl disk issues**
   - Sound on profile page vinyl/disk sometimes cracks or is not realistic.
   - Especially at standard volume level or -14 LUFS.

4. **App menu improvements**
   - Improve the application menu (details to be specified further if needed).

5. **Device heat & automatic UI**
   - Address hot device problems via automatic adjustment rather than model-specific tuning.

## Existing Relevant Code (from index.html)

- Sound mixer system (`rwMix`) around line ~167 with categories: all, music, gm, fx, clip, voice, talk.
- `__rwMute` flag and localStorage-based mute checks exist.
- Graphics system (`rwGfxJs`) currently does model-based recommendations + FPS measurement.
- Profile music / BGM related code exists in later sections and tools (bgm_v1.js, profilesong, etc.).

## Updated Next Steps

1. Make mute truly global and complete (highest priority per latest message).
2. Reduce or bypass model-specific graphics recommendations in favor of automatic UI/screen adaptation.
3. Investigate and fix profile vinyl audio cracking / level issues.
4. Minor menu polish if clear targets are provided.

## Next Action
Ready to start with the **true mute** system. Confirm to proceed with code changes on this branch, or provide more details on which menus/sounds are not muting.

---
*Updated by Grok (Yuko)*