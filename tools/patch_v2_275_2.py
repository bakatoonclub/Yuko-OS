p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("const APP_VERSION = '2.275.1';","const APP_VERSION = '2.275.2';")
rep("      { v: '2.275.1', date:","      { v: '2.275.2', date: '2026-12-21', how: ['เข้าโปรไฟล์คนที่ยังไม่ได้เปิดน้อง จะมีน้องใหม่วิ่งออกมาต้อนรับแทนข้อความแจ้งเตือน'], pub: ['เข้าโปรไฟล์ใครก็มีน้องออกมาต้อนรับ'], items: ['เข้าไปดูโปรไฟล์เพื่อน จะมีน้องสัตว์เลี้ยงวิ่งออกมาต้อนรับเสมอ แม้เจ้าของยังไม่ได้เปิดน้อง'] },\n      { v: '2.275.1', date:")
i=s.index("          if (!d) { if (!mini) toast((ownerName || 'เจ้าของ') + ' ยังไม่ได้เปิดน้อง")
j=s.index("\n",i)
s=s[:i]+"          if (!d) { d = { name: 'น้องใหม่', owner: ownerName || 'เจ้าของ', lv: 0, m: 'ok', bond: 0 }; } /* v2.275.2 เจ้าของยังไม่ได้เปิดน้อง → ใช้น้องเริ่มต้นออกมาต้อนรับ ไม่เด้งข้อความ */"+s[j:]
open(p,'w',encoding='utf-8').write(s)
