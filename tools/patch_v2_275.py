p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:60]); s=s.replace(a,b)
rep("const APP_VERSION = '2.274.1';","const APP_VERSION = '2.275.0';")
rep("      { v: '2.274.1', date:","      { v: '2.275.0', date: '2026-12-21', how: ['ลดการอ่าน Firestore ลงมาก: ฟังโพสต์/Story/โน้ตไม่เริ่มใหม่ซ้ำโดยไม่จำเป็น (เดิมเริ่มใหม่ทุกครั้งที่เพื่อนเปลี่ยนหรือกดรีเฟรช ทำให้อ่านข้อมูลทั้งหมดซ้ำ)', 'เปิดแคชออฟไลน์ของ Firestore ในเครื่อง รีโหลดแล้วไม่ต้องอ่านซ้ำทุกอย่าง'], pub: ['โหลดเร็วขึ้นและประหยัดโควตาคลาวด์'], items: ['โหลด Story โน้ต และน้องสัตว์เลี้ยงเสถียรขึ้น และไม่ทำให้โควตาคลาวด์หมดเร็ว'] },\n      { v: '2.274.1', date:")
rep("            C.db = fb.firestore();\n","            C.db = fb.firestore();\n            try { C.db.enablePersistence({ synchronizeTabs: true }).catch(function () {}); } catch (e) {} /* v2.275 แคชในเครื่อง ลดการอ่านซ้ำ */\n")
# story sync idempotent
rep("""      C.startStorySync = function () {
        const uid = myUid(); if (!uid || !C.db) return;
        C.stopStorySync();
        const days = lastDays(8);""","""      C.startStorySync = function (force) {
        const uid = myUid(); if (!uid || !C.db) return;
        const days = lastDays(8); const key = uid + '|' + days[0];
        if (!force && storySubs.length && C.__ssKey === key) return; /* v2.275 ไม่เริ่มฟังซ้ำ (แต่ละครั้งอ่านทั้งหมดใหม่) */
        C.__ssKey = key;
        C.stopStorySync();""")
rep("""      C.startPostSync = function () {
        const uid = myUid(); if (!uid || !C.db) return;
        C.stopPostSync();
        const days = lastDays(3);""","""      C.startPostSync = function (force) {
        const uid = myUid(); if (!uid || !C.db) return;
        const days = lastDays(3); const key = uid + '|' + days[0];
        if (!force && postSubs.length && C.__psKey === key) return;
        C.__psKey = key;
        C.stopPostSync();""")
rep("if (force && C && C.user && C.startStorySync) C.startStorySync(); } catch (e) {}","if (force && C && C.user && C.startStorySync) C.startStorySync(); } catch (e) {} /* v2.275 force ที่นี่ = ตรวจวันที่เปลี่ยนเท่านั้น ไม่ใช่เริ่มฟังใหม่ */")
open(p,'w',encoding='utf-8').write(s)
