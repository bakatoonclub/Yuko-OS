/* v2.383 ฟีดสนุกขึ้น: (1) รูปโพสต์: กว้าง≥1.6 เต็มความกว้างตามสัดส่วนจริง • แนวตั้ง<0.8 แสดง 2 การ์ดคู่ (รูป + การ์ดผู้โพสต์) • (2) การ์ดแทรกระหว่างโพสต์: อัปเดตแอป/เกมที่กำลังมา/น้องของฉัน/เควสต์วันนี้/ประตูข้ามมิติ ปิดได้ (ไม่ใช่โพสต์ ไม่มีไลก์/คอมเมนต์) */
(function () {
  const esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  const sfx = function (n) { try { window.rwMagic && window.rwMagic.sfx && window.rwMagic.sfx[n](); } catch (e) {} };
  const get = function (k, d) { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
  const day = function () { return new Date().toDateString(); };
  const CU = function () { try { const C = window.YukoCloud; return C && C.ready && C.user && C.db ? C : null; } catch (e) { return null; } };
  /* ผลท้าตีสาธารณะ: arenaFeed/{uid_บล็อก10นาที} — เขียนโดยผู้ที่ท้าเสร็จ (จำกัด 1 ข้อความ/10 นาที/คน ด้วย id) */
  const AF = { list: [], t: 0 }; let FBOX = null;
  async function loadAF() { const C = CU(); if (!C || Date.now() - AF.t < 300000) return; AF.t = Date.now(); try { const sn = await C.db.collection('arenaFeed').orderBy('ts', 'desc').limit(8).get(); const a = []; sn.forEach(function (d) { a.push(d.data()); }); AF.list = a; if (FBOX && a.length) { FBOX.querySelectorAll('.rwFc').forEach(function (c) { c.remove(); }); run(FBOX); } } catch (e) {} }
  window.rwArenaFeedPush = function (rec, oppUid) {
    try { const C = CU(); if (!C || !rec) return; const ts = Date.now(); const d = { k: 'duel', a: C.user.uid, an: String(rec.me.n || 'ผู้เล่น').slice(0, 40), ap: String(rec.me.pet || '').slice(0, 30), ai: String(rec.me.pi || '🐾').slice(0, 8), b: String(oppUid || '').slice(0, 40), bn: String(rec.op.n || 'คู่ต่อสู้').slice(0, 40), bp: String(rec.op.pet || '').slice(0, 30), w: rec.win ? 'a' : 'b', ts: ts };
      C.db.collection('arenaFeed').doc(C.user.uid + '_' + (ts - ts % 600000)).set(d).catch(function () {}); } catch (e) {}
  };
  const st = document.createElement('style'); st.id = 'rwFeedFxCss';
  st.textContent = 'article[data-pid] .y-media1.rwWide img{width:100%;height:auto;max-height:56vw;object-fit:cover;aspect-ratio:var(--ar)}'
    + 'article[data-pid] .y-media1.rwPortrait{display:grid!important;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:8px;background:transparent!important;box-shadow:none!important;overflow:visible;align-items:stretch}article[data-pid] .y-media1.rwPortrait>img{width:100%;height:100%;max-height:62vh;object-fit:cover;border-radius:22px;aspect-ratio:var(--ar)}'
    + '.rwSide{display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:22px;background:linear-gradient(160deg,rgba(49,46,129,.55),rgba(15,23,42,.6));border:1px solid rgba(165,180,252,.28);min-width:0}.rwSide .u{display:flex;align-items:center;gap:8px}.rwSide .u img{width:34px;height:34px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px rgba(167,139,250,.6)}.rwSide b{font-size:13px;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rwSide small{font-size:10.5px;color:#94a3b8}.rwSide p{font-size:12.5px;line-height:1.5;color:#e2e8f0;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;flex:1}.rwSide .c{display:flex;gap:6px;flex-wrap:wrap}.rwSide .c span{font-size:11px;padding:2px 9px;border-radius:99px;background:rgba(255,255,255,.1)}'
    + '.rwFc{position:relative;display:flex;gap:12px;align-items:center;padding:14px 14px 14px 12px;border-radius:20px;color:#fff;background:linear-gradient(135deg,rgba(99,102,241,.28),rgba(236,72,153,.2));border:1px solid rgba(196,181,253,.4);box-shadow:0 10px 30px -14px rgba(129,140,248,.8);overflow:hidden;animation:rwFcIn .5s cubic-bezier(.2,1.2,.4,1) both}.rwFc::after{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 40%,rgba(255,255,255,.1) 50%,transparent 60%);background-size:250% 100%;animation:rwFcSh 5s linear infinite;pointer-events:none}'
    + '.rwFc .ic{font-size:34px;flex:none;filter:drop-shadow(0 0 10px rgba(255,255,255,.4))}.rwFc .tx{flex:1;min-width:0}.rwFc .tx small{display:block;font-size:10.5px;letter-spacing:.1em;color:#c7d2fe;font-weight:800}.rwFc .tx b{display:block;font-size:14px;margin-top:2px}.rwFc .tx span{display:block;font-size:12px;color:#e2e8f0;margin-top:2px;line-height:1.45}.rwFc .go{flex:none;padding:8px 14px;border-radius:999px;font-size:12px;font-weight:800;color:#312e81;background:linear-gradient(120deg,#a5c8ff,#ffb3d9)}.rwFc .x{position:absolute;right:6px;top:4px;width:22px;height:22px;border-radius:50%;font-size:10px;color:#cbd5e1;background:rgba(0,0,0,.25);z-index:2}'
    + '@keyframes rwFcIn{from{opacity:0;transform:translateY(14px) scale(.97)}}@keyframes rwFcSh{to{background-position:-250% 0}}@media (prefers-reduced-motion:reduce){.rwFc,.rwFc::after{animation:none}}html.rw-no-fcards .rwFc{display:none!important}';
  document.head.appendChild(st);
  /* ---------- 1) เลย์เอาต์รูป ---------- */
  function sideFor(art) {
    try { const p = (state.feedPosts || []).find(function (x) { return x.id === art.getAttribute('data-pid'); }); if (!p) return null; const u = (state.users || []).find(function (x) { return x.id === p.authorId; }) || {};
      const rx = Object.keys(p.reactions || {}).reduce(function (a, k) { return a + ((p.reactions[k] || []).length || 0); }, 0); const t = String(p.text || '').trim();
      const d = document.createElement('div'); d.className = 'rwSide'; d.innerHTML = '<div class="u"><img src="' + esc(u.avatar || '') + '" alt=""><div style="min-width:0"><b>' + esc(p.author || u.displayName || u.username || 'ผู้ใช้') + '</b><small>' + esc(new Date(p.ts || Date.now()).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' })) + '</small></div></div><p>' + (t ? esc(t.slice(0, 200)) : '📷 แชร์รูปภาพ') + '</p><div class="c"><span>❤️ ' + rx + '</span><span>💬 ' + ((p.comments || []).length) + '</span></div>'; return d;
    } catch (e) { return null; }
  }
  function classify(img) {
    const m = img.closest('.y-media1'); if (!m || m.__rwDone || !img.naturalWidth) return; m.__rwDone = 1; const r = img.naturalWidth / img.naturalHeight; img.style.setProperty('--ar', img.naturalWidth + '/' + img.naturalHeight);
    if (r >= 1.6) m.classList.add('rwWide'); else if (r < 0.8) { const art = img.closest('article[data-pid]'); const d = art && sideFor(art); if (d) { m.classList.add('rwPortrait'); m.appendChild(d); } }
  }
  /* ---------- 2) การ์ดแทรก ---------- */
  function hidden() { return get('rw_fcards_off', '') === day() || get('rw_fx_fcards', '1') === '0'; }
  function make(k) {
    const log = (typeof APP_CHANGELOG !== 'undefined' && APP_CHANGELOG[0]) || null;
    const pet = (function () { try { return window.rwPetArena && window.rwPetArena.info(); } catch (e) { return null; } })(), qn = (function () { try { return window.rwQuest && window.rwQuest.ready ? window.rwQuest.ready() : 0; } catch (e) { return 0; } })();
    const tz = [['🗺️', 'แดนพเนจร', 'โลกผจญภัยกว้างๆ มีมอนสเตอร์ บอส และดันเจียนให้ลุย'], ['🌾', 'ไร่สายรุ้ง', 'ปลูกผัก ทำอาหาร เปิดร้านของตัวเอง'], ['🏡', 'บ้านลอยฟ้า', 'ตกแต่งเกาะส่วนตัว ให้เพื่อนมาเยี่ยม'], ['🏰', 'เมืองลูมินาร์', 'หอกิลด์ รับเควสต์ ร้านยา ร้านเสื้อผ้า บ้านสัตว์เลี้ยง']][qhash(day()) % 4];
    const C = {
      news: log ? ['📰', 'มีอะไรใหม่ในแอป', 'เวอร์ชัน ' + log.v.replace(/\.0$/, ''), String((log.pub && log.pub[0]) || '').replace(/^[^\wก-๙]+/, '').slice(0, 110), 'ดูทั้งหมด', function () { try { openChangelogModal(); } catch (e) {} }] : null,
      duel: AF.list.length ? (function () { const x = AF.list[qhash(day() + AF.list.length) % AF.list.length], aw = x.w === 'a'; return ['⚔️', 'ผลท้าตีล่าสุด', (aw ? x.an : x.bn) + ' ชนะ ' + (aw ? x.bn : x.an), 'น้อง ' + (x.ai || '🐾') + ' ' + (x.ap || '') + ' VS น้อง ' + (x.bp || '') + ' • ' + (typeof nfRelTime === 'function' ? nfRelTime(x.ts) : ''), 'ไปฝึก/ท้าบ้าง', function () { window.rwArenaTrain && window.rwArenaTrain(); }]; })() : null,
      soon: ['🔮', 'กำลังสร้าง • เร็วๆ นี้', tz[1], tz[2], 'ดูประตูข้ามมิติ', function () { window.rwWorld && window.rwWorld.open(); }],
      pet: pet ? [pet.icon || '🐾', 'น้องของคุณวันนี้', pet.name + ' • Lv ' + (pet.plv || pet.blv || 1), 'แวะไปทักทาย ให้อาหาร หรือพาไปฝึกซ้อมกัน', 'ไปหาน้อง', function () { window.rwPet && window.rwPet.open && window.rwPet.open(); }] : null,
      quest: ['🎯', 'ภารกิจวันนี้', qn ? 'มี ' + qn + ' ข้อรอรับรางวัล!' : 'อีเวนต์ประจำวัน + เควสต์หลัก/ย่อย', 'ทำภารกิจรับ RW ได้ทั้งดูแลน้อง ผจญภัย และเล่นกับเพื่อน', 'เปิดภารกิจ', function () { window.rwQuest && window.rwQuest.open(); }],
      world: ['🌀', 'ประตูข้ามมิติเปิดอยู่', 'ก้าวเข้าสู่ “อีเทอเรีย”', 'เดินเล่นกับน้อง เก็บของ หรือเข้าแมพที่เพื่อนสร้าง', 'เข้าไปเลย', function () { window.rwWorld && window.rwWorld.open(); }]
    }; return C[k] || null;
  }
  function qhash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  const ORDER = ['duel', 'quest', 'news', 'pet', 'duel', 'soon', 'world'];
  function cards(box) {
    if (hidden()) { box.querySelectorAll('.rwFc').forEach(function (c) { c.remove(); }); return; } const arts = Array.prototype.slice.call(box.children).filter(function (x) { return x.matches && x.matches('article[data-pid]'); }); if (arts.length < 3) return;
    const want = []; for (let i = 2; i < arts.length; i += 6) want.push(arts[i]); const have = box.querySelectorAll('.rwFc').length; if (have === want.length && Array.prototype.every.call(box.querySelectorAll('.rwFc'), function (c) { return c.previousElementSibling && want.indexOf(c.previousElementSibling) >= 0; })) return;
    box.querySelectorAll('.rwFc').forEach(function (c) { c.remove(); }); let off = qhash(day()) % ORDER.length;
    want.forEach(function (a, i) { let c = null, tries = 0; while (!c && tries < ORDER.length) { c = make(ORDER[(off + i + tries) % ORDER.length]); tries++; } if (!c) return; const el = document.createElement('div'); el.className = 'rwFc'; el.innerHTML = '<span class="ic">' + c[0] + '</span><div class="tx"><small>' + esc(c[1]) + '</small><b>' + esc(c[2]) + '</b><span>' + esc(c[3]) + '</span></div><button type="button" class="go">' + esc(c[4]) + '</button><button type="button" class="x" aria-label="ซ่อนการ์ดวันนี้">✕</button>'; el.querySelector('.go').addEventListener('click', function () { sfx('tap'); try { c[5](); } catch (e) {} }); el.querySelector('.x').addEventListener('click', function () { try { localStorage.setItem('rw_fcards_off', day()); } catch (e) {} el.parentNode && cards(box); sfx('down'); }); a.after(el); });
  }
  function run(box) {
    box.querySelectorAll('.y-media1 img').forEach(function (im) { if (im.__rwL) return; im.__rwL = 1; if (im.complete && im.naturalWidth) classify(im); else im.addEventListener('load', function () { classify(im); }, { once: true }); });
    try { cards(box); } catch (e) {}
  }
  function boot() { const box = document.getElementById('feedPostsList'); if (!box) return setTimeout(boot, 1500); FBOX = box; loadAF(); setInterval(loadAF, 60000); let busy = 0; const mo = new MutationObserver(function () { if (busy) return; busy = 1; requestAnimationFrame(function () { busy = 0; try { run(box); } catch (e) {} }); }); mo.observe(box, { childList: true }); run(box); window.addEventListener('rwfx', function (e) { document.documentElement.classList.toggle('rw-no-fcards', get('rw_fx_fcards', '1') === '0'); run(box); }); document.documentElement.classList.toggle('rw-no-fcards', get('rw_fx_fcards', '1') === '0'); setInterval(function () { run(box); }, 30000); }
  boot();
})();
