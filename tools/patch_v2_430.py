from pathlib import Path
p=Path('index.html');s=p.read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,(a[:90],s.count(a))
 s=s.replace(a,b)
def block(a,b,new):
 global s
 assert s.count(a)==s.count(b)==1
 start=s.index(a);end=s.index(b,start);s=s[:start]+new+s[end:]
rep("const APP_VERSION = '2.429.0';", "const APP_VERSION = '2.430.0';")
rep('const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      {v:'2.430.0',date:'2026-12-22',pub:['เมื่อมีคนแท็กคุณ จะแสดงการ์ดแจ้งเตือนชั่วคราว พร้อมเสียงตามการตั้งค่า', 'แสดงสถานะเมื่อพบอัปเดต กำลังอัปเดต และอัปเดตสำเร็จให้ชัดเจน', 'ปรับการโหลดหน้าตาแอปให้เสถียรและลดงานที่เบราว์เซอร์ต้องทำ'],dev:['Local compiled Tailwind stylesheet replaces runtime CDN compiler; bounded one-card tag/update surface with reduced-motion and mute handling; selected friend tags and text mentions use existing authorized inbox mention schema, deterministic send IDs and recipient-only notice; update success reuses curated user release copy'],items:[]},""")
rep("      '2.429.0':['ปรับความปลอดภัย", "      '2.430.0':['มีการ์ดแจ้งเตือนชั่วคราวเมื่อมีคนแท็กคุณ พร้อมเสียงตามการตั้งค่า','ติดตามสถานะอัปเดตได้ชัดเจน และโหลดหน้าตาแอปได้เสถียรขึ้น'],\n      '2.429.0':['ปรับความปลอดภัย")
rep('<script src="https://cdn.tailwindcss.com/3.4.17"></script>', '<link rel="stylesheet" href="assets/realworld.css?v=2.430.0">')
rep('</head>', '<style id="rwNotices430Styles">\n'+Path('tools/notices_v2430.css').read_text()+'\n</style>\n</head>')
rep('    let rwAuthPending = false;',Path('tools/notices_v2430.js').read_text()+'\n    let rwAuthPending = false;')
# The update flow retains its existing draft/active-upload guards.
rep('      // Protect all state & unsaved drafts before reloading', "      window.rwUiNotice?.({key:'update-progress-'+(detectedNewVersion||APP_VERSION),kind:'progress',title:'กำลังอัปเดต',body:'กำลังบันทึกข้อมูลและเตรียมเวอร์ชันใหม่'});\n      // Protect all state & unsaved drafts before reloading")
rep("      if (tryAutoUpdate('found')) return;", "      window.rwUiNotice?.({key:'update-available-'+latest,kind:'available',title:'มีอัปเดตใหม่',body:'เวอร์ชัน '+latest,action:()=>document.getElementById('updatePopupModal').classList.remove('hidden')});\n      if (tryAutoUpdate('found')) return;")
rep("if (!__onAir && (forcePopup || dismissedPopupVersion !== latest)) {", "if (!__onAir && forcePopup) {")
block('      window.rwUpdPop = function (v, from) {','    // ===== v2.306 รูป/วิดีโอ', '''      window.rwUpdPop = function(v,from) {
        const notes=USER_RELEASE_NOTES[v] || [];
        window.rwUiNotice?.({key:'update-success-'+v,kind:'success',title:'อัปเดตเวอร์ชันใหม่สำเร็จ',body:'v'+v+(notes[0]?' · '+notes[0]:''),action:()=>openChangelogModal(from||'')});
      };
    })();

    // ===== v2.306 รูป/วิดีโอ'''.replace('    // ===== v2.306 รูป/วิดีโอ',''))
# Cloud inbox already permits mention events; no rules changes are needed.
block('    function notifyMentions(text, postId) {','    (function initMentionPopup()', '''    function notifyMentions(text, postId, selectedIds) {
      const cu=getCurrentUser();if(!cu)return;
      const ids=new Set(Array.isArray(selectedIds)?selectedIds:[]);
      String(text||'').replace(/(^|\\s)@([a-zA-Z0-9_.]{2,30})/g,(m,pre,name)=>{const u=(state.users||[]).find(x=>String(x.username||'').toLowerCase()===name.toLowerCase());if(u)ids.add(u.id);return m;});
      const post=(state.feedPosts||[]).find(p=>p.id===postId);
      ids.forEach(id=>{
        const target=(state.users||[]).find(u=>u.id===id);if(!target || id===cu.id || (post && !canViewerSeePost(post,target)))return;
        pushSystemNotification({type:'tag',toUserId:id,fromId:cu.id,fromName:cu.displayName||cu.username,title:(cu.displayName||cu.username)+' แท็กคุณในโพสต์',body:String(text||'').slice(0,60),targetPostId:postId||'',playSound:true});
        const C=window.YukoCloud;
        if(!C?.ready || !C.db || !C.user || C.user.uid!==cu.cloudUid || !target.cloudUid || target.cloudUid===C.user.uid)return;
        const cloudPost=post && !post.cloud ? C.user.uid+'_'+postId : postId || '';
        const payload=JSON.stringify({p:String(cloudPost).slice(0,90),t:String(text||'').slice(0,22)}).slice(0,140);
        const eventId=[C.user.uid,postId||Date.now(),target.cloudUid].join('_').replace(/[^a-zA-Z0-9_-]/g,'').slice(0,180);
        C.db.collection('inbox').doc(target.cloudUid).collection('items').doc(eventId).set({from:C.user.uid,fn:String(cu.displayName||cu.username).slice(0,80),t:'mention',text:payload,ts:Date.now()}).catch(()=>{showToast('บันทึกโพสต์แล้ว แต่ส่งแจ้งแท็กไม่สำเร็จ กรุณาตรวจการเชื่อมต่อ','info');});
      });
    }
''')
rep('try { notifyMentions(txt, postId); }', 'try { notifyMentions(txt, postId, activeFeedTaggedIds); }')
rep("sourceTs: opts.sourceTs || Date.now()", "sourceTs: opts.sourceTs || Date.now()") if False else None
rep("      if (__forMe && opts.playSound !== false) {", "      if (__forMe && item.type === 'tag' && Date.now()-Number(opts.sourceTs||item.ts)<120000) {\n        const name=__me && (__me.displayName||__me.username) || 'คุณ';\n        window.rwUiNotice?.({key:'tag-'+(opts.eventId||item.id),kind:'tag',recipient:__me?.id,title:item.fromName+' แท็ก '+name,body:item.body,action:item.targetPostId?()=>rwUiOpenPost(item.targetPostId):undefined,sound:opts.playSound!==false});\n      }\n      if (__forMe && item.type !== 'tag' && opts.playSound !== false) {")
old="body: x.t === 'react' ? '' : String(x.text || '') });"
new="body: x.t === 'react' ? '' : x.t==='mention' ? rwReadMention(x.text).body : String(x.text || ''), targetPostId:x.t==='mention'?rwReadMention(x.text).post:'', sourceTs:Number(x.ts||0), eventId:ch.doc.id, playSound:x.t==='mention' && Date.now()-Number(x.ts||0)<120000 });"
rep(old,new)
rep("      C.rehydratePosts = async function () {", "      C.importPostById=async function(id){if(!myUid()||!C.db)return;const doc=await C.db.collection('posts').doc(id).get();if(doc.exists)await importPostDoc(doc);};\n      C.rehydratePosts = async function () {")
p.write_text(s)
