p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
# 1) ลบแบนเนอร์ผู้มาเยือนออกจากหน้าแรก
rep("""      const _gb = document.getElementById('guestWelcomeBanner');
      if (_gb) _gb.classList.toggle('hidden', !_isGuestVisitor);""","""      const _gb = document.getElementById('guestWelcomeBanner'); if (_gb) _gb.remove(); /* v2.299 ไม่มีโหมดผู้มาเยือน: ต้องสมัคร/ล็อกอินเท่านั้น */""")
# 2) หน้า welcome: สมัครสมาชิกเป็นปุ่มหลัก (ขึ้นก่อน) + ข้อความเน้นรูปโปรไฟล์
rep("""<button type="button" id="wgLogin" style="width:100%;margin-top:22px;padding:14px;border-radius:16px;background:#0ea5e9;color:#fff;font-weight:800;font-size:15px">เข้าสู่ระบบ</button>
    <button type="button" id="wgRegister" style="width:100%;margin-top:10px;padding:14px;border-radius:16px;background:#10b981;color:#052e1b;font-weight:800;font-size:15px">สมัครสมาชิกใหม่</button>""","""<button type="button" id="wgRegister" style="width:100%;margin-top:22px;padding:15px;border-radius:16px;background:linear-gradient(135deg,#34d399,#10b981);color:#052e1b;font-weight:900;font-size:16px;box-shadow:0 12px 28px -10px rgba(16,185,129,.7)">✨ สมัครสมาชิกใหม่ (ฟรี)</button>
    <div style="font-size:11px;color:#a7f3d0;margin-top:6px">สมัครเสร็จ ใส่รูปโปรไฟล์ + รูปปก แล้วเริ่มเล่นได้ทันที</div>
    <button type="button" id="wgLogin" style="width:100%;margin-top:12px;padding:13px;border-radius:16px;background:#0ea5e9;color:#fff;font-weight:800;font-size:14px">มีบัญชีแล้ว? เข้าสู่ระบบ</button>""")
# 3) เช็กลิสต์โปรไฟล์: ปิดไม่ได้จนกว่าจะครบ
rep("""if (done === items.length || (dis && Date.now() - dis < 86400000)) {""","""if (done === items.length) {""")
rep("""</div></div><button type="button" data-pcx="dis" class="text-slate-400 text-xs px-1">ไว้ทีหลัง</button></div>""","""</div></div></div>""")
# 4) ป๊อบอัพบังคับเริ่มต้นหลังล็อกอิน ถ้าโปรไฟล์ยังไม่ครบ (ครั้งละ 1 ครั้งต่อการเปิดแอป)
rep("    window.rwProfComplete = function () {","""    window.rwProfSetup = function () {
      try {
        if (window.__rwPsDone || !window.rwMagic) return; const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu) return;
        const av = cu.avatar || (state.settings && state.settings.userAvatar) || '', cv = cu.coverPhoto || (state.settings && state.settings.userCover) || '';
        const hasAv = !!(av && !/^data:image\\/svg/.test(av) && av !== AVATAR_URL), hasCv = !!cv, hasBio = !!(String(cu.bio || '').trim() || String((cu.about && cu.about.bio) || '').trim());
        if (hasAv && hasCv && hasBio) { window.__rwPsDone = 1; return; }
        window.__rwPsDone = 1;
        const row = (ok, t, a) => '<button type="button" data-ps="' + a + '" style="width:100%;display:flex;justify-content:space-between;align-items:center;margin-top:8px;padding:12px 14px;border-radius:16px;font-weight:800;font-size:14px;color:' + (ok ? '#a7f3d0' : '#0f172a') + ';background:' + (ok ? 'rgba(16,185,129,.16)' : '#fff') + '"><span>' + (ok ? '✓ ' : '+ ') + t + '</span><span>' + (ok ? 'เรียบร้อย' : 'ใส่เลย ›') + '</span></button>';
        window.rwMagic.open({ title: '🌟 ทำโปรไฟล์ให้ครบ', color: '#a78bfa', html: '<div style="font-size:12.5px;color:#cbd5e1;line-height:1.6">ยินดีต้อนรับสู่ RealWorld! คนที่มีรูปและข้อมูลครบ เพื่อนจะจำได้และทักเยอะกว่า</div>' + row(hasAv, '📸 รูปโปรไฟล์', 'av') + row(hasCv, '🖼️ รูปปก', 'cv') + row(hasBio, '✍️ แนะนำตัวสั้นๆ', 'info'), onClick: function (e, close) { const b = e.target.closest('[data-ps]'); if (!b) return; close(); try { switchTab('profile'); } catch (x) {} setTimeout(function () { const a = b.dataset.ps; if (a === 'av') document.getElementById('pfAvatarInput')?.click(); else if (a === 'cv') document.getElementById('pfCoverInput')?.click(); else if (typeof openProfileModal === 'function') openProfileModal(); }, 350); } });
      } catch (e) {}
    };
    setInterval(function () { if (!window.__rwPsDone && state.currentUserId) setTimeout(window.rwProfSetup, 4000); }, 12000);
    window.rwProfComplete = function () {""")
rep("const APP_VERSION = '2.298.0';","const APP_VERSION = '2.299.0';")
a="      { v: '2.298.0', date: '2026-12-21', how:"
rep(a,"      { v: '2.299.0', date: '2026-12-21', how: ['ลบโหมดผู้มาเยือนออก: ต้องสมัครสมาชิก/เข้าสู่ระบบเท่านั้น หน้าต้อนรับเน้นปุ่ม \"สมัครสมาชิกใหม่\" เป็นหลัก', 'หลังเข้าระบบ ถ้าโปรไฟล์ยังไม่ครบ จะเด้งการ์ดให้ใส่ รูปโปรไฟล์ / รูปปก / แนะนำตัว และเช็กลิสต์ในโปรไฟล์ปิดทิ้งไม่ได้จนกว่าจะครบ'], items: ['rwProfSetup (rwMagic)', 'ลบ guestWelcomeBanner'] },\n"+a)
open(p,'w',encoding='utf8').write(s)
