"""v2.99.0 — เลือก "สาย/ด้อม" + ฟีดฉลาดตามสาย เรียนรู้จากรีแอค/ดูโปรไฟล์ — python3 tools/patch_v2_99.py index.html"""
import sys
path = sys.argv[1]; s = open(path, encoding='utf-8').read()
def rep(old, new):
    global s
    n = s.count(old); assert n == 1, f'anchor count {n} != 1:\n{old[:120]}'; s = s.replace(old, new)
rep("const APP_VERSION = '2.98.0';", "const APP_VERSION = '2.99.0';")
rep("    const APP_CHANGELOG = [\n", "    const APP_CHANGELOG = [\n      { v: '2.99.0', date: '2026-12-20', items: ['เลือก \"สาย/ด้อม\" ของตัวเองได้ (ในแก้ข้อมูลโปรไฟล์) เช่น ไก่ชน อนิเมะ/คอสเพลย์ นักดนตรี/นักร้อง สายแต่งรถ/มอไซค์ ออกทริป ฯลฯ', 'ฟีดฉลาดขึ้น: เพื่อนยังขึ้นก่อนเสมอ แต่โพสต์คนอื่นเรียงตามสายที่ตรงกัน และเรียนรู้จากสิ่งที่คุณรีแอค/คอมเมนต์/เข้าไปดู'] },\n")

