"""v2.166.0 ตัวเลือก 'คลิปนี้เป็นมีม' + ฟีดเรียนรู้จากสิ่งที่ผู้ใช้หยุดดูบ่อย (dwell time) แล้วดันเนื้อหาแบบนั้นขึ้นมา"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new, cnt=1):
    global s
    n = s.count(old); assert n == cnt, f'anchor count {n} != {cnt}:\n{old[:140]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.165.0';", "const APP_VERSION = '2.166.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.166.0', date: '2026-12-20', pub: ['ตอนโพสต์คลิป/รูปมีตัวเลือก 😂 คลิปนี้เป็นมีม (ติดแท็ก มีม)', 'ฟีดจดจำสิ่งที่คุณหยุดดูบ่อย (แท็ก/ประเภทสื่อ/คนโพสต์/แฮชแท็ก) แล้วดันเรื่องแบบนั้นขึ้นมาให้เห็นก่อน พร้อมป้ายบอกเหตุผล'], items: ['yukoInterest: วัดเวลาที่การ์ดอยู่กลางจอ ≥60% (หยุดดู ≥2 วินาที) เก็บใน localStorage yuko_interest_v1_<user> ครึ่งชีวิต 7 วัน — ข้อมูลอยู่ในเครื่อง ไม่ส่งขึ้น Cloud', 'ใช้เพิ่มคะแนนเฉพาะกลุ่ม discovery (เพื่อน/ที่ติดตามยังเรียงตามเวลาเหมือนเดิม)', 'ปิดการเรียนรู้/ล้างได้: localStorage yuko_interest_off=1 หรือ window.yukoInterest.reset()'] },\n")
# 1 composer
rep("""                  <option value="คอสเพลย์">🎭 คอสเพลย์</option>
                </select>""", """                  <option value="คอสเพลย์">🎭 คอสเพลย์</option>
                  <option value="มีม">😂 มีม</option>
                </select>""")
rep("""                  <span>รูป/วิดีโอ</span>
                </button>""", """                  <span>รูป/วิดีโอ</span>
                </button>
                <label id="feedMemeWrap" class="hidden h-9 px-3 rounded-xl bg-amber-500/15 border border-amber-400/40 text-amber-200 text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer select-none"><input id="feedMemeChk" type="checkbox" class="accent-amber-400"> 😂 คลิปนี้เป็นมีม</label>""")
# 2 ranking hook
rep("""          reason = match.length ? `ตรงสาย ${nm(match[0])}` : (learned > 40 ? `คุณสนใจ ${nm(ps[0])}` : (shared.length ? `สนใจ${shared[0]}เหมือนกัน` : 'แนะนำจากชุมชน'));""", """          reason = match.length ? `ตรงสาย ${nm(match[0])}` : (learned > 40 ? `คุณสนใจ ${nm(ps[0])}` : (shared.length ? `สนใจ${shared[0]}เหมือนกัน` : 'แนะนำจากชุมชน'));
          try { const ib = window.yukoInterest && window.yukoInterest.boost(p); if (ib && ib.score > 0) { boost += ib.score; if (ib.score >= 50 && ib.why) reason = ib.why; } } catch (e) {}""")
# 3 engine + meme checkbox, before the feed autoplay block
rep("""    // v2.119.0 วิดีโอเล่นอัตโนมัติตอนเลื่อน""", """    // v2.166 ตัวเลือก 'คลิปนี้เป็นมีม'
    (function memeOption() {
      let memeSet = false;
      setInterval(() => {
        try {
          const w = document.getElementById('feedMemeWrap'), chk = document.getElementById('feedMemeChk'), sel = document.getElementById('feedComposerTag'); if (!w || !chk || !sel) return;
          const has = !!(typeof pendingFeedMedia !== 'undefined' && pendingFeedMedia);
          w.classList.toggle('hidden', !has);
          if (!has && memeSet) { memeSet = false; chk.checked = false; if (sel.value === 'มีม') sel.value = 'ทั่วไป'; }
          if (sel.value !== 'มีม' && chk.checked) chk.checked = false; else if (sel.value === 'มีม' && has && !chk.checked) chk.checked = true;
        } catch (e) {}
      }, 600);
      document.addEventListener('change', (e) => {
        if (!e.target || e.target.id !== 'feedMemeChk') return; const sel = document.getElementById('feedComposerTag'); if (!sel) return;
        memeSet = e.target.checked; sel.value = e.target.checked ? 'มีม' : 'ทั่วไป';
      });
    })();
    // v2.166 เรียนรู้จากสิ่งที่ผู้ใช้หยุดดูบ่อย (เก็บในเครื่องเท่านั้น)
    (function interestEngine() {
      const HL = 7 * 86400000;
      const key = () => 'yuko_interest_v1_' + (state.currentUserId || 'guest');
      const off = () => { try { return localStorage.getItem('yuko_interest_off') === '1'; } catch (e) { return false; } };
      let cache = null, ct = 0;
      function load() {
        if (cache && Date.now() - ct < 3000) return cache;
        let o = null; try { o = JSON.parse(localStorage.getItem(key()) || 'null'); } catch (e) {}
        if (!o || typeof o !== 'object') o = { t: Date.now(), tag: {}, media: {}, author: {}, kw: {} };
        ['tag', 'media', 'author', 'kw'].forEach(g => { if (!o[g] || typeof o[g] !== 'object') o[g] = {}; });
        const k = Math.pow(0.5, (Date.now() - (o.t || Date.now())) / HL);
        if (k < 0.999) { ['tag', 'media', 'author', 'kw'].forEach(g => { for (const x in o[g]) { o[g][x] *= k; if (o[g][x] < 0.05) delete o[g][x]; } }); o.t = Date.now(); }
        cache = o; ct = Date.now(); return o;
      }
      function save(o) {
        ['tag', 'media', 'author', 'kw'].forEach(g => { const ks = Object.keys(o[g]); if (ks.length > 40) ks.sort((a, b) => o[g][b] - o[g][a]).slice(40).forEach(x => delete o[g][x]); });
        try { localStorage.setItem(key(), JSON.stringify(o)); } catch (e) {} cache = o; ct = Date.now();
      }
      const kwOf = (p) => (String(p.text || '').match(/#[\\p{L}\\p{N}_]{2,30}/gu) || []).slice(0, 3).map(x => x.toLowerCase());
      const mediaOf = (p) => (p.media ? String(p.media.type || '') : '');
      function learn(p, sec) {
        if (off() || !p || sec < 2) return; const cu = (state.users || []).find(x => x.id === state.currentUserId); if (!cu || p.authorId === cu.id) return;
        const w = Math.min(sec, 25) / 5; const o = load();
        if (p.tag) o.tag[p.tag] = (o.tag[p.tag] || 0) + w;
        const m = mediaOf(p); if (m) o.media[m] = (o.media[m] || 0) + w * 0.6;
        if (p.authorId && p.authorId !== 'guest') o.author[p.authorId] = (o.author[p.authorId] || 0) + w * 0.5;
        kwOf(p).forEach(k => { o.kw[k] = (o.kw[k] || 0) + w * 0.4; });
        save(o);
      }
      function boost(p) {
        if (off() || !p) return null; const o = load(); const parts = [];
        if (p.tag && o.tag[p.tag]) parts.push([o.tag[p.tag] * 14, p.tag === 'มีม' ? 'คุณชอบดูมีม 😂' : 'คุณมักหยุดดูเรื่อง ' + p.tag]);
        const m = mediaOf(p); if (m && o.media[m]) parts.push([o.media[m] * 5, m === 'video' ? 'คุณชอบดูคลิป' : (m === 'image' ? 'คุณชอบดูรูป' : 'ตรงกับที่คุณชอบดู')]);
        if (p.authorId && o.author[p.authorId]) parts.push([o.author[p.authorId] * 10, 'คุณมักหยุดดูโพสต์ของคนนี้']);
        kwOf(p).forEach(k => { if (o.kw[k]) parts.push([o.kw[k] * 8, 'คุณสนใจ ' + k]); });
        if (!parts.length) return null; parts.sort((a, b) => b[0] - a[0]);
        return { score: Math.min(parts.reduce((a, b) => a + b[0], 0), 320), why: parts[0][1] };
      }
      window.yukoInterest = { learn, boost, reset: function () { try { localStorage.removeItem(key()); } catch (e) {} cache = null; }, dump: function () { return load(); } };
      // วัดเวลาที่การ์ดอยู่กลางจอ
      const starts = new Map();
      const flush = (el) => { const t0 = starts.get(el); if (!t0) return; starts.delete(el); const sec = (Date.now() - t0) / 1000; const pid = el.dataset && el.dataset.pid; const p = (state.feedPosts || []).find(x => x.id === pid); if (p) learn(p, sec); };
      const io = ('IntersectionObserver' in window) ? new IntersectionObserver((es) => es.forEach(en => { const el = en.target; if (en.isIntersecting && en.intersectionRatio >= 0.6 && !document.hidden) { if (!starts.has(el)) starts.set(el, Date.now()); } else flush(el); }), { threshold: [0, 0.6, 1] }) : null;
      function scan() { if (!io) return; document.querySelectorAll('#feedPostsList article[data-pid]').forEach(a => { if (!a.__yi) { a.__yi = 1; io.observe(a); } }); [...starts.keys()].forEach(el => { if (!document.contains(el)) starts.delete(el); }); }
      setInterval(scan, 1500);
      document.addEventListener('visibilitychange', () => { if (document.hidden) [...starts.keys()].forEach(flush); });
      window.addEventListener('pagehide', () => [...starts.keys()].forEach(flush));
    })();
    // v2.119.0 วิดีโอเล่นอัตโนมัติตอนเลื่อน""")
open(path, 'w', encoding='utf-8').write(s)
