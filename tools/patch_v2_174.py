import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70])
    s=s.replace(a,b)
rep("const APP_VERSION = '2.173.0';","const APP_VERSION = '2.174.0';")
rep("""          } else if (action === 'accept') {
            await acceptNow();
          }""","""          } else if (action === 'accept') {
            try { await acceptNow(); }
            catch (e1) {
              // v2.174 ยอมรับไม่ได้ → ดูสาเหตุจริง: เป็นเพื่อนกันแล้ว / ไม่มีคำขอบน Cloud (ส่งตอนยังไม่ได้ผูก Cloud) → ส่งคำขอของเราไปแทน ให้อีกฝั่งกดยอมรับ
              let sn = null; try { sn = await ref.get(); } catch (e2) {}
              const d0 = sn && sn.exists ? sn.data() : null;
              if (d0 && d0.status === 'accepted') { /* สำเร็จอยู่แล้ว */ }
              else if (!d0) { await ref.set({ users: [uid, t], from: uid, to: t, status: 'pending', createdAt: Date.now(), updatedAt: Date.now() }); try { showToast('คำขอเดิมไม่ได้อยู่บน Cloud — ส่งคำขอกลับให้แล้ว ให้เพื่อนกดยอมรับอีกครั้งค่ะ', 'info'); } catch (e3) {} }
              else throw e1;
            }
          }""")
a="    const APP_CHANGELOG = [\n"
s=s.replace(a,a+"      { v: '2.174.0', date: '2026-12-20', pub: ['แก้รับเพื่อนไม่ได้: ถ้าคำขอเดิมไม่ได้อยู่บน Cloud ระบบส่งคำขอกลับให้เอง และถ้าเป็นเพื่อนกันแล้วก็นับว่าสำเร็จ'], items: ['mirrorFriendAction accept: fallback อ่านเอกสาร friendships แล้วตัดสินใจ'] },\n")
open(p,'w',encoding='utf-8').write(s)
