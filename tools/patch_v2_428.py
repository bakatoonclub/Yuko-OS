from pathlib import Path
p=Path('index.html');s=p.read_text()
def rep(a,b):
 global s
 assert s.count(a)==1,(a[:90],s.count(a))
 s=s.replace(a,b)
rep("const APP_VERSION = '2.427.0';", "const APP_VERSION = '2.428.0';")
rep('const APP_CHANGELOG = [', """const APP_CHANGELOG = [
      { v:'2.428.0', date:'2026-12-22', pub:['ประวัติอัปเดตอ่านง่ายขึ้น แสดงเฉพาะสิ่งที่เปลี่ยนและเป็นประโยชน์ต่อการใช้งาน'], dev:['Public view uses curated benefit-focused notes, omits technical steps, audit resolutions and incident credits; verified admin view retains original pub/how/dev/items with pagination and user preview'], items:[] },""")
rep('    function renderChangelogModal(prevVersion) {',Path('tools/user_release_notes_v2428.js').read_text()+'\n    function renderChangelogModal(prevVersion) {')
rep("const isAdm0 = (typeof isOwnerOrAdminUser === 'function') && isOwnerOrAdminUser();", "const isAdm0 = canShowAdminEntry();")
a=s.index('      const rels = APP_CHANGELOG.map');b=s.index('\n',a);line=s[a:b]
rep(line, """      const rels = (isAdm ? APP_CHANGELOG : APP_CHANGELOG.filter(r=>USER_RELEASE_NOTES[r.v]).map(r=>({v:r.v,date:r.date,pub:USER_RELEASE_NOTES[r.v]})))
        .filter(r=>(r.pub || []).length || (isAdm && ((r.dev || []).length || (r.items || []).length || (r.credits || []).length)))
        .slice(0,isAdm ? (window.__clAdminLimit || 40) : 15);""")
rep("(flt !== 'feat' && cr.length)", "(isAdm && flt !== 'feat' && cr.length)")
rep("(flt === 'all' && Array.isArray(rel.how) && rel.how.length)", "(isAdm && flt === 'all' && Array.isArray(rel.how) && rel.how.length)")
rep("(isAdm && flt === 'all' && __tech.length)", "(isAdm && __tech.length)")
rep("box.innerHTML = banner + filters + admNote + (cards || '<div class=\"text-center text-xs text-slate-500 py-8\">ยังไม่มีรายการในหมวดนี้</div>') + resolvedHtml;", """box.innerHTML = banner + admNote + filters + (cards || '<div class="text-center text-xs text-slate-500 py-8">ยังไม่มีรายการในหมวดนี้</div>') + (isAdm ? resolvedHtml : '')
        + (isAdm && APP_CHANGELOG.length > rels.length ? '<button type="button" data-cl-more class="w-full py-3 text-xs text-sky-300">ดูประวัติเพิ่มเติม</button>' : '');
      box.querySelector('[data-cl-more]')?.addEventListener('click',()=>{window.__clAdminLimit=(window.__clAdminLimit || 40)+40;renderChangelogModal(prevVersion);});""")
rep("if (t) { window.__clAsUser = !window.__clAsUser;", "if (t && canShowAdminEntry()) { window.__clAsUser = !window.__clAsUser;")
p.write_text(s)
