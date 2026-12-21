p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("const APP_VERSION = '2.308.0';","const APP_VERSION = '2.309.0';")
rep("APP_CHANGELOG = [\n","APP_CHANGELOG = [\n      { v: '2.309.0', date: '2026-12-21', pub: ['พิธีผูกพัน 💞 — เจอน้องครั้งแรกต้องตั้งชื่อให้น้องเพื่อทำพันธสัญญาว่าจะดูแลกัน (ทำครั้งเดียว ชื่อถูกจำถาวร)'], dev: ['pet: S.pact (ts) — ถ้าไม่มี และชื่อ=น้องแสง ไม่เคย rename → rwMagic พิธี (ปิดไม่ได้จนกว่าจะตั้งชื่อ: onClose เปิดซ้ำ); ผู้ใช้เดิมที่มีชื่อแล้วตั้ง pact เงียบๆ; รอ cloudSync สูงสุด 8 วิ กันถามคนที่มีน้องบน Cloud'], items: [] },\n")
rep("          build(); decay(); el.classList.add('on'); pos(); render(); if (!CATV) catLoad();\n","          build(); decay(); el.classList.add('on'); pos(); render(); if (!CATV) catLoad(); try { pactCheck(); } catch (e) {}\n")
fn = r"""      /* v2.309 พิธีผูกพัน: ครั้งแรกต้องตั้งชื่อให้น้อง = ทำพันธสัญญา */
      let pactOpenF = false, pactT0 = 0;
      function pactCheck() {
        if (!S || S.pact || pactOpenF) return; if (!pactT0) pactT0 = Date.now();
        if (S.name !== 'น้องแสง' || S.renames) { S.pact = Date.now(); save(); return; }
        const C = window.YukoCloud; if (C && C.ready && C.user && cuid() && !S.__csync && Date.now() - pactT0 < 8000) return;
        if (!window.rwMagic) return; pactOpenF = true;
        window.rwMagic.open({ title: '💞 พิธีผูกพัน', color: '#f472b6', html: '<div style="text-align:center"><div style="font-size:42px;animation:rwpPact 1.6s ease-in-out infinite">🕯️</div><style>@keyframes rwpPact{50%{transform:scale(1.15) rotate(6deg)}}</style><div style="font-weight:900;font-size:15px;margin-top:4px">น้องมาอยู่กับคุณแล้ว</div><div style="font-size:12.5px;color:#cbd5e1;line-height:1.6;margin:6px 0 10px">ตั้งชื่อให้น้องเพื่อเป็นพันธสัญญาว่าจะดูแลกันและกัน<br>ชื่อนี้น้องจะจำไว้ตลอดไป</div><input id="rwPactIn" maxlength="16" placeholder="ชื่อน้อง (ไม่เกิน 16 ตัวอักษร)" style="width:100%;height:46px;border-radius:999px;text-align:center;font-weight:800;font-size:16px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);color:#fff;outline:0"><button type="button" data-pact style="width:100%;height:48px;margin-top:10px;border-radius:999px;font-weight:900;background:linear-gradient(135deg,#f472b6,#a78bfa);color:#fff">💞 ทำพันธสัญญา</button></div>',
          onClick: function (e, close) { if (!e.target.closest('[data-pact]')) return; const inp = document.getElementById('rwPactIn'); const nm = String((inp && inp.value) || '').trim().slice(0, 16); if (!nm) { toast('ตั้งชื่อให้น้องก่อนนะ 💞'); try { inp && inp.focus(); } catch (x) {} return; } S.name = nm; S.pact = Date.now(); S.bond = (S.bond || 0) + 2; save(); try { cloudPush(true); } catch (x) {} close(); setTimeout(function () { try { render(); bubble('ยินดีที่ได้รู้จักนะ ' + (uname() || 'เจ้านาย') + ' ชื่อ "' + nm + '" เราจะอยู่ด้วยกันตลอดไป 💞', 5000); } catch (x) {} }, 600); },
          onClose: function () { pactOpenF = false; if (S && !S.pact) setTimeout(pactCheck, 500); } });
      }
"""
rep("      function build() {\n        if (built) return; built = true;\n", fn + "      function build() {\n        if (built) return; built = true;\n")
open(p,'w',encoding='utf8').write(s)
