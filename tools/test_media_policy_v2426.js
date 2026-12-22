const vm = require('vm'); const fs = require('fs'); const assert = require('assert/strict');
function policy({tier='mid',ua='Chrome',saveData=false,net='4g',perf={},pref=''}={}) {
 const ctx={window:{rwDev:{tier},rwPerf:perf},navigator:{userAgent:ua,connection:{saveData,effectiveType:net}},localStorage:{getItem:()=>pref}};
 vm.createContext(ctx);vm.runInContext(fs.readFileSync('tools/media_policy_v2426.js','utf8'),ctx); return {ctx,p:ctx.rwMediaPolicy()};
}
for(const [tier,width,bitrate] of [['low',480,700000],['mid',720,1500000],['high',1080,3000000]]){const {p}=policy({tier}); assert.equal(p.width,width);assert.equal(p.bitrate,bitrate);assert(p.transform.includes('br_'+bitrate/1000+'k'));}
assert.equal(policy({tier:'high',ua:'Mozilla FBAV/1'}).p.tier,'mid');
assert.equal(policy({tier:'high',ua:'Mozilla Line/10'}).p.tier,'mid');
assert.equal(policy({tier:'high',saveData:true}).p.tier,'low');
assert.equal(policy({tier:'high',net:'slow-2g'}).p.tier,'low');
assert.equal(policy({tier:'high',perf:{samples:3,lite:true}}).p.tier,'low');
assert.equal(policy({tier:'high',perf:{samples:0,lite:true}}).p.tier,'high');
const src='https://res.cloudinary.com/v2kacv7m/video/upload/vc_h264,ac_aac,q_auto:good,w_720,c_limit/folder/item.mp4';
assert.equal(policy({pref:'1080'}).ctx.rwVideoDeliveryUrl(src),src);
assert(policy({tier:'low'}).ctx.rwVideoDeliveryUrl(src).endsWith('/folder/item.mp4'));
assert.equal(policy().ctx.rwVideoDeliveryUrl('blob:test'),'blob:test');
console.log('PASS media profiles, In-App cap, Save-Data, slow network, jank evidence, manual preference and source preservation');
// Exercise the actual Cloud import/mirror functions with two different user ID spaces.
const html=fs.readFileSync('index.html','utf8');
const a=html.indexOf('      async function importPostDoc(d) {');const b=html.indexOf('      /* v2.274',a);
const ctx={state:{users:[{id:'remote',cloudUid:'author'},{id:'original-local',cloudUid:'original',displayName:'Original',avatar:'av'}],feedPosts:[]},myUid:()=> 'viewer',me:()=>({id:'viewer'}),window:{},viewerIsAdult:()=>true,safeSrc:x=>x || '',localUserForUid:async()=>null};
vm.createContext(ctx);vm.runInContext(html.slice(a,b),ctx);
(async()=>{
 const data={authorUid:'author',ts:1,text:'repost',privacy:'public',sharedFrom:{id:'original-post',authorUid:'original',authorName:'Name'}};
 await ctx.importPostDoc({id:'repost',data:()=>data});
 assert.equal(ctx.state.feedPosts[0].sharedFrom.authorId,'original-local');assert.equal(ctx.state.feedPosts[0].sharedFrom.authorName,'Original');
 data.sharedFrom=null;assert(await ctx.importPostDoc({id:'repost',data:()=>data}));assert.equal(ctx.state.feedPosts[0].sharedFrom,null);
 console.log('PASS cloud repost origin resolves to viewer-local user; removing origin triggers rerender');
})().catch(e=>{console.error(e);process.exitCode=1});
