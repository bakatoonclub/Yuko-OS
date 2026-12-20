p='index.html'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)

mod = r"""    // ===== v2.215 ผู้ช่วย AI ฟรีไม่ต้องใส่คีย์ (Cloudflare Workers AI ผ่าน Worker เดิม) + สตรีมตอบทันที + พูดเป็นประโยค + ปฏิทิน/งาน/สร้างภาพ =====
    window.rwAi = {
      URL: 'https://yuko-media-app.tetsuyatabasa.workers.dev',
      avail: function () { const C = window.YukoCloud; return !!(C && C.ready && C.user && !window.__rwAiOff); },
      post: async function (body) {
        const t = await window.YukoCloud.user.getIdToken();
        const res = await fetch(this.URL, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(body) });
        if (!res.ok) { let j = {}; try { j = await res.json(); } catch (e) {} const er = new Error(j.error || ('HTTP ' + res.status)); er.code = j.error || res.status; if (er.code === 'noai' || res.status === 501) window.__rwAiOff = 1; er.detail = j.detail || ''; throw er; }
        return res;
      },
      chat: async function (messages, onDelta, max) {
        const res = await this.post({ op: 'ai', messages, max: max || 700 });
        const model = res.headers.get('X-Model') || ''; const rd = res.body.getReader(); const dec = new TextDecoder(); let buf = '', full = '';
        for (;;) {
          const { done, value } = await rd.read(); if (done) break; buf += dec.decode(value, { stream: true });
          let i; while ((i = buf.indexOf('\n')) >= 0) {
            const ln = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (!ln.startsWith('data:')) continue; const d = ln.slice(5).trim(); if (!d || d === '[DONE]') continue;
            try { const j = JSON.parse(d); const dl = (typeof j.response === 'string' ? j.response : (j.choices && j.choices[0] && j.choices[0].delta && j.choices[0].delta.content)) || ''; if (dl) { full += dl; onDelta && onDelta(dl, full); } } catch (e) {}
          }
        }
        if (!full.trim()) throw new Error('empty');
        return { text: full, model };
      },
      image: async function (prompt) { const res = await this.post({ op: 'img', prompt }); return await res.json(); }
    };
    function rwAiRules() {
      const now = new Date().toLocaleString('th-TH', { dateStyle: 'full', timeStyle: 'short', timeZone: 'Asia/Bangkok' });
      return '\n\nตอนนี้คือ ' + now + ' (เขตเวลาไทย)\nความสามารถพิเศษ — ใส่แท็กไว้ท้ายคำตอบเท่านั้น ห้ามอธิบายแท็ก:\n- ผู้ใช้ขอนัดหมาย/เตือน/ตั้งปฏิทิน: ตอบยืนยันสั้นๆ แล้วต่อท้าย [[EVENT:{"title":"ชื่อนัด","start":"YYYY-MM-DDTHH:mm","min":60}]] (เวลาไทย คำนวณวันที่จากวันนี้ให้ถูก)\n- ผู้ใช้ขอเพิ่มงานที่ต้องทำ: [[TASK:{"title":"งาน","priority":"high|medium|low"}]]\n- ผู้ใช้ขอให้วาด/สร้างภาพ: ตอบสั้นๆ ว่ากำลังวาด แล้วต่อท้าย [[IMAGE:คำอธิบายภาพ]]\n- ตอบเหมือนคุยออกเสียง สั้น กระชับ เป็นธรรมชาติ ไม่ใช้ตาราง/โค้ด/หัวข้อ markdown';
    }
    function rwStripTags(t) { return String(t || '').replace(/\[\[(?:EVENT|TASK|IMAGE):[\s\S]*?\]\]/g, '').replace(/\[\[[^\]]*$/, '').trim(); }
    function rwSpeaker() {
      let buf = '', used = 0, q = [], busy = false, fin = false, endCb = null;
      const pump = () => {
        if (busy) return; const c = q.shift();
        if (!c) { if (fin && endCb) { const f = endCb; endCb = null; f(); } return; }
        busy = true; try { speakReply(c, true, () => { busy = false; pump(); }); } catch (e) { busy = false; pump(); }
      };
      const enq = (t) => { const c = stripForSpeech(t); if (c && c.trim().length > 1) { q.push(c); used++; pump(); } };
      return {
        get used() { return used; },
        push: function (d) {
          buf += d; const t = rwStripTags(buf.replace(/\[\[[^\]]*$/, '')); if (buf.indexOf('[[') >= 0) { buf = buf; }
          const re = /[\s\S]*?(?:[\n!?。]|(?:ค่ะ|คะ|ครับ|นะ|จ้า|เลย)\s)/; let m; let src = rwStripTags(buf.replace(/\[\[[^\]]*$/, ''));
          while ((m = re.exec(src)) && m[0].length >= 14) { enq(m[0]); src = src.slice(m[0].length); buf = src; }
          if (src.length > 80) { const k = src.lastIndexOf(' ', 80); if (k > 20) { enq(src.slice(0, k)); src = src.slice(k + 1); buf = src; } }
        },
        finish: function (cb) { const rest = rwStripTags(buf); if (rest) enq(rest); buf = ''; fin = true; endCb = cb || null; pump(); }
      };
    }
    window.rwAiActs = async function (text) {
      const out = { text: String(text || ''), acts: [], img: '' };
      const re = /\[\[(EVENT|TASK|IMAGE):([\s\S]*?)\]\]/g; let m; const found = [];
      while ((m = re.exec(out.text))) found.push([m[1], m[2]]);
      out.text = rwStripTags(out.text) || (found.length ? 'จัดการให้แล้วค่ะ' : out.text);
      for (const [k, v] of found) {
        try {
          if (k === 'EVENT') {
            const j = JSON.parse(v); const t0 = new Date(String(j.start) + '+07:00'); if (isNaN(t0)) continue;
            const ttl = String(j.title || 'นัดหมาย').slice(0, 80); const when = t0.toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Bangkok' });
            state.tasks.unshift({ id: 't_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5), title: '📅 ' + ttl + ' • ' + when, category: 'ทั่วไป', priority: 'high', done: false, createdAt: Date.now(), due: t0.getTime() });
            out.acts.push({ k: 'event', title: ttl, start: String(j.start), min: Math.max(5, Math.min(1440, +j.min || 60)) }); saveState(); try { renderTasks(); } catch (e) {}
          } else if (k === 'TASK') {
            const j = JSON.parse(v); state.tasks.unshift({ id: 't_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5), title: String(j.title || 'งานใหม่').slice(0, 120), category: 'ทั่วไป', priority: ['high', 'medium', 'low'].includes(j.priority) ? j.priority : 'medium', done: false, createdAt: Date.now() }); saveState(); try { renderTasks(); } catch (e) {}
            out.acts.push({ k: 'task', title: String(j.title || '') });
          } else if (k === 'IMAGE') {
            showToast('🎨 กำลังวาดภาพ รอสักครู่นะคะ', 'info');
            const r = await window.rwAi.image(String(v).slice(0, 400));
            if (r && r.image) { const bl = await (await fetch('data:' + (r.mime || 'image/jpeg') + ';base64,' + r.image)).blob(); const c = await compressImageToMedia(new File([bl], 'ai.jpg', { type: bl.type }), 768, 0.75, 120000); out.img = c.dataUrl; }
          }
        } catch (e) { if (k === 'IMAGE') { out.text += '\n(วาดภาพไม่สำเร็จ' + (e && e.code === 'quota' ? ' — โควตาฟรีวันนี้หมดแล้ว ลองพรุ่งนี้นะคะ' : e && e.code === 'refused' ? ' — ไม่สร้างภาพประเภทนี้ค่ะ' : '') + ')'; } }
      }
      return out;
    };
    // ปุ่ม .ics (เพิ่มเข้าปฏิทินมือถือ iOS/Android) + ตัวเตือนนัด
    document.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('[data-rw-ics]'); if (!b) return;
      const st = b.dataset.start, mn = +b.dataset.min || 60, ttl = b.dataset.rwIcs;
      const f = (d) => d.getUTCFullYear() + String(d.getUTCMonth() + 1).padStart(2, '0') + String(d.getUTCDate()).padStart(2, '0') + 'T' + String(d.getUTCHours()).padStart(2, '0') + String(d.getUTCMinutes()).padStart(2, '0') + '00Z';
      const t0 = new Date(st + '+07:00'); const t1 = new Date(t0.getTime() + mn * 60000);
      const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//RealWorld//TH', 'BEGIN:VEVENT', 'UID:rw' + t0.getTime() + '@realworld', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(t0), 'DTEND:' + f(t1), 'SUMMARY:' + String(ttl).replace(/[\r\n,;]/g, ' '), 'BEGIN:VALARM', 'TRIGGER:-PT10M', 'ACTION:DISPLAY', 'DESCRIPTION:' + String(ttl).replace(/[\r\n,;]/g, ' '), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'nattai.ics'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
    });
    setInterval(() => {
      try {
        const now = Date.now(); let ch = false;
        (state.tasks || []).forEach(t => { if (t && t.due && !t.done && !t.reminded && now >= t.due - 5 * 60000 && now < t.due + 6 * 3600000) { t.reminded = true; ch = true; showToast('⏰ ใกล้ถึงนัด: ' + String(t.title).replace(/^📅\s*/, ''), 'info'); try { const cu = (state.users || []).find(x => x.id === state.currentUserId); if (cu) pushSystemNotification({ type: 'system', toUserId: cu.id, fromName: 'ยูโกะ', title: '⏰ ถึงเวลานัดแล้ว', body: String(t.title).slice(0, 90), playSound: true }); } catch (e) {} } });
        if (ch) saveState();
      } catch (e) {}
    }, 30000);
"""
k="    // ===== v2.121.0 ไลก์/คอมเมนต์/รายงาน โพสต์กลุ่ม-เพจ ====="
assert s.count(k)==1; i=s.index(k); s=s[:i]+mod+s[i:]

