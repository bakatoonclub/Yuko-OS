p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("""        } catch (e) { $('fbMine').textContent = ''; }
      }
      async function send() {""","""        } catch (e) { $('fbMine').textContent = ''; }
      }
      /* v2.271.4 แจ้งผู้รายงานเมื่อบั๊ก/ข้อเสนอถูกแก้: (1) ทีมงานเปลี่ยนสถานะ/ใส่หมายเหตุ (2) รายการใน FIXED ด้านล่าง (เพิ่มทุกครั้งที่แก้บั๊กจากรายงาน) */
      const FIXED = { 'DAmIUc9WDgmML8TR2pXt': ['2.271.3', 'แก้ให้อัปโหลดรูปบน Android ได้แล้ว'] };
      function vGe(a, b) { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return true; }
      async function watchReplies() {
        const uid = myUid(); if (!uid || !C.db) return;
        let seen = {}; const key = 'rw_fbseen_' + uid; try { seen = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) {}
        let sn; try { sn = await C.db.collection('feedback').where('uid', '==', uid).limit(30).get(); } catch (e) { return; }
        let n = 0;
        sn.forEach(function (d) {
          const x = d.data() || {}; let tok = '', msg = '', ttl = '';
          if (x.reviewedAt && (x.status === 'done' || x.status === 'rejected' || x.status === 'planned' || x.note)) { tok = 'r' + x.reviewedAt; ttl = x.status === 'done' ? '✅ เรื่องที่คุณแจ้งแก้แล้ว' : (x.status === 'planned' ? '📌 ทีมงานรับเรื่องแล้ว' : (x.status === 'rejected' ? '💬 ทีมงานตอบเรื่องที่คุณส่ง' : '💬 ทีมงานตอบเรื่องที่คุณส่ง')); msg = (x.note ? x.note + ' — ' : '') + String(x.text || '').slice(0, 60); }
          else if (FIXED[d.id] && vGe(APP_VERSION, FIXED[d.id][0])) { tok = 'f' + FIXED[d.id][0]; ttl = '✅ บั๊กที่คุณแจ้งแก้แล้ว (v' + FIXED[d.id][0] + ')'; msg = FIXED[d.id][1] + ' — ขอบคุณที่ช่วยแจ้งนะคะ'; }
          if (!tok || seen[d.id] === tok) return; seen[d.id] = tok; n++;
          try { pushSystemNotification({ type: 'system', title: ttl, body: msg }); } catch (e) {}
          if (n === 1) showToast(ttl + ' — ดูได้ที่การแจ้งเตือน', 'success');
        });
        if (n) { try { localStorage.setItem(key, JSON.stringify(seen)); } catch (e) {} try { saveState(); } catch (e) {} }
      }
      window.addEventListener('yukocloud:auth', function () { setTimeout(watchReplies, 6000); }); setTimeout(watchReplies, 12000);
      async function send() {""")
rep("const APP_VERSION = '2.271.3';","const APP_VERSION = '2.271.4';")
rep("      { v: '2.271.3', date: '2026-12-20',","      { v: '2.271.4', date: '2026-12-20', how: ['เมื่อบั๊กหรือข้อเสนอที่คุณแจ้งถูกแก้หรือทีมงานตอบกลับ จะมีแจ้งเตือนส่งถึงคุณโดยตรงในกล่องแจ้งเตือน'], pub: ['แจ้งผู้รายงานเมื่อบั๊กถูกแก้'], items: ['แจ้งกลับถึงคุณเมื่อบั๊กที่คุณรายงานถูกแก้แล้ว'] },\n      { v: '2.271.3', date: '2026-12-20',")
open(p,'w',encoding='utf-8').write(s)
