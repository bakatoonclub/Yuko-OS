import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.171.0';","const APP_VERSION = '2.172.0';")
js=open('tools/theme_v2_170.js',encoding='utf-8').read()
rep('  <script id="lucideCdnScript"','  <script id="yukoThemeJs">\n'+js+'\n  </script>\n  <script id="lucideCdnScript"')
rep("    html.yuko-light-mode body { background: #f0f2f5 !important; color: #1c1e21 !important; }\n","")
rep("    html.yuko-light-mode .glass, html.yuko-light-mode #fbLeftDrawerPanel { background: #ffffff !important; color: #1c1e21 !important; border-color: rgba(0,0,0,0.1) !important; }\n","")
rep("""        if (act === 'darkmode') {
          const isLight = document.documentElement.classList.toggle('yuko-light-mode');
          try { localStorage.setItem('yuko_ui_theme', isLight ? 'light' : 'dark'); } catch (e) {}
          _ldSyncPrefsBadges();
          showToast(isLight ? '☀️ เปลี่ยนเป็นโหมดสว่างแล้วค่ะ' : '🌙 เปลี่ยนเป็นโหมดมืดแล้วค่ะ', 'success');
          return;
        }""","""        if (act === 'darkmode') {
          const dw = document.getElementById('fbLeftDrawer'), dp = document.getElementById('fbLeftDrawerPanel');
          if (dp) dp.classList.add('-translate-x-full'); if (dw) dw.classList.add('hidden');
          if (window.yukoTheme) window.yukoTheme.open();
          return;
        }""")
rep("""      const isLight = document.documentElement.classList.contains('yuko-light-mode');
      const dmB = document.getElementById('ldDarkModeBadge');
      if (dmB) { dmB.textContent = isLight ? 'โหมดสว่าง' : 'เปิดอยู่';""","""      const isLight = document.documentElement.classList.contains('yuko-light-mode');
      const dmB = document.getElementById('ldDarkModeBadge');
      let __tm = 'dark'; try { __tm = window.yukoTheme ? window.yukoTheme.load().mode : 'dark'; } catch (e) {}
      if (dmB) { dmB.textContent = ({ dark: 'มืด', light: 'สว่าง', auto: 'ตามเครื่อง', custom: 'กำหนดเอง' })[__tm] || 'มืด';""")
rep("<span>🌙 โหมดมืด</span>","<span>🎨 ธีมและสี</span>")
rep("    try { if (localStorage.getItem('yuko_ui_theme') === 'light') document.documentElement.classList.add('yuko-light-mode'); } catch (e) {}\n","")
a="    const APP_CHANGELOG = [\n"
s=s.replace(a,a+"      { v: '2.172.0', date: '2026-12-20', pub: ['ธีมสีใหม่: มืดจริง / สว่างจริง / ตามเครื่อง / กำหนดเองได้ (เลือกสีพื้นหลังและสีเน้นเอง)', 'เมนูด้านซ้าย 🎨 ธีมและสี — ข้อความและการ์ดไม่จมหายในโหมดสว่างอีกต่อไป'], items: ['โมดูล yukoTheme (head) สร้าง CSS override จากสีพื้นหลัง/สีเน้น','โหมดสว่างแปลงการ์ด/ข้อความ/เส้นขอบ/สีตัวอักษรเน้น','เก็บใน yuko_theme_v2'] },\n")
open(p,'w',encoding='utf-8').write(s)
