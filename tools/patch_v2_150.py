"""v2.150.0 ติดตั้งลงหน้าจอ: คอมพิวเตอร์ไม่ถาม / มือถือให้เลือก iOS หรือ Android เพื่อดูวิธี หรือกด ฉันทราบวิธีแล้ว"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.149.0';", "const APP_VERSION = '2.150.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.150.0', date: '2026-12-20', pub: ['บนมือถือ ให้เลือกว่าใช้ iPhone/iPad หรือ Android เพื่อดูวิธีสร้างทางลัดลงหน้าจอ หรือกด ฉันทราบวิธีแล้ว เข้าใช้งานต่อได้เลย'], items: ['#a2hsGate เปลี่ยนเป็นเลือกระบบก่อน: 🍎 iOS / 🤖 Android → แสดงขั้นตอนแบบละเอียด, ปุ่ม ฉันทราบวิธีติดตั้งแล้ว (จำไว้ 14 วัน)', 'คอมพิวเตอร์/แอปที่ติดตั้งแล้วไม่ถามเลย', 'ปุ่มติดตั้งตรง (beforeinstallprompt) ยังใช้ได้บน Android'] },\n")
a = s.index('<div id="a2hsGate"'); b = s.index('<div id="aiAssistModal"', a)
s = s[:a] + """<div id="a2hsGate" class="hidden fixed inset-0 z-[9900] flex items-center justify-center p-5 pt-[max(env(safe-area-inset-top),20px)] pb-[max(env(safe-area-inset-bottom),20px)] overflow-y-auto" style="background:radial-gradient(800px 500px at 50% 0%,#312e81,#0b1020 70%)">
    <div class="w-full max-w-sm text-center text-white">
      <div class="text-5xl mb-3">📲</div>
      <div class="text-xl font-extrabold">ติดตั้ง Yuko OS ลงหน้าจอ</div>
      <p class="text-sm text-slate-300 mt-2 leading-relaxed">ใช้งานเต็มจอ ลื่นขึ้น เปิดได้เร็วเหมือนแอปจริง</p>
      <div id="a2hsPick" class="mt-5 space-y-2.5">
        <div class="text-xs text-slate-400">เครื่องของคุณเป็นระบบอะไร?</div>
        <button type="button" data-a2os="ios" class="w-full py-3.5 rounded-2xl bg-white/10 border border-white/20 text-base font-bold">🍎 iPhone / iPad (iOS)</button>
        <button type="button" data-a2os="android" class="w-full py-3.5 rounded-2xl bg-white/10 border border-white/20 text-base font-bold">🤖 Android</button>
        <button type="button" id="a2hsKnow" class="w-full py-3 rounded-2xl bg-emerald-500 text-slate-950 text-sm font-extrabold">✅ ฉันทราบวิธีติดตั้งแล้ว เข้าใช้งานต่อ</button>
      </div>
      <div id="a2hsGuide" class="hidden mt-4 text-left">
        <div id="a2hsSteps" class="text-sm bg-white/10 border border-white/15 rounded-2xl p-4 space-y-2.5"></div>
        <button type="button" id="a2hsInstall" class="hidden mt-3 w-full py-3 rounded-2xl bg-emerald-500 text-slate-950 font-extrabold">ติดตั้งเลย</button>
        <div class="flex gap-2 mt-3">
          <button type="button" id="a2hsBack" class="flex-1 py-2.5 rounded-xl bg-white/10 text-sm">← เลือกระบบใหม่</button>
          <button type="button" id="a2hsDone" class="flex-1 py-2.5 rounded-xl bg-emerald-500 text-slate-950 text-sm font-bold">ทำแล้ว / เข้าใช้งาน</button>
        </div>
      </div>
    </div>
  </div>
  """ + s[b:]
a = s.index("/* v2.138.0 บังคับติดตั้ง Shortcut ลงหน้าจอ (มือถือเท่านั้น) */"); b = s.index("})();\n</script>", a) + len("})();\n</script>")
s = s[:a] + """/* v2.150.0 ติดตั้ง Shortcut ลงหน้าจอ: เฉพาะมือถือ เลือก iOS/Android หรือกด ทราบวิธีแล้ว */
(function () {
  try {
    var ua = navigator.userAgent || '';
    var isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var isAndroid = /Android/.test(ua);
    if (!isIOS && !isAndroid) return; // คอมพิวเตอร์: ไม่ถามเลย
    var standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (standalone) { try { localStorage.setItem('yuko_a2hs_done', '1'); } catch (e) {} return; }
    if (/[?&]noinstall=1/.test(location.search)) return;
    try { var k = Number(localStorage.getItem('yuko_a2hs_know') || 0); if (k && Date.now() - k < 14 * 86400000) return; } catch (e) {}
    var gate = document.getElementById('a2hsGate'); if (!gate) return;
    var $ = function (id) { return document.getElementById(id); };
    var dp = null; var inApp = /FBAN|FBAV|Line\\/|Instagram|MicroMessenger|Messenger/.test(ua);
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); dp = e; });
    window.addEventListener('appinstalled', function () { try { localStorage.setItem('yuko_a2hs_done', '1'); } catch (e) {} gate.classList.add('hidden'); });
    function show(os) {
      $('a2hsPick').classList.add('hidden'); $('a2hsGuide').classList.remove('hidden');
      var warn = inApp ? '<div class="text-amber-300">⚠️ ตอนนี้เปิดอยู่ในแอปอื่น กดเมนู ⋯ แล้วเลือก <b>เปิดใน ' + (os === 'ios' ? 'Safari' : 'Chrome') + '</b> ก่อนนะคะ</div>' : '';
      if (os === 'ios') {
        $('a2hsSteps').innerHTML = warn +
          '<div>1️⃣ เปิดเว็บนี้ใน <b>Safari</b> (ไม่ใช่ Chrome หรือแอปอื่น)</div>' +
          '<div>2️⃣ แตะปุ่ม <b>แชร์</b> (สี่เหลี่ยมมีลูกศรชี้ขึ้น) ที่แถบล่าง (iPad อยู่แถบบนขวา)</div>' +
          '<div>3️⃣ เลื่อนลง แตะ <b>เพิ่มลงในหน้าจอโฮม</b> (Add to Home Screen)</div>' +
          '<div>4️⃣ แตะ <b>เพิ่ม</b> ที่มุมขวาบน</div>' +
          '<div>5️⃣ กลับหน้าจอโฮม แล้วเปิด <b>Yuko OS</b> จากไอคอนใหม่</div>';
        $('a2hsInstall').classList.add('hidden');
      } else {
        $('a2hsSteps').innerHTML = warn +
          '<div>1️⃣ เปิดเว็บนี้ใน <b>Chrome</b></div>' +
          '<div>2️⃣ แตะเมนู <b>⋮</b> (จุดสามจุดมุมขวาบน)</div>' +
          '<div>3️⃣ เลือก <b>ติดตั้งแอป</b> หรือ <b>เพิ่มลงหน้าจอหลัก</b></div>' +
          '<div>4️⃣ แตะ <b>ติดตั้ง / เพิ่ม</b> แล้วเปิด <b>Yuko OS</b> จากไอคอนบนหน้าจอ</div>';
        if (dp) $('a2hsInstall').classList.remove('hidden');
      }
    }
    gate.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-a2os],#a2hsKnow,#a2hsBack,#a2hsDone,#a2hsInstall') : null; if (!t) return;
      if (t.dataset && t.dataset.a2os) { show(t.dataset.a2os); return; }
      if (t.id === 'a2hsBack') { $('a2hsGuide').classList.add('hidden'); $('a2hsPick').classList.remove('hidden'); return; }
      if (t.id === 'a2hsInstall') { if (dp) { dp.prompt(); dp.userChoice.then(function (c) { if (c && c.outcome === 'accepted') { try { localStorage.setItem('yuko_a2hs_done', '1'); } catch (e) {} gate.classList.add('hidden'); } }).catch(function () {}); } return; }
      try { localStorage.setItem('yuko_a2hs_know', String(Date.now())); } catch (e) {}
      gate.classList.add('hidden');
    });
    var skipped = false; try { skipped = sessionStorage.getItem('yuko_a2hs_skip') === '1'; } catch (e) {}
    if (skipped) return;
    setTimeout(function () { gate.classList.remove('hidden'); }, 2500);
    gate.addEventListener('click', function () { try { sessionStorage.setItem('yuko_a2hs_skip', '1'); } catch (e) {} }, true);
  } catch (e) {}
})();
</script>""" + s[b:]
open(path, 'w', encoding='utf-8').write(s)
