# RealWorld v2.425–2.426 — feed and device performance

## Feed and navigation

- Six mobile destinations in order: Feed, Reels, assistant, chat, notifications, own profile. All shortcuts remain reachable in the assistant menu, now a two-column scrollable panel with reduced-motion support. Desktop has a Reels sidebar entry and keeps its assistant panel.
- Compact portrait story cards appear first, scroll horizontally, and reuse the existing story viewer. Groups sort by the newest story. Existing Cloud listeners refresh the top and inline ribbons. Notes remain available alongside stories.
- Posts from the last 24 hours sort strictly newest first, including multiple posts from the same person. Older eligible posts use the existing preference scores and session seed with author diversity. Timeline posts sort by time. Privacy filters are retained.
- Inline story ribbons appear after the fourth post and every ten posts after that, followed by people suggestions. Promotional feed cards no longer interrupt this sequence.
- Portrait single photos crop to 4:5 in feed and timelines; landscape photos retain their natural ratio. The existing image viewer opens the full image on tap. Albums keep their existing layout controls.
- Added a comment action and visible numeric reaction total. Sharing, saved posts, and existing share-history UI remain available. A nested shared-post author name now links to the original profile, and Cloud repost metadata resolves original authors by Firebase UID across devices.
- Reels uses the same post renderer, restricted to visible video posts, with separate DOM IDs to prevent comments affecting another copy of the post. Playback pauses when leaving Reels.

## Analysis of the supplied report

The report contains 14 consented records: 11 high and 3 mid, average RAF FPS 64.8. It does not include per-device scroll jank, video decode drops, or playback stalls, so it cannot establish a measured bottleneck on any named model or In-App browser. Five model names and three launch contexts are unknown. Screen-based iPhone labels are guesses, not model identification. devices/{uid} stores the latest device for an account, so record count is not a deduplicated physical-device count. Older client versions also confound comparisons.

Confirmed code risks: the prior mobile bar had seven children in six columns; old ranking could move newer posts down; direct WebRTC live streaming sends a separate stream per viewer, multiplying host upload; the old quality default did not use measured device or connection conditions. These changes address those code paths without claiming a measured FPS gain.

## Automatic media policy

| Effective tier | Delivery maximum side | Delivery bitrate cap | Live target per peer | Live aggregate video budget | FPS cap |
| --- | --- | --- | --- | --- | --- |
| low | 480px | 700 kbps | 500 kbps | 1 Mbps | 24 |
| mid | 720px | 1.5 Mbps | 1.1 Mbps | 3.3 Mbps | 30 |
| high | 1080px | 3 Mbps | 2 Mbps | 6 Mbps | 30 |

Cloudinary delivery uses H.264/AAC, quality auto good, a bitrate cap, and a bounding box preserving orientation. Actual bitrate can be lower. This controls delivered renditions, not bytes sent during original upload. Originals and upload checkpoints are retained. Untransformed and non-Cloudinary URLs are left untouched by the new delivery helper.

In automatic mode, recognized In-App browsers cap a high device to mid. Save-Data, slow-2g/2g, or an enabled lite state backed by at least three scroll samples select low. Unknown hardware starts at mid. Existing explicit quality choices remain available. Live automatic bitrate also respects active-peer count and the owner config within safe caps; explicit live quality choices retain their chosen bitrate. Aggregate caps cover video only and cannot guarantee real network throughput or include audio/protocol overhead.

The consented device report now embeds a versioned performance snapshot inside the existing allowed `live` map. It reports idle RAF measurement separately from scroll sample count/jank and selected media bitrate. The admin report groups by OS, tier, and launch context with sample sizes and median idle FPS. No extra permission grant or new Firestore rules are required.

## Validation and limits

- Browser checks at 390×844 and 1280×844 cover six-item navigation, strict new-post order, live and inline story rendering, Reels filtering, unique IDs, portrait ratio, comment focus, and assistant opening/bounds.
- Focused policy tests cover tiers, In-App, Save-Data, slow networks, jank evidence, manual choices, source preservation, and mocked Cloud repost import across local-ID spaces.
- Static build succeeds. Lint syntax/duplicate-ID/undefined-call checks pass; missing-ID output is unchanged from main.
- Existing smoke suite was 29/29 before the final performance additions. Final suite result is recorded in the PR.
- Real iOS/Android video delivery, WebRTC bandwidth, actual In-App sessions, and two live Firebase accounts still need device validation. Share history can show recorded in-app destinations and an external-share event; browsers do not reveal which external app a person ultimately chose.
- Bulk role reset and the free multi-layer pet placement studio remain separate unfinished tasks from the previous release.
