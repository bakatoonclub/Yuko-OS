"""v2.122.0 — เมนูแถบซ้ายลื่นทุกรุ่น (ลากตามนิ้ว) + อนิเมชันเด้งตอบสนองทั้งเปิด/ปิดทุกเมนู"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.121.0';", "const APP_VERSION = '2.122.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.122.0', date: '2026-12-20', pub: ['เมนูแถบซ้ายลื่นขึ้น ลากตามนิ้วได้ ใช้ได้ทั้ง iPhone และ Android ทุกรุ่น', 'ปุ่มและเมนูเด้งตอบสนองตอนกด ทั้งตอนเปิดและปิด'], items: ['Drawer ซ้าย: ลากตามนิ้ว (touch), ปัดปิดตามนิ้ว, สปริงตอนเปิด/จังหวะดึงกลับตอนปิด, แก้บั๊กปิดแล้วเปิดเร็วๆ แล้วเมนูหาย, ปิด backdrop-blur ในเครื่องสเปกต่ำ, overscroll-behavior/touch-action • ปุ่มเมนู/แถบล่าง/การ์ดเมนู :active เด้งสปริง • Modal/Sheet ที่เปิดปิดผ่าน classList hidden มีอนิเมชันเด้งเข้า-ออก'] },\n")
CSS = """    /* v2.122.0 เมนูซ้ายลื่น + เด้งตอบสนอง */
    #fbLeftDrawer { overscroll-behavior: contain; -webkit-tap-highlight-color: transparent; transition: opacity .28s ease; }
    #fbLeftDrawerPanel { will-change: transform; overscroll-behavior: contain; -webkit-overflow-scrolling: touch; touch-action: pan-y; transition: transform .5s cubic-bezier(.3, 1.35, .45, 1) !important; padding-bottom: env(safe-area-inset-bottom); }
    #fbLeftDrawerPanel.-translate-x-full { transition: transform .26s cubic-bezier(.5, -.2, .75, .45) !important; }
    #fbLeftDrawerPanel > div:nth-child(n+2) { overscroll-behavior: contain; }
    html.yuko-low-spec #fbLeftDrawer, html.yuko-android-lite #fbLeftDrawer { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
    .nav-btn, #fbLeftDrawerPanel button, [data-menu-go], .touch-target, .fb-floating-nav button { -webkit-tap-highlight-color: transparent; touch-action: manipulation; transition: transform .42s cubic-bezier(.34, 1.7, .55, 1), background-color .18s ease; }
    .nav-btn:active, #fbLeftDrawerPanel button:active, [data-menu-go]:active, .touch-target:active { transform: scale(.9); transition-duration: .09s; }
    @keyframes yPopIn { 0% { opacity: 0; transform: scale(.86) translateY(14px); } 60% { opacity: 1; transform: scale(1.025); } 100% { opacity: 1; transform: none; } }
    @keyframes yPopOut { from { opacity: 1; transform: none; } 35% { transform: scale(1.02); } to { opacity: 0; transform: scale(.88) translateY(10px); } }
    @keyframes ySheetIn { 0% { transform: translateY(100%); } 65% { transform: translateY(-2.5%); } 100% { transform: none; } }
    @keyframes ySheetOut { from { transform: none; } 30% { transform: translateY(-1.5%); } to { transform: translateY(100%); } }
    @keyframes yFadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes yFadeOut { from { opacity: 1; } to { opacity: 0; } }
    .y-in { animation: yFadeIn .22s ease both; } .y-in > :first-child { animation: yPopIn .46s cubic-bezier(.34, 1.4, .5, 1) both; }
    .y-out { animation: yFadeOut .2s ease both; pointer-events: none; } .y-out > :first-child { animation: yPopOut .2s ease-in both; }
    .y-in.y-sheet > :first-child { animation-name: ySheetIn; animation-duration: .5s; } .y-out.y-sheet > :first-child { animation-name: ySheetOut; }
    @media (prefers-reduced-motion: reduce) { .nav-btn, #fbLeftDrawerPanel button, [data-menu-go], .touch-target { transition: none !important; } .y-in, .y-in > :first-child, .y-out, .y-out > :first-child { animation: none !important; } #fbLeftDrawerPanel, #fbLeftDrawerPanel.-translate-x-full { transition-duration: .15s !important; transition-timing-function: ease !important; } }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(6px); }"""
rep("    @keyframes fadeIn {\n      from { opacity: 0; transform: translateY(6px); }", CSS)

OLD_OPEN = """      updateFeedDriveBadge();
      wrap.classList.remove('hidden');
      requestAnimationFrame(() => panel.classList.remove('-translate-x-full'));
    }

    function closeLeftDrawer() {
      const wrap = document.getElementById('fbLeftDrawer');
      const panel = document.getElementById('fbLeftDrawerPanel');
      if (!wrap || !panel) return;
      panel.classList.add('-translate-x-full');
      setTimeout(() => wrap.classList.add('hidden'), 220);
    }
"""
NEW_OPEN = """      updateFeedDriveBadge();
      _ldShow(wrap, panel);
    }

    let _ldTimer = 0;
    function _ldShow(wrap, panel) {
      clearTimeout(_ldTimer);
      panel.style.transform = ''; panel.style.transition = '';
      wrap.classList.remove('hidden');
      wrap.style.opacity = '0';
      requestAnimationFrame(() => requestAnimationFrame(() => { wrap.style.opacity = '1'; panel.classList.remove('-translate-x-full'); }));
    }

    function closeLeftDrawer() {
      const wrap = document.getElementById('fbLeftDrawer');
      const panel = document.getElementById('fbLeftDrawerPanel');
      if (!wrap || !panel) return;
      clearTimeout(_ldTimer);
      panel.style.transform = ''; panel.style.transition = '';
      panel.classList.add('-translate-x-full');
      wrap.style.opacity = '0';
      _ldTimer = setTimeout(() => { wrap.classList.add('hidden'); wrap.style.opacity = ''; }, 300);
    }
"""
rep(OLD_OPEN, NEW_OPEN)

_a = s.index("    // Edge-swipe gesture: swipe right from left edge to open drawer"); _b = s.index("    document.querySelectorAll('.am-ftab').forEach(btn => {", _a)
OLD_TOUCH = s[_a:_b]; assert s.count(OLD_TOUCH) == 1 and len(OLD_TOUCH) > 100
NEW_TOUCH = """    // v2.122.0 ปัดจากขอบซ้ายเปิด / ปัดซ้ายปิด — ลากตามนิ้ว (iOS + Android ทุกรุ่น)
    const _ld = { on: false, x0: 0, y0: 0, t0: 0, mode: '', lock: false, w: 300, dx: 0 };
    const _ldEls = () => [document.getElementById('fbLeftDrawer'), document.getElementById('fbLeftDrawerPanel')];
    document.addEventListener('touchstart', (e) => {
      const t = e.touches && e.touches[0]; if (!t || e.touches.length > 1) return;
      const [wrap, panel] = _ldEls(); if (!wrap || !panel) return;
      const open = !wrap.classList.contains('hidden') && !panel.classList.contains('-translate-x-full');
      _ld.x0 = t.clientX; _ld.y0 = t.clientY; _ld.t0 = Date.now(); _ld.lock = false; _ld.dx = 0; _ld.w = panel.offsetWidth || 300;
      if (open) { _ld.on = true; _ld.mode = 'close'; }
      else if (wrap.classList.contains('hidden') && t.clientX >= 6 && t.clientX <= 56 && !e.target.closest('#pymkCarousel, #storiesNotesRow, input, textarea, [data-no-drawer]')) { _ld.on = true; _ld.mode = 'open'; }
      else _ld.on = false;
    }, { passive: true });
    document.addEventListener('touchmove', (e) => {
      if (!_ld.on) return; const t = e.touches[0]; const dx = t.clientX - _ld.x0, dy = t.clientY - _ld.y0;
      const [wrap, panel] = _ldEls();
      if (!_ld.lock) {
        if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) { _ld.on = false; return; }
        if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
        if ((_ld.mode === 'open' && dx < 0) || (_ld.mode === 'close' && dx > 0)) { _ld.on = false; return; }
        _ld.lock = true; clearTimeout(_ldTimer);
        if (_ld.mode === 'open') { wrap.classList.remove('hidden'); panel.classList.remove('-translate-x-full'); }
        panel.style.transition = 'none'; wrap.style.transition = 'none';
      }
      const w = _ld.w; const off = _ld.mode === 'open' ? Math.min(0, -w + dx) : Math.min(0, dx);
      _ld.dx = dx; panel.style.transform = `translate3d(${Math.max(-w, off)}px,0,0)`; wrap.style.opacity = String(1 - Math.min(1, Math.abs(Math.max(-w, off)) / w));
    }, { passive: true });
    function _ldEnd(e) {
      if (!_ld.on) return; _ld.on = false; if (!_ld.lock) return;
      const [wrap, panel] = _ldEls(); const dt = Math.max(1, Date.now() - _ld.t0); const v = _ld.dx / dt;
      wrap.style.transition = ''; panel.style.transition = '';
      const wantOpen = _ld.mode === 'open' ? (_ld.dx > _ld.w * 0.3 || v > 0.5) : !(_ld.dx < -_ld.w * 0.25 || v < -0.5);
      panel.style.transform = '';
      if (wantOpen) { wrap.style.opacity = '1'; panel.classList.remove('-translate-x-full'); } else closeLeftDrawer();
    }
    document.addEventListener('touchend', _ldEnd, { passive: true });
    document.addEventListener('touchcancel', _ldEnd, { passive: true });

"""
s = s.replace(OLD_TOUCH, NEW_TOUCH)

HOOK = """    // v2.122.0 อนิเมชันเด้งเข้า/ออกของ Modal/Sheet (ผ่าน classList.add/remove('hidden') ของ wrapper ที่ id ลงท้าย Modal/Sheet)
    (function () {
      try {
        if (window.__yModalAnim) return; window.__yModalAnim = 1;
        const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) return;
        const dg = Object.getOwnPropertyDescriptor(Element.prototype, 'classList'); if (!dg || !dg.get) return;
        Object.defineProperty(Element.prototype, 'classList', { configurable: true, enumerable: dg.enumerable, get() { const l = dg.get.call(this); if (!l.__el) { try { Object.defineProperty(l, '__el', { value: this }); } catch (e) {} } return l; } });
        const DT = DOMTokenList.prototype, add0 = DT.add, rem0 = DT.remove; const timers = new WeakMap();
        const match = (el) => el && el.nodeType === 1 && el.id && /(Modal|Sheet)$/.test(el.id) && el.id !== 'fbLeftDrawer' && /\\bfixed\\b/.test(el.className || '') && el.firstElementChild;
        const clear = (el) => { const t = timers.get(el); if (t) { clearTimeout(t); timers.delete(el); } rem0.call(el.classList, 'y-out', 'y-in', 'y-sheet'); };
        DT.add = function () {
          const el = this.__el;
          if (el && arguments.length === 1 && arguments[0] === 'hidden' && match(el) && !this.contains('hidden') && !timers.has(el) && !(window.yukoLowSpecNow)) {
            try {
              if (el.classList.contains('items-end')) add0.call(this, 'y-sheet'); else rem0.call(this, 'y-sheet');
              rem0.call(this, 'y-in'); add0.call(this, 'y-out');
              timers.set(el, setTimeout(() => { timers.delete(el); rem0.call(el.classList, 'y-out', 'y-sheet'); add0.call(el.classList, 'hidden'); }, 210));
              return;
            } catch (e) {}
          }
          return add0.apply(this, arguments);
        };
        DT.remove = function () {
          const el = this.__el;
          if (el && arguments.length === 1 && arguments[0] === 'hidden' && match(el)) {
            const wasHidden = this.contains('hidden');
            if (timers.has(el)) clear(el);
            const r = rem0.apply(this, arguments);
            if (wasHidden) { try { if (el.classList.contains('items-end')) add0.call(el.classList, 'y-sheet'); add0.call(el.classList, 'y-in'); setTimeout(() => rem0.call(el.classList, 'y-in', 'y-sheet'), 560); } catch (e) {} }
            return r;
          }
          return rem0.apply(this, arguments);
        };
      } catch (e) {}
    })();

    // v2.65.0 Facebook-style Left Side Menu Drawer + Swipe Gestures
"""
rep("    // v2.65.0 Facebook-style Left Side Menu Drawer + Swipe Gestures\n", HOOK)
open(path, 'w', encoding='utf-8').write(s)
