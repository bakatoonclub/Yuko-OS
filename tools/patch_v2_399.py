p='index.html';s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]);s=s.replace(a,b)
rep("const APP_VERSION = '2.398.0';","const APP_VERSION = '2.399.0';")
rep("const APP_CHANGELOG = [\n","const APP_CHANGELOG = [\n      { v: '2.399.0', date: '2026-12-21', pub: ['🤝 เป็นเพื่อนกันแล้ว = ติดตามกันอัตโนมัติทันที ไม่ต้องไปกดติดตามอีก (ทั้งคนรับและคนส่งคำขอ รวมเพื่อนเดิมที่เคยเป็นอยู่แล้วด้วย) • ถ้าอยากเลิกติดตามคนไหน กดเลิกได้ตามปกติ ระบบจะไม่ติดตามกลับมาเอง'], dev: ['rwFollow.auto(): วนเพื่อน cu.friends ที่มี cloudUid และยังไม่อยู่ใน rw_autofol_<uid> (localStorage) → push(follow) แล้วเพิ่ม cu.following/target.followers; มาร์คว่าจัดการแล้วเพื่อเคารพการเลิกติดตามด้วยมือ; เรียกทุก 8 วิ + หลังกดรับเพื่อน + หลังโหลด; ไม่แก้ rules (follows/{me_t} เขียนได้เฉพาะฝั่งตัวเอง)'], items: [] },\n")
rep("      window.rwFollow = { push: push,","""      let autoBusy = false;
      async function auto() {
        if (autoBusy) return; const me = myU(); const cu = cuL(); if (!me || !cu || cu.cloudUid !== me || !Array.isArray(cu.friends) || !cu.friends.length) return;
        autoBusy = true;
        try {
          const key = 'rw_autofol_' + me; let done = []; try { done = JSON.parse(localStorage.getItem(key) || '[]') || []; } catch (e) { done = []; }
          if (!Array.isArray(cu.following)) cu.following = []; let n = 0, ch = false;
          for (const fid of cu.friends.slice()) {
            if (n >= 20) break; if (done.indexOf(fid) >= 0) continue;
            const t = (state.users || []).find(function (x) { return x.id === fid; }); if (!t || !t.cloudUid || t.cloudUid === me) continue;
            if (cu.following.indexOf(fid) < 0) {
              n++; await push(fid, true);
              cu.following.push(fid); if (!Array.isArray(t.followers)) t.followers = []; if (t.followers.indexOf(cu.id) < 0) t.followers.push(cu.id); ch = true;
            }
            done.push(fid);
          }
          try { localStorage.setItem(key, JSON.stringify(done)); } catch (e) {}
          if (ch) { state.followingIds = cu.following.slice(); try { saveState(); } catch (e) {} }
        } catch (e) {} finally { autoBusy = false; }
      }
      setTimeout(auto, 4000); setInterval(function () { if (!document.hidden) auto(); }, 8000);
      window.rwFollow = { auto: auto, push: push,""")
rep("          const __p = window.YukoCloud.mirrorFriendAction(action, target); // v2.86.0","          const __p = window.YukoCloud.mirrorFriendAction(action, target); // v2.86.0\n          if (action === 'accept') setTimeout(function () { try { window.rwFollow && window.rwFollow.auto(); } catch (e) {} }, 1500);")
open(p,'w',encoding='utf-8').write(s)
