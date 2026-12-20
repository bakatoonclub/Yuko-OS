"""v2.165.0 ปรับ UI การ์ดโพสต์ให้นุ่ม เป็นมิตร: มุมมน รูป/คลิปโค้งมน เงานุ่ม ปุ่มทรงเม็ดยา"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.164.0';", "const APP_VERSION = '2.165.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.165.0', date: '2026-12-20', pub: ['ปรับหน้าตาโพสต์ให้สวยและเป็นมิตรขึ้น: การ์ดมุมมน เงานุ่ม รูป/คลิปโค้งมนไม่เป็นกล่องแข็ง ปุ่มกลมมน อ่านง่ายขึ้น'], items: ['CSS ชั้นใหม่ครอบ #feedPostsList/#pfTimelinePosts/#mpPostsList article[data-pid] (ไม่แตะ HTML/ตรรกะ)', 'โหมดเครื่องสเปกต่ำ (yuko-android-lite/low-spec) ตัดเงา/เบลอเพื่อความลื่น'] },\n")
rep("""    /* v2.131.0 สื่อแนวตั้ง = การ์ดคู่ */""", """    /* v2.165.0 โพสต์นุ่ม เป็นมิตร */
    #feedPostsList article[data-pid], #pfTimelinePosts article[data-pid], #mpPostsList article[data-pid] {
      border-radius: 26px; padding: 15px 15px 12px; border: 1px solid rgba(148, 163, 184, .14);
      background: linear-gradient(165deg, rgba(25, 36, 58, .94), rgba(14, 21, 37, .96));
      box-shadow: 0 14px 30px -18px rgba(2, 6, 23, .85), inset 0 1px 0 rgba(255, 255, 255, .05);
    }
    #feedPostsList article[data-pid] > p, #pfTimelinePosts article[data-pid] > p, #mpPostsList article[data-pid] > p { font-size: .95rem; line-height: 1.7; color: #e6eef9; letter-spacing: .005em; }
    article[data-pid] img[alt="avatar"] { width: 42px; height: 42px; border: 2px solid rgba(15, 23, 42, .9); box-shadow: 0 0 0 2px rgba(56, 189, 248, .55), 0 0 0 6px rgba(56, 189, 248, .10); }
    article[data-pid] .y-media1 { border: 0; border-radius: 22px; background: linear-gradient(160deg, #0d1527, #111c33); box-shadow: 0 12px 26px -16px rgba(0, 0, 0, .85); overflow: hidden; }
    article[data-pid] .y-media1 img, article[data-pid] .y-media1 video { border-radius: 22px; max-height: 72vh; }
    article[data-pid] .y-media1.y-portrait { background: transparent; box-shadow: none; }
    article[data-pid] .y-media1.y-portrait img, article[data-pid] .y-media1.y-portrait video { box-shadow: 0 12px 26px -14px rgba(0, 0, 0, .85); }
    article[data-pid] .grid.grid-cols-2.gap-1 { gap: 5px; border-radius: 22px; overflow: hidden; background: transparent; }
    article[data-pid] .grid.grid-cols-2.gap-1 img { border-radius: 14px; }
    article[data-pid] button.rounded-lg, article[data-pid] button.rounded-full, article[data-pid] .flex-wrap > button { border-radius: 999px; padding-left: 12px; padding-right: 12px; transition: transform .15s ease, background-color .15s ease; }
    article[data-pid] button:active { transform: scale(.95); }
    article[data-pid] .border-t { border-color: rgba(148, 163, 184, .10); }
    article[data-pid] input[type="text"], article[data-pid] textarea { border-radius: 18px; }
    html.yuko-android-lite article[data-pid], html.yuko-low-spec article[data-pid] { box-shadow: none !important; }
    html.yuko-android-lite article[data-pid] .y-media1, html.yuko-low-spec article[data-pid] .y-media1 { box-shadow: none; }
    /* v2.131.0 สื่อแนวตั้ง = การ์ดคู่ */""")
open(path, 'w', encoding='utf-8').write(s)
