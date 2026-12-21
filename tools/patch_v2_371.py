import sys,re
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.370.0';","const APP_VERSION = '2.371.0';")
rep("{ v: '2.370.0'", "{ v: '2.371.0', date: '2026-12-21', pub: ['👥 การ์ดสมาชิกปาร์ตี้แบบใหม่: เห็นเลเวล หลอด EXP ยศ (🌱ผู้มาเยือน → 🧭นักเดินทาง → ⚔️นักผจญภัย → 🛡️อัศวินมิติ → 🌟วีรชน → 👑ตำนานแห่งอีเทอเรีย) บรรดาศักดิ์ตามอาชีพ และน้องสัตว์เลี้ยงของแต่ละคนยืนข้างตัวเจ้าของ ทำท่าน่ารักต่างกัน (กระโดด โยกตัว พิงเจ้าของ) มีหัวใจลอย'], dev: ['memRow() ใหม่: ใช้ข้อมูลเดิมจาก pets/{uid} (plv, bond, hu.c, skin, eq) — ไม่มีฟิลด์/กฎใหม่', 'rankOf(plv) ตาราง 6 ยศ (1/5/10/20/35/50), EXP bar = (bond%10)/10, ท่าน้องเลือกจากแฮช uid; CSS ฉีดครั้งเดียว #rwPcCss; เคารพ prefers-reduced-motion'], items: [] },\n      { v: '2.370.0'")
a=s.index("      function memRow(uid, lead, amLead) {"); b=s.index("      function body() {",a)
new = r"""      /* v2.371 การ์ดสมาชิกปาร์ตี้: ยศ/บรรดาศักดิ์/EXP + น้องยืนข้างเจ้าของ */
      const RANKS = [[50, '👑', 'ตำนานแห่งอีเทอเรีย', '#f472b6'], [35, '🌟', 'วีรชน', '#fbbf24'], [20, '🛡️', 'อัศวินมิติ', '#a78bfa'], [10, '⚔️', 'นักผจญภัย', '#60a5fa'], [5, '🧭', 'นักเดินทาง', '#34d399'], [1, '🌱', 'ผู้มาเยือน', '#94a3b8']];
      function rankOf(lv) { for (let i = 0; i < RANKS.length; i++) if (lv >= RANKS[i][0]) return RANKS[i]; return RANKS[RANKS.length - 1]; }
      const HUT = { med: ['🧑‍⚕️', 'ผู้เยียวยาแห่งทีม'], chef: ['🧑‍🍳', 'เชฟมิติ'], guard: ['🛡️', 'ผู้พิทักษ์ทีม'], gamb: ['🎲', 'นักเสี่ยงโชค'] };
      function pcCss() {
        if (document.getElementById('rwPcCss')) return; const c = document.createElement('style'); c.id = 'rwPcCss';
        c.textContent = '.rwPc{display:flex;align-items:center;gap:10px;padding:10px 8px;margin-top:8px;border-radius:16px;background:linear-gradient(135deg,rgba(255,255,255,.07),rgba(255,255,255,.03));border:1px solid var(--rc);box-shadow:0 0 14px -6px var(--rc)}'
          + '.rwPc .st{position:relative;flex:none;width:104px;height:76px}.rwPc .ow{position:absolute;left:2px;bottom:4px;width:54px;height:54px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px var(--rc)}.rwPc .cr{position:absolute;left:19px;top:-4px;font-size:15px}'
          + '.rwPc .pt{position:absolute;right:-6px;bottom:-14px;width:92px;height:104px;transform:scale(.56);transform-origin:bottom right;pointer-events:none}.rwPc .pt .rwpv{margin:0!important}.rwPc .pe{position:absolute;right:6px;bottom:6px;font-size:30px}'
          + '.rwPc .pt,.rwPc .pe{animation:rwPcHop 1.6s ease-in-out infinite}.rwPc.p1 .pt,.rwPc.p1 .pe{animation:rwPcSway 2.2s ease-in-out infinite}.rwPc.p2 .pt,.rwPc.p2 .pe{animation:rwPcNuz 2.6s ease-in-out infinite}.rwPc.p3 .pt,.rwPc.p3 .pe{animation:rwPcBob 1.2s ease-in-out infinite}'
          + '.rwPc .hr{position:absolute;right:30px;top:-6px;font-size:13px;opacity:0;animation:rwPcHr 3.2s ease-out infinite}'
          + '.rwPc .in{flex:1;min-width:0}.rwPc .rk{display:inline-block;padding:1px 8px;border-radius:999px;font-size:10.5px;font-weight:800;color:#0f172a;background:var(--rc)}.rwPc .ti{font-size:11px;font-style:italic;color:#fcd34d;margin-top:2px}.rwPc .xb{height:7px;border-radius:99px;background:rgba(255,255,255,.12);overflow:hidden;margin-top:5px}.rwPc .xb i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#a78bfa,#38bdf8)}'
          + '@keyframes rwPcHop{0%,100%{translate:0 0}40%{translate:0 -9px}55%{translate:0 0}70%{translate:0 -4px}}@keyframes rwPcSway{0%,100%{rotate:-6deg}50%{rotate:6deg}}@keyframes rwPcNuz{0%,100%{translate:0 0}50%{translate:-10px 0}}@keyframes rwPcBob{0%,100%{translate:0 0;scale:1}50%{translate:0 2px;scale:1 .93}}@keyframes rwPcHr{0%{opacity:0;translate:0 6px}20%{opacity:1}100%{opacity:0;translate:6px -16px}}'
          + '@media (prefers-reduced-motion:reduce){.rwPc .pt,.rwPc .pe,.rwPc .hr{animation:none!important}}';
        document.head.appendChild(c);
      }
      function memRow(uid, lead, amLead) {
        pcCss(); const u = uOf(uid), pt = petC[uid], me = (CU() || {}).user && CU().user.uid === uid; const name = (u && (u.displayName || u.username)) || (pt && pt.owner) || 'สมาชิก'; const on = u ? isUserOnline(u) : false;
        const lv = pt ? Math.max(1, pt.plv || 1) : 1, rk = rankOf(lv), bd = pt ? (pt.bond || 0) % 10 : 0, hc = pt && pt.hu && pt.hu.c && HUT[pt.hu.c] ? HUT[pt.hu.c] : null; let hh = 0; for (let i = 0; i < uid.length; i++) hh = (hh * 31 + uid.charCodeAt(i)) >>> 0;
        let petH = '<span class="pe">🐾</span>'; try { if (pt && window.rwPetMini) { const m = window.rwPetMini({ skin: pt.skin, eq: pt.eq }); if (m) petH = '<div class="pt">' + m + '</div>'; } } catch (e) {}
        return '<div class="rwPc p' + (hh % 4) + '" style="--rc:' + rk[3] + '"><div class="st"><img class="ow" src="' + esc((u && u.avatar) || 'icons/icon-192.png') + '" alt="">' + (lead ? '<span class="cr">👑</span>' : '') + petH + (pt ? '<span class="hr">💗</span>' : '') + '</div>'
          + '<div class="in"><div style="font-weight:800;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(name) + (me ? ' <span style="color:#a5b4fc;font-weight:600">(คุณ)</span>' : '') + '</div><span class="rk">' + rk[1] + ' ' + rk[2] + '</span>' + (hc ? '<div class="ti">“' + hc[1] + '”</div>' : '')
          + '<div style="font-size:11px;color:#cbd5e1;margin-top:3px">Lv ' + lv + ' • ' + (pt ? '🐾 ' + esc(pt.name || '') : (petC[uid] === undefined ? '…' : 'ยังไม่มีข้อมูลน้อง')) + (hc ? ' • ' + hc[0] : '') + '</div><div class="xb" title="EXP ' + bd + '/10"><i style="width:' + (bd * 10) + '%"></i></div><div style="font-size:10.5px;color:#94a3b8;margin-top:3px">' + (on ? '🟢 ออนไลน์' : '⚪ ออฟไลน์') + '</div></div>'
          + (amLead && !me ? '<button type="button" data-pt="kick" data-u="' + esc(uid) + '" style="padding:6px 10px;border-radius:10px;background:rgba(248,113,113,.18);color:#fca5a5;font-size:12px;flex:none">เตะ</button>' : '') + '</div>';
      }
"""
s=s[:a]+new+s[b:]
open(path,'w',encoding='utf-8').write(s)
