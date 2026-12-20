p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("(x.media.type === 'image' && x.media.src && String(x.media.src).length < 450000) || (x.media.type === 'video' && x.media.vurl))).slice(0, 20);","(x.media.type === 'image' && x.media.src) || (x.media.type === 'video' && x.media.vurl))).slice(0, 20);")
rep("            const body = { authorUid: uid, createdAt: st.createdAt || now, day: dayOf(st.createdAt || now), expiresAt: st.expiresAt, durationHours: st.durationHours || 24, viewers: friendUids,","            let __ms = ''; if (st.media && st.media.type === 'image') { __ms = String(st.media.src).length < 450000 ? st.media.src : await shrinkImg(st.media.src, 440000); if (!__ms) { continue; } }\n            const body = { public: true, authorUid: uid, createdAt: st.createdAt || now, day: dayOf(st.createdAt || now), expiresAt: st.expiresAt, durationHours: st.durationHours || 24, viewers: friendUids,")
rep("msrc: (st.media && st.media.type === 'image') ? st.media.src : '', vurl: (st.media && st.media.type === 'video') ? String(st.media.vurl) : '',","msrc: __ms, vurl: (st.media && st.media.type === 'video') ? String(st.media.vurl) : '',")
rep("            const sig = [friendUids.length, st.text, st.bg,","            const sig = ['p1', friendUids.length, st.text, st.bg,")
rep("await ref.set({ authorUid: uid, text: String(n.text || '').slice(0, 200), ts: n.ts || Date.now(), expiresAt: n.expiresAt, viewers: friendUids });","await ref.set({ public: true, authorUid: uid, text: String(n.text || '').slice(0, 200), ts: n.ts || Date.now(), expiresAt: n.expiresAt, viewers: friendUids });")
rep("        storySubs = [C.db.collection('stories').where('viewers', 'array-contains', uid).where('day', 'in', days).onSnapshot(snap => {","        const __onStory = snap => {")
rep("""            if (ch) { try { saveState(); } catch (e) {} try { renderStoriesAndNotes(); } catch (e) {} }
          })().catch(fsErr);
        }, fsErr)];""","""            if (ch) { try { saveState(); } catch (e) {} try { renderStoriesAndNotes(); } catch (e) {} }
          })().catch(fsErr);
        };
        storySubs = [C.db.collection('stories').where('viewers', 'array-contains', uid).where('day', 'in', days).onSnapshot(__onStory, fsErr), C.db.collection('stories').where('public', '==', true).where('day', 'in', days).onSnapshot(__onStory, () => {})];""")
rep("        try { storySubs.push(C.db.collection('notes').where('viewers', 'array-contains', uid).onSnapshot(snap => {","        try { const __onNote = snap => {")
rep("""            if (ch) { try { saveState(); } catch (e) {} try { renderStoriesAndNotes(); renderFriendsChatTab(); } catch (e) {} }
          })().catch(fsErr);
        }, fsErr)); } catch (e) {}""","""            if (ch) { try { saveState(); } catch (e) {} try { renderStoriesAndNotes(); renderFriendsChatTab(); } catch (e) {} }
          })().catch(fsErr);
        }; storySubs.push(C.db.collection('notes').where('viewers', 'array-contains', uid).onSnapshot(__onNote, fsErr)); storySubs.push(C.db.collection('notes').where('public', '==', true).limit(80).onSnapshot(__onNote, () => {})); } catch (e) {}""")
rep("const APP_VERSION = '2.272.1';","const APP_VERSION = '2.272.2';")
rep("      { v: '2.272.1', date: '2026-12-20',","      { v: '2.272.2', date: '2026-12-20', how: ['Story และโน้ตที่คุณโพสต์ ตอนนี้ผู้ใช้ทุกคนเห็นได้ (ไม่ใช่แค่เพื่อน) และรูป Story ขนาดใหญ่ถูกย่อให้อัตโนมัติ ไม่ถูกข้ามไปเงียบๆ อีก'], pub: ['Story/โน้ตทุกคนเห็นได้'], items: ['Story และโน้ตของคุณทุกคนมองเห็นได้แล้ว'] },\n      { v: '2.272.1', date: '2026-12-20',")
open(p,'w',encoding='utf-8').write(s)
r=open('firestore.rules',encoding='utf-8').read()
a="allow read: if signedIn() && (request.auth.uid in resource.data.viewers || resource.data.authorUid == request.auth.uid);"
assert r.count(a)==1; r=r.replace(a,"allow read: if signedIn() && (resource.data.get('public', false) == true || request.auth.uid in resource.data.viewers || resource.data.authorUid == request.auth.uid);")
b="allow read: if signedIn() && (uid == request.auth.uid || request.auth.uid in resource.data.viewers);"
assert r.count(b)==1; r=r.replace(b,"allow read: if signedIn() && (uid == request.auth.uid || resource.data.get('public', false) == true || request.auth.uid in resource.data.viewers);")
open('firestore.rules','w',encoding='utf-8').write(r)
