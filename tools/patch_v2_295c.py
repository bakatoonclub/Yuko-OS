p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("""        </div>
      </div>
    </div>
    <div id="fbLeftDrawerBackdrop" class="flex-1"></div>""","""        </div>
        <div id="rwAbout" class="rw-about">
          <div class="rwa-top"><div class="rwa-logo">RW</div><div class="rwa-t"><b>RealWorld</b><span id="rwaVer">v</span></div><span class="rwa-ok" id="rwaState">● ล่าสุด</span></div>
          <div class="rwa-row"><button type="button" id="rwaChk" class="rwa-b pri">🔄 ตรวจสอบอัปเดต</button><button type="button" id="rwaLog" class="rwa-b">📜 มีอะไรใหม่</button></div>
          <div class="rwa-c">© <span id="rwaYr">2026</span> RealWorld · Yuko OS<br>สงวนลิขสิทธิ์ ห้ามคัดลอกหรือนำไปใช้โดยไม่ได้รับอนุญาต<br>พัฒนาด้วย ♥ โดยทีม RealWorld</div>
        </div>
      </div>
    </div>
    <div id="fbLeftDrawerBackdrop" class="flex-1"></div>""")
rep("""    window.yukoTryAutoUpdate = tryAutoUpdate;""","""    window.yukoTryAutoUpdate = tryAutoUpdate;
    (function () {
      const st = document.createElement('style'); st.textContent = '.rw-about{margin:6px 0 90px;padding:14px;border-radius:20px;background:linear-gradient(145deg,rgba(244,114,182,.10),rgba(167,139,250,.08));border:1px solid rgba(255,255,255,.09)}.rwa-top{display:flex;align-items:center;gap:10px}.rwa-logo{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;font-weight:900;color:#fff;background:linear-gradient(135deg,#f472b6,#a78bfa);box-shadow:0 8px 20px -8px rgba(244,114,182,.7)}.rwa-t{flex:1;display:flex;flex-direction:column;line-height:1.25}.rwa-t b{color:#fff;font-size:14px}.rwa-t span{color:#a5adc2;font-size:12px;font-family:ui-monospace,monospace}.rwa-ok{font-size:11px;font-weight:700;color:#6ee7b7;background:rgba(16,185,129,.14);border:1px solid rgba(16,185,129,.3);padding:3px 9px;border-radius:999px}.rwa-ok.new{color:#fcd34d;background:rgba(245,158,11,.14);border-color:rgba(245,158,11,.4)}.rwa-row{display:flex;gap:8px;margin:12px 0 10px}.rwa-b{flex:1;padding:9px 6px;border-radius:14px;font-size:12px;font-weight:800;color:#e7e9f0;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);transition:transform .25s cubic-bezier(.34,1.7,.55,1)}.rwa-b.pri{background:linear-gradient(135deg,#f472b6,#a78bfa);border:0;color:#fff}.rwa-b:active{transform:scale(.92)}.rwa-b.spin{opacity:.7;pointer-events:none}.rwa-c{font-size:10.5px;line-height:1.6;color:#8b91a3;text-align:center}';
      document.head.appendChild(st);
      function fill() { const v = document.getElementById('rwaVer'); if (v) v.textContent = 'เวอร์ชัน ' + APP_VERSION; const y = document.getElementById('rwaYr'); if (y) y.textContent = String(new Date().getFullYear()); const o = document.getElementById('rwaState'); if (o) { const nw = typeof detectedNewVersion !== 'undefined' && detectedNewVersion && compareVersions(detectedNewVersion, APP_VERSION) > 0; o.textContent = nw ? '⬆ มี v' + detectedNewVersion : '● ล่าสุด'; o.classList.toggle('new', !!nw); } }
      document.addEventListener('click', function (e) {
        const c = e.target.closest && e.target.closest('#rwaChk,#rwaLog'); if (!c) return;
        if (c.id === 'rwaLog') { openChangelogModal(); return; }
        c.classList.add('spin'); c.textContent = '⏳ กำลังตรวจสอบ…';
        Promise.resolve(checkForNewVersion(true)).finally(function () { setTimeout(function () { c.classList.remove('spin'); c.textContent = '🔄 ตรวจสอบอัปเดต'; fill(); }, 800); });
      });
      fill(); setInterval(fill, 5000);
    })();""")
open(p,'w',encoding='utf8').write(s)
