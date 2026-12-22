    // A single transient surface for tags and update status. No feed decorations.
    (function compactNotices(){
      const queue=[],seen=new Set();let active=null,timer=0,audio=null;
      function allowedSound(){try{return !window.__rwMute && localStorage.getItem('rw_fx_sound')!=='0' && document.visibilityState==='visible';}catch(e){return false;}}
      function unlock(){try{const A=window.AudioContext||window.webkitAudioContext;if(A){audio=audio||new A();if(audio.state==='suspended')audio.resume().catch(()=>{});}}catch(e){}}
      document.addEventListener('pointerdown',e=>{if(e.isTrusted)unlock();},{once:true});
      document.addEventListener('keydown',e=>{if(e.isTrusted)unlock();},{once:true});
      function sound(kind){
        if(!allowedSound()||!audio||audio.state!=='running')return;
        const notes=kind==='success'?[659,831,988]:kind==='progress'?[523,659]:[587,740,880];
        const t=audio.currentTime;
        notes.forEach((f,i)=>{try{const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t+i*.09);g.gain.linearRampToValueAtTime(.035,t+i*.09+.015);g.gain.exponentialRampToValueAtTime(.0001,t+i*.09+.18);o.connect(g);g.connect(audio.destination);o.start(t+i*.09);o.stop(t+i*.09+.2);}catch(e){}});
      }
      function dismiss(){clearTimeout(timer);document.getElementById('rwCompactNotice')?.remove();active=null;if(queue.length)setTimeout(next,160);}
      function next(){
        if(active||!queue.length)return;const n=queue.shift();
        if(n.recipient && n.recipient!==state.currentUserId){next();return;}
        active=n;const card=document.createElement('div');card.id='rwCompactNotice';card.setAttribute('role','status');card.setAttribute('aria-live','polite');
        card.className='rw-notice-enter-'+Math.floor(Math.random()*3);
        card.innerHTML='<span class="rw-notice-icon" aria-hidden="true"></span><div class="rw-notice-copy"><b></b><p></p><button type="button" data-notice-open>ดูรายละเอียด</button></div><button type="button" data-notice-close aria-label="ปิด">✕</button>';
        card.querySelector('.rw-notice-icon').textContent=n.kind==='tag'?'@':n.kind==='progress'?'↻':n.kind==='success'?'✓':'✦';
        card.querySelector('b').textContent=n.title;card.querySelector('p').textContent=n.body || '';
        const action=card.querySelector('[data-notice-open]');action.hidden=typeof n.action!=='function';action.onclick=()=>{const go=n.action;dismiss();go?.();};
        card.querySelector('[data-notice-close]').onclick=dismiss;
        document.body.appendChild(card);if(n.sound!==false)sound(n.kind);
        if(n.kind!=='progress')timer=setTimeout(dismiss,n.hold || 5000);
      }
      window.rwUiNotice=function(n){
        if(!n || !n.title || document.visibilityState!=='visible')return;
        if(n.key && seen.has(n.key))return;if(n.key){seen.add(n.key);if(seen.size>100)seen.delete(seen.values().next().value);}
        if(n.kind==='progress'||n.kind==='success'){queue.unshift(n);if(active)dismiss();else next();return;}
        if(queue.length<3)queue.push(n);next();
      };
      document.addEventListener('visibilitychange',()=>{if(document.hidden){queue.length=0;dismiss();}});
      window.addEventListener('yukocloud:auth',()=>{if(active?.recipient && active.recipient!==state.currentUserId){queue.length=0;dismiss();}});
    })();
    function rwReadMention(text){try{const p=JSON.parse(text);if(p&&typeof p.p==='string'&&/^[a-zA-Z0-9_-]{1,160}$/.test(p.p))return {post:p.p,body:String(p.t||'').slice(0,100)};}catch(e){}return {post:'',body:String(text||'').slice(0,140)};}
    async function rwUiOpenPost(id){
      if(!/^[a-zA-Z0-9_-]{1,160}$/.test(String(id||'')))return;
      const C=window.YukoCloud;
      try{if(!(state.feedPosts||[]).some(p=>p.id===id||C?.user?.uid+'_'+p.id===id))await C?.importPostById?.(id);}catch(e){showToast('โพสต์นี้อาจถูกลบหรือไม่ได้เปิดให้คุณดู','info');return;}
      const post=(state.feedPosts||[]).find(p=>p.id===id||C?.user?.uid+'_'+p.id===id);
      const cu=getCurrentUser();if(!post||!canViewerSeePost(post,cu)){showToast('โพสต์นี้ไม่พร้อมแสดง','info');return;}
      activeFeedFilter='all';const order=sortFeedByAffinity(state.feedPosts.filter(p=>canViewerSeePost(p,cu)),cu);window.__feedVisible=Math.max(window.__feedVisible||12,order.findIndex(p=>p.id===post.id)+1);switchTab('home');renderFeedPosts();
      requestAnimationFrame(()=>requestAnimationFrame(()=>{document.querySelector('#feedPostsList [data-pid="'+CSS.escape(post.id)+'"]')?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});}));
    }
