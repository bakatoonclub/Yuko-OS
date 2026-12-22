import subprocess,re
now=subprocess.run(['bash','-c','TZ=Asia/Bangkok date +%Y-%m-%dT%H:%M:%S+07:00'],capture_output=True,text=True).stdout.strip()
p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
# A) ช่องที่ขึ้นรายชื่อ @ + จัดลำดับ
rep("      const ALLOW = /^(feedComposerInput|storyTextInput|seTextInput|albumDescInput|dmChatInput|liveChatInput|cmt_in_.*|pf.*Composer.*)$/;",
"""      /* v2.439 ทุกช่องโพสต์/คอมเมนต์/ตอบกลับ/แคปชัน (เว้นช่องค้นหา/ผู้ช่วย AI/แจ้งปัญหา) */
      const IDS = /^(feedComposerInput|pfQuickPostInput|storyTextInput|seTextInput|albumDescInput|dmChatInput|liveChatInput|svReplyInput|rwNrIn|rwLiveIn|rwflIn|grText|pgText|pcCap|cpWText|ptMsg|cmt_in_.*|mpc_.*|pf.*Composer.*)$/;
      const okEl = (el) => !!(el && el.tagName && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && (!el.type || el.type === 'text'))) && (IDS.test(el.id || '') || el.hasAttribute('data-ein') || /คอมเมนต์|ตอบกลับ|แคปชัน|เขียนโพสต์|แสดงความคิดเห็น/.test(el.getAttribute('placeholder') || '')));""")
rep("""          return { u, sc: sc < 0 ? -1 : sc + (fr.has(u.id) ? 1 : 0) };
        }).filter(x => x.sc >= 0).sort((a, b) => b.sc - a.sc).slice(0, 6).map(x => x.u);""",
"""          return { u, sc, fr: fr.has(u.id) ? 1 : 0, n: rwTagFreq()[u.id] || 0 };
        }).filter(x => x.sc >= 0).sort((a, b) => b.fr - a.fr || b.n - a.n || b.sc - a.sc || String(a.u.displayName || '').localeCompare(String(b.u.displayName || ''), 'th')).slice(0, 8).map(x => Object.assign(x.u, {}) );""")
rep("        const el = e.target; if (!el || !el.tagName || !(el.tagName === 'TEXTAREA' || el.tagName === 'INPUT') || !ALLOW.test(el.id || '')) return;\n",
    "        const el = e.target; if (!okEl(el)) return;\n")
rep("if (!pop) { pop = document.createElement('div'); pop.id = 'mentionPop'; pop.className = 'hidden fixed z-[9990] rounded-xl bg-[#242526] border border-white/15 shadow-2xl overflow-hidden text-white';",
    "if (!pop) { pop = document.createElement('div'); pop.id = 'mentionPop'; pop.style.maxHeight = '300px'; pop.style.overflowY = 'auto'; pop.style.webkitOverflowScrolling = 'touch'; pop.className = 'hidden fixed z-[9990] rounded-xl bg-[#242526] border border-white/15 shadow-2xl text-white';")
rep("        hide(); el.focus();\n      };","        rwTagBump([u.id]); hide(); el.focus();\n      };")
rep("    (function initMentionPopup() {","""    /* v2.439 จำว่าแท็กใครบ่อย (ในเครื่อง แยกตามบัญชี) */
    function rwTagKey() { return 'rw_tagfreq_' + (state.currentUserId || ''); }
    function rwTagFreq() { try { return JSON.parse(localStorage.getItem(rwTagKey()) || '{}') || {}; } catch (e) { return {}; } }
    function rwTagBump(ids) { try { const o = rwTagFreq(); (ids || []).forEach(function (id) { if (id) o[id] = (o[id] || 0) + 1; }); localStorage.setItem(rwTagKey(), JSON.stringify(o)); } catch (e) {} }
    (function initMentionPopup() {""")
# C/D) แจ้งเตือน: ผู้ส่งเห็นป๊อปอัป + คอมเมนต์
rep("    function notifyMentions(text, postId, selectedIds) {","""    function notifyMentions(text, postId, selectedIds, ev) {
      try { const cu0 = getCurrentUser(); const set = new Set(Array.isArray(selectedIds) ? selectedIds : []); String(text || '').replace(/(^|\\s)@([a-zA-Z0-9_.]{2,30})/g, (m, pre, un) => { const u = (state.users || []).find(x => String(x.username || '').toLowerCase() === un.toLowerCase()); if (u) set.add(u.id); return m; }); if (cu0) set.delete(cu0.id);
        if (set.size) { rwTagBump([...set]); const names = [...set].map(id => { const u = (state.users || []).find(x => x.id === id); return u ? (u.displayName || u.username) : ''; }).filter(Boolean).slice(0, 3).join(', '); window.rwUiNotice?.({ key: 'mytag-' + (postId || '') + (ev || ''), kind: 'tag', recipient: cu0?.id, title: 'คุณแท็ก ' + names + (set.size > 3 ? ' และคนอื่น' : '') + ' แล้ว', body: String(text || '').slice(0, 80), action: postId ? () => rwUiOpenPost(postId) : undefined }); }
      } catch (e) {}""")
