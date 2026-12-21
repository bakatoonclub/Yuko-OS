p='index.html';s=open(p,encoding='utf8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("const APP_VERSION = '2.304.0';","const APP_VERSION = '2.305.0';")
rep("APP_CHANGELOG = [\n","APP_CHANGELOG = [\n      { v: '2.305.0', date: '2026-12-21', pub: ['แก้ฟีดและไทม์ไลน์กะพริบถี่ๆ — การ์ดโพสต์จะไม่รีเฟรชซ้ำถ้าไม่มีอะไรเปลี่ยน', 'แก้หน้าต่าง “ทำโปรไฟล์ให้ครบ” ที่ยังถามแนะนำตัว ทั้งที่เขียนไว้แล้ว'], dev: ['_renderFeedPostsImpl: เทียบ HTML เดิม (box.__rwH) ถ้าเหมือนเดิมไม่แตะ DOM; หลังเรนเดอร์ครั้งแรก box.rw-warm ปิดแอนิเมชัน lxIn ไม่ให้เล่นซ้ำทุกรอบ', 'rwProfSetup: hasBio ใช้เงื่อนไขเดียวกับ rwProfComplete (settings.about.bio/userLikes) และเด้งไม่เกินวันละครั้ง'], items: [] },\n")
rep("@media(prefers-reduced-motion:reduce){article[data-pid]{animation:none!important}","#feedPostsList.rw-warm article[data-pid],#pfTimelinePosts.rw-warm article[data-pid],#mpPostsList.rw-warm article[data-pid]{animation:none!important}\\n@media(prefers-reduced-motion:reduce){article[data-pid]{animation:none!important}")
rep("      box.innerHTML = rankedPosts.map((p, __pIdx) => {","      const __rwH = rankedPosts.map((p, __pIdx) => {")
rep("      }).join('');\n\n      try { if (window.yukoEngage) window.yukoEngage.hydrate(box); } catch (e) {}\n      if (feedHasMore && opt.mine) {",
"      }).join('') + '<!--' + (feedHasMore ? 'm' : '') + (opt.mine ? 'o' : '') + '-->';\n      /* v2.305 เนื้อหาเหมือนเดิม → ไม่แตะ DOM (กันกะพริบ/แอนิเมชันเล่นซ้ำ) */\n      if (box.__rwH === __rwH && box.firstElementChild) return;\n      box.innerHTML = __rwH; box.__rwH = __rwH;\n      if (!box.__rwW) { box.__rwW = 1; setTimeout(function () { box.classList.add('rw-warm'); }, 900); }\n\n      try { if (window.yukoEngage) window.yukoEngage.hydrate(box); } catch (e) {}\n      if (feedHasMore && opt.mine) {")
# popup bio
rep("hasBio = !!(String(cu.bio || '').trim() || String((cu.about && cu.about.bio) || '').trim());","hasBio = !!(String(cu.bio || '').trim() || String((cu.about && cu.about.bio) || '').trim() || String((state.settings && state.settings.about && state.settings.about.bio) || '').trim() || String((state.settings && state.settings.userLikes) || '').trim() || String(cu.likes || '').trim() || String(cu.work || '').trim());")
rep("window.__rwPsDone = 1;\n        const row =","window.__rwPsDone = 1; try { const k = 'rw_ps_last_' + cu.id; if (Date.now() - Number(localStorage.getItem(k) || 0) < 864e5) return; localStorage.setItem(k, String(Date.now())); } catch (er) {}\n        const row =")
open(p,'w',encoding='utf8').write(s)
