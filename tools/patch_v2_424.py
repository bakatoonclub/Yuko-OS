from pathlib import Path

app = Path('index.html')
text = app.read_text()


def replace(old, new):
    global text
    assert text.count(old) == 1, old
    text = text.replace(old, new)


replace("const APP_VERSION = '2.423.0';", "const APP_VERSION = '2.424.0';")
replace('const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      { v: '2.424.0', date: '2026-12-22', pub: ['เพิ่มปุ่มวงกลมบนวิดเจ็ตนาฬิกา และปรับฟีดกับไทม์ไลน์ให้อ่านง่ายขึ้น'], dev: ['รวมคีย์ลัด ลูกเล่น Discord และชวนเพื่อนในนาฬิกา และใช้สไตล์การ์ดเดียวกันในหน้าหลักและโปรไฟล์'], items: [] },""")
replace('#menuCardGrid{gap:8px!important}', """#menuCardGrid{gap:8px!important}
.rw-clock-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;padding-top:12px;border-top:1px solid rgba(148,163,184,.21)}
.rw-clock-bubble{display:grid;place-items:center;width:38px;height:38px;flex:0 0 auto;border-radius:50%;border:1px solid rgba(148,163,184,.24);background:#2a3148;color:#f1f5f9;transition:transform .2s,background .2s}
.rw-clock-bubble:hover,.rw-clock-bubble:focus-visible{transform:translateY(-2px);background:#41496b}
.rw-clock-bubble:active{transform:scale(.95)}
.rw-clock-bubble svg{width:18px;height:18px}
.rw-clock-bubble svg+span{display:none}
.rw-clock-bubble[data-clock-action="fx"]{color:#d8b4fe}
.rw-clock-bubble[data-clock-action="discord"]{color:#c7d2fe}
.rw-clock-bubble[data-clock-action="invite"]{color:#a7f3d0}
@media(prefers-reduced-motion:reduce){.rw-clock-bubble{transition:none}.rw-clock-bubble:hover,.rw-clock-bubble:active,.rw-clock-bubble:focus-visible{transform:none}}
:is(#feedPostsList,#pfTimelinePosts,#mpPostsList) article[data-pid]{
  border-radius:18px;border:1px solid rgba(148,163,184,.18);box-shadow:none;
  background:var(--rw-post-surface,#1c2130);padding:clamp(12px,2vw,18px);
}
:is(#feedPostsList,#pfTimelinePosts,#mpPostsList) article[data-pid]:hover{box-shadow:none}
:is(#feedPostsList,#pfTimelinePosts,#mpPostsList) article[data-pid] .y-media1{border-radius:14px;overflow:hidden}
:is(#feedPostsList,#pfTimelinePosts,#mpPostsList) article[data-pid]>p{margin-block:10px 12px;line-height:1.65}
:is(#feedPostsList,#pfTimelinePosts,#mpPostsList) article[data-pid] :is(button,a):focus-visible{outline:2px solid #a5b4fc;outline-offset:2px}
""")
anchor = "        const R = document.createElement('div'); R.id = 'rwDR';"
replace(anchor, """        const clockWidget = L.firstElementChild;
        const actions = document.createElement('div');
        actions.className = 'rw-clock-actions';
        actions.setAttribute('aria-label', 'ทางลัดนาฬิกา');
        const shortcuts = [
          ['keys', 'keyboard', '⌨', 'คีย์ลัดบนคอม'],
          ['fx', 'sliders-horizontal', '≋', 'ลูกเล่นและธีม'],
          ['discord', 'messages-square', '◈', 'Discord'],
          ['invite', 'user-plus', '+', 'ชวนเพื่อน'],
        ];
        for (const [id, icon, fallback, label] of shortcuts) {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'rw-clock-bubble';
          button.dataset.clockAction = id;
          button.title = label;
          button.setAttribute('aria-label', label);
          button.setAttribute('aria-haspopup', 'dialog');
          button.innerHTML = '<i data-lucide="' + icon + '" aria-hidden="true"></i><span aria-hidden="true">' + fallback + '</span>';
          actions.append(button);
        }
        clockWidget.append(actions);
        actions.addEventListener('click', event => {
          const button = event.target.closest('[data-clock-action]');
          const kind = button?.dataset.clockAction;
          if (!kind) return;
          if (kind === 'fx') { window.rwFxOpen?.(); return; }
          const dialogs = {
            keys: ['คีย์ลัดบนคอม', '<div class="grid grid-cols-2 gap-3 text-sm"><p>N · เขียนโพสต์</p><p>/ · ค้นหาเพื่อน</p><p>1 · หน้าแรก</p><p>2 · แชต</p><p>3 · โปรไฟล์</p><p>4 · ทางลัด</p><p>Esc · ปิดหน้าต่าง</p></div>', '', null],
            discord: ['ห้อง Discord', '<p class="text-sm">พูดคุยกับชุมชน RealWorld และแจ้งปัญหา</p>', 'เปิด Discord', () => window.rwOpenDiscord?.()],
            invite: ['ชวนเพื่อนมาเล่น', '<p class="text-sm">ส่งลิงก์ RealWorld ให้เพื่อน</p>', 'แชร์ลิงก์', () => window.quickShareApp?.()],
          };
          const [title, html, label, run] = dialogs[kind];
          window.rwMagic?.open({
            title, color: '#818cf8', html,
            footer: label ? '<button type="button" class="rw-slime" data-clock-confirm>' + label + '</button>' : '',
            onClick(event, close) {
              if (event.target.closest('[data-clock-confirm]')) { close(); run?.(); }
            },
          });
        });
        const R = document.createElement('div'); R.id = 'rwDR';""")
replace("        const kk = (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16) / 16; const room = Math.min(r.left - ax, window.innerWidth - r.right) - 36; const w = Math.max(0, Math.min(300 * kk, room));\n        if (w < 210 * kk) { document.body.classList.remove('rw-deskon'); return; }\n        document.body.classList.add('rw-deskon'); L.style.setProperty('--rwdw', w + 'px'); R.style.setProperty('--rwdw', w + 'px');\n        L.style.left = Math.max(ax + 18, r.left - w - 18) + 'px'; R.style.left = (r.right + 18) + 'px';", "        const scale = (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16) / 16;\n        const leftRoom = r.left - ax - 36, rightRoom = window.innerWidth - r.right - 36;\n        const placeLeft = leftRoom >= rightRoom;\n        const width = Math.min(300 * scale, Math.max(leftRoom, rightRoom));\n        if (width < 210) { document.body.classList.remove('rw-deskon'); return; }\n        document.body.classList.add('rw-deskon');\n        L.style.setProperty('--rwdw', width + 'px');\n        R.style.setProperty('--rwdw', width + 'px');\n        L.style.left = (placeLeft ? r.left - width - 18 : r.right + 18) + 'px';\n        R.style.left = (r.right + 18) + 'px';")
replace('        c.innerHTML = P(n.getHours()) + \':\' + P(n.getMinutes()) + \':\' + P(n.getSeconds()) + \'<span style="font-size:14px;color:#7dd3fc">.\' + P(Math.floor(n.getMilliseconds() / 10)) + \'</span>\';', "        c.textContent = P(n.getHours()) + ':' + P(n.getMinutes()) + ':' + P(n.getSeconds());")
replace("        on = !!ok; if (on) { mk(); tick(); if (!clockT) { const loop = function () { if (!on) { clockT = 0; return; } if (document.body.classList.contains('rw-deskon') && document.visibilityState === 'visible') tick(); clockT = requestAnimationFrame(loop); }; clockT = requestAnimationFrame(loop); } }\n        place();", "        on = !!ok;\n        if (on) {\n          mk();\n          tick();\n          if (!clockT) clockT = setInterval(() => {\n            if (document.body.classList.contains('rw-deskon') && document.visibilityState === 'visible') tick();\n          }, 1000);\n        } else if (clockT) {\n          clearInterval(clockT);\n          clockT = 0;\n        }\n        place();")
replace('.rw-clock-actions{display:flex;', 'body.rw-deskon #rwDL.rw-clock-inline{position:static;width:100%;max-height:none;overflow:visible;flex-direction:row;align-items:stretch}\n#rwDL.rw-clock-inline>.rwdc{flex:1;min-width:0}\n.rw-clock-actions{display:flex;')
replace("        if (width < 210) { document.body.classList.remove('rw-deskon'); return; }\n        document.body.classList.add('rw-deskon');\n        L.style.setProperty('--rwdw', width + 'px');", "        document.body.classList.add('rw-deskon');\n        const inline = width < 210;\n        L.classList.toggle('rw-clock-inline', inline);\n        if (inline) {\n          if (L.parentElement !== th) th.prepend(L);\n          return;\n        }\n        if (L.parentElement !== document.body) document.body.append(L);\n        L.style.setProperty('--rwdw', width + 'px');")
app.write_text(text)
