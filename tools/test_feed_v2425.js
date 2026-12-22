const { chromium } = require('playwright');
const http = require('http'); const fs = require('fs'); const assert = require('assert/strict');
(async()=>{
const server=http.createServer(require('./test_http')());
await new Promise(r=>server.listen(0,r));
const browser=await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || '/usr/bin/chromium'});
try {
for(const width of [390,1280]){
 const page=await browser.newPage({viewport:{width,height:844}}); const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 await page.route(/^(?!http:\/\/localhost)/,r=>process.env.RW_VISUAL && /cdn.tailwindcss.com|unpkg.com/.test(r.request().url()) ? r.continue() : r.abort());
 await page.goto(`http://localhost:${server.address().port}`); await page.waitForTimeout(1500);
 const out=await page.evaluate(async()=>{
  const now=Date.now(); const img=(w,h)=>'data:image/svg+xml;base64,'+btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="purple"/></svg>`);
  const cu={id:'testme',username:'me',displayName:'Me',friends:[],avatar:img(40,40)};
  state.users=[cu,{id:'a',displayName:'Anna',avatar:img(40,40)},{id:'b',displayName:'Bank',avatar:img(40,40)}]; state.currentUserId='testme';state.loggedOut=false;localStorage.setItem(TERMS_KEY,String(Date.now()));localStorage.setItem('yuko_terms_ver',TERMS_VERSION);
  state.feedPosts=Array.from({length:8},(_,i)=>({id:'p'+i,authorId:i<3?'a':'b',authorName:i<3?'Anna':'Bank',ts:now-i*1000,text:'Post '+i,reactions:{},comments:[],media:{type:i===6?'video':'image',src:img(i%2?1600:400,i%2?900:600)}}));
  state.feedPosts.push({id:'old',authorId:'a',ts:now-172800000,text:'Older',reactions:{},comments:[]});
  state.stories=[{id:'st1',authorId:'a',authorName:'Anna',createdAt:now-1000,expiresAt:now+3600000,media:{type:'image',src:img(400,600)}}];
  renderStoriesAndNotes(); _renderFeedPostsImpl();
  const first=[...document.querySelectorAll('#feedPostsList article')].map(e=>e.dataset.pid);
  const inline=!!document.querySelector('#feedPostsList .rw-inline-stories');
  const nav=[...document.querySelector('nav.fb-floating-nav').children].map(e=>e.dataset.tab || e.id);
  const sorted=sortFeedByAffinity(state.feedPosts,cu).map(x=>x.id);
  const before=document.querySelector('#storiesNotesCarousel [data-view-story]').dataset.viewStory;
  state.stories.push({id:'st2',authorId:'b',authorName:'Bank',createdAt:now,expiresAt:now+3600000});renderStoriesAndNotes();
  const after=document.querySelector('#storiesNotesCarousel [data-view-story]').dataset.viewStory;
  switchTab('reels'); const ids=[...document.querySelectorAll('[id]')].map(e=>e.id); const duplicateIds=ids.filter((id,i)=>id && ids.indexOf(id)!==i); const reels=[...document.querySelectorAll('#rwReelsList article')].map(e=>e.dataset.pid);
  switchTab('home');
  return {duplicateIds,nav,first,inline,sorted,before,after,reels,portrait:document.querySelectorAll('.rw-feed-photo').length};
 });
 assert.deepEqual(out.duplicateIds,[]);
 assert.deepEqual(out.nav,['home','reels','yukoOrb','friends-chat','notifications','profile']);
 assert.deepEqual(out.first.slice(0,8),['p0','p1','p2','p3','p4','p5','p6','p7']);assert(out.inline);
 assert.equal(out.before,'st1'); assert.equal(out.after,'st2'); assert.deepEqual(out.reels,['p6']);
 await page.waitForFunction(()=>!!document.querySelector('#feedPostsList .rw-feed-photo.is-portrait'));assert(await page.locator('#feedPostsList .rw-feed-photo.is-portrait').count()>0);
 const ratio=await page.locator('#feedPostsList .rw-feed-photo.is-portrait').first().evaluate(e=>getComputedStyle(e).aspectRatio); assert.equal(ratio,'4 / 5');
 await page.evaluate(()=>document.querySelector('#feedPostsList [data-comment-post]').click());
 assert((await page.evaluate(()=>document.activeElement.id)).startsWith('cmt_in_'));
 if(process.env.RW_VISUAL) await page.waitForTimeout(900);

 if(process.env.RW_VISUAL) await page.evaluate(()=>{window.scrollTo(0,0);document.querySelector('main')?.scrollTo(0,0);});
 if(process.env.RW_VISUAL) await page.screenshot({path:`/workspace/scratch/realworld-feed-${width}.png`});
 await page.evaluate(()=>document.getElementById('yukoOrb').click()); await page.waitForTimeout(250);
 assert(await page.locator(width<1024?'#rwFanM.on':'#rwFanP.on').count());
 if(width<1024){const bounds=await page.locator('#rwFanM').boundingBox();assert(bounds.y>=0 && bounds.y+bounds.height<=844);}
 assert.deepEqual(errors,[]); console.log(`PASS ${width}px: six nav items, chronological posts, live and inline stories, Reels video filter, portrait 4:5, comments and assistant`);
 await page.close();
}
} finally {await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1)});
