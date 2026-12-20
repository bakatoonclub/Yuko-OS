p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
# more items
rep("          { id: 'f_cake', ic: '🍰', n: 'เค้กสตรอว์เบอร์รี', p: 40, d: 'อิ่ม +20 • อารมณ์ +20', f: 20, m: 20 }\n        ],",
"""          { id: 'f_cake', ic: '🍰', n: 'เค้กสตรอว์เบอร์รี', p: 40, d: 'อิ่ม +20 • อารมณ์ +20', f: 20, m: 20 },
          { id: 'f_fish', ic: '🐟', n: 'ปลาย่างหอมๆ', p: 18, d: 'อิ่ม +32 • อารมณ์ +4', f: 32, m: 4 },
          { id: 'f_sushi', ic: '🍣', n: 'ซูชิแซลมอน', p: 32, d: 'อิ่ม +38 • อารมณ์ +10', f: 38, m: 10 },
          { id: 'f_fruit', ic: '🍎', n: 'ผลไม้สดชื่น', p: 8, d: 'อิ่ม +15 • สุขภาพ +3', f: 15, m: 2, h: 3 },
          { id: 'f_ice', ic: '🍦', n: 'ไอศกรีมเย็นๆ', p: 22, d: 'อิ่ม +10 • อารมณ์ +18', f: 10, m: 18 },
          { id: 'f_feast', ic: '🍱', n: 'เบนโตะจัดเต็ม', p: 55, d: 'อิ่ม +65 • อารมณ์ +10', f: 65, m: 10 }
        ],
        treat: [
          { id: 'y_catlick', ic: '🐱', n: 'ขนมแมวเลีย', p: 12, d: 'ปลอบน้องซน • อารมณ์ +10 • สนิท +1', f: 3, m: 10, b: 1 },
          { id: 'y_bone', ic: '🦴', n: 'ขนมกระดูกแทะ', p: 12, d: 'ปลอบน้องซน • อารมณ์ +10 • สนิท +1', f: 3, m: 10, b: 1 },
          { id: 'y_carrot', ic: '🥕', n: 'แครอทกรุบกรอบ', p: 10, d: 'ปลอบน้องซน • อารมณ์ +8 • สนิท +1', f: 4, m: 8, b: 1 },
          { id: 'y_cookie', ic: '🍪', n: 'คุกกี้ช็อกโกแลต', p: 14, d: 'ปลอบน้องซน • อารมณ์ +12 • สนิท +1', f: 3, m: 12, b: 1 },
          { id: 'y_candy', ic: '🍬', n: 'ลูกอมหลากรส', p: 9, d: 'ปลอบน้องซน • อารมณ์ +7 • สนิท +1', f: 1, m: 7, b: 1 },
          { id: 'y_star', ic: '⭐', n: 'ขนมดาวเรืองแสง', p: 20, d: 'ปลอบน้องซน • อารมณ์ +18 • สนิท +2', f: 2, m: 18, b: 2 }
        ],""")
