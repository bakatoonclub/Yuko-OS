import sys,re
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("const APP_VERSION = '2.361.0';","const APP_VERSION = '2.362.0';")
rep("{ v: '2.361.0'", "{ v: '2.362.0', date: '2026-12-21', pub: ['💬 แก้คอมเมนต์โพสต์ของคนอื่นที่ส่งแล้วมองไม่เห็น: ตอนคอมเมนต์ในหน้าโปรไฟล์ของคนอื่น คอมเมนต์ที่ส่งจะโผล่ทันที (เดิมต้องรีเฟรชหน้า)'], dev: ['_renderFeedPostsImpl: handler โพสต์/คอมเมนต์/รีแอกต์เรียก renderFeedPosts() ซึ่งไม่วาด #mpPostsList (โปรไฟล์คนอื่น) → เพิ่ม __redraw() วาดซ้ำกล่อง opt.box เดิมด้วย'], items: [] },\n      { v: '2.361.0'")
rep("      const box = opt.box || document.getElementById('feedPostsList');\n      if (!box) return;","      const box = opt.box || document.getElementById('feedPostsList');\n      if (!box) return;\n      const __redraw = () => { try { renderFeedPosts(); } catch (e) {} if (opt.box && opt.box.id === 'mpPostsList' && opt.box.isConnected) { try { _renderFeedPostsImpl(opt); } catch (e) {} } };")
a=s.index("const __redraw = () =>"); b=s.index("// v2.140: แนบเพลง/ไฟล์เสียง")
seg=s[a:b]; head=seg[:seg.index("\n")+1]; rest=seg[len(head):]
n=rest.count("renderFeedPosts();"); assert n>=6, n
rest=rest.replace("renderFeedPosts();","__redraw();")
s=s[:a]+head+rest+s[b:]
open(path,'w',encoding='utf-8').write(s); print('replaced',n)
