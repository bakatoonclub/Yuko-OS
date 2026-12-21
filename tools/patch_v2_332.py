p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.331.0';","const APP_VERSION = '2.332.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.332.0', date: '2026-12-21', pub: ['🔔 กดแจ้งเตือนจากระบบแล้วเห็นรายละเอียดของแจ้งเตือนนั้นจริงๆ (ข้อความเต็ม เวลา ผู้ส่ง) ไม่เด้งไปหน้าประวัติอัปเดตอีก — ถ้าเป็นประกาศอัปเดตเวอร์ชันจึงมีปุ่มเปิดประวัติอัปเดตให้เลือกเอง'], dev: ['renderNotificationsTab click: tp===system → nfDetail(hit) (rwMagic: title/body/เวลา เต็ม; ปุ่ม "📜 ดูประวัติอัปเดต" เฉพาะเมื่อ title/body ตรง /อัปเดต|เวอร์ชัน|update|v\\\\d/i; fallback alert-style ผ่าน showToast ถ้าไม่มี rwMagic)'], items: [] },
""")
rep("          else if (tp === 'system') { if (typeof openChangelogModal === 'function') openChangelogModal(); }","          else if (tp === 'system') { nfDetail(hit); }")
rep("    document.querySelectorAll('.nf-ftab').forEach(b => b.addEventListener('click', () => {","""    function nfDetail(n) {
      try {
        if (!n) return; const esc = escapeHtml, t = new Date(n.ts || Date.now()), when = t.toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' }) + ' เวลา ' + String(t.getHours()).padStart(2, '0') + ':' + String(t.getMinutes()).padStart(2, '0') + ' น.';
        const isUpd = /อัปเดต|เวอร์ชัน|update|\\bv\\d/i.test(String(n.title || '') + ' ' + String(n.body || ''));
        if (!window.rwMagic) { showToast(String(n.title || '') + ' ' + String(n.body || '')); return; }
        window.rwMagic.open({ title: esc(n.title || 'การแจ้งเตือน'), color: '#a78bfa', html: '<div style="padding:4px 2px"><div style="display:flex;align-items:center;gap:10px"><img src="icons/icon-192.png" style="width:44px;height:44px;border-radius:12px"><div style="font-size:12px;color:#94a3b8">' + esc(n.fromName || 'RealWorld') + '<br>' + esc(when) + '</div></div><div style="margin-top:12px;font-size:14px;line-height:1.6;white-space:pre-wrap;color:#e2e8f0">' + (esc(n.body || '') || '<span style="color:#94a3b8">(ไม่มีรายละเอียดเพิ่มเติม)</span>') + '</div>' + (isUpd ? '<button type="button" data-nfcl="1" style="margin-top:14px;width:100%;padding:11px;border-radius:14px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);font-weight:700;font-size:13px">📜 ดูประวัติอัปเดต</button>' : '') + '</div>', onClick: function (e) { const b = e.target.closest && e.target.closest('[data-nfcl]'); if (b && typeof openChangelogModal === 'function') openChangelogModal(); } });
      } catch (e) { showToast(String((n && n.title) || '')); }
    }
    document.querySelectorAll('.nf-ftab').forEach(b => b.addEventListener('click', () => {""")
open(p,'w',encoding='utf8').write(s)
