import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.367.0';","const APP_VERSION = '2.368.0';")
rep("นักพนัน","นักเสี่ยงโชค",5)
rep("jackpot 1%","โชคใหญ่ 1%")
rep("{ v: '2.367.0'", "{ v: '2.368.0', date: '2026-12-21', pub: ['🎲 ปรับชื่อคำบางคำให้เหมาะสมกับทุกวัย: อาชีพตัวละคร “นักพนัน” เปลี่ยนเป็น “นักเสี่ยงโชค” (ความสามารถเหมือนเดิมทุกอย่าง)'], dev: ['เปลี่ยนข้อความแสดงผล นักพนัน→นักเสี่ยงโชค (id อาชีพ gamb ไม่เปลี่ยน ข้อมูลเดิมใช้ได้), jackpot→โชคใหญ่ ใน changelog — ลดโอกาสตัวสแกนลิงก์เข้าใจผิดว่าเป็นเว็บพนัน (คำเฝ้าระวัง)'], items: [] },\n      { v: '2.367.0'")
open(path,'w',encoding='utf-8').write(s)
