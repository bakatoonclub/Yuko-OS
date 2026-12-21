from pathlib import Path

app = Path('index.html')
text = app.read_text()


def replace(old, new):
    global text
    assert text.count(old) == 1, old
    text = text.replace(old, new)


replace("const APP_VERSION = '2.420.0';", "const APP_VERSION = '2.421.0';")
replace('const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      { v: '2.421.0', date: '2026-12-22', pub: ['เจ้าของดูตัวอย่างและสำรองสิทธิ์ก่อนเริ่มจัดทีมใหม่ได้'], dev: ['รีเซ็ตเฉพาะบทบาทและสิทธิ์ที่ตั้งเพิ่ม โดยคงเจ้าของและสถานะระงับ/แบน'], items: [] },""")
replace('      <div id="cloudAdminList" class=', """      <details id="rwRoleReset" class="hidden border-b border-slate-800 px-4 py-2 text-sm text-slate-200">
        <summary class="cursor-pointer font-semibold">จัดยศใหม่ทั้งระบบ</summary>
        <p class="my-2 text-xs text-slate-400">คืนยศสมาชิกและล้างสิทธิ์รายบุคคล คงสิทธิ์เจ้าของและสถานะระงับหรือแบน</p>
        <div class="flex flex-wrap gap-2">
          <button type="button" data-role-reset="preview" class="rounded-lg bg-slate-700 px-3 py-2">ดูผลก่อนใช้</button>
          <button type="button" data-role-reset="backup" class="hidden rounded-lg bg-slate-700 px-3 py-2">บันทึกสำเนาสิทธิ์</button>
          <button type="button" data-role-reset="apply" class="hidden rounded-lg bg-rose-800 px-3 py-2">ยืนยันรีเซ็ต</button>
        </div>
        <p id="rwRoleResetStatus" class="mt-2 text-xs text-slate-300" role="status"></p>
      </details>
      <div id="cloudAdminList" class=""")
replace("      let adminPanelUid = '';", "      let adminPanelUid = '';\n      let roleResetPlan = null, roleResetBusy = false;")
replace("        adminPanelUid = '';\n        roster = [];", """        adminPanelUid = '';
        roleResetPlan = null;
        document.getElementById('rwRoleReset')?.classList.add('hidden');
        roster = [];""")
replace("        const canAdmin = canOpenAdminPanel();", """        const canAdmin = canOpenAdminPanel();
        document.getElementById('rwRoleReset')?.classList.toggle('hidden', !(canAdmin && C.isOwnerAccount()));""")
replace("        adminPanelUid = uid;\n        document.getElementById('cloudAdminModal')", """        adminPanelUid = uid;
        const resetPanel = document.getElementById('rwRoleReset');
        resetPanel.classList.toggle('hidden', !C.isOwnerAccount());
        resetPanel.open = false;
        document.getElementById('cloudAdminModal')""")
replace("      async function loadRoster() {", """      function resetRoleFor(role) {
        return role === 'banned' || role === 'suspended' ? role : 'member';
      }

      function resetStatus(message, backup = false, apply = false) {
        const panel = document.getElementById('rwRoleReset');
        document.getElementById('rwRoleResetStatus').textContent = message;
        panel.querySelector('[data-role-reset="backup"]').classList.toggle('hidden', !backup);
        panel.querySelector('[data-role-reset="apply"]').classList.toggle('hidden', !apply);
      }

      document.getElementById('rwRoleReset')?.addEventListener('click', async event => {
        const action = event.target.closest('[data-role-reset]')?.dataset.roleReset;
        const uid = adminPanelUid;
        if (!action || roleResetBusy || !canUseAdminPanel(uid) || !C.isOwnerAccount()) return;
        roleResetBusy = true;
        let changed = 0;
        try {
          if (action === 'preview') {
            roleResetPlan = null;
            resetStatus('กำลังอ่านสิทธิ์จาก Firestore…');
            const snapshot = await C.db.collection('roles').get({ source: 'server' });
            if (!canUseAdminPanel(uid) || !C.isOwnerAccount()) return;
            const entries = snapshot.docs.flatMap(doc => {
              if (doc.id === uid) return [];
              const old = doc.data();
              const role = resetRoleFor(old.role);
              return old.role === role && !Object.hasOwn(old, 'perms') ? [] : [{ id: doc.id, old, role }];
            });
            roleResetPlan = { uid, entries, exported: false };
            const demoted = entries.filter(entry => entry.role !== entry.old.role).length;
            resetStatus(entries.length ? 'พบ ' + entries.length + ' บัญชีที่จะเปลี่ยน โดย ' + demoted + ' บัญชีจะกลับเป็นสมาชิก กรุณาบันทึกสำเนาก่อน' : 'ไม่พบสิทธิ์เดิมที่ต้องล้าง', Boolean(entries.length));
            return;
          }
          const plan = roleResetPlan;
          if (!plan || plan.uid !== uid || !plan.entries.length) return;
          if (action === 'backup') {
            const backup = JSON.stringify({ version: APP_VERSION, createdAt: new Date().toISOString(), roles: plan.entries.map(({ id, old }) => ({ id, ...old })) }, null, 2);
            const url = URL.createObjectURL(new Blob([backup], { type: 'application/json' }));
            const link = document.createElement('a');
            link.href = url;
            link.download = 'realworld-role-backup-' + Date.now() + '.json';
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 30000);
            plan.exported = true;
            resetStatus('เริ่มดาวน์โหลดสำเนาแล้ว ตรวจว่าไฟล์ถูกบันทึกก่อนยืนยัน', true, true);
            return;
          }
          if (action !== 'apply' || !plan.exported) return;
          if (!window.confirm('ยืนยันคืนยศและล้างสิทธิ์รายบุคคล ' + plan.entries.length + ' บัญชี? การตั้งทีมงานใหม่ต้องทำทีละบัญชี')) return;
          resetStatus('กำลังรีเซ็ตสิทธิ์…');
          for (let offset = 0; offset < plan.entries.length; offset += 100) {
            const batch = plan.entries.slice(offset, offset + 100);
            const refs = batch.map(entry => C.db.collection('roles').doc(entry.id));
            await C.db.runTransaction(async transaction => {
              const snapshots = await Promise.all(refs.map(ref => transaction.get(ref)));
              if (!canUseAdminPanel(uid) || !C.isOwnerAccount()) throw new Error('owner changed');
              snapshots.forEach((doc, index) => {
                const entry = batch[index];
                const current = doc.data();
                if (!doc.exists || current.role !== entry.old.role || current.updatedAt !== entry.old.updatedAt ||
                    JSON.stringify(current.perms) !== JSON.stringify(entry.old.perms)) throw new Error('role changed');
              });
              batch.forEach((entry, index) => {
                transaction.update(refs[index], { role: entry.role, perms: firebase.firestore.FieldValue.delete(), updatedBy: uid, updatedAt: Date.now() });
              });
              transaction.set(C.db.collection('adminLog').doc(), { by: uid, target: '', action: 'role-reset', detail: String(batch.length), ts: Date.now() });
            });
            changed += batch.length;
          }
          if (canUseAdminPanel(uid)) {
            resetStatus('รีเซ็ตสำเร็จ ' + changed + ' บัญชี');
            await loadRoster();
          }
        } catch (error) {
          if (canUseAdminPanel(uid)) {
            const message = error.message === 'role changed' ? 'มีสิทธิ์เปลี่ยนระหว่างตรวจ กรุณาดูตัวอย่างใหม่' : 'ดำเนินการไม่สำเร็จ ตรวจสิทธิ์ Firestore และเครือข่าย';
            resetStatus(message + (changed ? ' · บันทึกไปแล้ว ' + changed + ' บัญชี' : ''));
          }
        } finally {
          if (action === 'apply') roleResetPlan = null;
          roleResetBusy = false;
        }
      });

      async function loadRoster() {""")
app.write_text(text)

rules = Path('firestore.rules')
source = rules.read_text()
old = "    function myRole() { return ownerAcct() ? 'owner' : roleOf(request.auth.uid); }"
assert source.count(old) == 1
source = source.replace(old, """    function myRole() {
      let stored = signedIn() ? roleOf(request.auth.uid) : 'member';
      return ownerAcct() ? 'owner' : (stored == 'owner' ? 'member' : stored);
    }""")
old = """          (ownerAcct() && (inc().role != 'owner' || uid == request.auth.uid)
            && (resource == null || resource.data.role != 'owner' || uid == request.auth.uid))"""
assert source.count(old) == 1
source = source.replace(old, """          (ownerAcct() && (uid == request.auth.uid ? inc().role == 'owner' : inc().role != 'owner'))""")
source = source.replace("inc().s in ['head', 'face', 'body', 'back']", "inc().s in ['head', 'face', 'body', 'back', 'feet']", 1)
rules.write_text(source)
