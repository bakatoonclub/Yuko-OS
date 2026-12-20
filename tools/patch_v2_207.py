p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
mod=open('/tmp/claude-0/s/930439913531/scratchpad/qr/mod.txt',encoding='utf-8').read()
k=s.index("    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ =====")
s=s[:k]+mod+s[k:]
# drawer rows
rep('            <button type="button" id="ldVidSound"','            <button type="button" id="ldDonate" data-ld-action="donate" class="hidden w-full text-left px-3 py-2.5 rounded-xl bg-[#242526] text-xs font-semibold text-amber-200">💎 สนับสนุนนักพัฒนา</button>\n            <button type="button" id="ldDonCfg" data-ld-action="doncfg" class="hidden w-full text-left px-3 py-2.5 rounded-xl bg-[#242526] text-xs font-semibold text-slate-200">💎 ตั้งค่า/ตรวจสลิปผู้สนับสนุน (เจ้าของ)</button>\n            <button type="button" id="ldVidSound"')
rep("        else if (act === 'vidsound') {","        else if (act === 'donate') { setTimeout(() => window.rwDonate && window.rwDonate.open(), 80); }\n        else if (act === 'doncfg') { setTimeout(() => window.rwDonate && window.rwDonate.cfg(), 80); }\n        else if (act === 'vidsound') {")
rep("      try { const vb = document.getElementById('ldVidSound');","      try { window.rwDonRows && window.rwDonRows(); } catch (e) {}\n      try { const vb = document.getElementById('ldVidSound');")
# badge
rep("const tp = (u0 && window.rwIsTestName(u0.displayName))","const __su = (() => { try { const C = window.YukoCloud; const uid = u0 && (u0.cloudUid || (u0.id === state.currentUserId && C && C.user ? C.user.uid : '')); return uid && window.rwSupActive && window.rwSupActive(uid) ? ' <span class=\"inline-flex align-middle px-1.5 py-px rounded-full bg-gradient-to-r from-amber-300/25 to-fuchsia-400/25 border border-amber-300/50 text-amber-100 text-[9px] font-bold\" title=\"ผู้สนับสนุนนักพัฒนา\">💎 Supporter</span>' : ''; } catch (e) { return ''; } })();\n      const tp = __su + (u0 && window.rwIsTestName(u0.displayName)")
rep("บัญชีสำหรับทดสอบระบบเท่านั้น\">🧪 TEST</span>' : ''; return verifiedBadge0(who, compact) + tp;","บัญชีสำหรับทดสอบระบบเท่านั้น\">🧪 TEST</span>' : ''); return verifiedBadge0(who, compact) + tp;")
# gold sparkles
rep("const n = lite ? 6 : (big ? 22 : 12), cols = ['#fde68a', '#f9a8d4', '#a5b4fc', '#7dd3fc', '#fff'];","const sup = !!(window.rwIsSupporter && window.rwIsSupporter()); const n = lite ? 6 : (big ? 22 : 12) + (sup ? 10 : 0), cols = sup ? ['#fde68a', '#fbbf24', '#fff7ad', '#f59e0b', '#fff'] : ['#fde68a', '#f9a8d4', '#a5b4fc', '#7dd3fc', '#fff'];")
rep("const APP_VERSION = '2.206.1';","const APP_VERSION = '2.207.0';")
rep("      { v: '2.206.1',","      { v: '2.207.0', date: '2026-12-20', how: ['เมนูซ้าย › บัญชี & ความปลอดภัย › 💎 สนับสนุนนักพัฒนา (เจ้าของเปิดสวิตช์ถึงจะเห็น)', 'เจ้าของ: 💎 ตั้งค่า/ตรวจสลิป → ใส่เลขพร้อมเพย์ ยอด สิทธิ์ แล้วตรวจสลิปที่รออยู่'], pub: ['สนับสนุนนักพัฒนาผ่าน QR พร้อมเพย์ใส่ยอดให้ แนบสลิป แล้วรับป้าย 💎 Supporter และเอฟเฟกต์ประกายทอง', 'สลิปเดียวกันใช้ซ้ำไม่ได้ และลบรูปสลิปทิ้งหลังตรวจเสร็จ'], items: ['rwQr(qrcode-generator inline), rwPpPayload+CRC16, donations/slips/supporters rules, rwDonate open/cfg/queue'] },\n      { v: '2.206.1',")
open(p,'w',encoding='utf-8').write(s)
r=open('firestore.rules',encoding='utf-8').read()
a="    match /adminLog/{id} {"
assert r.count(a)==1
r=r.replace(a,"""    // v2.207 สนับสนุนนักพัฒนา: ผู้ใช้ส่งสลิปได้ของตัวเอง, เจ้าของระบบตรวจ/ให้สิทธิ์
    match /donations/{id} {
      allow read: if signedIn() && (resource.data.uid == request.auth.uid || ownerAcct());
      allow create: if signedIn() && !blocked() && emailOk() && inc().uid == request.auth.uid && id.split('_')[0] == request.auth.uid
        && inc().status == 'pending' && inc().amount is number && inc().amount >= 1 && inc().amount <= 100000
        && inc().slip is string && inc().slip.size() < 400000 && inc().hash is string && inc().hash.size() == 64
        && inc().keys().hasOnly(['uid', 'amount', 'slip', 'status', 'ts', 'hash', 'name']);
      allow update, delete: if ownerAcct();
    }
    match /slips/{h} {
      allow create: if signedIn() && !blocked() && h.size() == 64 && inc().uid == request.auth.uid && inc().keys().hasOnly(['uid', 'ts']);
      allow read: if ownerAcct();
    }
    match /supporters/{uid} {
      allow read: if signedIn();
      allow write: if ownerAcct();
    }
    match /adminLog/{id} {""")
open('firestore.rules','w',encoding='utf-8').write(r)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.206.1**","**v2.207.0**",1).rstrip('\n')+"\n- v2.207: สนับสนุนนักพัฒนา (QR พร้อมเพย์+สลิป+คิวตรวจมือ+Supporter) — ยังไม่ใช่ออโต้เต็มรูปแบบ ต้องมีคีย์ API ตรวจสลิป + Worker เขียน Firestore; ต้องวาง Rules ใหม่\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
