p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
rep("const APP_VERSION = '2.405.0';","const APP_VERSION = '2.406.0';")
rep("const APP_CHANGELOG = [\n","const APP_CHANGELOG = [\n      { v: '2.406.0', date: '2026-12-21', pub: ['🔊 iPad และมือถือมีเสียง + เอฟเฟกต์ตอนแตะปุ่มแล้ว (เหมือนบนคอม): แตะปุ่ม/การ์ดมีเสียงป๊อป ประกายวงแหวน และปุ่มเด้ง — เดิมเปิดเฉพาะตอนใช้เมาส์ • เลื่อนจอไม่ดัง (ดังเฉพาะตอนแตะจริง) • ปิดได้ที่ 🎛️ ตั้งค่าลูกเล่น', '🔔 ตัวเลือกใหม่ (iPhone/iPad): “เสียงดังแม้เปิดโหมดเงียบ” ที่แผงตั้งค่าลูกเล่น — ถ้าเครื่องอยู่โหมดเงียบแล้วเสียงในแอปหาย ให้เปิดอันนี้'], dev: ['hfx: แยก on() (hover CSS = ต้องมีเมาส์) กับ tapOn() (เอฟเฟกต์กด = ทุกอุปกรณ์); touch/pen ใช้ pointerup ที่ขยับ <10px และ <600ms (กันเสียงตอนเลื่อน); .rwpopA ไม่ผูก html.rw-hfx แล้ว', 'audio shim: ถ้า rw_fx_iosloud=1 ตั้ง navigator.audioSession.type=playback ตอนแตะครั้งแรก (iOS/iPadOS 16.4+) ให้ Web Audio ไม่ถูกปิดโดยโหมดเงียบ; ROWS เพิ่ม iosloud (ค่าเริ่มต้นปิด)'], items: [] },\n")
rep("html.rw-hfx .rwpopA{animation:rwPopA .42s cubic-bezier(.3,1.6,.5,1)}",".rwpopA{animation:rwPopA .42s cubic-bezier(.3,1.6,.5,1)}")
rep("      document.addEventListener('pointerdown', function (e) {\n        if (e.pointerType !== 'mouse' || e.button !== 0 || !on()) return;\n        const t = e.target && e.target.closest ? e.target.closest(INT) : null; if (!t || t.closest('.rw-nofx') || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;\n        burst(e.clientX, e.clientY);",
"""      function tapOn() { return !!(window.rwFx && window.rwFx.on('hfx', true)); }
      let tp = null;
      document.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') tp = { x: e.clientX, y: e.clientY, t: Date.now(), id: e.pointerId, el: e.target }; }, true);
      document.addEventListener('pointerup', function (e) { const d = tp; tp = null; if (!d || e.pointerType === 'mouse' || e.pointerId !== d.id || !tapOn()) return; if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 10 || Date.now() - d.t > 600) return; tapFx(d.el, e.clientX, e.clientY); }, true);
      function tapFx(el, x, y) { const t = el && el.closest ? el.closest(INT) : null; if (!t || t.closest('.rw-nofx') || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return; burst(x, y); pop(t.tagName === 'IMG' ? 330 : 420 + Math.random() * 60); const rc = t.getBoundingClientRect(); if (rc.width * rc.height < 70000) { t.classList.remove('rwpopA'); void t.offsetWidth; t.classList.add('rwpopA'); setTimeout(function () { t.classList.remove('rwpopA'); }, 450); } }
      document.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse' || e.button !== 0 || !on()) return;
        const t = e.target && e.target.closest ? e.target.closest(INT) : null; if (!t || t.closest('.rw-nofx') || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
        burst(e.clientX, e.clientY);""")
# audio shim: iOS loud option
rep("  function wake() { try { if (shared && shared.state !== 'running' && shared.state !== 'closed') shared.resume().catch(function () {}); } catch (e) {} }",
    "  function wake() { try { if (localStorage.getItem('rw_fx_iosloud') === '1' && navigator.audioSession && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch (e) {} try { if (shared && shared.state !== 'running' && shared.state !== 'closed') shared.resume().catch(function () {}); } catch (e) {} }")
rep("        ['sfx', '🔊 เสียงเอฟเฟกต์ทั้งแอป',", "        ['iosloud', '🔔 เสียงดังแม้เปิดโหมดเงียบ (iPhone/iPad)', 'ถ้าเครื่องอยู่โหมดเงียบแล้วเสียงในแอปหาย ให้เปิด (อาจหยุดเพลงจากแอปอื่นชั่วคราวตอนมีเสียง)', false],\n        ['sfx', '🔊 เสียงเอฟเฟกต์ทั้งแอป',")
open(p,'w',encoding='utf-8').write(s)