# callFreeAiApi wrapper
rep("    async function callFreeAiApi(userText, retrieved) {\n      const { apiKey, apiModel, apiProvider } = state.settings;",
"""    async function callFreeAiApi(userText, retrieved) {
      const hasOwn = Boolean(state.settings.apiKey && state.settings.apiKey.trim().length > 10);
      if (window.rwAi && window.rwAi.avail()) {
        try {
          const msgs = [{ role: 'system', content: buildSystemPrompt(retrieved) + rwAiRules() }, ...state.chat.slice(-8).map(m => ({ role: m.role === 'user' ? 'user' : 'assistant', content: String(m.text || '').slice(0, 1500) })), { role: 'user', content: userText }];
          const tid = window.__rwTypingId; const bub = tid && document.getElementById(tid) && document.getElementById(tid).querySelector('.glass'); let first = true;
          const r = await window.rwAi.chat(msgs, (d, full) => {
            try { if (window.__rwSpoke) window.__rwSpoke.push(d); if (bub) { if (first) { first = false; bub.className = 'max-w-[88%] sm:max-w-[76%] rounded-2xl rounded-tl-sm px-4 py-3 glass text-slate-100 text-sm leading-relaxed'; } bub.innerHTML = formatRichText(rwStripTags(full) || '…'); const bx = document.getElementById('chatMessages'); if (bx) bx.scrollTop = bx.scrollHeight; } } catch (e) {}
          });
          return r.text;
        } catch (e) { if (!hasOwn) throw e; /* โควตาฟรีหมด/ใช้ไม่ได้ → ลองคีย์ของตัวเอง */ }
      }
      return callFreeAiApiOwn(userText, retrieved);
    }
    async function callFreeAiApiOwn(userText, retrieved) {
      const { apiKey, apiModel, apiProvider } = state.settings;""")
