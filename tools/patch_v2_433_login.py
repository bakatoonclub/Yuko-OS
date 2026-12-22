from pathlib import Path
p=Path('index.html');s=p.read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,(a[:70],s.count(a))
 s=s.replace(a,b)
rep("const APP_VERSION = '2.431.0';","const APP_VERSION = '2.433.0';")
rep('assets/realworld.css?v=2.431.0','assets/realworld.css?v=2.433.0')
rep('<html lang="th" class="dark">','<html lang="th" class="dark rw-google-only">')
rep('<form id="loginForm" class="space-y-3">','<form id="loginForm" data-password-auth class="space-y-3">')
rep('<form id="registerForm" class="hidden space-y-3">','<form id="registerForm" data-password-auth class="hidden space-y-3">')
rep('หรือใช้อีเมล / Username','เข้าร่วม RealWorld ด้วยบัญชี Google')
rep('เลือกช่องทางที่เคยใช้สมัคร หากยังไม่พร้อมใช้งาน กรุณาใช้ Google หรืออีเมล','เข้าสู่ระบบหรือเริ่มสมัครด้วยบัญชี Google')
rep("let enabled=['google.com','password'];", "let enabled=['google.com'];")
rep("      const ids={'phone'", "      document.documentElement.classList.toggle('rw-google-only',!enabled.includes('password'));\n      const ids={'phone'")
rep('</head>', '''<style>
.rw-google-only [data-password-auth],.rw-google-only #authTabLogin,.rw-google-only #authTabRegister,.rw-google-only #btnAuthPasskeyLogin,.rw-google-only #btnAuthPasskeyQR,.rw-google-only #btnGuestOpenRegister,.rw-google-only #btnAccountResetPassword,.rw-google-only [data-provider-link]:not([data-provider-link="google.com"]){display:none!important}
</style></head>''')
rep('<!-- 2. Change Password -->\n          <div class="glass', '<!-- 2. Change Password -->\n          <div data-password-auth class="glass')
rep('เลือกบัญชีที่ต้องการสลับ หรือเข้าสู่ระบบด้วย Google / Passkey / บัญชีอื่นได้เลยค่ะ','เข้าสู่ระบบด้วย Google เพื่อเลือกบัญชีที่ต้องการค่ะ')
rep('const APP_CHANGELOG = [',"const APP_CHANGELOG = [\n      {v:'2.433.0',date:'2026-12-22',pub:['เข้าสู่ระบบและเริ่มสมัครได้ด้วย Google โดยซ่อนช่องทางที่ยังไม่พร้อม'],dev:['Expose only Google; hide unready password signup/login, local passkey, reset and provider-link choices with fail-closed initial CSS. Firebase credential adapters retained but not advertised. Official music and modern video remain pending verification.'],items:[]},")
rep("      '2.431.0':","      '2.433.0':['เข้าสู่ระบบและเริ่มสมัครได้ด้วย Google โดยซ่อนช่องทางที่ยังไม่พร้อม'],\n      '2.431.0':")
p.write_text(s)
Path('auth-providers.json').write_text('{"enabled":["google.com"]}\n')
