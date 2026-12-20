"""v2.162.0 สมัครสมาชิก: เลือกวันเกิด/อายุ เพศ ที่อยู่ ตั้งแต่ตอนสมัคร + หน้าบังคับกรอกสำหรับบัญชี Google ใหม่"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.161.0';", "const APP_VERSION = '2.162.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.162.0', date: '2026-12-20', pub: ['สมัครสมาชิกต้องเลือกวันเกิด (แสดงอายุให้ทันที) เพศ และจังหวัด/ที่อยู่ + อาชีพ (ไม่บังคับ) ตั้งแต่แรก', 'สมัครด้วย Google ครั้งแรกจะมีหน้าให้กรอกข้อมูลเหล่านี้ก่อนเริ่มใช้งาน'], items: ['regBirthday/regGender/regLocation/regWork บังคับ 3 อย่างแรก อายุต่ำกว่า 13 ปีสมัครไม่ได้', 'บันทึกลง user.about + aboutPrivacy (วันเกิด/ที่อยู่ = เพื่อนเห็น) และ settings.userAge', 'บัญชี Google ใหม่ตั้ง needProfile → #profGate ต้องกรอกก่อนใช้งาน'] },\n")
# 1 form HTML
rep("""        <select id="regRole" class="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3 py-2.5 text-slate-200 outline-none">""", """        <div class="rounded-xl bg-slate-900/60 border border-slate-700 p-2.5 space-y-2">
          <div class="text-[11px] font-bold text-emerald-300">🪪 ข้อมูลส่วนตัว (กรอกครั้งเดียวตอนสมัคร)</div>
          <div><div class="text-[10px] text-slate-400 mb-1">🎂 วันเกิด <span class="text-rose-300">*</span> <span id="regAgeHint" class="text-emerald-300 font-bold"></span></div>
            <input id="regBirthday" required type="date" min="1900-01-01" class="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white outline-none" /></div>
          <div class="grid grid-cols-2 gap-2">
            <div><div class="text-[10px] text-slate-400 mb-1">เพศ <span class="text-rose-300">*</span></div>
              <select id="regGender" required class="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-2.5 py-2.5 text-slate-200 outline-none"><option value="">เลือก...</option><option value="หญิง">หญิง</option><option value="ชาย">ชาย</option><option value="LGBTQ+">LGBTQ+</option><option value="ไม่ระบุ">ไม่ระบุ</option></select></div>
            <div><div class="text-[10px] text-slate-400 mb-1">จังหวัด/เมืองที่อยู่ <span class="text-rose-300">*</span></div>
              <input id="regLocation" required type="text" maxlength="80" placeholder="เช่น กรุงเทพฯ" class="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3 py-2.5 text-white outline-none" /></div>
          </div>
          <div><div class="text-[10px] text-slate-400 mb-1">อาชีพ / สถานะ (ไม่บังคับ)</div>
            <input id="regWork" type="text" maxlength="80" placeholder="เช่น นักเรียน, Creator, คอสเพลย์เยอร์" class="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3 py-2.5 text-white outline-none" /></div>
          <div class="text-[10px] text-slate-500">วันเกิดและที่อยู่ เห็นเฉพาะเพื่อน (ปรับได้ในโปรไฟล์) • ต้องอายุ 13 ปีขึ้นไป</div>
        </div>
        <select id="regRole" class="w-full bg-slate-900/80 border border-slate-700 rounded-xl px-3 py-2.5 text-slate-200 outline-none">""")
# 2 helper + live age hint (before registerForm listener)
rep("""    document.getElementById('registerForm').addEventListener('submit', async e => {
      e.preventDefault();""", """    function yukoAgeFromBirthday(v) {
      const m = /^(\\d{4})-(\\d{2})-(\\d{2})$/.exec(String(v || '')); if (!m) return -1;
      const b = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])); if (isNaN(b.getTime()) || b.getTime() > Date.now()) return -1;
      const n = new Date(); let a = n.getFullYear() - b.getFullYear(); if (n.getMonth() < b.getMonth() || (n.getMonth() === b.getMonth() && n.getDate() < b.getDate())) a--; return a;
    }
    window.yukoAgeFromBirthday = yukoAgeFromBirthday;
    document.getElementById('regBirthday')?.setAttribute('max', new Date().toISOString().slice(0, 10));
    document.getElementById('regBirthday')?.addEventListener('input', () => { const a = yukoAgeFromBirthday(document.getElementById('regBirthday').value); const h = document.getElementById('regAgeHint'); if (h) h.textContent = a >= 0 ? '(อายุ ' + a + ' ปี)' : ''; });
    document.getElementById('registerForm').addEventListener('submit', async e => {
      e.preventDefault();""")
# 3 validation
rep("""      const role = document.getElementById('regRole').value;
      showAuthFeedback('');
      if (!displayName) {""", """      const role = document.getElementById('regRole').value;
      const regBirthday = (document.getElementById('regBirthday')?.value || '').trim();
      const regGender = (document.getElementById('regGender')?.value || '').trim();
      const regLocation = (document.getElementById('regLocation')?.value || '').trim().slice(0, 80);
      const regWork = (document.getElementById('regWork')?.value || '').trim().slice(0, 80);
      const regAge = yukoAgeFromBirthday(regBirthday);
      showAuthFeedback('');
      if (regAge < 0 || regAge > 120) { showAuthFeedback('กรุณาเลือกวันเกิดให้ถูกต้องค่ะ (ระบบจะคำนวณอายุให้)', 'warn'); return; }
      if (regAge < 13) { showAuthFeedback('ขออภัยค่ะ ต้องมีอายุ 13 ปีขึ้นไปจึงจะสมัครสมาชิกได้', 'warn'); return; }
      if (!regGender) { showAuthFeedback('กรุณาเลือกเพศค่ะ (เลือก "ไม่ระบุ" ได้)', 'warn'); return; }
      if (!regLocation) { showAuthFeedback('กรุณากรอกจังหวัด/เมืองที่อยู่ค่ะ', 'warn'); return; }
      if (!displayName) {""")
# 4 save into user
rep("""        createdAt: Date.now(),
        perms: defaultPermsForRole(safeRole)
      };""", """        createdAt: Date.now(),
        about: { email: '', birthday: regBirthday, location: regLocation, work: regWork, bio: '', gender: regGender },
        aboutPrivacy: { email: 'onlyme', birthday: 'friends', location: 'friends', work: 'public', bio: 'public' },
        perms: defaultPermsForRole(safeRole)
      };""")
rep("""      switchActiveWorkspace(newUser.id);
      addAudit(`สมัครสมาชิกใหม่""", """      switchActiveWorkspace(newUser.id);
      try { state.settings = state.settings || {}; state.settings.userAge = String(regAge); } catch (e) {}
      addAudit(`สมัครสมาชิกใหม่""")
rep("""      document.getElementById('registerForm').reset();
      document.getElementById('authModal').classList.add('hidden');
      showToast(`สมัครสมาชิกสำเร็จ""", """      document.getElementById('registerForm').reset();
      try { document.getElementById('regAgeHint').textContent = ''; } catch (e) {}
      document.getElementById('authModal').classList.add('hidden');
      showToast(`สมัครสมาชิกสำเร็จ""")
# 5 keep gender when saving profile about
rep("""        work: (document.getElementById('pfAboutWork')?.value || '').trim(),
        bio: (document.getElementById('pfAboutBio')?.value || '').trim()
      };""", """        work: (document.getElementById('pfAboutWork')?.value || '').trim(),
        bio: (document.getElementById('pfAboutBio')?.value || '').trim(),
        gender: (cu && cu.about && cu.about.gender) || ''
      };""")
# 6 Google new account flag
rep("""          createdAt: now,
          linkedProviders: {},""", """          createdAt: now,
          needProfile: true,
          linkedProviders: {},""")
# 7 profile gate
rep("""    function linkOrLoginExternalAccount({""", """    // v2.162 บัญชี Google ใหม่: ต้องกรอกวันเกิด/เพศ/ที่อยู่ก่อนใช้งาน
    function yukoShowProfGate(u) {
      if (document.getElementById('profGate')) return;
      const el = document.createElement('div'); el.id = 'profGate';
      el.style.cssText = 'position:fixed;inset:0;z-index:9300;background:rgba(2,6,23,.96);display:flex;align-items:center;justify-content:center;padding:18px;overflow-y:auto';
      const inp = 'width:100%;background:#0f172a;border:1px solid #334155;border-radius:12px;padding:10px 12px;color:#fff;outline:none;font-size:14px';
      el.innerHTML = `<div style="max-width:360px;width:100%;color:#fff"><div style="font-size:34px;text-align:center">🪪</div><div style="font-weight:800;font-size:17px;text-align:center;margin:4px 0 6px">กรอกข้อมูลส่วนตัวก่อนเริ่มใช้งาน</div>
        <p style="font-size:12px;color:#94a3b8;text-align:center;margin-bottom:12px">กรอกครั้งเดียว วันเกิดและที่อยู่เห็นเฉพาะเพื่อน • ต้องอายุ 13 ปีขึ้นไป</p>
        <div style="font-size:11px;color:#94a3b8;margin:8px 0 3px">🎂 วันเกิด * <b id="pgAge" style="color:#6ee7b7"></b></div><input id="pgBirth" type="date" min="1900-01-01" max="${new Date().toISOString().slice(0, 10)}" style="${inp}">
        <div style="font-size:11px;color:#94a3b8;margin:8px 0 3px">เพศ *</div><select id="pgGender" style="${inp}"><option value="">เลือก...</option><option>หญิง</option><option>ชาย</option><option>LGBTQ+</option><option>ไม่ระบุ</option></select>
        <div style="font-size:11px;color:#94a3b8;margin:8px 0 3px">จังหวัด/เมืองที่อยู่ *</div><input id="pgLoc" maxlength="80" placeholder="เช่น กรุงเทพฯ" style="${inp}">
        <div style="font-size:11px;color:#94a3b8;margin:8px 0 3px">อาชีพ / สถานะ (ไม่บังคับ)</div><input id="pgWork" maxlength="80" placeholder="เช่น นักเรียน, Creator" style="${inp}">
        <div id="pgMsg" style="font-size:12px;color:#fca5a5;min-height:18px;margin-top:8px"></div>
        <button id="pgOk" type="button" style="width:100%;padding:12px;border-radius:14px;background:#10b981;color:#052e1b;font-weight:800;margin-top:4px">บันทึกและเริ่มใช้งาน</button>
        <button id="pgOut" type="button" style="width:100%;margin-top:10px;font-size:12px;color:#94a3b8;text-decoration:underline">ออกจากระบบ</button></div>`;
      document.body.appendChild(el);
      el.querySelector('#pgBirth').addEventListener('input', () => { const a = yukoAgeFromBirthday(el.querySelector('#pgBirth').value); el.querySelector('#pgAge').textContent = a >= 0 ? '(อายุ ' + a + ' ปี)' : ''; });
      el.querySelector('#pgOut').onclick = () => { try { const b = document.getElementById('btnProfileLogout') || document.getElementById('btnAccSecLogout'); if (b) b.click(); else { state.loggedOut = true; saveState(); location.reload(); } } catch (e) {} el.remove(); };
      el.querySelector('#pgOk').onclick = () => {
        const bd = el.querySelector('#pgBirth').value; const a = yukoAgeFromBirthday(bd); const g = el.querySelector('#pgGender').value; const loc = el.querySelector('#pgLoc').value.trim();
        const msg = (t) => { el.querySelector('#pgMsg').textContent = t; };
        if (a < 0 || a > 120) return msg('เลือกวันเกิดให้ถูกต้องค่ะ');
        if (a < 13) return msg('ต้องมีอายุ 13 ปีขึ้นไปค่ะ');
        if (!g) return msg('เลือกเพศค่ะ (เลือก "ไม่ระบุ" ได้)');
        if (!loc) return msg('กรอกจังหวัด/เมืองที่อยู่ค่ะ');
        u.about = Object.assign({}, u.about || {}, { birthday: bd, location: loc, work: el.querySelector('#pgWork').value.trim().slice(0, 80), gender: g });
        u.aboutPrivacy = Object.assign({ email: 'onlyme', birthday: 'friends', location: 'friends', work: 'public', bio: 'public' }, u.aboutPrivacy || {});
        try { state.settings = state.settings || {}; state.settings.userAge = String(a); } catch (e) {}
        delete u.needProfile; saveState(); el.remove(); showToast('บันทึกข้อมูลแล้วค่ะ ยินดีต้อนรับ 💜', 'success');
      };
    }
    setInterval(() => {
      try {
        const u = (state.users || []).find(x => x.id === state.currentUserId);
        if (u && u.needProfile && !state.loggedOut && !u.about?.birthday) yukoShowProfGate(u); else if (u && u.needProfile && u.about?.birthday) { delete u.needProfile; saveState(); }
      } catch (e) {}
    }, 1500);
    function linkOrLoginExternalAccount({""")
open(path, 'w', encoding='utf-8').write(s)
