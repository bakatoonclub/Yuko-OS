"""v2.94.1 — แก้วิดีโอคอลรับสายแล้วไม่เห็นภาพ (Safari ไม่หยิบแทร็กวิดีโอที่มาทีหลังเสียง) — python3 tools/patch_v2_94_1.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.94.0';", "const APP_VERSION = '2.94.1';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.94.1', date: '2026-12-20', items: ['แก้วิดีโอคอลรับสายแล้วอีกฝั่งไม่เห็นภาพ (iPhone/Safari): ผูกภาพ+เสียงใหม่ทุกครั้งที่แทร็กมาถึง ซ่อนรูปโปรไฟล์ใหญ่เมื่อภาพขึ้น และแจ้งเตือนถ้า 8 วินาทีแล้วยังไม่มีภาพ'] },\n")
rep("""        pc.ontrack = (e) => { const v = $c('callRemoteVideo'); if (v && e.streams[0]) { v.srcObject = e.streams[0]; v.play && v.play().catch(() => {}); } };""",
"""        pc.ontrack = (e) => { // v2.94.1 สร้างสตรีมเอง + ผูกใหม่ทุกครั้งที่แทร็กมา (Safari ไม่หยิบวิดีโอที่มาทีหลังเสียง)
          const v = $c('callRemoteVideo'); if (!v) return;
          if (!CALL.remote) CALL.remote = new MediaStream();
          if (!CALL.remote.getTracks().includes(e.track)) CALL.remote.addTrack(e.track);
          v.playsInline = true; v.setAttribute('webkit-playsinline', ''); v.srcObject = null; v.srcObject = CALL.remote;
          v.onresize = v.onloadedmetadata = () => { if (v.videoWidth > 0) { const av = $c('callPeerAvatar'); if (av) av.classList.add('hidden'); clearTimeout(CALL.vtmr); } };
          v.play && v.play().catch(() => {});
          if (e.track.kind === 'video') { clearTimeout(CALL.vtmr); CALL.vtmr = setTimeout(() => { if (CALL.id && v.videoWidth === 0) showToast('ยังไม่ได้รับภาพจากอีกฝั่ง — ลองวางสายแล้วโทรใหม่ หรือโทรเสียงแทนค่ะ', 'warn'); }, 8000); }
        };""")
rep("""        CALL.pc = null; CALL.stream = null; CALL.id = '';""", """        clearTimeout(CALL.vtmr); CALL.remote = null; { const av = $c('callPeerAvatar'); if (av) av.classList.remove('hidden'); }
        CALL.pc = null; CALL.stream = null; CALL.id = '';""")
open(path, 'w', encoding='utf-8').write(s); print('ok')
