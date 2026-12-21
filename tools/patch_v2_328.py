p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
rep("const APP_VERSION = '2.327.0';","const APP_VERSION = '2.328.0';")
rep("APP_CHANGELOG = [\n","""APP_CHANGELOG = [
      { v: '2.328.0', date: '2026-12-21', pub: ['👻 แจ้งเตือนจากระบบ (ของขวัญ แก้บั๊กแล้ว ประกาศ ฯลฯ) ใช้รูปน้องผีมาสคอต RealWorld เป็นรูปโปรไฟล์แล้ว แทนตัวอักษร R'], dev: ['pushSystemNotification: type=system ที่ไม่มี fromId/fromAvatar → fromAvatar = icons/icon-192.png; renderer: n.type===system && !fromUser → ใช้ไอคอนมาสคอตกับรายการเก่าด้วย'], items: [] },
""")
rep("        fromAvatar: opts.fromAvatar || '',\n        title: opts.title","        fromAvatar: opts.fromAvatar || (((opts.type || 'system') === 'system' && !opts.fromId) ? 'icons/icon-192.png' : ''),\n        title: opts.title")
rep("const av = (__fu && __fu.avatar) || n.fromAvatar ||","const av = (__fu && __fu.avatar) || (n.type === 'system' && !__fu ? 'icons/icon-192.png' : '') || n.fromAvatar ||")
open(p,'w',encoding='utf8').write(s)