# รายการสาย + ตัวช่วย
rep("    // v2.63.0 Friends-First + Community Discovery Feed Ranking", """    // v2.99.0 สาย/ด้อม
    const SAI_LIST = [
      { id: 'cock', n: '🐓 ไก่ชน/ไก่สวยงาม', kw: ['ไก่ชน', 'ไก่แจ้', 'ไก่สวย', 'ไก่ตัวผู้', 'สนามไก่', 'ไก่'] },
      { id: 'anime', n: '🎌 อนิเมะ/มังงะ', kw: ['อนิเมะ', 'anime', 'มังงะ', 'manga', 'โอตาคุ', 'otaku', 'วิบู'] },
      { id: 'cosplay', n: '🎭 คอสเพลย์', kw: ['คอสเพลย์', 'cosplay', 'คอสเพล', 'cos '] },
      { id: 'music', n: '🎸 นักดนตรี/นักร้อง', kw: ['ดนตรี', 'เพลง', 'ร้องเพลง', 'กีตาร์', 'guitar', 'กลอง', 'คอนเสิร์ต', 'band', 'วงดนตรี', 'cover', 'คัฟเวอร์', 'นักร้อง'] },
      { id: 'car', n: '🚗 สายแต่งรถยนต์', kw: ['แต่งรถ', 'รถแต่ง', 'ซิ่ง', 'รถยนต์', 'ล้อแม็ก', 'เทอร์โบ', 'turbo', 'jdm', 'ช่วงล่าง'] },
      { id: 'bike', n: '🏍️ มอเตอร์ไซค์/บิ๊กไบค์', kw: ['มอไซค์', 'มอเตอร์ไซค์', 'บิ๊กไบค์', 'bigbike', 'ไบค์', 'ซิ่งมอ', 'แต่งมอ', 'wave', 'cb650'] },
      { id: 'trip', n: '🏕️ สายออกทริป/เที่ยว', kw: ['ทริป', 'trip', 'เที่ยว', 'แคมป์', 'camp', 'เดินป่า', 'ภูเขา', 'ทะเล', 'ท่องเที่ยว', 'ขับรถเที่ยว'] },
      { id: 'game', n: '🎮 เกม/อีสปอร์ต', kw: ['เกม', 'game', 'gaming', 'rov', 'valorant', 'minecraft', 'อีสปอร์ต', 'สตรีม'] },
      { id: 'food', n: '🍜 กิน/คาเฟ่/ทำอาหาร', kw: ['อาหาร', 'กินข้าว', 'คาเฟ่', 'ร้านอร่อย', 'ทำอาหาร', 'กาแฟ', 'ขนม', 'บุฟเฟ่ต์'] },
      { id: 'pet', n: '🐶 สัตว์เลี้ยง', kw: ['หมา', 'แมว', 'สัตว์เลี้ยง', 'น้องหมา', 'น้องแมว', 'pet'] },
      { id: 'fish', n: '🎣 ตกปลา/เลี้ยงปลา', kw: ['ตกปลา', 'ปลากัด', 'ปลาสวยงาม', 'ตู้ปลา', 'บ่อปลา'] },
      { id: 'fit', n: '💪 ฟิตเนส/กีฬา', kw: ['ฟิตเนส', 'ออกกำลัง', 'วิ่ง', 'ยิม', 'gym', 'ฟุตบอล', 'มวย', 'กีฬา', 'ปั่นจักรยาน'] },
      { id: 'art', n: '🎨 ศิลปะ/วาดรูป/ถ่ายภาพ', kw: ['วาดรูป', 'ศิลปะ', 'ถ่ายภาพ', 'กล้อง', 'drawing', 'illustration', 'งานศิลป์'] },
      { id: 'tech', n: '💻 ไอที/โค้ด/แกดเจ็ต', kw: ['โค้ด', 'code', 'โปรแกรม', 'ไอที', 'แกดเจ็ต', 'คอมพิวเตอร์', 'ai ', 'เอไอ'] },
      { id: 'plant', n: '🌳 ต้นไม้/เกษตร/สวน', kw: ['ต้นไม้', 'ปลูก', 'สวน', 'เกษตร', 'ไม้ด่าง', 'แคคตัส'] },
      { id: 'kpop', n: '⭐ ไอดอล/K-pop/T-pop', kw: ['kpop', 'k-pop', 'ไอดอล', 'idol', 'bts', 'blackpink', 'ติ่ง', 'ศิลปิน'] },
      { id: 'invest', n: '📈 ลงทุน/ธุรกิจ/ขายของ', kw: ['ลงทุน', 'หุ้น', 'คริปโต', 'ธุรกิจ', 'ขายของ', 'ร้านค้า', 'หารายได้'] },
      { id: 'movie', n: '🎬 หนัง/ซีรีส์', kw: ['หนัง', 'ซีรีส์', 'ซีรีย์', 'netflix', 'ภาพยนตร์'] }
    ];
    function mySai() { return Array.isArray(state.settings.userSai) ? state.settings.userSai : []; }
    function postSai(p) { // สายของโพสต์ = ที่ระบุ หรือเดาจากข้อความ/แท็ก
      if (Array.isArray(p.sai) && p.sai.length) return p.sai;
      if (p._saiC !== undefined && p._saiT === (p.text || '') + '|' + (p.tag || '')) return p._saiC;
      const t = ((p.text || '') + ' ' + (p.tag || '') + ' ' + (p.location || '')).toLowerCase();
      const out = SAI_LIST.filter(x => x.kw.some(k => t.includes(k.toLowerCase()))).map(x => x.id);
      try { Object.defineProperty(p, '_saiC', { value: out, writable: true, enumerable: false, configurable: true }); Object.defineProperty(p, '_saiT', { value: (p.text || '') + '|' + (p.tag || ''), writable: true, enumerable: false, configurable: true }); } catch (e) {}
      return out;
    }
    function learnSai(p, w) { // เรียนรู้ความสนใจจากพฤติกรรม
      try { ensurePrivacyState(); if (!state.privacy.allowFeedLearning || !p) return; const ids = postSai(p); if (!ids.length) return; state.feedAffinities = state.feedAffinities || {}; const sa = state.feedAffinities.__sai = state.feedAffinities.__sai || {}; ids.forEach(i => { sa[i] = Math.min(300, (sa[i] || 0) + w); }); } catch (e) {}
    }
    function renderSaiPicker() {
      const box = document.getElementById('pmSaiBox'); if (!box) return; const mine = mySai();
      box.innerHTML = SAI_LIST.map(x => `<button type="button" data-sai="${x.id}" class="px-2.5 py-1 rounded-full text-[11px] border ${mine.includes(x.id) ? 'bg-sky-500/30 border-sky-400/60 text-white font-bold' : 'bg-slate-900/70 border-slate-700 text-slate-300'}">${x.n}</button>`).join('');
    }
    document.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('[data-sai]'); if (!b || !document.getElementById('pmSaiBox')?.contains(b)) return;
      const cur = mySai().slice(); const i = cur.indexOf(b.dataset.sai); if (i >= 0) cur.splice(i, 1); else cur.push(b.dataset.sai);
      state.settings.userSai = cur; saveState(); renderSaiPicker();
    });
    // v2.63.0 Friends-First + Community Discovery Feed Ranking""")
