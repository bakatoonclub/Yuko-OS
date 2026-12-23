"""ฝากจุดที่ทำถึง เผื่อโควตาหมดกลางงาน: python3 tools/dev/wip.py "กำลังทำอะไร" "ไฟล์ที่แตะ" "เหลืออะไร" [--local]
เขียนหัวข้อ 1 ของ docs/HANDOFF.md แล้ว commit + push งานที่ทำค้างขึ้น branch ปัจจุบัน (ไม่ขึ้น main) • --local = เขียนไฟล์อย่างเดียว • ไม่ใส่ข้อความ = ล้างเป็น "ไม่มีงานค้าง" """
import sys,re,os,subprocess,datetime
P='docs/HANDOFF.md'; a=[x for x in sys.argv[1:] if x!='--local']; sh=lambda *c: subprocess.run(c,capture_output=True,text=True).stdout.strip()
def body(a):
    if not a: return 'ไม่มีงานค้างกลางทาง เริ่มจากคิวในหัวข้อ 3 ได้เลย'
    a=a+['']*3; t=(datetime.datetime.utcnow()+datetime.timedelta(hours=7)).strftime('%Y-%m-%d %H:%M'); b=sh('git','branch','--show-current')
    v=re.search(r"const APP_VERSION = '([\d.]+)'",open('index.html',encoding='utf-8').read()).group(1)
    return '- **เวลา:** %s น. (ไทย) • **branch:** `%s` • ฐานรุ่น %s\n- **ทำอะไร:** %s\n- **ไฟล์ที่แตะ:** %s\n- **เหลือ:** %s\n- โค้ดใน branch นี้อาจยังไม่ผ่านการทดสอบ รันชุดตรวจก่อนรวมเข้า main'%(t,b,v,a[0],a[1],a[2])
def write(a):
    s=open(P,encoding='utf-8').read(); i=s.index('<!-- WIP:START -->'); j=s.index('<!-- WIP:END -->')
    open(P,'w',encoding='utf-8').write(s[:i]+'<!-- WIP:START -->\n## 1. กำลังทำอยู่ตอนนี้\n'+body(a)+'\n'+s[j:])
if __name__=='__main__':
    write(a)
    if '--local' not in sys.argv:
        b=sh('git','branch','--show-current'); assert b and b!='main','อยู่บน main ให้แตก branch ก่อน'
        subprocess.run(['git','add','-A','index.html','AGENTS.md','CLAUDE.md','tools','docs','firestore.rules'],check=True); subprocess.run(['git','commit','-q','-m','ฝากงานค้าง: '+(a[0] if a else 'ล้างสถานะ')+'\n\n'+os.environ.get('TRAILER','')],check=False); subprocess.run(['git','push','-q','-u','origin',b],check=False); print(sh('git','log','--oneline','-1'))
