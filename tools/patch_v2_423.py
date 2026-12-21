from pathlib import Path

app = Path('index.html')
text = app.read_text()


def replace(old, new):
    global text
    assert text.count(old) == 1, old
    text = text.replace(old, new)


replace("const APP_VERSION = '2.422.0';", "const APP_VERSION = '2.423.0';")
replace('const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      { v: '2.423.0', date: '2026-12-22', pub: ['คำเตือนพื้นที่ใกล้เต็มอ่านย้อนหลังได้ที่ตั้งค่า และไม่เด้งซ้ำบ่อย'], dev: ['คงข้อมูลผู้ใช้ไว้และไม่บันทึกซ้ำเมื่อย่อรูปไม่ได้เพิ่ม'], items: [] },""")
replace('        <div id="settingsBackupCard" class="glass rounded-2xl p-5 space-y-3">', """        <div id="settingsBackupCard" class="glass rounded-2xl p-5 space-y-3">
          <details id="rwStorageNotice" class="hidden rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm text-amber-100">
            <summary class="cursor-pointer font-semibold">พื้นที่ข้อมูลในเบราว์เซอร์ใกล้เต็ม</summary>
            <p id="rwStorageNoticeText" class="mt-2 text-xs leading-relaxed"></p>
          </details>""")
start = text.index("      function topKeys()")
end = text.index("      function collect(", start)
replace(text[start:end], """      const warningKey = 'rw_storage_notice_at';
      function reportUsage(size) {
        const low = size > 4300000;
        const notice = document.getElementById('rwStorageNotice');
        const details = document.getElementById('rwStorageNoticeText');
        notice?.classList.toggle('hidden', !low);
        if (!low) return;
        if (details) details.textContent = 'RealWorld ใช้พื้นที่ในเบราว์เซอร์ประมาณ ' + (size / 1000000).toFixed(2) +
          ' MB บันทึกสำเนา JSON ด้านล่างก่อนจัดการข้อมูลเก่า แอปจะไม่ลบแชตและรูปให้เอง';
        try {
          if (Date.now() - Number(localStorage.getItem(warningKey) || 0) < 86400000) return;
          localStorage.setItem(warningKey, String(Date.now()));
        } catch (error) {}
        showToast('พื้นที่ข้อมูลใกล้เต็ม · ดูที่ตั้งค่า › สำรองข้อมูล', 'warn');
      }
""")
replace("const before = usage(); if (!force && before < LIMIT) return;", "const before = usage(); if (!force && before < LIMIT) { reportUsage(before); return; }")
start = text.index("          try { saveState(); } catch (e) {}\n          const after = usage();")
end = text.index("\n        } catch (e) {} finally { busy", start)
replace(text[start:end], """          if (saved > 0) try { saveState(); } catch (e) {}
          const after = usage();
          reportUsage(after);
          if (after <= 4300000 && force && saved > 0) showToast('ย่อรูปในเครื่องให้แล้ว ประหยัด ' + Math.round(saved / 1024) + ' KB', 'success');""")
replace("      const k = kind + ':' + rt; const c = __cldSig[k];", "      const k = (window.YukoCloud?.user?.uid || 'guest') + ':' + kind + ':' + rt; const c = __cldSig[k];")
# Preserve jobs added by another upload while the processing queue awaits the network.
replace("        try { localStorage.setItem('rw_proc_v1', JSON.stringify(keep)); } catch (e) {}", """        try {
          const processed = new Set(q.filter(job => !keep.includes(job)).map(job => JSON.stringify(job)));
          const remaining = rwProcQ().filter(job => !processed.has(JSON.stringify(job)));
          localStorage.setItem('rw_proc_v1', JSON.stringify(remaining));
        } catch (e) {}""")
app.write_text(text)
