p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
# hide floating button, update per-video buttons
rep("        sbtn.style.display = playing ? 'block' : 'none';","        sbtn.style.display = 'none';\n        const snd = soundOn() && !blocked; document.querySelectorAll('[data-vsnd]').forEach(b => { b.textContent = snd ? '🔊' : '🔇'; b.title = snd ? 'ปิดเสียง' : 'เปิดเสียง'; });")
rep("          if (v.dataset.ap) return; v.dataset.ap = '1'; vids.add(v); v.loop = true;","""          if (v.dataset.ap) return; v.dataset.ap = '1'; vids.add(v); v.loop = true;
          try { // v2.206.1 ปุ่มลำโพงประจำคลิป วางใต้ปุ่มเฟือง ไม่ทับกัน
            const host = v.closest('.relative') || v.parentElement; if (host && !host.querySelector('[data-vsnd]')) {
              if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
              const sb = document.createElement('button'); sb.type = 'button'; sb.dataset.vsnd = '1'; sb.style.cssText = 'position:absolute;top:48px;right:8px;width:32px;height:32px;border-radius:50%;background:rgba(0,0,0,.6);color:#fff;font-size:15px;z-index:12;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px)';
              sb.addEventListener('click', (ev) => { ev.stopPropagation(); ev.preventDefault(); const on = soundOn() && !blocked; if (on) { try { localStorage.setItem('yuko_feed_sound', '0'); } catch (e) {} vids.forEach(x => setMuted(x, true)); } else { try { localStorage.setItem('yuko_feed_sound', '1'); } catch (e) {} blocked = false; vids.forEach(x => { if (!x.paused) { setMuted(x, false); x.play().catch(() => {}); } }); } updBtn(); });
              host.appendChild(sb);
            }
          } catch (e) {}""")
# user gesture unlocks sound
rep("      window.yukoAutoplayRefresh = () =>","      ['pointerdown', 'touchend', 'keydown'].forEach(ev => document.addEventListener(ev, () => { if (blocked && soundOn()) { blocked = false; vids.forEach(v => { if (!v.paused) { setMuted(v, false); v.play().catch(() => {}); } }); updBtn(); } }, { passive: true }));\n      window.rwFeedSoundToggle = () => { const on = soundOn(); try { localStorage.setItem('yuko_feed_sound', on ? '0' : '1'); } catch (e) {} blocked = false; vids.forEach(v => { setMuted(v, on); if (!on && !v.paused) v.play().catch(() => {}); }); updBtn(); return !on; };\n      window.rwFeedSoundOn = soundOn;\n      window.yukoAutoplayRefresh = () =>")
# drawer row + action
rep('            <button type="button" data-ld-action="mydevice"','            <button type="button" id="ldVidSound" data-ld-action="vidsound" class="w-full text-left px-3 py-2.5 rounded-xl bg-[#242526] text-xs font-semibold text-slate-200">🔊 เสียงคลิปในฟีด: เปิดอยู่ (แตะเพื่อปิด)</button>\n            <button type="button" data-ld-action="mydevice"')
rep("        else if (act === 'mydevice') {","        else if (act === 'vidsound') { const on = window.rwFeedSoundToggle ? window.rwFeedSoundToggle() : false; const b = document.getElementById('ldVidSound'); if (b) b.textContent = on ? '🔊 เสียงคลิปในฟีด: เปิดอยู่ (แตะเพื่อปิด)' : '🔇 เสียงคลิปในฟีด: ปิดอยู่ (แตะเพื่อเปิด)'; showToast(on ? 'เปิดเสียงคลิปในฟีดแล้วค่ะ 🔊' : 'ปิดเสียงคลิปในฟีดแล้วค่ะ 🔇', 'info'); }\n        else if (act === 'mydevice') {")
rep("      try { const C0 = window.YukoCloud; document.getElementById('ldDevStatsRow')","      try { const vb = document.getElementById('ldVidSound'); if (vb && window.rwFeedSoundOn) vb.textContent = window.rwFeedSoundOn() ? '🔊 เสียงคลิปในฟีด: เปิดอยู่ (แตะเพื่อปิด)' : '🔇 เสียงคลิปในฟีด: ปิดอยู่ (แตะเพื่อเปิด)'; } catch (e) {}\n      try { const C0 = window.YukoCloud; document.getElementById('ldDevStatsRow')")
rep("const APP_VERSION = '2.206.0';","const APP_VERSION = '2.206.1';")
rep("      { v: '2.206.0',","      { v: '2.206.1', date: '2026-12-20', how: ['คลิปในฟีด: ปุ่มลำโพง 🔊/🔇 อยู่ใต้ปุ่มเฟือง ไม่ทับกันแล้ว', 'เปิด/ปิดเสียงคลิปในฟีดได้ที่ เมนู › บัญชี & ความปลอดภัย › เสียงคลิปในฟีด (ค่าเริ่มต้น เปิดเสียง)'], pub: ['ปุ่มเปิดปิดเสียงคลิปเห็นชัดขึ้น เลื่อนฟีดเจอคลิปจะเปิดเสียงให้ (ถ้าไม่ได้ปิดไว้)'], items: ['per-video [data-vsnd], rwFeedSoundToggle, drawer vidsound, unlock on gesture'] },\n      { v: '2.206.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.206.0**","**v2.206.1**",1).rstrip('\n')+"\n- v2.206.1: ปุ่มลำโพงต่อคลิปใต้เฟือง + ตั้งค่าเสียงคลิปในเมนู\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
