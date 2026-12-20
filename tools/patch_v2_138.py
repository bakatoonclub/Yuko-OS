"""v2.138.0 บังคับแนะนำ/ให้ติดตั้ง Shortcut ลงหน้าจอมือถือ (PWA)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.137.0';", "const APP_VERSION = '2.138.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.138.0', date: '2026-12-20', pub: ['บนมือถือ แอปจะชวนให้เพิ่มไอคอนลงหน้าจอโฮม เพื่อใช้งานเต็มจอลื่นเหมือนแอปจริง'], items: ['หน้าจอบังคับติดตั้ง (#a2hsGate): ตรวจมือถือที่ยังไม่ใช่โหมด standalone → iOS แสดงขั้นตอน แชร์ > เพิ่มลงหน้าจอโฮม, Android ใช้ beforeinstallprompt', 'กดข้ามได้หลังรอ 6 วินาที (ไม่ล็อกถาวร) และจะถามอีกครั้งเมื่อเปิดแอปใหม่ จนกว่าจะติดตั้ง', 'ไม่แสดงบนคอมพิวเตอร์ / เมื่อเปิดจากไอคอนแล้ว'] },\n")
rep("  <div id=\"aiAssistModal\" ", """  <div id="a2hsGate" class="hidden fixed inset-0 z-[9900] flex items-center justify-center p-5 pt-[max(env(safe-area-inset-top),20px)] pb-[max(env(safe-area-inset-bottom),20px)]" style="background:radial-gradient(800px 500px at 50% 0%,#312e81,#0b1020 70%)">
    <div class="w-full max-w-sm text-center text-white">
      <div class="text-5xl mb-3">📲</div>
      <div class="text-xl font-extrabold">ติดตั้ง Yuko OS ลงหน้าจอ</div>
      <p class="text-sm text-slate-300 mt-2 leading-relaxed">เพื่อให้ใช้งานเต็มจอ ลื่นขึ้น และเปิดได้เร็วเหมือนแอปจริง กรุณาเพิ่มไอคอนลงหน้าจอโฮมก่อนใช้งานค่ะ</p>
      <div id="a2hsSteps" class="mt-4 text-left text-sm bg-white/10 border border-white/15 rounded-2xl p-4 space-y-2"></div>
      <button type="button" id="a2hsInstall" class="hidden mt-4 w-full py-3 rounded-2xl bg-emerald-500 text-slate-950 font-extrabold">ติดตั้งเลย</button>
      <button type="button" id="a2hsSkip" class="hidden mt-3 text-xs text-slate-400 underline">ข้ามไปก่อน (จะถามอีกครั้งตอนเปิดครั้งหน้า)</button>
      <div id="a2hsWait" class="mt-3 text-[11px] text-slate-500"></div>
    </div>
  </div>
  <div id="aiAssistModal" """)
rep("    /* v2.136.0 Orb ผู้ช่วย */\n", """    /* v2.138.0 a2hs */
    #a2hsGate b { color: #fbbf24; }
    /* v2.136.0 Orb ผู้ช่วย */
""")
# logic: append before closing of main script via ai orb IIFE marker? use a standalone script before </body>
rep("</body>", """<script>
/* v2.138.0 บังคับติดตั้ง Shortcut ลงหน้าจอ (มือถือเท่านั้น) */
(function () {
  try {
    var ua = navigator.userAgent || '';
    var isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var isAndroid = /Android/.test(ua);
    if (!isIOS && !isAndroid) return;
    var standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (standalone) { try { localStorage.setItem('yuko_a2hs_done', '1'); } catch (e) {} return; }
    if (/[?&]noinstall=1/.test(location.search)) return;
    var gate = document.getElementById('a2hsGate'); if (!gate) return;
    var dp = null;
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); dp = e; var b = document.getElementById('a2hsInstall'); if (b) b.classList.remove('hidden'); });
    window.addEventListener('appinstalled', function () { try { localStorage.setItem('yuko_a2hs_done', '1'); } catch (e) {} gate.classList.add('hidden'); });
    var steps = document.getElementById('a2hsSteps');
    var inApp = /FBAN|FBAV|Line\\/|Instagram|MicroMessenger/.test(ua);
    if (isIOS) {
      steps.innerHTML = (inApp ? '<div>⚠️ เปิดลิงก์นี้ใน <b>Safari</b> ก่อนนะคะ (กด ⋯ แล้วเลือก "เปิดใน Safari")</div>' : '') +
        '<div>1️⃣ แตะปุ่ม <b>แชร์</b> (สี่เหลี่ยมมีลูกศรขึ้น) ที่แถบล่างของ Safari</div>' +
        '<div>2️⃣ เลื่อนลงแล้วเลือก <b>เพิ่มลงในหน้าจอโฮม</b></div>' +
        '<div>3️⃣ กด <b>เพิ่ม</b> แล้วเปิด Yuko OS จากไอคอนบนหน้าจอ</div>';
    } else {
      steps.innerHTML = (inApp ? '<div>⚠️ เปิดลิงก์นี้ใน <b>Chrome</b> ก่อนนะคะ</div>' : '') +
        '<div>1️⃣ กดปุ่ม <b>ติดตั้งเลย</b> ด้านล่าง</div>' +
        '<div>หรือแตะเมนู <b>⋮</b> ของ Chrome → <b>เพิ่มลงหน้าจอหลัก / ติดตั้งแอป</b></div>';
    }
    document.getElementById('a2hsInstall').addEventListener('click', function () {
      if (!dp) return; dp.prompt(); dp.userChoice.then(function (c) { if (c && c.outcome === 'accepted') { try { localStorage.setItem('yuko_a2hs_done', '1'); } catch (e) {} gate.classList.add('hidden'); } }).catch(function () {});
    });
    var skip = document.getElementById('a2hsSkip');
    skip.addEventListener('click', function () { try { sessionStorage.setItem('yuko_a2hs_skip', '1'); } catch (e) {} gate.classList.add('hidden'); });
    var alreadySkipped = false; try { alreadySkipped = sessionStorage.getItem('yuko_a2hs_skip') === '1'; } catch (e) {}
    if (alreadySkipped) return;
    setTimeout(function () {
      gate.classList.remove('hidden');
      var left = 6, w = document.getElementById('a2hsWait');
      var t = setInterval(function () {
        left--; if (left > 0) { w.textContent = 'ข้ามได้ในอีก ' + left + ' วินาที'; return; }
        clearInterval(t); w.textContent = ''; skip.classList.remove('hidden');
      }, 1000); w.textContent = 'ข้ามได้ในอีก ' + left + ' วินาที';
    }, 2500);
  } catch (e) {}
})();
</script>
</body>""")
open(path, 'w', encoding='utf-8').write(s)