rep("          { id: 'm_super', ic: '🧪', n: 'ยาวิเศษ', p: 60, d: 'สุขภาพ +60 • อารมณ์ +10 • หายป่วย', h: 60, m: 10 }\n","          { id: 'm_super', ic: '🧪', n: 'ยาวิเศษ', p: 60, d: 'สุขภาพ +60 • อารมณ์ +10 • หายป่วย', h: 60, m: 10 },\n          { id: 'm_vit', ic: '🍊', n: 'วิตามินบำรุง', p: 14, d: 'สุขภาพ +12 • อารมณ์ +3', h: 12, m: 3 },\n          { id: 'm_tonic', ic: '🍵', n: 'ชาสมุนไพร', p: 35, d: 'สุขภาพ +40 • หายป่วย', h: 40, m: 0 }\n")
rep("          { id: 't_doll', ic: '🧸', n: 'ตุ๊กตาหมีนุ่ม', p: 40, d: 'อารมณ์ +25 • สนิท +2', m: 25, b: 2 }\n","""          { id: 't_doll', ic: '🧸', n: 'ตุ๊กตาหมีนุ่ม', p: 40, d: 'อารมณ์ +25 • สนิท +2', m: 25, b: 2 },
          { id: 't_bell', ic: '🔔', n: 'กระดิ่งกรุ๊งกริ๊ง', p: 8, d: 'อารมณ์ +8', m: 8, b: 0 },
          { id: 't_rope', ic: '🪢', n: 'เชือกดึงเล่น', p: 12, d: 'อารมณ์ +12 • สนิท +1', m: 12, b: 1 },
          { id: 't_mouse', ic: '🐭', n: 'หนูกลไกวิ่งได้', p: 22, d: 'อารมณ์ +18 • สนิท +1', m: 18, b: 1 },
          { id: 't_bubble', ic: '🫧', n: 'ฟองสบู่ล่องหน', p: 18, d: 'อารมณ์ +16 • สนิท +1', m: 16, b: 1 },
          { id: 't_laser', ic: '🔦', n: 'ไฟฉายไล่แสง', p: 28, d: 'อารมณ์ +22 • สนิท +2', m: 22, b: 2 },
          { id: 't_kite', ic: '🪁', n: 'ว่าวลอยฟ้า', p: 35, d: 'อารมณ์ +26 • สนิท +2', m: 26, b: 2 },
          { id: 't_puzzle', ic: '🧩', n: 'ปริศนาฝึกสมอง', p: 45, d: 'อารมณ์ +28 • สนิท +3', m: 28, b: 3 }
""")
rep("function mkInit() { S.eq = S.eq || {};","function mkInit() { if (!S.fav) { const fl = MK.food.concat(MK.treat), tl = MK.toy; S.fav = { f: fl[Math.floor(Math.random() * fl.length)].id, t: tl[Math.floor(Math.random() * tl.length)].id }; } S.eq = S.eq || {};")
rep("          sec('🍽️ อาหาร', MK.food); sec('💊 ยา', MK.med); sec('🧸 ของเล่น', MK.toy);","          const fv = MK_ALL[S.fav.f], tv = MK_ALL[S.fav.t]; h += '<div class=\"mkn\" style=\"margin:8px 0 0\">' + (S.naughty ? '😼 น้องกำลังซน ไม่ยอมฟัง — ให้ขนมปลอบนะ! ' : '') + '❤️ ของโปรดของน้อง: ' + fv.ic + ' ' + fv.n + ' • ' + tv.ic + ' ' + tv.n + ' (ให้แล้วดีใจเป็นสองเท่า)</div>';\n          sec('🍽️ อาหาร', MK.food); sec('🍬 ขนมปลอบน้อง', MK.treat); sec('💊 ยา', MK.med); sec('🧸 ของเล่น', MK.toy);")
rep("const cons = it.g === 'food' || it.g === 'med' || it.g === 'toy';","const cons = it.g === 'food' || it.g === 'treat' || it.g === 'med' || it.g === 'toy';")
rep("window.rwPetStats = function","const FAVM = function (id) { return !!(S.fav && (S.fav.f === id || S.fav.t === id)); };\n      window.rwPetStats = function")
# use: favorites double, treat clears naughty
rep("        if (it.g === 'food') { if (S.food >= 95) { bubble('อิ่มแล้วๆ 🥹', 2200); return; } S.food = clamp(S.food + it.f); S.mood = clamp(S.mood + it.m); addBond(0.5); transient = 'eat'; transientT = Date.now() + 2800; }",
"        const fav = FAVM(id) ? 2 : 1; const wasN = S.naughty;\n        if (it.g === 'treat') { S.food = clamp(S.food + it.f); S.mood = clamp(S.mood + it.m * fav); addBond(it.b * fav); S.naughty = false; transient = 'eat'; transientT = Date.now() + 2800; }\n        else if (it.g === 'food') { if (S.naughty && !fav - 1) { bubble('ไม่เอาาา~ อยากกินขนม 😼', 2400); return; } if (S.food >= 95) { bubble('อิ่มแล้วๆ 🥹', 2200); return; } S.food = clamp(S.food + it.f); S.mood = clamp(S.mood + it.m * fav); if (it.h) S.health = clamp(S.health + it.h); addBond(0.5 * fav); if (fav === 2) S.naughty = false; transient = 'eat'; transientT = Date.now() + 2800; }")
rep("else if (it.g === 'toy') { if (S.sick) { toast('น้องไม่สบาย พักก่อนนะ'); return; } S.mood = clamp(S.mood + it.m); addBond(it.b);","else if (it.g === 'toy') { if (S.sick) { toast('น้องไม่สบาย พักก่อนนะ'); return; } if (S.naughty && fav === 1) { bubble('ไม่เล่นนน ซนอยู่~ 😾', 2400); return; } S.mood = clamp(S.mood + it.m * fav); addBond(it.b * fav); if (fav === 2) S.naughty = false;")
rep("S.inv[id]--; act(); fx(it.ic, 4); boing(); beep(500, 900); bubble(pick(['ขอบคุณน้า~ 💖', 'ดีใจจัง!', 'สุดยอดเลย ✨']), 2600);","S.inv[id]--; act(); fx(it.ic, 4); boing(); beep(500, 900); bubble(wasN && !S.naughty ? 'ดีใจจัง! หายซนแล้ว 🥰' : (fav === 2 ? 'ของโปรดเลย!! รักที่สุด 💖' : pick(['ขอบคุณน้า~ 💖', 'ดีใจจัง!', 'สุดยอดเลย ✨'])), 2600);")
# naughty behaviour: feed/play refuse; trigger in idleTick
rep("      function feed() {\n","      function feed() {\n        if (S.naughty) { bubble('ไม่เอา! ซนอยู่~ ขอขนมก่อน 😼', 2600); fx('💢', 2); beep(300, 200); return; }\n")
rep("      function play() {\n","      function play() {\n        if (S.naughty) { bubble('ไม่เล่น! ไม่ฟังนะ 😾 (ให้ขนมปลอบดูสิ)', 2600); fx('💢', 2); beep(300, 200); return; }\n")
rep("          if (!S || !el || !el.classList.contains('on')) return;\n          if (document.visibilityState","          if (!S || !el || !el.classList.contains('on')) return;\n          if (S.naughty && Date.now() - (S.naughtyAt || 0) > 1200000) { S.naughty = false; bubble('หายซนแล้วน้า~ ขอโทษ 🥺', 3000); save(); }\n          else if (!S.naughty && !S.sick && S.food > 40 && S.mood > 35 && Date.now() - (S.naughtyAt || 0) > 5400000 && Math.random() < 0.012 && (Date.now() - (S.lastAct || 0) < 600000)) { S.naughty = true; S.naughtyAt = Date.now(); bubble(pick(['ฮึ่ม! วันนี้ไม่ฟังใครทั้งนั้น 😼', 'ซนนิดนึงน้า~ แกล้งเธอเล่นๆ 😹', 'ไม่อยากกินข้าว อยากกินขนม! 😾']), 4000); fx('😼', 3); beep(420, 300); save(); }\n          if (document.visibilityState")
s=s.replace("const APP_VERSION = '2.253.0';","const APP_VERSION = '2.254.0';")
a="      { v: '2.253.0',"; assert s.count(a)==1
s=s.replace(a,"      { v: '2.254.0', date: '2026-12-20', how: ['ตลาดสัตว์เลี้ยงมีของเพิ่มเป็น 40 กว่าชิ้น: อาหาร ขนมปลอบน้อง (ขนมแมวเลีย กระดูกแทะ แครอท ฯลฯ) ยา และของเล่นหลายราคา', 'น้องมีของโปรด ให้แล้วดีใจเป็นสองเท่า', 'น้องซนเป็นครั้งคราว ไม่ยอมกินไม่ยอมเล่น ต้องให้ขนมปลอบ (หายเองใน 20 นาที)'], pub: ['ตลาดมีของเพิ่ม และน้องมีนิสัยซนต้องปลอบ'], items: ['เพิ่มของในตลาดสัตว์เลี้ยงเยอะขึ้น และน้องมีนิสัยซนต้องให้ขนมที่ชอบปลอบ'] },\n"+a)
open(p,'w',encoding='utf-8').write(s)
