# ส่งต่องานให้ AI ตัวถัดไป (Claude / ChatGPT / Codex / อื่นๆ)

**อ่านไฟล์นี้ไฟล์เดียวก็เริ่มงานต่อได้** โควตาอาจหมดกลางงานเมื่อไรก็ได้ ไฟล์นี้จึงต้องเป็นปัจจุบันเสมอ
เจ้าของ: พี่แบงค์ • ตอบภาษาไทย สั้น ตรงประเด็น • ทดสอบบน iPhone, iPad และคอม • repo นี้เป็น public ห้ามใส่กุญแจหรือข้อมูลส่วนตัว

<!-- WIP:START -->
## 1. กำลังทำอยู่ตอนนี้
ไม่มีงานค้างกลางทาง เริ่มจากคิวในหัวข้อ 3 ได้เลย
<!-- WIP:END -->

## 2. เริ่มงานใน 5 ขั้น
1. `git fetch origin main && git log --oneline -3 origin/main` แล้วดูเลขจริงด้วย `grep -m1 "const APP_VERSION" index.html`
2. อ่านหัวข้อ 1 ด้านบน ถ้ามีงานค้าง ให้ดู branch ที่ระบุและ `git diff origin/main --stat` ก่อนเริ่มแก้อะไรใหม่
3. อ่าน `CLAUDE.md` (กฎเหล็ก ใช้กับ AI ทุกตัว) และ `.claude/skills/yuko-os/SKILL.md` (รสนิยม เครื่องมือ ขั้นตอน)
4. เรื่องที่จะแตะ ให้ `grep` ใน `docs/LESSONS.md` และ `docs/LOCKED.md` ก่อน กันพลาดซ้ำและกันรื้อของที่พี่ชอบ
5. ก่อนลงมือ รัน `python3 tools/dev/wip.py "กำลังทำอะไร" "ไฟล์ที่แตะ" "เหลืออะไร"` เพื่อฝากจุดที่ทำถึง

## 3. คิวงาน
ตารางเต็มพร้อมสถานะอยู่ใน `docs/AI_RELAY.md` (⬜ ยังไม่ทำ • 🟡 ทำบางส่วน • ✅ เสร็จ) ลำดับล่าสุดดูบรรทัดบนสุดของ `docs/NOW.md`

## 4. วิธีแก้โค้ด (พลาดน้อยสุด)
| ขั้น | คำสั่ง |
|---|---|
| ห้ามอ่าน `index.html` ทั้งไฟล์ | `grep -n คำ index.html \| cut -c1-300` แล้ว `sed -n a,bp` |
| โมดูลอยู่ 2 ที่ | `tools/*_v1.js` ต้องตรงกับที่ฝังใน `index.html` ใช้ `tools/dev/mod.py` แก้พร้อมกันทั้งคู่ (หยุดเองถ้าหาจุดแก้ไม่เจอ 1 จุดพอดี) |
| ตรวจโค้ด | `python3 tools/lint.py index.html` ต้องได้ `UNDEFINED_CALLS: []` และ `NODE_CHECK: OK` • `python3 tools/check_ids.py` ต้องได้ `ID_COLLISIONS: []` |
| ตรวจหน้าจอ | `NODE_PATH=$(npm root -g) node tools/<ชื่อ>_check.js phone` แล้ว `ipad` และ `desk` • ทุกครั้งรัน `tools/smoke_test.js`, `tools/textfit_check.js`, `tools/scrolllock_check.js` |
| ออกเวอร์ชัน | เขียน `r.json` แล้ว `python3 tools/dev/rel.py r.json <เวลาไทย>` (เพิ่มเลขรุ่น ประวัติ NOW STATUS และรายงานในหัวข้อ 6 ให้เอง) |
| ส่งขึ้น main | `bash tools/dev/ship.sh "หัวข้อ" "รายละเอียด"` • พี่อนุญาตให้รวมเข้า main ได้เมื่อทดสอบผ่าน |
| กฎ Firestore | AI วางเองไม่ได้ แก้ `firestore.rules` + ทดสอบ `tools/rules_test_loyalty.js` แล้วส่งไฟล์ให้พี่วาง |

## 5. ก่อนหยุดทุกครั้ง (หรือทุกครั้งที่งานใหญ่คืบไปหนึ่งส่วน)
- `python3 tools/dev/wip.py "..." "..." "..."` จะเขียนหัวข้อ 1 แล้ว commit + push ให้ ทำบ่อยๆ เพราะไม่รู้ว่าโควตาจะหมดเมื่อไร
- พลาดอะไรมา เพิ่ม 1 บรรทัดใน `docs/LESSONS.md` (อาการ → สาเหตุ → ทางที่ถูก)
- บอกตามจริงว่าอะไรทดสอบแล้ว อะไรยัง และอะไรยังไม่ได้ลองบนเครื่องจริง

