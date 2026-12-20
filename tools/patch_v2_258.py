p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
# rename: 2 free + ticket item
rep("else if (k === 'rename') { const nn = window.prompt('ตั้งชื่อน้อง (ไม่เกิน 16 ตัวอักษร)', S.name); if (nn && nn.trim()) { S.name = nn.trim().slice(0, 16);","else if (k === 'rename') { const free = (S.renames || 0) < 2; if (!free && !(S.inv && S.inv.i_rename > 0)) { toast('เปลี่ยนชื่อฟรีครบ 2 ครั้งแล้ว ซื้อ 🏷️ บัตรเปลี่ยนชื่อได้ที่ตลาด'); return; } const nn = window.prompt('ตั้งชื่อน้อง (ไม่เกิน 16 ตัวอักษร)' + (free ? ' — เหลือเปลี่ยนฟรี ' + (2 - (S.renames || 0)) + ' ครั้ง' : ' — ใช้บัตรเปลี่ยนชื่อ 1 ใบ'), S.name); if (nn && nn.trim()) { if (free) S.renames = (S.renames || 0) + 1; else S.inv.i_rename--; S.name = nn.trim().slice(0, 16);")
rep("        chr: [","""        tool: [
          { id: 'i_rename', ic: '🏷️', n: 'บัตรเปลี่ยนชื่อน้อง', p: 150, d: 'เปลี่ยนชื่อน้องได้ 1 ครั้ง (ใช้ตอนกด ✏️)' }
        ],
        chr: [""")
