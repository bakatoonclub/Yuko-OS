import sys
path=sys.argv[1]; s=open(path,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1, 'anchor %d: %s'%(s.count(a),a[:100]); s=s.replace(a,b)
rep("dev: ['gifts/{code} (ประกาศ","dev: ['fix composer: ระบบกู้ draft (rw_drafts_v2) ยังเก็บข้อความเก่าหลังโพสต์ → restore() หลัง renderFeedPosts/focusin เติมกลับ → เพิ่ม rwDrafts.clear(id) แล้วเรียกตอนโพสต์สำเร็จ', 'gifts/{code} (ประกาศ")
rep("pub: ['🎁 ของขวัญขึ้นหน้าฟีด!","pub: ['✍️ แก้ช่องพิมพ์แคปชันไม่เคลียร์หลังโพสต์: โพสต์เสร็จแล้วข้อความเดิมจะไม่กลับมาอีก', '🎁 ของขวัญขึ้นหน้าฟีด!")
rep("      window.rwDrafts = { snap, restore };","      window.rwDrafts = { snap, restore, clear: function (id) { try { const o = load(); let ch = false; Object.keys(o).forEach(function (k) { if (k.split('@')[0] === id) { delete o[k]; ch = true; } }); if (ch) save(o); } catch (e) {} } };")
rep("      if (inp) inp.value = '';\n      pendingFeedMedia = null;","      if (inp) { inp.value = ''; try { inp.style.height = 'auto'; } catch (e) {} }\n      try { window.rwDrafts && window.rwDrafts.clear('feedComposerInput'); } catch (e) {}\n      pendingFeedMedia = null;")
open(path,'w',encoding='utf-8').write(s)