### แม่แบบข้อความสำหรับวางให้ ChatGPT / Codex
```
ทำงานต่อใน repo bakatoonclub/yuko-os อ่าน docs/HANDOFF.md ก่อน แล้วทำตามหัวข้อ 2
งานรอบนี้: <บอกงาน หรือ "ทำหัวข้อ 1 ที่ค้างต่อให้จบ">
จบแล้วอัปเดตหัวข้อ 1 และ 6 ของ docs/HANDOFF.md พร้อมบอกว่าทดสอบอะไรไปแล้วบ้าง
```

## 6. รายงานการแก้ (ล่าสุดอยู่บน เก็บ 40 รุ่น • เก่ากว่านี้ดู `docs/STATUS.md`)
| รุ่น | วันเวลา (ไทย) | แก้อะไร | ไฟล์ที่แตะ |
|---|---|---|---|
<!-- LOG -->
| 2.652 | 2026-12-24 03:31 | แก้ของที่ซื้อหาย เควสต์หาย และจานบินหายวับ | bgm, bgm_v1, game, net, share, sky, wdmerge_v1, world_v1 |
| 2.651 | 2026-12-24 03:23 | แก้เพลงโปรไฟล์และเสียงน้องเงียบบนบางเครื่อง | bgm, game, profilesong_v1, soundmix_v1 |
| 2.650 | 2026-12-24 03:18 | แก้เสียงหายบน iPhone สกิลธาตุ 4 ธาตุ และจอเตี้ยเล่นสบายขึ้น | blackbox_v1, chip, combat, elem, game, hud, profilesong_v1, tame, voice |
| 2.649 | 2026-12-24 02:56 | ป้ายชื่อแคปซูลมีออร่า แท่งเสียงเด้งตามที่พูดจริง | delete-video, game, net, tags, voice |
| 2.648 | 2026-12-24 02:50 | เพลงและเสียงบรรยากาศในต่างโลก เปลี่ยนตามสถานที่ อารมณ์ และเวลา | adminhub_v1, bgm, bgm_v1, copy_test.mjs, delete-video, game, land, world_v1, worldchat_v1 |
| 2.647 | 2026-12-24 02:40 | มอนสเตอร์และบอสตรงกันทุกเครื่อง ปาร์ตี้ได้ EXP ด้วยกัน | delete-video, game, net, share, tame |
| 2.646 | 2026-12-24 02:34 | PVP กันเกรียน แก้ทำอาหารเด้ง ชวนปาร์ตี้จากตัวผู้เล่น ไม่ทะลุสิ่งของ | chars, chip, combat, delete-video, dock, game, icons.py, land, net, pick, pvp, roster |
| 2.645 | 2026-12-24 02:21 | ท่าย่อ หมอบ นั่ง อัปเดตแล้วกลับที่เดิม ย้ายเมนูได้พร้อมพรีเซ็ต | chars, delete-video, dock, game, hud, net, world_v1 |
| 2.644 | 2026-12-24 02:13 | เกมลื่นขึ้น หน้าจอแนวนอนใหม่ย่อย้ายได้ ชาวเมืองพูดตามระยะจริง | blackbox_v1, combat, dock, game, hud, icons.py, life, roster, ui, voice, w3vox_v1, world_v1 |
| 2.643 | 2026-12-24 01:56 | ไมค์ในเกมมีทางสำรองผ่านเซิร์ฟเวอร์ เสียงรอบทิศ และแก้ภารกิจยอดเขา | delete-video, game, net, quest, voice |
| 2.642 | 2026-12-24 01:48 | แก้อัดแล้วเงียบบนมือถือ ต่อออดิโออินเตอร์เฟส กล่องดำไม่เด้งซ้ำ | blackbox_v1, copy_test.mjs, delete-video, realtake_v1, vrack_v1 |
| 2.641 | 2026-12-24 00:29 | RW Phantom แชนเนลสตริป + มิเตอร์เข็มอนาล็อก | delete-video, realtake_v1, vrack_v1 |
| 2.640 | 2026-12-24 00:20 | RealTake Studio Pro โปรแกรมอัดและมิกซ์เสียงในแอป | drawer_v1, lint.py, realtake_v1, sidemenu_v1, studio_v1, vrack_v1 |
| 2.639 | 2026-12-24 00:02 | ปลั๊กอินชุด RealWorld Audio รีเวิร์บ 9 แบบ พรีเซ็ตแยกทุกปลั๊กอิน | vrack_v1 |
| 2.638 | 2026-12-23 23:58 | อีคิวลากด้วยมือ มีไดนามิก พรีเซ็ตแบ่งกันใช้ ดาวน์โหลดเสียงคุณภาพเต็ม | copy_test.mjs, delete-video, petvoice_v1, voicedraft_v1, vrack_v1 |
| 2.637 | 2026-12-23 23:44 | ปลั๊กอินแต่งเสียงพากย์ 9 ตัว รีเวิร์บ ดีเลย์ และพรีเซ็ตของตัวเอง | petvoice_v1, vrack_v1 |
| 2.636 | 2026-12-23 23:36 | แก้อัดเสียงบน iPhone ไม่มีเสียง เสียงตัวละครในเกมดังเท่ากัน | petvoice_v1, w3vox_v1, world_v1 |
| 2.635 | 2026-12-23 23:30 | เกมลื่นขึ้นบน Android ปุ่มพอดีจอ จัดปุ่มเองได้ ภาพไม่เบลอ | adminhub_v1, blackbox_v1, combat, copy_test.mjs, delete-video, game, hud, land, newmember_v1, world_v1, worldchat_v1 |
| 2.634 | 2026-12-23 23:02 | เกมลื่นขึ้น เครื่องเย็นลง ตกปลาใหม่ แก้ฟองแชต | chip, coach, game, icons.py, land, life, memesound_v1, quest, scrolllock_v1, stickers_v1, ui, world_v1 |
| 2.633 | 2026-12-23 22:43 | ลูกกลิ้งเมาส์ใช้ได้ทุกแถบ โลโก้แก้วแจกของ น้องป่วยเข้าโลกได้ | activity_v1, apply_v1, combat, delete-video, early_v1, feedfx_v1, game, hscroll_v1, logotoy_v1, social4_v1, ui, world_v1 |
| 2.632 | 2026-12-23 22:23 | หน้าจอเกมใหม่ กดปุ่มติดทุกครั้ง เลือกเสียงน้องได้จริง | chat, chlog_v1, combat, delete-video, early_v1, fsrest_v1, game, icons.py, land, life, net, petnav_v1, petvoice_v1, place, quotaorb_v1, quotastat_v1, roster, sheetfx_v1, ui, verify_v1, voice, works_v1, world_v1 |
| 2.631 | 21:36 | เจอเพื่อนในโลกผจญภัยแล้ว และสตอรี่ขึ้นทันที | copy_test.mjs, delete-video, game, market_test.mjs, net, roster |
| 2.630 | 21:28 | เห็นเพื่อนในโลกผจญภัย และงานพากย์ไม่หาย | net, petvoice_v1, roster, voicedraft_v1, voicedrop_v1 |
| 2.629 | 21:13 | ปุ่มปรับเสียง บอสดุขึ้น และแก้เควสต์ที่นับไม่ขึ้น | adminhub_v1, boss, chars, coin_v1, combat, delete-video, dungeon, game, give_v1, icons.py, items, life, notesong_v1, pettalk_v1, petvoice_v1, player_v1, profilesong_v1, quest, sidemenu_v1, smoke_test, soundfocus_v1, soundmix_v1, voice, voicedrop_v1, w3vox_v1, works_v1, worldchat_v1, yukonav_v1 |
| 2.628 | 2026-12-23 19:28 | แก้ปุ่มพากย์กดไม่ได้ เสียงไอเท็ม ไมค์ใกล้ตัว และโลกผจญภัยชุดใหญ่ | accounts_v1, arena_v3, chars, chat, combat, delete-video, deskdrop_v1, deskkeys_v1, deskshell_v1, early_v1, game, gear, icons.py, items, land, life, market_test.mjs, more, music_v1, net, party, petmarket_v1, petvoice_v1, pftabs_v1, place, quest, roster, sky, stats_v1, tame, voice, voicedrop_v1, world3d_perf, world_v1, worldchat_v1 |
| 2.627 | 2026-12-23 17:59 | โลกผจญภัยลื่นขึ้นตอนคนเยอะ เมาส์หันได้เลย | aireport_v1, game, land, net, world3d_perf, world_v1 |
| 2.626 | 2026-12-23 17:52 | แบนเนอร์แจ้งเตือนไม่เด้งซ้ำ กดแล้วไปโพสต์ต้นทาง | osnotif_v1 |
| 2.625 | 2026-12-23 17:47 | แชตโลกสดผ่าน Worker ลดโควตา แก้กระดิ่งตอนปิด จำกัดขนาดไฟล์ | bell_v1, bump_v1, delete-video, filecap_v1, menufx_v1, pack_v1, worldchat_v1 |
| 2.624 | 2026-12-23 17:35 | แก้ตัวการทำหน้าเว็บสะดุดทุกเครื่อง สลับบัญชีได้ กระดิ่งแจ้งเตือนบนคอม เมนูเดียวกันทุกจอ และไม่ต้องเข้าสู่ระบบซ้ำ | accounts_v1, bell_v1, credits_v1, deskshell_v1, glass_v1, jank_desk, sidemenu_v1, worldchat_v1 |
| 2.623 | 2026-12-23 17:10 | ชวนเพื่อนได้รางวัลจริงอัตโนมัติ แจ้งเตือนคนแชร์ลิงก์ ยศในแชตโลกแตะดูการ์ดได้ และแก้หน้าตั้งชื่อน้องบังตอนสมัคร | refer_v1, rxglass_v1, social4_v1, worldchat_v1 |
| 2.622 | 2026-12-23 16:58 | แก้เมาส์หายและโลกผจญภัยกระตุกบนคอม ฟีดเลื่อนลื่นขึ้น iPad ดูโพสต์พอดีจอและล็อกทีละการ์ด ปุ่มชวนเพื่อนใหม่ | adminhub_v1, apply_v1, drawer_v1, game, gfxui_v1, musicman_v1, perf_desk, pethub_v1, phototalk_v1, polish_v1, profilesong_v1, scrollcalm_v1, tabfeed_v1, uistate_v1, webkit_run, world_v1 |
| 2.621 | 2026-12-23 16:34 | โลกผจญภัยยกเครื่อง: สร้างตัวละคร สายอาชีพ เควสต์ ดันเจี้ยน ทีมน้อง ปาร์ตี้ออนไลน์ เล่นบนคอมด้วยคีย์บอร์ดและเมาส์ และแก้หน้าคอมกระตุก | cast, chars, chip, combat, create, delete-video, deskshell_v1, drawer_v1, dungeon, events_v1, game, gate_v1, glass_v1, icons.py, items, land, life, login_v1, net, party, perf_desk, perf_desk2, pethub_v1, petvoice_v1, place, player_v1, pullguard_v1, quest, sidemenu_v1, soundfocus_v1, storystudio_v1, uistate_v1, w3cast_v1, w3vox_v1, world_v1, worldchat_v1 |
| 2.620 | 2026-12-23 15:39 | ย่อเมนูโลกผจญภัย เพิ่มปุ่มกราฟิก และแตะแจ้งเตือนเพื่อตอบคอมเมนต์ | comments_v1, deskfit_v1, game, gate_v1, gfx_v1, gfxui_v1, notice_v1, pack_v1, pettalk_v1, petvoice_v1, quota_v1, quotaorb_v1, world_v1 |
| 2.619 | 2026-12-23 15:23 | ปรับสัดส่วนและขนาดเมนูโลกผจญภัยบนมือถือและแท็บเล็ต | deskfit_v1, gate_v1, world_v1 |
| 2.618 | 2026-12-23 15:20 | เตือนโควตาเฉพาะช่วงสำคัญ ลดการโหลดซ้ำ และแก้ส่งคอมเมนต์ใต้โพสต์ | pack_v1, pettalk_v1, petvoice_v1, quota_v1, quotaorb_v1 |
| 2.617 | 2026-12-23 14:57 | เข้าโลกผจญภัยบน Android ด้วยกราฟิกเบาลง และเลือกฉากเดินเล่น 2 มิติได้ | gate_v1, world_v1 |
| 2.615 | 2026-12-23 14:30 | ตัวหนังสือพอดีจอบน Android ที่เปิดโหมดเว็บเดสก์ท็อป | chars, deskfit_v1, land, loadguard_v1, w3cast_v1 |
| 2.614 | 2026-12-23 14:16 | แก้ติ๊กถูกและยศที่หายหรือไม่ขึ้น | bump_v1, copy_test.mjs, delete-video, verify_v1 |
| 2.613 | 2026-12-23 14:08 | แพ็กเสียงของนักพากย์ หน้าผลงาน และสมัครร่วมทีม | apply_v1, approve_v1, creator_v1, glass_v1, pethub_v1, pettalk_v1, petvoice_v1, rules_test_loyalty, works_v1 |
| 2.612 | 2026-12-23 13:53 | หน้าโหลดใหม่ การ์ดออร่า ล็อกฉากหลัง จับน้องลื่น ประตูโลก แก้อีเมลยืนยันไม่ถูกส่งตอนโควตาเต็ม | vermail_v1, arena_v3, aura_v1, coin_v1, creator_v1, dodge_v1, drawer_v1, gate_v1, gfxui_v1, glass_v1, loadguard_v1, lyrics_v1, newmember_v1, petbell_v1, petfling_v1, petforge_v1, pethub_v1, petpow_v1, pettalk_v1, profilesong_v1, scrolllock_v1, sidemenu_v1, supporter_v1, team_v1, thaiwrap_v1 |
