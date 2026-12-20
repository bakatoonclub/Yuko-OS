p='index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("""          const inner = m ? (st.media.type === 'video' ?""","""          const idbV = !m && st.media && st.media.type === 'video' && st.media.idb ? st.media.idb : '';
          const inner = idbV ? `<video data-idbvid="${escapeHtml(idbV)}" muted playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;pointer-events:none;background:#1a1a2e"></video><div style="position:absolute;top:6px;right:6px;font-size:12px;background:rgba(0,0,0,.5);border-radius:999px;padding:1px 6px">▶</div>` : m ? (st.media.type === 'video' ?""")
rep("""        box.querySelectorAll('[data-my-story]').forEach(b => b.addEventListener('click', () => openStoryViewer(b.dataset.myStory)));
      } catch (e) {}""","""        box.querySelectorAll('[data-my-story]').forEach(b => b.addEventListener('click', () => openStoryViewer(b.dataset.myStory)));
        box.querySelectorAll('video[data-idbvid]').forEach(v => { yIdbGet(v.dataset.idbvid).then(bl => { if (bl) { v.src = URL.createObjectURL(bl) + '#t=0.1'; } }).catch(() => {}); });
      } catch (e) {}""")
rep("""        } else if (s.media && s.media.type === 'video' && s.media.src) {
          body.innerHTML = `<video src="${s.media.src}" controls autoplay playsinline class="w-full h-full object-contain bg-black"></video>`""","""        } else if (s.media && s.media.type === 'video' && !s.media.src && s.media.idb) {
          body.innerHTML = '<video id="svLegacyIdb" controls autoplay playsinline class="w-full h-full object-contain bg-black"></video>';
          yIdbGet(s.media.idb).then(bl => { const v = document.getElementById('svLegacyIdb'); if (v && bl) v.src = URL.createObjectURL(bl); else if (v) v.outerHTML = '<div class="text-white/80 text-sm p-6 text-center">ไม่พบไฟล์วิดีโอในเครื่องนี้</div>'; }).catch(() => {});
        } else if (s.media && s.media.type === 'video' && s.media.src) {
          body.innerHTML = `<video src="${s.media.src}" controls autoplay playsinline class="w-full h-full object-contain bg-black"></video>`""")
rep("const APP_VERSION = '2.234.0';","const APP_VERSION = '2.234.1';")
rep("      { v: '2.234.0',","      { v: '2.234.1', date: '2026-12-20', how: ['แก้การ์ด Story ของฉัน (หน้าโปรไฟล์) ที่เป็นวิดีโอแต่ขึ้นเป็นกรอบสีม่วงว่างๆ: ดึงภาพตัวอย่างจากไฟล์วิดีโอในเครื่องมาโชว์ และเปิดดูวิดีโอ Story แบบเก่าจากไฟล์ในเครื่องได้'], pub: ['แก้ Story วิดีโอไม่ขึ้นภาพตัวอย่างในโปรไฟล์'], items: ['pfMyStories idb video'] },\n      { v: '2.234.0',")
open(p,'w',encoding='utf-8').write(s)
