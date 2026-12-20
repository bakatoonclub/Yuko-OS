p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
# 1) เช็กลิสต์โปรไฟล์ตัวเอง: อ่านจากที่เก็บจริง (about.bio/about.work/settings.userLikes)
rep("""          { ok: !!String(cu.bio || '').trim(), t: '✍️ แนะนำตัวสั้นๆ', a: 'info' },
          { ok: !!(String(cu.likes || '').trim() || String(cu.work || '').trim()), t: '❤️ สิ่งที่ชอบ/งาน', a: 'info' }""","""          { ok: !!(String(cu.bio || '').trim() || String((cu.about && cu.about.bio) || '').trim() || String((state.settings && state.settings.about && state.settings.about.bio) || '').trim() || String((state.settings && state.settings.userLikes) || '').trim()), t: '✍️ แนะนำตัวสั้นๆ', a: 'info' },
          { ok: !!(String(cu.likes || '').trim() || String(cu.work || '').trim() || String((cu.about && cu.about.work) || '').trim() || String((state.settings && state.settings.userLikes) || '').trim()), t: '❤️ สิ่งที่ชอบ/งาน', a: 'info' }""")
# 2) การ์ดข้อมูลในโปรไฟล์คนอื่น: รวม about (ตามสิทธิ์ความเป็นส่วนตัว)
rep("""        const bio = String(t.bio || '').trim(), likes = String(t.likes || '').trim(), work = String(t.work || '').trim();""","""        const __ab = t.about || {}, __pv = t.aboutPrivacy || {}, __fr = !!(cu && Array.isArray(cu.friends) && cu.friends.includes(t.id)), __ok = (k) => !__pv[k] || __pv[k] === 'public' || (__pv[k] === 'friends' && __fr);
        const bio = String(t.bio || (__ok('bio') ? __ab.bio : '') || '').trim(), likes = String(t.likes || '').trim(), work = String(t.work || (__ok('work') ? __ab.work : '') || '').trim();""")
open(p,'w',encoding='utf-8').write(s)
s=open(p,encoding='utf-8').read()
a=".rw-founder{background:linear-gradient(110deg,#92400e,#fbbf24,#fff7d6,#fbbf24,#92400e)!important;background-size:250% 100%!important;color:#3b2100!important;"
assert s.count(a)==1
s=s.replace(a,".rw-founder{background:linear-gradient(110deg,#b45309,#f59e0b,#fcd34d,#f59e0b,#b45309)!important;background-size:250% 100%!important;color:#1f0f00!important;font-size:12px!important;padding:3px 10px!important;text-shadow:0 1px 0 rgba(255,255,255,.35);")
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("const APP_VERSION = '2.230.1';","const APP_VERSION = '2.231.0';")
rep("      { v: '2.230.1',","      { v: '2.231.0', date: '2026-12-20', how: ['แก้เช็กลิสต์ ทำโปรไฟล์ให้น่ารู้จัก ที่ขึ้นค้างทั้งที่กรอกข้อมูลครบแล้ว: เดิมอ่านผิดที่ (cu.bio/cu.likes) แต่ข้อมูลจริงเก็บใน แก้ไขโปรไฟล์ (about.bio/about.work) และ ข้อมูลของพี่ (สิ่งที่ชอบ) ตอนนี้อ่านครบทุกที่', 'การ์ดข้อมูลในโปรไฟล์คนอื่นแสดงแนะนำตัว/งานที่เขากรอกใน แก้ไขโปรไฟล์ ตามสิทธิ์ความเป็นส่วนตัว (สาธารณะ/เฉพาะเพื่อน)', 'ป้ายผู้ก่อตั้ง: ตัวหนังสืออ่านชัดขึ้น (พื้นทองเข้ม ตัวสีน้ำตาลเข้ม ใหญ่ขึ้น)'], pub: ['แก้เช็กลิสต์โปรไฟล์ที่ไม่หายหลังกรอกครบ'], items: ['rwProfComplete', 'rwMpExtra about', 'rw-founder'] },\n      { v: '2.230.1',")
open(p,'w',encoding='utf-8').write(s)
