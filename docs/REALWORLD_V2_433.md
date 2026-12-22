# RealWorld v2.433 — partial release

User authorized merging completed work first because quota is nearly exhausted. Google is the only exposed login/signup provider. Google first-account profile onboarding remains available; unready password, local passkey, phone and social choices are hidden. Password/SMS adapters remain prepared but are not advertised or claimed production-ready.

Completed: responsive chronological feed with portrait stories and mixed older content; six mobile navigation items; adaptive media bitrate/device reporting; Firebase-first account credential operations; public/admin release notes; recipient-only mention cards and compact update notices; checked-in Tailwind CSS replacing runtime compilation. See REALWORLD_V2_426.md for feed and device details.

Verification: feed tests at 390px and 1280px, media policy tests, mocked credential and SMS tests passed. Real Firebase Auth/Firestore emulator signup, username reservation, recovery and password update passed before the final Google-only UI gate. Production phone/SMS was not exercised. Static build and JavaScript syntax pass. Lint retains the same 17 missing dynamic/stale IDs as the baseline; duplicate IDs and undefined calls are empty. The full legacy smoke run crashed Chromium at its QR reload stage and is not recorded as passing.

Phone-related emailOk rule update is included as source but is not published to Firebase. Existing Google release and owner-only config writes use already deployed rules. Do not enable Phone until billing, SMS regions, reCAPTCHA, provider settings and integration tests are complete.

## Pending — not released

- Official music catalogue upload and selection for posts/stories/notes: draft implementation saved in Cloud scratch, not verified or merged. Owner-only config storage draft, no production tracks created.
- Modern inline video controls, metadata/embeds for YouTube/Facebook and DM acknowledgement changes: preserved draft, unverified.
- Edit posts including replacing photos/videos; official staff directory and delegated music permissions.
- Full privacy/PDPA/legal wording review; no legal compliance certification.
- Actual owner-authorized bulk role reset has not been run against production.
- Pet layered free-placement studio remains design scope.

Drafts are preserved in `/workspace/scratch/wip-v2432-2433/` and `/workspace/scratch/media-wip-index-v2.432.html`. A downloadable source/Git backup is saved in `/workspace`. Cloud Linux cannot directly write to the user's Windows `D:\\#Codex\RealWorld_app`; download the archive there.
