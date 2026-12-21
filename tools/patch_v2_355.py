import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.354.0';","const APP_VERSION = '2.355.0';")
rep("{ v: '2.354.0'", "{ v: '2.355.0', date: '2026-12-21', pub: ['⚔️ หน้าผลท้าตี (VS) โชว์ตัวละครคนของทั้งสองฝ่ายแล้ว: ใต้รูปเจ้าของและน้องแต่ละข้างจะมีตัวละครคน อาชีพ เลเวล และชุดที่ใส่ตอนสู้'], dev: ['duels.fh (ผู้ท้า) / duels.th (ผู้รับ) = huPub(); กฎ Firestore เพิ่ม; fallback ถ้ากฎยังไม่อัปเดตส่งแบบเดิม','duelResult(…, oppHu) เก็บ rec.me.hu/rec.op.hu; nfDuel side() เรียก rwHuMini(h,av,true) แบบ static'], items: [] },\n      { v: '2.354.0'")
rep(".rwHu .hh{font-size:20px;",".rwHu.st{position:static;margin:8px auto 0;animation:none;right:auto}.rwHu .hh{font-size:20px;")
rep("window.rwHuMini = function (h, av) {","window.rwHuMini = function (h, av, st) {")
rep("return '<div class=\"rwHu\" style=\"--hc:'","return '<div class=\"rwHu' + (st ? ' st' : '') + '\" style=\"--hc:'")
rep("window.rwPetHuman = {","window.rwHuPub = function () { return huPub(); };\n      window.rwPetHuman = {")
# create
rep("            await ref.set({ from: C.user.uid, fn: String(cu.displayName || cu.username || 'ผู้เล่น').slice(0, 40), fname: String(S.name || 'น้อง').slice(0, 30), fp: Math.min(1000, myPow()), to: to, tn: String((PL.d && PL.d.name) || '').slice(0, 30), st: 'pending', ts: Date.now() });",
"""            const dd = { from: C.user.uid, fn: String(cu.displayName || cu.username || 'ผู้เล่น').slice(0, 40), fname: String(S.name || 'น้อง').slice(0, 30), fp: Math.min(1000, myPow()), to: to, tn: String((PL.d && PL.d.name) || '').slice(0, 30), st: 'pending', ts: Date.now() }; const fh = huPub();
            if (fh) { try { await ref.set(Object.assign({ fh: fh }, dd)); } catch (e0) { if (e0 && e0.code === 'permission-denied') await ref.set(dd); else throw e0; } } else await ref.set(dd);""")
# accept
rep("ref.update({ st: 'done', tp: tp, tname: String(S.name || '').slice(0, 30), win: win, ts2: Date.now() }).then(function () { duelResult(win === 'to', S.name, g.fname, g.fn, tp, g.fp, g.from); })",
"var upd = { st: 'done', tp: tp, tname: String(S.name || '').slice(0, 30), win: win, ts2: Date.now() }, th0 = huPub(); (th0 ? ref.update(Object.assign({ th: th0 }, upd)).catch(function (e0) { if (e0 && e0.code === 'permission-denied') return ref.update(upd); throw e0; }) : ref.update(upd)).then(function () { duelResult(win === 'to', S.name, g.fname, g.fn, tp, g.fp, g.from, g.fh || null); })")
rep("duelResult(g.win === 'from', g.fname, g.tname || g.tn, g.tn || 'อีกฝั่ง', g.fp, g.tp, g.to);","duelResult(g.win === 'from', g.fname, g.tname || g.tn, g.tn || 'อีกฝั่ง', g.fp, g.tp, g.to, g.th || null);")
rep("function duelResult(win, me, opp, oppName, mp, op, oppUid) {","function duelResult(win, me, opp, oppName, mp, op, oppUid, oppHu) {")
rep("pi: (sk && sk.ic) || '🐾', pow: mp }, op: {","pi: (sk && sk.ic) || '🐾', pow: mp, hu: huPub() || null }, op: { hu: oppHu || null,")
# nfDuel side
rep("(w ? '<span style=\"position:absolute;left:50%;top:-14px;transform:translateX(-50%);font-size:20px\">👑</span>' : '') + '</div>","(w ? '<span style=\"position:absolute;left:50%;top:-14px;transform:translateX(-50%);font-size:20px\">👑</span>' : '') + '</div>' + (p.hu && window.rwHuMini ? window.rwHuMini(p.hu, p.av || '', true) : '') + '")
open(path,'w',encoding='utf-8').write(s)
