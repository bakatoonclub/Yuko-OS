p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:70]); s=s.replace(a,b)
rep("      function save() { try { if (S) localStorage.setItem(KEY0 + uid(), JSON.stringify(S)); } catch (e) {} }",
r"""      /* v2.270 น้องข้ามอุปกรณ์/ข้ามบัญชีในเครื่อง: เก็บสำเนาตาม cloudUid + ซิงก์ขึ้น Cloud (users/{uid}/private/pet — กฎเดิมรองรับ ไม่ต้องแก้ rules) */
      function cuid() { try { const u = getCurrentUser(); return u && u.cloudUid ? u.cloudUid : ''; } catch (e) { return ''; } }
      function isDefaultPet(o) { return !o || (o.name === 'น้องแสง' && !o.renames && !(o.bond > 0.5) && (!o.owned || o.owned.length <= 2) && !(o.skinPicks > 0)); }
      let cSig = '', cPushT = 0, cBusy = false;
      function impSig(o) { try { return JSON.stringify([o.name, o.renames, o.skin, o.skinPicks, (o.owned || []).length, o.eq, o.inv, Math.floor(o.coins || 0), o.scene, o.props]); } catch (e) { return ''; } }
      function cloudPush(now) {
        if (cPushT && !now) return; clearTimeout(cPushT); cPushT = 0;
        const run = async function () {
          cPushT = 0; try {
            const C = window.YukoCloud; const cu = getCurrentUser(); if (!(S && !isDefaultPet(S) && S.__csync && C && C.ready && C.user && C.db && cu && cu.cloudUid === C.user.uid)) return;
            const o = JSON.parse(JSON.stringify(S)); delete o.__id; delete o.__csync; if (o.inbox && o.inbox.length > 40) o.inbox = o.inbox.slice(-40); const js = JSON.stringify(o); if (js.length > 600000) return;
            await C.db.collection('users').doc(C.user.uid).collection('private').doc('pet').set({ v: 1, upd: S.upd || Date.now(), data: js, at: Date.now() });
          } catch (e) { window.__rwPetSyncErr = (e && e.code) || 'err'; }
        };
        if (now) run(); else cPushT = setTimeout(run, 15000);
      }
      async function cloudSync() {
        if (cBusy || !S || S.__csync) return; const C = window.YukoCloud; const cu = getCurrentUser();
        if (!(C && C.ready && C.user && C.db && cu && cu.cloudUid === C.user.uid)) return; cBusy = true;
        try {
          const sn = await C.db.collection('users').doc(C.user.uid).collection('private').doc('pet').get(); const keepId = S.__id;
          if (sn.exists) {
            const d = sn.data(); let o = null; try { o = JSON.parse(d.data); } catch (e) { o = null; }
            if (o && typeof o === 'object' && (isDefaultPet(S) || (d.upd || 0) > (S.upd || 0) + 1000)) { o.__id = keepId; o.upd = d.upd || Date.now(); S = o; try { localStorage.setItem(KEY0 + uid(), JSON.stringify(S)); } catch (e) {} S.__csync = 1; try { render(); if (document.getElementById('rwPetPnl')) panel(); } catch (e) {} cBusy = false; return; }
          }
          S.__csync = 1; cBusy = false; if (!isDefaultPet(S)) cloudPush(true);
        } catch (e) { cBusy = false; }
      }
      window.rwPetCloudSync = cloudSync;
      function save() {
        try {
          if (!S) return; const sg = impSig(S); if (sg !== cSig) { cSig = sg; S.upd = Date.now(); }
          const js = JSON.stringify(S); localStorage.setItem(KEY0 + uid(), js); const cu = cuid(); if (cu && !isDefaultPet(S)) localStorage.setItem('rw_pet_cu_' + cu, js);
          if (S.__csync && !isDefaultPet(S)) cloudPush(false);
        } catch (e) {}
      }
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && S && S.__csync) cloudPush(true); });
      window.addEventListener('yukocloud:auth', function () { setTimeout(cloudSync, 1500); }); setInterval(function () { if (S && !S.__csync) cloudSync(); }, 20000);""")
rep("        let o = null; try { o = JSON.parse(localStorage.getItem(KEY0 + id) || 'null'); } catch (e) { o = null; }\n        const now = Date.now();",
    "        let o = null; try { o = JSON.parse(localStorage.getItem(KEY0 + id) || 'null'); } catch (e) { o = null; }\n        if (!o || typeof o !== 'object') { const cu0 = cuid(); if (cu0) { try { o = JSON.parse(localStorage.getItem('rw_pet_cu_' + cu0) || 'null'); } catch (e) { o = null; } } }\n        const now = Date.now();")
s=s.replace("const APP_VERSION = '2.269.0';","const APP_VERSION = '2.270.0';")
k="      { v: '2.269.0',"; assert s.count(k)==1
s=s.replace(k,"      { v: '2.270.0', date: '2026-12-20', how: ['น้องสัตว์เลี้ยงจำชื่อและข้อมูลทั้งหมดข้ามอุปกรณ์ได้แล้ว (มือถือ คอมพิวเตอร์ แท็บเล็ต) เมื่อล็อกอินบัญชีเดียวกัน ไม่ต้องตั้งชื่อน้องใหม่อีก และสิทธิ์เปลี่ยนชื่อฟรีไม่ถูกรีเซ็ต'], pub: ['น้องซิงก์ข้ามอุปกรณ์ จำชื่อได้'], items: ['น้องสัตว์เลี้ยงจำชื่อและข้อมูลข้ามมือถือและคอมพิวเตอร์ได้แล้ว'] },\n"+k)
open(p,'w',encoding='utf-8').write(s)
print('ok')
