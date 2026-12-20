"""v2.139.0 เปลี่ยนรูปโปรไฟล์/รูปปก → ขึ้นโพสต์ในฟีดและหน้าโปรไฟล์ตัวเอง (ลบได้ปกติ)"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.138.0';", "const APP_VERSION = '2.139.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.139.0', date: '2026-12-20', pub: ['เปลี่ยนรูปโปรไฟล์หรือรูปปก แล้วจะขึ้นเป็นโพสต์ในฟีดและหน้าโปรไฟล์ของคุณ ลบได้ตามปกติ'], items: ['postProfileChange(kind): สร้างโพสต์ tag \"รูปโปรไฟล์ใหม่\"/\"รูปปกใหม่\" (privacy public) หลังเปลี่ยนรูปสำเร็จ', 'ใช้ระบบโพสต์เดิมทั้งหมด จึงลบ/ไลก์/คอมเมนต์ได้เหมือนโพสต์ทั่วไป'] },\n")
rep("    // Avatar Upload handlers (user & assistant)\n", """    // v2.139: เปลี่ยนรูปโปรไฟล์/รูปปก → โพสต์ลงฟีด (ลบได้ปกติ)
    function postProfileChange(kind, src) {
      try {
        const cu = (state.users || []).find(x => x.id === state.currentUserId);
        if (!cu || !src) return;
        state.feedPosts.unshift({
          id: 'post_' + Date.now(), authorId: cu.id, authorName: cu.displayName || cu.username,
          authorAvatar: cu.avatar || (state.settings && state.settings.userAvatar) || '', authorHandle: cu.username, authorEmail: cu.email || '',
          tag: kind === 'cover' ? 'รูปปกใหม่' : 'รูปโปรไฟล์ใหม่', privacy: 'public',
          text: kind === 'cover' ? (cu.displayName || cu.username) + ' เปลี่ยนรูปปกใหม่' : (cu.displayName || cu.username) + ' เปลี่ยนรูปโปรไฟล์ใหม่',
          location: '', taggedUsers: [], media: { type: 'image', src }, profileChange: kind, ts: Date.now(), reactions: {}, comments: []
        });
        saveState();
        if (typeof renderFeedPosts === 'function') renderFeedPosts();
        if (typeof renderProfileTimeline === 'function') renderProfileTimeline();
      } catch (e) {}
    }

    // Avatar Upload handlers (user & assistant)
""")
rep("        showToast(`เปลี่ยนรูปโปรไฟล์เรียบร้อยค่ะ!${driveMsg}`, 'success');", "        postProfileChange('avatar', c.dataUrl);\n        showToast(`เปลี่ยนรูปโปรไฟล์เรียบร้อยค่ะ!${driveMsg}`, 'success');")
rep("        showToast('เปลี่ยนรูปปกโปรไฟล์เรียบร้อยค่ะ!', 'success');", "        postProfileChange('cover', c.dataUrl);\n        showToast('เปลี่ยนรูปปกโปรไฟล์เรียบร้อยค่ะ!', 'success');")
open(path, 'w', encoding='utf-8').write(s)