rep("const useOnline = hasApi && state.settings.engineMode !== 'local';","const useOnline = (hasApi || (window.rwAi && window.rwAi.avail())) && state.settings.engineMode !== 'local';")
rep("        box.scrollTop = box.scrollHeight;\n        try {\n          replyText = await callFreeAiApi(text, selected);",
    "        box.scrollTop = box.scrollHeight;\n        window.__rwTypingId = typingId; window.__rwSpoke = (liveVoiceActive || fromVoice || state.settings.voiceReplyEnabled) ? rwSpeaker() : null;\n        try {\n          replyText = await callFreeAiApi(text, selected);")
rep("        document.getElementById(typingId)?.remove();\n      } else {\n        replyText = generateLocalReply(text, selected, autoLearned);",
    "        document.getElementById(typingId)?.remove();\n        window.__rwSpokeUsed = (window.__rwSpoke && window.__rwSpoke.used > 0) ? window.__rwSpoke : null; window.__rwSpoke = null; window.__rwTypingId = null;\n      } else {\n        replyText = generateLocalReply(text, selected, autoLearned);")
rep("      sendBtn.disabled = false;\n\n      state.chat.push({\n        id: 'a_' + Date.now(),\n        role: 'assistant',\n        text: replyText,",
    "      sendBtn.disabled = false;\n      let __ax = { text: replyText, acts: [], img: '' };\n      try { __ax = await window.rwAiActs(replyText); } catch (e) {}\n      replyText = __ax.text;\n\n      state.chat.push({\n        id: 'a_' + Date.now(),\n        role: 'assistant',\n        text: replyText,\n        img: __ax.img || '', acts: __ax.acts || [],")
