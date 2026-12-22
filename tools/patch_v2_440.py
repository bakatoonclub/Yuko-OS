import subprocess,re,json,concurrent.futures as cf
now=subprocess.run(['bash','-c','TZ=Asia/Bangkok date +%Y-%m-%dT%H:%M:%S+07:00'],capture_output=True,text=True).stdout.strip()
p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
# เวลาของเวอร์ชันที่ยังไม่มี at (จาก git)
m=re.search(r'const APP_CL_AT = (\{.*?\});\n',s); at=json.loads(m.group(1))
need=[v for v,rest in re.findall(r"\{\s*v:\s*'([0-9.]+)',\s*date:\s*'[0-9-]+',\s*(at:)?",s) if not rest and v not in at]
def q(v):
    o=subprocess.run(['bash','-c',"TZ=Asia/Bangkok git log --all --date=format-local:%Y-%m-%dT%H:%M:%S+07:00 --format=%ad -S\"APP_VERSION = '"+v+"'\" -- index.html"],capture_output=True,text=True).stdout.split()
    return v,(o[-1] if o else '')
recent=[v for v in need if int(v.split('.')[1])>=397]
with cf.ThreadPoolExecutor(6) as ex: at.update({k:v for k,v in ex.map(q,recent) if v})
s=s[:m.start(1)]+json.dumps(at,separators=(',',':'))+s[m.end(1):]
print('backfilled',len([v for v in recent if v in at]),'of',len(recent))
a=s.index("    function fmtClAt(rel) {"); b=s.index("    function renderChangelogModal",a)
s=s[:a]+"""    function fmtClAt(rel) { /* v2.440 เวลา (ชม:นาที:วินาที) ตามด้วยวันที่ ปี-เดือน-วัน */
      try {
        const iso = rel.at || APP_CL_AT[rel.v] || '';
        const m = /^(\\d{4}-\\d{2}-\\d{2})(?:T(\\d{2}:\\d{2}:\\d{2}))?/.exec(iso || rel.date || ''); if (!m) return escapeHtml(rel.date || '');
        return (m[2] ? '🕐 ' + m[2] + ' <span class="text-slate-600">•</span> ' : '') + '📅 ' + m[1];
      } catch (e) { return escapeHtml(rel.date || ''); }
    }
"""+s[b:]
# Story: โพสต์กี่นาทีแล้ว
rep("""<span class="rw-story-name">${escapeHtml(name)}</span>""","""<span class="rw-story-name">${escapeHtml(name)}<small class="rw-story-ago" data-story-ts="${Number(last.createdAt || 0)}">${escapeHtml(window.rwAgo(last.createdAt))}</small></span>""")
rep("""      document.getElementById('svTimeLeft').textContent = `${formatRemaining(s.expiresAt)} • ${s.durationHours || 24} ชม.`;""",
"""      { const ag = window.rwAgo(s.createdAt); document.getElementById('svTimeLeft').textContent = `${ag ? 'โพสต์เมื่อ ' + ag + ' • ' : ''}${formatRemaining(s.expiresAt)}`; }""")
i=s.rindex('</body>')
s=s[:i]+"""<style id="rwStoryAgo">.rw-story-ago{display:block;font-size:9.5px;font-weight:600;opacity:.85;line-height:1.3}</style>
<script>setInterval(function(){ if(document.hidden) return; document.querySelectorAll('[data-story-ts]').forEach(function(e){ var t=window.rwAgo&&window.rwAgo(Number(e.getAttribute('data-story-ts'))); if(t&&e.textContent!==t) e.textContent=t; }); },30000);</script>
"""+s[i:]
rep("const APP_VERSION = '2.439.0';","const APP_VERSION = '2.440.0';")
row="      { v: '2.440.0', date: '"+now[:10]+"', at: '"+now+"', pub: ['⏱️ สตอรี่บอกแล้วว่าลงมากี่นาที/ชั่วโมงที่แล้ว ทั้งบนการ์ดสตอรี่และตอนเปิดดู อัปเดตเองเรื่อยๆ', '🕐 ประวัติอัปเดตแสดง “ชั่วโมง:นาที:วินาที • ปี-เดือน-วัน” ของแต่ละเวอร์ชัน'], dev: ['rwStoryCards: .rw-story-ago (rwAgo ของชิ้นล่าสุดในกลุ่ม) + interval 30 วิ; svTimeLeft = โพสต์เมื่อ + เวลาที่เหลือ; fmtClAt ใหม่; เติม APP_CL_AT ของ v2.397+ ที่ไม่มี at จาก git'], items: [] },\n"
m2=re.search(r"\n\s*const APP_CHANGELOG = \[\n",s); s=s[:m2.end()]+row+s[m2.end():]
open(p,'w',encoding='utf-8').write(s)