rep("title:(cu.displayName||cu.username)+' แท็กคุณในโพสต์',body:String(","title:(cu.displayName||cu.username)+(ev?' แท็กคุณในคอมเมนต์':' แท็กคุณในโพสต์'),body:String(")
rep("const eventId=[C.user.uid,postId||Date.now(),target.cloudUid].join('_')","const eventId=[C.user.uid,postId||Date.now(),target.cloudUid,ev||''].join('_')")
rep("          delete pendingCmtImages[pid];\n          if (inp) inp.value = '';\n          try {","          delete pendingCmtImages[pid];\n          if (inp) inp.value = '';\n          try { notifyMentions(txt, post.id, [], 'c' + Date.now()); } catch (e) {}\n          try {")
rep("p.comments.push({ author: cu.displayName || cu.username, authorId: cu.id, text: txt, ts: Date.now() }); learnSai(p, 30);","p.comments.push({ author: cu.displayName || cu.username, authorId: cu.id, text: txt, ts: Date.now() }); try { notifyMentions(txt, p.id, [], 'c' + Date.now()); } catch (e) {} learnSai(p, 30);")
rep("sendInbox(tu.cloudUid, 'mention', tx);","sendInbox(tu.cloudUid, 'mention', anchor.dataset.ek === 'f' ? JSON.stringify({ p: String(anchor.dataset.eid).slice(0, 90), t: tx.slice(0, 20) }) : tx); try { rwTagBump([tu.id]); window.rwUiNotice?.({ key: 'mytag-' + tu.id + Date.now(), kind: 'tag', title: 'คุณแท็ก ' + (tu.displayName || tu.username) + ' แล้ว', body: tx.slice(0, 80) }); } catch (e) {}")
# B) การ์ดแจ้งเตือน 3 วิ + เด้งออกแบบสุ่ม
rep("      function dismiss(){clearTimeout(timer);document.getElementById('rwCompactNotice')?.remove();active=null;if(queue.length)setTimeout(next,160);}",
    "      function dismiss(){clearTimeout(timer);const c=document.getElementById('rwCompactNotice');if(c){c.removeAttribute('id');c.setAttribute('data-leaving','');c.id='rwCompactNotice';c.className='rw-notice-leave-'+Math.floor(Math.random()*3);setTimeout(()=>c.remove(),320);}active=null;if(queue.length)setTimeout(next,380);}")
rep("timer=setTimeout(dismiss,n.hold || 5000);","timer=setTimeout(dismiss,n.hold || (n.kind==='tag'?3000:5000));")
css=""".rw-notice-leave-0{animation:rwNoticeOutA .32s ease-in forwards!important}.rw-notice-leave-1{animation:rwNoticeOutB .32s ease-in forwards!important}.rw-notice-leave-2{animation:rwNoticeOutC .32s ease-in forwards!important}
@keyframes rwNoticeOutA{to{transform:translateY(60px);opacity:0}}@keyframes rwNoticeOutB{40%{transform:scale(1.08)}to{transform:scale(.4);opacity:0}}@keyframes rwNoticeOutC{to{transform:translateX(70px) rotate(14deg);opacity:0}}
"""
rep(".rw-notice-enter-0{animation:rwNoticeSlide .35s ease-out}", css+".rw-notice-enter-0{animation:rwNoticeSlide .35s ease-out}") if ".rw-notice-enter-0{animation:rwNoticeSlide .35s ease-out}" in s and s.count(".rw-notice-enter-0{animation:rwNoticeSlide .35s ease-out}")==1 else None
if 'rwNoticeOutA' not in s:
    i=s.rindex('</body>'); s=s[:i]+'<style id="rwNoticeOut">\n'+css+'</style>\n'+s[i:]
rep("const APP_VERSION = '2.438.0';","const APP_VERSION = '2.439.0';")
row="      { v: '2.439.0', date: '"+now[:10]+"', at: '"+now+"', pub: ['@ พิมพ์แล้วขึ้นรายชื่อครบทุกช่อง (ฟีด ไทม์ไลน์ คอมเมนต์ ตอบกลับ แคปชัน แชต สตอรี่ กลุ่ม เพจ ไลฟ์) เรียงเพื่อนก่อน แล้วตามด้วยคนที่แท็กบ่อย', '🔔 ถูกแท็ก/ถูกกล่าวถึง (ทั้งในโพสต์และคอมเมนต์) หรือเราแท็กเพื่อน จะมีป๊อปอัปเด้งพร้อมเสียง 3 วินาที แตะ “ดูรายละเอียด” ไปที่โพสต์ แล้วเด้งหายแบบสุ่ม'], dev: ['mention popup: okEl() (id/data-ein/placeholder), sort เพื่อน→rw_tagfreq_<user>→คะแนนคำค้น, 8 รายการเลื่อนได้; notifyMentions(…, ev) ใช้กับคอมเมนต์ (ฟีด/โปรไฟล์) + แจ้งผู้ส่ง; คอมเมนต์ cloud ของโพสต์ฟีดส่ง payload {p,t}; การ์ด rwCompactNotice แท็ก hold 3 วิ + leave animation 3 แบบ'], items: [] },\n"
m=re.search(r"\n\s*const APP_CHANGELOG = \[\n",s); assert m
s=s[:m.end()]+row+s[m.end():]
open(p,'w',encoding='utf-8').write(s)