# UI ในโปรไฟล์
rep("""        <button type="submit" class="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-violet-500 hover:from-sky-400 hover:to-violet-400 text-white text-sm font-bold transition">บันทึก &amp; ให้ยูโกะเรียนรู้เลย</button>""", """        <div>
          <label class="text-xs text-slate-400 block mb-1">สาย / ด้อมของฉัน (เลือกได้หลายอัน — ฟีดจะแสดงตรงสายมากขึ้น)</label>
          <div id="pmSaiBox" class="flex flex-wrap gap-1.5"></div>
        </div>
        <button type="submit" class="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-violet-500 hover:from-sky-400 hover:to-violet-400 text-white text-sm font-bold transition">บันทึก &amp; ให้ยูโกะเรียนรู้เลย</button>""")
rep("""    function openProfileModal() {
""", """    function openProfileModal() {
      try { renderSaiPicker(); } catch (e) {}
""")
# ฟีด: boost ตามสาย (เฉพาะ discovery + จัดลำดับในกลุ่มเพื่อนด้วยเมื่อเวลาใกล้กัน ไม่แตะ — เพื่อนยังก่อนเสมอ)
rep("""          boost += shared.length * 45 + reactCnt * 12 + cmtCnt * 15 + mediaBoost;
          reason = shared.length ? `สนใจ${shared[0]}เหมือนกัน` : 'แนะนำจากชุมชน';""", """          const ps = postSai(p); const mine = mySai(); const aff = (state.feedAffinities && state.feedAffinities.__sai) || {};
          const match = ps.filter(i => mine.includes(i));
          const learned = ps.reduce((a, i) => a + Math.min(aff[i] || 0, 200), 0);
          boost += shared.length * 45 + reactCnt * 12 + cmtCnt * 15 + mediaBoost + match.length * 220 + Math.min(learned, 260);
          const nm = (id) => ((SAI_LIST.find(x => x.id === id) || {}).n || '').replace(/^\\S+\\s/, '');
          reason = match.length ? `ตรงสาย ${nm(match[0])}` : (learned > 40 ? `คุณสนใจ ${nm(ps[0])}` : (shared.length ? `สนใจ${shared[0]}เหมือนกัน` : 'แนะนำจากชุมชน'));""")
# discovery: เรียงด้วยคะแนนก่อน (ไม่ใช่เวลาล้วน) ส่วนเพื่อนยังเรียงใหม่สุด
rep("""|| (Number(b.ts || 0) - Number(a.ts || 0)) || (b._rankScore - a._rankScore)); // v2.91.1""", """|| (a._feedTier === 'friend' ? (Number(b.ts || 0) - Number(a.ts || 0)) : 0) || (b._rankScore - a._rankScore) || (Number(b.ts || 0) - Number(a.ts || 0))); // v2.91.1+v2.99""")
# เรียนรู้จากรีแอค/คอมเมนต์ในโปรไฟล์
rep("""if (i >= 0) a.splice(i, 1); else { a.push(cu.id);""", """if (i >= 0) a.splice(i, 1); else { a.push(cu.id); learnSai(p, 25);""")
rep("""p.comments.push({ author: cu.displayName || cu.username, authorId: cu.id, text: txt, ts: Date.now() }); if (p.authorId""", """p.comments.push({ author: cu.displayName || cu.username, authorId: cu.id, text: txt, ts: Date.now() }); learnSai(p, 30); if (p.authorId""")
rep("""      else if (kind === 'view') {""", """      else if (kind === 'view') {""") if False else None
# เรียนรู้จากการดูโปรไฟล์: ใช้โพสต์ล่าสุดของคนนั้น
rep("""      if (kind === 'view') { cur.views += 1; cur.score += 18; }""", """      if (kind === 'view') { cur.views += 1; cur.score += 18; try { (state.feedPosts || []).filter(p => p.authorId === targetId).slice(0, 5).forEach(p => learnSai(p, 3)); } catch (e) {} }""")
rep("      userLikes: '',\n", "      userLikes: '',\n      userSai: [],\n") if False else None
open(path, 'w', encoding='utf-8').write(s); print('ok')
