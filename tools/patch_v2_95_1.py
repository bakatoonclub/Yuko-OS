"""v2.95.1 — โปรไฟล์คนอื่นเต็มจอ + เลิกเตือน 'หน่วยความจำเต็ม' (ข้อมูลจาก Cloud ไม่เก็บรูปลง localStorage) — python3 tools/patch_v2_95_1.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.95.0';", "const APP_VERSION = '2.95.1';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.95.1', date: '2026-12-20', items: ['เปิดโปรไฟล์คนอื่นแบบเต็มจอเหมือนโปรไฟล์ตัวเอง', 'เลิกเตือน \"หน่วยความจำเบราว์เซอร์เต็ม\": รูปของโพสต์/Story ที่มาจาก Cloud ไม่ถูกเก็บลงเครื่องแล้ว (ดึงจาก Cloud ใหม่ทุกครั้ง) และคนที่ล็อกอิน Cloud จะไม่เห็นข้อความเตือนนี้'] },\n")
rep("""        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        let __ok = false;""", """        localStorage.setItem(STORAGE_KEY, JSON.stringify(__slimState()));
      } catch (e) {
        let __ok = false;""")
rep("""    function saveState() {
      syncCurrentUserRecordFromSettings();""", """    // v2.95.1 โพสต์/Story ที่ดึงมาจาก Cloud ไม่เก็บรูปลง localStorage (ดึงใหม่จาก Cloud ได้เสมอ) กันพื้นที่เต็ม
    function __slimState() {
      const strip = (p) => (p && p.cloud && p.media) ? Object.assign({}, p, { media: Object.assign({}, p.media, { src: undefined, items: undefined }) }) : p;
      return Object.assign({}, state, { feedPosts: (state.feedPosts || []).map(strip), stories: (state.stories || []).map(strip) });
    }
    function saveState() {
      syncCurrentUserRecordFromSettings();""")
rep("if (typeof showToast === 'function') showToast(__ok ? 'พื้นที่เก็บข้อมูลใกล้เต็ม", "if (typeof showToast === 'function' && !(window.YukoCloud && window.YukoCloud.user)) showToast(__ok ? 'พื้นที่เก็บข้อมูลใกล้เต็ม")
# นำเข้า: เติมรูปให้โพสต์/Story ที่โหลดจากเครื่องแล้วรูปหาย
rep("""        const before = [p.text, p.privacy, p.location].join('|');
        p.text = m.text || '';""", """        const before = [p.text, p.privacy, p.location, p.media && p.media.src ? 1 : 0].join('|');
        if (media && !(p.media && p.media.src)) p.media = media;
        p.text = m.text || '';""")
rep("""p.location = m.location || ''; p.authorName = u.displayName || u.username;
        return before !== [p.text, p.privacy, p.location].join('|');""", """p.location = m.location || ''; p.authorName = u.displayName || u.username;
        return before !== [p.text, p.privacy, p.location, p.media && p.media.src ? 1 : 0].join('|');""")
rep("""        if (state.stories.some(x => x.id === d.id)) return false;
        let ov = [];""", """        const ex = state.stories.find(x => x.id === d.id);
        if (ex) { if (m.msrc && !(ex.media && ex.media.src)) { ex.media = { type: 'image', src: m.msrc }; return true; } return false; }
        let ov = [];""")
# โปรไฟล์คนอื่นเต็มจอ
rep('<div id="memberProfileModal" class="hidden fixed inset-0 z-[95] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 pt-[max(env(safe-area-inset-top),16px)] pb-[max(env(safe-area-inset-bottom),16px)]">\n    <div class="glass-accent rounded-3xl w-full max-w-md max-h-[90vh] flex flex-col border border-sky-400/35 shadow-2xl overflow-hidden animate-in">\n      <div class="h-24 bg-gradient',
    '<div id="memberProfileModal" class="hidden fixed inset-0 z-[95] bg-slate-950 flex items-stretch justify-center">\n    <div class="bg-[#18191a] w-full h-full max-w-3xl flex flex-col overflow-hidden animate-in" style="padding-bottom:env(safe-area-inset-bottom)">\n      <div class="h-40 sm:h-56 bg-gradient')
open(path, 'w', encoding='utf-8').write(s); print('ok')
