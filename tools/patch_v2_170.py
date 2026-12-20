import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.169.0';","const APP_VERSION = '2.170.0';")
# mirror right after profile change
rep("""        if (typeof renderProfileTimeline === 'function') renderProfileTimeline();
      } catch (e) {}
    }

    // Avatar Upload handlers""","""        if (typeof renderProfileTimeline === 'function') renderProfileTimeline();
        // v2.170 ส่งขึ้น Cloud ทันที เพื่อนจะเห็นโพสต์เปลี่ยนรูปโดยไม่ต้องรอ
        [1200, 6000, 20000].forEach(ms => setTimeout(() => { try { const C = window.YukoCloud; if (C && C.mirrorPosts) C.mirrorPosts(); } catch (e) {} }, ms));
      } catch (e) {}
    }

    // Avatar Upload handlers""")
# pin tier
rep("""        const fresh = isMine ? ageHours <= 6 : (!seen0.has(p.id) && ageHours <= 72);""","""        // v2.170 โพสต์เปลี่ยนรูปโปรไฟล์/ปกของเพื่อน-คนที่ติดตาม ค้างบนสุด 72 ชม. แม้เคยเห็นแล้ว (ไม่หายตอนรีเฟรช)
        const isPc = Boolean(p.profileChange || p.tag === 'รูปโปรไฟล์ใหม่' || p.tag === 'รูปปกใหม่');
        const pcPin = isPc && (isFr || isFol) && ageHours <= 72;
        const fresh = pcPin || (isMine ? ageHours <= 6 : (!seen0.has(p.id) && ageHours <= 72));""")
rep("if (fresh && !isMine) reason = '🆕 ใหม่'","if (pcPin) reason = '🖼️ เปลี่ยนรูปใหม่' + (reason ? ' • ' + reason : '');\n        else if (fresh && !isMine) reason = '🆕 ใหม่'")
# changelog
a="    const APP_CHANGELOG = [\n"
assert s.count(a)==1
s=s.replace(a,a+"      { v: '2.170.0', date: '2026-12-20', pub: ['เพื่อนเปลี่ยนรูปโปรไฟล์/รูปปก จะขึ้นหน้าฟีดค้างไว้ด้านบน 3 วัน ไม่หายตอนรีเฟรช', 'โพสต์เปลี่ยนรูปส่งขึ้น Cloud ทันที'], items: ['sortFeedByAffinity: pcPin ปักหมุดโพสต์ profileChange ของเพื่อน/ติดตาม ≤72 ชม.','postProfileChange เรียก mirrorPosts ที่ 1.2/6/20 วินาที'] },\n")
open(p,'w',encoding='utf-8').write(s)
