"""v2.118.0 — ลบโพสต์วิดีโอแล้วสั่งลบไฟล์ที่ Cloudinary ด้วย (ผ่าน Cloudflare Worker) — ปิดไว้จนใส่ CLD_WORKER"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.117.1';", "const APP_VERSION = '2.118.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.118.0', date: '2026-12-20', items: ['ลบโพสต์ที่มีวิดีโอ → ลบไฟล์วิดีโอที่ที่เก็บ Cloud ด้วย (ผ่านเซิร์ฟเวอร์กลางตรวจสิทธิ์ เจ้าของโพสต์/ทีมงานเท่านั้น) • ถ้าลบไฟล์ไม่สำเร็จจะไม่ลบโพสต์ ให้ลองใหม่ (กันไฟล์ค้าง)'] },\n")
rep("connect-src 'self' https://api.cloudinary.com", "connect-src 'self' https://*.workers.dev https://api.cloudinary.com")
rep("    function cldUrl(publicId) {", """    const CLD_WORKER = ''; // URL ของ Cloudflare Worker (tools/worker/delete-video.js) — ว่าง = ไม่ลบไฟล์ที่ Cloud
    async function cldDeleteVideo(p) {
      try {
        if (!CLD_WORKER || !p || !p.media || !p.media.vurl) return true;
        const C = window.YukoCloud; if (!(C && C.ready && C.user)) return true;
        const docId = p.cloud ? p.id : (C.user.uid + '_' + p.id);
        const tok = await C.user.getIdToken();
        const r = await fetch(CLD_WORKER, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok }, body: JSON.stringify({ docId }) });
        return r.ok;
      } catch (e) { return false; }
    }
    function cldUrl(publicId) {""")
rep("          state.feedPosts = state.feedPosts.filter(x => x.id !== btn.dataset.delPost);", "          if (__dp && __dp.media && __dp.media.vurl && !(await cldDeleteVideo(__dp))) { showToast('ลบไฟล์วิดีโอที่ Cloud ไม่สำเร็จ ลองใหม่อีกครั้งค่ะ', 'warn'); return; }\n          state.feedPosts = state.feedPosts.filter(x => x.id !== btn.dataset.delPost);")
open(path, 'w', encoding='utf-8').write(s)