rep("      if (liveVoiceActive) {\n        setLiveVoiceVisual('speak', 'ยูโกะกำลังพูด...', stripForSpeech(replyText));",
    "      if (window.__rwSpokeUsed) {\n        const __sp = window.__rwSpokeUsed; window.__rwSpokeUsed = null;\n        if (liveVoiceActive) setLiveVoiceVisual('speak', 'ยูโกะกำลังพูด...', stripForSpeech(replyText));\n        __sp.finish(() => { if (liveVoiceActive) startLiveListenCycle(); });\n      } else if (liveVoiceActive) {\n        setLiveVoiceVisual('speak', 'ยูโกะกำลังพูด...', stripForSpeech(replyText));")
# render image + chips
rep("              <div>${formatRichText(m.text)}</div>\n              ${m.usedMemories","              <div>${formatRichText(m.text)}</div>\n              ${m.img ? `<a href=\"${m.img}\" download=\"yuko-ai.jpg\"><img src=\"${m.img}\" alt=\"AI\" class=\"mt-2 rounded-xl max-h-72 w-auto\"></a><div class=\"text-[10px] text-slate-400 mt-1\">แตะรูปเพื่อบันทึก • ภาพจาก AI</div>` : ''}\n              ${(m.acts || []).filter(a => a.k === 'event').map(a => `<button type=\"button\" data-rw-ics=\"${escapeHtml(a.title)}\" data-start=\"${escapeHtml(a.start)}\" data-min=\"${a.min || 60}\" class=\"mt-2 mr-1.5 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-100 text-xs font-bold\">📅 ใส่ปฏิทินมือถือ (.ics)</button>`).join('')}\n              ${m.usedMemories")
# todo item
rep("        { id: 'push',","        { id: 'ai', t: '🤖 ผู้ช่วย AI ฟรี (Workers AI)', d: 'โค้ดฝั่ง Worker อยู่ใน tools/worker (op ai/img + binding AI) ต้องให้ Cloudflare deploy จาก main แล้วตรวจที่ Workers › yuko-media-app › Settings › Bindings ว่ามี AI ถ้าไม่มี แจ้งผมให้ช่วยดู', links: [['Cloudflare Workers', 'https://dash.cloudflare.com/?to=/:account/workers/services/view/yuko-media-app/production/settings']] },\n        { id: 'push',")
rep("const APP_VERSION = '2.214.0';","const APP_VERSION = '2.215.0';")
rep("      { v: '2.214.0',","      { v: '2.215.0', date: '2026-12-20', how: ['ผู้ช่วยยูโกะใช้ AI ฟรีได้โดยไม่ต้องใส่คีย์ (Cloudflare Workers AI): ตอบแบบสตรีมทีละคำ สลับโมเดลอัตโนมัติ 5 ตัว ถ้าโควตาฟรีวันนี้หมดจะไปใช้คีย์ของผู้ใช้เอง (Gemini/Groq/OpenRouter) หรือโหมดออฟไลน์', 'โหมดคุยด้วยเสียง: พูดเป็นประโยคทันทีที่ AI พิมพ์ได้ ไม่รอตอบจบ', 'สั่งงานด้วยภาษาพูด: สร้างนัดหมาย (เตือนก่อน 5 นาที + ปุ่มใส่ปฏิทินมือถือ .ics), เพิ่มงาน, สร้างภาพ AI คร่าวๆ (ไม่สร้างภาพโป๊/รุนแรง)'], pub: ['ยูโกะคุยไวขึ้น สั่งนัดหมายและวาดภาพได้'], items: ['rwAi', 'rwAiActs', 'rwSpeaker', 'worker op ai/img'] },\n      { v: '2.214.0',")
open(p,'w',encoding='utf-8').write(s)
