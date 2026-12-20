p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
rep("      function go() { const i = $('aiInput'); const t = i.value.trim(); if (!t) return; i.value = ''; me(t); handle(t); }","""      // v2.196 ค้นหาได้ทุกอย่าง + จำสิ่งที่ผู้ใช้สอน + เรียนรู้ว่าเคยเลือกอะไรจากคำค้นเดิม
      function searchAll(q0) {
        const q = String(q0 || '').toLowerCase().trim(); if (q.length < 2) return [];
        const d = load(); d.notes = d.notes || []; d.sk = d.sk || {}; const out = []; const cu = meU(); const has = (v) => String(v || '').toLowerCase().includes(q);
        (state.users || []).filter(u => cu && u.id !== cu.id && (has(u.displayName) || has(u.username))).slice(0, 4).forEach(u => out.push({ k: 'u:' + u.id, l: '👤 ' + (u.displayName || u.username), fn: () => { close(); openMemberProfile(u.id); } }));
        const seenP = new Set(); Object.entries(state.directChats || {}).forEach(([key, arr]) => { (arr || []).slice().reverse().forEach(m => { if (!m || !m.text || !has(m.text) || !cu) return; const pid = m.from === cu.id ? m.to : m.from; if (seenP.has(pid) || seenP.size >= 3) return; seenP.add(pid); const u = (state.users || []).find(x => x.id === pid); if (u) out.push({ k: 'c:' + pid, l: '💬 ' + (u.displayName || u.username) + ': ' + m.text.slice(0, 22), fn: () => { close(); openPrivateChat(pid); } }); }); });
        (state.feedPosts || []).filter(p => p && has(p.text)).slice(0, 4).forEach(p => out.push({ k: 'p:' + p.id, l: '📰 ' + String(p.text).slice(0, 28), fn: () => { close(); switchTab('home'); setTimeout(() => { const a = document.querySelector('article[data-pid="' + p.id + '"]'); if (a) { a.scrollIntoView({ behavior: 'smooth', block: 'center' }); a.classList.add('rw-glow'); setTimeout(() => a.classList.remove('rw-glow'), 1400); } }, 350); } }));
        (state.memories || []).filter(m => m && (has(m.title) || has(m.content) || has(m.text))).slice(0, 3).forEach(m => out.push({ k: 'm:' + (m.id || m.title), l: '🕒 ' + String(m.title || m.content || m.text).slice(0, 28), fn: () => { close(); switchTab('memory'); } }));
        (state.tasks || []).filter(t => t && (has(t.title) || has(t.text))).slice(0, 3).forEach(t => out.push({ k: 't:' + (t.id || t.title), l: '✅ ' + String(t.title || t.text).slice(0, 28), fn: () => { close(); switchTab('tasks'); } }));
        d.notes.filter(n => has(n.t)).slice(0, 3).forEach(n => out.push({ k: 'n:' + n.ts, l: '🧠 ' + n.t.slice(0, 30), fn: () => bot('🧠 ที่เคยให้จำไว้:\\n“' + escapeHtml(n.t) + '”') }));
        Object.entries(FEAT).filter(([k, f]) => has(f.l) || f.kw.some(w => has(w))).slice(0, 2).forEach(([k, f]) => out.push({ k: 'f:' + k, l: f.l, fn: () => runFeat(k, true) }));
        const fav = d.sk[q]; out.sort((a, b) => (b.k === fav) - (a.k === fav)); return out.slice(0, 9).map(o => Object.assign(o, { q, fav: o.k === fav }));
      }
      function showFound(q0, res) {
        const d = load(); d.sk = d.sk || {};
        bot('🔎 เจอ ' + res.length + ' รายการสำหรับ “' + escapeHtml(q0) + '” ค่ะ' + (res[0].fav ? '\\n⭐ อันแรกคืออันที่คุณเคยเลือกบ่อย' : ''), res.map(r => [(r.fav ? '⭐ ' : '') + r.l, () => { try { d.sk[r.q] = r.k; save(); } catch (e) {} r.fn(); }]));
      }
      function go() { const i = $('aiInput'); const t = i.value.trim(); if (!t) return; i.value = ''; me(t); handle(t); }""")
rep("        // นำทางด้วยคีย์เวิร์ด (เรียงยาวก่อน)","""        if ((m = q0.match(/^(?:จำไว้ว่า|จำไว้|บันทึกไว้ว่า|ช่วยจำ)\\s*[:：]?\\s*([\\s\\S]{2,300})$/))) { d.notes = d.notes || []; d.notes.unshift({ t: m[1].trim(), ts: Date.now() }); d.notes.length = Math.min(d.notes.length, 100); save(); bot('จำไว้แล้วค่ะ 🧠\\n“' + escapeHtml(m[1].trim()) + '”\\nพิมพ์ <b>ค้นหา …</b> เมื่ออยากให้ช่วยนึก'); return; }
        if (/(จำอะไรไว้|ที่จำไว้|ฉันให้จำ|สิ่งที่จำ)/.test(q)) { const n = (d.notes || []).slice(0, 8); bot(n.length ? '🧠 ที่จำไว้:\\n' + n.map((x, i) => (i + 1) + '. ' + escapeHtml(x.t)).join('\\n') : 'ยังไม่มีอะไรที่ให้จำไว้ค่ะ ลองพิมพ์ “จำไว้ว่า …”'); return; }
        if ((m = q0.match(/^(?:ค้นหา|ค้น|search|หาโพสต์|หาข้อความ|นึกให้หน่อย)\\s*(.+)$/i))) { const r = searchAll(m[1]); if (r.length) showFound(m[1], r); else bot('ไม่เจอ “' + escapeHtml(m[1]) + '” ในแอปเลยค่ะ 🙈'); return; }
        // นำทางด้วยคีย์เวิร์ด (เรียงยาวก่อน)""")
rep("        unknown = { q, t: Date.now() };\n        bot('ยังไม่เข้าใจ","        { const r = searchAll(q0); if (r.length) { showFound(q0, r); return; } }\n        unknown = { q, t: Date.now() };\n        bot('ยังไม่เข้าใจ")
rep("const APP_VERSION = '2.195.0';","const APP_VERSION = '2.196.0';")
rep("      { v: '2.195.0',","      { v: '2.196.0', date: '2026-12-20', how: ['เปิดผู้ช่วยอัจฉริยะ (วงกลมกลางแถบล่าง) แล้วพิมพ์ ค้นหา ชื่อคน/ข้อความ/โพสต์ ได้เลย', 'พิมพ์ จำไว้ว่า … ให้ผู้ช่วยจำ แล้วถามกลับด้วย ค้นหา … หรือ ที่จำไว้'], pub: ['ผู้ช่วยอัจฉริยะค้นหาได้ทั้งเพื่อน แชต โพสต์ ความจำ งาน และสิ่งที่ให้จำไว้ จำว่าคำค้นนี้คุณเคยเลือกอะไร ครั้งหน้าจัดไว้ก่อน (⭐)'], items: ['yukoAssistant: searchAll/showFound/notes/sk, fallback ก่อน unknown'] },\n      { v: '2.195.0',")
open(p,'w',encoding='utf-8').write(s)
d=open('docs/STATUS.md',encoding='utf-8').read().replace("**v2.195.0**","**v2.196.0**",1).rstrip('\n')+"\n- v2.196: ผู้ช่วยอัจฉริยะค้นหาทุกอย่าง + จำไว้ + เรียนรู้ตัวเลือกที่เคยกด\n"
open('docs/STATUS.md','w',encoding='utf-8').write(d)
