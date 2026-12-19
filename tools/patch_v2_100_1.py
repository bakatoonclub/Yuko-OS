"""v2.100.1 — แอดมินเห็นเวลาเข้าเป็นสมาชิก/เข้าใช้ล่าสุดแบบละเอียด — python3 tools/patch_v2_100_1.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.100.0';", "const APP_VERSION = '2.100.1';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.100.1', date: '2026-12-20', items: ['แผงแอดมิน: แสดงวันเวลาเข้าเป็นสมาชิกแบบละเอียด (วันที่ เวลา วินาที + นานมาแล้วกี่วัน) และเข้าใช้งานล่าสุด/ซิงก์ล่าสุดของแต่ละคน • ผู้ใช้เก่าที่ยังไม่มีข้อมูลจะเติมให้เองเมื่อเปิดแอปครั้งถัดไป'] },\n")
rep("""          createdAt: Number(u.createdAt || Date.now()),
          updatedAt: Date.now()""", """          createdAt: Number(u.createdAt || Date.now()),
          joinedAt: (() => { try { const c = window.YukoCloud && window.YukoCloud.user; return (c && u.cloudUid === c.uid && c.metadata && c.metadata.creationTime) ? Date.parse(c.metadata.creationTime) || 0 : 0; } catch (e) { return 0; } })() || undefined,
          lastLoginAt: (() => { try { const c = window.YukoCloud && window.YukoCloud.user; return (c && u.cloudUid === c.uid && c.metadata && c.metadata.lastSignInTime) ? Date.parse(c.metadata.lastSignInTime) || 0 : 0; } catch (e) { return 0; } })() || undefined,
          updatedAt: Date.now()""")
rep("updatedAt: Number(p.updatedAt || 0), mustRenameAt:", "updatedAt: Number(p.updatedAt || 0), createdAt: Number(p.createdAt || 0), joinedAt: Number(p.joinedAt || 0), lastLoginAt: Number(p.lastLoginAt || 0), mustRenameAt:")
rep("""<div class="text-[11px] text-slate-400 truncate">@${escapeHtml(r.username)}</div>${tags}</div>${roleCtl}</div>""", """<div class="text-[11px] text-slate-400 truncate">@${escapeHtml(r.username)}</div>${tags}</div>${roleCtl}</div>${admJoinInfo(r)}""")
rep("      let roster = [];", """      const admFmt = (t) => new Date(t).toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'medium' });
      const admAgo = (t) => { const d = Math.floor((Date.now() - t) / 86400000); return d <= 0 ? 'วันนี้' : d + ' วันที่แล้ว'; };
      function admJoinInfo(r) {
        const j = r.joinedAt || r.createdAt; const rows = [];
        rows.push(`📅 เข้าเป็นสมาชิก: ${j ? admFmt(j) + ' (' + admAgo(j) + ')' : 'ไม่ทราบ (จะเติมเมื่อผู้ใช้เปิดแอปครั้งถัดไป)'}`);
        if (r.lastLoginAt) rows.push(`🔑 เข้าสู่ระบบล่าสุด: ${admFmt(r.lastLoginAt)}`);
        if (r.updatedAt) rows.push(`🔄 ซิงก์ล่าสุด: ${admFmt(r.updatedAt)}`);
        rows.push(`🆔 uid: ${escapeHtml(r.uid)}`);
        return `<div class="mt-2 rounded-lg bg-slate-900/60 px-2.5 py-1.5 text-[11px] text-slate-300 space-y-0.5 break-all">${rows.join('<br>')}</div>`;
      }
      let roster = [];""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
