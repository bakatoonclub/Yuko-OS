"""v2.105.0 — แอดมินเห็นที่มาการสมัคร: วิธีสมัคร ลิงก์เชิญ/เว็บที่มา เครื่อง และบัญชีที่ใช้เครื่องเดียวกัน — python3 tools/patch_v2_105.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.104.0';", "const APP_VERSION = '2.105.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.105.0', date: '2026-12-20', items: ['แผงแอดมิน: เห็นที่มาของสมาชิก — สมัครด้วยอะไร (อีเมล/Google) เข้ามาจากลิงก์เชิญของใคร หรือเว็บไหน หรือเข้าตรง • ชนิดเครื่อง/เบราว์เซอร์/ภาษา/เขตเวลา • เตือนเมื่อหลายบัญชีสมัครจากเครื่องเดียวกัน', 'ต้องอัปเดต Firestore Rules (ส่วน signups) • ไม่เก็บ IP/พิกัด — ควรระบุในนโยบายความเป็นส่วนตัว'] },\n")
rep("    const OWNER_EMAIL = ", """    // v2.105.0 จดที่มาของการเข้าครั้งแรก + รหัสเครื่อง (ใช้ตอนสมัครบัญชี Cloud)
    const YUKO_ORIGIN = (function () {
      try {
        let o = JSON.parse(localStorage.getItem('yuko_origin') || 'null');
        if (!o) {
          const q = new URLSearchParams(location.search);
          let rh = ''; try { rh = document.referrer ? new URL(document.referrer).host : ''; } catch (e) {}
          o = { firstAt: Date.now(), ref: (q.get('ref') || q.get('utm_source') || '').slice(0, 40), inviter: (q.get('cu') || '').slice(0, 40), addfriend: (q.get('addfriend') || '').slice(0, 40), via: rh === location.host ? '' : rh.slice(0, 80), landing: (location.pathname + (Array.from(q.keys()).length ? '?' + Array.from(q.keys()).join('&') : '')).slice(0, 80) };
          localStorage.setItem('yuko_origin', JSON.stringify(o));
        }
        if (!localStorage.getItem('yuko_device_id')) { const a = new Uint8Array(12); crypto.getRandomValues(a); localStorage.setItem('yuko_device_id', 'dv_' + Array.from(a, b => b.toString(16).padStart(2, '0')).join('')); }
        return Object.assign({}, o, { deviceId: localStorage.getItem('yuko_device_id') });
      } catch (e) { return { deviceId: '' }; }
    })();
    const OWNER_EMAIL = """)
rep("""      window.addEventListener('yukocloud:linked', () => { C.startRoleSync(); });""", """      window.addEventListener('yukocloud:linked', () => { C.startRoleSync(); });
      window.addEventListener('yukocloud:linked', async () => { // v2.105.0 บันทึกที่มาการสมัคร (ครั้งเดียวต่อบัญชี)
        try {
          const uid = myUid(); if (!uid || !C.db) return; const ref = C.db.collection('signups').doc(uid);
          if ((await ref.get()).exists) return;
          const pr = (C.user.providerData && C.user.providerData[0] && C.user.providerData[0].providerId) || 'password';
          const ua = navigator.userAgent || '';
          const dev = /iPad/.test(ua) ? 'iPad' : /iPhone/.test(ua) ? 'iPhone' : /Android/.test(ua) ? 'Android' : /Windows/.test(ua) ? 'Windows' : /Mac/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : 'อื่นๆ';
          const br = /Edg\\//.test(ua) ? 'Edge' : /CriOS|Chrome\\//.test(ua) ? 'Chrome' : /FxiOS|Firefox\\//.test(ua) ? 'Firefox' : /Safari\\//.test(ua) ? 'Safari' : 'อื่นๆ';
          await ref.set({ uid, at: Date.now(), method: pr, deviceId: YUKO_ORIGIN.deviceId || '', ref: YUKO_ORIGIN.ref || '', inviter: YUKO_ORIGIN.inviter || '', addfriend: YUKO_ORIGIN.addfriend || '', via: YUKO_ORIGIN.via || '', landing: YUKO_ORIGIN.landing || '', firstSeenAt: YUKO_ORIGIN.firstAt || 0, device: dev, browser: br, pwa: Boolean(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches), lang: (navigator.language || '').slice(0, 12), tz: (Intl.DateTimeFormat().resolvedOptions().timeZone || '').slice(0, 40), screen: screen.width + 'x' + screen.height });
        } catch (e) {}
      });""")
rep("""        roster = [];
        us.forEach(d => {""", """        let sg = {}; try { const ss = await C.db.collection('signups').limit(1000).get(); ss.forEach(d => { sg[d.id] = d.data() || {}; }); } catch (e) {}
        const devCount = {}; Object.values(sg).forEach(x => { if (x.deviceId) (devCount[x.deviceId] = devCount[x.deviceId] || []).push(x.uid); });
        window.__admSg = sg; window.__admDev = devCount;
        roster = [];
        us.forEach(d => {""")
rep("""      function admJoinInfo(r) {""", """      function admSrcInfo(r) {
        const x = (window.__admSg || {})[r.uid]; if (!x) return '<div class="mt-1 text-[11px] text-slate-500">📍 ที่มาการสมัคร: ไม่มีข้อมูล (สมัครก่อนมีระบบนี้ — จะบันทึกเมื่อเขาเปิดแอปครั้งถัดไป)</div>';
        const meth = x.method === 'google.com' ? 'Google' : (x.method === 'password' ? 'อีเมล+รหัสผ่าน' : x.method || '-');
        const invName = x.inviter ? ((roster.find(q => q.uid === x.inviter) || {}).displayName || x.inviter) : '';
        const from = invName ? `ลิงก์เชิญ/QR ของ ${escapeHtml(invName)}` : x.addfriend ? `ลิงก์เพิ่มเพื่อน @${escapeHtml(x.addfriend)}` : x.ref ? `ลิงก์ ref=${escapeHtml(x.ref)}` : x.via ? `มาจากเว็บ ${escapeHtml(x.via)}` : 'เข้าตรง (พิมพ์ลิงก์/บุ๊กมาร์ก/แอปที่ติดตั้ง)';
        const same = x.deviceId ? ((window.__admDev || {})[x.deviceId] || []).filter(u => u !== r.uid) : [];
        const sameTxt = same.length ? `<div class="text-amber-200">⚠️ สมัครจากเครื่องเดียวกับ ${same.length} บัญชีอื่น: ${same.map(u => escapeHtml((roster.find(q => q.uid === u) || {}).displayName || u)).join(', ')}</div>` : '<div class="text-emerald-300/80">✓ ไม่พบบัญชีอื่นที่ใช้เครื่องเดียวกัน</div>';
        return `<div class="mt-1 rounded-lg bg-slate-900/60 px-2.5 py-1.5 text-[11px] text-slate-300 space-y-0.5 break-all">📍 สมัครด้วย: ${escapeHtml(meth)}<br>🔗 เข้ามาจาก: ${from}<br>📱 เครื่อง: ${escapeHtml(x.device || '-')} • ${escapeHtml(x.browser || '-')}${x.pwa ? ' • แอปติดตั้ง (PWA)' : ''} • ${escapeHtml(x.lang || '')} • ${escapeHtml(x.tz || '')} • จอ ${escapeHtml(x.screen || '')}${x.firstSeenAt ? `<br>🕐 เปิดเว็บครั้งแรก: ${admFmt(x.firstSeenAt)}` : ''}${sameTxt}</div>`;
      }
      function admJoinInfo(r) {""")
rep("""        return `<div class="mt-2 rounded-lg bg-slate-900/60 px-2.5 py-1.5 text-[11px] text-slate-300 space-y-0.5 break-all">${rows.join('<br>')}</div>`;""", """        return `<div class="mt-2 rounded-lg bg-slate-900/60 px-2.5 py-1.5 text-[11px] text-slate-300 space-y-0.5 break-all">${rows.join('<br>')}</div>` + admSrcInfo(r);""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
