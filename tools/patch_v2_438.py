import subprocess,re
now=subprocess.run(['bash','-c','TZ=Asia/Bangkok date +%Y-%m-%dT%H:%M:%S+07:00'],capture_output=True,text=True).stdout.strip()
p='index.html';s=open(p,encoding='utf-8').read()
block=r"""<style id="rwCompMin">
/* v2.438 ช่องโพสต์แบบมินิมอล: พิมพ์กับปุ่มอยู่กล่องเดียว • ปุ่มเป็นไอคอน • ตัวเลือกผู้ชมพับเป็นป้ายเดียว */
.rwComp>div:first-child:has(#btnShareAppFeed){display:none!important}
.rwComp #feedComposerInput{background:transparent!important;border:0!important;box-shadow:none!important;padding:6px 4px!important;font-size:16px!important;resize:none;outline:none!important}
.rwComp .rwActs{flex-wrap:nowrap!important;border-top:1px solid rgba(148,163,184,.14);padding-top:8px;align-items:center!important}
.rwComp .rwActs>div:first-child{flex:1;min-width:0;flex-wrap:wrap!important;gap:2px!important}
.rwComp .rwActs #btnPickFeedMedia,.rwComp .rwActs #btnOpenLiveStream,.rwComp .rwActs #btnFeedCheckin,.rwComp .rwActs #btnFeedTagFriend,.rwComp .rwActs #btnFeedSai{width:40px!important;height:40px!important;padding:0!important;border:0!important;border-radius:50%!important;background:transparent!important;justify-content:center!important;gap:0!important}
.rwComp .rwActs #btnPickFeedMedia:active,.rwComp .rwActs #btnOpenLiveStream:active,.rwComp .rwActs #btnFeedCheckin:active,.rwComp .rwActs #btnFeedTagFriend:active{background:rgba(148,163,184,.18)!important}
.rwComp .rwActs #btnPickFeedMedia>span,.rwComp .rwActs #btnOpenLiveStream>span:not(:first-child),.rwComp .rwActs #feedCheckinBtnLabel,.rwComp .rwActs #feedTagBtnLabel,.rwComp .rwActs #feedSaiLabel{display:none!important}
.rwComp .rwActs #btnPickFeedMedia svg{width:21px!important;height:21px!important}
.rwComp .rwActs #btnOpenLiveStream>span:first-child{width:12px!important;height:12px!important}
.rwComp .rwActs #btnFeedCheckin>span:first-child,.rwComp .rwActs #btnFeedTagFriend>span:first-child,.rwComp .rwActs #btnFeedSai>span:first-child{font-size:19px}
.rwComp .rwActs #btnPublishFeedPost{flex:none;height:38px!important;border-radius:999px!important;padding:0 18px!important}
.rwComp #feedAudPanel:not(.rwOpen){display:none!important}
.rwComp #rwAudChip{align-self:flex-start;display:inline-flex;align-items:center;gap:6px;max-width:100%;padding:5px 12px;border-radius:999px;background:rgba(148,163,184,.12);color:#cbd5e1;font-size:11.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rwComp #rwAudChip[hidden]{display:none!important}
</style>
<script>
(function(){ /* v2.438 จัดช่องโพสต์แบบมินิมอล (ไม่เปลี่ยน id/การทำงานเดิม) */
  function setup(){
    var ta=document.getElementById('feedComposerInput'), pub=document.getElementById('btnPublishFeedPost'), pn=document.getElementById('feedAudPanel');
    if(!ta||!pub||!pn) return; var box=ta.parentElement; if(box.classList.contains('rwComp')) return; box.classList.add('rwComp'); pub.parentElement.classList.add('rwActs');
    var chip=document.createElement('button'); chip.type='button'; chip.id='rwAudChip'; pub.parentElement.parentElement.insertBefore(chip,pub.parentElement);
    function txt(id){ var e=document.getElementById(id); return e&&e.options&&e.selectedIndex>=0?e.options[e.selectedIndex].text:''; }
    function paint(){ chip.hidden=pn.classList.contains('hidden'); if(chip.hidden){ pn.classList.remove('rwOpen'); return; }
      var a=document.getElementById('feedAdultChk'); var t=[txt('feedComposerTag'),txt('feedComposerPrivacy'),a&&a.checked?'🔞 18+':'🌐 ทั่วไป'].filter(Boolean).join(' · ')+(pn.classList.contains('rwOpen')?'  ▴':'  ▾');
      if(chip.textContent!==t) chip.textContent=t; }
    chip.addEventListener('click',function(){ pn.classList.toggle('rwOpen'); paint(); });
    new MutationObserver(paint).observe(pn,{attributes:true,attributeFilter:['class']});
    box.addEventListener('click',function(){ setTimeout(paint,30); }); box.addEventListener('change',function(){ setTimeout(paint,30); }); box.addEventListener('input',function(){ setTimeout(paint,30); });
    paint();
  }
  setup(); setTimeout(setup,1200); setTimeout(setup,4000);
})();
</script>
"""
i=s.rindex('</body>'); s=s[:i]+block+s[i:]
assert s.count("const APP_VERSION = '2.437.0';")==1
s=s.replace("const APP_VERSION = '2.437.0';","const APP_VERSION = '2.438.0';")
row="      { v: '2.438.0', date: '"+now[:10]+"', at: '"+now+"', pub: ['✨ ช่อง “คุณกำลังคิดอะไรอยู่” แบบมินิมอล: พิมพ์กับปุ่มต่างๆ อยู่ในกล่องเดียว ปุ่มรูป/ไลฟ์/เช็กอิน/แท็กเป็นไอคอนเรียบๆ ปุ่มโพสต์อยู่ขวา • ตัวเลือก “ใครเห็นโพสต์” พับเป็นป้ายเล็กป้ายเดียว แตะเมื่ออยากเปลี่ยน'], dev: ['<style id=rwCompMin> + script ท้าย body: .rwComp ครอบกล่องคอมโพสเซอร์ ซ่อนหัวข้อ “ฟีดข่าว” (ชวนเพื่อนมีที่อื่น), แถวปุ่มเป็นไอคอน, #rwAudChip สรุปผู้ชมและเปิด/พับ #feedAudPanel (.rwOpen) — id/handler เดิมไม่เปลี่ยน'], items: [] },\n"
m=re.search(r"\n\s*const APP_CHANGELOG = \[\n",s); assert m
s=s[:m.end()]+row+s[m.end():]
open(p,'w',encoding='utf-8').write(s)