rep("const cons = it.g === 'food' || it.g === 'treat' || it.g === 'med' || it.g === 'toy';","const cons = it.g === 'food' || it.g === 'treat' || it.g === 'med' || it.g === 'toy' || it.g === 'tool';")
rep("else if (it.g === 'toy') { if (S.sick) { toast('น้องไม่สบาย พักก่อนนะ'); return; }","else if (it.g === 'tool') { toast('ใช้ตอนกดปุ่ม ✏️ เปลี่ยนชื่อ ในแผงน้อง'); return; }\n        else if (it.g === 'toy') { if (S.sick) { toast('น้องไม่สบาย พักก่อนนะ'); return; }")
rep("['deco', '🪴 ตกแต่งฉาก']]","['deco', '🪴 ตกแต่งฉาก'], ['tool', '🏷️ พิเศษ']]")
rep("if (showC('deco')) h += ","if (showC('tool')) h += '<div class=\"mks\">🏷️ ของใช้พิเศษ</div><div class=\"mkg\">' + MK.tool.map(function (it) { return cell(it, '<button type=\"button\" data-mk=\"buy\" data-id=\"' + it.id + '\"><span class=\"rwc\">RW</span> ' + it.p + '</button>'); }).join('') + '</div>';\n          if (showC('deco')) h += ")
# coin info sheet
rep("      function mkPreview(id) {","""      function coinInfo() {
        mkInit(); const E = earnDay(); const old = document.getElementById('rwCoinSh'); if (old) old.remove(); mkCss();
        const w = document.createElement('div'); w.id = 'rwCoinSh'; w.style.cssText = 'position:fixed;inset:0;z-index:9600;display:flex;align-items:flex-end;justify-content:center;background:rgba(2,6,23,.7);backdrop-filter:blur(8px);opacity:0;transition:opacity .3s';
        const rows = [['⏱', 'ออนไลน์ในแอป', 'ทุก 10 นาทีที่ใช้งานจริง +1', (E.online || 0) + '/30'], ['📅', 'เช็กอินรายวัน', 'เปิดแอปวันใหม่ +5', 'ทุกวัน'], ['🎾', 'เล่นกับน้อง', 'ครั้งละ +1', (E.play || 0) + '/10'], ['💞', 'ดูแลครบ', 'ให้อาหาร + เล่นในวันเดียวกัน +3', (E.care || 0) + '/3']];
        w.innerHTML = '<div style="width:min(520px,100%);max-height:80vh;overflow:auto;border-radius:26px 26px 0 0;background:linear-gradient(170deg,#1e1b4b,#0f172a);border:1px solid rgba(165,180,252,.25);padding:18px 16px calc(20px + env(safe-area-inset-bottom));color:#e2e8f0;translate:0 40px;transition:translate .45s cubic-bezier(.2,1.1,.3,1)"><div style="text-align:center"><div style="font-size:12px;color:#94a3b8">เหรียญของคุณ</div><div style="font-size:34px;font-weight:900"><span class="rwc">RW</span> ' + (S.coins || 0) + '</div><div style="font-size:12px;color:#a5b4fc;margin-top:2px">RW ย่อมาจาก RealWorld ใช้ซื้อของในตลาดสัตว์เลี้ยง</div></div><div style="font-size:11px;letter-spacing:.12em;color:#94a3b8;margin:14px 2px 6px;font-weight:800">หาได้จากไหน (ยิ่งอยู่ในแอปนานยิ่งได้)</div>' + rows.map(function (r) { return '<div style="display:flex;align-items:center;gap:10px;padding:10px 12px;margin-top:6px;border-radius:14px;background:rgba(255,255,255,.06)"><span style="font-size:22px">' + r[0] + '</span><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:800">' + r[1] + '</div><div style="font-size:11px;color:#94a3b8">' + r[2] + '</div></div><div style="font-size:12px;font-weight:800;color:#fde68a">วันนี้ ' + r[3] + '</div></div>'; }).join('') + '<div style="margin-top:12px;padding:10px 12px;border-radius:14px;background:rgba(236,72,153,.12);font-size:12px;color:#fbcfe8">🎁 ส่งเหรียญให้เพื่อน: เร็วๆ นี้ (ส่งแล้วเพื่อนจะได้แจ้งเตือนที่รูปกระดิ่งและในกล่องแจ้งเตือนน้อง)</div><button type="button" id="rwCoinX" style="width:100%;margin-top:12px;padding:11px;border-radius:14px;background:rgba(255,255,255,.1);font-weight:800">ปิด</button></div>';
        document.body.appendChild(w); requestAnimationFrame(function () { w.style.opacity = '1'; const c = w.firstChild; if (c) c.style.translate = '0 0'; });
        w.addEventListener('click', function (e) { if (e.target === w || e.target.id === 'rwCoinX') { w.style.opacity = '0'; setTimeout(function () { w.remove(); }, 300); } });
      }
      document.addEventListener('click', function (e) { const c = e.target.closest && e.target.closest('.mkco,[data-coin]'); if (c && S) { e.stopPropagation(); coinInfo(); } }, true);
      function mkPreview(id) {""")
rep("' • <span class=\"rwc\">RW</span> ' + (S.coins || 0)","' • <span data-coin=\"1\" style=\"cursor:pointer\"><span class=\"rwc\">RW</span> ' + (S.coins || 0) + ' ⓘ</span>'")
s=s.replace("const APP_VERSION = '2.257.0';","const APP_VERSION = '2.258.0';")
a="      { v: '2.257.0',"; assert s.count(a)==1
s=s.replace(a,"      { v: '2.258.0', date: '2026-12-20', how: ['เปลี่ยนชื่อน้องฟรี 2 ครั้ง หลังจากนั้นใช้ 🏷️ บัตรเปลี่ยนชื่อ (150 RW) จากตลาด', 'แตะปุ่มเหรียญ RW (ในแผงน้อง ตลาด) ดูว่าได้เหรียญจากไหน และยอดที่ได้วันนี้'], pub: ['เปลี่ยนชื่อน้องฟรี 2 ครั้ง และดูแหล่งที่มาของ RW ได้'], items: ['เปลี่ยนชื่อน้องฟรี 2 ครั้ง มีบัตรเปลี่ยนชื่อ และกดดูแหล่งที่มาของเหรียญ RW ได้'] },\n"+a)
open(p,'w',encoding='utf-8').write(s)
